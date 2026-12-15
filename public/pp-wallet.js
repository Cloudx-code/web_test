/* pp9yy 全站钱包 v1：同一个域名下的所有小游戏共享一份金币。
 *
 * 用法：
 *   <script src="/pp-wallet.js"></script>
 *   PPWallet.coins()                 // 当前余额
 *   PPWallet.add(30, '贪吃蛇')        // 玩游戏赚到金币（第二个参数写游戏名，进入流水记录）
 *   PPWallet.spend(80, '贪吃蛇:皮肤')  // 花金币，余额不足返回 false
 *   PPWallet.onChange(c => ...)      // 余额变化时回调（包括别的标签页里的变化）
 *
 * 文件名以 -beta.html 结尾的页面（或页面里先设置 window.PP_CHANNEL = 'beta'）自动使用测试钱包，
 * 测试时刷的金币不会混进正式钱包。钱包对象里可能有别的游戏写入的字段（如 migrated），只能整体读改写、不能删。
 * 规则见仓库根目录 AGENTS.md 的 7.5 节「接入全站金币钱包」。
 */
(function () {
  var beta = window.PP_CHANNEL === 'beta' || /-beta(\.html)?$/.test(location.pathname);
  var KEY = beta ? 'pp9yy.wallet.beta' : 'pp9yy.wallet';
  var mem = { coins: 0, log: [] }, lastWriteOk = true;
  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || { coins: 0, log: [] }; } catch (e) { return mem; }
  }
  function write(w) {
    mem = w;
    try { localStorage.setItem(KEY, JSON.stringify(w)); return true; } catch (e) { return false; }
  }
  function emit(c) {
    try { window.dispatchEvent(new CustomEvent('ppwallet', { detail: { coins: c } })); } catch (e) { }
  }
  var api = {
    key: KEY,
    beta: beta,
    coins: function () { return Math.max(0, read().coins | 0); },
    add: function (n, src) {
      n = Math.round(n) || 0;
      src = String(src || '');
      var w = read(), now = Date.now(), log = w.log || [], last = log[0];
      w.coins = Math.max(0, (w.coins | 0) + n);
      w.updated = now;
      // 同一来源 10 分钟内的连续收支合并成一条流水，避免逐个金币刷满记录
      if (n && last && last.src === src && now - last.t < 600000) { last.n += n; last.t = now; }
      else if (n) w.log = [{ t: now, n: n, src: src }].concat(log).slice(0, 30);
      lastWriteOk = write(w);
      if (lastWriteOk) emit(w.coins);
      return w.coins;
    },
    spend: function (n, what) {
      n = Math.round(n) || 0;
      if (n <= 0 || api.coins() < n) return false;
      api.add(-n, what);
      return lastWriteOk;
    },
    onChange: function (fn) {
      window.addEventListener('ppwallet', function (e) { fn(e.detail.coins); });
      window.addEventListener('storage', function (e) { if (e.key === KEY) fn(api.coins()); });
    },
  };
  window.PPWallet = api;
})();
