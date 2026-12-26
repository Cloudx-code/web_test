# AGENTS.md：pp9yy.cn 网站协作指引（写给协作者的 AI Agent）

这个仓库就是 **https://www.pp9yy.cn** 的源码。现在由两个人（站长 yunxiong 和一位朋友）各自带着 agent 一起维护。动手前请完整读完本文件，尤其是第 4 节「上线规则」、第 5 节「性能要求」和第 6 节「非破坏性改动红线」。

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
| `public/index.html` | 首页，三个板块：🎵 音乐、🎮 游戏 · 正式版、🧪 游戏 · 测试版（测试版卡片是虚线框） | **共享文件**，只在对应板块里增删自己的卡片（见 7.2） |
| `public/music.html` | 音乐工具，依赖 `api/search`、`api/play`、`api/download` | yunxiong |
| `public/jiuguo.html` + `public/jiuguo-assets/stable/` | 小游戏「9锅割草」**正式版**（轻量网页构建：页面 + 两个素材包 + 分曲音乐，文件名带内容哈希；第 2、3 关素材开局后才下载，配乐只预下载下一首） | yunxiong。**不要手改**，源码在 yunxiong 本地 `jiuguo-game`，`python3 tools/build.py web` 打包 |
| `public/jiuguo-beta.html` + `public/jiuguo-assets/beta/` | 「9锅割草」**测试版**（战斗更新：局内解锁武器、武器与圣物合成、闪避、墓碑指引；存档与正式版分开，转正后删除） | yunxiong。**不要手改**，源码在 yunxiong 本地 `games/jiuguo-game`，`python3 tools/build.py web-beta` 打包 |
| `api/jg_save.go` | 9锅割草云存档接口（Upstash Redis，Redis key 前缀 `jg:`） | yunxiong。不要读写 `jg:` 前缀的数据 |
| `public/hotpot.html` + `public/hotpot-assets/` | 小游戏「9锅开涮」**正式版**（火锅食材合成，素材包 + 懒加载配乐，文件名带内容哈希） | yunxiong。**不要手改**，源码在 yunxiong 本地 |
| `public/hotpot-beta.html` + `public/hotpot-assets/beta/` | 「9锅开涮」**测试版**（下一版迭代，转正后删除） | yunxiong。**不要手改**，源码在 yunxiong 本地 |
| `public/meow-beta.html` + `public/meow-assets/beta/` | 「三喵弹弹乐」**测试版**（新游戏，弹球打砖块，转正后删除） | yunxiong。**不要手改**，源码在 yunxiong 本地 |
| `public/paw-parry-beta.html` + `public/paw-parry-assets/beta/` | 「猫爪弹反」**测试版**（新游戏，节奏弹反动作，存档 key `pawparry_beta_v1`，转正后删除） | yunxiong。**不要手改**，源码在 yunxiong 本地 `games/paw-parry` |
| `public/big-cat-beta.html` + `public/big-cat-assets/beta/` | 「大胃猫」**测试版**（新游戏，按菜单吃东西闯关，12 关，存档 key `bigcat_beta_v1`，转正后删除） | yunxiong。**不要手改**，源码在 yunxiong 本地 `games/big-cat` |
| `public/sea-beta.html` + `public/sea-assets/beta/` | 「深海大排档」**测试版**（新游戏，下潜、起网、切菜三段操作，存档 key `sea_beta_v1`，转正后删除） | yunxiong。**不要手改**，源码在 yunxiong 本地 `games/jiuguo-sea`，`node tools/build.mjs` 打包 |
| `public/syrup-beta.html` + `public/syrup-assets/beta/` | 「糖水决堤」旧测试版（已被「今年收成不错」取代，首页入口已撤，文件保留；three.js 3D 自动化工厂经营，存档 key `syrup_beta_v5`，转正后删除） | yunxiong。**不要手改**，源码在 yunxiong 本地 `games/syrup-dam`，`node tools/build.mjs` 打包 |
| `public/harvest-beta.html` + `public/harvest-assets/beta/` | 「今年收成不错」**测试版**（新游戏，种田收割 + 自动化经营，WebGL2 画手绘素材，画布按屏幕真实像素画、卡顿时自动降档，存档 key `harvest_beta_v1`，转正后删除） | yunxiong。**不要手改**，源码在 yunxiong 本地 `games/harvest`，`node tools/build.mjs` 打包 |
| `public/isle-beta.html` + `public/isle-assets/beta/` | 「灵兽岛」**测试版**（新游戏，宝可梦式探索收集对战，转正后删除） | yunxiong。**不要手改**，源码在 yunxiong 本地 |
| `public/marble.html` + `public/marble-assets/stable/` | 小游戏「平衡球」**正式版**（Three.js + cannon-es 的 3D 滚球，8 关，程序和配乐文件名带内容哈希，存档 key `marble_v1`；测试版已按规则删除，再迭代时重新发 `marble-beta.html` + `marble-assets/beta/`） | yunxiong。**不要手改**，源码在 yunxiong 本地 |
| `vercel.json` 里的 `headers` | yunxiong 的游戏素材目录（`hotpot-assets`、`marble-assets`、`jiuguo-assets`）长期缓存 `max-age=31536000, immutable`：里面的文件名都带内容哈希，内容变了文件名就变。**往这些目录放文件必须带哈希** | yunxiong |
| `public/pp-wallet.js` | **全站金币钱包**：所有小游戏共享一份金币 | yunxiong。**共享文件**，接入方法见 7.5；要改先和 yunxiong 商量 |
| `public/lol.html` + `api/lol_query.go`、`public/image-demo.html`、`public/weibo-hot-analysis-report.html` | 已从首页撤下入口，但文件保留，原链接仍可访问 | 未经 yunxiong 同意不要删除 |
| `public/version.json`、`public/avatar.png` | 早期的部署标记和图片 | 别动 |

