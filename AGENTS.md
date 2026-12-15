# AGENTS.md：pp9yy.cn 网站协作指引（写给协作者的 AI Agent）

这个仓库就是 **https://www.pp9yy.cn** 的源码。现在由两个人（站长 yunxiong 和一位朋友）各自带着 agent 一起维护。动手前请完整读完本文件，尤其是「上线规则」和「协作规则」。

## 1. 部署链路（一句话：push master = 公网上线）

```
GitHub: Cloudx-code/web_test 的 master 分支
   │  push 后 Vercel 自动构建部署（静态改动约 1 分钟，含 Go 函数改动约 3–5 分钟）
   ▼
Vercel 生产环境 ──► www.pp9yy.cn（阿里云 DNS 的 CNAME 指向 Vercel）
```

- **推到 master 就会直接上线给所有人看**，没有额外的审批环节。
- 推到其他分支或开 PR 时，Vercel 通常会生成一个预览地址（在 PR 的 checks / Vercel bot 评论里），用它自测，不影响正式站。
- Vercel 项目、域名 DNS 都在 yunxiong 名下。要看部署日志、改环境变量、改 DNS，请找 yunxiong，**不要自己尝试**。

## 2. 目录结构

| 路径 | 作用 | 说明 |
|---|---|---|
| `public/` | **网站根目录**，里面的文件按原路径对外提供 | `public/xxx.html` 就是 `https://www.pp9yy.cn/xxx.html` |
| `api/*.go` | Vercel Go Serverless 函数，路径即接口地址 | `api/search.go` 就是 `/api/search`；**每个新函数都要在 `vercel.json` 里登记** |
| `internal/` | Go 共享代码（音乐源、LOL 查询等） | `api/` 里的函数会 import |
| `vercel.json` | Vercel 配置（Go 函数 runtime 列表） | 改错一个逗号整站部署都会失败，改完务必校验 JSON |
| `main.go`、`static/`、`music-fetcher/`、`downloads/`、`README.md` | 早期的本地音乐下载命令行工具 / 旧版页面 | **不参与网站部署**，不要改也不要删 |

## 3. 现有页面和归属

| 页面 | 状态 | 负责人 / 注意 |
|---|---|---|
| `public/index.html` | 首页，两个板块：🎵 音乐、🎮 游戏 | **共享文件**，只在对应板块里增删自己的卡片（见第 5 节） |
| `public/music.html` | 音乐工具，依赖 `api/search`、`api/play`、`api/download` | yunxiong |
| `public/jiuguo.html` | 小游戏「9锅割草」**正式版**（单文件构建产物） | yunxiong。**不要手改**，源码不在本仓库 |
| `public/jiuguo-beta.html` + `public/jiuguo-assets/beta/` | 「9锅割草」**测试版**（轻量网页构建：页面 + 素材包 + 分曲音乐，文件名带内容哈希） | yunxiong。**不要手改**，有需求请告诉 yunxiong |
| `api/jg_save.go` | 9锅割草云存档接口（Upstash Redis，Redis key 前缀 `jg:`） | yunxiong。不要读写 `jg:` 前缀的数据 |
| `public/lol.html` + `api/lol_query.go`、`public/image-demo.html`、`public/weibo-hot-analysis-report.html` | 已从首页撤下入口，但文件保留，原链接仍可访问 | 未经 yunxiong 同意不要删除 |
| `public/version.json`、`public/avatar.png` | 早期的部署标记和图片 | 别动 |

## 4. 上线规则（必须遵守）

1. **推 master 前必须得到你的用户（人类）明确同意**，因为推上去就是公网上线。
2. **新东西先上测试版**：新页面先以 `public/<slug>-beta.html` 上线，首页卡片标注「测试版」；人类确认没问题后再「转正」成 `public/<slug>.html`。**正式版不要频繁改。**
3. 只改自己负责的文件。动到共享文件（`index.html`、`vercel.json`、`go.mod`）时，改动越小越好，不要整文件重写或重新格式化。
4. 每次上线后都要按第 7 节做验证，并把验证结果告诉你的用户。

## 5. 常见任务怎么做

### 5.1 新增一个页面 / 小游戏
- 静态页面放 `public/<slug>.html`，`slug` 用英文小写加连字符，比如 `snake-game`。
- 体积大的资源（图片、音频、数据）放 `public/<slug>-assets/`，**文件名带内容哈希**（如 `art.e08e444b.json`），这样浏览器能放心缓存，更新时换新文件名，再删掉旧文件。
- **首屏要轻**：这个站在国内部分网络下很慢（见第 8 节）。目标是首屏传输 < 1 MB。不要把大图片、音频 base64 内嵌进 HTML；音乐、后续关卡资源懒加载。可以参考 `jiuguo-beta.html`：页面 128 KB、素材包 630 KB，音乐边玩边下。
- 手机竖屏优先，单手能玩；页面里加错误兜底提示，出错时屏幕上显示错误信息，方便用户截图反馈。

### 5.2 在首页加入口卡片
在 `public/index.html` 对应板块的 `<div class="grid">` 里追加一张卡片，沿用现有的 class：

