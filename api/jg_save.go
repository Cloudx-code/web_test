package handler

import (
	"bytes"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"os"
	"strconv"
	"strings"
	"time"
	"unicode/utf8"
)

// JgSave is the cloud save of the 9锅割草 game.
// POST {"action":"load"|"save","nick":"...","pin":"...","channel":"stable"|"beta","data":{...}}
func JgSave(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		jgReply(w, 405, map[string]any{"code": -1, "msg": "只支持 POST"})
		return
	}
	var req struct {
		Action  string          `json:"action"`
		Nick    string          `json:"nick"`
		Pin     string          `json:"pin"`
		Channel string          `json:"channel"`
		Data    json.RawMessage `json:"data"`
	}
	body, _ := io.ReadAll(io.LimitReader(r.Body, 8<<10))
	if json.Unmarshal(body, &req) != nil {
		jgReply(w, 400, map[string]any{"code": -1, "msg": "请求格式不对"})
		return
	}
	nick := strings.TrimSpace(req.Nick)
	if n := utf8.RuneCountInString(nick); n < 2 || n > 12 || len(req.Pin) < 4 || len(req.Pin) > 12 {
		jgReply(w, 400, map[string]any{"code": -1, "msg": "昵称 2–12 个字，口令 4–12 位"})
		return
	}
	channel := "stable"
	if req.Channel == "beta" {
		channel = "beta"
	}
	id := jgHash(strings.ToLower(nick))
	key, failKey := "jg:"+channel+":user:"+id, "jg:fail:"+id

	if n, _ := jgRedis("GET", failKey); n != "" {
		if c, _ := strconv.Atoi(n); c >= 10 {
			jgReply(w, 429, map[string]any{"code": -1, "msg": "口令错误次数太多，10 分钟后再试"})
			return
		}
	}
	raw, err := jgRedis("GET", key)
	if err != nil {
		jgReply(w, 503, map[string]any{"code": -1, "msg": "云存档暂时不可用"})
		return
	}
	pinHash := jgHash(id + ":" + req.Pin + ":jiuguo")
	var rec struct {
		Nick    string          `json:"nick"`
		Pin     string          `json:"pin"`
		Data    json.RawMessage `json:"data"`
		Updated int64           `json:"updated"`
	}
	exists := raw != ""
	if exists {
		if json.Unmarshal([]byte(raw), &rec) != nil || rec.Pin != pinHash {
			jgRedis("INCR", failKey)
			jgRedis("EXPIRE", failKey, "600")
			jgReply(w, 403, map[string]any{"code": -1, "msg": "这个昵称已被使用，或口令不对"})
			return
		}
	}

	switch req.Action {
	case "load":
		if !exists {
			jgReply(w, 200, map[string]any{"code": 0, "exists": false})
			return
		}
		jgReply(w, 200, map[string]any{"code": 0, "exists": true, "data": rec.Data, "updated": rec.Updated})
	case "save":
		if len(req.Data) == 0 || len(req.Data) > 4096 || !json.Valid(req.Data) {
			jgReply(w, 400, map[string]any{"code": -1, "msg": "存档数据不对"})
			return
		}
		rec.Nick, rec.Pin, rec.Data, rec.Updated = nick, pinHash, req.Data, time.Now().UnixMilli()
		b, _ := json.Marshal(rec)
		if _, err := jgRedis("SET", key, string(b)); err != nil {
			jgReply(w, 503, map[string]any{"code": -1, "msg": "云存档暂时不可用"})
			return
		}
		jgReply(w, 200, map[string]any{"code": 0, "updated": rec.Updated})
	default:
		jgReply(w, 400, map[string]any{"code": -1, "msg": "未知操作"})
	}
}

func jgReply(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(v)
}

func jgHash(s string) string {
	h := sha256.Sum256([]byte(s))
	return hex.EncodeToString(h[:16])
}

// jgRedis runs one command against Upstash Redis over its REST API.
func jgRedis(args ...string) (string, error) {
	url, token := os.Getenv("KV_REST_API_URL"), os.Getenv("KV_REST_API_TOKEN")
	if url == "" || token == "" {
		url, token = os.Getenv("UPSTASH_REDIS_REST_URL"), os.Getenv("UPSTASH_REDIS_REST_TOKEN")
	}
	if url == "" || token == "" {
		return "", errors.New("redis not configured")
	}
	body, _ := json.Marshal(args)
	req, err := http.NewRequest(http.MethodPost, url, bytes.NewReader(body))
	if err != nil {
		return "", err
	}
	req.Header.Set("Authorization", "Bearer "+token)
	resp, err := (&http.Client{Timeout: 5 * time.Second}).Do(req)
	if err != nil {
		return "", err
	}
	defer resp.Body.Close()
	var out struct {
		Result any    `json:"result"`
		Error  string `json:"error"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&out); err != nil {
		return "", err
	}
	if out.Error != "" {
		return "", errors.New(out.Error)
	}
	switch v := out.Result.(type) {
	case nil:
		return "", nil
	case string:
		return v, nil
	case float64:
		return strconv.FormatInt(int64(v), 10), nil
	default:
		return fmt.Sprint(v), nil
	}
}