## 4. 上线规则（必须遵守）

1. **推 master 前必须得到你的用户（人类）明确同意**，因为推上去就是公网上线。
2. **新东西先上测试版**：新页面先以 `public/<slug>-beta.html` 上线，首页卡片标注「测试版」；人类确认没问题后再「转正」成 `public/<slug>.html`。**正式版不要频繁改。** 转正后，同一个游戏的测试版页面、测试版素材目录和首页测试版卡片一并删除（yunxiong 定的规则，这是第 6 节第 2 条的例外）；之后再迭代时重新发测试版，转正后再删。
3. 只改自己负责的文件。动到共享文件（`index.html`、`vercel.json`、`go.mod`）时，改动越小越好，不要整文件重写或重新格式化。
4. 上线前对照第 5、6 节自查；上线后按第 9 节做验证，并把验证结果（包括体积和加载时间的数字）告诉你的用户。

## 5. 性能要求（硬指标）

这个站在国内很多网络下很慢（见第 10 节），性能问题会直接把用户劝退。下面是硬指标，不达标就不要上线。

### 5.1 加载体积与速度
| 指标 | 要求 |
|---|---|
| 单个 HTML 页面（压缩后传输） | ≤ 300 KB |
| 首屏总传输量（能开始使用前必须下载的全部内容） | ≤ 1 MB |
| 模拟 4G 弱网（约 190 KB/s、延迟 150 ms）下到「可以开始用」 | ≤ 8 秒 |
| 单个图片 / 音频文件 | ≤ 500 KB；音频一律懒加载（用到哪首下哪首） |

- **不要把大图片、音频 base64 内嵌进 HTML**。资源放 `public/<slug>-assets/`，文件名带内容哈希（如 `art.e08e444b.json`），方便长期缓存。
- 图片先压缩（调色板 PNG / WebP），能合并就合并，不要发几十个零碎小请求。
- **不要依赖外部 CDN**（Google Fonts、jsDelivr、unpkg 等在国内又慢又不稳定），字体用系统字体，第三方库下载下来自己托管。
- 加载期间要有进度或占位提示，不能白屏；资源加载失败要有「点我重试」，不能卡死在「加载中」。
- 上线前用 `curl -w "%{size_download} %{time_total}"` 和 Playwright 限速各测一次，把数字写进提交说明或告诉人类。可以参考 `jiuguo`（9锅割草正式版）：页面 189 KB + 首屏素材包 455 KB（第 2、3 关的素材 402 KB 等开局后再后台加载），压缩后首屏传输约 425 KB，限速下约 4 秒可以开始。