```html
      <div class="card">
        <div>
          <div class="name">🎮 你的游戏名 · 测试版</div>
          <div class="summary">一句话介绍玩法，说明是测试版。</div>
        </div>
        <a class="btn" href="/your-slug-beta.html">进入测试版</a>
      </div>
```

- 游戏放「🎮 游戏」板块；既不是音乐也不是游戏的页面，先和 yunxiong 商量要不要新开板块。
- 不要改动别人的卡片和整体样式。

### 5.3 新增后端接口（Go）
- 在 `api/` 下新建 `<name>.go`，写成 `package handler`，导出一个 `func Xxx(w http.ResponseWriter, r *http.Request)`。辅助函数加上自己的前缀，避免和别的文件重名。
- 在 `vercel.json` 的 `functions` 里加一行：`"api/<name>.go": { "runtime": "@vercel/go@3.4.0" }`。
- 本地先跑 `go build ./api/` 和 `go vet ./api/`，通过了再推。
- 共享逻辑放 `internal/<your-pkg>/`。不要改别人的 `internal/` 包。

### 5.4 需要存数据
- 已经接入 Upstash Redis（Vercel 环境变量 `KV_REST_API_URL` / `KV_REST_API_TOKEN`，或 `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`），用 REST 调用即可，写法可参考 `api/jg_save.go` 里的 `jgRedis`。
- Redis key 一律加自己项目的前缀（如 `snake:`），**不要读写 `jg:` 开头的 key**。
- 如果数据库还没开通，或者你需要新的环境变量，找 yunxiong 去 Vercel 后台配置。

## 6. 协作规则（两个人 + 两个 agent 同时改）

1. **开工前**先跑 `git pull --rebase`；**推送前**再跑一次 `git pull --rebase`，有冲突就手动合并。
2. **禁止** `git push --force` 到 master，禁止改写已推送的历史。
3. 推荐流程：建分支（`feat/<slug>-xxx`）→ 推分支 → 开 PR → 用 Vercel 预览地址自测 → 人类确认后再合并到 master。很小的改动（比如改文案、加卡片）可以在人类同意后直接推 master。
4. 提交信息格式：`feat|fix|perf|chore: 简述`，中英文都行。一个提交只做一件事。
5. 改 `index.html`、`vercel.json` 这类共享文件之前，先在 PR 描述或群里说一声改哪几行。
6. 历史上有自动任务（作者显示为 MM Assistant / OpenClaw Assistant）会定时往 master 推送，比如微博热搜每 30 分钟更新一次，2026-04 之后已经停了。如果它恢复了，master 会频繁变化，第 1 条规则就更重要。

## 7. 上线后必须做的验证

```bash
# 1) 等新版本生效：直到返回 200，且线上内容和本地文件一致
curl -s -o /tmp/live.html -w "%{http_code}\n" "https://www.pp9yy.cn/<slug>.html?nc=$RANDOM"
cmp /tmp/live.html public/<slug>.html && echo "已是新版本"

# 2) 首页卡片在不在
curl -s "https://www.pp9yy.cn/?nc=$RANDOM" | grep -c "<slug>"

# 3) 接口（如果改了 Go）
curl -s -X POST -H 'Content-Type: application/json' -d '{...}' https://www.pp9yy.cn/api/<name>

# 4) 回归：别人的页面没被你弄坏
for p in "" music.html jiuguo.html jiuguo-beta.html; do curl -s -o /dev/null -w "$p %{http_code}\n" "https://www.pp9yy.cn/$p"; done
```

- 再用手机竖屏实测一遍，也可以用 Playwright 模拟 iPhone（WebKit 内核）和安卓（Chromium 内核）。
- 静态改动一般 1 分钟内生效；改了 Go 函数要等 3–5 分钟。如果超过 10 分钟还是旧版本，让 yunxiong 去 Vercel 看部署日志。

## 8. 已知的坑

- **国内访问慢**：域名没有备案，服务器在海外（Vercel）。部分国内网络（比如公司网络）下载只有每秒十几 KB，所以页面必须轻。
- **微信**：在微信里直接点开 `.html` 文件只是预览，JS 不会运行；分享时要发网址。网址在微信内置浏览器里也可能弹安全提示。
- **iPhone Safari** 会清掉 7 天没访问过的网站本地存储（localStorage）。重要进度要做云存档，或者至少提醒用户。
- **密钥**：不要把任何 token、密码、`.env` 提交进仓库，也不要打印到日志或聊天里。Upstash 的 token 只放在 Vercel 环境变量里。
- `vercel.json` 改坏会导致整站部署失败。失败时 Vercel 会保留上一个成功的版本，但新改动不会上线。

## 9. 权限与联系人

- 仓库：GitHub `Cloudx-code/web_test`（公开仓库）。要直接推送，需要仓库主人在 GitHub 上把你加为 Collaborator（Settings → Collaborators）；或者 fork 后提 PR。
- 站长 / 仓库主人：yunxiong。Vercel 后台、环境变量、阿里云域名都只有他能操作。
- 「9锅割草」的源码和构建脚本在 yunxiong 本地，不在本仓库。本仓库里的 `jiuguo*.html` 和 `jiuguo-assets/` 都是构建产物。