### 5.2 运行时（尤其是小游戏）
- 中端手机要稳 60 帧左右：用 `requestAnimationFrame`；同屏实体数量设上限（比如敌人 ≤ 400、粒子 ≤ 500）；碰撞检测用空间网格，不要每帧做全量两两比较。
- 帧间隔 `dt` 必须夹在 `[0, 0.05]` 秒之间。按钮回调里重置计时会让 `dt` 变成负数，曾经导致游戏卡死。
- 页面切到后台（`visibilitychange`）要自动暂停；Canvas 的 `devicePixelRatio` 最多按 2 算。
- 不要内存泄漏：定时器、事件监听、音频节点用完就清理；长期增长的数组要有上限或定期清理。
- 手机竖屏优先，单手能操作；交互元素足够大（≥ 40 px），游戏画布加 `touch-action: none`。

### 5.3 后端接口（Go）
- 对外部服务的请求必须设超时（≤ 5 秒）；请求体用 `io.LimitReader` 限制大小；入参全部校验。
- 不写无上限的循环或递归；对外公开、可被刷的接口要做限流或失败计数（参考 `api/jg_save.go` 的口令错误锁定）。
- 返回 JSON 并设置 `Cache-Control`；出错返回明确的中文提示，不要把内部错误细节或密钥打出来。

## 6. 非破坏性改动红线（违反任何一条都不要推）

1. **只做增量，不做破坏**：新功能用新文件、新前缀、新目录实现，不要为了自己的需求去改写别人的页面或代码。
2. **已公开的网址不删、不改名**：任何 `public/` 下的页面都可能已经被分享出去。要下线只从首页撤掉入口，文件保留；真要删，先征得 yunxiong 同意。
3. **最小 diff**：不要整文件重写、不要批量重新格式化、不要顺手「优化」无关代码。提交前看 `git diff --stat`，确认只动了预期的文件和行数；`git add` 写明具体路径，不要一把 `git add -A`。
4. **不碰危险操作**：禁止 `git push --force`、禁止改写已推送的历史、禁止 `git reset --hard` 远端分支；禁止在仓库里 `rm -rf` 目录；不要升级或改动共享的 Go 依赖、不要改 `go.mod` 的模块名。
5. **数据安全**：Redis key 一律加自己项目前缀；**禁止** `FLUSHALL`、`FLUSHDB`，禁止按通配符批量 `DEL`；不要读写别人的前缀（如 `jg:`）。浏览器本地存储的 key 也要加项目前缀；已上线的存档格式只能向后兼容地扩展，不能改坏老玩家的存档。全站钱包的 key（`pp9yy.wallet`、`pp9yy.wallet.beta`）只能通过 `pp-wallet.js` 读写。
6. **共享配置只追加**：`vercel.json` 只追加自己的函数条目，不改别人的；`index.html` 只在自己的卡片范围内改。
7. **不提交密钥**：任何 token、密码、`.env` 都不能进仓库，也不能打印到日志、提交说明或聊天里。
8. **出事先回滚**：上线后发现网站坏了，用 `git revert <提交>` 生成一个反向提交再推送（不要 reset），立刻告诉人类，然后再慢慢排查。

## 7. 常见任务怎么做

### 7.1 新增一个页面 / 小游戏
- 静态页面放 `public/<slug>.html`，`slug` 用英文小写加连字符，比如 `snake-game`；先以 `<slug>-beta.html` 上测试版。
- 体积大的资源放 `public/<slug>-assets/`，文件名带内容哈希。更新时换新文件名，并删除自己目录里不再引用的旧文件。
- 必须满足第 5 节的性能指标；页面里加错误兜底提示，出错时屏幕上显示错误信息，方便用户截图反馈。
- 游戏要接入全站金币钱包（见 7.5）：玩家玩你的游戏能赚金币，也能花在别的游戏里赚来的金币。

### 7.2 在首页加入口卡片
在 `public/index.html` 对应板块的 grid 里追加一张卡片，沿用现有的 class。测试版卡片放「🧪 游戏 · 测试版」板块（`<div class="grid beta">`），转正后把卡片移到「🎮 游戏 · 正式版」板块（`<div class="grid">`）：

```html
      <div class="card">
        <div>
          <div class="name">🎮 你的游戏名 · 测试版</div>
          <div class="summary">一句话介绍玩法，说明是测试版。</div>
        </div>
        <a class="btn" href="/your-slug-beta.html">进入测试版</a>
      </div>
```

- 游戏按正式版 / 测试版分别放两个游戏板块；既不是音乐也不是游戏的页面，先和 yunxiong 商量要不要新开板块。
- 不要改动别人的卡片和整体样式。

### 7.3 新增后端接口（Go）
- 在 `api/` 下新建 `<name>.go`，写成 `package handler`，导出一个 `func Xxx(w http.ResponseWriter, r *http.Request)`。辅助函数加上自己的前缀，避免和别的文件重名。
- 在 `vercel.json` 的 `functions` 里**追加**一行：`"api/<name>.go": { "runtime": "@vercel/go@3.4.0" }`。
- 本地先跑 `go build ./api/` 和 `go vet ./api/`，最好再写个 `httptest` 小测试，通过了再推。
- 共享逻辑放 `internal/<your-pkg>/`。不要改别人的 `internal/` 包。

### 7.4 需要存数据
- 已经接入 Upstash Redis（Vercel 环境变量 `KV_REST_API_URL` / `KV_REST_API_TOKEN`，或 `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`），用 REST 调用即可，写法可参考 `api/jg_save.go` 里的 `jgRedis`。
- Redis key 一律加自己项目的前缀（如 `snake:`），遵守第 6 节第 5 条。
- 如果数据库还没开通，或者你需要新的环境变量，找 yunxiong 去 Vercel 后台配置。

### 7.5 接入全站金币钱包（每个小游戏都要接）
pp9yy 上的小游戏共用一份金币：玩家在任何一个游戏里赚的金币，都可以拿到别的游戏里买道具。钱包是纯前端的，存在浏览器本地存储里，代码在 `public/pp-wallet.js`。本地存储按「协议 + 域名 + 端口」隔离：线上只有 `https://www.pp9yy.cn` 这一个地址（裸域名 `pp9yy.cn` 不解析），所以线上所有页面共用一个钱包；本地用 `localhost` 或直接双击打开的页面是另一份钱包，互不影响。

```html
<script src="/pp-wallet.js"></script>
<script>
  PPWallet.coins();                          // 读余额，游戏界面上要显示出来
  PPWallet.add(25, '贪吃蛇');                 // 一局结束时按表现发金币，第二个参数写游戏名
  if (PPWallet.spend(80, '贪吃蛇:金色皮肤')) { /* 扣款成功，发放道具 */ } else { /* 提示金币不足 */ }
  PPWallet.onChange(c => showCoins(c));      // 余额变化（包括在别的标签页里变化）时刷新显示
</script>
```

1. **只做增减，不要直接写余额**：赚钱用 `add(n)`，花钱用 `spend(n)`，先确认 `spend` 返回 `true` 再发道具。不要自己 `localStorage.setItem('pp9yy.wallet', ...)`，也不要先读出余额、算好再整个写回去，否则同时开着几个游戏页面时会把别的页面刚赚的金币覆盖掉。钱包对象里可能有别人写入的字段（如 `migrated`），不要删。
2. **一局只结算一次**：发金币的代码要防重复执行（比如结算界面重新渲染、玩家连点「再来一局」时不能重复发）。局内捡金币可以先累计在内存里，每隔几秒或页面切到后台（`visibilitychange`、`pagehide`）时再一次性 `add`，不要每捡一个就写一次。
3. **测试版自动隔离**：文件名以 `-beta.html` 结尾的页面会自动使用测试钱包 `pp9yy.wallet.beta`，测试时刷的金币不会进正式钱包。测试页面的文件名如果不以 `-beta.html` 结尾，就在引入脚本之前写 `window.PP_CHANNEL = 'beta'`。游戏自己的道具记录也要区分测试版和正式版（比如测试版用 `snake_beta_` 前缀）。
4. **金币的价值要统一**：参考「9锅割草」，认真玩一局（约 8 分钟）大约能赚 700–1000 金币。新游戏按每分钟 80–120 金币的量级发放，不要一局发几万，否则别的游戏里的道具就不值钱了。道具定价建议：一次性消耗品 30–150，永久强化或皮肤 200–1500（参考：9锅割草的强化每级 30–400）。
5. **道具记录自己存**：比如「买了哪个皮肤」存在你自己前缀的 key 里（如 `snake_skins`），钱包里只放金币。
6. **不要用自己的存档覆盖钱包**：如果你的游戏有云存档或导入存档功能，只同步你自己的游戏进度，不要用存档里的金币数去覆盖钱包余额（玩家在别的游戏里花掉的金币会被「恢复」回来）。
7. **不能让作弊入口进正式钱包**：不要清空或重置钱包；调试用的加金币、加速（类似 `?speed=`）、自动挂机之类的入口，只能在测试钱包或纯内存里生效，正式版页面上要么关掉，要么不发金币。
8. `pp-wallet.js` 是共享文件。需要新方法先和 yunxiong 商量，只能向后兼容地扩展，已有的方法和存储格式不能改。
9. 已知限制：钱包只存在当前浏览器里，换手机或换浏览器金币不会跟着走，iPhone Safari 7 天不访问还会被清掉（见第 10 节）；多个标签页在同一瞬间同时改钱包时，理论上可能丢一笔账。以后做跨设备同步由 yunxiong 统一实现，不要各自做一套。

## 8. 协作规则（两个人 + 两个 agent 同时改）

1. **开工前**先跑 `git pull --rebase`；**推送前**再跑一次 `git pull --rebase`，有冲突就手动合并，不要用自己的版本直接覆盖。
2. 推荐流程：建分支（`feat/<slug>-xxx`）→ 推分支 → 开 PR → 用 Vercel 预览地址自测 → 人类确认后再合并到 master。很小的改动（比如改文案、加卡片）可以在人类同意后直接推 master。
3. 提交信息格式：`feat|fix|perf|chore: 简述`，中英文都行。一个提交只做一件事；性能相关改动写上前后的体积和耗时数字。
4. 改 `index.html`、`vercel.json` 这类共享文件之前，先在 PR 描述或群里说一声改哪几行。
5. 历史上有自动任务（作者显示为 MM Assistant / OpenClaw Assistant）会定时往 master 推送，比如微博热搜每 30 分钟更新一次，2026-04 之后已经停了。如果它恢复了，master 会频繁变化，第 1 条规则就更重要。

## 9. 上线后必须做的验证

```bash
# 1) 等新版本生效：直到返回 200，且线上内容和本地文件一致
curl -s -o /tmp/live.html -w "%{http_code}\n" "https://www.pp9yy.cn/<slug>.html?nc=$RANDOM"
cmp /tmp/live.html public/<slug>.html && echo "已是新版本"

# 2) 体积与耗时（对照第 5 节）
curl -s -o /dev/null -H "Accept-Encoding: br, gzip" -w "传输 %{size_download}B 用时 %{time_total}s\n" "https://www.pp9yy.cn/<slug>.html"

# 3) 首页卡片在不在
curl -s "https://www.pp9yy.cn/?nc=$RANDOM" | grep -c "<slug>"

# 4) 接口（如果改了 Go）
curl -s -X POST -H 'Content-Type: application/json' -d '{...}' https://www.pp9yy.cn/api/<name>

# 5) 回归：别人的页面没被你弄坏
for p in "" music.html jiuguo.html hotpot.html; do curl -s -o /dev/null -w "$p %{http_code}\n" "https://www.pp9yy.cn/$p"; done
```

- 再用手机竖屏实测一遍，也可以用 Playwright 模拟 iPhone（WebKit 内核）和安卓（Chromium 内核），并用 CDP 限速模拟 4G 测加载时间。
- 静态改动一般 1 分钟内生效；改了 Go 函数要等 3–5 分钟。如果超过 10 分钟还是旧版本，让 yunxiong 去 Vercel 看部署日志。
- 验证发现问题：按第 6 节第 8 条先回滚，再排查。

## 10. 已知的坑

- **国内访问慢**：域名没有备案，服务器在海外（Vercel）。部分国内网络（比如公司网络）下载只有每秒十几 KB，所以第 5 节的性能指标是硬要求。
- **微信**：在微信里直接点开 `.html` 文件只是预览，JS 不会运行；分享时要发网址。网址在微信内置浏览器里也可能弹安全提示。
- **iPhone Safari** 会清掉 7 天没访问过的网站本地存储（localStorage）。重要进度要做云存档，或者至少提醒用户。
- `vercel.json` 改坏会导致整站部署失败。失败时 Vercel 会保留上一个成功的版本，但新改动不会上线。

## 11. 权限与联系人

- 仓库：GitHub `Cloudx-code/web_test`（公开仓库）。要直接推送，需要仓库主人在 GitHub 上把你加为 Collaborator（Settings → Collaborators）；或者 fork 后提 PR。
- 站长 / 仓库主人：yunxiong。Vercel 后台、环境变量、阿里云域名都只有他能操作。
- 「9锅割草」的源码和构建脚本在 yunxiong 本地，不在本仓库。本仓库里的 `jiuguo*.html` 和 `jiuguo-assets/` 都是构建产物。
