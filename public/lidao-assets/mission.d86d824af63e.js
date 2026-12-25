'use strict';
const ART={"night":"/lidao-assets/night.054e5f3fe8bb.webp","series":"/lidao-assets/series.977d04ee485b.webp","roy-user-views":"/lidao-assets/roy-user-views.2d7878379568.webp","liu-views":"/lidao-assets/liu-views.bb134bf834ee.webp","jiu-views":"/lidao-assets/jiu-views.3b813a19f0e1.webp","yun-views":"/lidao-assets/yun-views.46caf61d88e3.webp","infected":"/lidao-assets/infected.a7eee6498e25.webp","roy":"/lidao-assets/roy.7a6fd1daae3b.webp","liu":"/lidao-assets/liu.58139f06ca54.webp","jiu":"/lidao-assets/jiu.5746bdea724f.webp","yun":"/lidao-assets/yun.9a983f3cbeca.webp","xiaoyuan":"/lidao-assets/xiaoyuan.e99412f6899c.webp","cai":"/lidao-assets/cai.2fa46da13114.webp","op-roy":"/lidao-assets/op-roy.372b35ef34f2.webp","op-liu":"/lidao-assets/op-liu.7bd16db503a2.webp","op-jiu":"/lidao-assets/op-jiu.f5ed1af95463.webp","op-yun":"/lidao-assets/op-yun.efd50182fd21.webp","poster-01-win":"/lidao-assets/poster-01-win.b5eeb193d0ef.webp","poster-01-loss":"/lidao-assets/poster-01-loss.3aa6b6579b34.webp","poster-02-win":"/lidao-assets/poster-02-win.1a85999a59b7.webp","poster-02-loss":"/lidao-assets/poster-02-loss.fd924b042c37.webp","poster-03-win":"/lidao-assets/poster-03-win.dd4dc4d5bb13.webp","poster-03-loss":"/lidao-assets/poster-03-loss.8fef457f076a.webp","poster-12-win":"/lidao-assets/poster-12-win.1fd3215e015b.webp","poster-12-loss":"/lidao-assets/poster-12-loss.75b09e9c2e56.webp","poster-13-win":"/lidao-assets/poster-13-win.5e7f017db371.webp","poster-13-loss":"/lidao-assets/poster-13-loss.9939b1498ee7.webp","poster-23-win":"/lidao-assets/poster-23-win.6ac61dfca8da.webp","poster-23-loss":"/lidao-assets/poster-23-loss.8e54d3cf8a15.webp","poster-0-win":"/lidao-assets/poster-0-win.12d880c74375.webp","poster-0-loss":"/lidao-assets/poster-0-loss.d8d2d449783b.webp","poster-1-win":"/lidao-assets/poster-1-win.0cc20229fa3f.webp","poster-1-loss":"/lidao-assets/poster-1-loss.a8efc2caa039.webp","poster-2-win":"/lidao-assets/poster-2-win.66a2514b0113.webp","poster-2-loss":"/lidao-assets/poster-2-loss.639fc3871003.webp","poster-3-win":"/lidao-assets/poster-3-win.0e6dbe66b385.webp","poster-3-loss":"/lidao-assets/poster-3-loss.13c28a92d794.webp","royFace":"/lidao-assets/royFace.7440bc9d7b59.webp","royCap":"/lidao-assets/royCap.bf35932326d9.webp","liuFace":"/lidao-assets/liuFace.9aa23a75e218.webp","liuCap":"/lidao-assets/liuCap.4fc850ace9d1.webp","jiuFace":"/lidao-assets/jiuFace.457c3915ad4d.webp","jiuCap":"/lidao-assets/jiuCap.393322f1532b.webp","yunFace":"/lidao-assets/yunFace.5ae9e7bb9680.webp","yunCap":"/lidao-assets/yunCap.8edd6ce57bb7.webp","dogFace":"/lidao-assets/dogFace.52ac21926ebb.webp","dogCap":"/lidao-assets/dogCap.bcc9ddbfbedf.webp","caiFace":"/lidao-assets/caiFace.c49e371927ba.webp","caiCap":"/lidao-assets/caiCap.0549e3b07273.webp"}, AUDIO_URLS=["/lidao-assets/action.dca4c6f87a2b.m4a","/lidao-assets/world.4a7b08fb5aa1.m4a","/lidao-assets/rain.5320bc9b28d8.m4a","/lidao-assets/supply.979540bddf4a.m4a","/lidao-assets/bark.df43dd5cc2bc.wav","/lidao-assets/encounters.a6a0c392acff.m4a","/lidao-assets/score-explore.151043fa4d9e.mp3","/lidao-assets/score-horde.662819366bd9.mp3","/lidao-assets/score-anchor.b98210ab275b.mp3"], RIG_URLS={"inflate":"/lidao-assets/inflate.24d7af8c9e2e.js","royRig":"/lidao-assets/royRig.01f7f66681e0.bin","liuRig":"/lidao-assets/liuRig.263b3f506c7c.bin","jiuRig":"/lidao-assets/jiuRig.a4df827d9047.bin","yunRig":"/lidao-assets/yunRig.b3e82436071d.bin","dogRig":"/lidao-assets/dogRig.260727245f5b.bin","caiRig":"/lidao-assets/caiRig.3c1e9e3fc97f.bin","dog":"/lidao-assets/pup.50a039d2244e.json"};
// Both paths decode exactly the same file. No external service is used.
let ldInflateReady;
async function ldUnzip(bytes){
  if(typeof DecompressionStream==='function'){
    const out=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Uint8Array(await new Response(out).arrayBuffer())
  }
  if(!ldInflateReady)ldInflateReady=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src=RIG_URLS.inflate;
    script.onload=()=>window.ldInflate?resolve(window.ldInflate):reject(Error('解压组件未加载'));
    script.onerror=()=>reject(Error('网络中断'));
    document.head.appendChild(script)
  }).catch(e=>{ldInflateReady=null;throw e});
  return (await ldInflateReady)(bytes)
}
function ldExpandRig(bytes){
  const src=new DataView(bytes.buffer,bytes.byteOffset,bytes.length);
  if(bytes.length<20||src.getUint32(0,true)!==0x3632444c)throw Error('模型格式错误');
  const head=src.getUint32(4,true),body=src.getUint32(8,true);
  if(12+head+body!==bytes.length||head<8)throw Error('模型分段不完整');
  function restore(from,size,skin){
    const start=skin?16+64*19:8,stride=skin?20:14;
    const num=src.getUint32(from+(skin?4:0),true),count=src.getUint32(from+(skin?8:4),true);
    if(!num||num>=65536||!count||count%3||start+stride*num+count*2!==size)throw Error('模型顶点数量错误');
    const out=new Uint8Array(size);
    out.set(bytes.subarray(from,from+start));
    let k=from+start;
    for(let i=0;i<stride;i++){
      let a=0;
      for(let j=0;j<num;j++){
        a=(a+bytes[k++])&255;
        out[start+stride*j+i]=a
      }
    }
    const indices=new Uint16Array(out.buffer,start+stride*num,count);
    let last=0;
    for(let i=0;i<count;i++){
      last=(last+bytes[k+i]+256*bytes[k+count+i])&65535;
      if(last>=num)throw Error('模型网格不完整');
      indices[i]=last
    }
    return out
  }
  return {mesh:restore(12,head,false),body:body?restore(12+head,body,true):null}
}

// Web-only adaptation. Use the same test wallet as the other beta games.
const ldWallet=window.PPWallet;
function ldBalance(){
  const amount=ldWallet.coins();
  write('betaCoins',amount);
  write('pauseBalance',amount+' 金币');
  if(flow.state!=='pause'||!game)return;
  const bought=game.extraPack,full=game.meds>=AID_CAP;
  $('packOffer').disabled=!!bought||full||amount<60;
  write('packLabel',bought?'本局已补给':full?'血包已满':amount<60?'血包需 60 金币':'血包 +1 · 60 金币');
}
function ldAward(g,won){
  // g.time starts at zero on each checkpoint retry; g.elapsed includes past attempts.
  if(g.earned!==undefined)return;
  const kills=Math.max(0,g.stats.kills-g.beginKills);
  const seconds=g.time;
  g.earned=Math.floor(80*seconds/60+Math.min(40*seconds/60,kills+(won?20:0)));
  if(g.earned>0)ldWallet.add(g.earned,'离岛行动');
}
function ldSetup(){
  ldWallet.onChange(ldBalance);ldBalance();
  const dlg=$('aidConfirm');
  $('packOffer').onclick=()=>{
    if(flow.state!=='pause'||!game||game.extraPack||game.meds>=AID_CAP)return;
    write('aidInfo','仅供本局使用，每局限购一次。当前有 '+ldWallet.coins()+' 金币。');
    dlg.showModal()
  };
  $('aidBack').onclick=()=>dlg.close();
  $('aidBuy').onclick=()=>{
    if(!dlg.open||flow.state!=='pause'||!game||game.extraPack||game.meds>=AID_CAP)return;
    if(!ldWallet.spend(60,'离岛行动 · 小队血包')){
      write('aidInfo','扣款未成功，请检查测试金币余额和浏览器存储。');ldBalance();return
    }
    game.extraPack=true;game.meds++;statsHUD(game);dlg.close();ldBalance()
  };
  window.addEventListener('keydown',e=>{if(dlg.open)e.stopImmediatePropagation()},true);
  window.addEventListener('pageshow',ldBalance);
}
// Start the existing sound banks only when entering the mission.
// Retry missing effects on the next start or when sound is re-enabled.
function ldAudio(sound){
  if(!sound.a||!sound.active)return;
  sound.pending??=new Set();
  AUDIO_URLS.forEach(async(url,n)=>{
    if(sound.buffers[n]||sound.pending.has(n))return;
    sound.pending.add(n);
    try{
      const res=await fetch(url,{credentials:'same-origin'});
      if(!res.ok)throw Error('音效下载失败');
      sound.buffers[n]=await sound.a.decodeAudioData(await res.arrayBuffer())
    }catch{
      $('soundRetry').hidden=false
    }finally{
      sound.pending.delete(n);
      if(AUDIO_URLS.every((_,i)=>sound.buffers[i]))$('soundRetry').hidden=true
    }
  })
}
// Cache one request per asset, including when the guide and squad open in
// quick succession. Loading the roster doesn't require every character rig.
const ldAssets=new Map();
let shibaData;
async function ldRead(url){
  if(url.endsWith('.webp')){
    const t=await new T.TextureLoader().loadAsync(url);
    t.colorSpace=T.SRGBColorSpace;t.anisotropy=3;
    return t
  }
  const r=await fetch(url,{credentials:'same-origin'});
  if(!r.ok)throw Error('角色数据下载失败');
  if(url===RIG_URLS.dog){
    const dog=await r.json();
    if(!dog.bones?.length||!dog.animations||!dog.indices)throw Error('伙伴模型不完整');
    return dog
  }
  const data=ldExpandRig(await ldUnzip(new Uint8Array(await r.arrayBuffer())));
  if(url!==RIG_URLS.dogRig&&!data.body)throw Error('队员缺少躯干和四肢');
  return data
}
function ldRequest(url){
  if(!ldAssets.has(url))ldAssets.set(url,ldRead(url).catch(err=>{ldAssets.delete(url);throw err}));
  return ldAssets.get(url)
}
async function getPortraits(team=prefs.team,label=''){
  const group=[...new Set(team.includes(0)?[...team,4]:team)];
  const wanted=group.filter(id=>!actors.heads[id]);
  const urls=actors.ready?[]:[ART.infected];
  for(const id of wanted){
    const key=crewResources[id];
    urls.push(RIG_URLS[key+'Rig'],ART[key+'Face'],ART[key+'Cap'],id===4?ART.xiaoyuan:ART[key]);
    if(id===2)urls.push(ART['jiu-views'])
  }
  if(team.includes(0)&&!shibaData)urls.push(RIG_URLS.dog);
  if(!urls.length)return;
  let done=0,timer,active=true;
  const update=()=>{if(active&&label&&flow.state==='loading')write('loadingText',label+'　'+done+' / '+urls.length)};
  update();
  try{
    const pending=Promise.all(urls.map(async url=>{
      const data=await ldRequest(url);
      done++;update();return [url,data]
    }));
    const guard=new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('小队载入超时')),35000)});
    const parts=new Map(await Promise.race([pending,guard]));
    for(const id of wanted){
      const key=crewResources[id],data=parts.get(RIG_URLS[key+'Rig']);
      installActor(id,parts.get(ART[key+'Face']),parts.get(ART[key+'Cap']),data.mesh,data.body,
        parts.get(id===4?ART.xiaoyuan:ART[key]),id===2?parts.get(ART['jiu-views']):null)
    }
    if(parts.has(RIG_URLS.dog))shibaData=parts.get(RIG_URLS.dog);
    if(!actors.ready)installInfected(parts.get(ART.infected));
  }catch{
    throw Error('小队载入失败，请检查网络后重试。')
  }finally{active=false;clearTimeout(timer)}
}

// Coordinates in the horizontal XZ plane. One map unit is one in-game metre.
const W=256, D=128, BUCKET_X=Math.ceil(W/8), BUCKET_Z=Math.ceil(D/8), TAU=Math.PI*2;
const clamp=(n,l,h)=>Math.max(l,Math.min(n,h)), lerp=(a,b,t)=>a+(b-a)*t;
const hyp=Math.hypot, dist=(a,b)=>hyp(a.x-b.x,a.z-b.z);
const turn=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
function seeded(s){
  return ()=>{s=(s+0x6D2B79F5)|0;let n=Math.imul(s^s>>>15,s|1);n^=n+Math.imul(n^n>>>7,n|61);return ((n^n>>>14)>>>0)/4294967296};
}
const START={x:11,z:85};
const RECOMMENDED_MODE='realistic';
const GOALS=[
 {id:'A',x:51,z:23,r:4,hold:1.3,title:'启动灯塔',doing:'启动电机',place:'骑楼老街',brief:'启动灯塔，去西侧合闸后返回',done:'灯塔已点亮，东侧闸门开启'},
 {id:'B',x:145,z:105,r:4.4,hold:1.6,title:'接通电台',doing:'唤醒电台',place:'南港货场',brief:'去南港接通电台，校准两座天线',done:'收到求救信号 · 去港区医院查留观记录'},
 {id:'H',x:239,z:22,r:6,hold:1.8,title:'呼叫接应',doing:'接通塔台',place:'青椰码头',brief:'呼叫接应，点亮两盏引航灯后登机',done:'椰子号抵达'}
];
// The witness and the operators share the very same entrances and navigation grid.
const CLINIC={id:'医',x:171.4,z:86.1,r:1.68,hold:3,room:'clinic',place:'港区医院',
  title:'查阅医院记录',doing:'核对记录',brief:'进入港区医院，在急诊护士站查阅摄影师的记录'};
const CUSTODY={id:'警',x:221.4,z:88.37,r:1.55,hold:4,room:'precinct',place:'海港警察局',
  title:'解救摄影师菜菜',doing:'解锁拘留室',brief:'到海港警察局，打开拘留室救出摄影师菜菜'};
const PRECINCT_YARD={id:'危',x:224,z:104,r:3.24,hold:1,title:'击败沉锚',doing:'保护菜菜',place:'警局前广场',brief:'在警局外击败变异警察「沉锚」，保护菜菜'};
const CELL={x:221.4,z:84.88};
const LOCKS=[{x:64,z:23},{x:160,z:105}];
const stageLeft=s=>LOCKS[s-1]?.x??0,stageRight=s=>LOCKS[s]?.x??W;
const district=x=>x<LOCKS[0].x?0:x<LOCKS[1].x?1:2;
const RADIO={x:145,z:97};
// Each leg uses the same coordinates for route fields, collision, light, UI
// and the actual trigger. Every departure from the main circle or a relay
// starts exactly one wave; returning to the main circle never repeats one.
const TASKS=GOALS.map((base,i)=>{
  const steps=[
    [[35,22,'合上西侧电闸','正在合闸','沿金色路标去西侧合闸']],
    [[126,106,'校准西天线','校准频段','离开电台，去货场西侧校准天线'],[144,86,'校准北天线','同步频段','绕过货柜，去北侧同步频段']],
    [[238,42,'点亮南引航灯','点亮南灯','离开停机坪，点亮南侧引航灯'],[221,22,'点亮西引航灯','点亮西灯','前往西侧，点亮第二盏引航灯']]
  ][i].map(([x,z,title,doing,brief],j)=>({...base,x,z,title,doing,brief,id:String(j+1),r:2.65,hold:2.2,relay:true,wave:j+1}));
  const [title,doing,hold,brief]=[
    ['返回灯塔','灯塔供电',3.2,'电闸已合上，返回灯塔恢复供电'],
    ['返回电台','发送信号',4.4,'天线已校准，返回电台发送坐标'],
    ['返回停机坪','等待登机',8,'引航灯已亮，返回停机坪登机']
  ][i];
  return [...(i===2?[CLINIC,CUSTODY]:[]),base,...steps,{...base,title,doing,hold,brief,finish:true}]
});
// Radio orders name the action and landmark. They never provide a map
// coordinate, distance, route, or bearing from the player's position.
const DISPATCH=[
 [
  ['启动灯塔发电机','在骑楼老街找红白灯塔，启动塔前的发电机'],
  ['合上西侧电闸','寻找带红色拉杆的电闸，合上开关'],
  ['回灯塔恢复供电','回到灯塔前送电']
 ],[
  ['接通货场电台','在南港货场找到带碟形天线的电台'],
  ['校准西天线','校准货场的西天线'],
  ['校准北天线','校准货场的北天线'],
  ['回电台发送坐标','回电台发送坐标']
 ],[
  ['查阅医院记录','在港区医院的急诊护士站查找摄影师留下的线索'],
  ['解救摄影师菜菜','拘留记录指向海港警察局。在拘留室前打开门锁'],
  ['护送菜菜呼叫接应','保护菜菜，到青椰码头的停机坪呼叫接应'],
  ['点亮南引航灯','找到南引航灯并点亮'],
  ['点亮西引航灯','找到西引航灯并点亮'],
  ['回停机坪登机','带菜菜回到停机坪，两人都在圈内时坚守 8 秒登机']
 ]
];
const ROADS=[
 [32,85,64,11],[44,69,11,96],[16,53,9,64],[33,53,58,9],[32,23,64,10],
 [32,117,64,10],[19,101,8,32],
 [109,23,90,10],[108,73,88,11],[89,65,10,84],[115,66,8,86],[145,63,9,87],[111,105,98,11],
 [208,105,96,11],[181,65,11,87],[211,64,8,86],[202,73,80,11],
 [208,22,96,11],[197,49,40,8],[238,65,10,91],[238,42,32,9]
];
// Eight roadside ammunition cases. All medicine and high-risk caches are
// indoors. Keys 0 and 1 retain the beach starter and first-aid stop.
const roadside=[
  [0,13.66,82.31],[5,38.61,36.56],
  [9,83.68,34.74],[13,109.27,69.08],[52,115,90],
  [18,187.69,39.33],[57,213,81],[58,241,84]
];
function islandLayout(){
  const blocks=[];
  function put(k,x,z,w,d,h,v=0){
    const o={k,x,z,w,d,h,v,id:blocks.length,l:x-w/2,r:x+w/2,t:z-d/2,b:z+d/2};
    blocks.push(o);return o;
  }
  function bld(x,z,w,d,v=0,h=4){put('shop',x,z,w,d,h,v)}
  function box(x,z,s=1.7,v=0){put('box',x,z,s,s,s*.87,v)}
  function van(x,z,v=0,vert=false){put('van',x,z,vert?2.55:5.5,vert?5.5:2.55,v===1?2.45:1.85,v)}
  function stop(x,z,vert=false){put('stop',x,z,vert?.8:4,vert?4:.8,1.12)}
  function palm(x,z){put('palm',x,z,.64,.64,4.5+Math.sin(x+z)*.55)}
  function can(x,z,v=0,vert=false,stack=false){put('cargo',x,z,vert?3.65:10.6,vert?10.6:3.65,stack?5.3:2.65,v)}
  function garden(x,z,w,d){put('garden',x,z,w,d,1)}
  // Two vehicle checkpoints, three connected districts. Each has alternate streets.
  LOCKS.forEach(({x,z},i)=>{
    put('wall',x,(z-5)/2,1.25,z-5,2.6,i);
    put('gate',x,z,1.05,10,2.05,i);
    put('wall',x,(z+D+5)/2,1.25,D-z-5,2.6,i)
  });
  bld(8,68.5,12,15,0,4.1);bld(28.5,68,14,12,1);bld(56,70,10,16,2,4.5);
  bld(7,38,10,15,3);bld(29.5,37.5,13,15,4,4.6);bld(55,39,9,11,0);
  bld(12,9,16,11,1);bld(36,9,11,12,3);
  put('tower',51,14.5,4.8,4.8,10);
  garden(29,78,9,1.6);garden(54.5,55.5,7,1.8);garden(7,25,6,2);garden(21,31,1.6,5);
  van(5.7,81.5,0);van(21,89,2);van(34,82,1);van(46.4,67,0,true);van(13.5,58,2,true);
  van(31,50,0);van(41,39,2,true);van(21,25,0);van(59,15,2,true);
  stop(26,85.5,true);stop(40,71);stop(47,45);stop(40,30);stop(23,51,true);
  box(18,79,1.8);box(19.7,78,1.4,1);box(8,53,2);box(57,49);box(50,62);
  box(57,29,1.7,1);box(36,28);box(37.2,30,1.9,1);box(28,58);
  for(const a of [[3,91],[15.8,92.2],[29,92],[53,92],[3,78],[22.2,77],[36.1,77],[49.8,79],[60,58],[21,60],[20,46],[4,48],[37.5,48],[48.8,31],[21,17],[39.9,17],[58,9],[46,12],[24,6]])palm(...a);
  // Gantries, cargo stacks and staggered firing lanes.
  for(const a of [[90.5,9,1],[118,7,2],
    [76,32,1],[76,37,3],[101,31,0],[109,41,1],[75,62,1],
    [75,80,0],[119,85,2]])can(...a);
  for(const a of [[81,49,0],[73,49,2],[98,40,2],[115,32,3],[122,55,0],[83,85,2],[122,33,1]])can(...a,true,a[0]===73||a[0]===122);
  put('radio',RADIO.x,RADIO.z,3.6,3,6.8);
  van(82,20,2);van(94,25,0);van(87,40,1,true);van(84,70,0);van(111.8,23,2);van(117.5,51,0,true);
  stop(70,26);stop(86,60);stop(92,32);stop(112,31);stop(94,74,true);
  for(const [i,[x,z]] of [[70,30],[80,28],[79,55],[86,48],[100,36],[104,48],[91,62],[103,72],[102,74],[118,61],[121,78],[112,14],[73,67],[68,15],[122,17]].entries())box(x,z,i%3===0?2.2:1.55,i%2);
  for(const a of [[67.45,10],[92,15],[69,90],[104.6,94],[123,91],[123,11]])palm(...a);
  // Wharf, shipping offices and the old road along the breakwater.
  bld(169,39,10,15,2);bld(196,36,13,12,3,3.6);bld(197,59,15,9,1);
  Object.assign(put('shop',172,85,12,12,4.24,4),{name:CLINIC.place,facility:'clinic'});bld(175,11,15,11,0);
  garden(193,26,6,1.5);garden(187,47,2,6);garden(206,59,1.6,9);
  can(169,58,0,true);can(197,84,3);can(211,86,1);
  van(171,76,1);van(188,70,0);van(178,53,2,true);van(184,38,0,true);van(213,59,2,true);
  stop(176,70);stop(185,61);stop(203,51,true);stop(178,30);stop(198,18,true);stop(213,31);
  for(const [x,z] of [[172,65],[173,63],[175,43],[192,67],[202,67],[202,75],[191,45],[207,38],[188.35,29.4],[174,20],[200,12],[215,11],[217,30]])box(x,z);
  for(const a of [[165,28],[173,29],[174,49],[174,57],[186,65],[193.7,65],[186,30],[205,34],[216,40],[217,70],[215,77],[185,86],[202,89],[203,8],[216,12],[217,24],[200,48]])palm(...a);
  // South promenade. A longer, sheltered supply loop behind the starting street.
  bld(9,102,12,12,3);bld(32,102,13,12,2);bld(55,102,11,14,1);
  van(24,115,1);van(48,120,2);stop(36,116,true);box(40,100);box(23,108);garden(52,114,7,1.6);
  for(const a of [[4,111],[14,111],[28,110],[59,112],[20,124],[36,124],[57,124]])palm(...a);
  // Additional covered runs through the yard. Keep two continuous lanes to B.
  for(const a of [[136,8,2],[149,9,1],[137,15,0],[132,65,2],
    [140,57,0],[154,81,1],[75,96,1],[81,115,2],
    [94,119,1],[108,115,0],[121,122,3],[144,119,2],[154,115,1]])can(...a);
  for(const a of [[124.15,51,2],[151,35,1],[154,54,3],[137,115,1]])can(...a,true,a[0]===151||a[0]===128);
  van(122,97,1,true);van(153,100,2,true);van(141,32,0,true);van(146,68,1);
  stop(121,102);stop(150,91);stop(106,105,true);stop(132,23,true);stop(141.3,78,true);
  for(const a of [[125,17],[135,50],[127,60],[138,99],[100,99],[83,107],[104,112],[151,112],[142,111]])box(...a);
  for(const a of [[68,115],[72,122],[87,123],[103,122],[131,123],[156,121],[157,22],[128,5]])palm(...a);
  // Ferry terminal, southern service stops and the open landing zone.
  bld(174,117,14,11,0);bld(204,117,15,12,4);bld(225,58,12,13,2);Object.assign(put('shop',224,89,13,13,4.33,3),{name:CUSTODY.place,facility:'precinct'});
  can(198,93,1);can(190,113,2,true);can(232,115,0);can(248,88,3,true);can(225,9,3);
  can(249,60,2,true);can(229,33,0);can(232,80,1);
  garden(224,70,10,1.8);garden(211,94,6,1.36);garden(249,27,2,8);
  van(187,98,1);van(203,108,0);van(214,102,2,true);van(235,92,1,true);
  van(227,75,2);van(242,56,0,true);van(247,38,1);van(226,17,2);van(246,12,0);
  stop(180,107,true);stop(214,111,true);stop(238,101);stop(240,69);stop(234,48);stop(232,26,true);
  for(const a of [[168,99],[182,115],[188,91],[196,99],[209,98],[219,111],[230,110],[243,106],[228,48],[215,52],[242,77],[251,36],[235,9],[250,17]])box(...a);
  for(const a of [[164,93],[178,98],[193,100],[208,90],[218,98],[213,119],[224,120],[249,121],[252,73],[243,73],[231,67],[221,66],[222,44],[219,32],[247,33],[232,13],[250,9]])palm(...a);
  // Six converted utility buildings on the former container pads. Entries
  // open onto the circulation lanes, including the return route to the radio.
  for(const [x,z,w,d,v,name] of [
    [76.5,11,14,13,2,'港务仓库'],[103.5,11,13,13,3,'码头值班室'],
    [103,58,12,14,1,'船机维修站'],[133,38,12,14,4,'海员宿舍'],
    [96,89,12,14,3,'南港食堂'],[133,87,12,14,2,'货运调度室']
  ])put('shop',x,z,w,d,3.85,v).name=name;
  for(const [s,legs] of TASKS.entries())for(const [step,goal] of legs.entries())if(goal.relay){
    const post=put('relay',goal.x,goal.z-goal.r-.72,1.35,.9,[1.84,3.65,1.38][s],s);
    post.step=step
  }
  put('generator',51,17.43,2.21,1.06,1.22);
  return blocks
}
const MAP=islandLayout();

// A shop always owns the same world-space footprint. The cutaway is a
// visibility choice only. Movement, pursuit, shots, lights and the map use
// the wall and furniture rectangles below, including when its roof is on.
const STORE_NAMES=['椰风小铺','波浪冲浪社','海岛便利店','灯塔咖啡','椰林旅店'];
const SHOPS=MAP.filter(o=>o.k==='shop');
const DOOR_HALF=1.62, WALL_WIDTH=.34;
function planShop(o){
  const {w,d,v}=o,hw=w/2,hd=d/2,parts=[];
  const add=(detail,x,z,a,b,h,variant=0)=>{
    x+=o.x;z+=o.z;
    const part={k:'room',store:o.id,detail,x,z,w:a,d:b,h,v:variant,l:x-a/2,r:x+a/2,t:z-b/2,b:z+b/2};
    parts.push(part);return part
  };
  const t=WALL_WIDTH;
  add('back',0,-hd+t/2,w,t,o.h);
  for(const s of [-1,1]){
    add('side',s*(hw-t/2),0,t,d-2*t,o.h,s);
    add('front',s*(hw+DOOR_HALF)*.5,hd-t/2,hw-DOOR_HALF,t,o.h,s)
  }
  // Leave a clear entrance and a central aisle even in the smallest shop.
  // The last section is a stockroom, separated by an offset service wall.
  const rear=-hd+.314*d;
  const split=v===3||v===1?-1:1;
  if(o.facility==='precinct'){
    // A barred cell with one sliding front gate, occupying part of the stockroom.
    add('cellBars',-5.025,rear,2.27,.24,2.47);
    add('cellDoor',-2.60,rear,2.58,.24,2.47);
    add('cellBars',-1.31,-hd+2.18,.24,3.84,2.47);
    add('lockers',hw-1.66,-hd+.82,2.43,.83,2.12,2);
    add('dispatchDesk',-hw+1.2,2.72,1.54,4.2,1.1);
    add('dispatchDesk',3.69,1.62,2.89,1.35,1.16);
    add('bench',3.96,4.2,2.8,.89,1.04);
    o.parts=parts;o.entry={x:o.x,z:o.b};o.cache={x:o.x+.427,z:o.t+2.04};return
  }
  add('partition',split*(hw*.5+.52),rear,hw-1.04,.31,2.57,split);
  if(d>11)add('return',split*1.195,rear-.762,.31,1.48,2.57,split);
  add('lockers',-split*(hw-1.66),-hd+.82,2.43,.83,2.12,v);
  if(v===0){ // Produce stand, register, drinks cooler, rear provisions
    add('till',-.273*w,hd-3.06,w*.279,1.13,1.12);
    add('fruit',.263*w,hd-3.46,1.43,2.67,.98);
    add('chiller',-hw+.853,rear+.69,1.01,2.6,2.16,-1);
    if(d>12)add('rack',-w*.217,rear+.83,1.14,2.36,1.38);
  }else if(v===1){
    add('boards',-hw+.916,hd-3.44,1.13,3.94,2.24,-1);
    add('repair',w*.288,hd-2.975,3.24,1.23,1.09);
    add('rack',w*.32,rear+.47,2.65,1.03,1.54);
    add('bench',-w*.196,hd-3.233,1.066,2.22,.68);
  }else if(v===2){
    for(const s of [-1,1])add('rack',s*2.15,hd-4.51,1.122,4.11,1.32,s);
    add('chiller',hw-.835,-hd+3.013,1.02,3.61,2.23,1);
    add('till',-2.956,hd-1.45,2.31,.897,1.16);
  }else if(v===3){
    add('espresso',-hw+1.36,hd-3.72,1.7,4.2,1.1);
    for(const z of [hd-2.126,hd-5.22])add('table',w*.269,z,1.76,1.76,.839);
    if(w>=12)add('bench',hw-.82,hd-3.74,.912,5.32,1.1,1);
  }else{
    if(o.facility==='clinic'){
      add('nurseDesk',-2.607,1.133,1.556,3.258,1.13);
      add('dispatchDesk',-3.525,3.326,3.38,1.108,1.13);
      add('stretcher',hw-1.126,hd-2.95,1.39,3.11,1.18);
      add('stretcher',hw-1.883,-hd+1.929,2.214,2.96,1.16);
    }else{
      add('till',-w*.264,hd-2.632,3.96,1.19,1.16,1);
      add('sofa',hw-1.08,hd-2.95,1.39,3.11,1.18);
      add('bed',hw-1.883,-hd+1.929,2.214,2.96,1.16)
    }
    add('partition',-hw+1.514,rear,2.94,.31,2.57,-1);
    add('bench',w*.232,rear+1.075,2.92,1.03,.73);
  }
  o.parts=parts;
  o.entry={x:o.x,z:o.b};
  o.name??=STORE_NAMES[v];
  o.cache={x:o.x-split*.427,z:o.t+Math.max(1.43,d*.157)};
}
for(const store of SHOPS)planShop(store);
// Restrict the room query to the current tile. This is called by movement,
// occlusion, pickups and AI even in the port district.
const roomTiles=Array.from({length:BUCKET_X*BUCKET_Z},()=>[]);
for(const o of SHOPS)for(let z=Math.floor(o.t/8);z<=Math.floor(o.b/8);z++)
  for(let x=Math.floor(o.l/8);x<=Math.floor(o.r/8);x++)roomTiles[z*BUCKET_X+x].push(o);
function roomAt(p){
  const tile=roomTiles[Math.floor(p.z/8)*BUCKET_X+Math.floor(p.x/8)];
  if(tile)for(const o of tile)if(p.x>o.l&&p.x<o.r&&p.z>o.t&&p.z<o.b)return o;
  return null
}
function onStreet(x,z,margin=0){
  return !SHOPS.some(o=>x>o.l-margin&&x<o.r+margin&&z>o.t-margin&&z<o.b+margin)
}
// Each row describes one shop, in SHOPS order. Stockroom key and type,
// secondary key, type and offset from the entrance. Two larger stores
// have a third case. All stations are reachable without crossing a shelf.
// Types: 0 ammunition, 1 medicine, 2 sealed supplies.
const stockPlan=[
  // West shops, waterfront, southern promenade, ferry terminal and port
  [20,0,1,1,-4,-5.5],[7,2,2,0,4,-5.25],
  [22,0,3,0,-3.75,-4],[21,0,4,0,-1.75,-4],
  [6,0,10,0,2.5,-4],[23,0,12,0,-3.25,-4.75],
  [25,0,15,0,-4.75,-4.25],[24,0,16,0,-2.25,-4],
  [38,0,17,1,-3.75,-4],[37,0,19,0,-2.5,-4],
  [36,0,26,0,-4.5,-4],[34,2,27,0,2.5,-4],
  [41,0,28,0,-4.5,-4.75],[44,0,30,0,-2.25,-4],
  [45,0,31,0,-4.5,-4],[46,0,33,0,2.5,-5.25],
  [47,0,35,0,5.5,-4],[48,0,39,0,2.5,-4,60,-5.5,-5],
  [49,1,40,0,-4.5,-4],[50,0,42,0,-2.5,-4],
  [8,0,43,1,-5,-4],[11,0,51,0,-2.5,-4],
  [14,0,54,0,2.5,-5.25],[29,0,55,0,2.5,-4],
  [32,2,56,0,-2.25,-4],[53,0,59,0,-4.5,-4,61,3.75,-4],
];
const fixedLoot=[],bonusCaches=[6,22,36,44,48,14,29,53];
for(const [key,x,z] of roadside)fixedLoot[key]=[x,z,0];
for(const [i,[key,kind,second,other,x,z,third,sx,sz]] of stockPlan.entries()){
  const o=SHOPS[i];o.cacheKey=key;
  fixedLoot[key]=[o.cache.x,o.cache.z,kind];
  fixedLoot[second]=[o.x+x,o.b+z,other];
  if(third!==undefined)fixedLoot[third]=[o.x+sx,o.b+sz,0]
}

// A shared 1 m flood field for the horde and a separate one for the route.
// Edges, bullets and collision all use the same live set of solids.
class Island {
  constructor(stage=0){this.unlock(stage)}
  unlock(stage){
    this.stage=stage;
    this.footprints=MAP.filter(o=>o.k!=='gate'||o.v>=stage);
    this.solid=this.footprints.flatMap(o=>o.parts||[o]).filter(o=>!this.cellOpen||o.detail!=='cellDoor');
    this.grid=new Uint8Array(W*D);this.buckets=Array.from({length:BUCKET_X*BUCKET_Z},()=>[]);
    for(const o of this.solid){
      for(let z=Math.max(0,Math.floor((o.t-1)/8));z<=Math.min(BUCKET_Z-1,Math.floor((o.b+1)/8));z++)
      for(let x=Math.max(0,Math.floor((o.l-1)/8));x<=Math.min(BUCKET_X-1,Math.floor((o.r+1)/8));x++)
        this.buckets[z*BUCKET_X+x].push(o);
      for(let z=Math.max(0,Math.floor(o.t));z<=Math.min(D-1,Math.floor(o.b));z++)
      for(let x=Math.max(0,Math.floor(o.l));x<=Math.min(W-1,Math.floor(o.r));x++){
        if(x+.5>=o.l-.49&&x+.5<=o.r+.49&&z+.5>=o.t-.49&&z+.5<=o.b+.49)this.grid[z*W+x]=1;
      }
    }
    for(let i=0;i<W*D;i++)if(i%W===0||i%W===W-1||i<W||i>=W*(D-1))this.grid[i]=1;
    this.queue=new Int32Array(W*D);this.chase=new Uint16Array(W*D);this.route=new Uint16Array(W*D);
    const flag=GOALS[Math.min(2,stage)];this.fill(this.route,flag.x,flag.z);
  }
  bucket(x,z){return this.buckets[clamp(Math.floor(z/8),0,BUCKET_Z-1)*BUCKET_X+clamp(Math.floor(x/8),0,BUCKET_X-1)]}
  easy(x,z,r=.5){
    return x>r+.7&&x<W-.7-r&&z>r+.7&&z<D-.7-r&&!this.bucket(x,z).some(o=>x>o.l-r&&x<o.r+r&&z>o.t-r&&z<o.b+r);
  }
  move(p,x,z){
    let r=p.r;
    const nx=clamp(p.x+x,.75+r,W-.75-r),nz=clamp(p.z+z,.75+r,D-.75-r);
    p.x=nx;
    for(const o of this.bucket(nx,p.z))if(p.x>o.l-r&&p.x<o.r+r&&p.z>o.t-r&&p.z<o.b+r)p.x=x>0?o.l-r:o.r+r;
    p.z=nz;
    for(const o of this.bucket(p.x,nz))if(p.x>o.l-r&&p.x<o.r+r&&p.z>o.t-r&&p.z<o.b+r)p.z=z>0?o.t-r:o.b+r;
    return Math.abs(p.x-nx)+Math.abs(p.z-nz)>.002
  }
  // Slab intersection in a single segment. Radius is used for path clearance.
  ray(x,z,dx,dz,len,r=0,obstacles=this.solid){
    let reach=len;
    const invX=1/(Math.abs(dx)<1e-8?1e-8:dx),invZ=1/(Math.abs(dz)<1e-8?1e-8:dz);
    const x1=Math.min(x,x+dx*len)-r,x2=Math.max(x,x+dx*len)+r,z1=Math.min(z,z+dz*len)-r,z2=Math.max(z,z+dz*len)+r;
    for(let i=0;i<obstacles.length;i++){
      const o=obstacles[i];
      if(o.r<x1||o.l>x2||o.b<z1||o.t>z2)continue;
      const a=(o.l-r-x)*invX,b=(o.r+r-x)*invX,c=(o.t-r-z)*invZ,d=(o.b+r-z)*invZ;
      const near=Math.max(Math.min(a,b),Math.min(c,d)),far=Math.min(Math.max(a,b),Math.max(c,d));
      if(far>=0&&near<=far&&near<reach)reach=Math.max(0,near)
    }
    return reach
  }
  sight(a,b,r=0,obstacles=this.solid){const d=dist(a,b);return d<.02||this.ray(a.x,a.z,(b.x-a.x)/d,(b.z-a.z)/d,d,r,obstacles)>=d-.001}
  cell(x,z){
    const i=clamp(Math.floor(z),1,D-2)*W+clamp(Math.floor(x),1,W-2);
    if(!this.grid[i])return i;
    let best=i,v=Infinity;
    for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++){
      const id=i+j*W+k;
      if(this.grid[id]!==0)continue;
      const d=(id%W+.5-x)**2+(Math.floor(id/W)+.5-z)**2;
      if(d<v){best=id;v=d}
    }
    return best;
  }
  fill(field,x,z){
    const q=this.queue,g=this.grid;let top=1;field.fill(65535);
    q[0]=this.cell(x,z);field[q[0]]=0;
    for(let n=0;n<top;n++){
      let i=q[n],next=field[i]+1,j=i+1;
      if(!g[j]&&field[j]>next){q[top++]=j;field[j]=next}
      j=i-1;if(!g[j]&&field[j]>next){q[top++]=j;field[j]=next}
      j=i+W;if(!g[j]&&field[j]>next){q[top++]=j;field[j]=next}
      j=i-W;if(!g[j]&&field[j]>next){q[top++]=j;field[j]=next}
    }
  }
  toward(field,a,b,steps=8,r=.42){
    if(this.sight(a,b,r))return b;
    let id=this.cell(a.x,a.z),out={x:id%W+.5,z:Math.floor(id/W)+.5};
    for(let j=0;j<steps&&field[id]!==0&&field[id]!==65535;j++){
      let next=id,best=1e9;
      for(let k=0;k<4;k++){
        const ii=id+(k===0?1:k===1?-1:k===2?W:-W);
        if(field[ii]>=field[id])continue;
        const v=(ii%W+.5-b.x)**2+(Math.floor(ii/W)+.5-b.z)**2;
        if(v<best){next=ii;best=v}
      }
      id=next;const p={x:id%W+.5,z:Math.floor(id/W)+.5};
      if(!this.sight(a,p,r))break;
      out=p;
    }
    return out
  }
  path(a,b=GOALS[Math.min(this.stage,2)],field=this.route){
    const pts=[{x:a.x,z:a.z}];let last=a;
    for(let i=0;i<70;i++){
      const p=this.toward(field,last,b,14,.445);
      if(dist(p,last)<.015)break;
      pts.push(p);if(p===b)break;last=p
    }
    return pts
  }
}

;
// Prototype balance values, deliberately expressed in game units.
const ARMS=[
 {name:'M4A1',type:'突击步枪',ammo:'5.56',capacity:30,damage:40,period:.096,reload:2.1,reach:25,cone:.020,kick:.013,spare:30,speed:4.75,mode:'全自动',pierce:2,ext:12,desc:'直线穿透两个目标，适合长街交火'},
 {name:'UZI',type:'冲锋枪',ammo:'9 mm',capacity:32,damage:34,period:.0625,reload:1.4,reach:13,cone:.052,kick:.024,spare:32,speed:5.25,mode:'全自动',ext:12,desc:'贴身扫射，开火时仍能快速移动'},
 {name:'HK437',en:'K437',type:'突击步枪',ammo:'.300 BLK',capacity:30,damage:46,period:.113,reload:1.86,reach:20,cone:.023,kick:.016,spare:30,speed:4.95,mode:'全自动',ext:10,desc:'近中距离重击，短点射稳定'},
 {name:'GLOCK 17',type:'手枪',ammo:'9 mm',capacity:17,damage:25,period:.224,reload:1.12,reach:12,cone:.027,kick:.008,spare:Infinity,speed:5.65,mode:'半自动',ext:8,pistol:true,desc:'无限备弹，普通感染者需要三发'},
 {name:'AWM',type:'狙击步枪',ammo:'.338',capacity:5,damage:275,period:1.18,reload:2.75,reach:42,cone:.004,kick:.01,spare:5,speed:4.2,mode:'栓动',pierce:5,ext:3,zoom:1.57,bolt:true,desc:'每发重新拉栓，最多贯穿五个目标'},
 {name:'M870',type:'霰弹枪',ammo:'12 GA',capacity:6,damage:27,period:.71,reload:.48,reach:10,cone:.177,kick:.02,spare:6,speed:4.8,mode:'泵动',pellets:9,ext:2,pump:true,desc:'每枪九枚弹丸，逐发装填，开火打断'},
 {name:'M249',type:'轻机枪',ammo:'5.56',capacity:100,damage:31,period:.077,reload:4.3,reach:28,cone:.035,kick:.018,spare:50,speed:4.12,mode:'全自动',pierce:2,ext:50,desc:'大容量弹箱，适合持续压制尸群'},
 {name:'SVD',type:'精确射手步枪',ammo:'7.62 R',capacity:10,damage:109,period:.36,reload:2.32,reach:34,cone:.012,kick:.018,spare:10,speed:4.56,mode:'半自动',pierce:3,ext:5,zoom:1.31,desc:'带镜半自动，连续点射远处目标'},
 {name:'AKM',type:'突击步枪',ammo:'7.62',capacity:30,damage:54,period:.123,reload:2.36,reach:24,cone:.031,kick:.027,spare:30,speed:4.65,mode:'全自动',pierce:2,ext:10,desc:'重弹高伤，长连射时散布较大'},
 {name:'Desert Eagle',en:'Mark XIX',type:'手枪',ammo:'.50 AE',capacity:7,damage:35,period:.346,reload:1.53,reach:14,cone:.019,kick:.034,spare:Infinity,speed:5.27,mode:'半自动',pierce:2,pistol:true,ext:3,desc:'无限备弹，普通感染者近处两发，远处三发'}
];
const PARTS=[
 {title:'枪口',icon:'focus-2',opts:[['原厂','保留原始射程'],['制退器','连射扩散 −35%'],['长枪管','射程 +20% · 移速 −4%']]},
 {title:'瞄具',icon:'crosshair',opts:[['机械瞄具','保留基础视野'],['红点瞄具','初始散布 −40%'],['低倍镜','瞄准前视 +18%']]},
 {title:'弹匣',icon:'box',opts:[['标准弹匣','保留原始容量'],['快拔弹匣','换弹时间 −25%'],['扩容弹匣','容量 +12 · 换弹 +15%']]}
];
function spec(i,mods){
  const w={pierce:1,pellets:1,...ARMS[i],i,mods:[...mods],look:ARMS[i].zoom||1};
  w.limit=w.spare*3;
  if(mods[0]===1)w.kick*=.65;
  if(mods[0]===2){w.reach*=1.2;w.speed*=.96}
  if(mods[1]===1)w.cone*=.6;
  if(mods[1]===2)w.look*=1.18;
  if(mods[2]===1)w.reload*=.75;
  if(mods[2]===2){w.capacity+=w.ext;w.reload*=1.15}
  return w
}
function partLabels(w,row){
  const opts=PARTS[row].opts.map(o=>o.slice());
  if(row===2){
    opts[2][1]='容量 +'+w.ext+' · 换弹 +15%';
    if(w.pump){opts[0][0]='标准弹管';opts[1][0]='快速装填';opts[2][0]='延长弹管'}
    if(w.i===6)for(const opt of opts)opt[0]=opt[0].replace('弹匣','弹箱');
  }
  if(row===1&&w.zoom){opts[0][0]='原厂镜';opts[1][0]='精密镜';opts[2][0]='高倍镜'}
  return opts
}
const FOES=[
 {hp:68,r:.395,speed:1.98,hit:10,reach:1.26,wind:.38},
 {hp:45,r:.35,speed:4.05,hit:8,reach:1.25,wind:.28},
 {hp:310,r:.47,speed:1.64,hit:18,reach:1.8,wind:.52},
 {hp:ARMS[3].damage*10,r:.38,speed:ARMS[3].speed*1.1,hit:100,reach:1.23,wind:.42},
 {hp:2210,r:.889,speed:2.56,hit:26,reach:2.85,wind:1.29}
];
const CD=18, RESCUE_SECONDS=5, LAST_STAND=30, LAST_STAND_COOLDOWN=5*60, SHIELD={time:10,armor:10};
// Only Liu stays on his feet at zero health. Timers use simulation time.
function onFoot(p){return !!p&&(p.hp>0||p.lastStand>0)}
const CREW=[
 {name:'ROY',height:178,role:'侦察 · 驯犬',skill:'吠叫诱敌',passive:'危险嗅觉',icon:'paw',trait:'radar',melee:'消防斧',cd:CD,color:'#69ffe2',default:[0,3],intro:'肉小圆跑到指定位置吠叫，吸引普通丧尸和跑尸 5 秒。',perk:'肉小圆跟在身边时，能嗅出补给箱附近的伏击。'},
 {name:'刘锅',height:186,role:'突击 · 破围',skill:'破围冲刺',passive:'不屈不挠',icon:'chevrons-right',trait:'activity-heartbeat',melee:'棒球棍',cd:14,color:'#ffbd57',default:[2,9],intro:'向前突进 4.6 米，撞开挡路的丧尸。重型丧尸会截停冲刺。',perk:`零血后可行动 ${LAST_STAND} 秒，回血脱险。每 ${LAST_STAND_COOLDOWN/60} 分钟可触发一次。`},
 {name:'九锅',height:168,role:'工程 · 重装',skill:'架设重盾',passive:'防护内衬',icon:'shield',trait:'shield-check',melee:'工程锤',cd:20,color:'#ffa34e',default:[5,3],intro:'举盾 10 秒，正面可挡哭泣者扑击。每次扑击消耗 2 格耐久，共 10 格。换人后原地持盾。',perk:'受到的伤害降低 25%，能多撑一会儿。'},
 {name:'云云',height:174,role:'工程 · 控场',skill:'机械蛛网',passive:'拆解能手',icon:'drone',trait:'tool',melee:'撬棍',cd:20,color:'#d6a5ff',default:[1,3],intro:'机械蛛在落点布网 8 秒，减速网内丧尸。重型丧尸抗性更强。',perk:'云云在 4 米内时，全队搜箱用时缩短 25%。'}
];
// Squad seat, character and weapon slot are three independent identifiers.
function teamOf(value){
  return Array.isArray(value)&&value.length===2&&value[0]!==value[1]&&
    value.every(n=>Number.isInteger(n)&&CREW[n])?[...value]:[0,1]
}
// A full cycle covers the distance between two contacts of the same shoe.
// The same phase feeds the run preview, the bones and the footstep samples.
function strideLength(speed){
  const mix=clamp((speed-1.42)/2.93,0,1);
  return 1.71+1.267*mix*mix*(3-2*mix)
}
function stepClock(distance,speed,stature){
  return TAU*distance/(1.142*stature*strideLength(speed))
}
// Migrate legacy combinations and enforce the same rule at mission start.
function fieldPair(indices,id){
  return [false,true].map((side,i)=>indices.find(k=>Number.isInteger(k)&&ARMS[k]&&!!ARMS[k].pistol===side)??CREW[id].default[i])
}
const AID_CAP=3, SEARCH_DISTANCE=2.62, BOX_LABELS=['弹药箱','医疗箱','物资箱'];
// Each teammate owns weapons, reload, health, aim and skill timers.
// Switching control only swaps input routing. Both operator clocks keep running.
class Operator{
  constructor(mission,id,spawn,loadout,first=0){
    this.mission=mission;this.id=id;this.hero=mission.team?.[id]??id;this.meta=CREW[this.hero];this.rnd=mission.rnd;
    this.p={id,x:spawn.x,z:spawn.z,r:.445,a:.891,heading:.22,v:0,hp:100,lastStand:0,lastStandCD:0,immune:0,cd:0,pose:0,bloom:0,step:0};
    this.slot=first===1?1:0;
    const kit=loadout.map((m,i)=>({i:m.i??this.meta.default[i],mods:m.mods||m}));
    this.weapons=fieldPair(kit.map(m=>m.i),this.hero).map(i=>{
      const w=spec(i,kit.find(m=>m.i===i)?.mods||[0,0,0]);
      return {...w,mag:w.capacity,reserve:w.spare}
    });
    this.fallback=false;this.reachDown=0;
    this.pace=0;this.reloading=0;this.reloadTime=0;this.swap=0;this.burst=0;this.skillFX=0;
    this.swing=0;this.swingCD=0;this.impact=false;this.aimTarget=null;this.aiming=false;this.trigger=false;
    this.lock=null;this.think=0;this.reaction=0;this.rally=0;this.shotGap=0;
    this.dash=null;this.guard=null;this.follow=null;this.forward=0;
  }
  get controlled(){return this.mission.lead===this.id}
  get w(){return this.weapons[this.slot]}
  get searching(){return this.mission?.search?.id===this.id}
  get reloadPct(){return this.reloading?1-this.reloading/this.reloadTime:0}
  get stats(){return this.mission.stats}
  get island(){return this.mission.island}
  get enemies(){return this.mission.enemies}
  get status(){return this.mission.status}
  signal(type,data={}){this.mission.signal(type,{actor:this.id,auto:!this.controlled,...data})}
  say(msg,t=2){if(this.controlled)this.mission.say(msg,t)}
  strike(){
    if(!onFoot(this.p)||this.status!=='play'||this.guard||this.dash||this.toss||this.swingCD>0)return false;
    if(this.searching)this.mission.cancelSearch();
    const p=this.p;
    this.reloading=0;this.burst=0;this.swap=0;this.swing=.51;this.swingCD=[.68,.646,.76,.61][this.hero];this.impact=true;
    let target=null,d0=2.74;
    for(const e of this.enemies){
      if(e.hp<=0||e.sleep&&!this.mission.revealed(e)||(!this.controlled&&!this.mission.spotted(e)))continue;
      const d=dist(e,p);if(d<d0&&this.island.sight(p,e)){target=e;d0=d}
    }
    if(target)p.a=Math.atan2(target.z-p.z,target.x-p.x);
    this.meleeAngle=p.a;
    this.stats.swings[this.id]++;
    this.signal('swing',{x:p.x,z:p.z,a:p.a});return true
  }
  cleave(){
    const p=this.p,a=this.meleeAngle;
    this.signal('cleave',{x:p.x,z:p.z,a});
    this.impact=false;
    for(const e of this.enemies){
      if(e.hp<=0||e.sleep&&!this.mission.revealed(e)||(!this.controlled&&!this.mission.spotted(e)))continue;
      const d=dist(p,e);
      if(d>2.12+e.r||!this.island.sight(p,e))continue;
      const alpha=Math.atan2(e.z-p.z,e.x-p.x);
      if(Math.abs(turn(a,alpha))>1.31+e.r/(d+.1))continue;
      const k=[8.7,13.8,15,9][this.hero]/(d+.01);
      if(e.k!==ANCHOR){
        e.kx=k*(e.x-p.x);e.kz=k*(e.z-p.z);
        if(e.k!==2){e.stun=.52;e.windup=0}
      }
      this.hurt(e,[108,79,112,74][this.hero],-1)
    }
  }
  pulse(target=null){return this.mission.useSkill(this.id,target)}
  remod(i,parts){
    const old=this.weapons[i],w=spec(old.i,parts),mag=Math.min(old.mag,w.capacity);
    this.weapons[i]={...w,mag,reserve:old.reserve+(old.mag-mag)};
    if(i===this.slot){this.reloading=0;this.p.bloom=0;this.burst=0}
  }
  change(i=1-this.slot){
    if(this.status!=='play'||this.guard||this.dash||this.toss||this.swap>0||this.swing>0||i===this.slot)return false;
    if(!this.weapons[i])return false;
    if(this.weapons[i].mag+this.weapons[i].reserve===0){this.say('主武器缺弹，靠近弹药箱搜寻',1.38);return false}
    if(this.searching)this.mission.cancelSearch();
    this.fallback=false;this.cycling=false;this.pace=0;this.slot=i;this.swap=this.w.pistol?.15:.29;this.burst=0;this.p.bloom=0;this.reloading=0;
    this.signal('swap');return true
  }
  reload(manual=true){
    const w=this.w;
    if(this.status!=='play'||this.guard||this.dash||this.toss||this.swap>0||this.swing>0||this.reloading>0)return false;
    if(this.searching){if(!manual)return false;this.mission.cancelSearch()}
    if(w.mag===w.capacity||w.reserve===0){
      if(manual)this.say(w.reserve===0?'没有备弹，切枪或寻找补给':'弹匣已满',1);
      return false
    }
    this.reloading=this.reloadTime=w.reload;
    this.shoved=false;this.pumpWait=false;this.signal('reload');return true
  }

  hurt(e,amount,slot,scorch=false){
    if(e.hp<=0||amount<=0)return;
    if(e.k===ANCHOR){
      if(!this.mission.anchor.onStreet||roomAt(this.p))return;
      amount=this.mission.anchor.hurt(amount)
    }
    e.hp-=amount;e.hitFx=.125;e.awake=true;
    this.signal('hit',{x:e.x,z:e.z,kind:e.k,amount,scorch,kill:e.hp<=0,uid:e.uid});
    if(e.hp>0){if(e.sleep)this.mission.encounters.provoke(e,this.id);return}
    if(e.home!==undefined)this.mission.encounters.cleared.add(e.home);
    this.stats.kills++;this.stats.byHero[this.id]++;
    if(!this.controlled)this.stats.support++;
    if(slot!==-1)this.stats.killsBy[slot]++;
    this.signal('down',{e});
    if(e.k===ANCHOR){this.mission.anchor.down();return}

    // Only rare loose dressings drop. Ammunition requires a search.
    if(this.rnd()<(e.k===2?.036:.0027)&&this.mission.meds<AID_CAP){
      this.mission.pickups.push({uid:this.mission.uid++,x:e.x,z:e.z,kind:1,loose:true,life:24})
    }
  }
  aim(a,assist){
    const p=this.p,w=this.w;
    this.aimTarget=null;
    let score=1e4,out=a;
    const cone=assist===2?.29:assist===1?.104:0;
    if(cone>0)for(const e of this.enemies){
      if(e.hp<=0||e.sleep||!this.mission.revealed(e)||this.mission.support?.lookAt&&!this.mission.support.lookAt(e))continue;
      const d=dist(e,p);if(d>w.reach+.25)continue;
      const alpha=Math.atan2(e.z-p.z,e.x-p.x),ang=Math.abs(turn(a,alpha));
      const limit=cone+Math.min(.53,.42/(d+.1));
      const v=ang/limit+.48*d/w.reach;
      if(ang>limit||v>=score||!this.island.sight(p,e))continue;
      this.aimTarget=e;score=v;out=alpha
    }
    return out
  }
  fire(){
    const p=this.p,w=this.w;if(w.mag<1)return;
    const spread=w.cone*(p.v>.6?1.32:1)+p.bloom,a=p.a+(this.rnd()+this.rnd()-1)*spread;
    const dx=Math.cos(a),dz=Math.sin(a);
    p.bloom=Math.min(w.kick*5,p.bloom+w.kick);w.mag--;this.pace+=w.period;this.burst=.09;
    this.stats.shots++;this.stats.shotsBy[this.slot]++;this.mission.quiet=0;this.stats.fired[this.id]++;
    if(!this.controlled)this.shotGap=Math.max(.133,w.period*1.09);
    let connected=false;
    this.cycling=!!(w.bolt||w.pump);
    for(let pellet=0;pellet<w.pellets;pellet++){
    const angle=w.pump?p.a+spread*((pellet-4)/4+(this.rnd()-.5)*.17):a;
    const dx=Math.cos(angle),dz=Math.sin(angle);
    const len=this.island.ray(p.x,p.z,dx,dz,w.reach),hits=[];
    for(const e of this.enemies){
      if(e.hp<=0||e.sleep&&!this.mission.revealed(e)||(!this.controlled&&!this.mission.spotted(e)))continue;
      const xx=e.x-p.x,zz=e.z-p.z,t=dx*xx+dz*zz,across=Math.abs(dz*xx-dx*zz);
      if(t<0||t>len||across>e.r+(e.k===2?.38:.18))continue;
      hits.push({e,t})
    }
    hits.sort((u,v)=>u.t-v.t);
    if(hits.length)connected=true;
    let stop=len,wall=len<w.reach;
    for(let i=0;i<Math.min(hits.length,w.pierce);i++){
      const {e,t}=hits[i];
      const fall=1-clamp(t/w.reach-.7,0,.3)*(w.pistol?(w.i===3?.23:.52):w.i?.76:.45);
      this.hurt(e,Math.round(w.damage*fall*(i?Math.pow(w.bolt?.87:.66,i):1)),this.slot);
      if(e.k<2){e.kx+=dx*1.1;e.kz+=dz*1.1}
      if(i+1>=w.pierce||e.k===ANCHOR||e.k===2&&!w.bolt){stop=t;wall=false;break}
    }
    this.signal('shot',{slot:this.slot,wid:w.i,x:p.x,z:p.z,a:angle,stop,wall,hit:hits.length>0,pellet});
    }
    if(connected)this.stats.hits++;
  }

  fight(dt,input){
    const p=this.p;
    if(!onFoot(p))return;
    // The partner can be swinging, switching or down when the team loots.
    // Retry only if the pistol was drawn automatically for an empty primary.
    if(this.fallback&&this.weapons[0].reserve&&!this.searching&&!this.swing&&!this.swap&&!input.melee)this.change(0);
    const w=this.w;
    this.swingCD=Math.max(0,this.swingCD-dt);this.swing=Math.max(0,this.swing-dt);
    this.shotGap=Math.max(0,this.shotGap-dt);
    if(input.melee)this.strike();
    this.reachDown=clamp(this.reachDown+(this.searching&&!this.mission.search.walking?4.6:-6.8)*dt,0,1);
    if(this.impact&&this.swing<.311)this.cleave();
    for(const k of ['immune','cd'])p[k]=Math.max(0,p[k]-dt);
    this.burst=Math.max(0,this.burst-dt);this.skillFX=Math.max(0,this.skillFX-dt);
    this.swap=Math.max(0,this.swap-dt);this.pace=Math.max(-dt,this.pace-dt);
    if(this.cycling&&this.pace<w.period*.6){this.cycling=false;this.signal('cycle')}
    if(this.reloading&&w.pump&&input.fire&&w.mag>0&&this.pace<=0)this.reloading=0;
    if(this.reloading>0){
      this.reloading=Math.max(0,this.reloading-dt);
      if(!this.shoved&&this.reloadPct>=.68){this.shoved=true;this.signal('insert')}
      if(this.reloading===0){
        const n=Math.min(w.pump?1:w.capacity-w.mag,w.reserve);
        w.mag+=n;if(!w.pistol)w.reserve-=n;this.stats.loads++;this.signal('ready');
        if(w.pump&&w.mag<w.capacity&&w.reserve&&!input.fire)this.reload(false)
      }
    }
    if(!this.searching&&!w.mag&&!this.reloading&&this.swap===0&&!this.swing){
      if(w.reserve)this.reload(false);
      else if(this.change(1)){
        this.fallback=true;this.stats.dry++;this.signal('dry');
        this.say('已换手枪 · 点地图找弹药',2.38)
      }
    }
    if(this.dash){this.mission.support.advanceDash(this,dt);return}
    const move=hyp(input.x,input.z),moving=move>.04;
    this.aiming=!this.toss&&Number.isFinite(input.aim);this.trigger=!this.guard&&input.fire&&this.aiming;
    const speed=input.pursuit||(w.speed*(this.guard?.47:1)*(this.swing?.77:this.reloading?.8:(this.trigger?(w.i===1||w.pistol?.94:w.i===6?.62:.78):1)));
    const x0=p.x,z0=p.z;
    if(moving){
      p.heading=Math.atan2(input.z,input.x);
      const k=dt*speed/Math.max(1,move);
      this.island.move(p,k*input.x,k*input.z)
    }
    const moved=hyp(p.x-x0,p.z-z0);if(this.controlled)this.stats.walk+=moved;
    p.v=lerp(p.v,moved/dt,Math.min(1,dt*16));
    const beat=stepClock(moved,p.v,this.meta.height/CREW[0].height);
    p.pose+=beat;p.step+=beat;
    if(p.step>=Math.PI){p.step-=Math.PI;this.signal('step')}
    if(this.toss){p.a=this.toss.a;this.aimTarget=null;return}
    if(this.guard){
      if(this.aiming)this.guard.a=input.aim;
      p.a=this.guard.a;this.aimTarget=null;this.trigger=false;return
    }
    if(this.searching){
      const item=this.mission.search.item;
      p.a+=turn(p.a,Math.atan2(item.z-p.z,item.x-p.x))*Math.min(1,dt*14);
      this.aimTarget=null;this.aiming=this.trigger=false
    }else if(this.swing>0){p.a=this.meleeAngle;this.aimTarget=null}
    else if(this.aiming)p.a=this.aim(input.aim,input.assist);
    else{this.aimTarget=null;if(moving)p.a+=turn(p.a,p.heading)*Math.min(1,dt*18)}
    p.bloom=Math.max(0,p.bloom-dt*w.kick*(this.trigger?4.6:16));
    if(this.trigger&&!this.swing&&!input.melee&&(this.controlled||!this.shotGap)&&this.swap<=0&&this.pace<=0&&!this.reloading&&w.mag>0)this.fire();
  }
  followInput(dt,leader){
    const me=this.p,p=leader.p,d=dist(me,p),is=this.island,w=this.w;
    if(this.dash||this.guard&&d<8.5)return {x:0,z:0,aim:null,fire:false};
    if(this.guard){
      // End the hold once on leaving the defended area. Rechecking the
      // distance with the shield up caused a start/stop loop at its edge.
      this.guard=null;this.follow=this.lock=null;this.think=0;
      this.mission.say('九锅收盾归队',1.12)
    }
    this.think-=dt;this.reaction-=dt;this.rally-=dt;
    const clear=is.sight(me,p,.415);
    if(this.think<0||this.lock&&(this.lock.hp<=0||!this.mission.spotted(this.lock))){
      this.think=.109;
      let best=1e3,enemy=null;
      for(const e of this.enemies){
        if(e.hp<=0||!this.mission.spotted(e))continue;
        const r=dist(e,me);if(r>Math.min(w.reach-.12,9))continue;
        const v=Math.min(r,dist(e,p)*.92+.1)-(e===this.lock?1.76:0)-(e.charge?1.24:0);
        if(v<best&&is.sight(me,e)){enemy=e;best=v}
      }
      if(this.lock!==enemy){
        this.reaction=enemy?clamp(.16+.021*dist(me,enemy),.19,.36):0;
        this.lock=enemy
      }
      // Throttle navigation and perception independently from animation.
      // Join the leader through the threshold before fanning out. A formation
      // offset on the far side of the wall must never lure a buddy indoors.
      let dest=null;
      const leaderRoom=roomAt(p);
      if(roomAt(me)!==leaderRoom&&clear)dest=p;
      else if(!clear){
        dest=is.toward(is.chase,me,p,7,.431);
      }else if(d>2.654){
        const a=p.heading+Math.PI+(this.id?-.919:.919),side={x:p.x+1.77*Math.cos(a),z:p.z+1.77*Math.sin(a)};
        dest=roomAt(side)===leaderRoom&&is.easy(side.x,side.z,.53)&&is.sight(me,side,.448)?side:p;
      }else if(d<1.53){
        // Yield to the player so overlapping silhouettes don't obscure each other.
        const a=d>.02?Math.atan2(me.z-p.z,me.x-p.x):p.heading+Math.PI;
        for(const delta of [0,1,-1,1.9,-1.9,Math.PI]){
          const q={x:p.x+Math.cos(a+delta)*2.2,z:p.z+Math.sin(a+delta)*2.2};
          if(roomAt(q)===leaderRoom&&is.easy(q.x,q.z,.52)&&is.sight(me,q,.42)){dest=q;break}
        }
      }
      this.follow=dest;
    }
    let x=0,z=0,pursuit=0;
    const t=this.follow;
    if(t){
      const r=dist(me,t);
      if(r>.087){
        x=(t.x-me.x)/r;z=(t.z-me.z)/r;
        pursuit=clamp((d-1.1)*2.14+leader.p.v*.86,2.53,8.65);
        if(!clear)pursuit=Math.max(5.6,pursuit);
        if(d<1.6)pursuit=4.48;
        if(clear&&d>1.6)pursuit=Math.min(pursuit,Math.max(1.4,r*8));
      }
    }
    const e=this.lock,range=e?dist(e,me):Infinity;
    const engage=!!e&&e.hp>0&&range<Math.min(w.reach,9.01)&&this.mission.spotted(e)&&is.sight(me,e);
    if(!engage&&w.mag<w.capacity*.41&&!this.reloading&&w.reserve)this.reload(false);
    if(engage&&range<2.08&&(w.bolt||this.reloading||range<1.52))this.strike();
    const aim=engage?Math.atan2(e.z-me.z,e.x-me.x)+Math.sin(this.mission.time*4.79)*.024:null;
    const step=this.mission.boss&&this.mission.anchor.sidestep(this);
    return {x,z,aim,fire:engage&&this.reaction<=0&&d<9,assist:0,pursuit,...step}
  }
}
class Mission{
  constructor(loadout,first=0,seed=17,checkpoint=null,party={}){
    this.realistic=(checkpoint?.mode??party.mode??RECOMMENDED_MODE)==='realistic';
    this.rnd=seeded(seed);this.seed=seed;this.uid=1;this.status='play';
    this.stage=checkpoint?.stage||0;this.island=new Island(this.stage);
    this.cai=new Witness(checkpoint?.cai);
    if(this.cai.free){this.island.cellOpen=true;this.island.unlock(this.stage)}
    const spawn=checkpoint?.spawn??(this.stage?GOALS[this.stage-1]:START);
    const team=checkpoint?.team??party.team;
    const alone=Array.isArray(team)&&team.length===1&&Number.isInteger(team[0])&&!!CREW[team[0]];
    const seat=(checkpoint?.lead??party.lead)===1?1:0;
    this.solo=!!(alone||(checkpoint?.solo??party.solo)===true);
    this.team=alone?[team[0]]:this.solo?[teamOf(team)[seat]]:teamOf(team);
    this.lead=this.solo?0:seat;
    this.switchDelay=0;this.rescue=0;
    this.meds=checkpoint?.meds??0;this.search=null;this.alarms=[];
    this.opened=new Set(checkpoint?.opened||[]);this.disturbed=new Set(checkpoint?.disturbed||[]);
    this.supplySeed=checkpoint?.supplySeed??seed;
    this.squad=this.team.map((hero,i)=>{
      const kit=party.kits?.[this.solo&&!alone?seat:i]||(i===0?loadout:hero===1&&party.liu)||CREW[hero].default.map(k=>({i:k,mods:[0,0,0]}));
      const at=i===this.lead?spawn:{x:spawn.x-2.43,z:spawn.z+.99};
      return new Operator(this,i,at,kit,i===this.lead?first:0)
    });
    if(checkpoint?.stock)for(const op of this.squad){
      const prev=checkpoint.stock[op.id];if(!prev)continue;
      op.weapons.forEach((w,j)=>{
        const saved=prev.weapons[j];
        if(!saved||saved.i!==w.i)return;
        w.mag=Math.min(saved.mag,w.capacity);
        if(!w.pistol)w.reserve=saved.reserve+saved.mag-w.mag
      });
      op.slot=prev.slot;op.fallback=prev.fallback;op.p.hp=prev.hp;op.p.cd=prev.cd||0;
      if(op.hero===1){
        if(prev.hp===0)op.p.lastStand=clamp(prev.lastStand||0,0,LAST_STAND);
        // Older checkpoints can contain an active window but no cooldown.
        const active=op.p.lastStand>0?LAST_STAND_COOLDOWN-LAST_STAND+op.p.lastStand:0;
        op.p.lastStandCD=clamp(prev.lastStandCD||0,active,LAST_STAND_COOLDOWN)
      }
    }
    this.elapsed=checkpoint?.elapsed||0;this.time=0;this.spawnClock=4;this.guideClock=0;
    this.stats={kills:0,shots:0,hits:0,walk:0,shotsBy:[0,0],killsBy:[0,0],loads:0,pulses:0,byHero:[0,0],fired:[0,0],swings:[0,0],active:[0,0],support:0,switches:0,rescues:0,dry:0,searched:0,ammoFound:[0,0],medFound:0,medUsed:0,alarms:0,waves:0,missionWaves:[0,0,0],waveSpawns:[0,0,0],foundThrows:[0,0],usedThrows:[0,0],throwKills:[0,0],awakened:0,lastStands:0,rallies:0,lured:0,deflected:0,webbed:0,shoved:0,bossStarts:0,bossStrikes:0,bossHits:0,bossDamage:0,weakHits:0,bossKills:0,records:0,hostages:0,flashes:0,blinded:0,witnessHits:0,...(checkpoint?JSON.parse(JSON.stringify(checkpoint.stats)):null)};
    this.anchor=null;this.checkpoint=checkpoint;this.events=[];this.enemies=[];this.pickups=[];
    this.hold=0;this.inside=this.onSite=false;this.leg=checkpoint?.leg||0;this.quiet=2;this.nextSnarl=3.4;
    this.fieldClock=0;this.guide=[];this.swarmId=0;this.pin=null;this.toBox=null;
    this.support=new Teamwork(this);
    this.encounters=new Encounters(this,checkpoint);
    this.stockLevel();this.encounters.stockWeepers();
    if(this.stage===2&&!this.cai.free)this.stationGuard();
    this.routeTask();
    this.island.fill(this.island.chase,this.p.x,this.p.z);
  }
  get actor(){return this.squad[this.lead]}
  get mate(){return this.squad[1-this.lead]}
  get p(){return this.actor.p}
  get room(){return roomAt(this.p)}
  revealed(point){
    const place=roomAt(point);
    return !place||place===this.room
  }
  mapSite(item){
    const place=roomAt(item);
    return place&&place!==this.room?place.entry:item
  }
  stockLeft(place){return this.pickups.filter(i=>!i.loose&&i.life>0&&roomAt(i)===place).length}
  mapSupplies(){
    const markers=this.markers??=new Map();markers.clear();
    const rank=o=>o===this.pin?.item?4:o.kind===1?3:o.kind;
    for(const o of this.pickups){
      if(!o.life||o.loose&&!this.revealed(o))continue;
      const key=this.mapSite(o),prior=markers.get(key);
      if(!prior||rank(o)>rank(prior))markers.set(key,o)
    }
    return markers
  }
  get visibleTrail(){
    const path=this.trail;
    const to=this.pin?.item||(!this.realistic&&this.goal.room?this.goal:null);
    if(!to)return path;
    const place=roomAt(to);
    if(!place||place===this.room)return path;
    const next=path.findIndex(q=>roomAt(q)===place);
    return next<0?path:[this.p,...path.slice(1,next),place.entry]
  }
  get entranceTarget(){
    if(!this.pin)return null;
    const site=roomAt(this.pin.item);
    return site&&site!==this.room?site:null
  }
  get pinDistance(){
    return this.entranceTarget?this.pathLength(this.visibleTrail):this.pin?.distance||0
  }
  get w(){return this.actor.w}
  get weapons(){return this.actor.weapons}
  get slot(){return this.actor.slot}
  get reloading(){return this.actor.reloading}
  get reloadPct(){return this.actor.reloadPct}
  get burst(){return this.actor.burst}
  get aiming(){return this.actor.aiming}
  get trigger(){return this.actor.trigger}
  get aimTarget(){return this.actor.aimTarget}
  get skillFX(){return this.actor.skillFX}
  get pace(){return this.actor.pace}
  get swap(){return this.actor.swap}
  get steps(){return TASKS[this.stage]}
  get goal(){return this.boss?PRECINCT_YARD:this.steps[this.leg]}
  get witness(){return this.cai.free&&this.cai.hp>0?this.cai:null}
  get boardingBlocked(){
    return this.stage===2&&this.goal.finish&&(!this.witness||dist(this.cai,this.goal)>this.goal.r||roomAt(this.cai))
  }
  routeTask(){
    this.island.fill(this.island.route,this.goal.x,this.goal.z);this.updateGuide()
  }
  get boss(){return this.anchor?.e.hp>0?this.anchor.e:null}
  get order(){return this.boss?'击败「沉锚」':this.realistic?DISPATCH[this.stage][this.leg][0]:this.goal.title}
  get clue(){return this.boss?'走出警局，击败变异警察「沉锚」。躲开潮涌，趁他喘息集火。闪光灯对他无效。':DISPATCH[this.stage][this.leg][1]}
  get arrived(){return !!(this.goal.relay||this.goal.finish||this.boss)}
  get waveTotal(){return WAVE_SIZE[this.stage].length}
  get legProgress(){return clamp(this.hold/this.goal.hold,0,1)}
  get progress(){return (this.leg+this.legProgress)/this.steps.length}
  signal(type,data={}){this.events.push({type,...data})}
  say(msg,t=2){this.signal('note',{msg,t})}
  get dog(){return this.support.dog}
  get web(){return this.support.web}
  useSkill(seat,target){return this.support.activate(seat,target)}
  pulse(target=null){return this.useSkill(this.lead,target)}
  spotted(enemy){return enemy.seen>=.32&&this.support.inView(enemy)}
  reload(manual=true){return this.actor.reload(manual)}
  change(i){return this.actor.change(i)}
  strike(){return this.actor.strike()}
  remod(i,parts,who=this.lead){this.squad[who].remod(i,parts)}
  swapLeader(force=false){
    if(this.solo||this.status!=='play'||(!force&&this.switchDelay>0))return false;
    if(!onFoot(this.mate.p)){this.say('靠近'+this.mate.meta.name+'，停留 '+RESCUE_SECONDS+' 秒救援',1.7);return false}
    this.cancelSearch();this.lead=1-this.lead;this.updateSite(false);
    this.switchDelay=.33;this.rescue=0;
    this.fieldClock=0;this.updateGuide();this.support.forget();
    this.actor.aiming=this.actor.trigger=false;this.actor.aimTarget=null;
    this.mate.lock=this.mate.follow=null;this.mate.think=0;
    if(!force)this.stats.switches++;
    this.signal('switch',{id:this.lead,force});
    return true
  }
  injure(e,amount,target=this.p,fatal=false){
    const p=target;
    if(this.status!=='play'||p.hp<=0||p.immune>0&&!fatal)return;
    if(this.support.intercept(e,p,!!e.charge))return;
    if(p===this.cai){this.cai.wound(this,e,amount);return}
    if(fatal)amount=p.hp;
    else if(this.squad[p.id].hero===2)amount=Math.round(amount*.75);
    p.hp=Math.max(0,p.hp-amount);p.immune=.8;
    this.signal('damage',{actor:p.id,auto:p!==this.p,amount,x:e.x,z:e.z,px:p.x,pz:p.z});
    if(p===this.p)this.cancelSearch('受到攻击，搜寻中断');
    if(p.hp>0){this.useAid();return}
    if(this.squad[p.id].hero===1&&p.lastStandCD===0){
      // Spend the passive before auto-healing, including an instant save
      // from a pack already in the squad's inventory.
      p.lastStand=LAST_STAND;p.lastStandCD=LAST_STAND_COOLDOWN;
      this.stats.lastStands++;
      this.useAid();
      if(p.lastStand>0&&!this.pin?.item.kind&&!this.pickups.some(o=>o.kind&&this.inReach(o))){
        this.say('打开地图，点「找血包」',2.19)
      }
      return
    }
    this.collapse(p)
  }
  // All healing, including a future medic, uses the same recovery path.
  // A downed operator first needs a rescue. Treatment targets the seat,
  // so switching control cannot transfer the effect to the wrong character.
  heal(seat,amount){
    const p=this.squad[seat]?.p;
    if(this.status!=='play'||!onFoot(p)||!Number.isFinite(amount)||amount<=0||p.hp>=100)return 0;
    const restored=Math.min(100-p.hp,amount);
    if(p.lastStand>0){
      p.lastStand=0;p.immune=Math.max(p.immune,1.2);this.stats.rallies++;
      this.say('刘锅已脱险',1.37)
    }
    p.hp+=restored;
    this.signal('heal',{x:p.x,z:p.z,id:p.id,amount:restored});
    return restored
  }
  collapse(p){
    const member=this.squad[p.id];
    if(p.id===this.lead)this.cancelSearch();
    p.lastStand=0;p.v=0;member.dash=member.guard=member.toss=null;member.reloading=member.swing=member.skillFX=0;
    member.trigger=member.aiming=member.impact=false;
    if(this.squad.every(person=>!onFoot(person.p))){
      this.lose('team');return
    }
    if(p.id===this.lead)this.swapLeader(true);
    this.say(member.meta.name+' 倒地 · 靠近 '+RESCUE_SECONDS+' 秒救援',2.2)
  }
  lose(reason){
    if(this.status!=='play')return;
    const liu=this.support.liu;
    if(liu&&this.checkpoint?.stock){
      const stock=this.checkpoint.stock.slice();
      stock[liu.id]={...stock[liu.id],lastStandCD:liu.p.lastStandCD};
      this.checkpoint={...this.checkpoint,stock}
    }
    if(this.checkpoint?.cai)this.checkpoint={...this.checkpoint,cai:{...this.checkpoint.cai,flashCD:this.cai.flashCD}};
    this.failure=reason;this.status='lost';this.signal('end',{won:false,reason})
  }
  rescueMate(dt){
    if(this.solo)return;
    const q=this.mate.p;
    if(onFoot(q))return;
    if(dist(this.p,q)<2.47&&this.island.sight(this.p,q))this.rescue+=dt;
    else this.rescue=Math.max(0,this.rescue-1.32*dt);
    if(this.rescue+1e-8>=RESCUE_SECONDS){
      q.hp=52;q.immune=3.2;this.rescue=0;this.stats.rescues++;
      this.mate.think=0;this.signal('take',{msg:this.mate.meta.name+' 已归队',kind:1})
    }
  }
  stockLevel(){
    const supply=seeded(146241+this.supplySeed);
    // 24 original guaranteed packs × 30% = 7.2 per island. Random rounding
    // is independent of combat RNG and retained through checkpoint retries.
    const bonus=seeded(711235+this.supplySeed);
    const extra=bonus()<.2?bonusCaches[Math.floor(bonus()*bonusCaches.length)]:-1;
    for(const [key,[x,z,baseKind]] of fixedLoot.entries()){
      const kind=key===extra?2:baseKind;
      const danger=supply();
      if(this.opened.has(key)||!this.island.easy(x,z,.28))continue;
      const indoors=!!roomAt({x,z}),bonus=kind===0?this.encounters.bonus(key):-1;
      const risk=kind===2?2:key===0?1:danger<(kind?.12:indoors?.3:.1)?2:danger<(indoors?.62:.39)?1:0;
      this.pickups.push({uid:this.uid++,x,z,kind,key,risk,bonus,life:Infinity})
    }
    if(!this.stage){
      for(const [x,z] of [[19,84.6],[22,82],[24,86.6],[31,87.5],[34,85],[16.5,71]])this.add(0,x,z,false);
    }
    for(let s=this.stage;s<3;s++)for(let i=0;i<[49,78,84][s];i++){
      let x=stageLeft(s)+4+this.rnd()*(stageRight(s)-stageLeft(s)-8),z=5+this.rnd()*(D-10);
      if(!onStreet(x,z,1)||!this.island.easy(x,z,1)||dist(this.p,{x,z})<18||this.enemies.some(e=>hyp(e.x-x,e.z-z)<1.6))continue;
      const k=this.rnd();
      this.add(k<.03+s*.045?2:k<.22+s*.07?1:0,x,z,false);
    }
    for(let i=this.stage;i<3;i++){
      const g=GOALS[i];
      for(const [dx,dz,k] of [[-8,4,0],[5,7,0],[7,-4,1],[-7,-5,i?2:0]]){
        if(this.island.easy(g.x+dx,g.z+dz,.8))this.add(k,g.x+dx,g.z+dz,false);
      }
    }
  }
  stationGuard(){
    // The desk officers stay in the locked-down station until the operator enters.
    for(const [x,z,k] of [[227.1,88.7,0],[220.35,88.44,0],[225.9,92.12,1]]){
      if(!this.island.easy(x,z,.51))continue;
      const e=this.add(k,x,z,false);e.station=true;e.officer=true
    }
  }
  add(k,x,z,awake=true){
    const f=FOES[k],uid=this.uid++;
    const e={...f,uid,k,x,z,a:this.rnd()*TAU,phase:this.rnd()*TAU,v:0,speed:k===3?f.speed:f.speed*(.91+.2*this.rnd()),variant:uid%4,sleep:k===3&&!awake,
      awake,cd:.3,stun:0,kx:0,kz:0,hitFx:0,windup:0,prep:0,charge:0,dashCD:1+2*this.rnd(),life:0};
    this.enemies.push(e);return e
  }
  clearForWave(count){
    const need=this.enemies.length+count-240;
    if(need<=0)return;
    const p=this.p;
    const spare=this.enemies.filter(e=>e.k!==3&&!e.awake&&dist(e,p)>42).sort((a,b)=>dist(p,b)-dist(p,a));
    const retire=new Set(spare.slice(0,need));
    this.enemies=this.enemies.filter(e=>!retire.has(e))
  }
  spawn(count,heavy=false,source=null){
    const p=this.p,is=this.island;
    const place=source&&roomAt(source),focus=place?.entry||source||p;
    if(source){this.clearForWave(count);is.fill(is.chase,p.x,p.z);this.fieldClock=.24}
    let alive=0,n=0;for(const e of this.enemies)if(e.awake&&dist(e,p)<25)alive++;
    const maxActive=source?44+this.stage*4:15+this.stage*3;
    let ang=this.rnd()*TAU;
    for(let i=0;i<count&&alive<maxActive&&this.enemies.length<240;i++){
      for(let tries=0;tries<(source?68:22);tries++){
        const mouth=place&&tries<40;
        const a=mouth?Math.PI*.5+(this.rnd()-.5)*2.8:ang+(this.rnd()-.5)*1.8+tries*.8;
        const r=mouth?3.2+this.rnd()*8.6:(source?8.8:13)+this.rnd()*6;
        const x=focus.x+Math.cos(a)*r,z=focus.z+Math.sin(a)*r;
        if(x>stageRight(this.stage)-1||!onStreet(x,z,.85)||!is.easy(x,z,.85)||hyp(p.x-x,p.z-z)<(source?8:10)||is.chase[is.cell(x,z)]>36)continue;
        if(source){
          if(this.mate&&dist(this.mate.p,{x,z})<6.5||this.enemies.some(e=>hyp(e.x-x,e.z-z)<1.14))continue;
          if(tries<20&&is.sight(p,{x,z})&&hyp(p.x-x,p.z-z)<12.65)continue;
          if(mouth&&tries<30&&!is.sight(focus,{x,z},.4))continue
        }
        const v=this.rnd();
        let k=(i===0&&heavy)?2:v<(this.stage?.28:.17)?1:0;
        if(source&&i===1)k=1;
        const enemy=this.add(k,x,z,true);if(source)enemy.ambush=source.key;
        n++;alive++;break
      }
      if(i%3===2)ang+=2.5;
    }
    return n
  }
  taskWave(){
    const s=this.stage,step=this.goal.wave,count=WAVE_SIZE[s][step-1];
    const n=this.sendTaskRank(s,step,FIRST_RANK[s][step-1]);
    if(n<count)this.encounters.reserves.push({stage:s,leg:step,left:count-n,at:this.time+5.9,tries:0});
    this.stats.missionWaves[s]++;
    this.signal('wave',{id:GOALS[s].id+step,stage:s,number:step,total:this.waveTotal,count,x:this.p.x,z:this.p.z})
  }
  sendTaskRank(s,step,count,rear=false){
    const is=this.island,p=this.p,id=GOALS[s].id+step;
    this.clearForWave(count);
    count=Math.min(count,240-this.enemies.length);
    this.quiet=0;
    is.fill(is.chase,p.x,p.z);this.fieldClock=.24;
    for(const e of this.enemies)if(!e.sleep&&is.chase[is.cell(e.x,e.z)]<=24)e.awake=true;
    // Three approaches, tested against the current gate and pursuit field.
    // The wider fallback fan fills gaps near the seawall and cargo stacks.
    const dir=Math.atan2(this.goal.z-p.z,this.goal.x-p.x),offset=this.rnd()*.54-.27;
    let n=0;
    const place=(x,z,limit)=>{
      if(x>stageRight(s)-1||!is.easy(x,z,.74)||!onStreet(x,z,.88)||is.chase[is.cell(x,z)]>limit)return;
      if(this.mate&&hyp(x-this.mate.p.x,z-this.mate.p.z)<7||this.enemies.some(e=>hyp(e.x-x,e.z-z)<1.13))return;
      const kind=!rear&&s>0&&(n===3||s===2&&step===2&&n===11)?2:n%4===0||n===7?1:0;
      const f=this.add(kind,x,z,true);
      f.taskWave=id;f.a=Math.atan2(p.z-z,p.x-x);n++
    };
    for(let j=0;j<190&&n<count;j++){
      const a=dir+offset+(j%3)*TAU/3+(this.rnd()-.5)*(j<56?1.27:2.26);
      const r=10.1+this.rnd()*5.55;
      place(p.x+r*Math.cos(a),p.z+r*Math.sin(a),j<96?21:27)
    }
    for(let r=10;r<=28&&n<count;r+=1.35)for(let j=0;j<r*4&&n<count;j++){
      const a=dir+j*TAU/(r*4);place(p.x+r*Math.cos(a),p.z+r*Math.sin(a),36)
    }
    this.stats.waveSpawns[s]+=n;
    return n
  }
  nextLeg(){
    const done=this.goal;
    this.encounters.backup(true);
    this.leg++;this.hold=0;this.inside=this.onSite=false;this.pin=null;
    if(done===CLINIC){
      this.stats.records++;
      this.signal('record',{x:done.x,z:done.z});this.say('拘留记录 · 摄影师菜菜被带到海港警察局',3.7);
      this.saveCheckpoint('医院',{x:172,z:93})
    }else if(done===CUSTODY){
      this.cai.unlock(this);
      this.anchor=new AnchorEncounter(this)
    }else if(this.goal.relay)this.taskWave();
    else{this.signal('defend');this.say(this.goal.brief,2.5)}
    this.routeTask()
  }
  horde(dt){
    const lead=this.p,is=this.island,foes=this.enemies;
    this.fieldClock-=dt;
    if(this.fieldClock<=0){is.fill(is.chase,lead.x,lead.z);this.fieldClock=.24}
    this.nextSnarl-=dt;this.spawnClock-=dt;
    // Main objectives use their own finite waves. Searching a crate can
    // still attract a separate ambush, and never advances a task counter.
    if(!this.arrived&&this.spawnClock<=0){
      this.swarmId++;
      this.spawn(4+this.stage+(this.swarmId%4===0?3:0),this.swarmId%4===0);
      this.spawnClock=4.9+this.rnd()*1.75
    }
    const bins=this.bins??=new Map();
    for(const bucket of bins.values())bucket.length=0;
    for(const f of foes){
      if(f.sleep)continue;
      const key=Math.floor(f.x/3)+128*Math.floor(f.z/3);
      let bucket=bins.get(key);if(!bucket)bins.set(key,bucket=[]);bucket.push(f)
    }
    for(let i=0;i<foes.length;i++){
      const e=foes[i];
      if(e.hp<=0)continue;
      if(e.station){
        if(this.room?.facility!=='precinct'&&!e.awake)continue;
        e.station=false;e.awake=true
      }
      if(e.blind>0)e.blind=Math.max(0,e.blind-dt);
      if(e.k===3){this.encounters.weeper(e,dt);continue}
      if(e.k===ANCHOR){this.anchor.tick(dt);continue}
      const buddy=this.mate?.p;
      e.lured=this.support.lure(e);
      const tied=e.windup>0||e.prep>0||e.charge>0;
      const who=tied&&e.locked!==undefined?(e.locked===2?this.witness:this.squad[e.locked]?.p):null;
      let p=e.lured?this.dog:onFoot(who)?who:onFoot(buddy)&&dist(e,buddy)+.142<dist(e,lead)&&is.sight(e,buddy)?buddy:lead;
      const civilian=this.witness;
      if(!tied&&!e.lured&&civilian&&dist(e,civilian)<9&&dist(e,civilian)+.32<dist(e,p)&&is.sight(e,civilian))p=civilian;
      let d=dist(e,p);
      if(!e.awake){
        if(d>(this.quiet<.8?19:12)||is.chase[is.cell(e.x,e.z)]>25)continue;
        e.awake=true;
      }
      if(d>42){e.awake=false;continue}
      if(this.nextSnarl<0&&d<9){this.signal('snarl',{kind:e.k});this.nextSnarl=3+this.rnd()*4}
      e.cd-=dt;e.hitFx=Math.max(0,e.hitFx-dt);e.stun=Math.max(0,e.stun-dt);e.dashCD-=dt;e.life+=dt;
      const pace=this.support.speed(e);
      let dx=0,dz=0;
      if(this.support.wall(e)){e.v=0;continue}
      if(e.stun>0){e.phase+=dt*3}
      else if(e.charge>0){
        const hit=is.move(e,Math.cos(e.a)*dt*10.5*pace,Math.sin(e.a)*dt*10.5*pace);
        e.charge=Math.max(0,e.charge-dt);e.phase+=dt*15;
        for(const u of this.squad)if(onFoot(u.p)&&dist(u.p,e)<1.55&&is.sight(u.p,e)){this.injure(e,23,u.p);e.charge=0;break}
        if(e.charge&&this.witness&&dist(this.cai,e)<1.55&&is.sight(this.cai,e)){this.injure(e,23,this.cai);e.charge=0}
        if(hit||!e.charge){e.stun=.8;e.charge=0;e.dashCD=5;e.cd=.9;this.signal('crash',{x:e.x,z:e.z})}
        continue
      }else if(e.prep>0){
        e.prep=Math.max(0,e.prep-dt);
        if(!e.prep)e.charge=.88
      }else if(e.windup>0){
        e.windup=Math.max(0,e.windup-dt);
        if(!e.windup){
          if(d<e.reach+.28&&is.sight(e,p))this.injure(e,e.hit,p);
          e.cd=1.05;
        }
      }else if(e.lured&&d<1.42&&is.sight(e,p)){
        e.a=Math.atan2(p.z-e.z,p.x-e.x);e.phase+=dt*2
      }else if(!e.lured&&d<e.reach&&e.cd<=0&&is.sight(e,p)){
        e.locked=p.id;e.windup=e.wind;e.a=Math.atan2(p.z-e.z,p.x-e.x);
      }else if(e.k===2&&d>4.4&&d<9.4&&e.dashCD<=0&&is.sight(e,p,e.r)){
        e.locked=p.id;e.prep=.89;e.a=Math.atan2(p.z-e.z,p.x-e.x);this.signal('roar',{x:e.x,z:e.z})
      }else if(d>e.r+p.r+.04){
        if(!e.way||e.focus!==p.id||!e.turnTime||e.turnTime<=0||dist(e.way,e)<.23){
          e.focus=p.id;e.way=is.toward(e.lured?this.support.field:is.chase,e,p,6,e.r-.012);
          e.turnTime=.11+this.rnd()*.12
        }
        e.turnTime-=dt;
        const target=e.way,dir=Math.atan2(target.z-e.z,target.x-e.x);
        e.a+=turn(e.a,dir)*Math.min(1,dt*13);
        dx=Math.cos(dir)*e.speed*pace;dz=Math.sin(dir)*e.speed*pace;
        e.phase+=e.speed*pace*dt*3.45;
      }
      e.v=lerp(e.v,hyp(dx,dz),Math.min(dt*13,1));
      const avoid=e.lured?1.24:e.r+p.r+.08;
      if(d<avoid){
        const k=(avoid-d)*13/Math.max(.01,d);dx+=(e.x-p.x)*k;dz+=(e.z-p.z)*k
      }
      // Resolve pairs through separation steering; all corrections respect solids.
      const cell=Math.floor(e.x/3)+128*Math.floor(e.z/3);
      for(let row=-128;row<=128;row+=128)for(let col=-1;col<=1;col++){
       const adjacent=bins.get(cell+row+col);if(!adjacent)continue;
       for(const f of adjacent){
        if(f===e)continue;
        const xx=e.x-f.x,zz=e.z-f.z,s=xx*xx+zz*zz;
        if(s>=2.25||f.hp<=0)continue;
        const r=e.r+f.r+.17+(e.k===2||f.k===2?.21:0),n=Math.sqrt(s)||.001;
        if(n<r){
          const k=(r-n)*7.3/n;
          dx+=xx*k;dz+=zz*k;
        }
      }
      }
      is.move(e,(dx+e.kx)*dt,(dz+e.kz)*dt);
      e.kx*=Math.exp(-7*dt);e.kz*=Math.exp(-7*dt)
    }
    this.enemies=foes.filter(e=>e.hp>0&&(e.k===3||e.k===ANCHOR||dist(e,lead)<42||!e.life||!e.awake&&Math.abs(e.x-lead.x)<60))
  }
  inReach(item){
    return !!item&&!item.loose&&item.life>0&&dist(this.p,item)<=SEARCH_DISTANCE&&roomAt(item)===this.room&&this.island.sight(this.p,item,.066)
  }
  canWalkTo(item){
    return !!item&&!item.loose&&item.life>0&&dist(this.p,item)<=5.32&&roomAt(item)===this.room&&this.island.sight(this.p,item,this.p.r+.02)
  }
  searchInput(dt){
    const p=this.p,s=this.search,d=dist(p,s.item),idle={x:0,z:0,aim:null,fire:false};
    if(!s.walking)return idle;
    s.travel+=dt;
    if(d<1.241||!this.canWalkTo(s.item)||s.travel>1.41){s.walking=false;return idle}
    return {...idle,x:(s.item.x-p.x)/d,z:(s.item.z-p.z)/d,pursuit:Math.min(4.58,(d-1.19)/dt)}
  }
  nearestCase(){
    if(this.search)return this.search.item;
    if(this.pin&&this.inReach(this.pin.item))return this.pin.item;
    let best=null,range=SEARCH_DISTANCE+.001;
    for(const item of this.pickups){
      const d=dist(this.p,item);
      if(d<range&&this.inReach(item)){best=item;range=d}
    }
    return best
  }
  canTake(item){
    const aid=item.kind!==0&&this.meds<AID_CAP;
    const ammo=item.kind!==1&&this.squad.some(op=>op.weapons[0].reserve<op.weapons[0].limit);
    return aid||ammo||this.encounters.roomFor(item)
  }
  rummage(item=this.nearestCase()){
    if(this.status!=='play')return false;
    if(this.search){this.cancelSearch('停止搜寻');return false}
    if((!this.inReach(item)&&!this.canWalkTo(item))||!this.pickups.includes(item))return false;
    if(this.actor.toss||this.actor.swing>0||this.actor.guard||this.actor.dash){this.say('动作结束后可搜寻',.74);return false}
    if(!this.canTake(item)){this.say(item.kind===1?'血包已满，最多携带 3 个':'物资已满',1.3);return false}
    this.search={item,id:this.lead,time:0,travel:0,walking:dist(this.p,item)>1.241&&this.canWalkTo(item),duration:[1.65,1.375,2.35][item.kind]*(this.support.quickSearch(this.p)?.75:1)};
    this.actor.reloading=0;this.actor.trigger=this.actor.aiming=false;
    return true
  }
  cancelSearch(msg){
    if(!this.search)return;
    if(this.search.time>0)this.signal('unpackStop');
    this.search=null;
    if(msg)this.say(msg,1.18)
  }
  alarm(item){
    if(this.disturbed.has(item.key))return;
    this.island.fill(this.island.chase,this.p.x,this.p.z);
    this.disturbed.add(item.key);this.quiet=0;
    for(const e of this.enemies){
      if(!e.sleep&&e.hp>0&&dist(e,item)<12+item.risk*5&&this.island.chase[this.island.cell(e.x,e.z)]<32)e.awake=true
    }
    if(!item.risk)return;
    const wave=item.risk===2;
    this.stats.alarms++;if(wave)this.stats.waves++;
    this.signal('alarm',{wave,x:item.x,z:item.z});
    const count=wave?Math.round((9+2*this.stage)*1.5):2+this.stage;
    const n=this.spawn(wave?Math.ceil(count/2):count,false,item);
    if(wave&&n<count)this.alarms.push({item,left:count-n,at:this.time+1.65});
  }
  ambushes(){
    for(let i=this.alarms.length-1;i>=0;i--){
      const q=this.alarms[i];
      if(this.time<q.at)continue;
      this.spawn(q.left,this.stage===2,q.item);this.alarms.splice(i,1)
    }
  }
  useAid(){
    if(!this.meds)return;
    const hurt=this.squad.map(op=>op.p).filter(p=>onFoot(p)&&p.hp<=60).sort((a,b)=>a.hp-b.hp);
    for(const p of hurt){
      if(!this.meds)break;
      if(this.heal(p.id,40)){this.meds--;this.stats.medUsed++}
    }
  }
  supply(item){
    if(!item.life)return;
    const loot={ammo:[0,0],packs:0},extra=this.encounters.take(item);
    if(extra>=0)loot.extra=extra;
    if(item.kind!==1){
      for(const q of this.squad){
        const w=q.weapons[0],gain=Math.max(0,Math.min(w.limit-w.reserve,w.spare*(item.kind===2?2:1)));
        if(!gain)continue;
        w.reserve+=gain;this.stats.ammoFound[q.id]+=gain;
        loot.ammo[q.id]=gain;
        if(q.fallback&&onFoot(q.p))q.change(0)
      }
    }
    if(item.kind!==0&&this.meds<AID_CAP){
      this.meds++;this.stats.medFound++;loot.packs=1;
    }
    if(this.pin?.item===item)this.pin=null;
    if(!item.loose){this.opened.add(item.key);this.stats.searched++}
    item.life=0;this.signal('take',{loot,kind:item.kind});
    this.useAid()
  }
  collect(dt){
    const s=this.search;
    if(s){
      if(this.lead!==s.id||!(s.walking?this.canWalkTo(s.item):this.inReach(s.item)))this.cancelSearch();
      else if(!s.walking){
        if(!s.time)this.signal('searching',{x:s.item.x,z:s.item.z,kind:s.item.kind});
        s.time+=dt;
        if(s.time>=.36&&!this.disturbed.has(s.item.key))this.alarm(s.item);
        if(s.time>=s.duration){
          this.search=null;
          if(this.canTake(s.item))this.supply(s.item);
          else this.say('物资已满',1)
        }
      }
    }
    for(const item of this.pickups){
      if(!item.loose)continue;
      item.life-=dt;
      if(item.life>0&&dist(this.p,item)<1.4&&this.meds<AID_CAP&&roomAt(item)===this.room&&this.island.sight(this.p,item))this.supply(item)
    }
    this.pickups=this.pickups.filter(o=>o.life>0);
    this.useAid()
  }
  // Optional supply directions never replace the mission objective or
  // the horde's pursuit field. Rebuild the independent field only on a tap.
  get trail(){return this.pin?.route||this.guide}
  pathLength(path){
    let d=0;
    for(let j=1;j<path.length;j++)d+=dist(path[j-1],path[j]);
    return d
  }
  roomFor(kind){
    return kind===1?this.meds<AID_CAP:this.squad.some(q=>q.weapons[0].reserve<q.weapons[0].limit)
  }
  pinSupply(kind,item=null){
    if(kind<0){this.pin=null;return ''}
    if(!item&&!this.roomFor(kind))return kind?'血包已满':'主武器备弹已满';
    if(item&&(!this.pickups.includes(item)||item.loose||!item.life))return '此处已搜过';
    if(item&&!this.canTake(item))return '此类物资已满';
    const is=this.island;
    const choices=item?[item]:this.pickups.filter(o=>o.life&&!o.loose&&(o.kind===kind||o.kind===2)).sort((a,b)=>dist(a,this.p)-dist(b,this.p));
    const field=this.toBox??=new Uint16Array(W*D);
    // Compare walking distances, so a box behind a warehouse does not win
    // over one just down the road. Each tap ignores unopened districts.
    let best=null;
    for(const box of choices){
      if(box.x>=stageRight(this.stage)||is.route[is.cell(box.x,box.z)]===65535)continue;
      if(best&&dist(box,this.p)>=best.distance)continue;
      is.fill(field,box.x,box.z);
      const route=is.path(this.p,box,field),end=route[route.length-1];
      if(dist(end,box)>.94||!is.sight(end,box,.1))continue;
      const distance=this.pathLength(route);
      if(!best||distance<best.distance)best={item:box,route,distance,kind:item?box.kind:kind}
    }
    const pin=best||this.pin;
    if(pin)is.fill(field,pin.item.x,pin.item.z);
    if(!best)return item?'闸门未开，暂时无法到达':'已开放区域没有这种补给';
    this.pin=best;return ''
  }
  updateGuide(){
    this.guideClock=.22;
    if(!this.realistic){
      this.guide=this.island.path(this.p,this.goal);
      this.distance=this.pathLength(this.guide)
    }
    if(this.pin){
      const {item,kind}=this.pin;
      if(!item.life||!this.canTake(item)||kind<2&&!this.roomFor(kind))this.pin=null;
      else{
        this.pin.route=this.island.path(this.p,item,this.toBox);
        this.pin.distance=this.pathLength(this.pin.route)
      }
    }
    if(!this.realistic&&dist(this.guide[this.guide.length-1],this.goal)>1)this.distance=dist(this.p,this.goal);
  }
  atDevice(g,p,obstacles){
    const post=g.relay?g.z-g.r-.72:this.stage===0?18.01:this.stage===1?98.55:null;
    if(post===null)return false;
    const nose={x:g.x,z:post+(g.relay?.5:0)};
    if(g.relay)return dist(nose,p)<1.98&&this.island.sight(p,nose,0,obstacles);
    return Math.abs(p.x-g.x)<2.37&&p.z>post-.18&&p.z<g.z&&this.island.sight(p,nose,0,obstacles)
  }
  // Identical test for the timer and the boundary. The face of each
  // apparatus counts too, including the space before the radio console.
  inTaskArea(p,obstacles){
    const goal=this.goal;
    if(this.boss)return false;
    if(goal.room)return roomAt(p)?.facility===goal.room&&dist(p,goal)<=goal.r&&this.island.sight(p,goal,.444,obstacles);
    return dist(p,goal)<=goal.r||this.realistic&&this.atDevice(goal,p,obstacles)
  }
  updateSite(stay=this.onSite){
    const p=this.p,goal=this.goal;
    if(this.boss){this.inside=this.onSite=false;return}
    this.inside=this.inTaskArea(p);
    // Only the current operator at the actual site can reveal its edge.
    // A little hysteresis keeps it steady when dodging along the threshold.
    this.onSite=this.realistic&&(this.inside||dist(p,goal)<=goal.r+(stay?3.1:2.35)
      &&(goal.room?this.room?.facility===goal.room:!this.room)&&this.island.sight(p,goal))
  }
  get siteBoundary(){
    const g=this.goal;
    if(!this.onSite&&(this.realistic||!g.room||this.room?.facility!==g.room))return null;
    if(this.contour?.goal!==g){
      // Every area is star-shaped from its centre. Trace the small
      // extension to the console once per leg, never in the map pass.
      const points=[],p={x:0,z:0},extent=g.r+3;
      // Both ends of every ray are in this box. Avoid scanning the
      // entire island for each sample on the first frame at a station.
      const obstacles=this.island.solid.filter(o=>o.r>=g.x-extent&&o.l<=g.x+extent&&o.b>=g.z-extent&&o.t<=g.z+extent);
      for(let i=0;i<240;i++){
        const a=i*TAU/240,dx=Math.sin(a),dz=-Math.cos(a);
        let r=g.r;
        if(g.room||dz<0&&(g.relay||this.stage<2)){
          let hi=g.room?g.r:extent;
          if(g.room)r=0;
          for(let j=0;j<11;j++){
            const mid=(r+hi)*.5;
            p.x=g.x+dx*mid;p.z=g.z+dz*mid;
            if(this.inTaskArea(p,obstacles))r=mid;else hi=mid
          }
        }
        points.push({x:g.x+dx*r,z:g.z+dz*r})
      }
      this.contour={goal:g,points}
    }
    return this.contour.points
  }
  objective(dt){
    const g=this.goal;
    this.guideClock-=dt;if(this.guideClock<=0)this.updateGuide();
    this.updateSite();
    if(!this.inside||this.boardingBlocked)return;
    this.hold=Math.min(this.hold+dt,g.hold);
    if(g.finish&&this.stage===2&&this.hold>=g.hold-3.8&&!this.flying){this.flying=true;this.signal('fly')}
    if(this.hold<g.hold)return;
    if(!g.finish){this.nextLeg();return}
    if(this.stage===2){this.status='won';this.signal('end',{won:true});return}
    this.stage++;this.hold=0;this.leg=0;this.inside=this.onSite=false;
    this.pin=null;this.island.unlock(this.stage);this.fieldClock=0;this.routeTask();this.spawnClock=5;
    if(this.stage===2)this.stationGuard();
    this.signal('opened',{id:this.stage-1,msg:g.done});this.say(g.done,3);
    this.cancelSearch();
    for(const q of this.squad){
      if(!onFoot(q.p)){q.p.x=this.p.x;q.p.z=this.p.z;q.p.hp=22;this.rescue=0;q.think=0}
      q.p.immune=2
    }
    this.useAid();
    this.saveCheckpoint(GOALS[this.stage-1].place)
  }
  saveCheckpoint(label,spawn=null){
    const stock=this.squad.map(q=>({hp:q.p.hp,lastStand:q.p.lastStand,lastStandCD:q.p.lastStandCD,cd:q.p.cd,slot:q.slot,fallback:q.fallback,weapons:q.weapons.map(w=>({i:w.i,mag:w.mag,reserve:w.pistol?null:w.reserve}))}));
    const cai=this.witness?{x:spawn.x+1.45,z:spawn.z+.6,hp:this.cai.hp,flashCD:this.cai.flashCD}:null;
    this.checkpoint={label,spawn,leg:this.leg,cai,solo:this.solo,mode:this.realistic?'realistic':'easy',team:[...this.team],stage:this.stage,elapsed:this.elapsed,lead:this.lead,stats:JSON.parse(JSON.stringify(this.stats)),
      pouch:[...this.encounters.pouch],cleared:[...this.encounters.cleared],
      supplySeed:this.supplySeed,opened:[...this.opened],disturbed:[...this.disturbed],stock,meds:this.meds}
  }
  tick(dt,input){
    if(this.status!=='play')return;
    this.time+=dt;this.elapsed+=dt;this.quiet+=dt;
    this.switchDelay=Math.max(0,this.switchDelay-dt);
    const liu=this.support.liu?.p;
    // Simulation time only. This also ticks for the other seat and
    // during rescue. Never couple the passive to the dash cooldown.
    if(liu?.lastStandCD>0){
      liu.lastStandCD-=dt;
      if(liu.lastStandCD<1e-7)liu.lastStandCD=0
    }
    if(liu?.lastStand>0){
      liu.lastStand-=dt;
      if(liu.lastStand<1e-8){
        this.collapse(liu);
        // The next input belongs to a different operator, if any.
        return
      }
    }
    if(this.search&&(input.fire||input.melee||hyp(input.x,input.z)>.22))this.cancelSearch();
    const priorRoom=this.room;
    this.actor.fight(dt,this.search?this.searchInput(dt):input);
    if(priorRoom!==this.room){
      this.fieldClock=0;this.guideClock=0;if(this.mate)this.mate.think=0;
      this.signal('threshold',{room:this.room?.id})
    }
    this.support.tick(dt);
    if(onFoot(this.mate?.p)){
      const op=this.mate;
      const auto=op.followInput(dt,this.actor);
      op.fight(dt,auto);
    }
    this.cai.tick(this,dt);this.encounters.update(dt);this.ambushes();this.horde(dt);
    if(this.status==='play'){this.collect(dt);this.rescueMate(dt);this.objective(dt)}
  }
}

// Encounter rules operate in island metres. All random drops and occupied
// rooms derive from the supply seed, independently of aim and spawn RNG.
const THROWABLES=[
  {name:'手榴弹',icon:'bomb',reach:10,radius:4.25,tint:'#ffe078'},
  {name:'燃烧弹',icon:'flame',reach:9,radius:3.33,tint:'#ff9c59'}
];
const POUCH_LIMIT=2,CRY_RANGE=3.15;
const WAVE_SIZE=[[18],[20,22],[24,27]],FIRST_RANK=[[12],[13,15],[16,18]];
class Encounters{
  constructor(g,save){
    this.g=g;
    this.pouch=[0,1].map(i=>clamp(save?.pouch?.[i]||0,0,POUCH_LIMIT));
    this.cleared=new Set(save?.cleared||[]);
    this.flight=[];this.burn=[];this.cool=0;this.reserves=[];
    this.nextSobs=0;this.emergency=null
  }
  bonus(key){
    const r=seeded(54283+Math.imul(this.g.supplySeed,197)+Math.imul(key,7951))();
    return r<.16?0:r<.32?1:-1
  }
  roomFor(item){
    return item.kind===0&&item.bonus>=0&&this.pouch[item.bonus]<POUCH_LIMIT
  }
  take(item){
    if(!this.roomFor(item))return -1;
    const k=item.bonus;
    this.pouch[k]++;this.g.stats.foundThrows[k]++;
    return k
  }
  target(k,point){
    const g=this.g,p=g.p,m=THROWABLES[k];
    const aimed=Number.isFinite(point?.x)&&Number.isFinite(point?.z);
    const a=aimed?Math.atan2(point.z-p.z,point.x-p.x):p.a;
    const dx=Math.cos(a),dz=Math.sin(a);
    const wanted=aimed?clamp(dist(p,point),.2,m.reach):Math.min(6.6,m.reach);
    let d=Math.min(wanted,Math.max(0,g.island.ray(p.x,p.z,dx,dz,wanted+.145,.11)-.14));
    // Throwing out of a doorway is possible. A hidden room has no visible
    // landing point until the controlled survivor has entered it.
    while(d>.1&&!g.revealed({x:p.x+dx*d,z:p.z+dz*d}))d-=.13;
    d=Math.max(0,d);
    return {x:p.x+dx*d,z:p.z+dz*d,d,a,k,r:m.radius,ok:d>=1.12,blocked:d<wanted-.25}
  }
  release(k,point=null){
    const g=this.g,op=g.actor,p=g.p;
    if(g.status!=='play'||!onFoot(p)||!this.pouch[k]||this.cool>0)return false;
    if(op.dash||op.guard||op.swing>0){g.say('收盾或动作结束后可投掷',.99);return false}
    const to=this.target(k,point);
    if(!to.ok){g.say('前方被挡住了，拖动换个方向',1.06);return false}
    if(g.search)g.cancelSearch();
    op.reloading=0;op.burst=0;op.swap=0;op.reachDown=0;op.trigger=op.aiming=false;op.aimTarget=null;
    op.toss={k,a:to.a,left:.52};p.a=to.a;
    this.cool=.84;this.pouch[k]--;g.stats.usedThrows[k]++;
    const start={x:p.x,z:p.z};
    const q={...to,start,owner:g.lead,age:-.2,span:.28+to.d*.042,uid:g.uid++};
    this.flight.push(q);
    g.signal('throw',{k,x:p.x,z:p.z});return true
  }
  // Use the same solid rectangles as projectiles. Fire and shrapnel cannot
  // propagate through walls. A clear path through an open door is valid.
  apply(q){
    const g=this.g,op=g.squad[q.owner];
    for(const e of g.enemies){
      if(e.hp<=0||Math.abs(e.x-q.x)>q.r||Math.abs(e.z-q.z)>q.r)continue;
      const d=dist(q,e);
      if(d>q.r||!g.island.sight(q,e,.026)||e.k===3&&e.sleep&&!g.revealed(e))continue;
      if(q.k===1){
        if(e.heatUntil>g.time)continue;
        e.heatUntil=g.time+.232;
        op.hurt(e,13,-1,true)
      }else{
        const power=1-d/q.r;
        if(e.k<2){e.stun=Math.max(e.stun,.27);e.kx=(e.x-q.x)*2.68;e.kz=(e.z-q.z)*2.68}
        op.hurt(e,Math.round(80+power*89),-1)
      }
      if(e.hp<=0)g.stats.throwKills[q.k]++
    }
  }
  update(dt){
    const g=this.g;
    this.cool=Math.max(0,this.cool-dt);
    for(const op of g.squad)if(op.toss&&(op.toss.left-=dt)<=0)op.toss=null;
    for(let j=this.flight.length-1;j>=0;j--){
      const q=this.flight[j];q.age+=dt;
      if(q.age<q.span)continue;
      this.flight.splice(j,1);g.quiet=0;
      g.signal('burst',{x:q.x,z:q.z,k:q.k,r:q.r});
      for(const e of g.enemies)if(!e.sleep&&dist(e,q)<16)e.awake=true;
      if(q.k){
        q.life=5.4;q.until=0;
        this.burn.push(q)
      }else this.apply(q)
    }
    for(let j=this.burn.length-1;j>=0;j--){
      const q=this.burn[j];q.life-=dt;q.until-=dt;
      if(q.life<=0){this.burn.splice(j,1);continue}
      if(q.until<=0){this.apply(q);q.until+=.27}
    }
    this.backup(false)
  }
  stockWeepers(){
    const g=this.g,rnd=seeded(88391+g.supplySeed);
    // Six crying harbour staff. Keep the closest starter shop accessible
    // for the first wound. Never place two of these in one room.
    for(const group of [[1,2,4,5],[3,6,7,13,14,15],[20,21,22],[23,24,25],[8,9,10,12],[16,17,18]]){
      const site=group[Math.floor(rnd()*group.length)],o=SHOPS[site],breath=rnd()*TAU;
      if(this.cleared.has(site))continue;
      const pos={x:o.x,z:o.z+.48};
      if(!g.island.easy(pos.x,pos.z,.45))continue;
      const e=g.add(3,pos.x,pos.z,false);
      e.home=site;e.a=Math.PI*.5+.34;e.breath=breath;e.sleep=true;
    }
  }
  provoke(e,seat){
    if(!e.sleep||e.hp<=0)return;
    const g=this.g;
    e.sleep=false;e.awake=true;e.v=0;e.locked=seat;e.rise=FOES[3].wind;e.cd=e.rise;
    e.turnTime=0;e.stun=0;e.still=0;e.seen=0;
    g.stats.awakened++;
    g.signal('wake',{x:e.x,z:e.z,actor:seat})
  }
  // No proximity test against the autonomous follower or the dog. Dormant
  // enemies ignore ordinary noise, radio waves and nearby horde members.
  weeper(e,dt){
    const g=this.g,is=g.island,p=g.p;
    e.hitFx=Math.max(0,e.hitFx-dt);
    if(e.sleep){
      e.v=0;e.awake=false;
      const room=SHOPS[e.home]||roomAt(e);
      if(!room||Math.abs(p.x-e.x)>15||Math.abs(p.z-e.z)>15)return;
      const inside=g.room===room;
      if(inside&&dist(p,e)<=CRY_RANGE&&is.sight(e,p)){this.provoke(e,g.lead);return}
      const close=inside||dist(p,room.entry)<5.25&&p.z>room.b-.3;
      if(close&&g.time>=this.nextSobs){
        this.nextSobs=g.time+3.36;e.sobAt=g.time;
        g.signal('sob',{x:e.x,z:e.z,inside})
      }
      return
    }
    const target=g.squad[e.locked]?.p;
    const prey=onFoot(target)?target:p;
    if(!onFoot(target))e.locked=prey.id;
    e.life+=dt;e.cd=Math.max(0,e.cd-dt);
    const d=dist(prey,e);
    if(d>46){e.v=0;return}
    const aim=Math.atan2(prey.z-e.z,prey.x-e.x);
    if(e.rise>0){e.a=aim;e.rise=Math.max(0,e.rise-dt);return}
    if(e.stun>0){
      e.stun=Math.max(0,e.stun-dt);e.v=0;
      is.move(e,e.kx*dt,e.kz*dt);e.kx*=Math.exp(-9*dt);e.kz*=Math.exp(-9*dt);return
    }
    e.kx=e.kz=0;
    if(g.support.wall(e))return;
    if(e.still>0){e.v=0;e.still-=dt;return}
    const pace=g.support.speed(e);
    if(e.charge>0){
      e.charge=Math.max(0,e.charge-dt);
      const step=Math.min(d,e.speed*dt*pace);
      const blocked=is.move(e,Math.cos(e.a)*step,Math.sin(e.a)*step);
      if(g.support.wall(e))return;
      // The rush locks its direction. A sidestep, heavy shield or a real
      // obstacle can save the target. One pounce can incapacitate one seat.
      if(dist(prey,e)<e.reach&&is.sight(e,prey,.055)){
        g.injure(e,prey.hp,prey,true);
        e.charge=0;e.still=1.66;e.cd=2.2;e.v=0;
        return
      }
      if(blocked||e.charge<=0){e.charge=0;e.still=.69;e.cd=.72;e.v=0}
      return
    }
    if(d<2.52&&e.cd<=0&&is.sight(e,prey,.242)){
      e.a=aim;e.charge=.47;e.v=e.speed*pace;return
    }
    if(d<1.1){e.v=0;return}
    // If the player swaps while chased, continue after the original target.
    let field=is.chase;
    if(prey!==p&&!is.sight(e,prey,.39)){
      const aux=this.emergency??=new Uint16Array(W*D);
      if(this.auxCell!==is.cell(prey.x,prey.z)||this.auxStage!==g.stage){
        is.fill(aux,prey.x,prey.z);this.auxCell=is.cell(prey.x,prey.z);this.auxStage=g.stage
      }
      field=aux
    }
    const dest=is.toward(field,e,prey,7,e.r-.012);
    e.a=Math.atan2(dest.z-e.z,dest.x-e.x);e.v=e.speed*pace;e.phase+=dt*e.v*2.9;
    const step=Math.min(dist(dest,e),e.v*dt);
    is.move(e,Math.cos(e.a)*step,Math.sin(e.a)*step)
  }
  // The extra ranks belong to the same alarm. They never increment the
  // wave counter. A lingering player meets them even if not progressing.
  backup(force){
    const g=this.g;
    for(let i=this.reserves.length-1;i>=0;i--){
      const r=this.reserves[i];
      if(!force&&g.time<r.at)continue;
      const n=g.sendTaskRank(r.stage,r.leg,r.left,true);
      r.left-=n;
      if(r.left<=0||r.tries++>3)this.reserves.splice(i,1);
      else r.at=g.time+.47
    }
  }
}

// Police courtyard outside the barred cell. The corrupted harbor officer
// cannot enter buildings, hit through their walls or be blinded by a camera.
const ANCHOR=4;
const ANCHOR_MOVES={
  rush:{r:1.38,wind:1.29,hit:26},
  slam:{r:3.77,wind:1.354,hit:32},
  cast:{r:2.867,wind:1.626,hit:23},
  surge:{r:1.988,wind:1.547,hit:21}
};
function anchorDistance(shape,p){
  const x=p.x-shape.x,z=p.z-shape.z;
  if(!shape.len)return hyp(x,z);
  const h=clamp(x*shape.u+z*shape.v,0,shape.len);
  return hyp(x-shape.u*h,z-shape.v*h)
}
class AnchorEncounter{
  constructor(g){
    this.g=g;
    const at={x:PRECINCT_YARD.x,z:PRECINCT_YARD.z};
    g.clearForWave(1);
    const e=this.e=g.add(ANCHOR,at.x,at.z);
    const max=g.solo?1440:2210;
    Object.assign(e,{max,hp:max,life:0,a:Math.atan2(g.p.z-e.z,g.p.x-e.x),
      speed:FOES[ANCHOR].speed,fury:false,cracked:false,number:0,weak:false,age:0,act:'',warn:null});
    this.nest=at;
    this.field=Object.create(g.island);
    // Wider shoulders cannot take the squad's narrow paths.
    // The officer's pursuit grid treats buildings as solid.
    const map=this.field;
    map.grid=g.island.grid.slice();map.queue=new Int32Array(W*D);map.chase=new Uint16Array(W*D);
    for(const b of g.island.footprints){
      if(b.r<stageLeft(2)-10)continue;
      for(let z=Math.max(1,Math.floor(b.t-1));z<=Math.min(D-2,Math.ceil(b.b+1));z++)
      for(let x=Math.max(1,Math.floor(b.l-1));x<=Math.min(W-2,Math.ceil(b.r+1));x++)
        if(x+.5>=b.l-e.r&&x+.5<=b.r+e.r&&z+.5>=b.t-e.r&&z+.5<=b.b+e.r)map.grid[z*W+x]=1
    }
    this.enter('arrival',1.37);this.interval=0;this.landed=new Set();
    g.stats.bossStarts++;g.signal('anchor',{x:e.x,z:e.z});
    this.onStreet=false
  }
  enter(act,time){
    const e=this.e;
    e.act=act;e.left=e.span=time;e.weak=act==='vent';e.v=0;
    if(act!=='charge'&&!ANCHOR_MOVES[act])e.warn=null;
    e.charge=act==='charge'?time:0;e.stun=0;
    this.interval=0
  }
  get hint(){
    if(this.g.room?.facility==='precinct')return '保护菜菜 · 走出警局';
    if(dist(this.g.p,this.nest)>25||this.g.room)return '回警局外广场迎战';
    return ({arrival:'变异警察 · 沉锚',rush:'侧移躲开冲撞',charge:'冲撞中 · 避开红线',
      surge:'潮涌 · 横向躲开浪头',slam:'离开震浪范围',cast:'漩涡抛锚 · 离开橙圈',frenzy:'破甲 · 警惕抛锚',
      vent:'喘息 · 伤害翻倍',advance:this.e.fury?'狂暴追击':'当心冲撞'})[this.e.act]
  }
  hurt(raw){
    const e=this.e,g=this.g;
    const amount=Math.max(1,Math.round(raw*(e.weak?2:e.act==='arrival'?.52:e.fury?1:.83)));
    if(e.weak)g.stats.weakHits++;
    g.stats.bossDamage+=Math.min(amount,e.hp);
    return amount
  }
  down(){
    const g=this.g,e=this.e;
    if(this.defeated)return;
    this.defeated=true;this.enter('down',1.35);
    g.stats.bossKills++;
    g.signal('anchorDown',{x:e.x,z:e.z});g.say('沉锚倒下了 · 护送菜菜前往停机坪',2.56);
    g.guideClock=0;g.routeTask();g.updateSite(false);
    if(g.status==='play'&&g.witness)g.saveCheckpoint('警局广场',this.nest)
  }
  // A full wind-up locks the destination once. Input, crew swaps and
  // baiting do not move the painted warning out from under a dodging player.
  wind(act,p){
    const e=this.e,map=this.g.island,s=ANCHOR_MOVES[act];
    e.a=Math.atan2(p.z-e.z,p.x-e.x);
    const u=Math.cos(e.a),v=Math.sin(e.a);
    const reach=act==='surge'?13.22:e.fury?11.5:10.31;
    const len=act==='rush'||act==='surge'?Math.max(0,map.ray(e.x,e.z,u,v,reach,act==='surge'?.05:e.r)-.016):0;
    const at=act==='cast'?p:e;
    e.warn={x:at.x,z:at.z,r:s.r,u,v,len,act};
    this.landed.clear();e.number++;
    this.enter(act,s.wind*(e.fury?.92:1));
    this.g.stats.bossStrikes++;
    this.g.signal('roar',{x:e.x,z:e.z})
  }
  recoil(time,impact=false){
    const e=this.e;
    if(impact)this.g.signal('crash',{x:e.x,z:e.z});
    this.enter('vent',time);
    if(!e.cracked&&e.hp<=e.max*.5)e.cracked=true
  }
  parried(){
    this.recoil(2.36,true)
  }
  strike(p,warn){
    const g=this.g,e=this.e;
    if(!onFoot(p)||this.landed.has(p.id)||anchorDistance(warn,p)>warn.r)return;
    if(warn.act==='rush'&&dist(p,e)>warn.r)return;
    const source=warn.act==='cast'?warn:e;
    if(roomAt(p)||!g.island.sight(source,p)||!g.island.sight(e,p))return;
    const hp=p.hp;
    this.landed.add(p.id);
    g.injure(e,ANCHOR_MOVES[warn.act].hit,p);
    if(p.hp<hp){
      g.stats.bossHits++;
      if(warn.act==='surge'||warn.act==='slam'){
        const a=warn.act==='surge'?Math.atan2(warn.v,warn.u):Math.atan2(p.z-e.z,p.x-e.x);
        for(let i=0;i<(warn.act==='surge'?12:6);i++)if(g.island.move(p,.154*Math.cos(a),.154*Math.sin(a)))break
      }
    }
  }
  impact(){
    const g=this.g,e=this.e,w=e.warn;
    g.signal('pound',{...w});
    for(const op of g.squad){
      if(e.act==='vent')break;
      this.strike(op.p,w)
    }
    if(e.act!=='vent'&&g.witness)this.strike(g.cai,w);
    if(e.act!=='vent')this.recoil(w.act==='slam'?1.472:1.184)
  }
  advance(dt){
    const e=this.e,g=this.g,is=g.island;
    if(!e.fury&&e.hp<=e.max*.5){
      e.cracked=e.fury=true;this.enter('frenzy',1.217);
      g.signal('roar',{x:e.x,z:e.z});return
    }
    // Keep guarding the station if everyone retreats. Do not follow someone
    // through a roof, reset health or despawn when the camera leaves.
    let target=null,score=1e5;
    for(const op of g.squad){
      const p=op.p;
      if(!onFoot(p)||roomAt(p)||dist(p,this.nest)>30)continue;
      const d=dist(e,p)+(p===g.p?0:1.3)+(is.sight(e,p)?0:8);
      if(d<score){target=p;score=d}
    }
    const p=target||this.nest,d=dist(p,e);
    if(target&&d<13.2&&is.sight(e,p)){
      if(d<2.846)return this.wind('slam',p);
      if(e.fury&&(!this.castOnce||e.number-this.lastCast>=3)&&d<12.44){
        this.castOnce=true;this.lastCast=e.number;return this.wind('cast',p)
      }
      if(e.number%3===0||d>=10.2||!is.sight(e,p,e.r-.01))return this.wind('surge',p);
      if(d>3.6)return this.wind('rush',p)
    }
    if(!target&&d<.456){e.v=0;return}
    this.interval-=dt;
    if(this.interval<=0||!this.way||dist(this.way,e)<.094){
      this.interval=.157;
      if(is.sight(e,p,e.r-.01))this.way=p;
      else{
        this.field.fill(this.field.chase,p.x,p.z);
        this.way=this.field.toward(this.field.chase,e,p,9,e.r-.01)
      }
    }
    const left=dist(e,this.way),speed=(e.fury?3.04:2.56)*g.support.speed(e);
    const angle=Math.atan2(this.way.z-e.z,this.way.x-e.x),step=Math.min(left,dt*speed);
    e.a+=turn(e.a,angle)*Math.min(1,dt*9);
    if(g.support.wall(e))return;
    is.move(e,Math.cos(angle)*step,Math.sin(angle)*step);
    e.v=speed;e.phase+=step*2.72
  }
  tick(dt){
    const e=this.e,g=this.g;
    if(!this.onStreet){
      if(!g.room&&dist(this.nest,g.p)<20){
        this.onStreet=true;g.signal('roar',{x:e.x,z:e.z});
        g.say('变异警察「沉锚」 · 闪光无效',2.32)
      }else return
    }
    e.age+=dt;e.hitFx=Math.max(0,e.hitFx-dt);e.left=Math.max(0,e.left-dt);
    if(e.act==='advance'){this.advance(dt);return}
    if(e.act==='cast'&&e.left>0){
      // Undertow pulls only inside the marked whirlpool. Running out remains faster.
      const w=e.warn;
      const pull=p=>{
        const d=dist(w,p);
        if(!onFoot(p)||d<.06||d>=w.r||roomAt(p)||!g.island.sight(p,w,p.r))return;
        const k=Math.min(.78*dt/d,1);
        g.island.move(p,(w.x-p.x)*k,(w.z-p.z)*k)
      };
      for(const op of g.squad)pull(op.p);
      if(g.witness)pull(g.cai)
    }
    if(e.act==='charge'){
      const w=e.warn;
      const step=Math.min(this.pending,dt*13.384*g.support.speed(e));
      const stopped=g.island.move(e,w.u*step,w.v*step);
      e.phase+=step*2.11;e.v=step/dt;this.pending-=step;
      if(g.support.wall(e)&&e.act==='vent')return;
      for(const op of g.squad){
        this.strike(op.p,w);
        if(e.act==='vent')return
      }
      if(g.witness)this.strike(g.cai,w);
      if(e.act==='vent')return;
      if(stopped||this.pending<.008)this.recoil(stopped||w.len<10.254?2.23:1.68,true);
      return
    }
    if(e.left>0)return;
    if(e.act==='rush'){
      this.pending=e.warn.len;this.enter('charge',e.warn.len/13.384)
    }else if(e.act==='cast'||e.act==='slam'||e.act==='surge')this.impact();
    else this.enter('advance',0)
  }
  // The companion can sidestep a visible warning, but never target
  // anything offscreen. This changes movement only, not firing permission.
  sidestep(op){
    const g=this.g,e=this.e,w=e.warn,p=op.p;
    // Sight for automatic gunfire is expressly disabled in solo play.
    // A rescued civilian can see an incoming wave for himself in either mode.
    const escort=p===g.cai;
    if(!w||roomAt(p)||e.left>e.span-(escort?.13:.17)&&e.act!=='charge'||anchorDistance(w,p)>w.r+(escort?.84:.33))return;
    if(escort?!g.island.sight(p,e):(!g.spotted(e)||dist(g.p,p)>6.4))return;
    if(escort&&anchorDistance(w,p)>w.r+.33&&anchorDistance(w,g.p)<w.r+.72)
      return {x:0,z:0,pursuit:0};
    const aim=w.len?Math.atan2(w.v,w.u)+Math.PI*.5:Math.atan2(p.z-w.z,p.x-w.x);
    let best=-Infinity,choice;
    for(const off of [0,Math.PI,.42,-.42,.89,-.89,1.58,-1.58]){
      const x=Math.cos(aim+off),z=Math.sin(aim+off),q={x:p.x+x*1.756,z:p.z+z*1.756};
      if(!g.island.easy(q.x,q.z,p.r)||!g.island.sight(p,q,p.r))continue;
      const value=anchorDistance(w,q)-.106*dist(q,g.p)-(escort?Math.max(0,2-dist(q,e))*.37:0);
      if(value>best){best=value;choice={x,z,pursuit:4.87}}
    }
    return choice
  }
}

// The photographer is a civilian with no seat, weapons or damage source.
// id 2 is only a contact identifier. Operator seats remain 0 and 1.
const FLASH_RECOVERY=60, FLASH_RADIUS=5.85, FLASH_BLIND=2.55;
class Witness {
  constructor(memo){
    Object.assign(this,CELL,{id:2,hp:100,max:100,r:.338,a:Math.PI/2,
      v:0,phase:0,vx:0,vz:0,free:false,immune:0,hit:0,flash:0,flashCD:0,
      pathClock:0,fireClock:0,blocked:0,turn:0,nearby:false});
    if(memo)Object.assign(this,memo,{free:true,immune:2.03})
  }
  unlock(g){
    if(this.free)return;
    this.free=true;this.immune=2.4;
    g.island.cellOpen=true;g.island.unlock(g.stage);
    g.fieldClock=0;g.stats.hostages++;
    g.signal('freed',{...CELL});
    g.say('菜菜获救 · 自动闪光每分钟一次',2.95)
  }
  // No damage, no shots and no free reveal of enemies through architecture.
  // A boss alone can never spend the one-minute charge.
  defend(g){
    if(this.flashCD>0||this.immune>.95)return;
    let trigger=null,nearest=Infinity;
    for(const e of g.enemies){
      if(e.hp<=0||e.k===ANCHOR||e.sleep||e.stun>0||!e.awake)continue;
      const r=e.charge>0?3.39:e.windup>0||e.prep>0?2.53:1.91;
      if(Math.abs(e.x-this.x)>r||Math.abs(e.z-this.z)>r)continue;
      const d=dist(e,this);
      if(d<r&&d<nearest&&g.island.sight(this,e,.05)){nearest=d;trigger=e}
    }
    if(!trigger)return;
    this.a=Math.atan2(trigger.z-this.z,trigger.x-this.x);
    this.flash=.47;this.flashCD=FLASH_RECOVERY;g.stats.flashes++;
    for(const e of g.enemies){
      if(e.k===ANCHOR||e.sleep||e.hp<=0||dist(this,e)>FLASH_RADIUS||!g.island.sight(this,e,.05))continue;
      e.charge=e.prep=e.windup=e.v=0;e.locked=undefined;
      e.blind=e.stun=Math.max(e.stun,FLASH_BLIND);e.cd=Math.max(e.cd,.43);
      if(e.k===3)e.still=0;
      g.stats.blinded++
    }
    g.signal('flash',{x:this.x,z:this.z,a:this.a})
  }
  wound(g,e,amount){
    if(!this.free||this.hp<=0||g.status!=='play'||this.immune>0)return;
    this.hp=Math.max(0,this.hp-amount);this.immune=1.22;this.hit=.4;
    g.stats.witnessHits++;
    g.signal('witnessHit',{x:this.x,z:this.z,amount});
    if(this.hp<=0){g.lose('witness');return}
    if(this.hp<=36)g.say('菜菜受伤严重 · 避开尸群',1.86)
  }
  // When the lamp is recharging, move to the safer side of the operator.
  // Only consider reachable ground in this room, never peek through a wall.
  // Choosing a short step ten times a second also bounds work in a horde.
  safeSide(g,d,board,dt){
    this.dodgeClock=(this.dodgeClock||0)-dt;
    if(this.flashCD===0||d>3.3||this.flash>.18||roomAt(this)!==g.room){
      this.cover=null;return
    }
    if(this.dodgeClock>0)return this.cover;
    this.dodgeClock=.102;this.cover=null;
    const map=g.island,p=g.p,near=[];
    for(const e of g.enemies){
      if(e.hp<=0||e.sleep||!e.awake||e.k===ANCHOR||e.stun>.25||e.lured)continue;
      if(Math.abs(e.x-this.x)>4||Math.abs(e.z-this.z)>4)continue;
      const left=dist(this,e);
      if(left>4||!map.sight(this,e))continue;
      near.push({e,left})
    }
    if(!near.some(q=>q.left<2.56||q.e.windup>0&&q.e.locked===2))return;
    near.sort((a,b)=>a.left-b.left);
    if(near.length>7)near.length=7;
    const w=g.boss?.warn;
    const score=q=>{
      const apart=dist(p,q);
      let value=-.92*Math.abs(apart-1.421);
      if(g.boss)value-=1.75*Math.max(0,2.77-dist(q,g.boss));
      for(const {e} of near){
        const r=dist(q,e);
        value-=Math.max(0,3.05-r)*.53+Math.max(0,2.16-r)*(e.windup>0||e.charge>0?3.1:1.44)
      }
      return value
    };
    let best=score(this)+.147;
    const back=Math.atan2(this.z-near[0].e.z,this.x-near[0].e.x);
    for(let j=0;j<12;j++){
      const a=back+j*TAU/12,q={x:this.x+1.334*Math.cos(a),z:this.z+1.334*Math.sin(a)};
      if(dist(q,p)>2.939||roomAt(q)!==g.room||board&&dist(q,g.goal)>g.goal.r-.44||
         w&&anchorDistance(w,q)<w.r+.48||!map.sight(this,q,this.r+.055)||!map.easy(q.x,q.z,this.r+.037))continue;
      const value=score(q);
      if(value>best){best=value;this.cover=q}
    }
    return this.cover
  }
  tick(g,dt){
    if(!this.free||this.hp<=0)return;
    this.immune=Math.max(0,this.immune-dt);this.hit=Math.max(0,this.hit-dt);
    this.flash=Math.max(0,this.flash-dt);this.flashCD=Math.max(0,this.flashCD-dt);
    if(this.flashCD<1e-7)this.flashCD=0;
    this.pathClock-=dt;this.fireClock-=dt;
    if(this.fireClock<=0&&this.flashCD===0){this.defend(g);this.fireClock=.065}
    // Preserve clearance around corners. Follow the same walkable grid as
    // the squad, and step off a warning without drifting away from the party.
    const is=g.island,p=g.p,d=dist(this,p),dodge=g.boss&&g.anchor.sidestep({p:this});
    const board=g.goal.finish&&g.stage===2&&dist(p,g.goal)<g.goal.r+.3;
    const cover=!dodge&&this.safeSide(g,d,board,dt);
    let x=0,z=0;
    if(dodge){
      x=dodge.x*4.88;z=dodge.z*4.88;this.pathClock=0
    }else if(cover){
      const s=Math.min(4.326/Math.max(.001,dist(this,cover)),7.94);
      x=(cover.x-this.x)*s;z=(cover.z-this.z)*s;this.pathClock=0
    }else{
      const target=board&&dist(this,g.goal)>g.goal.r-.55?g.goal:p;
      if(this.pathClock<=0||!this.way||dist(this.way,this)<.14||this.owner!==p){
        this.owner=p;this.pathClock=.11;
        this.direct=is.sight(this,target,this.r+.037);
        this.way=this.direct?target:is.toward(is.chase,this,p,8,this.r+.02)
      }
      const left=dist(this,this.way),stop=this.direct&&this.way===p?(board?.94:1.54):.014;
      const speed=Math.min(this.direct?(d>5?6.94:5.61):6.19,Math.max(0,left-stop)*6.32);
      if(left>.012){x=(this.way.x-this.x)*speed/left;z=(this.way.z-this.z)*speed/left}
      // Leave enough space to see his camera when the group halts.
      if(d<3.3){
        for(const op of g.squad){
          const q=op.p,t=dist(q,this);
          if(t>1.17||t<.007||!is.sight(q,this))continue;
          const k=5.24*(1.17-t)/t;
          x+=k*(this.x-q.x);z+=k*(this.z-q.z)
        }
      }
    }
    const ox=this.x,oz=this.z;
    is.move(this,x*dt,z*dt);
    const moved=hyp(this.x-ox,this.z-oz);
    this.v=lerp(this.v,moved/Math.max(dt,1e-6),Math.min(1,15*dt));
    this.phase+=moved*3.09;
    if(moved>dt*.147&&this.flash<.109)this.a+=turn(this.a,Math.atan2(this.z-oz,this.x-ox))*Math.min(1,dt*14);
    this.vx=x;this.vz=z;
    this.blocked=d>3.1&&moved<dt*.43?this.blocked+dt:0;
    if(this.blocked>.28){
      // Re-centre on a neighbouring walkable cell before taking another
      // corner. This is a movement step; there is never a warp to the player.
      const cell=is.cell(this.x,this.z),x0=cell%W+.5-this.x,z0=Math.floor(cell/W)+.5-this.z;
      is.move(this,x0*Math.min(1,dt*14),z0*Math.min(1,dt*14));this.pathClock=0
    }
  }
}

;
// All four actives are resolved by seat in the simulation. UI input is just
// a world-space request. Ownership survives a swap, interruption or revive.
class Teamwork{
  constructor(game){
    this.g=game;
    this.roy=game.squad.find(op=>op.hero===0);
    this.liu=game.squad.find(op=>op.hero===1);
    this.jiu=game.squad.find(op=>op.hero===2);
    this.yun=game.squad.find(op=>op.hero===3);
    this.web=null;this.dog=null;this.risk=null;this.lookAt=null;
    if(this.roy){
      const p=this.roy.p;
      this.dog={id:-1,x:p.x,z:p.z,r:.24,a:p.a,phase:0,v:0,mode:'heel',bark:0,anim:0};
      Object.assign(this.dog,this.heel());
      this.field=new Uint16Array(W*D)
    }
  }
  forget(){
    for(const e of this.g.enemies)e.seen=0;
    const op=this.g.mate;if(op){op.lock=null;op.reaction=0;op.think=0}
    this.lastFrame=null
  }
  inView(e){
    const g=this.g;
    if(g.solo||e.hp<=0||e.sleep||e.lured||!g.revealed(e)||!g.revealed(g.mate.p)||dist(g.p,e)>7.5)return false;
    if(this.lookAt&&!this.lookAt(e))return false;
    return g.island.sight(g.p,e)
  }
  // Rendered games count only elapsed time between visible frames.
  // Headless simulations use a conservative leader-centred sight radius.
  observe(){
    if(this.g.solo)return;
    const g=this.g,dt=Math.min(.1,g.time-(this.lastFrame??g.time));
    this.lastFrame=g.time;
    for(const e of g.enemies){
      e.seen=this.inView(e)?Math.min(.5,(e.seen||0)+dt):0
    }
  }
  target(op,request){
    const p=op.p,h=op.hero;
    const aim=request&&Number.isFinite(request.x)&&Number.isFinite(request.z);
    const angle=aim?Math.atan2(request.z-p.z,request.x-p.x):p.a;
    const dx=Math.cos(angle),dz=Math.sin(angle),max=[10,4.6,1.2,8][h];
    const desired=aim&&h!==1&&h!==2?clamp(dist(p,request),.8,max):[7.2,4.6,1.2,4.6][h];
    const radius=h===1?p.r-.001:.255;
    let d=Math.min(desired,Math.max(0,this.g.island.ray(p.x,p.z,dx,dz,desired+.05,radius)-.04));
    // Nothing can be deployed under a closed roof from the street.
    while(d>.1&&roomAt({x:p.x+dx*d,z:p.z+dz*d})!==roomAt(p)&&h!==1)d-=.15;
    d=Math.max(0,d);
    return {x:p.x+d*dx,z:p.z+d*dz,a:angle,d,ok:h===2||d>=(h===1?.66:h===3?.42:1.15)}
  }
  activate(seat,request){
    const g=this.g,op=g.squad[seat];
    if(!op||g.status!=='play'||!onFoot(op.p)||op.p.cd>0||op.toss||op.guard||op.dash)return false;
    const p=op.p,to=this.target(op,request),h=op.hero;
    if(!to.ok){op.say('前方被挡住了，拖动技能换个方向',1.14);return false}
    if(h===0&&(!this.dog||this.dog.mode!=='heel'&&dist(p,this.dog)>3.2)){
      op.say('肉小圆正在赶来',.8);return false
    }
    if(op.searching)g.cancelSearch();
    if(h!==0){op.swing=0;op.impact=false;op.p.a=to.a}
    if(h===0){
      const d=this.dog;
      Object.assign(d,{mode:'run',to,wait:3.6,bark:0,anim:0,next:0,v:0});
      this.risk=null;this.route(d,to);
      op.signal('dispatch',{...to})
    }else if(h===1){
      op.dash={a:to.a,remain:to.d,hit:new Set()};
      op.aiming=op.trigger=false;op.burst=0;
      op.signal('dash',{x:p.x,z:p.z,...{a:to.a,d:to.d}})
    }else if(h===2){
      op.guard={a:to.a,...SHIELD,hit:0};
      op.trigger=op.aiming=false;op.reloading=op.burst=0;
      op.signal('shield',{x:p.x,z:p.z})
    }else{
      this.web={x:to.x,z:to.z,a:to.a,fromX:p.x,fromZ:p.z,flight:to.d/13+.12,age:0,time:8,r:3.8,slowed:new Set()};
      op.signal('spider',{...to})
    }
    p.cd=op.meta.cd;op.skillFX=.42;g.stats.pulses++;g.stats.active[seat]++;
    return true
  }
  advanceDash(op,dt){
    const q=op.dash,p=op.p,g=this.g,is=g.island,u=Math.cos(q.a),v=Math.sin(q.a);
    let step=Math.min(dt*14.2,q.remain);
    for(const e of g.enemies){
      if(e.hp<=0||q.hit.has(e.uid))continue;
      const x=e.x-p.x,z=e.z-p.z,f=x*u+z*v,s=z*u-x*v;
      if(f<-.32||f>1.05+step||Math.abs(s)>.695+e.r||!is.sight(p,e))continue;
      if(e.k===2||e.k===ANCHOR){
        step=Math.min(step,Math.max(0,f-1.06));q.remain=0;break
      }
      if(e.sleep)g.encounters.provoke(e,op.id);
      const kick=s<0?-15.4:15.4;
      e.kx=4.5*u-kick*v;e.kz=4.5*v+kick*u;e.windup=0;e.stun=1.32;e.awake=true;
      q.hit.add(e.uid);g.stats.shoved++
    }
    p.a=p.heading=q.a;p.v=step/dt;
    p.pose+=stepClock(Math.min(step,7.48*dt),p.v,op.meta.height/CREW[0].height);
    if(op.controlled)g.stats.walk+=step;
    const blocked=is.move(p,step*u,step*v);
    q.remain-=step;
    if(blocked||q.remain<=.001){op.dash=null;p.v=Math.min(5,p.v)}
  }
  quickSearch(p){
    const u=this.yun?.p;
    return !!u?.hp&&dist(p,u)<=4&&roomAt(u)===roomAt(p)&&this.g.island.sight(p,u)
  }
  // A moving front plate, not global invulnerability. A hit arriving from
  // the flank or originating behind the plate is still dangerous.
  intercept(e,target,charge=false){
    const op=this.jiu,q=op?.guard;
    if(!q||!op.p.hp)return false;
    const p=op.p,u=Math.cos(q.a),v=Math.sin(q.a),x=e.x-p.x,z=e.z-p.z;
    const front=x*u+z*v,side=z*u-x*v;
    if(front<.17||front>2.36||Math.abs(side)>1.28+(e.r||.38))return false;
    const tx=target.x-p.x,tz=target.z-p.z,back=tx*u+tz*v;
    if(back>.62||back>front||Math.abs(tz*u-tx*v)>1.38||!this.g.island.sight(e,p))return false;
    this.block(e,charge);
    return true
  }
  block(e,charge){
    const g=this.g,op=this.jiu,q=op.guard;
    q.armor-=charge?2:1;q.hit=.22;g.stats.deflected++;
    if(e.k===ANCHOR)g.anchor.parried();
    else{
      e.kx=Math.cos(q.a)*(charge?11:6);e.kz=Math.sin(q.a)*(charge?11:6);
      e.charge=e.prep=e.windup=0;e.cd=1.02;e.stun=charge?.92:.38
    }
    g.signal('block',{actor:op.id,x:e.x,z:e.z});
    if(q.armor<=0){op.guard=null;g.say('重盾已破',1)}
    else if(e.k===ANCHOR)g.say('重盾截停沉锚 · 趁机集火',1.45)
    else if(e.k===3&&charge)g.say('重盾挡住了扑击',1.22)
  }
  wall(e){
    const op=this.jiu,q=op?.guard;
    if(!q||e.stun>0||!op.p.hp)return false;
    const p=op.p,dx=e.x-p.x,dz=e.z-p.z,u=Math.cos(q.a),v=Math.sin(q.a);
    const front=u*dx+v*dz,side=u*dz-v*dx,edge=.89+e.r;
    if(front<.03||front>edge||Math.abs(side)>1.18+e.r||!this.g.island.sight(p,e))return false;
    this.g.island.move(e,(edge-front+.004)*u,(edge-front+.004)*v);
    if(e.charge>0||e.cd<=0)this.block(e,e.charge>0);
    return true
  }
  speed(e){
    const w=this.web;
    if(!w||w.age<w.flight||dist(e,w)>w.r||!this.g.island.sight(w,e))return 1;
    if(!w.slowed.has(e.uid)){w.slowed.add(e.uid);this.g.stats.webbed++}
    return e.k===ANCHOR?.62:e.k===2?.78:.38
  }
  heel(){
    const g=this.g,p=this.roy.p,other=g.squad[1-this.roy.id]?.p;
    for(const t of [-2.575,2.575,-2.07,2.07,-1.264,1.264,2.97,0]){
      const a=p.heading+t,q={x:p.x+1.824*Math.cos(a),z:p.z+1.824*Math.sin(a)};
      if(roomAt(q)===roomAt(p)&&(!other||dist(other,q)>1.36)&&g.island.easy(q.x,q.z,.3)&&g.island.sight(p,q,.268))return q
    }
    return {x:p.x,z:p.z}
  }
  route(d,to){
    this.g.island.fill(this.field,to.x,to.z);d.pathTo={x:to.x,z:to.z};d.routeAfter=this.g.time+.22
  }
  sniff(){
    const g=this.g,p=this.roy.p,d=this.dog;
    let nearest=null,range=6.5;
    if(p.hp&&d.mode==='heel'&&dist(p,d)<3.3&&roomAt(p)===g.room&&roomAt(d)===g.room)
      for(const item of g.pickups){
        if(!item.risk||item.loose||!item.life||g.disturbed.has(item.key)||roomAt(item)!==g.room)continue;
        const r=dist(g.p,item);
        if(r>range||dist(item,d)>6.8||!g.island.sight(d,item))continue;
        nearest=item;range=r
      }
    this.risk=nearest
  }
  follow(dt){
    const g=this.g,is=g.island,d=this.dog,p=this.roy.p;
    d.anim=Math.max(0,d.anim-dt);
    if(d.mode==='bark'){
      d.bark-=dt;d.v=0;
      if(d.bark<=0||!p.hp){d.mode='return';d.bark=0}
      else{
        if(g.time>=d.next&&d.bark>=1.74){d.next=g.time+2.55;d.anim=1.74;g.signal('bark',{x:d.x,z:d.z})}
        return
      }
    }
    if(d.mode==='run'){
      d.wait-=dt;
      if(d.wait<=0||!p.hp||dist(p,d)>15){d.mode='return';if(p.hp)g.say('肉小圆撤回',1)}
      else if(dist(d,d.to)<.17){
        d.mode='bark';d.bark=5;d.v=0;this.route(d,d);d.next=g.time;
        this.follow(0);return
      }
    }
    if(d.mode==='return'&&dist(d,p)<2&&is.sight(d,p,d.r))d.mode='heel';
    const run=d.mode==='run',to=run?d.to:this.heel();
    let goal=to;
    if(!is.sight(d,to,d.r)){
      if(!d.pathTo||g.time>d.routeAfter&&dist(d.pathTo,to)>.435)this.route(d,to);
      goal=is.toward(this.field,d,to,8,d.r)
    }
    const r=dist(goal,d),x=d.x,z=d.z;
    if(r>(run?.04:.11)){
      const a=Math.atan2(goal.z-z,goal.x-x);
      const speed=run?9.7:clamp(3.74*r+p.v*.65,1.6,10.9);
      const step=Math.min(r,speed*dt);
      d.a+=turn(d.a,a)*Math.min(1,dt*18);
      is.move(d,Math.cos(a)*step,Math.sin(a)*step)
    }else{
      const a=this.risk?Math.atan2(this.risk.z-z,this.risk.x-x):p.a;
      d.a+=turn(d.a,a)*Math.min(1,dt*6)
    }
    const moved=hyp(d.x-x,d.z-z);
    d.v=lerp(d.v,moved/Math.max(.001,dt),Math.min(1,dt*16));d.phase+=moved*4.84
  }
  lure(e){
    const d=this.dog;
    if(e.k>=2||d?.mode!=='bark'||dist(e,d)>11||this.field[this.g.island.cell(e.x,e.z)]>14)return false;
    if(!e.lured){e.windup=0;e.locked=undefined;e.turnTime=0;e.awake=true;this.g.stats.lured++}
    return true
  }
  tick(dt){
    if(this.dog){this.follow(dt);if(this.g.time>=(this.nextSniff||0)){this.sniff();this.nextSniff=this.g.time+.12}}
    const shield=this.jiu?.guard;
    if(shield){
      shield.time-=dt;shield.hit=Math.max(0,shield.hit-dt);
      if(shield.time<=0)this.jiu.guard=null
    }
    if(this.web){
      this.web.age+=dt;
      if(this.web.age>=this.web.flight){this.web.time-=dt;if(this.web.time<=0)this.web=null}
    }
    if(!this.lookAt)this.observe()
  }
}

;
// Mesh toolkit. Merge static coloured parts into a single indexed mesh per prop.
// The same meshes are used in the equipment inspection view and in the world.
const T=THREE,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),YAX=V(0,1,0),PI=Math.PI;
const group=(parent,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);if(parent)parent.add(g);return g};
const PLAIN=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
const STEEL=new T.MeshStandardMaterial({vertexColors:true,roughness:.63,metalness:.17});
const SHINE=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
const palette=new Map(),forms=new Map();
function tint(c){
  if(c?.isColor)return c;
  if(!palette.has(c))palette.set(c,new T.Color(c));
  return palette.get(c)
}
function mix(c,d,t){return tint(c).clone().lerp(tint(d),t)}
function primitive(id,fn){
  if(!forms.has(id))forms.set(id,fn());
  return forms.get(id)
}
const boxForm=new T.BoxGeometry(1,1,1),U=V(1,1,1);
function angleQ(rot){
  if(!rot)return new T.Quaternion();
  if(rot.isQuaternion)return rot;
  return new T.Quaternion().setFromEuler(Array.isArray(rot)?new T.Euler(...rot):new T.Euler(0,rot,0))
}
class Body{
  constructor(){this.pos=[];this.col=[];this.norm=[];this.index=[]}
  mesh(geo,c,x,y,z,w=1,h=1,d=1,rot=null){
    const q=angleQ(rot),color=tint(c),ii=this.pos.length/3,{position:p,normal:n}=geo.attributes;
    const pt=V();
    for(let i=0;i<p.count;i++){
      pt.fromBufferAttribute(p,i);
      pt.set(pt.x*w,pt.y*h,pt.z*d).applyQuaternion(q);
      this.pos.push(pt.x+x,pt.y+y,pt.z+z);
      pt.fromBufferAttribute(n,i);
      pt.set(pt.x/w,pt.y/h,pt.z/d).normalize().applyQuaternion(q);
      this.norm.push(pt.x,pt.y,pt.z);
      this.col.push(color.r,color.g,color.b)
    }
    if(geo.index){const a=geo.index.array;for(let i=0;i<a.length;i++)this.index.push(ii+a[i])}
    else for(let i=0;i<p.count;i++)this.index.push(ii+i);
    return this
  }
  // Chamfered edges catch key light even on small silhouettes.
  box(x,y,z,w,h,d,c,rot=0,edge=0){
    if(!edge)return this.mesh(boxForm,c,x,y,z,w,h,d,rot);
    const r=Math.min(edge,Math.min(w,h,d)*.4);
    const geo=primitive(['b',w,h,d,r].join(),()=>{
      const g=new T.BoxGeometry(w,h,d,3,3,3),{position:p,normal:n}=g.attributes,t=V(),a=V();
      for(let i=0;i<p.count;i++){
        t.fromBufferAttribute(p,i);
        a.set(Math.sign(t.x)*(w/2-r),Math.sign(t.y)*(h/2-r),Math.sign(t.z)*(d/2-r));
        t.set(Math.abs(t.x)>w*.42?Math.sign(t.x):0,Math.abs(t.y)>h*.42?Math.sign(t.y):0,Math.abs(t.z)>d*.42?Math.sign(t.z):0).normalize();
        n.setXYZ(i,t.x,t.y,t.z);
        a.addScaledVector(t,r);p.setXYZ(i,a.x,a.y,a.z)
      }
      return g
    });
    return this.mesh(geo,c,x,y,z,1,1,1,rot)
  }
  ov(x,y,z,rx,ry,rz,c,rot=0,n=10){
    return this.mesh(primitive('s'+n,()=>new T.SphereGeometry(1,n,Math.max(5,n/2|0))),c,x,y,z,rx,ry,rz,rot)
  }
  rock(x,y,z,rx,ry,rz,c,rot=0,detail=0){
    return this.mesh(primitive('r'+detail,()=>new T.DodecahedronGeometry(1,detail)),c,x,y,z,rx,ry,rz,rot)
  }
  tube(x,y,z,r,h,c,n=10,rt=r,rot=0){
    const k=Math.round(rt/r*1000);
    return this.mesh(primitive('c'+n+'-'+k,()=>new T.CylinderGeometry(k/1000,1,1,n)),c,x,y,z,r,h,r,rot)
  }
  rod(a,b,r,c,rt=r,n=8){
    const dir=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]),len=dir.length();
    return this.tube((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,len,c,n,rt,new T.Quaternion().setFromUnitVectors(YAX,dir.normalize()))
  }
  torus(x,y,z,r,s,c,rot=0,n=16){
    return this.mesh(primitive('t'+[r,s,n],()=>new T.TorusGeometry(r,s,6,n)),c,x,y,z,1,1,1,rot)
  }
  tri(a,b,c,color){
    const p=V(...a),n=V(...b).sub(p).cross(V(...c).sub(p)).normalize(),k=this.pos.length/3,cl=tint(color);
    this.pos.push(...a,...b,...c);this.index.push(k,k+1,k+2);
    for(let i=0;i<3;i++){this.norm.push(n.x,n.y,n.z);this.col.push(cl.r,cl.g,cl.b)}
    return this
  }
  quad(a,b,c,d,color){return this.tri(a,b,c,color).tri(a,c,d,color)}
  profile(points,depth,c,z=0,bevel=.006){
    const path=new T.Shape(points.map(v=>new T.Vector2(...v)));
    const geo=new T.ExtrudeGeometry(path,{depth,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1});
    this.mesh(geo,c,0,0,z-depth/2);geo.dispose();
    return this
  }
  geo(){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(this.pos,3));
    g.setAttribute('color',new T.Float32BufferAttribute(this.col,3));
    g.setAttribute('normal',new T.Float32BufferAttribute(this.norm,3));
    g.setIndex(this.index);g.computeBoundingSphere();return g
  }
  done(parent,mat=PLAIN,shadow=true){
    const m=new T.Mesh(this.geo(),mat);m.castShadow=shadow;m.receiveShadow=shadow;
    if(parent)parent.add(m);return m
  }
}
function texture(w,h,draw){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const ctx=c.getContext('2d');draw(ctx,w,h);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
}
function meshAt(parent,geo,mat,x=0,y=0,z=0,rot=0){
  const m=new T.Mesh(geo,mat);m.position.set(x,y,z);if(rot)m.quaternion.copy(angleQ(rot));parent.add(m);return m
}
const unitPlane=new T.PlaneGeometry(1,1);
function floorPatch(parent,x,z,w,d,y,mat){
  const p=meshAt(parent,unitPlane,mat,x,y,z,[-PI/2,0,0]);p.scale.set(w,d,1);return p
}
function lights(scene,shadows=false){
  const sky=new T.HemisphereLight(0xfff8ee,0x94a1b7,1.87),sun=new T.DirectionalLight(0xffe4bc,2.16);
  const fill=new T.DirectionalLight(0xb9f0ff,.65);fill.position.set(5,4,2);
  scene.add(sky,sun,fill,sun.target);
  sun.position.set(-12,18,-9);
  if(shadows){
    sun.castShadow=true;
    Object.assign(sun.shadow.camera,{left:-26,right:26,top:22,bottom:-22,near:.2,far:63});
    sun.shadow.mapSize.set(1536,1536);sun.shadow.bias=-.00028;sun.shadow.normalBias=.024;
    sun.shadow.camera.updateProjectionMatrix()
  }
  return sun
}
const softMat=(rgb,alpha,add=false)=>new T.MeshBasicMaterial({map:softTexture,color:rgb,transparent:true,opacity:alpha,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending});
const softTexture=texture(96,96,(c,w,h)=>{const g=c.createRadialGradient(48,48,4,48,48,48);g.addColorStop(0,'white');g.addColorStop(.38,'#ffffffb0');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,96,96)});
const shadeMat=softMat(0x201b33,.62);
function blob(parent,x,z,w,d){return floorPatch(parent,x,z,w,d,.024,shadeMat)}


;
// Short ramps, tinted penumbra, narrow sun rim, then depth-aware ink outlines.
function cel(m){
  m.onBeforeCompile=(shader)=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <lights_lambert_pars_fragment>',T.ShaderChunk.lights_lambert_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;',[
      'float band = .24*smoothstep(.02,.085,dotNL) + .43*smoothstep(.26,.34,dotNL) + .29*smoothstep(.67,.74,dotNL);',
      'vec3 irradiance = mix(dotNL,band,.74)*directLight.color;'
    ].join('\n'))).replace('#include <opaque_fragment>',[
      'float nv=max(0.,dot(normal,normalize(vViewPosition)));',
      'float rim=smoothstep(.64,.98,1.-nv)*smoothstep(.0,.84,normal.y-.47*normal.x);',
      'outgoingLight += vec3(.23,.13,.053)*rim;',
      '#include <opaque_fragment>'
    ].join('\n'))
  };
  m.customProgramCacheKey=()=> 'ink-v1';m.needsUpdate=true;return m
}
cel(PLAIN);
class InkPass{
  constructor(renderer,night=null){
    this.r=renderer;this.scene=new T.Scene();this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);
    this.depthAware=renderer.capabilities.isWebGL2||renderer.extensions.has('WEBGL_depth_texture');
    this.available=this.depthAware||!!night;
    if(!this.available)return;
    const t=this.target=new T.WebGLRenderTarget(8,8,{generateMipmaps:false,depthBuffer:true,stencilBuffer:false});
    t.samples=renderer.capabilities.isWebGL2?2:0;
    if(this.depthAware)t.depthTexture=new T.DepthTexture(8,8,T.UnsignedIntType);
    this.uniforms={frame:{value:t.texture},dep:{value:t.depthTexture},texel:{value:new T.Vector2(.001,.001)},span:{value:80},weight:{value:.7}};
    if(night)Object.assign(this.uniforms,night.uniforms);
    this.mat=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:this.uniforms,
      vertexShader:'varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:[
       'uniform sampler2D frame,dep; uniform vec2 texel; uniform float span,weight; varying vec2 st;',
       night?nightFragment:'',
       'void main(){',
       'vec2 X=vec2(texel.x,0.),Y=vec2(0.,texel.y);',
       'vec3 c=texture2D(frame,st).rgb;',
       'float d=texture2D(dep,st).x;',
       'vec4 Z=vec4(texture2D(dep,st+X).x,texture2D(dep,st-X).x,texture2D(dep,st+Y).x,texture2D(dep,st-Y).x);',
       'vec4 gradient=(Z-vec4(d))*span;',
       'float fold=max(abs(gradient.x+gradient.y),abs(gradient.z+gradient.w));',
       'float nl=max(max(gradient.x,gradient.y),max(gradient.z,gradient.w));',
       'float rim=smoothstep(.055,.24,fold)*(.51+.49*smoothstep(.07,.38,nl));',
       'float Yc=dot(c,vec3(.25,.62,.13));',
       'vec3 avg=(texture2D(frame,st+X).rgb+texture2D(frame,st-X).rgb+texture2D(frame,st+Y).rgb+texture2D(frame,st-Y).rgb)*.25;',
       'float tone=length(c-avg);',
       'float line=weight*max(rim,.36*smoothstep(.11,.56,tone));',
       'c=mix(vec3(Yc),c,1.12);',
       'c=max(vec3(.005),c)*vec3(1.03,1.016,1.0)+vec3(.001,.004,.009);',
       'c=mix(c,vec3(.006,.013,.026),line);',
       'vec2 uv=st*2.-1.;c*=1.-.089*pow(dot(uv,uv)*.55,1.7);',
       night?'c=nightColor(c,st,d,line);':'',
       'gl_FragColor=vec4(c,1.);',
       '#include <colorspace_fragment>',
       '}'
      ].join('\n')});
    if(!this.depthAware){
      // On older WebGL contexts intersect the view ray with a plane just
      // above the road. Keep both flashlights and local lights. Omit edge
      // detection and depth-tested lamp sprites when depth cannot be read.
      this.mat.fragmentShader=[
        '#define STREET_PLANE 1','uniform sampler2D frame;varying vec2 st;',nightFragment,
        'void main(){',
        ' vec3 raw=texture2D(frame,st).rgb;',
        ' float nearY=(islandFromScreen*vec4(st*2.-1.,-1.,1.)).y;',
        ' float d=(.49-nearY)/(2.*islandFromScreen[2].y);',
        ' gl_FragColor=vec4(nightColor(raw,st,d,0.),1.);',
        ' #include <colorspace_fragment>',
        '}'
      ].join('\n')
    }
    this.scene.add(new T.Mesh(new T.PlaneGeometry(2,2),this.mat))
  }
  quality(low){
    if(!this.target||!this.r.capabilities.isWebGL2)return;
    const samples=low?0:2;
    if(this.target.samples!==samples){
      this.target.dispose();this.target.samples=samples
    }
  }
  run(scene,camera,strength=.71){
    if(!this.available||!strength){this.r.render(scene,camera);return}
    const canvas=this.r.domElement,w=canvas.width,h=canvas.height;
    if(w!==this.target.width||h!==this.target.height)this.target.setSize(w,h);
    const px=clamp(h/790,.86,1.66);
    this.uniforms.texel.value.set(px/w,px/h);this.uniforms.span.value=camera.far-camera.near;this.uniforms.weight.value=strength;
    this.r.setRenderTarget(this.target);this.r.render(scene,camera);
    this.r.setRenderTarget(null);this.r.render(this.scene,this.cam)
  }
}
function skinnedRings(rows,segments=44){
  // each ring describes height, fore/aft radius, width, forward offset
  const p=[],uv=[],idx=[];
  for(let j=0;j<rows.length;j++){
    const [y,rx,rz,off]=rows[j];
    for(let i=0;i<=segments;i++){
      const a=(i/segments-.5)*TAU;
      p.push(off+Math.cos(a)*rx,y,Math.sin(a)*rz);
      uv.push(i/segments,(y-rows[0][0])/(rows.at(-1)[0]-rows[0][0]));
      if(j&&i){const a=j*(segments+1)+i,b=a-segments-1;idx.push(b-1,a-1,a,b-1,a,b)}
    }
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();return geo
}
function paintCurve(c,style,width,pts,fill=false){
  c.beginPath();c.moveTo(pts[0][0],pts[0][1]);
  for(let j=1;j<pts.length;j++)if(pts[j].length===4)c.quadraticCurveTo(...pts[j]);else if(pts[j].length===6)c.bezierCurveTo(...pts[j]);else c.lineTo(...pts[j]);
  c.strokeStyle=c.fillStyle=style;c.lineWidth=width;c.lineJoin='round';c.lineCap='round';if(fill)c.fill();else c.stroke()
}
function ellipse(c,x,y,rx,ry,color,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,TAU);c.fillStyle=color;c.fill()}

;
// Stylized exterior silhouettes built for this game. No imported weapon models.
// +X is the bore axis, origin at ROY's right palm. Moving pieces have own pivots.
const GUN_CACHE=new Map();
const RIDGE=0x222a32,BLACK=0x10171d,DARK=0x303a45,GREY=0x475661,LIGHT=0x687888;
const GUNMETA=[
 ['Colt','M4A1','5.56 × 45 mm'],['IMI','UZI','9 × 19 mm'],['Heckler & Koch','HK437  /  K437','.300 BLK'],
 ['GLOCK','GLOCK 17','9 × 19 mm'],['Accuracy International','AWM','.338 Lapua Magnum'],
 ['Remington','M870','12 GA'],['FN','M249 SAW','5.56 × 45 mm'],['Dragunov','SVD','7.62 × 54R'],
 ['Kalashnikov','AKM','7.62 × 39 mm'],['Magnum Research','Desert Eagle Mark XIX','.50 AE']
];
function weaponShape(i,m,detail=true){
  const key=[i,...m,+detail].join('/');
  if(GUN_CACHE.has(key))return GUN_CACHE.get(key);
  const b=new Body(),clip=new Body(),slide=new Body();
  const w=spec(i,m),pistol=w.pistol,ak=i===8,sv=i===7,bolt=i===4,uzi=i===1,pump=i===5,hk=i===2,saw=i===6;
  const ol=0x586143,wood=0x91502c,grip=0x20262b,steel=0x3b4550,al=0xabb6c2;
  let end=[1.04,.64,.83,.36,1.56,1.27,1.22,1.49,1.02,.51][i],front=[.56,.285,.46,.048,.59,.65,.49,.58,.48,.055][i];
  let seat=pistol||uzi?.005:pump?.66:bolt?.265:saw?.245:.236;
  const line=(x1,x2,y,r,c,z=0,n=12)=>b.rod([x1,y,z],[x2,y,z],r,c,r,n);
  const rib=(start,count,gap,y,wid,height,depth,c=BLACK,o=b)=>{
    for(let j=0;j<count;j++)o.box(start+j*gap,y,0,wid,height,depth,c)
  };
  function optic(x,y,zoom=false){
    b.box(x,y+.014,0,zoom?.27:.13,.035,.087,BLACK,0,.006);
    if(zoom){
      for(const k of [-1,1]){
        b.box(x+k*.09,y+.068,0,.036,.097,.054,GREY);
        b.torus(x+k*.09,y+.12,0,.052,.012,RIDGE,[0,PI/2,0],12)
      }
      line(x-.22,x+.23,y+.122,.046,DARK);
      line(x-.257,x-.135,y+.122,.063,RIDGE);
      b.rod([x+.13,y+.122,0],[x+.23,y+.122,0],.047,steel,.083,14);
      line(x+.226,x+.314,y+.122,.083,RIDGE);
      line(x+.314,x+.316,y+.122,.067,0x13898b);
      line(x-.259,x-.257,y+.122,.051,0x517b82);
      line(x+.27,x+.28,y+.122,.084,0xbe9353);
      b.tube(x,y+.178,0,.047,.079,GREY,12);
      b.tube(x,y+.219,0,.048,.012,RIDGE,12);
      b.tube(x,y+.12,.049,.04,.065,GREY,10,.04,[PI/2,0,0]);
    }else{
      b.box(x-.033,y+.05,0,.074,.07,.083,DARK,0,.009);
      b.box(x+.023,y+.079,0,.04,.102,.112,RIDGE,0,.012);
      b.box(x+.024,y+.087,0,.043,.066,.079,0x219fa0);
      b.box(x-.001,y+.088,0,.004,.015,.015,0xf65e38);
    }
  }
  function trigger(x=0,y=-.09){
    b.profile([[x-.052,y+.028],[x+.049,y+.018],[x-.005,y-.183],[x-.111,y-.168]],.083,grip,0,.01);
    b.box(x+.093,y-.089,0,.16,.017,.044,RIDGE,0,.006);
    b.box(x+.164,y-.042,0,.017,.09,.044,RIDGE,0,.005);
    b.rod([x+.068,y,0],[x+.085,y-.062,0],.01,GREY);
    if(detail)for(let j=0;j<5;j++)b.box(x-.023-j*.006,y-.05-j*.023,0,.084,.006,.086,0x485053,0)
  }
  function mag(type='curve',color=steel){
    const add=m[2]===2?(type==='pistol'?.113:.092):0;
    if(type==='pistol'){
      const bottom=-(pistol?.285: .39)-add;
      clip.profile([[-.04,-.058],[.042,-.058],[pistol?-.039:.042,bottom],[pistol?-.126:-.04,bottom]],.063,color);
      clip.box(pistol?-.082:0,bottom-.005,0,.117,.026,.093,m[2]===1?0xc99b43:BLACK,0,.005);
      if(m[2]===1)clip.torus(pistol?-.082:0,bottom-.034,0,.035,.009,0xcfaa5a);
      return
    }
    const sh=type==='short',arc=type==='ak'?.118:sh?.009:.043,h=-(sh?.255:type==='ak'?.401:.375)-add;
    const sides=[[],[]];
    for(let j=0;j<=7;j++){
      const k=j/7,x=arc*k*k,dy=arc*k*.24;
      sides[0].push([x-.065,lerp(-.084,h,k)-dy]);sides[1].push([x+.065,lerp(-.084,h,k)+dy])
    }
    clip.profile([...sides[0],...sides[1].reverse()],.08,color,0,.005);
    clip.box(arc+.009,h,0,.153,.027,.095,m[2]===1?0xb98238:RIDGE,[0,0,arc*3],.007);
    if(m[2]===1)clip.torus(arc+.014,h-.031,0,.036,.009,0xcfaa5a);
    for(const side of [-1,1]){
      for(let u=-1;u<=1;u++){
        const x=u*.032;
        for(let j=1;j<5;j++){
          const at=k=>[x+arc*k*k,lerp(-.084,h,k)+x*arc*3*k,side*.041];clip.rod(at(j/5),at((j+1)/5),.005,BLACK)
        }
      }
    }
  }
  if(pistol){
    const de=i===9,base=de?0x99a7b3:steel;
    b.profile([[-.107,-.038],[end-.04,-.038],[end-.063,-.092],[.18,-.097],[.038,-.094],[-.026,-.289],[-.135,-.272],[-.072,-.082],[-.113,-.069]],.081,de?0x77858f:grip);
    b.profile([[-.07,-.085],[.027,-.087],[-.033,-.272],[-.123,-.259]],.091,RIDGE);
    b.rod([.008,-.177,0],[.158,-.169,0],.012,RIDGE);b.rod([.158,-.169,0],[.186,-.087,0],.013,RIDGE);
    if(detail)for(let j=0;j<6;j++)b.box(-.061-j*.005,-.169-j*.016,0,.07,.005,.095,0x41494e);
    b.box(.067,-.114,0,.013,.038,.094,LIGHT,[0,0,.27]);
    slide.box((end-.118)/2,.008,0,end+.095,de?.125:.107,de?.115:.098,base,0,.013);
    if(de){
      b.profile([[.146,.072],[.179,.092],[.48,.084],[.502,.028],[.46,-.05],[.19,-.032]],.119,al);
      rib(.217,5,.044,.089,.02,.009,.084,DARK)
    }
    rib(-.079,6,.019,.008,.007,.077,de?.119:.102,BLACK,slide);
    slide.box(.127,.021,0,.121,.042,de?.12:.101,0x252d36,0,.005);
    slide.box(-.064,.074,0,.035,.04,.082,BLACK);
    slide.box(end-.042,.074,0,.026,.033,.02,0xd9ad55);
    for(const s of [-1,1]){
      b.tube(-.055,-.17,.049*s,.021,.006,de?0xceb36f:GREY,10,.021,[PI/2,0,0]);
      b.box(-.009,-.04,.055*s,.055,.017,.01,DARK);
    }
    line(end-.02,end+.006,0,.034,BLACK);mag('pistol');if(m[1])optic(.035,.07,false)
  }else if(uzi){
    b.box(.115,0,0,.738,.163,.141,DARK,0,.016);
    b.box(.113,.082,0,.704,.036,.15,steel,0,.009);
    b.box(-.012,-.157,0,.133,.227,.119,grip,0,.018);
    b.box(.283,-.073,0,.272,.125,.166,BLACK,0,.014);
    rib(.179,7,.034,-.076,.016,.121,.17,GREY);
    b.box(.092,-.161,0,.116,.019,.041,DARK);
    b.box(.102,-.104,0,.017,.074,.041,GREY,[0,0,.35]);
    for(const x of [-.205,.437]){
      for(const s of [-1,1])b.box(x,.124,.047*s,.062,.086,.018,DARK,0,.007);
      b.box(x,.122,0,.02,.067,.019,BLACK)
    }
    for(const s of [-1,1]){
      b.box(.093,.036,.072*s,.33,.044,.013,GREY,0,.006);
      b.box(.08,.038,.082*s,.231,.017,.008,BLACK);
      b.rod([-.215,-.052,s*.068],[-.391,-.048,s*.052],.022,steel);
      b.rod([-.391,-.048,s*.052],[-.615,-.092,s*.055],.02,GREY);
      b.box(-.614,-.145,s*.05,.036,.161,.025,RIDGE);
      b.tube(-.376,-.047,.053*s,.031,.03,RIDGE,10,.031,[PI/2,0,0]);
    }
    b.box(-.622,-.147,0,.023,.166,.117,grip,0,.008);
    b.box(.023,.123,0,.091,.039,.08,BLACK,0,.01);
    line(.454,.528,0,.079,RIDGE);line(.514,end,0,.043,GREY);
    if(m[1])optic(.26,.102);
    mag('pistol')
  }else if(pump){
    b.profile([[-.61,.016],[-.21,.016],[-.06,.059],[.326,.059],[.345,-.082],[.056,-.105],[-.082,-.095],[-.146,-.149],[-.234,-.144],[-.61,-.228]],.122,wood,0,.01);
    b.box(-.626,-.104,0,.046,.264,.136,BLACK,[0,0,.037],.009);
    b.box(.164,.002,0,.42,.174,.14,DARK,0,.021);
    b.torus(.057,-.122,0,.068,.011,BLACK);
    b.box(.044,-.105,0,.015,.065,.029,RIDGE,[0,0,.39]);
    line(.302,end,.019,.043,steel);line(.34,m[2]===2?1.205:1,-.077,.042,RIDGE);
    b.box(.146,.006,.071,.207,.074,.013,BLACK,0,.004);
    slide.box(.192,.005,.08,.111,.057,.008,LIGHT);
    clip.box(0,-.066,0,.41,.135,.156,wood,0,.027);
    rib(-.157,12,.0285,-.071,.011,.12,.16,0x592d22,clip);
    b.box(end-.058,.079,0,.023,.04,.02,0xdb593c);
    b.box(.94,-.027,0,.042,.155,.066,BLACK);
    if(m[1])optic(.118,.085)
  }else{
    const stock=ak||sv?wood:bolt?ol:hk?0x72644c:grip;
    const receiver=bolt?0x545e4b:hk?0x817869:DARK;
    if(sv){
      for(const a of [[-.58,.006,-.064,-.019],[-.57,-.19,-.056,-.191],[-.546,-.014,-.553,-.187],[-.17,-.015,-.057,-.176]])b.rod([a[0],a[1],0],[a[2],a[3],0],.045,wood);
      b.box(-.585,-.091,0,.042,.276,.132,RIDGE,0,.01);
      b.box(-.423,.052,0,.195,.07,.144,grip,0,.016)
    }else if(ak){
      b.profile([[-.61,-.035],[-.26,-.028],[-.105,.039],[-.055,-.083],[-.6,-.237]],.105,wood,0,.012);
      b.box(-.61,-.137,0,.025,.233,.134,BLACK,[0,0,.063],.006)
    }else if(saw){
      b.profile([[-.635,.022],[-.126,.037],[-.057,-.097],[-.241,-.105],[-.621,-.224]],.127,RIDGE,0,.012);
      b.box(-.64,-.105,0,.04,.26,.143,BLACK,0,.007)
    }else{
      line(-.568,-.063,0,.052,GREY);
      b.profile([[-.578,.054],[-.243,.054],[-.224,-.031],[-.333,-.062],[-.37,-.104],[-.446,-.11],[-.55,-.207],[-.595,-.199]],.105,stock,0,.009);
      b.box(-.606,-.078,0,.042,.285,.131,grip,[0,0,-.06],.01);
      if(!bolt&&!hk)b.profile([[-.538,-.071],[-.46,-.071],[-.539,-.149]],.107,0x46535e);
      else{
        b.box(-.404,.073,0,.313,.049,.105,stock,0,.009);
        b.box(-.138,.001,0,.054,.152,.142,BLACK,0,.009)
      }
      if(bolt)b.profile([[-.545,-.16],[-.078,-.174],[.055,-.123],[.382,-.113],[.377,-.067],[-.003,-.067],[-.124,-.047],[-.19,-.145],[-.547,-.124]],.096,ol)
    }
    if(detail&&!sv&&!ak)for(let t=0;t<6;t++)b.box(-.624,.02-t*.036,0,.01,.009,.118,steel);
    trigger(.01,-.076);
    b.box(.138,-.002,0,.496,.141,.143,receiver,0,.016);
    b.box(.24,-.083,0,.166,.089,.134,receiver,[0,0,-.08],.008);
    b.box(.068,-.057,0,.213,.069,.125,DARK,0,.009);
    b.box(.12,.072,0,.431,.032,.124,RIDGE,0,.005);
    b.box(.185,.028,.073,.19,.052,.008,BLACK,0,.005);
    slide.box(.183,.033,.078,.142,.028,.008,LIGHT);
    slide.rod([.127,.039,.076],[.109,.017,.133],.014,BLACK);
    if(bolt){
      slide.rod([.07,.03,.067],[.061,-.052,.157],.016,RIDGE);
      slide.ov(.059,-.055,.159,.034,.033,.033,DARK)
    }
    if(detail)for(const s of [-1,1]){
      for(const [x,y] of [[-.047,-.017],[.032,-.036],[.193,-.055],[.342,.022]])b.tube(x,y,.075*s,.012,.01,LIGHT,8,.012,[PI/2,0,0]);
      b.box(.072,-.006,.079*s,.061,.015,.009,BLACK,[0,0,-.37]);
      b.box(.037,.007,.081*s,.008,.014,.008,0xee7340)
    }
    if(saw){
      b.box(.21,.1,0,.61,.086,.176,steel,0,.018);
      b.box(.287,.145,.122,.167,.028,.12,BLACK,0,.008);
      b.rod([.29,.126,-.076],[.484,.17,-.076],.017,DARK);
      b.box(.557,.178,-.076,.171,.042,.058,BLACK,0,.008);
      const ch=m[2]===2?.341:.245;
      clip.box(.023,-.127-ch*.5,0,.289,ch,.221,0x4e5844,0,.018);
      clip.box(.022,-.164,0,.305,.067,.239,m[2]===1?0x916749:0x323e36,0,.01);
      for(let j=0;j<6;j++){
        const z=.085+Math.sin(j*.52)*.077,y=.066-j*.045;
        clip.rod([-.066,y,z],[.134,y,z],.017,0xcb9853,.013);
        clip.rod([.134,y,z],[.165,y,z],.013,0xb36e3b,.002)
      }
    }else mag(ak?'ak':bolt||sv?'short':'curve',ak?RIDGE:hk?0x373534:GREY);
    const guard=bolt?.884:sv?.9:ak?.693:hk?.722:saw?.814:.75;
    const gc=hk?0x796c59:bolt?ol:ak||sv?wood:RIDGE;
    line(.29,end-.031,0,saw?.041:.034,GREY);
    b.box((.35+guard)/2,-.005,0,guard-.315,.159,.148,gc,0,.023);
    if(sv||ak){
      line(.363,guard+.14,.076,.029,steel);
      b.box(.512,.063,0,.305,.063,.135,wood,0,.02);
      for(let t=0;t<(sv?6:3);t++)b.box(.4+t*.073,.033,0,.047,.024,.15,BLACK,0,.007);
      b.box(.347,.032,0,.035,.167,.154,BLACK);
      b.box(guard-.018,.011,0,.035,.171,.153,DARK);
      line(.16,guard+.015,-.065,.027,BLACK);
    }else if(bolt){
      for(let t=0;t<7;t++)b.box(.404+t*.066,.019,0,.037,.025,.153,BLACK,0,.006);
      b.box(.501,-.077,0,.411,.032,.092,DARK)
    }else{
      const hg=guard-.316;
      rib(.37,Math.floor(hg/.039),.038,.086,.024,.029,.09,steel);
      for(let j=0;j<Math.floor(hg/.05);j++){
        b.box(.37+j*.047,.014,0,.031,.034,.151,BLACK,0,.004);
        b.box(.37+j*.047,-.046,0,.026,.018,.152,steel)
      }
      b.box((.365+guard)*.5,-.088,0,hg,.033,.096,DARK);
      if(!hk)b.box(.569,-.073,0,.085,.121,.079,BLACK,[0,0,-.27],.016)
    }
    if(saw||bolt||sv){
      for(const s of [-1,1]){
        b.rod([guard-.038,-.05,s*.06],[guard+.286,-.144,s*.119],.014,DARK);
        b.box(guard+.28,-.141,s*.117,.049,.04,.043,BLACK)
      }
    }
    if(!bolt&&!hk){
      const sx=ak||sv?end-.15:guard+.057;
      b.rod([sx-.075,0,0],[sx,.16,0],.017,BLACK);
      b.rod([sx+.016,0,0],[sx,.19,0],.016,RIDGE);
      b.box(sx,.128,0,.039,.021,.062,BLACK);
      if(ak||sv)b.rod([guard+.072,.078,0],[guard+.13,0,0],.028,GREY);
    }
    if(hk)b.box(guard-.034,.116,0,.035,.076,.04,BLACK);
    if(!sv&&!ak)rib(-.067,11,.039,.095,.025,.022,.107,GREY);
    if(bolt||sv||m[1])optic(.116,saw?.146:.101,bolt||sv||m[1]===2);
    else{
      b.box(-.027,.132,0,.079,.072,.098,BLACK,0,.012);
      b.box(-.024,.174,0,.043,.039,.057,steel)
    }
  }
  const y=pump?.019:0;
  if(m[0]===2){
    line(end-.015,end+.171,y,.041,steel);
    line(end+.121,end+.2,y,.055,RIDGE);
    end+=.2
  }else if(m[0]===1){
    line(end-.021,end+.094,y,.057,steel);
    for(let j=0;j<3;j++)b.box(end+.011+j*.027,y,0,.014,.049,.116,BLACK);
    end+=.094
  }else if(!pistol&&!uzi&&!pump){
    line(end-.1,end-.024,0,.047,BLACK);
    for(let j=0;j<3;j++)b.box(end-.079+j*.022,.001,0,.008,.045,.097,steel)
  }
  const rad=pistol?.033:pump?.041:.036;
  line(end-.014,end+.003,y,rad,DARK);line(end+.003,end+.005,y,rad*.72,0x090c11);
  const model={base:b.geo(),clip:clip.geo(),slide:slide.pos.length?slide.geo():null,seat,end,front};
  GUN_CACHE.set(key,model);
  if(GUN_CACHE.size>55){
    const k=GUN_CACHE.keys().next().value,old=GUN_CACHE.get(k);
    old.base.dispose();old.clip.dispose();old.slide?.dispose();GUN_CACHE.delete(k)
  }
  return model
}
function gunObject(i,mods,parent,detail=true){
  const g=group(parent),model=weaponShape(i,mods,detail);
  const base=meshAt(g,model.base,STEEL),mag=meshAt(g,model.clip,STEEL,model.seat),bolt=model.slide?meshAt(g,model.slide,STEEL):null;
  for(const m of g.children)m.castShadow=true;
  const tip=group(g,model.end);
  return {g,base,mag,bolt,tip,seat:model.seat,front:model.front,idx:i,key:[i,...mods].join('/')}
}

;
// Shared continuous surface and stylised lighting for both characters.
// The entire model, including the eyes and the hair, turns with its skeleton.
const FACE=0xffbb8c;
let bodyPaint;
function figurePaint(){
  if(bodyPaint)return bodyPaint;
  const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  m.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',[
      'vec3 vn=normalize(vViewPosition);',
      'vec3 charm=normalize(vec3(-.55,.84,.54));',
      'float light=dot(normal,charm);',
      'float t=smoothstep(-.1,.06,light);',
      'float s=smoothstep(-.8,.75,light);',
      'vec3 grad=mix(vec3(.56,.50,.57),vec3(1.,.98,.91),s*.67+t*.33);',
      'float side=pow(1.-max(.0,dot(vn,normal)),2.45);',
      'float sun=smoothstep(.06,.94,dot(normal,normalize(vec3(-.93,.84,-.31))));',
      'float blue=smoothstep(.0,1.,dot(normal,normalize(vec3(.91,.51,-.51))));',
      'outgoingLight=mix(outgoingLight,diffuseColor.rgb*grad,.73);',
      'outgoingLight+=side*(vec3(.56,.28,.115)*sun+vec3(.105,.285,.38)*blue);',
      '#include <opaque_fragment>'
    ].join('\n'))
  };
  m.customProgramCacheKey=()=> 'clothes-3';
  bodyPaint=m;return m
}
// Tapered parts carry vertex colour gradients across joints and into the collar.
function sculptPart(body,rows,n=24){
  const start=body.pos.length;
  body.mesh(skinnedRings(rows,n),0xffffff,0,0,0);
  for(let i=0;i<rows.length;i++){
    const c=tint(rows[i][4]);
    for(let j=0;j<=n;j++){
      const k=start+3*(i*(n+1)+j);
      body.col[k]=c.r;body.col[k+1]=c.g;body.col[k+2]=c.b
    }
  }
}
// Variable-width swept surface. Frame follows the centre line without roll.
function sweep(b,points,rad,c,opt={}){
  const curve=new T.CatmullRomCurve3(points.map(p=>V(...p)),!!opt.closed);
  const n=opt.n||16,rings=opt.rings||10;
  const axis=V(...(opt.axis||[0,1,0]));
  const base=b.pos.length/3,colors=tint(c),size=typeof rad==='function'?rad:()=>rad;
  for(let i=0;i<=n;i++){
    const f=i/n,p=curve.getPoint(f),t=curve.getTangent(f);
    let side=V().crossVectors(t,axis);
    if(side.lengthSq()<.0001)side.crossVectors(t,Math.abs(t.x)<.97?V(1,0,0):V(0,0,1));
    side.normalize();axis.crossVectors(side,t).normalize();
    const w=size(f),h=w*(opt.flat||1);
    for(let j=0;j<rings;j++){
      const a=TAU*j/rings,u=Math.cos(a),v=Math.sin(a);
      const pos=p.clone().addScaledVector(axis,h*u).addScaledVector(side,w*v);
      const normal=axis.clone().multiplyScalar(u*w).addScaledVector(side,v*h).normalize();
      const shade=opt.paint?opt.paint(f,u,v,j):colors;
      b.pos.push(pos.x,pos.y,pos.z);b.norm.push(normal.x,normal.y,normal.z);b.col.push(shade.r,shade.g,shade.b);
      if(i){
        const id=base+i*rings+j,next=id-j+(j+1)%rings;
        b.index.push(id-rings,next-rings,id,id,next-rings,next)
      }
    }
  }
  return b
}

;
// The Blender models share one opaque surface per head and one per outfit.
const smooth=(lo,hi,x)=>{let t=clamp((x-lo)/(hi-lo),0,1);return t*t*(3-2*t)};
const bump=(a,x,r)=>Math.exp(-(((a-x)/r)**2));
// The sculpted parts share one indexed draw. Each triangle addresses a
// fixed region on one of three maps. Nothing is selected by camera angle.
const sculptNames=['Roy','Liu','Jiu','Yun','Rouxiaoyuan','Caicai'];
function makeSolidHead(parent,hero){
  const maps=actors.heads[hero],name=sculptNames[hero],puppy=hero===4;
  if(!maps||!maps.face||!maps.cap||!maps.mesh)throw Error(name+' 缺少模型或贴图');
  const root=puppy?group(parent):group(parent,.013,1.89,0);
  const geometry=primitive('blender.'+name,()=>{
    const b=maps.mesh;
    const d=new DataView(b.buffer,b.byteOffset,b.byteLength),n=d.getUint32(0,true),length=d.getUint32(4,true);
    if(n===0||n>=65536||length%3||b.length!==8+14*n+length*2)throw Error(name+' 头部模型长度有误');
    const pos=new Float32Array(n*3),normal=new Int8Array(n*3),id=new Uint8Array(n),uv=new Uint16Array(n*2);
    let offset=8;
    for(let i=0;i<n;i++,offset+=14){
      for(let k=0;k<3;k++){
        pos[i*3+k]=d.getInt16(offset+2*k,true)/32500;
        normal[i*3+k]=d.getInt8(offset+10+k)
      }
      id[i]=b[offset+13];uv[i*2]=d.getUint16(offset+6,true);uv[i*2+1]=d.getUint16(offset+8,true)
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.BufferAttribute(pos,3));
    geo.setAttribute('normal',new T.BufferAttribute(normal,3,true));
    geo.setAttribute('sector',new T.BufferAttribute(id,1));
    geo.setAttribute('uv',new T.BufferAttribute(uv,2,true));
    geo.setAttribute('throat',new T.BufferAttribute(new Uint8Array(uv.buffer),4,true));
    geo.setIndex(new T.BufferAttribute(new Uint16Array(b.buffer,b.byteOffset+offset,length),1));geo.computeBoundingSphere();
    return geo
  });
  const mat=new T.ShaderMaterial({
    side:T.DoubleSide,uniforms:{collar:{value:new T.Matrix4()},faceMap:{value:maps.face},hairMap:{value:maps.cap},art:{value:maps.detail||maps.face}},
    vertexShader:`attribute float sector;
      attribute vec4 throat;
      uniform mat4 collar;
      varying vec3 actual;varying vec3 radial;varying vec2 coord;varying float part;
      varying vec3 tint;
      void main(){
        coord=uv;part=sector;tint=throat.rgb;
        vec3 pt=position,n=normal;
        if(sector>3.5&&sector<4.5){
          pt=mix((collar*vec4(position,1.)).xyz,position,throat.w);
          n=mix(mat3(collar)*normal,normal,throat.w);
        }
        actual=normalMatrix*n;
        radial=normalMatrix*(pt-vec3(.0,.054,.015));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
      }`,
    fragmentShader:`uniform sampler2D faceMap,hairMap,art;
      varying vec3 actual;varying vec3 radial;varying vec2 coord;varying float part;
      varying vec3 tint;
      // Shared soft portrait lighting. Coordinates in camera space. The head is
// a single opaque, UV-mapped form. Lighting changes, the drawing stays put.
vec3 softPortrait(vec3 col,vec3 worldN,vec3 roundN,float sector){
  vec3 n=normalize(worldN);
  if(n.z<0.)n=-n;
  vec3 q=normalize(roundN);
  float nearEdge=1.-smoothstep(.03,.532,abs(q.z));
  float sheen=1.-clamp(n.z,0.,1.);
  vec3 key=normalize(vec3(-.57,.78,.59));
  vec3 rim=normalize(vec3(-.56,.79,-.64));
  float side=dot(n,key);
  float high=smoothstep(-.06,.875,q.y-.121*q.x);
  vec3 C=col;
  if(sector>1.5&&sector<2.5){
    vec3 warm=vec3(1.,.43,.135);
    float edge=nearEdge*(.15+.85*high);
    float upward=clamp(-n.x*.47+n.y,0.,1.);
    float stroke=clamp(.16+col.g*7.2+col.r*1.3,0.,1.);
    float keyRim=pow(sheen,2.)*upward;
    C*=.82+.28*max(0.,side);
    float halo=nearEdge*nearEdge*high*smoothstep(.03,.831,upward);
    float glint=pow(max(dot(n,normalize(vec3(-.32,.51,.93))),0.),22.);
    C+=warm*(.302*edge*stroke*(.14+.86*upward)+.352*keyRim*high*nearEdge+.018*keyRim+.056*halo);
    C+=vec3(.025,.016,.013)*glint+vec3(.033,.047,.068)*keyRim*smoothstep(.1,.73,n.x);
  }else if(sector<1.5){
    float cheek=pow(sheen,3.56);
    float mask=smoothstep(.32,.79,col.r);
    float away=1.-smoothstep(-.77,.44,side);
    C*=1.-vec3(.054,.101,.12)*away;
    C+=vec3(.479,.422,.29)*cheek*mask*smoothstep(-.78,.03,n.y);
    C+=vec3(.043,.034,.025)*mask*max(0.,n.y);
  }else{
    C*=.96+.06*max(0.,side);
    C+=vec3(.096,.055,.026)*pow(sheen,3.3)*smoothstep(.25,.73,col.r);
  }
  return C;
}

      void main(){
        vec3 base;
        if(part<1.5)base=texture2D(faceMap,coord).rgb;
        else if(part<2.5)base=texture2D(hairMap,coord).rgb;
        else if(part<3.5)base=texture2D(art,coord).rgb;
        else base=tint;
        gl_FragColor=vec4(softPortrait(base,actual,radial,part>4.5?3.:part>3.5?1.:part),1.);
        #include <colorspace_fragment>
      }`
  });
  const surface=meshAt(root,geometry,mat,-.031,.348,0);
  surface.scale.set(1,.989,1.008);
  surface.name=name+'.head';surface.castShadow=true;surface.receiveShadow=false;
  root.userData.surface=surface;
  if(puppy){
    surface.position.set(0,0,0);
    surface.scale.set(1,1,1);
    return root
  }
  // The geometry is shared. Each instance has its own collar matrix,
  // so a roster actor and a live party member can face different ways.
  const rest=new T.Matrix4(),relative=mat.uniforms.collar.value;
  const origin=new T.Vector3(.013,1.89,0),neutral=new T.Quaternion();
  surface.updateMatrix();
  const fit=()=>{
    rest.compose(origin,neutral,root.scale).multiply(surface.matrix);
    relative.multiplyMatrices(root.matrix,surface.matrix).invert().multiply(rest);
    mat.uniformsNeedUpdate=true
  };
  surface.onBeforeRender=fit;
  root.userData.fitNeck=fit;
  return root
}

// A single weighted body under the neck, clothes and both shoes share its
// skeleton. The bind frames are the ones authored in the Blender project.
const crewScale=[.736,.726,.764,.727,0,.727];
function readTorso(bytes){
  const base=bytes.byteOffset,buf=bytes.buffer,view=new DataView(buf,base,bytes.byteLength);
  if(bytes.byteLength<16||view.getUint32(0,true)!==0x3532444c)throw Error('全身模型格式错误');
  const n=view.getUint32(4,true),cnt=view.getUint32(8,true),bones=view.getUint32(12,true);
  if(!n||n>=65536||cnt%3||!cnt||bones!==19||bytes.byteLength!==16+64*bones+20*n+2*cnt)throw Error('全身模型缺少骨架或网格');
  const start=16+64*bones;
  const inverse=Array.from({length:bones},(_,i)=>new T.Matrix4().fromArray(new Float32Array(buf,base+16+64*i,16)));
  const pos=new Float32Array(n*3),normal=new Int8Array(n*3),joints=new Uint8Array(n*3),paint=new Uint8Array(n*4),tex=new Uint16Array(n*2);
  for(let i=0,o=start;i<n;i++,o+=20){
    const p=3*i;
    for(let j=0;j<3;j++){
      pos[p+j]=view.getInt16(o+j*2,true)/13000;
      normal[p+j]=view.getInt8(o+6+j);
      joints[p+j]=bytes[o+9+j];
      paint[4*i+j]=bytes[o+12+j]
    }
    if(joints[p]>=bones||joints[p+1]>=bones)throw Error('骨骼索引错误');
    paint[4*i+3]=bytes[o+15]*85;
    tex[2*i]=view.getUint16(o+16,true);tex[2*i+1]=view.getUint16(o+18,true)
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(pos,3));
  g.setAttribute('normal',new T.BufferAttribute(normal,3,true));
  g.setAttribute('link',new T.BufferAttribute(joints,3));
  g.setAttribute('pigment',new T.BufferAttribute(paint,4,true));
  g.setAttribute('uv',new T.BufferAttribute(tex,2,true));
  const indices=new Uint16Array(buf,base+start+20*n,cnt);
  for(let i=0;i<cnt;i++)if(indices[i]>=n)throw Error('全身网格索引错误');
  g.setIndex(new T.BufferAttribute(indices,1));
  // Include running feet and extended arms, also when the camera is close.
  g.boundingSphere=new T.Sphere(V(0,1.11,0),1.98);
  g.userData.inverse=inverse;
  return g
}
function crewBody(rig,id,joints,upper){
  const maps=actors.heads[id],geo=maps.body,bind=geo.userData.inverse;
  const mat=new T.MeshLambertMaterial({map:maps.coat,side:T.DoubleSide});
  const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});
  const bones=bind.map(()=>new T.Matrix4());
  // Vertex uniforms work even on WebGL 1 devices without float textures.
  function apply(shader,shadow){
    shader.uniforms.poseParts={value:bones};
    shader.vertexShader='uniform mat4 poseParts[19];\nattribute vec3 link;\nattribute vec4 pigment;\nvarying vec4 garment;\n'+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('void main() {',[
      'void main() {',
      'float f=link.z*(1./255.);',
      'mat4 deform=poseParts[int(link.x)]*(1.-f)+poseParts[int(link.y)]*f;',
      'garment=vec4(pow(pigment.rgb,vec3(2.2)),pigment.a);'
    ].join('\n')).replace('#include <begin_vertex>','vec3 transformed=(deform*vec4(position,1.)).xyz;')
      .replace('#include <beginnormal_vertex>','vec3 objectNormal=normalize(mat3(deform)*normal);');
    if(shadow)return;
    shader.fragmentShader='varying vec4 garment;\n'+shader.fragmentShader.replace('#include <map_fragment>',[
      'float type=3.*garment.a;',
      'float woven=1.-step(.48,abs(type-1.));',
      'float skin=1.-step(.48,abs(type-2.));',
      'float trim=step(2.52,type);',
      'vec3 printColor=texture2D(map,vMapUv).rgb;',
      'diffuseColor.rgb=garment.rgb*mix(vec3(1.),printColor,woven);'
    ].join('\n')).replace('#include <opaque_fragment>',[
      'vec3 softKey=normalize(vec3(-.538,.773,.449));',
      'float key=dot(normal,softKey);',
      'vec3 eyeDir=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);',
      'float grazing=pow(max(0.,1.-clamp(dot(normal,eyeDir),0.,1.)),2.78);',
      'vec3 fill=mix(vec3(.395,.338,.362),vec3(1.119,1.098,1.025),smoothstep(-.57,.903,key));',
      'fill=mix(fill,vec3(.693,.651,.682)+.397*smoothstep(-.53,.79,key),woven);',
      'fill=mix(fill,mix(vec3(.62,.395,.345),vec3(1.106,1.062,1.039),smoothstep(-.59,.805,key)),skin);',
      'float glint=max(dot(normal,normalize(eyeDir+softKey)),0.);',
      'vec3 bounce=vec3(.083,.156,.191)*max(0.,normal.x-.32*normal.y);',
      'outgoingLight=mix(outgoingLight,diffuseColor.rgb*(fill+bounce),.865);',
      'outgoingLight+=vec3(.129,.097,.063)*(.197+.432*skin+trim)*pow(glint,13.+15.*trim);',
      'outgoingLight+=grazing*(vec3(.418,.205,.084)*smoothstep(.17,.96,-normal.x+.311*normal.y)+vec3(.053,.127,.188)*smoothstep(.19,.999,normal.x));',
      '#include <opaque_fragment>'
    ].join('\n'))
  }
  mat.onBeforeCompile=s=>apply(s,false);mat.customProgramCacheKey=()=> 'crew-skin-1';
  depth.onBeforeCompile=s=>apply(s,true);depth.customProgramCacheKey=()=> 'crew-shadow-1';
  const body=meshAt(rig,geo,mat);
  body.name=sculptNames[id]+'.body';body.castShadow=true;body.receiveShadow=false;
  body.customDepthMaterial=depth;
  // Use separate uniforms for each character even when sharing the same
  // geometry. A lineup preview and a live fighter can have different poses.
  body.userData.palette=bones;
  const {hips,chest,legs,arms}=joints;
  const mirror=new T.Quaternion().setFromAxisAngle(ZAX,PI),A=new T.Matrix4(),B=new T.Matrix4();
  const q=new T.Quaternion(),q2=new T.Quaternion(),one=V(1,1,1);
  function place(i,m){bones[i].multiplyMatrices(m,bind[i])}
  function sync(){
    upper.updateMatrix();hips.updateMatrix();chest.updateMatrix();
    place(0,hips.matrix);
    A.multiplyMatrices(upper.matrix,chest.matrix);place(2,A);
    q.multiplyQuaternions(upper.quaternion,chest.quaternion);
    q2.copy(hips.quaternion).slerp(q,.5);
    place(1,A.compose(hips.position,q2,one));
    for(let k=0;k<2;k++){
      const leg=legs[k],arm=arms[k],L=3+3*k,R=9+3*k;
      const {thigh,shin,shoe}=leg,{top,fore,hand}=arm;
      for(const joint of [thigh,shin,shoe,top,fore,hand])joint.updateMatrix();
      A.multiplyMatrices(hips.matrix,thigh.matrix);place(L,A);
      A.multiply(shin.matrix);place(L+1,A);
      A.multiply(shoe.matrix);place(L+2,A);
      place(R,A.multiplyMatrices(upper.matrix,top.matrix));
      place(R+1,A.multiplyMatrices(upper.matrix,fore.matrix));
      place(R+2,A.multiplyMatrices(upper.matrix,hand.matrix));
      q.copy(top.quaternion).slerp(fore.quaternion,.5).multiply(mirror);
      B.compose(arm.elbow,q,one);
      place(15+k,A.multiplyMatrices(upper.matrix,B));
      q.multiplyQuaternions(thigh.quaternion,shin.quaternion);
      q2.copy(thigh.quaternion).slerp(q,.5);
      B.compose(leg.knee,q2,one);
      place(17+k,A.multiplyMatrices(hips.matrix,B))
    }
  }
  return {mesh:body,sync}
}
function armJoints(parent,s){
  return {s,top:group(parent),fore:group(parent),hand:group(parent)}
}
function legJoints(parent,s,liu){
  const thigh=group(parent,0,0,s*HIPS[+liu]),shin=group(thigh,0,-FEMUR,0),shoe=group(shin,0,-TIBIA,0);
  return {s,thigh,shin,shoe}
}

;
// Baked by tools/motion.cjs from CC0 animations by Quaternius. Units x 10000.
const HUMAN_MOTION={"carry":{"hips":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
"yaw":[-1402,-1300,-1151,-956,-738,-511,-294,-103,86,300,529,766,1002,1224,1426,1597,1733,1831,1890,1910,1889,1831,1733,1597,1426,1224,1002,766,529,300,86,-103,-294,-511,-738,-956,-1151,-1300,-1402,-1473,-1519,-1547,-1562,-1566,-1562,-1547,-1519,-1473],
"roll":[418,368,306,236,168,106,52,9,-33,-82,-138,-201,-269,-338,-406,-468,-522,-563,-589,-599,-590,-564,-523,-470,-407,-339,-269,-201,-138,-82,-33,9,52,106,168,236,306,368,418,458,489,511,525,530,525,511,489,458],
"lean":[163,15,-147,-313,-457,-563,-616,-604,-547,-462,-355,-233,-101,34,167,290,399,485,544,569,550,496,412,303,176,37,-104,-242,-367,-475,-558,-610,-618,-563,-457,-313,-147,15,163,293,404,490,546,568,546,490,404,293],
"sway":[492,459,409,343,267,185,106,35,-34,-112,-195,-278,-360,-435,-502,-558,-602,-633,-651,-658,-651,-633,-602,-558,-502,-435,-360,-278,-195,-112,-34,35,106,185,267,343,409,459,492,514,528,537,542,543,542,537,528,514],
"y":[135,-163,-442,-684,-867,-978,-1022,-995,-909,-768,-582,-360,-114,137,381,599,781,916,1000,1030,1000,916,781,599,381,137,-114,-360,-582,-768,-909,-995,-1022,-978,-867,-684,-442,-163,135,418,665,855,973,1017,973,855,665,418],
"footY":[1802,1119,590,247,60,4,3,2,1,2,84,358,880,1736,2897,4219,5605,6886,7954,8793,9364,9725,9918,9906,9638,9073,8147,6895,5526,4176,3055,2336,1951,1869,1995,2224,2528,2881,3259,3618,3932,4173,4324,4338,4161,3797,3229,2528],
"knee":[1251,1099,1005,969,899,740,489,141,-285,-766,-1240,-1629,-1867,-1865,-1666,-1462,-1339,-1298,-1336,-1418,-1511,-1606,-1695,-1742,-1692,-1531,-1245,-868,-525,-277,-75,115,331,607,901,1166,1382,1530,1620,1669,1690,1699,1701,1694,1672,1626,1537,1406],
"reach":[-555,-567,-568,-555,-522,-470,-398,-306,-195,-61,90,250,414,571,718,846,951,1028,1077,1095,1079,1032,954,850,721,573,413,247,86,-65,-198,-308,-398,-470,-522,-555,-568,-567,-555,-538,-520,-503,-491,-486,-491,-503,-520,-538],
"drop":[-110,-128,-145,-163,-175,-180,-175,-158,-129,-91,-45,9,68,130,191,249,299,339,365,376,367,342,303,252,194,131,67,7,-48,-94,-132,-159,-176,-180,-175,-163,-145,-128,-110,-95,-81,-70,-62,-59,-62,-70,-81,-95],
"across":[-144,-119,-94,-68,-41,-11,22,57,91,117,134,141,140,132,119,105,91,80,73,70,73,80,91,105,119,132,140,141,134,117,91,57,22,-11,-41,-68,-94,-119,-144,-166,-185,-198,-206,-209,-206,-198,-185,-166],
"aim":[2096,1493,863,259,-251,-635,-890,-1032,-1102,-1136,-1157,-1182,-1208,-1220,-1206,-1159,-1087,-1004,-926,-851,-774,-700,-635,-590,-586,-622,-690,-793,-938,-1125,-1343,-1569,-1739,-1779,-1621,-1215,-572,230,1096,1916,2610,3128,3452,3594,3553,3366,3054,2626],
"elbow":[-624,-607,-574,-521,-452,-369,-280,-188,-86,34,166,306,449,587,714,825,914,981,1021,1036,1022,982,916,826,715,587,449,305,164,32,-87,-188,-280,-369,-452,-521,-574,-607,-624,-630,-629,-625,-622,-620,-622,-625,-629,-630]},"attack":{"hips":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
"yaw":[-1378,-1270,-1120,-930,-717,-492,-271,-63,154,405,677,953,1219,1455,1647,1786,1868,1901,1892,1847,1772,1669,1538,1383,1207,1015,814,609,407,213,32,-132,-304,-510,-731,-948,-1145,-1296,-1402,-1474,-1521,-1551,-1566,-1570,-1563,-1544,-1509,-1455],
"roll":[521,500,454,384,299,205,112,26,-61,-158,-258,-353,-436,-504,-555,-590,-610,-616,-608,-588,-555,-513,-464,-408,-349,-290,-231,-176,-125,-79,-38,-2,37,88,149,217,287,349,400,441,472,495,509,517,522,524,528,529],
"lean":[526,623,691,723,729,714,693,675,649,601,538,463,384,315,260,224,204,185,155,110,39,-50,-151,-263,-380,-499,-615,-724,-821,-905,-970,-1012,-1015,-958,-853,-709,-542,-381,-233,-102,9,94,151,191,222,262,333,425],
"sway":[487,453,404,338,262,180,97,20,-61,-152,-249,-346,-436,-514,-576,-619,-645,-655,-652,-638,-614,-582,-540,-489,-430,-365,-296,-224,-152,-81,-15,46,109,185,264,340,407,457,491,514,529,538,543,545,543,537,527,511],
"y":[107,-212,-512,-772,-968,-1087,-1125,-1075,-943,-732,-461,-155,164,460,712,899,1012,1057,1041,975,866,722,547,347,133,-87,-300,-497,-670,-810,-915,-979,-993,-946,-834,-651,-409,-130,169,451,698,888,1007,1048,1001,875,673,409],
"footY":[1795,1114,586,243,56,0,0,0,111,454,1080,2072,3344,4727,6104,7289,8202,8872,9317,9611,9803,9919,9978,9914,9625,9056,8132,6881,5515,4166,3047,2329,1945,1862,1989,2217,2521,2873,3251,3609,3923,4164,4314,4329,4151,3787,3221,2521],
"knee":[1320,1190,1117,1097,1046,904,593,28,-624,-1156,-1508,-1616,-1550,-1450,-1366,-1329,-1349,-1400,-1465,-1539,-1618,-1701,-1788,-1861,-1880,-1780,-1468,-975,-523,-238,-34,153,364,638,932,1198,1413,1561,1651,1700,1721,1730,1732,1725,1704,1661,1578,1458],
"reach":[-221,-201,-172,-133,-90,-46,-4,33,70,114,163,213,261,305,341,368,385,393,392,382,363,336,301,258,208,154,97,39,-15,-65,-107,-140,-168,-195,-220,-242,-261,-272,-275,-275,-273,-270,-267,-265,-261,-256,-247,-236],
"drop":[333,344,342,324,300,277,263,266,275,278,277,270,259,249,243,242,244,239,220,183,124,46,-44,-144,-250,-356,-459,-554,-637,-705,-755,-782,-774,-713,-608,-472,-319,-175,-48,61,151,218,262,287,296,298,307,319],
"across":[308,229,138,37,-59,-141,-198,-222,-238,-268,-312,-366,-425,-481,-529,-563,-580,-581,-568,-541,-500,-449,-386,-315,-239,-162,-87,-18,41,88,123,144,172,229,304,384,458,508,533,544,546,545,542,535,517,487,439,378],
"aim":[-100,-479,-777,-974,-1064,-1062,-1000,-909,-804,-693,-567,-415,-239,-54,123,273,384,471,546,619,698,774,833,871,881,861,809,721,584,391,143,-159,-486,-809,-1075,-1227,-1232,-1065,-736,-292,203,661,1010,1195,1175,993,690,308],
"elbow":[-216,-198,-173,-139,-101,-60,-22,14,50,93,140,189,236,279,314,341,358,366,365,355,336,311,278,238,194,146,97,48,2,-40,-76,-105,-131,-159,-186,-212,-233,-246,-252,-254,-252,-250,-249,-247,-245,-242,-236,-228]},"walk":{"hips":[-289,-275,-259,-239,-217,-192,-166,-138,-111,-84,-60,-39,-21,-5,8,20,31,43,54,67,80,94,111,133,165,206,245,270,280,276,260,238,218,203,196,191,181,156,107,41,-36,-117,-190,-247,-284,-302,-304,-298],
"yaw":[-1440,-1352,-1241,-1106,-950,-776,-585,-381,-169,45,258,463,658,838,998,1139,1260,1357,1432,1483,1513,1522,1507,1477,1434,1375,1294,1178,1028,846,636,409,178,-52,-274,-484,-682,-864,-1025,-1166,-1286,-1383,-1459,-1512,-1544,-1555,-1541,-1502],
"roll":[848,798,735,658,569,470,360,243,121,-3,-127,-248,-364,-473,-570,-657,-733,-794,-843,-877,-898,-906,-898,-877,-843,-794,-732,-657,-570,-472,-364,-248,-128,-4,120,242,359,469,569,657,734,798,847,883,904,912,904,883],
"lean":[87,84,79,74,69,64,60,55,51,48,46,43,41,39,37,34,30,26,21,15,7,-1,-10,-20,-31,-42,-53,-65,-78,-90,-102,-111,-119,-124,-126,-125,-120,-107,-85,-56,-23,11,43,67,83,91,92,90],
"sway":[539,505,462,410,350,285,214,139,63,-14,-90,-164,-234,-299,-358,-410,-455,-491,-520,-540,-553,-557,-552,-540,-520,-491,-455,-410,-358,-298,-232,-161,-86,-10,67,143,216,285,349,407,458,502,537,562,578,584,579,564],
"y":[-402,-450,-448,-348,-137,145,427,636,735,739,693,623,538,438,322,196,63,-72,-202,-324,-434,-529,-607,-671,-723,-760,-781,-767,-690,-513,-216,133,440,646,739,737,675,579,452,309,164,29,-87,-172,-226,-261,-295,-343],
"footY":[838,394,135,34,10,7,24,50,76,102,127,154,183,217,258,305,362,428,505,592,689,795,957,1290,1983,3148,4672,6332,7893,9082,9716,9907,9796,9462,8977,8346,7599,6776,5913,5057,4264,3572,3006,2598,2345,2143,1847,1384],
"knee":[943,1084,1203,1238,1166,976,684,364,85,-144,-358,-592,-845,-1107,-1363,-1601,-1808,-1975,-2099,-2177,-2214,-2216,-2171,-2061,-1852,-1534,-1140,-711,-284,96,398,633,835,1033,1224,1384,1496,1558,1571,1547,1490,1397,1268,1115,963,849,808,842],
"reach":[-333,-318,-310,-300,-280,-241,-175,-92,-5,73,132,174,205,232,257,278,295,308,317,324,327,330,332,334,327,306,267,217,167,127,103,89,74,50,9,-46,-106,-163,-212,-256,-294,-325,-350,-368,-378,-381,-371,-353],
"drop":[-238,31,304,534,699,780,760,655,481,259,34,-148,-265,-317,-319,-306,-295,-287,-281,-277,-274,-254,-184,-49,154,400,643,838,962,997,928,769,539,259,-24,-262,-433,-535,-584,-611,-636,-657,-674,-686,-693,-677,-603,-457],
"across":[1074,1028,960,869,755,623,474,313,147,-19,-179,-330,-472,-604,-723,-830,-920,-994,-1050,-1089,-1111,-1120,-1116,-1107,-1094,-1070,-1023,-940,-823,-676,-503,-316,-126,57,228,383,523,650,761,858,939,1004,1054,1089,1110,1119,1115,1101],
"aim":[447,186,-89,-346,-565,-733,-833,-856,-795,-657,-478,-299,-140,-10,97,195,288,373,446,502,543,556,518,424,271,71,-145,-348,-519,-641,-701,-698,-637,-524,-380,-229,-86,42,157,274,396,516,627,721,796,829,782,652],
"elbow":[-349,-328,-300,-266,-226,-182,-132,-80,-26,28,80,128,171,210,243,271,294,313,327,336,342,343,339,332,322,309,291,266,235,197,153,106,56,5,-46,-95,-144,-190,-232,-270,-302,-329,-349,-364,-373,-376,-373,-364]},"jog":{"hips":[87,88,88,89,87,83,75,64,53,41,30,19,8,-3,-13,-24,-34,-43,-52,-60,-67,-74,-79,-84,-87,-90,-92,-93,-93,-90,-84,-75,-64,-51,-36,-21,-7,7,20,32,43,53,61,68,74,79,82,85],
"yaw":[-6941,-7005,-7044,-7065,-6954,-6545,-5792,-4710,-3408,-2049,-740,443,1461,2350,3140,3834,4440,4953,5389,5755,6056,6298,6485,6626,6725,6792,6833,6854,6769,6449,5849,4956,3836,2588,1278,-2,-1177,-2217,-3114,-3887,-4551,-5105,-5569,-5953,-6266,-6515,-6704,-6844],
"roll":[-3550,-3563,-3567,-3565,-3482,-3217,-2743,-2077,-1290,-503,198,773,1221,1589,1916,2203,2455,2668,2850,3004,3133,3238,3321,3386,3434,3467,3489,3501,3448,3250,2882,2341,1672,945,203,-493,-1091,-1588,-1996,-2340,-2633,-2869,-3059,-3210,-3327,-3416,-3480,-3524],
"lean":[-315,-231,-147,-67,26,150,300,453,572,632,629,584,516,436,351,265,180,101,29,-37,-96,-146,-189,-225,-253,-274,-289,-298,-277,-192,-44,148,340,473,508,443,297,107,-91,-279,-433,-533,-583,-591,-568,-525,-466,-394],
"sway":[-536,-607,-676,-741,-785,-784,-722,-592,-408,-209,-31,110,211,286,349,399,440,471,495,515,529,541,549,556,562,566,569,571,573,570,549,487,369,201,4,-178,-308,-376,-392,-371,-336,-304,-287,-291,-314,-353,-405,-467],
"y":[711,552,354,115,-164,-476,-791,-1064,-1265,-1348,-1278,-1077,-780,-438,-99,220,502,726,885,974,999,978,922,835,712,553,355,116,-163,-475,-789,-1063,-1264,-1347,-1277,-1076,-780,-438,-99,221,502,726,885,974,1000,979,922,834],
"footY":[4568,3673,2790,1971,1094,357,175,320,566,865,1086,1213,1498,2523,4071,5308,6102,6686,7124,7426,7671,7948,8282,8654,9029,9379,9666,9862,9851,9489,8822,7964,7140,6511,6133,6014,5993,6063,6213,6390,6594,6775,6919,6976,6884,6593,6079,5390],
"knee":[2404,2168,1893,1626,1589,1920,2254,2310,2161,1817,1224,372,-624,-1468,-2028,-2445,-2803,-3090,-3297,-3409,-3431,-3406,-3388,-3394,-3418,-3453,-3489,-3518,-3470,-3247,-2804,-2091,-1121,41,1249,2200,2721,2929,2985,2980,2956,2923,2892,2867,2837,2789,2706,2581],
"reach":[-3807,-3820,-3810,-3779,-3678,-3431,-3013,-2429,-1735,-1025,-365,209,693,1103,1459,1767,2034,2265,2466,2641,2795,2928,3041,3136,3212,3272,3315,3341,3346,3316,3229,3045,2730,2263,1640,912,146,-592,-1253,-1825,-2307,-2695,-3005,-3249,-3439,-3586,-3693,-3766],
"drop":[1018,991,962,934,872,726,488,175,-171,-490,-744,-924,-1035,-1100,-1136,-1146,-1133,-1100,-1051,-990,-921,-846,-771,-697,-630,-572,-526,-497,-467,-414,-325,-198,-45,116,274,420,546,654,748,833,910,971,1016,1046,1062,1065,1058,1041],
"across":[435,459,491,528,592,709,856,978,1013,933,761,536,299,54,-196,-438,-665,-866,-1041,-1191,-1314,-1411,-1484,-1536,-1570,-1590,-1601,-1604,-1559,-1401,-1107,-681,-172,346,811,1159,1354,1403,1340,1206,1043,884,741,624,535,473,438,427],
"aim":[-2076,-1907,-1755,-1627,-1471,-1206,-805,-273,336,926,1424,1800,2051,2225,2354,2436,2472,2462,2418,2350,2264,2168,2068,1969,1878,1797,1731,1690,1624,1448,1135,691,158,-400,-944,-1434,-1832,-2146,-2388,-2577,-2719,-2796,-2814,-2777,-2691,-2569,-2418,-2250],
"elbow":[-2390,-2387,-2379,-2366,-2329,-2229,-2040,-1741,-1343,-890,-431,-4,371,700,993,1249,1473,1666,1834,1979,2105,2214,2305,2381,2442,2489,2523,2544,2537,2477,2343,2105,1752,1284,722,124,-444,-938,-1336,-1643,-1874,-2040,-2158,-2244,-2303,-2345,-2371,-2386]},"sprint":{"hips":[338,339,328,292,245,199,154,115,86,61,38,14,-13,-43,-77,-114,-151,-188,-224,-257,-286,-311,-331,-347,-359,-366,-364,-346,-317,-280,-235,-191,-151,-112,-69,-23,31,94,155,207,250,280,299,312,322,329,333,336],
"yaw":[-4512,-4539,-4467,-4211,-3801,-3224,-2508,-1745,-965,-215,456,1060,1601,2081,2504,2860,3166,3427,3644,3821,3958,4063,4138,4188,4222,4239,4187,4009,3715,3283,2723,2083,1379,657,-56,-743,-1371,-1937,-2439,-2861,-3222,-3530,-3788,-4002,-4169,-4300,-4397,-4465],
"roll":[-4202,-4208,-4113,-3826,-3377,-2754,-1976,-1170,-388,330,925,1425,1866,2253,2593,2876,3118,3323,3494,3634,3742,3826,3888,3930,3959,3974,3917,3725,3413,2954,2363,1696,963,216,-491,-1155,-1745,-2250,-2686,-3038,-3329,-3570,-3760,-3909,-4019,-4099,-4152,-4184],
"lean":[-88,-16,61,150,244,332,407,452,458,436,394,339,278,214,150,90,33,-19,-66,-107,-141,-170,-193,-210,-222,-230,-210,-141,-40,78,204,293,321,296,219,105,-23,-156,-277,-368,-431,-460,-456,-429,-379,-315,-242,-164],
"sway":[-1063,-1104,-1107,-1037,-911,-737,-522,-306,-109,63,197,303,398,484,563,635,701,760,813,859,898,930,956,976,990,999,991,955,889,777,624,442,237,32,-149,-306,-435,-537,-617,-674,-717,-755,-789,-826,-870,-918,-967,-1017],
"y":[235,98,-61,-245,-427,-573,-679,-731,-717,-651,-537,-381,-188,41,257,420,534,591,596,578,547,501,434,348,236,99,-59,-243,-425,-571,-678,-730,-716,-651,-537,-381,-188,42,258,421,536,592,597,579,548,501,434,347],
"footY":[2569,1515,651,192,86,248,559,766,974,1275,1414,1415,1359,1822,3143,4491,5628,6945,8457,9614,9971,9930,9863,9789,9702,9616,9529,9415,9306,9199,9109,9027,8944,8878,8788,8708,8621,8546,8468,8282,8079,7826,7488,7047,6418,5648,4703,3636],
"knee":[1304,1178,1168,1336,1576,1787,1955,2014,1926,1673,1175,389,-742,-2161,-3299,-3747,-3824,-3790,-3661,-3521,-3409,-3286,-3106,-2878,-2612,-2309,-1975,-1608,-1212,-788,-340,125,603,1059,1463,1802,2051,2218,2327,2384,2406,2399,2361,2279,2138,1950,1728,1494],
"reach":[-3013,-3005,-2937,-2766,-2508,-2158,-1727,-1265,-798,-350,55,420,751,1050,1317,1555,1766,1954,2118,2260,2380,2478,2553,2608,2642,2656,2640,2578,2471,2302,2069,1765,1381,950,499,38,-407,-833,-1232,-1590,-1910,-2184,-2413,-2603,-2752,-2866,-2945,-2993],
"drop":[1482,1508,1477,1344,1130,840,487,139,-177,-443,-638,-778,-879,-947,-985,-995,-983,-957,-917,-870,-818,-766,-719,-680,-652,-638,-630,-624,-615,-596,-567,-527,-473,-393,-279,-134,31,212,397,565,723,870,1001,1119,1222,1310,1383,1440],
"across":[889,947,1006,1068,1121,1143,1113,1024,879,695,503,308,112,-80,-261,-419,-558,-678,-777,-857,-915,-956,-983,-999,-1008,-1011,-1005,-987,-955,-897,-821,-723,-599,-460,-300,-136,13,149,259,339,399,453,506,561,624,690,758,826],
"aim":[-2541,-2507,-2430,-2263,-2013,-1662,-1207,-718,-229,242,651,998,1298,1551,1751,1883,1976,2046,2098,2143,2184,2224,2266,2308,2351,2399,2416,2352,2215,1995,1692,1331,903,424,-83,-603,-1087,-1517,-1888,-2168,-2381,-2535,-2628,-2677,-2684,-2664,-2628,-2583],
"elbow":[-1704,-1701,-1675,-1604,-1488,-1313,-1080,-812,-524,-236,31,276,499,701,882,1042,1183,1308,1418,1513,1591,1655,1703,1737,1756,1760,1740,1685,1593,1453,1262,1019,719,389,49,-284,-586,-852,-1075,-1248,-1383,-1486,-1561,-1617,-1655,-1681,-1696,-1703]}};

;
// Distances are local rig units. A target determines joint rotation only.
// The clavicle, elbows, patellae and ankles all share this same skeleton.
const FEMUR=.446,TIBIA=.43,WAIST=.936;
const ARM_BONES=[[.414,.362],[.429,.377]];
const HIPS=[.155,.182];
const ZAX=V(0,0,1);
function hinge(a,b,pole,top,bottom){
  // Analytical two-link solution with a prescribed bend plane.
  const d=V().subVectors(b,a),r=d.length();
  if(r<.00001)d.set(1,0,0);else d.multiplyScalar(1/r);
  const l=clamp(r,Math.abs(top-bottom)+.0001,top+bottom-.0001);
  const u=(top*top-bottom*bottom+l*l)/(2*l);
  const v=Math.sqrt(Math.max(0,top*top-u*u));
  const plane=pole.clone().addScaledVector(d,-d.dot(pole));
  if(plane.lengthSq()<1e-6)plane.copy(ZAX).addScaledVector(d,-d.z);
  return a.clone().addScaledVector(d,u).addScaledVector(plane.normalize(),v)
}
function alignArm(obj,a,b,lateral){
  const d=V().subVectors(b,a);
  obj.position.lerpVectors(a,b,.5);
  obj.scale.y=d.length();
  const y=d.normalize(),x=V().crossVectors(y,lateral).normalize(),z=V().crossVectors(x,y);
  obj.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))
}
// Keep the leg's frontal axis aligned to the direction of travel. A free
// shortest-arc rotation would spin the cargo pockets when a knee flexes.
function legFrame(direction,side){
  const y=direction.clone().negate().normalize();
  const x=V().crossVectors(y,side).normalize(),z=V().crossVectors(x,y);
  return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))
}
function soleClearance(pitch){
  const c=Math.cos(pitch),sn=Math.sin(pitch);
  let depth=0;
  for(const [x,y] of [[-.136,-.108],[-.099,-.119],[.213,-.119],[.239,-.114],[.251,-.096]]){
    depth=Math.max(depth,-x*sn-y*c)
  }
  return depth+.003
}
// Phase-locked retargeting of Quaternius' Run_Gun, Run_Shoot, Walk_Shoot,
// Jog_Fwd_Loop and Sprint_Loop. Source axes are +Z forward, ours use +X.
// The baker has measured relative hip, shoulder and hand positions. Scale
// them to the smaller rig and keep the independent two-bone foot and hand IK.
function readCycle(table,key,time){
  const row=table[key],f=(time/TAU-Math.floor(time/TAU))*row.length,i=Math.floor(f);
  return lerp(row[i],row[(i+1)%row.length],f-i)*.0001
}
function sampleStride(p,hold){
  const t=p.pose,run=smooth(1.6,4.04,p.v),fast=smooth(4.92,7.8,p.v);
  const moving=clamp(p.v/2.84,0,1),loose=clamp(hold/.84,0,1);
  const {carry,attack,walk,jog,sprint}=HUMAN_MOTION;
  const armed=k=>lerp(readCycle(walk,k,t),lerp(readCycle(attack,k,t),readCycle(carry,k,t),loose),run);
  const legs=(k,at=t)=>lerp(readCycle(jog,k,at),readCycle(sprint,k,at),.44+.56*fast);
  const leg=(dt)=>{
    const phase=t+dt;
    return {
      lift:lerp(readCycle(walk,'footY',phase),readCycle(carry,'footY',phase)*.63+legs('footY',phase)*.37,run),
      knee:legs('knee',phase)
    }
  };
  return {moving,run,fast,legs:[leg(PI),leg(0)],
    pelvis:legs('hips')*.94-armed('yaw')*.25,
    bounce:.37*armed('y')+.177*legs('y'),
    twist:armed('yaw')*.91+legs('yaw')*.08,
    roll:armed('roll')*.89+armed('sway')*.215,
    lean:armed('lean')*.73+legs('lean')*.21,
    reach:armed('reach'),across:armed('across'),lift:armed('drop'),elbow:armed('elbow'),
    elevation:armed('aim')*.236,step:strideLength(p.v)}
}
function stepPosition(s,phase,motion,base,speedAngle,fallen,cycle){
  const front=s<0,stride=cycle.step,contact=lerp(.461,.264,cycle.run),flight=1-contact;
  const src=cycle.legs[front?0:1];
  const turn=phase/TAU+(front?.5:0),u=turn-Math.floor(turn);
  const run=clamp((u-contact)/flight,0,1),air=Math.sin(run*PI);
  const carry=(smooth(0,1,run)-.5)*contact-flight*run*(1-run)*(1-2*run)*.734+src.knee*air*.082;
  const x=stride*(u<contact?contact*.5-u:carry);
  const cross=Math.sin(speedAngle), along=Math.cos(speedAngle);
  const spread=Math.abs(cross);
  const lift=lerp(.127,.318,cycle.run)*(.48+.37*src.lift+.21*Math.cos(run*PI))*Math.pow(Math.max(0,air),1.23);
  const lean=-.206*smooth(contact*.56,contact,u)*(1-smooth(.36,.94,run))-.415*air*(1-run)+.112*air*run;
  const pitch=fallen?(front?0:-.448):lean*motion*(.36+.64*Math.abs(along));
  const y=soleClearance(pitch)+(fallen?0:lift*motion);
  // Strafe continuously through 90 degrees without reversing the gait clock.
  // Stagger the feet laterally to leave room for heels on opposing steps.
  const p=V(fallen?(front?.424:-.404):lerp(front?.213:-.177,x*along-s*.147*spread,motion),y,
    s*(base+lerp(.103,.048+.073*spread,motion))+(fallen?0:x*cross*.33*motion));
  return {p,pitch,grounded:u<=contact||motion<.001}
}
function solveStance(hips,legs,p,motion,breath,slash,reload,dead,liu,crouch=0,cycle=sampleStride(p,1)){
  const h=HIPS[+liu],diff=turn(p.a,p.heading);
  const direction=.669*Math.sin(diff*2)*motion-.171*(1-motion);
  const legPhase=p.pose;
  // Rotate the pelvis toward the advancing leg. Counter-rotate the stride
  // projection below so shoes still travel along the movement vector.
  const pelvisTwist=cycle.pelvis*Math.cos(diff)*motion*(dead?0:1);
  hips.rotation.y=-p.a-direction+pelvisTwist;
  const stepAngle=diff-direction+pelvisTwist;
  const targets=legs.map(leg=>stepPosition(leg.s,legPhase,motion,h,stepAngle,dead,cycle));
  let y=dead?.555:WAIST+breath*.31+motion*(-.054+cycle.bounce)-.078*slash-.031*reload-.241*crouch;
  for(let j=0;j<2;j++){
    const {p:ankle}=targets[j],z=ankle.z-h*legs[j].s;
    y=Math.min(y,ankle.y+Math.sqrt(Math.max(0,(FEMUR+TIBIA-.01)**2-z*z-ankle.x*ankle.x)))
  }
  hips.position.y=y;
  for(let j=0;j<2;j++){
    const leg=legs[j],{s,thigh,shin,shoe}=leg,start=thigh.position;
    const {p:ankle,pitch,grounded}=targets[j];
    ankle.y-=y;
    const knee=hinge(start,ankle,V(1,-.12,s*(dead?.21:.18)),FEMUR,TIBIA);
    const a=V().subVectors(knee,start).normalize(),b=V().subVectors(ankle,knee).normalize();
    const axis=V().crossVectors(a,b).normalize();
    if(axis.z<0)axis.negate();
    const rot=legFrame(b,axis);
    thigh.quaternion.copy(legFrame(a,axis));
    shin.quaternion.copy(thigh.quaternion).invert().multiply(rot);
    shoe.quaternion.copy(rot).invert().multiply(angleQ([0,-s*(.126-.075*motion)-Math.sin(stepAngle)*.17*motion,pitch,'YXZ']));
    leg.knee=knee;leg.ankle=ankle;leg.grounded=grounded;leg.pitch=pitch;
  }
  return y
}

function solveGrip(arm,chest,origin,contact,pole,back,U,F){
  const {top,fore,hand}=arm;
  // Solve to the grasp first, then split off a short hand bone. Let the
  // forearm carry the wrist through the arc, limiting independent flexion.
  const palm=.078,estimate=hinge(origin,contact,pole,U,F+palm);
  const axis=V().subVectors(estimate,contact).normalize();
  const dir=axis.clone().lerp(back.normalize(),.32).normalize();
  const wrist=contact.clone().addScaledVector(dir,palm);
  const elbow=hinge(origin,wrist,pole,U,F);
  // Carry the lateral axis through the shoulder swing, then through
  // elbow flexion. A sign test on the elbow normal flips the wristband.
  const down=V(0,-1,0),up=V().subVectors(elbow,origin).normalize();
  const low=V().subVectors(wrist,elbow).normalize(),roll=new T.Quaternion();
  const lateral=V(0,0,1).applyQuaternion(chest.quaternion);
  lateral.applyQuaternion(roll.setFromUnitVectors(down,up));
  alignArm(top,origin,elbow,lateral);
  lateral.applyQuaternion(roll.setFromUnitVectors(up,low));
  alignArm(fore,elbow,wrist,lateral);
  hand.position.copy(contact);
  arm.shoulder=origin;arm.elbow=elbow;arm.wrist=wrist;arm.contact=contact;
  return low
}

// Weapon contacts are in the weapon's own space. Move the entire weapon into
// the intersection of both reach volumes before solving either elbow.
function placeHands(arms,chest,weapon,tool,liu,w,motion,attack,dead,t,cycle,reach=0,clock=0,guard=null,toss=null){
  const [U,F]=ARM_BONES[+liu];
  const obj=attack?tool:weapon.g,shoulderWidth=liu?.33:.292;
  const pump=w.pump,short=w.pistol;
  const station=short?.012:w.i===1?.263:pump?.56:clamp(weapon.front*.84,.444,.49);
  obj.updateMatrix();
  const poses=arms.map(({s})=>{
    const right=s>0;
    const origin=V(.015,1.547,s*shoulderWidth).applyQuaternion(chest.quaternion);
    const contact=right?V(pump?-.105:short?-.046:-.023,pump?-.086:short?-.157:-.145,short?.06:.058)
      :V(station-(pump?cycle*.14:0),short?-.168:pump?-.15:-.128,short?-.061:-.054);
    if(!right&&t>0){
      const insert=pump?V(.183,-.172,-.078):weapon.mag.position.clone().add(V(0,short?-.275:w.i===1?-.324:w.i===6?-.301:-.216,-.064));
      const grip=smooth(0,.182,t)*(1-smooth(.812,.988,t));
      contact.lerp(insert,grip);
      contact.y-=.063*Math.sin(PI*grip);contact.z-=.051*Math.sin(PI*grip)
    }
    if(right&&w.bolt)contact.lerp(V(.065-cycle*.16,-.043,.151),cycle);
    if(attack)contact.set(0,right?-.074:.107,s*.03);
    contact.applyMatrix4(obj.matrix);
    // A small palm offset puts the wrist behind the fingers, not at the trigger.
    const back=attack?V(-.049,-.018,.044*s):right?V(-.069,-.03,.031):V(-.061,-.033,-.038);
    back.applyQuaternion(obj.quaternion);
    if(reach&&!right&&!dead&&!attack){
      const reachTo=V(.38+.078*Math.sin(9*clock),.997+.053*Math.sin(12*clock),-.197+.081*Math.cos(7*clock));
      contact.lerp(reachTo,reach);back.lerp(V(-.036,.058,-.014),reach)
    }
    if(toss&&!right){
      // Carry away from the handguard, wind up on the outside of the
      // shoulder, sweep past the muzzle, then return to the forend.
      const t=clamp(1-toss.left/.52,0,1),cast=smooth(.178,.396,t),arc=Math.sin(cast*PI);
      const away=smooth(0,.166,t)*(1-smooth(.575,.975,t));
      const hand=V(lerp(-.122,.732,cast),lerp(1.802,1.685,cast)+.289*arc-.491*smooth(.363,.684,t),-.52-.207*arc+.199*cast);
      contact.lerp(hand,away);back.lerp(V(-.08,.019,-.011),away)
    }
    if(guard){
      contact.set(.564-.047*guard.hit/.22,1.23,s*.297);
      back.set(-.075,-.02,s*.013)
    }
    if(dead){contact.set(s>0?.046:.508,s>0?.902:1.112,s*.318);back.set(-.06,.018,.016*s)}
    return {origin,contact,back,free:!!toss&&!right}
  });
  const adjustment=V(),n=V();
  for(let pass=0;pass<6;pass++){
    let inside=true;
    for(const {origin,contact,free} of poses){
      if(free)continue;
      n.subVectors(contact,origin).add(adjustment);const d=n.length();
      if(d>U+F+.056||d<.325){
        inside=false;
        adjustment.addScaledVector(n,(clamp(d,.325,U+F+.056)-d)/Math.max(.0001,d))
      }
    }
    if(inside)break
  }
  if(!dead){obj.position.add(adjustment);obj.updateMatrix()}
  for(let j=0;j<2;j++){
    const arm=arms[j],{s,hand}=arm;
    const {origin,contact,back,free}=poses[j];
    if(free)contact.sub(origin).clampLength(.18,U+F+.048).add(origin);
    else contact.add(adjustment);
    const pole=V(-.416,-1,s*(s>0?.763:.48)).applyQuaternion(chest.quaternion);
    solveGrip(arm,chest,origin,contact,pole,back,U,F);
    hand.quaternion.copy(obj.quaternion);
    if(attack)hand.rotateZ(-.2);
    if(guard)hand.quaternion.setFromEuler(new T.Euler(0,0,PI/2));
    else if(dead)hand.quaternion.identity();
    else if(s<0&&!short&&!attack){
      const under=1-smooth(.055,.184,t)*(1-smooth(.819,.968,t));
      hand.rotateX(-.48*under);hand.rotateZ(1.453*under)
    }
    if(free){
      const phase=1-toss.left/.52;
      const q=angleQ([-.262,.18,.55-1.21*smooth(.25,.64,phase)]);
      hand.quaternion.slerp(q,smooth(.016,.154,phase)*(1-smooth(.57,.925,phase)))
    }
    arm.reachCorrection=adjustment.length()
  }
}

;
function handWeapon(parent,hero){
  const liu=hero===1;
  const b=new Body(),g=group(parent);
  b.tube(0,.137,0,.039,.659,0x302831,12);
  b.tube(0,-.218,0,.058,.056,0xefa22d,12);
  for(let i=0;i<6;i++)b.tube(0,-.148+i*.059,0,.042,.016,0x995f30,12);
  if(hero===2){
    b.tube(0,.68,0,.051,.815,0xe37524,12);
    b.box(0,1.041,0,.42,.229,.186,0x3d4851,0,.043);
    for(const s of [-1,1])b.box(s*.204,1.041,0,.07,.202,.184,0x83939c,0,.016);
    b.box(0,1.04,0,.114,.27,.205,0xf9992f,0,.015)
  }else if(hero===3){
    b.tube(0,.651,0,.041,.795,0x8e343e,10);
    sweep(b,[[0,.94,0],[0,1.088,0],[.054,1.175,0],[.13,1.17,0],[.181,1.044,0]],t=>.045-t*.014,0x94424b,{n:14,rings:8,axis:[0,0,1]});
    b.rod([.18,1.052,0],[.18,.974,0],.034,0xb0bac0,.014)
  }else if(liu){
    b.tube(0,.739,0,.049,.911,0xd9974d,15,.096);
    b.tube(0,1.069,0,.093,.148,0xe33834,15,.098);
    b.tube(0,.957,0,.086,.032,0xffdf90,15,.088);
    b.ov(0,1.194,0,.096,.061,.096,0xe3ad68);
  }else{
    b.tube(0,.724,0,.043,.781,0xd77d31,14,.052);
    b.profile([[-.227,1.258],[.26,1.131],[.247,1.039],[.01,1.06],[-.229,.924],[-.18,1.094]],.096,0xd92c26,0,.015);
    b.profile([[-.229,1.255],[-.178,1.228],[-.175,.949],[-.229,.919],[-.265,1.11]],.111,0xccd7da);
    b.tube(0,1.109,0,.073,.167,0x423637,10,.079)
  }
  b.done(g,figurePaint());g.visible=false;return g
}
function makeFighter(parent,index=0){
  // A broad and a lean skeletal base. Body type is independent of seat.
  const liu=index===1||index===2,stature=CREW[index].height/CREW[0].height,root=group(parent),rig=group(root),upper=group(rig),hips=group(rig);
  const chest=group(upper);
  const head=makeSolidHead(chest,index);head.scale.setScalar(crewScale[index]);
  const arms=[-1,1].map(s=>armJoints(upper,s)),legs=[-1,1].map(s=>legJoints(hips,s,liu));
  const shadow=blob(root,0,0,1.69,1.43),kit=group(upper),tool=handWeapon(upper,index);
  const shield=index===2?makeShield(chest):null;
  const gadget=index===3?makeSpider(chest,true):null;
  const joints={arms,legs,hips,chest,kit,tool,stance:0};
  const body=crewBody(rig,index,joints,upper);
  const syncNeck=()=>{head.updateMatrix();head.userData.fitNeck()};
  let weapon,holdBlend=.84,lastClock=-1;
  function pose(g,clock,display=false,animate=false){
    const {p,w}=g,motion=clamp(p.v/2.84,0,1),breath=Math.sin(clock*3.71+index*2)*.013;
    const dead=!onFoot(p),search=dead||g.swing||g.trigger?0:smooth(0,1,g.reachDown||0),kneel=dead?1:search*1.38;
    const swing=clamp(1-(g.swing||0)/.51,0,1),attack=g.swing>0,slash=Math.sin(swing*PI);
    const t=g.reloadPct,reload=Math.sin(PI*t),kick=clamp(g.burst/.09,0,1)**2;
    const phase=clamp(1-g.pace/w.period,0,1);
    const cycle=(w.bolt||w.pump)?Math.sin(clamp((phase-.19)/.53,0,1)*PI):0;
    const swap=Math.sin(PI*clamp(g.swap/(w.pistol?.15:.29),0,1));
    const lowReady=display?1:!g.trigger&&!g.aiming&&g.burst===0?.84:0;
    const step=clock-lastClock;lastClock=clock;
    holdBlend=animate&&step>=0&&step<.18?lerp(holdBlend,lowReady,1-Math.exp(-step*(lowReady?12:29))):lowReady;
    const hold=holdBlend;
    // Motion is distance-driven. A planted right foot advances the right hip
    // and the left shoulder. Ribcage roll and arm carriage lag that contact.
    const gait=dead||attack||g.guard?0:motion*(1-.88*search)*(1-.7*reload);
    const relaxed=g.aiming||g.trigger?0:hold;
    const cyclePose=sampleStride(p,relaxed),rise=-cyclePose.bounce*18;
    const forward=Math.cos(turn(p.a,p.heading)),strafe=Math.sin(turn(p.a,p.heading));
    const twist=gait*cyclePose.twist*(.256+.886*relaxed)*forward;
    const roll=gait*(cyclePose.roll*(.53+.62*relaxed)+.079*strafe);
    const weaponBob=gait*cyclePose.elevation*(.18+.88*relaxed);
    const lean=gait*(cyclePose.lean-(.077+.105*relaxed+.038*cyclePose.fast)*forward);
    const carry=gait*relaxed;
    const arc=smooth(.086,.762,swing),sweepAngle=lerp(1.35,-1.256,arc);
    root.position.set(p.x,0,p.z);
    const hipY=solveStance(hips,legs,p,motion,breath,slash,reload,dead,liu,search,cyclePose);
    // Turn at the waist, not at ground level. Torso rotation brings the
    // supporting shoulder forward, while eyes and muzzle keep their headings.
    upper.rotation.order='YXZ';
    upper.rotation.set(roll,-p.a+twist,lean-kneel*.296-.079*slash-.021+.024*kick-(g.dash?.164:0));
    upper.position.set(0,hipY,0).sub(V(0,WAIST,0).applyQuaternion(upper.quaternion));
    const stance=g.guard?0:dead?.066:attack?-.49*sweepAngle:-(w.pistol?.131:.411)+.096*hold+.066*reload;
    const cast=g.toss?Math.sin((1-g.toss.left/.52)*PI):0;
    chest.rotation.y=stance+.26*cast;joints.stance=chest.rotation.y;
    head.rotation.z=(display?.019:.034)-.173*reload-.123*kneel+.032*kick-.045*slash-lean*.781-.014*rise*gait;
    head.rotation.order='YXZ';
    head.rotation.y=-chest.rotation.y-.018-.764*twist+.024*Math.sin(p.pose)*gait+.078*reload-(attack?sweepAngle*.2:0);
    head.rotation.x=.009+Math.sin(clock*2.1)*.012-.59*roll;
    head.position.y=(liu?1.887:1.882)+breath*.17+.012*gait*rise;
    syncNeck();
    const key=[w.i,...w.mods].join('/');
    if(!weapon||weapon.key!==key){
      kit.clear();weapon=gunObject(w.i,w.mods,kit,false);weapon.g.scale.setScalar(w.pistol?1.14:w.i===1?.918:w.i===6?.814:.855)
    }
    kit.visible=!attack&&!dead&&!g.guard;tool.visible=attack&&!dead;
    if(shield)shield.pose(g.guard,g.skillFX||0);
    if(gadget)gadget.root.visible=!g.mission?.web;
    const {g:gun,mag,bolt,front,seat}=weapon;
    const drop=clamp(Math.min((t-.188)*5,(.806-t)*6.8),0,1);
    gun.rotation.order='YXZ';
    const rest=hold*(1-reload);
    gun.rotation.set(.014+reload*.644+.196*cast,.008+.532*reload+.454*swap+.529*rest,.023+motion*.086+.131*kick+.213*reload-.407*swap-.327*rest-.39*cast);
    if(w.pistol){
      gun.position.set(.814-.318*reload-.083*kick-.132*swap-.208*rest,1.603-.224*reload-.188*swap+.021*kick-.18*rest,.048)
    }else{
      const anchor=V(.015,1.547,liu?.33:.292).applyQuaternion(chest.quaternion);
      anchor.add(V(.118+.069*rest+.122*reload-.041*kick-.032*swap,-.014-.074*rest-.139*reload-.062*swap,-.082+.064*rest+.084*reload));
      const butt=[.615,.623,.615,0,.615,.627,.641,.588,.616,0][w.i];
      const buttY=w.i===1?-.141:w.i===8?-.124:w.i===6?-.101:-.084;
      gun.position.copy(anchor).sub(V(-butt,buttY,0).multiplyScalar(gun.scale.x).applyQuaternion(gun.quaternion))
    }
    // The weapon pivots from the firing side. IK then solves both hands
    // to the moving grip, preserving stock contact on the sights.
    if(gait){
      const anchor=V(w.pistol?-.093:-.45,0,0).multiplyScalar(gun.scale.x);
      const prev=anchor.clone().applyQuaternion(gun.quaternion);
      gun.rotation.x+=cyclePose.across*carry-.53*roll;
      gun.rotation.y+=carry*(.133-.49*cyclePose.elbow)-(1-relaxed)*twist;
      gun.rotation.z+=weaponBob-(1-relaxed)*lean;
      gun.position.add(prev.sub(anchor.applyQuaternion(gun.quaternion)));
      gun.position.y+=carry*(.018+cyclePose.lift*.717);
      gun.position.x+=carry*(cyclePose.reach*.76-.046);
      gun.position.z+=carry*cyclePose.across*.58
    }
    mag.position.set(seat-(w.pump?cycle*.14:drop*.076),w.pump?0:-drop*(w.pistol?.231:.349),w.pump?0:-drop*.073);
    mag.rotation.z=w.pump?0:drop*.231;
    if(bolt)bolt.position.x=-(w.pistol?kick*.062:cycle*.16);
    if(search){gun.rotation.y-=search*.516;gun.position.z+=search*.174;gun.position.y-=search*.091}
    gun.updateMatrix();
    if(attack){
      const a=sweepAngle;
      tool.position.set(.328+.304*Math.cos(a),1.284+Math.cos(swing*PI)*.21,.449*Math.sin(a));
      tool.rotation.order='YXZ';tool.rotation.set(0,-a,-1.419+.696*Math.cos(PI*swing));
      tool.updateMatrix()
    }
    placeHands(arms,chest,weapon,tool,liu,w,motion,attack,dead,t,cycle,search,clock,g.guard,g.toss);
    body.sync();
    shadow.scale.set(1.622+motion*.31,1.411,1);
    return weapon
  }

  return {root,rig,upper,head,body:body.mesh,chest,joints,stature,shield,gadget,pose,syncNeck,shadow,palm:()=>arms[0].hand.getWorldPosition(V()),tip:()=>weapon?.tip.getWorldPosition(V())}
}

;
// A single rigged Shiba. The geometry and four looping clips are compiled
// offline. Vertex skinning runs on the GPU, including the curling tail.
function shibaAsset(){
  return primitive('xiaoyuan-rig-v1',()=>{
    const data=shibaData,decode=(C,v)=>{
      const s=atob(v),bytes=new Uint8Array(s.length);
      for(let i=0;i<s.length;i++)bytes[i]=s.charCodeAt(i);
      return new C(bytes.buffer)
    };
    const geo=new T.BufferGeometry();
    const fur=[0xf58624,0x331d25,0xffeacc,0x251624,0xfff8e3,0x49212b];
    const c=decode(Uint8Array,data.colors),colors=new Float32Array(c.length*3);
    for(let i=0;i<c.length;i++)tint(fur[c[i]]).toArray(colors,3*i);
    geo.setAttribute('position',new T.BufferAttribute(Float32Array.from(decode(Int16Array,data.positions),x=>x/6500),3));
    geo.setAttribute('normal',new T.BufferAttribute(decode(Int8Array,data.normals),3,true));
    geo.setAttribute('color',new T.BufferAttribute(colors,3));
    geo.setAttribute('skinIndex',new T.BufferAttribute(decode(Uint8Array,data.joints),4));
    geo.setAttribute('skinWeight',new T.BufferAttribute(decode(Uint8Array,data.weights),4,true));
    geo.setIndex(new T.BufferAttribute(decode(Uint16Array,data.indices),1));
    const frames={};
    for(const [key,clip] of Object.entries(data.animations)){
      const tracks=clip.channels.map(([idx,n,b64])=>{
        const a=Float32Array.from(decode(Int16Array,b64),v=>v/(n===4?32760:8192));
        return {idx,n,a}
      });
      frames[key]={duration:clip.duration,steps:clip.steps,tracks}
    }
    return {geo,frames,base:data.bones}
  })
}
// Match the series fur in bind space. UVs are calculated before skinning,
// so a planted foot or a flexing thigh never slides through a world decal.
function puppyFur(tail=false,software=false){
  return primitive(tail?'xiaoyuan.tail':software?'xiaoyuan.legacy':'xiaoyuan.coat',()=>{
    const mat=new T.MeshLambertMaterial({map:actors.shiba,vertexColors:false,side:T.DoubleSide});
    mat.onBeforeCompile=s=>{
      const vary='varying vec3 restPup;\n';
      s.vertexShader=(software?'attribute vec3 pupBind;\n':'')+vary+s.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nrestPup='+(software?'pupBind':'position')+';');
      s.fragmentShader=vary+s.fragmentShader.replace('#include <map_fragment>',tail?[
        'vec3 p=restPup;',
        'vec2 spot=vec2(234.+p.z*186.,354.-p.y*165.);',
        'vec4 wool=texture2D(map,vec2(spot.x/1536.,1.-spot.y/1024.));',
        'vec3 white=mix(vec3(.98,.30,.043),vec3(1.,.79,.49),smoothstep(-.39,.19,p.y));',
        'diffuseColor.rgb=mix(white,wool.rgb,smoothstep(.44,.91,wool.a));'
      ].join('\n'):[
        'vec3 p=restPup;',
        'float v=min(891.,max(508.,935.-189.*p.y-19.*abs(p.x)));',
        'float u=clamp(335.+176.*p.z+18.*abs(p.x),123.,594.);',
        'float leg=1.-smoothstep(.66,1.21,p.y);',
        'u=mix(u,p.z>0.?clamp(533.+(p.z-.81)*151.,534.,627.):clamp(172.+(p.z+1.08)*141.,135.,218.),leg);',
        'vec4 wool=texture2D(map,vec2(u/1536.,1.-v/1024.));',
        'float bib=smoothstep(1.18,1.66,p.z)*smoothstep(.75,1.02,p.y);',
        'vec2 f=vec2(1260.+p.x*244.,clamp(956.-p.y*178.,706.,821.));',
        'vec4 down=texture2D(map,vec2(f.x/1536.,1.-f.y/1024.));',
        'wool=mix(wool,down,bib);',
        'vec3 spine=texture2D(map,vec2((302.+116.*p.z+32.*p.x)/1536.,1.-(544.+46.*abs(p.x)+31.*p.z)/1024.)).rgb;',
        'float clean=1.-smoothstep(1.91,2.28,p.y);',
        'clean*=1.-smoothstep(.02,.12,wool.g-wool.r);',
        'vec3 root=mix(vec3(.951,.358,.072),spine,1.-smoothstep(.012,.16,spine.g-spine.r));',
        'diffuseColor.rgb=mix(root,wool.rgb,clean*smoothstep(.62,.94,wool.a));',
        'float chest=smoothstep(1.17,1.54,p.z)*(1.-smoothstep(.26,.53,abs(p.x)+.088*cos(23.*p.y+p.x*9.)));',
        'float socks=1.-smoothstep(.51,.83,p.y-.062*sin(p.z*28.+p.x*11.));',
        'float belly=(1.-smoothstep(.64,.99,p.y))*(1.-smoothstep(.37,.74,abs(p.z-.04)));',
        'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.807,.595),.76*max(socks,max(belly,chest)));'
      ].join('\n')).replace('#include <opaque_fragment>',[
        'float shade=smoothstep(-.57,.77,dot(normal,normalize(vec3(-.41,.78,.39))));',
        'vec3 fur=diffuseColor.rgb*mix(vec3(.593,.54,.57),vec3(1.14,1.087,1.03),shade);',
        'outgoingLight=mix(outgoingLight,fur,.899);','#include <opaque_fragment>'
      ].join('\n'))
    };
    mat.customProgramCacheKey=()=>tail?'shiba-curl-1':software?'shiba-legacy-1':'shiba-coat-1';return mat
  })
}
function puppyFeatures(space){
  const head=group(space('Head'),0,2.733,1.674);
  const mat=figurePaint(),skull=makeSolidHead(head,4),face=skull.userData.surface;
  face.name='肉小圆 · 头部';
  face.rotation.y=-PI/2;
  face.scale.set(2.24,2.34,2.17);
  face.position.set(0,.048,.032);
  const plume=group(space('Tail1'),0,2.505,-.935);
  const tail=meshAt(plume,primitive('shiba-fur',()=>{
    const geo=new T.SphereGeometry(1,32,28);
    const p=geo.attributes.position;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(y,z);
      const r=1+.024*Math.sin(13*a)*(.5+.5*Math.cos(a*3));
      p.setXYZ(i,x*(1+.13*(1-x*x)),y*r,z*r)
    }
    geo.computeVertexNormals();return geo
  }),puppyFur(true));
  tail.scale.set(.627,.878,.872);tail.castShadow=true;
  const collar=group(space('Neck1'),0,1.861,1.247);
  collar.rotation.x=.448;
  const scarf=new Body();
  scarf.torus(0,.018,0,.683,.096,0x00748a,[PI/2,0,0],32);
  scarf.torus(0,.059,0,.692,.09,0x00c4ca,[PI/2,0,0],32);
  const bibPoint=(a,t)=>[Math.sin(a)*(.767-t*.065),.071-(.112+.6*Math.max(0,1-Math.abs(a)*.679))*t,
    Math.cos(a)*(.729+t*.099)+.05*Math.sin(3.14*t)];
  for(let i=-12;i<12;i++)for(let h=0;h<4;h++){
    const a=i*.129,k=h/4;
    scarf.quad(bibPoint(a,k),bibPoint(a,k+.25),bibPoint(a+.129,k+.25),bibPoint(a+.129,k),[0x01c6cc,0x0099ab,0x00adbb,0x00becb][h])
  }
  for(const s of [-1,1]){
    sweep(scarf,[[0,.137,-.716],[s*.399,.048,-.964],[s*.894,.126,-1.173]],
      t=>.011+.221*Math.sin(t*PI),0x00bec9,{n:11,rings:9,flat:.45})
  }
  scarf.ov(0,.098,-.713,.199,.168,.151,0x05959f,0,12);
  const pin=new Body();
  pin.tube(0,0,0,.206,.079,0xba6511,24,.202,[PI/2,0,0]);
  pin.torus(0,0,.048,.171,.032,0xffbd26,0,24);
  for(let i=0;i<10;i++){
    const pt=k=>[Math.sin(k*PI/5)*(k%2?.071:.148),Math.cos(k*PI/5)*(k%2?.071:.148),.077];
    pin.tri([0,0,.118],pt(i+1),pt(i),0xffea43)
  }
  pin.done(collar,mat).position.set(0,-.227,.84);
  scarf.done(collar,mat);
  return (t,run,bark,sniff)=>{
    head.rotation.x=.014-.172*bark+.153*sniff;
    head.rotation.z=.044*Math.sin(2.4*t)*(1.-run);
    plume.rotation.z=.132*Math.sin(7.4*t+.13);
  }
}
// Three's bone texture shader uses texelFetch. A WebGL 1 device can
// instead deform this one character in local space, even with no float
// texture support. Keep bind coordinates separate for the coat projection.
function shibaSoftwareMesh(geo){
  const shape=new T.BufferGeometry();
  shape.setIndex(geo.index);
  shape.setAttribute('pupBind',geo.attributes.position);
  for(const key of ['position','normal'])
    shape.setAttribute(key,new T.BufferAttribute(new Float32Array(geo.attributes.position.count*3),3).setUsage(T.DynamicDrawUsage));
  return new T.Mesh(shape,puppyFur(false,true))
}
function shibaSoftwarePose(shape,geo,bones,inverse,base){
  const local=bones.map(()=>new T.Matrix4()),skin=bones.map(()=>new T.Matrix4());
  const a=geo.attributes,pos=a.position.array,nrm=a.normal.array,index=a.skinIndex.array,w=a.skinWeight.array;
  const p=shape.attributes.position,n=shape.attributes.normal;
  return ()=>{
    for(let j=0;j<bones.length;j++){
      const b=bones[j],parent=base[j][1];
      local[j].compose(b.position,b.quaternion,b.scale);
      if(parent>=0)local[j].premultiply(local[parent]);
      skin[j].multiplyMatrices(local[j],inverse[j])
    }
    for(let i=0,k=0;i<pos.length;i+=3,k+=4){
      const x=pos[i],y=pos[i+1],z=pos[i+2],nx=nrm[i],ny=nrm[i+1],nz=nrm[i+2];
      let u=0,v=0,r=0,f=0,g=0,h=0;
      for(let j=k;j<k+4;j++){
        if(!w[j])continue;
        const t=w[j]/255,m=skin[index[j]].elements;
        u+=t*(x*m[0]+y*m[4]+z*m[8]+m[12]);f+=t*(nx*m[0]+ny*m[4]+nz*m[8]);
        v+=t*(x*m[1]+y*m[5]+z*m[9]+m[13]);g+=t*(nx*m[1]+ny*m[5]+nz*m[9]);
        r+=t*(x*m[2]+y*m[6]+z*m[10]+m[14]);h+=t*(nx*m[2]+ny*m[6]+nz*m[10])
      }
      p.array[i]=u;p.array[i+1]=v;p.array[i+2]=r;
      n.array[i]=f/127;n.array[i+1]=g/127;n.array[i+2]=h/127
    }
    p.needsUpdate=n.needsUpdate=true
  }
}
function makeDog(parent,renderer){
  const root=group(parent),rig=group(root),{geo,frames,base}=shibaAsset();
  const shadow=blob(root,.022,0,1.32,.707);
  const software=renderer?.capabilities.isWebGL2===false;
  const mesh=software?shibaSoftwareMesh(geo):new T.SkinnedMesh(geo,puppyFur());
  mesh.name='肉小圆';mesh.frustumCulled=false;mesh.castShadow=true;
  rig.position.set(-.103,.009,0);rig.rotation.y=PI/2;
  rig.scale.set(.351,.258,.29);rig.add(mesh);
  const bones=base.map(([name,parent,p,q])=>{
    const b=new T.Bone();b.name=name;b.position.fromArray(p);b.quaternion.fromArray(q);return b
  });
  const inverse=base.map(([,p,a,b,im])=>new T.Matrix4().fromArray(im));
  base.forEach(([,p],i)=>(p<0?mesh:bones[p]).add(bones[i]));
  const deform=software?shibaSoftwarePose(mesh.geometry,geo,bones,inverse,base):null;
  if(!software)mesh.bind(new T.Skeleton(bones,inverse),new T.Matrix4());
  const space=name=>{
    const i=bones.findIndex(b=>b.name===name),slot=group(bones[i]);
    inverse[i].decompose(slot.position,slot.quaternion,slot.scale);return slot
  };
  // Curves store joint transforms, so eye highlights and the kerchief can
  // follow their own anchors during turns, sniffing and full extension.
  const qa=new T.Quaternion(),qb=new T.Quaternion(),pa=V(),pb=V();
  function clip(name,t,weight){
    if(weight<.0001)return;
    const {steps,tracks}=frames[name];
    const u=(t-Math.floor(t))*steps,i=Math.floor(u),k=u-i;
    for(const {idx,n,a} of tracks){
      const b=bones[idx];
      if(n===4){
        qa.fromArray(a,4*i);qb.fromArray(a,4*i+4);
        b.quaternion.slerp(qa.slerp(qb,k).normalize(),weight)
      }else{
        pa.fromArray(a,3*i);pb.fromArray(a,3*i+3);
        b.position.lerp(pa.lerp(pb,k),weight)
      }
    }
  }
  const expression=puppyFeatures(space);
  let intent=0,lastTime=-10;
  function pose(d,t,y=0,scale=1){
    root.visible=true;root.position.set(d.x,y,d.z);root.rotation.y=-d.a;root.scale.setScalar(scale);
    const speed=d.v||0,phase=(d.phase||0)/TAU;
    const bark=d.anim>0?Math.max(0,Math.sin((1.74-d.anim)*14.9)):0;
    const dt=t-lastTime;lastTime=t;
    const target=d.sniff&&speed<.88&&!d.anim?1:0;
    intent=lerp(intent,target,dt<0||dt>.21?1:1-Math.exp(-dt*7));
    for(let i=0;i<base.length;i++){
      bones[i].position.fromArray(base[i][2]);bones[i].quaternion.fromArray(base[i][3])
    }
    const stride=smooth(.06,1.5,speed),running=smooth(2.1,3.8,speed);
    clip('Idle',t/frames.Idle.duration,1-stride);
    clip('Idle_2_HeadLow',t/frames.Idle_2_HeadLow.duration,intent);
    clip('Walk',phase,stride*(1-running));clip('Gallop',phase,running);
    bones[6].rotateX(.182*bark-.103*intent);bones[7].rotateX(.143*bark);
    bones[31].rotateY((.18+.075*running)*Math.sin(t*8.3));
    expression(t,running,bark,intent);
    if(deform)deform();
    shadow.scale.x=1.14+.197*running
  }
  return {root,rig,mesh,pose,face:rig.getObjectByName('肉小圆 · 头部')}
}

function makeShield(parent){
  const root=group(parent),plate=new Body(),rails=new Body(),hinges=[];
  const face=0x334858,steel=0x203441,rim=0xe57f23;
  plate.box(0,-.162,0,.115,1.29,1.004,steel,0,.052)
    .box(.045,-.185,0,.067,1.139,.901,face,0,.03)
    .box(.02,.702,0,.118,.159,1.035,face,0,.046)
    .box(.084,.699,0,.015,.05,.912,rim)
    .box(.087,-.706,0,.015,.052,.9,rim)
    .box(.015,.543,0,.02,.194,.806,0x547786,0,.003);
  for(const dir of [-1,1]){
    plate.box(.015,.551,.457*dir,.129,.246,.134,steel,0,.022)
      .box(.023,0,.502*dir,.148,1.548,.043,0x819095,0,.013);
    plate.rod([-.12,-.035,dir*.294],[-.12,.314,dir*.294],.031,0x261e21);
    for(const h of [-.035,.314])plate.rod([-.127,h,.294*dir],[0,h,.294*dir],.024,0x485e6f);
    for(const y of [-.584,-.102,.331]){
      plate.tube(.096,y,.368*dir,.029,.014,0xb4b9b3,8,.029,[0,0,PI/2])
    }
    const joint=group(root,0,-.034,dir*.513);hinges.push({joint,dir});
    const wing=new Body();
    wing.box(0,0,.293*dir,.088,1.441,.574,face,0,.03)
      .box(.043,-.061,.306*dir,.05,1.226,.448,steel,0,.023)
      .box(.04,-.017,.557*dir,.092,1.356,.061,rim,0,.022)
      .box(.063,.456,.307*dir,.024,.298,.331,0x4d6770,0,.011);
    for(let i=0;i<3;i++)wing.box(.083,-.4+i*.175,.307*dir,.012,.082,.396,rim,[-dir*.263,0,0],.004);
    // These are the visible faces of the folded plates on his back.
    wing.box(-.049,-.026,dir*.285,.031,1.18,.415,steel,0,.014)
      .box(-.067,.297,dir*.282,.035,.45,.325,0x415767,0,.012)
      .box(-.088,.347,dir*.282,.009,.071,.268,0xffba50,[-dir*.327,0,0])
      .box(-.088,.197,dir*.282,.009,.071,.268,0xde7921,[-dir*.327,0,0]);
    for(const h of [-.494,-.377,-.26])wing.box(-.072,h,dir*.281,.019,.052,.258,0x6a7880,0,.009);
    for(const h of [-.562,.569]){
      wing.box(-.058,h,dir*.04,.082,.143,.184,0x8d9993,0,.023);
      wing.tube(-.101,h,.047*dir,.036,.015,0x253644,8,.036,[0,0,PI/2])
    }
    wing.done(joint,figurePaint())
  }
  for(let i=0;i<2;i++)for(const dir of [-1,1])
    plate.box(.096,.144-.234*i,dir*.122,.037,.093,.306,i?rim:0xffd36e,[dir*.522,0,0],.011);
  plate.done(root,figurePaint());
  rails.box(.078,.547,0,.01,.028,.667,0x80f6fa);rails.done(root,SHINE,false);
  function pose(guard,burst){
    if(guard){
      const t=smooth(0,.2,.42-burst);
      root.position.set(.693-.048*guard.hit/.22,1.108,.005);
      root.rotation.set(0,0,.037+guard.hit*.38);
      root.scale.set(.956,.87+.13*t,1);
      for(const {joint,dir} of hinges)joint.rotation.y=dir*lerp(2.72,.292,t)
    }else{
      root.position.set(-.285,1.275,0);root.rotation.set(0,PI,-.061);root.scale.set(.54,.505,.633);
      for(const {joint,dir} of hinges)joint.rotation.y=dir*2.763
    }
  }
  pose(null,0);return {root,pose}
}
function makeSpider(parent,packed=false){
  const root=group(parent),b=new Body(),lamp=new Body();
  b.ov(0,.196,0,.264,.143,.211,0x1f1b36,0,16);
  b.ov(-.023,.24,0,.218,.138,.174,0x8542be,0,18);
  b.ov(.151,.212,0,.12,.095,.15,0x392846,0,16);
  b.torus(-.052,.371,0,.076,.021,0x341b58,[PI/2,0,0]);
  lamp.tube(-.054,.367,0,.063,.024,0x76fffa,12);
  for(const sign of [-1,1]){
    lamp.ov(.256,.229,.064*sign,.027,.029,.036,0x6dfff2,0,10);
    for(let i=0;i<4;i++){
      const x=(i-1.5)*.135,a=[x*.73,.191,.139*sign],k=[x*1.49,.321,sign*(.346-.073*Math.abs(i-1.5))];
      b.rod(a,k,.036,0xb281ca,.031).ov(...k,.049,.046,.046,0x302745);
      b.rod(k,[x*1.96,.02,sign*(.51-.104*Math.abs(i-1.5))],.044,0x442e60,.012);
      lamp.ov(k[0]+.008,k[1]+.026,k[2],.024,.014,.022,0xed8df9);
    }
  }
  b.done(root,figurePaint());lamp.done(root,SHINE,false);
  if(packed){root.position.set(-.203,1.363,0);root.rotation.z=PI/2;root.scale.setScalar(.698)}
  else root.visible=false;
  return {root}
}
class FieldKit{
  constructor(parent){this.parent=parent;this.dog=null;this.bot=null;this.net=null}
  draw(g,v,end){
    if(this.dog)this.dog.root.visible=false;
    if(this.bot)this.bot.root.visible=false;
    if(this.net)this.net.mesh.visible=false;
    const d=g.dog,web=g.web;
    if(d&&g.revealed(d)){
      this.dog??=makeDog(this.parent,v.r);
      const t=clamp(end/.86,0,1);
      const q=v.map.craft.root;
      const dest=t?V(-.73,.88,0).applyQuaternion(q.quaternion).add(q.position):null;
      const state=dest?{...d,x:lerp(d.x,dest.x,t),z:lerp(d.z,dest.z,t)}:{...d};
      state.sniff=!!g.support.risk;
      this.dog.pose(state,g.time,dest?t*dest.y+Math.sin(t*PI)*.61:0,1.25-.56*t);
      this.dog.root.visible=t<.99
    }
    if(web&&g.revealed(web)&&!end){
      if(web.age>web.flight){
        this.net??=new SpiderNet(this.parent);
        this.net.show(g,web)
      }
      this.bot??=makeSpider(this.parent);
      const q=this.bot.root,k=Math.min(1,web.age/web.flight);
      q.visible=true;q.scale.setScalar(1.13);q.rotation.set(0,-web.a+Math.sin(web.age*2)*.19,k<1?-.47*PI*(1-k):0);
      q.position.set(lerp(web.fromX,web.x,k),1.31*(1-k)+1.31*Math.sin(k*PI)+.011,lerp(web.fromZ,web.z,k))
    }
  }
}

// Project the web onto the floor once per deployment. Its mesh stops at the
// same solids checked by the slow effect, including shelves and door jambs.
class SpiderNet{
  constructor(parent){
    this.n=96;
    const geo=new T.BufferGeometry(),points=new T.BufferAttribute(new Float32Array((this.n+1)*3),3);
    const ix=[];
    for(let i=0;i<this.n;i++)ix.push(0,i+1,(i+1)%this.n+1);
    geo.setAttribute('position',points);geo.setIndex(ix);
    this.coords=points;
    this.material=new T.ShaderMaterial({
      uniforms:{age:{value:0},span:{value:0},fade:{value:0}},transparent:true,depthWrite:false,side:T.DoubleSide,
      vertexShader:`varying vec2 offset;
        void main(){
          offset=position.xz;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader:`varying vec2 offset;
      uniform float age,span,fade;
      void main(){
        float r=length(offset),k=r/span;
        float angle=atan(offset.y,offset.x)*1.909859;
        float sector=abs(fract(angle+.5)-.5);
        float edge=abs(k-1.);
        float spoke=(1.-smoothstep(.013,.052,sector*r))*.78;
        float arc=abs(fract(k*4.+.21*sin(3.14159*sector)*k+.5)-.5);
        float strand=1.-smoothstep(.012,.056,arc);
        float border=1.-smoothstep(.006,.024,edge);
        float p=fract(age*.65-k+.03);
        float beam=1.-smoothstep(.0,.079,abs(p-.052));
        float junction=spoke*strand;
        float alpha=(.14+.11*beam+.36*strand+.54*border+spoke*(.39+.52*beam)+.2*junction)*fade;
        vec3 color=mix(vec3(.35,.085,.85),vec3(.79,.53,1.),strand+border);
        color=mix(color,vec3(.28,1.,.91),clamp(beam*spoke*1.62+junction,0.,1.));
        gl_FragColor=vec4(color,min(1.,alpha));
        #include <colorspace_fragment>
      }`
    });
    this.mesh=meshAt(parent,geo,this.material);this.mesh.frustumCulled=false
  }
  show(g,w){
    if(this.owner!==w){
      this.mesh.position.set(w.x,.067,w.z);
      for(let j=0;j<this.n;j++){
        const a=j*TAU/this.n,x=Math.cos(a),z=Math.sin(a),r=g.island.ray(w.x,w.z,x,z,w.r,.018);
        this.coords.setXYZ(j+1,x*r,0,z*r)
      }
      this.coords.needsUpdate=true;this.owner=w
    }
    this.mesh.visible=true;
    const u=this.material.uniforms;
    u.age.value=w.age-w.flight;u.fade.value=clamp(w.time*1.9,0,1);u.span.value=w.r;
    this.mesh.scale.setScalar(.1+.9*smooth(0,.28,u.age.value))
  }
}


;
// Only infected use the lightweight directional head pool.
const actors={foes:[],heads:[],ready:false};
function atlasPiece(texture,atlasW,atlasH,left,top,right,bottom){
  const g=new T.PlaneGeometry(1,1,14,14),{uv,position:p}=g.attributes;
  for(let i=0;i<uv.count;i++){
    const x=uv.getX(i),y=uv.getY(i),dx=x-.5,dy=y-.5;
    uv.setXY(i,lerp(left,right,x)/atlasW,1-lerp(bottom,top,y)/atlasH);
    p.setXYZ(i,dx*(right-left)/(bottom-top),dy,.32*Math.sqrt(Math.max(.01,1-3.97*(dx*dx+dy*dy)))-.057)
  }
  g.computeVertexNormals();return g
}
function headMaterial(tex){
  return new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,alphaTest:.48})
}
const crewResources=['roy','liu','jiu','yun','dog','cai'];
function installInfected(inf){
  if(actors.ready)return;
  const im=headMaterial(inf);
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){
    actors.foes.push({geo:atlasPiece(inf,1254,1254,[13,416,834][i],[3,378,790][j],[411,821,1243][i],[376,790,1236][j]),m:im})
  }
  actors.ready=true
}
function installActor(id,face,cap,mesh,body,coat,detail){
  if(actors.heads[id])return;
  const geometry=id===4?null:readTorso(body);
  actors.heads[id]={face,cap,mesh,body:geometry,coat,detail};
  if(id===4)actors.shiba=coat
}
class PortraitRig{
  constructor(scene){
    this.root=group(scene);this.pool=[];this.n=0;
  }
  place(part,camera,center,size,flip,twist=0){
    let m=this.pool[this.n];
    if(!m){
      m=meshAt(this.root,part.geo,part.m);m.castShadow=true;
      this.pool.push(m)
    }
    m.geometry=part.geo;m.material=part.m;m.visible=true;
    m.position.copy(center);m.quaternion.copy(camera.quaternion);m.rotateZ(twist);
    m.scale.set(size*(flip?-1:1),size,size);this.n++
  }
  update(view,g){
    this.n=0;
    const camera=view.camera;
    for(const q of view.crowd.heads){
      const f=q.e.a+view.yaw,dx=Math.cos(f),dz=Math.sin(f);
      this.place(actors.foes[q.e.k*3+(dz>.44?0:dz<-.45?2:1)],camera,q.loc,q.scale,dx<0,q.tilt*(dx<0?1:-1))
    }
    for(let j=this.n;j<this.pool.length;j++)this.pool[j].visible=false
  }
}


;
// Local coordinates face +X. The hips travel independently of the aiming rig.
// Each enemy type shares six instanced body parts. The four clothing variants are
// tinted per instance. This caps draw calls even when a horde crowds the camera.
function zombieParts(k,marshal=false){
  const brute=k===2,runner=k===1,skin=brute?0x759a7f:runner?0x92be74:0x7dc6ae,hair=0x263836;
  const v=brute?1.21:runner?.9:1,clothes=marshal?0x244161:brute?0xe08829:runner?0xe05a4a:0x70c1be;
  const body=new Body(),leg=new Body(),arm=new Body();
  const w=brute?.435:runner?.263:.307;
  body.tube(0,1.06,0,w*.83,.65,clothes,8,w)
    .tube(0,.767,0,w*.86,.174,0x3b3942,8,w*.87)
    .tube(.08,1.415,0,.14,.19,skin,7);
  body.box(w*.84,1.124,0,.041,.486,.171,0xf4d2a8,[0,0,-.12]);
  if(marshal){
    body.tube(0,1.088,0,w+.006,.393,0x162b42,9,w+.04);
    body.box(.252,1.14,.111,.116,.145,.133,0xf1bd58,0,.03);
    body.box(-.281,1.149,0,.092,.262,.468,0x152332);
    body.box(-.331,1.164,0,.021,.089,.342,0xf0e4c4);
    for(const side of [-1,1]){
      body.box(-.046,1.386,side*.254,.22,.095,.175,0x121c28);
      body.box(-.041,1.436,side*.246,.079,.023,.162,0xefc060)
    }
    body.tube(.188,2.087,0,.461,.171,0x1d3454,11,.534);
    body.tube(.186,2.016,0,.482,.051,0xdcb061,11);
    body.ov(.508,2.02,0,.367,.048,.467,0x172532,0,9);
    body.box(.677,2.13,0,.066,.144,.111,0xe8c169)
  }
  if(brute){
    body.tube(0,1.136,0,w,.104,0xffe680,8,w*1.04);
    body.tube(0,1.018,0,w,.19,0x34363b,8,w);
    body.box(-.361,1.16,0,.181,.359,.436,0x4c5148,0,.043)
  }
  for(const s of [-1,1]){
    body.rod([.107,1.338,s*w*.81],[.234,1.04,s*.134],.047,brute?0xffe480:0xf0d088,.024);
    if(!brute){
      body.box(-.097,1.06,.246*s,.141,.092,.022,0xf2b65b,[0,0,.44]);
      body.box(.126,.922,.171*s,.144,.066,.041,0xedb766,[0,0,.66]);
    }
  }
  leg.tube(.01,-.195,0,.126,.36,0x43435a,7,.145)
    .rod([.021,-.29,0],[-.037,-.677,0],.101,skin,.078,7)
    .box(.039,-.685,0,.352,.159,.208,0x3c3840,0,.039)
    .box(.039,-.757,0,.357,.033,.219,0x968976);
  const muscle=brute?.183:.113;
  arm.rod([0,0,0],[.29,-.19,0],muscle*1.24,clothes,muscle,8);
  arm.rod([.27,-.175,0],[.667,-.023,0],muscle,skin,muscle*.73,7);
  arm.ov(.696,-.04,0,.13,muscle*.94,muscle*.88,skin,0,7);
  for(let j=-1;j<=1;j++)arm.rod([.732,-.03,.039*j],[.852,-.122,.061*j],.028,skin,.017,5);
  return {v,body:body.geo(),leg:leg.geo(),arm:arm.geo()}
}
class HordeView{
  constructor(parent){
    this.root=group(parent);this.dummy=new T.Object3D();this.matrix=new T.Matrix4();
    this.sets=[0,1,2,0,1].map((k,i)=>{
      const q=zombieParts(k,i>2);
      const obj=(geo,mat,count)=>{
        const m=new T.InstancedMesh(geo,mat,count);
        m.count=0;m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;
        m.castShadow=m.receiveShadow=geo!==unitPlane;
        this.root.add(m);return m
      };
      const kinds=[obj(q.body,PLAIN,100),obj(q.leg,PLAIN,200),obj(q.arm,PLAIN,200),obj(unitPlane,shadeMat,100)];
      return {kinds,v:q.v}
    });
    this.workers=[];this.visibleWorkers=0;
    this.heads=[];this.corpse=[];this.color=new T.Color();this.base=new T.Object3D();
  }
  add(e,fall=0,when=0){
    if(e.k===ANCHOR){
      this.officer??=new AnchorRig(this.root);
      this.officer.pose(e,when,fall,this.basis);return
    }
    if(e.k===3){
      const j=this.visibleWorkers++,m=this.workers[j]??=new HarbourWorker(this.root);
      m.pose(e,when,fall,this.basis);return
    }
    const {kinds,v}=this.sets[e.officer?e.k+3:e.k],p=this.dummy,base=this.base,motion=clamp(e.v*.52,0,1),s=fall;
    if(kinds[0].count>=100)return;
    const zoom=v*(1-s**3*.91),wind=e.windup/e.wind,bob=Math.abs(Math.sin(e.phase))*.079*motion;
    base.position.set(e.x,bob+Math.sin(s*PI)*.23,e.z);
    base.rotation.order='YXZ';base.rotation.set(Math.sin(e.phase)*motion*.105,-e.a,s*1.54+(e.hitFx>0?.166:0)+(e.stun?.15:0));
    base.scale.setScalar(zoom);base.updateMatrix();
    let c=this.color.setHex((e.k||e.officer)?0xffffff:[0xffffff,0xffebc1,0xddeaff,0xddffcf][e.variant]);
    if(e.hitFx>0&&!fall)c.setRGB(2.4,1.49,1.42);
    if(e.prep>0)c.setRGB(1.8,.64,.47);
    if(e.stun>0)c.setRGB(.48,.91,1.38);
    const part=(idx,x,y,z,rx,ry,rz,scaleZ=1)=>{
      const m=kinds[idx];
      p.position.set(x,y,z);p.rotation.set(rx,ry,rz);p.scale.set(1,1,scaleZ);p.updateMatrix();
      this.matrix.multiplyMatrices(base.matrix,p.matrix);
      m.setMatrixAt(m.count,this.matrix);m.setColorAt(m.count++,c);
    };
    const tilt=e.charge?-.376:e.prep?.128:e.stun?-.18:-.058*motion-Math.sin(when*2+e.phase)*.03;
    const loc=V(e.k===2?.102:.232,1.758,0).applyAxisAngle(V(0,0,1),tilt).applyMatrix4(base.matrix);
    this.heads.push({e,loc,scale:(e.k===2?1.056:.987)*zoom,tilt:fall*1.35+(e.hitFx>0?.12:0)+.057*Math.sin(e.phase)});
    part(0,0,0,0,0,0,tilt);
    for(const sign of [-1,1]){
      const stride=Math.sin(e.phase)*sign*motion;
      part(1,0,.77,sign*.144,0,0,stride*.594-.056);
      part(2,.047,1.332,sign*(e.k===2?.39:.273),0,-sign*(e.stun?.82:.171),e.stun?-1.24:wind?.32+wind*.85:e.prep?.73:e.charge?.04:.075-stride*.293+(e.k===1?-.244:0))
    }
    const sh=kinds[3];p.rotation.set(-PI/2,0,0);p.scale.set(1.71*zoom,1.28*zoom,1);p.position.set(e.x,.027,e.z);p.updateMatrix();
    sh.setMatrixAt(sh.count++,p.matrix)
  }
  update(g,view,dt){
    this.visibleWorkers=0;this.basis=view.basis;
    if(this.officer)this.officer.root.visible=false;
    this.heads.length=0;
    for(const a of this.sets)for(const m of a.kinds)m.count=0;
    for(const e of g.enemies)if(view.near(e.x,e.z,3)&&g.revealed(e))this.add(e,0,g.time);
    for(const dead of this.corpse){
      const max=dead.e.k===ANCHOR?1.27:.55;
      dead.t+=dt;if(dead.t<max&&g.revealed(dead.e))this.add(dead.e,dead.t/max,g.time)
    }
    this.corpse=this.corpse.filter(a=>a.t<(a.e.k===ANCHOR?1.27:.55));
    for(let i=this.visibleWorkers;i<this.workers.length;i++)this.workers[i].root.visible=false;
    for(const q of this.sets)for(const m of q.kinds){
      m.visible=!!m.count;
      if(m.count){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
    }
  }
}

// The harbour worker has a completely opaque 3D silhouette. There is no
// facing sprite or view-dependent atlas. Share her sculpt between all rooms.
let harbourParts;
function harbourSculpt(){
  const coat=0xe6a345,ink=0x222d46,boots=0x253449,aqua=0x74b7b3,shade=0x46838a;
  const hair=0x202844,glint=0x374767,bone=0xcdedcf,hem=0x853e43;
  const crown=new Body(),eyes=new Body(),lid=new Body(),rain=new Body(),bib=new Body(),dress=new Body();
  sculptPart(crown,[
   [-.395,.037,.062,.207,shade],[-.374,.141,.173,.151,0x68aba6],
   [-.32,.246,.251,.088,aqua],[-.247,.314,.344,.049,0x86c3b9],
   [-.179,.362,.396,.022,0xa1ccbf],[-.093,.39,.425,.009,0x9ecdbb],
   [.002,.4,.432,.004,0x79a7a4],[.088,.412,.435,0,0x649a9c],
   [.21,.401,.412,-.008,aqua],[.321,.328,.35,-.016,0x69908c],
   [.38,.158,.191,-.017,shade],[.413,.021,.02,0,shade]
  ],34);
  // Cropped indigo hair follows the dome and breaks into wet, tapered locks.
  crown.ov(-.115,.139,0,.48,.441,.507,hair,0,26);
  crown.ov(-.165,-.031,0,.373,.408,.449,0x17233b,0,24);
  for(let i=0;i<19;i++){
    const t=i/18,a=.166*PI+1.668*PI*t,s=Math.sin(a),c=Math.cos(a);
    const end=.363+.144*Math.sin(t*PI)+.066*Math.cos(i*1.825);
    const points=[[.014,.526,-.048],[.355*c-.119,.398,.369*s],
      [.48*c-.096,.168,.486*s],[.484*c-.075,-.118,.489*s],
      [.402*c-.115+Math.cos(i)*.035,-end,.43*s+.023*Math.sin(i*4)]];
    if(c>.5)for(const [j,row] of points.entries())if(j>0)row[2]+=Math.sign(s)*.099;
    sweep(crown,points,f=>(.04+.075*Math.sin(Math.pow(f,.97)*PI))*(1-.967*smooth(.76,1,f)),hair,{
      axis:[c,.02,s],flat:.57,rings:8,n:13,paint:(f,u,v)=>mix(i%2?0x171f35:0x202440,glint,clamp(u*(.7+.27*Math.sin(4*f))*(.57+.3*Math.cos(f*14+i*.37)),0,.96))
    })
  }
  for(const side of [-1,1]){
    for(let i=0;i<4;i++){
      const u=i/3,dir=side*(.095+u*.277),x=.446-.143*u*u;
      sweep(crown,[[-.027,.53,-.117],[.232,.491,dir*.63-.066],[x-.066,.327,dir-.037],[x,.196-.03*u,dir],
        [x+.04,.126-.26*u**3-(side>0?.059:0),dir+.045*side]],f=>(.064+.05*Math.sin(f*PI))*(1-.987*smooth(.56,1,f)),i%2?0x272d4d:hair,
        {axis:[.55,1,0],flat:.544,rings:9,n:13,paint:(f,u,v,j)=>mix(0x151d36,glint,(.42+.43*u)*(.58+.36*Math.cos(f*12)))})
    }
    const s=side;
    crown.ov(.002,-.13,s*.423,.089,.118,.052,0x80aba8,0,12);
    crown.ov(.027,-.13,s*.452,.057,.082,.031,shade);
    crown.ov(.018,-.248,s*.457,.024,.036,.024,0xe5a458);
    // Ink lash, shadowed sockets and tear trails, separately posed lids.
    const a=[s*.057,-s*.413,-.081];
    crown.ov(.347,-.068,s*.179,.049,.134,.144,0x49717b,a,16);
    eyes.ov(.359,-.048,s*.177,.057,.104,.146,0x221731,a,18);
    eyes.ov(.378,-.053,s*.175,.052,.084,.114,0x572136,a,16);
    eyes.ov(.414,-.048,s*.161,.035,.071,.069,0xe83430,a,14);
    eyes.ov(.436,-.042,s*.155,.027,.046,.04,0xff970e,a,12);
    eyes.ov(.458,-.027,s*.159,.012,.024,.018,0xffef90);
    lid.ov(.386,-.068,s*.173,.021,.013,.122,0x29283c,[s*-.17,-s*.4,0],12);
    for(let j=0;j<3;j++){
      const z=.233+.025*j;
      eyes.rod([.41-.019*j,.006,s*z],[.403-.024*j,.048-.007*j,s*(z+.056)],.012,hair,.004,6)
    }
    sweep(crown,[[.41,.106,s*.055],[.377,.087,s*.156],[.301,.067,s*.271]],f=>.011+.018*Math.sin(f*PI),hair,{n:7,rings:6});
    sweep(crown,[[.367,-.112,s*.19],[.344,-.158,s*.204],[.295,-.239,s*.215]],f=>.021-f*.01,shade,{n:6,rings:6});
    rain.ov(.36,-.144,s*.202,.019,.047,.014,0xc4faff,[0,0,-.453]);
    rain.ov(.323,-.219,s*.214,.023,.034,.023,0x8adeec);
  }
  crown.ov(.406,-.142,0,.041,.039,.056,0x75aaa3);
  crown.ov(.359,-.259,0,.042,.074,.098,0x311a30,[0,0,-.27],14);
  crown.ov(.389,-.277,0,.013,.025,.053,hem,[0,0,-.26]);
  for(let j=-2;j<=2;j++)crown.rod([.401,-.211,.03*j],[.403,-.239-.02*(j%2),.029*j],.017,bone,.005,7);
  for(let j=0;j<2;j++){
    const color=j?0xed733a:0xffca66;
    sweep(crown,[[.391,.335-.064*j,.31],[.334,.31-.071*j,.398],[.272,.27-.077*j,.475],[.203,.21-.068*j,.51]],
      f=>.017+.003*Math.sin(f*PI),color,{n:7,rings:7});
    crown.ov(.388,.333-.064*j,.312,.019,.017,.019,0xfce0a3,0,8)
  }
  // Separate wet locks curve across the crown. From the overhead camera
  // the two amber grips and a broken parting should survive minification.
  for(let i=-2;i<=2;i++){
    const z=i*.061;
    sweep(crown,[[.014,.569,z-.026],[-.205,.598,z-.044],[-.381,.513,z-.003],[-.525,.347,z+.083],[-.591,.19,z+.146]],
      f=>(.012+.033*Math.sin(f*PI))*(1-.964*smooth(.68,1,f)),i%2?0x212e49:0x2b3757,{axis:[0,1,0],flat:.49,n:8,rings:10})
  }
  // Rusted clips, sail collar, whistle and a salt-stained rain jacket.
  sculptPart(bib,[[-.032,.225,.238,0,ink],[.097,.199,.221,0,0xa76639],
    [.202,.162,.216,.005,0xb76c3d],[.386,.216,.274,.008,coat],[.498,.198,.274,0,coat],
    [.55,.17,.256,0,0xffc864],[.611,.156,.164,0,0xb56b3b],[.643,.094,.13,0,ink]],22);
  bib.ov(-.136,.53,0,.161,.163,.325,0xb8723c);
  bib.ov(-.119,.586,0,.157,.116,.31,coat);
  bib.tube(.032,.655,0,.109,.22,shade,14);
  bib.torus(.021,.587,0,.18,.056,0x223246,[PI/2,0,0],22);
  bib.box(.195,.295,0,.036,.463,.026,0x514137,[0,0,-.014]);
  for(const s of [-1,1]){
    bib.rod([.111,.568,.217*s],[.231,.417,.014*s],.044,0x263f53,.023);
    bib.box(.154,.214,.134*s,.066,.121,.118,0xb87737,[0,-s*.5,0],.016);
    bib.box(.167,.263,.132*s,.064,.058,.124,coat,[0,-s*.5,0],.011);
    for(const y of [.37,.323])bib.rod([-.074,y,.254*s],[.165,y,s*.172],.02,0xf1dcac,.02);
  }
  bib.ov(.252,.413,.005,.04,.057,.053,0xb2353a);
  bib.box(.203,.453,-.143,.041,.065,.128,0x335c65,[0,.37,.003],.009);
  bib.box(.223,.463,-.142,.023,.022,.068,0xe6f3c6,[0,.37,0]);
  sculptPart(dress,[[-.31,.274,.353,0,ink],[-.282,.277,.352,0,0x547581],[-.267,.274,.35,0,ink],[-.122,.232,.295,0,0x273655],[.05,.217,.258,0,ink],[.12,.195,.24,0,0x26334f]],22);
  for(let i=0;i<14;i++){
    const a=i*TAU/14,c=Math.cos(a),s=Math.sin(a);
    dress.tri([c*.254+.066*s,-.25,s*.34-.073*c],[c*.254-.074*s,-.25,s*.34+.073*c],[c*.288,-.346-.102*(i%4===0),s*.375],0x273753);
  }

  // Long bones are unit segments in Y; their matrices span solved endpoints.
  const upper=new Body(),fore=new Body(),hand=new Body(),thigh=new Body(),calf=new Body(),boot=new Body();
  upper.ov(0,-.375,0,.133,.34,.133,coat);
  upper.tube(0,-.034,0,.136,.811,coat,12,.112);
  upper.tube(0,.147,0,.132,.123,0xeee2be,12,.128);
  upper.tube(0,.378,0,.122,.157,0x3c5362,12,.118);
  upper.ov(0,.469,0,.1,.25,.104,0x9c7041);
  fore.tube(0,-.067,0,.104,.92,0xd7843c,12,.07);
  fore.tube(0,.364,0,.09,.151,ink,12,.083);
  fore.ov(0,.464,0,.067,.159,.081,shade);
  hand.ov(0,.05,0,.059,.12,.079,0x82b8b0);
  for(let j=0;j<4;j++){
    const a=(j-1.5)*.036,y=.185+.024*Math.sin(j*1.23);
    hand.rod([0,.095,a],[.021,y,a*1.23],.023,aqua,.019);
    hand.rod([.021,y,a*1.23],[-.016,y+.079,a*1.42],.021,0x79a797,.004)
  }
  hand.rod([-.006,.038,-.049],[-.049,.117,-.085],.038,aqua,.022,7);
  thigh.tube(0,0,0,.135,1,0x24485c,12,.1);thigh.ov(0,.462,0,.107,.279,.1,0x508187);
  calf.tube(0,0,0,.105,1.01,0x5f9992,12,.078);
  calf.ov(0,-.475,0,.113,.258,.113,0x6ca09a,0,12);
  calf.tube(0,.212,0,.118,.573,boots,12,.097);
  calf.tube(0,-.084,0,.125,.13,0xd48c46,12,.125);
  boot.ov(.033,-.024,0,.183,.116,.116,boots,0,14);
  boot.box(.037,-.103,0,.367,.063,.233,0x19283b,0,.029);
  boot.ov(.136,-.023,0,.103,.076,.117,0x31455a,0,12);
  const make=(b)=>b.geo();
  return {head:make(crown),eyes:make(eyes),lid:make(lid),rain:make(rain),bib:make(bib),dress:make(dress),
    upper:make(upper),fore:make(fore),hand:make(hand),thigh:make(thigh),calf:make(calf),shoe:make(boot)}
}
class HarbourWorker{
  constructor(parent){
    const geo=harbourParts??=harbourSculpt();
    const root=this.root=group(parent);
    root.name='港口哭泣者';
    this.shadow=blob(root,0,0,1.7,1.39);
    const mat=this.paint=figurePaint().clone();
    mat.onBeforeCompile=figurePaint().onBeforeCompile;
    mat.customProgramCacheKey=figurePaint().customProgramCacheKey;
    const part=(id,b=rig,glow=false)=>{
      const m=meshAt(b,geo[id],glow?SHINE:mat);
      m.name='Harbour.'+id;m.castShadow=!glow;m.receiveShadow=!glow;
      return m
    };
    this.basis=group(root);this.basis.matrixAutoUpdate=false;
    const rig=this.rig=group(this.basis);
    const torso=this.torso=part('bib'),head=this.head=part('head',torso);
    this.skirt=part('dress');this.eyes=part('eyes',head,true);this.lids=part('lid',head);
    this.tears=part('rain',head,true);
    this.limbs=[-1,1].map(s=>{
      const hand=part('hand',torso);hand.scale.z=s;
      return {s,hand,top:part('upper',torso),fore:part('fore',torso),thigh:part('thigh'),calf:part('calf'),shoe:part('shoe')}
    })
  }
  pose(e,t,fall,basis){
    const {root,head,torso,rig,skirt,shadow}=this;
    const a=t*4.39+(e.breath||0),cry=e.sleep?1:smooth(0,.42,e.rise||0);
    const rush=(e.charge||0)>0?Math.sin(PI*clamp(e.charge/.47,0,1))+.28:0;
    const run=clamp(e.v/5.1,0,1)*(1-cry),step=Math.sin(e.phase),wince=Math.max(0,e.hitFx/.125);
    const breath=.027*Math.sin(a)+.013*Math.sin(3*a+.6);
    root.visible=true;root.position.set(e.x,0,e.z);
    this.basis.matrix.copy(basis);this.basis.matrixWorldNeedsUpdate=true;
    rig.scale.setScalar((1-.89*fall**3)*1.065);
    rig.rotation.set(0,-e.a,1.42*fall,'YXZ');
    rig.position.y=fall*.25+Math.sin(PI*fall)*.12;
    shadow.scale.set(1.66*(1-fall),1.4*(1-fall),1);
    this.paint.color.setRGB(1+.92*wince,1+.24*wince,1+.11*wince);
    const y=.884-.428*cry+.048*run*Math.abs(step)-.12*rush+.01*Math.sin(a);
    torso.position.set(0,y,0);skirt.position.set(0,y+.021,0);
    skirt.rotation.set(0,step*.13*run,-.152*run+.16*cry);
    torso.rotation.set(.042*step*run+.046*cry*Math.cos(a),.176*step*run,-.084-.305*cry-.26*run-.5*rush+breath+.069*wince,'YXZ');
    head.position.set(.068,.965+.041*cry+breath*.36,0);
    head.rotation.set(.062*Math.sin(a*.57),-.165*step*run+.161*Math.cos(a*.58)*cry,.109+run*.24+.37*rush+.086*cry+breath*2.91);
    this.eyes.visible=cry<.49;this.tears.visible=cry>.11;this.lids.visible=!this.eyes.visible;
    this.tears.position.y=-.039*(.5+.5*Math.sin(2*a));
    for(const {s,top,fore,hand,thigh,calf,shoe} of this.limbs){
      const footPhase=step*s,swing=Math.max(0,Math.cos(e.phase)*s);
      const pelvis=V(-.02,y,.127*s);
      const ankle=V(lerp(.048+.417*run*footPhase-rush*.272,-.226,cry),.137+.108*cry+run*swing*.249,.16*s);
      const knee=hinge(pelvis,ankle,V(1,-.1,s*.089),.398,.4);
      alignArm(thigh,pelvis,knee,ZAX);alignArm(calf,knee,ankle,ZAX);
      shoe.position.copy(ankle);shoe.rotation.z=-cry*1.441-run*swing*.812;
      const shoulder=V(.026,.523+cry*breath,s*.269);
      const wrist=V(.51+.131*run-.1*footPhase*run+.148*rush,.439+.176*run-.132*footPhase*run+.196*rush,s*(.414+.036*Math.cos(a)));
      const wiping=V(.422,-.179+.027*Math.sin(2*a+s),s*(.178+.029*Math.cos(a+s))).applyQuaternion(head.quaternion).add(head.position);
      wrist.lerp(wiping,cry);
      const dir=wrist.clone().sub(shoulder).clampLength(.11,.753);
      wrist.copy(shoulder).add(dir);
      const elbow=hinge(shoulder,wrist,V(.176,-1,.317*s),.383,.385);
      alignArm(top,shoulder,elbow,ZAX);alignArm(fore,elbow,wrist,ZAX);
      hand.position.copy(wrist);
      hand.rotation.set(-s*.213,s*.187,lerp(-1.129-.282*run-.15*rush,head.rotation.z-.052,cry));
      hand.rotateY(s*2.69*(1-cry))
    }
  }
}

// Caicai has a skinned civilian body, a shutter-hand camera and a free
// supporting palm. Reuse the operator stride/IK without creating an operator.
class PhotographerRig{
  constructor(scene){
    const root=this.root=group(scene);root.name='摄影师 · 菜菜';
    const rig=this.rig=group(root);rig.matrixAutoUpdate=false;
    const upper=this.upper=group(rig),hips=this.hips=group(rig),chest=this.chest=group(upper);
    const head=this.head=makeSolidHead(chest,5);head.scale.setScalar(crewScale[5]);
    this.shadow=blob(root,0,0,1.67,1.38);
    const arms=[-1,1].map(s=>armJoints(upper,s)),legs=[-1,1].map(s=>legJoints(hips,s,false));
    this.joints={hips,chest,arms,legs};
    this.body=crewBody(rig,5,this.joints,upper);
    this.lamp=group(arms[1].hand,.045,.254,-.195)
  }
  pose(c,t){
    const {root,upper,chest,head,body,hips,joints:{arms,legs}}=this;
    const dead=c.hp<=0,waiting=!c.free,move=clamp(c.v/2.84,0,1),hurt=(c.hit||0)*.6;
    const p={a:c.a,v:c.v,pose:c.phase,heading:c.v>.15?Math.atan2(c.vz,c.vx):c.a};
    if(Math.abs(turn(p.a,p.heading))>1.57&&c.flash<=0)p.a=p.heading;
    const cycle=sampleStride(p,.86),breath=.014*Math.sin(t*3.14),lift=smooth(0,.28,c.flash);
    root.position.set(c.x,0,c.z);root.scale.setScalar(1.117);
    const lean=move*(cycle.lean-.134)-hurt*.52-(waiting?.063:0);
    const hipY=solveStance(hips,legs,p,move,breath,0,0,dead,false,waiting?.336:0,cycle);
    const twist=cycle.twist*move*.902,roll=cycle.roll*move*.69;
    upper.rotation.set(roll,-p.a+twist,lean,'YXZ');
    upper.position.set(0,hipY,0).sub(V(0,WAIST,0).applyQuaternion(upper.quaternion));
    chest.rotation.y=-.083+.036*move*Math.cos(c.phase);
    head.rotation.set(-roll*.57,-chest.rotation.y-.68*twist+(waiting?.071*Math.sin(t*1.5):0),.027-lean*.81-.086*lift-.18*hurt,'YXZ');
    head.position.y=1.881+breath*.193;
    head.updateMatrix();head.userData.fitNeck();
    const right=arms[1].hand;
    right.rotation.set(.026*Math.sin(c.phase)*move,-.046,-.172+lift*.235+.053*move*Math.cos(c.phase)-lean*.52,'YXZ');
    const trigger=V(.473+lift*.047+move*.033,1.208+breath+lift*.244+move*.046*Math.cos(c.phase),.172+move*.047*Math.sin(c.phase));
    for(const arm of arms){
      const s=arm.s;
      const origin=V(.015,1.547,.292*s).applyQuaternion(chest.quaternion);
      const grip=s>0?trigger:V(.169,-.085,-.241).applyQuaternion(right.quaternion).add(trigger);
      solveGrip(arm,chest,origin,grip,V(-.36,-1,.65*s),V(-.099,-.038,.012*s),...ARM_BONES[0]);
      if(s<0){arm.hand.quaternion.copy(right.quaternion);arm.hand.rotateX(-.39);arm.hand.rotateZ(1.148)}
    }
    body.sync()
  }
}

// The corrupted harbor officer. +X forward, +Z the anchor arm.
let officerSculpt;
function harborOfficer(){
  const teal=0x2c4d6c,blue=0x162d49,rubber=0x132336,boots=0x283341,
    brass=0xd89a41,ochre=0x73402b,band=0xffd180,orange=0xe95528,steel=0x628498,
    pale=0xb5cdd4,glass=0x0b1d26,rot=[0,0,-PI/2],face=[0,PI/2,0],rim=[PI/2,0,0];
  const parts={},body=()=>new Body();
  const shell=body(),head=body(),port=body(),light=body(),torn=body(),leg=body(),shin=body(),shoe=body(),sleeve=body(),bracer=body(),fist=body(),iron=body();
  // Torn marine uniform, epaulettes, reflective vest and salt-stained radio.
  shell.ov(0,.121,0,.486,.413,.651,teal,0,14);
  shell.tube(0,.636,0,.541,.946,teal,14,.759);
  shell.ov(0,.983,0,.812,.614,.93,teal,0,16);
  shell.tube(0,.317,0,.63,.199,rubber,14,.659);
  shell.box(.659,.312,0,.159,.217,.281,brass,0,.029);
  shell.box(.751,.313,0,.034,.127,.19,steel);
  for(const s of [-1,1]){
    shell.ov(.084,1.095,s*.792,.473,.393,.496,teal,0,14);
    shell.ov(.094,1.157,s*.819,.46,.374,.46,0x234466,0,14);
    shell.box(.049,1.499,s*.849,.349,.09,.549,blue,0,.035);
    for(let j=0;j<3;j++)shell.box(.057,1.557,s*(.805+.089*j),.266,.031,.048,band);
    shell.box(.55,.422,s*.476,.23,.305,.23,rubber,[0,-s*.54,0],.057);
    shell.box(.8,.807,s*.26,.195,.334,.42,blue,[0,-s*.22,0],.037);
    shell.box(.893,.88,s*.27,.059,.062,.323,0xbad9ce,[0,-s*.22,0],.012);
    shell.box(.79,1.14,s*.25,.157,.161,.344,rubber,[0,-s*.235,0],.019);
    shell.box(.873,1.14,s*.253,.021,.084,.22,s>0?0xb6d0d5:brass,[0,-s*.24,0]);
    sweep(shell,[[.526,.333,s*.305],[.696,.759,s*.393],[.686,1.181,s*.451],[.307,1.5,s*.588],[-.24,1.45,s*.634],[-.74,1.103,s*.608]],.088,rubber,{rings:15,n:8});
    sweep(shell,[[.606,.676,s*.484],[.745,1.023,s*.475],[.565,1.378,s*.474],[.04,1.445,s*.592],[-.456,1.35,s*.61],[-.708,.688,s*.52]],.034,0x9abace,{rings:15,n:6})
  }
  shell.box(-.70,.944,0,.295,.793,1.20,rubber,0,.115);
  shell.box(-.828,.855,0,.171,.511,1.131,blue,0,.064);
  for(const y of [.682,1.142])shell.box(-.92,y,0,.031,.057,.956,0xbbdad7);
  shell.box(.561,1.25,.626,.238,.41,.235,rubber,0,.048);
  shell.rod([.53,1.35,.679],[.446,1.844,.77],.035,rubber,.021);
  for(const y of [1.209,1.272,1.335])shell.box(.688,y,.624,.043,.027,.16,steel);
  shell.tube(.1,1.387,0,.661,.201,blue,18,.617);
  shell.torus(.1,1.438,0,.574,.059,0x54657b,rim,22);
  // Sea-green skin with a broken jaw, coral scars and deep eyes under the visor.
  const flesh=0x529999,mid=0x367980,deep=0x1c4a55,lip=0x5ea696;
  head.ov(0,0,0,.626,.694,.668,flesh,0,24);
  head.ov(.281,-.235,0,.481,.454,.524,mid,0,19);
  head.ov(.486,-.441,.018,.296,.251,.401,lip,0,16);
  head.ov(.704,-.321,0,.123,.184,.367,0x361e35,0,18);
  head.ov(.737,-.422,.027,.086,.074,.244,0xa05851,0,14);
  for(let j=-3;j<=3;j++){
    const x=.815-.012*j*j,z=.081*j;
    head.rod([x,-.189,z],[x+.016,-.268-(j%2?.018:.051),z],.045,0xffe1a5,.022,6);
    if(j!==0)head.rod([x,-.46,z],[x+.019,-.386+(Math.abs(j)===3?.073:0),z],.038,0xdad6bc,.012,6)
  }
  for(const s of [-1,1]){
    head.ov(.121,-.049,s*.643,.184,.227,.105,mid,[.26*s,0,0],12);
    head.ov(.338,-.139,s*.419,.27,.169,.193,mid,0,11);
    head.ov(.565,.052,s*.262,.126,.172,.217,0x152737,[.28*s,.24*s,0],16);
    head.ov(.551,.174,s*.251,.183,.092,.267,deep,[-s*.32,.19*s,0],15);
    port.ov(.673,.053,s*.241,.059,.094,.111,0xf45426,[.55*s,.2*s,0],12);
    light.ov(.713,.056,s*.236,.031,.066,.053,0xffe968,0,9);
    head.ov(.718,-.094,s*.041,.09,.05,.083,deep,0,10);
    for(let i=0;i<3;i++)head.rod([.524-i*.037,-.189-i*.059,s*.434],[.338-i*.023,-.299-i*.06,s*.527],.018,0x23435a,.025,6);
    head.ov(-.428,-.098,s*.352,.212,.54,.271,0x183847,[.2*s,0,0],13)
  }
  head.ov(.64,-.03,0,.137,.116,.124,lip,0,15);
  head.box(-.133,-.524,0,.648,.161,.75,deep,0,.062);
  // Bent peaked cap with a chequered band and a stylised anchor crest.
  const tilt=[.104,0,.023];
  head.tube(-.034,.589,0,.732,.296,blue,26,.839,tilt);
  head.ov(-.049,.728,0,.833,.102,.834,0x244569,tilt,22);
  head.tube(.014,.435,0,.736,.151,0x101d32,28,.723,tilt);
  head.torus(.02,.354,0,.714,.031,brass,rim,27);
  for(let k=0;k<32;k++){
    const a=k*TAU/32;
    head.box(.014+.728*Math.cos(a),.46+(k%2?-.03:.03)-.079*Math.sin(a),.728*Math.sin(a),.027,.059,.129,0xc1d1d8,[0,-a,0])
  }
  head.ov(.568,.352,0,.496,.064,.694,0x0c1b2d,[.031,0,-.13],22);
  head.ov(.563,.369,0,.49,.036,.69,0x324156,[.031,0,-.13],22);
  head.ov(.752,.623,0,.056,.184,.167,brass,0,15);
  head.ov(.793,.631,0,.039,.144,.127,0x153852,0,13);
  for(const s of [-1,1])head.rod([.829,.555,0],[.83,.636,s*.094],.021,band,.019,6);
  head.rod([.829,.554,0],[.83,.722,0],.023,band,.022,6);
  head.torus(.829,.716,0,.039,.017,band,face,11);
  // Barnacles and kelp breaking through the uniform.
  for(let j=0;j<18;j++){
    const a=j*2.36,r=.102+.063*Math.cos(j*3.76);
    const xyz=[.061+.366*Math.cos(a),1.353+.091*Math.sin(j),-.791-.299*Math.sin(a)];
    shell.rock(...xyz,r,r*.93,r*.83,j%3?0x839681:0x4e7876,[a,a*.11,0]);
    shell.rock(xyz[0],xyz[1]+r*.83,xyz[2],r*.59,r*.382,r*.61,j%2?0xb99971:0xdad3ac,0)
  }
  for(const s of [-1,1]){
    // Keep the split coral out of the visor as the officer lowers his head.
    sweep(torn,[[-.145,.021,s*.585],[-.264,.195,s*.724],[-.419,.258,s*.886],[-.52,.545,s*1.02],[-.416,.846,s*1.135]],f=>.094-.073*f,0x73baa6,{rings:10,n:7});
    torn.rod([-.359,.246,s*.841],[-.197,.598,s*1.02],.086,0x65a091,.014,7);
    torn.rod([-.451,.416,s*.96],[-.68,.62,s*1.104],.063,0xd1b590,.012,6)
  }
  // Joint surfaces have one unit of centre-to-centre length. The IK solver
  // places the cuffs and boots from each segment's actual endpoints.
  leg.tube(0,0,0,.264,1.091,blue,11,.307);
  leg.ov(0,-.449,0,.247,.231,.263,steel);
  leg.tube(0,-.271,0,.294,.14,orange,12);
  shin.tube(0,0,0,.203,1.035,teal,10,.237);
  shin.tube(0,.307,0,.279,.337,boots,11,.289);
  shin.tube(0,.139,0,.289,.112,brass,11);
  shoe.box(.091,.141,0,.792,.293,.526,rubber,0,.07);
  shoe.box(.132,.123,0,.797,.17,.561,boots,0,.057);
  shoe.box(.331,.193,0,.399,.216,.567,steel,0,.061);
  shoe.ov(-.024,.293,0,.256,.235,.261,boots);
  for(let j=0;j<5;j++)shoe.box(-.164+j*.139,.038,0,.077,.073,.529,0x191f25);
  sleeve.tube(0,0,0,.308,1.019,teal,11,.339);
  sleeve.tube(0,-.246,0,.331,.115,0x97bac7,11);
  sleeve.ov(0,.422,0,.261,.281,.287,blue);
  bracer.tube(0,0,0,.259,.991,flesh,12,.288);
  for(const y of [-.321,.311])bracer.tube(0,y,0,.311,.153,ochre,12);
  bracer.tube(0,.181,0,.295,.104,brass,12);
  fist.ov(0,-.058,0,.303,.282,.288,mid,0,12);
  for(let j=-1;j<=1;j++)fist.box(.14,-.088,j*.156,.313,.331,.142,j===0?steel:boots,0,.05);
  fist.ov(.069,.029,-.212,.179,.196,.123,boots);
  // Wrought iron anchor with two broad flukes and brass binding.
  iron.torus(0,.713,0,.187,.051,brass,face,14);
  iron.tube(0,-.008,0,.077,1.24,steel,10,.086);
  iron.tube(0,.389,0,.059,1.056,steel,9,.059,rim);
  for(const s of [-1,1]){
    iron.ov(0,.393,s*.522,.11,.113,.106,ochre);
    sweep(iron,[[0,-.534,0],[0,-.528,s*.277],[0,-.38,s*.51],[0,-.112,s*.69]],f=>.106-.036*f,steel,{rings:10,n:8});
    iron.rod([0,-.301,s*.585],[0,.117,s*.797],.17,0x9cb3af,.014,5)
  }
  for(const y of [.266,.168,-.494])iron.tube(0,y,0,.101,.071,brass,9);
  for(const [key,b] of Object.entries({shell,head,port,light,torn,leg,shin,shoe,sleeve,bracer,fist,iron}))parts[key]=b.geo();
  return parts
}

// Non-instanced hero enemy. Hips stay under the centre of gravity. A
// thrown anchor travels from the moving palm to its locked world target.
class AnchorRig{
  constructor(parent){
    const geo=officerSculpt??=harborOfficer();
    const root=this.root=group(parent);
    root.name='变异海警 · 沉锚';
    this.shadow=blob(root,0,0,3.1,2.41);
    const mat=this.paint=figurePaint().clone();
    mat.onBeforeCompile=figurePaint().onBeforeCompile;
    mat.customProgramCacheKey=figurePaint().customProgramCacheKey;
    this.basis=group(root);this.basis.matrixAutoUpdate=false;
    const rig=this.rig=group(this.basis);
    const part=(id,parent=rig,glow=false)=>{
      const m=meshAt(parent,geo[id],glow?SHINE:mat);
      m.name='Harbor.'+id;m.castShadow=!glow;m.receiveShadow=!glow;return m
    };
    const torso=this.torso=part('shell'),head=this.head=part('head',torso);
    placard(torso,-.94,.91,0,.883,.302,'海港警察','#132439','#e1ebda',-PI/2);
    this.eyes=part('port',head,true);this.pupil=part('light',head,true);
    this.kelp=part('torn',head);this.iron=part('iron');
    // The shank, links and hand share one rig. Draw the links in a
    // single call even during a full-length cast on a small device.
    const chain=this.chain=new T.InstancedMesh(new T.TorusGeometry(.096,.025,6,10),
      new T.MeshStandardMaterial({color:0xc99958,roughness:.47,metalness:.36}),86);
    chain.name='Harbor.chain';chain.visible=false;chain.frustumCulled=false;
    chain.instanceMatrix.setUsage(T.DynamicDrawUsage);rig.add(chain);
    this.link=new T.Object3D();
    this.limbs=[-1,1].map(s=>{
      const hand=part('fist',torso);hand.scale.z=s;
      return {s,hand,top:part('sleeve',torso),fore:part('bracer',torso),thigh:part('leg'),calf:part('shin'),shoe:part('shoe')}
    })
  }
  uncoil(from,to){
    const {chain,link}=this,len=to.distanceTo(from);
    if(len<.485)return;
    const count=chain.count=Math.min(86,Math.ceil(len/.217));
    const axis=V(1,0,0),delta=to.clone().sub(from),d=V(0,0,0);
    const sag=Math.min(.525,len*.068);
    link.scale.set(len/count/.16,.665,1.04);
    for(let i=0;i<count;i++){
      const f=(i+.5)/count;
      link.position.copy(from).addScaledVector(delta,f);
      link.position.y-=4*sag*f*(1-f);
      d.copy(delta);d.y-=4*sag*(1-2*f);
      link.quaternion.setFromUnitVectors(axis,d.normalize());
      link.rotateX((i%2)*PI/2+.29);link.updateMatrix();
      chain.setMatrixAt(i,link.matrix)
    }
    chain.instanceMatrix.needsUpdate=chain.visible=true
  }
  pose(e,t,fall,basis){
    const {root,head,torso,rig,iron,shadow}=this;
    root.position.set(e.x,.018,e.z);root.visible=true;
    this.basis.matrix.copy(basis);this.basis.matrixWorldNeedsUpdate=true;
    const act=e.act,progress=e.span>0?clamp(1-e.left/e.span,0,1):0;
    this.chain.visible=false;
    if(act!=='cast'&&act!=='vent'||this.throwTarget?.id!==e.id)this.throwTarget=null;
    if(act==='cast'&&e.warn){
      // Convert the actual locked ground mark into rig space. Undo the
      // oblique character projection, otherwise long throws land short.
      const end=V(e.warn.x-e.x,.574,e.warn.z-e.z);
      end.applyMatrix4(basis.clone().invert()).applyAxisAngle(V(0,1,0),e.a);
      this.throwTarget={id:e.id,end}
    }
    const move=clamp(e.v/3.02,0,1),step=Math.sin(e.phase),breath=.041*Math.sin(e.age*4.27);
    const wind=e.warn&&act!=='charge'?smooth(0,.74,progress):0,slam=act==='slam'?wind:0;
    const surge=act==='surge'?wind:0,cast=act==='cast'?wind:0;
    const rush=act==='charge'?1:act==='rush'?wind*.648:0;
    const weakened=e.weak?Math.sin(PI*Math.pow(progress,.72)):0;
    const fury=act==='frenzy'?Math.sin(progress*PI):0;
    const wince=Math.max(0,e.hitFx/.125);
    rig.rotation.set(.047*step*move,-e.a,1.52*fall,'YXZ');
    rig.scale.setScalar(1-.95*fall**4);
    rig.position.y=fall*.26+Math.sin(PI*fall)*.12;
    shadow.scale.set(3.06*(1-fall),2.46*(1-fall),1);
    this.paint.color.setRGB(1+.84*wince+.15*fury,1+.18*wince+.1*weakened,1+.16*wince+.21*weakened);
    const hip=1.062-.078*move+.044*move*Math.abs(step)-.168*rush-.184*weakened+.047*slam;
    torso.position.set(0,hip,0);
    torso.rotation.set(.041*step*move,.155*step*move-.18*surge,-.118-.273*rush-.227*weakened+.164*(slam+fury)+.043*wince+.252*surge,'YXZ');
    head.position.set(.227,1.922+breath-.183*weakened-.144*rush,0);
    head.rotation.set(.034*Math.sin(2.93*t),-.6*torso.rotation.y,.085+.272*fury-.216*weakened+.038*wince+.128*rush,'YXZ');
    this.kelp.visible=e.cracked;this.pupil.scale.setScalar(e.fury?1.027:1);
    for(const limb of this.limbs){
      const {s,hand,top,fore,thigh,calf,shoe}=limb;
      const gait=step*s*move,up=.186*move*Math.max(0,Math.cos(e.phase)*s);
      const ankle=V(.048+.45*gait,up+.247,.386*s);
      const origin=V(.018,hip+.041,.349*s),knee=hinge(origin,ankle,V(1,-.061,s*.19),.556,.581);
      alignArm(thigh,origin,knee,ZAX);alignArm(calf,knee,ankle,ZAX);
      shoe.position.set(ankle.x,up,ankle.z);shoe.rotation.set(0,-s*.118,-.173*gait*move);
      const anchor=s===1,high=anchor?slam+cast*.92+surge*.39:slam*.61+surge;
      const shoulder=V(.076,1.087,.835*s),wrist=V(.642-gait*.32+.314*high+.397*rush,.216+.225*rush+.034*step*s+1.523*high+1.17*fury-.26*weakened,(1.17+.18*high)*s);
      wrist.sub(shoulder).clampLength(.3,1.315).add(shoulder);
      const elbow=hinge(shoulder,wrist,V(-.67,-.51,s*.86),.68,.675);
      alignArm(top,shoulder,elbow,ZAX);alignArm(fore,elbow,wrist,ZAX);
      hand.position.copy(wrist);hand.rotation.set(.19*s,-.117*s,.29+.3*high);
      if(!anchor)continue;
      iron.position.copy(wrist).applyQuaternion(torso.quaternion).add(torso.position);iron.position.x+=.16;
      iron.rotation.set(-.16,-.68,-.38+.46*rush+.77*high);
      const flight=act==='cast'?clamp((progress-.485)/.515,0,1):act==='vent'?1-smooth(0,.39,progress):0;
      if(this.throwTarget&&flight>0){
        const palm=iron.position.clone(),end=this.throwTarget.end;
        iron.position.lerp(end,flight);
        iron.position.y+=Math.sin(flight*PI)*(act==='cast'?2.27:.46);
        iron.rotation.z=lerp(iron.rotation.z,.334,flight)-TAU*flight;
        this.uncoil(palm,V(0,.713,0).applyQuaternion(iron.quaternion).add(iron.position))
      }else if(act==='slam'&&progress>.755){
        const start=smooth(.755,1,progress);iron.position.lerp(V(1.716,.563,.46),start);
        iron.rotation.z-=start*1.04
      }
    }
  }
}

// A pooled object really leaves the skinned support hand. Air time and
// impact positions are computed in the fixed-step mission, not the draw loop.
function thrownArc(q,f){
  const start=q.from||q.start;
  return {x:lerp(start.x,q.x,f),z:lerp(start.z,q.z,f),
    y:lerp(start.y||1.78,.113,f)+4*f*(1-f)*(.83+.098*q.d)}
}
function thrownProp(parent,k){
  const rig=group(parent),b=new Body(),hot=new Body(),black=0x213037,tin=0x869294;
  if(k===0){
    b.ov(0,0,0,.153,.185,.153,0x4f6e45,0,14);
    for(let i=-1;i<=1;i++)b.torus(0,i*.073,0,i?.129:.14,.016,0x374c30,[PI/2,0,0],14);
    b.tube(0,.16,0,.089,.073,tin);b.box(.016,.212,0,.17,.042,.065,black,0,.01);
    b.rod([.082,.21,0],[.174,-.031,0],.021,tin);
    b.torus(-.098,.21,0,.058,.011,tin);
    hot.tube(0,.106,0,.12,.034,0xfed976)
  }else{
    b.tube(0,-.045,0,.103,.361,0x305042,14);
    b.tube(0,.164,0,.102,.086,0x425646,14,.041);
    b.tube(0,.266,0,.045,.143,0x1d4339,12);
    b.tube(0,-.058,0,.108,.164,0xbb582a,14);
    b.tube(0,-.013,0,.112,.037,0xffc459,14);
    b.rod([0,.319,0],[-.093,.362,0],.036,0xefe1ab);
    hot.rod([-.089,.345,0],[-.229,.532,0],.084,0xff6d22,.006);
    hot.rod([-.089,.36,.037],[-.121,.469,.042],.053,0xffed73,.003)
  }
  b.done(rig,figurePaint(),false);hot.done(rig,SHINE,false);return rig
}
// Limit blast flash, landing preview and persistent pool to the solid
// clearance in each direction. The collision test itself uses precise rays.
function spreadShape(g,q,n=72){
  const rim=[];
  for(let j=0;j<n;j++){
    const a=j*TAU/n,dx=Math.cos(a),dz=Math.sin(a);
    const d=g.island.ray(q.x,q.z,dx,dz,q.r,.024);
    rim.push({x:dx*d,z:dz*d})
  }
  return rim
}
class FirePatch{
  constructor(parent){
    const root=this.root=group(parent),n=92;
    this.n=n;this.points=new T.BufferAttribute(new Float32Array(3*(n+1)),3);
    const foot=new T.BufferGeometry(),tri=[];
    for(let j=0;j<n;j++)tri.push(0,(j+1)%n+1,j+1);
    foot.setAttribute('position',this.points);foot.setIndex(tri);
    this.heat=meshAt(root,foot,new T.ShaderMaterial({
      transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{age:{value:0},fade:{value:1},r:{value:1}},
      vertexShader:`varying vec2 floorPos;
      void main(){
        floorPos=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      fragmentShader:`varying vec2 floorPos;
      uniform float age,fade,r;
      void main(){
        vec2 p=floorPos;
        float d=length(p)/r;
        float z=sin(p.x*3.19+age*3.1+sin(p.y*4.3))*sin(p.y*4.28-age*2.33)+.56*sin(p.y*3.1+sin(p.x*4.2+age*.93));
        z+=.27*sin(p.x*11.6+age+sin(p.y*3.29))*sin(p.y*10.2+age*.81);
        float edge=1.-smoothstep(.73,1.02,d+.091*z);
        float ember=.17+.64*smoothstep(.25,1.36,z)+.24*(1.-d);
        vec3 c=mix(vec3(.62,.018,.004),vec3(1.,.357,.011),ember);
        gl_FragColor=vec4(c,fade*edge*(.54+.31*ember));
        #include <colorspace_fragment>
      }`
    }));
    this.heat.frustumCulled=false;
    const plume=new Body();
    sculptPart(plume,[
      [0,.153,.19,.025,0xff8c0c],[.086,.203,.18,.017,0xffffba],
      [.282,.151,.142,-.037,0xffdd51],[.376,.127,.123,-.042,0xffbb17],
      [.535,.112,.095,.006,0xff8617],[.662,.083,.072,.092,0xff6c10],
      [.84,.034,.038,.167,0xff560b],[1,.001,.001,.13,0xff3807]
    ],6);
    sculptPart(plume,[
      [.016,.102,.145,-.096,0xffc11b],[.174,.105,.118,-.172,0xffda48],
      [.332,.081,.077,-.215,0xff7a1a],[.465,.047,.05,-.208,0xff6313],
      [.608,.001,.001,-.268,0xed440a]
    ],5);
    this.count=78;
    const flicker=new T.InstancedMesh(plume.geo(),new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.81,depthWrite:false}),this.count);
    flicker.instanceMatrix.setUsage(T.DynamicDrawUsage);
    flicker.frustumCulled=false;flicker.renderOrder=3;root.add(flicker);
    this.flicker=flicker;this.xform=new T.Object3D();
    this.sparks=[]
  }
  place(g,q){
    this.q=q;this.sparks.length=0;
    const rim=spreadShape(g,q,this.n),rnd=seeded(q.uid+337);
    for(const [j,r] of rim.entries())this.points.setXYZ(j+1,r.x,0,r.z);
    this.points.needsUpdate=true;
    this.root.position.set(q.x,.055,q.z);
    for(let j=0;j<this.count;j++){
      const a=2.3999632*j+.129*rnd(),dx=Math.cos(a),dz=Math.sin(a);
      const d=Math.sqrt((j+.31)/this.count)*q.r*(.769+.231*rnd());
      if(g.island.ray(q.x,q.z,dx,dz,d+.043,.03)<d)continue;
      const x=dx*d,z=dz*d;
      if(!g.revealed({x:q.x+x,z:q.z+z}))continue;
      this.sparks.push({x,z,a,t:rnd()*TAU,s:.28+.91*rnd()**1.71+.329*(1-d/q.r)})
    }
  }
  pose(g,q){
    if(this.q!==q)this.place(g,q);
    this.root.visible=true;
    const mesh=this.flicker,dummy=this.xform,t=5.4-q.life;
    const fade=clamp(q.life*1.67,0,1),u=this.heat.material.uniforms;
    u.age.value=t;u.fade.value=fade;u.r.value=q.r;
    this.root.scale.setScalar(.25+.75*smooth(0,.14,t));
    mesh.material.opacity=.75*fade;
    let i=0;
    for(const m of this.sparks){
      const pulse=t*9.82+m.t,k=.85+.36*Math.sin(pulse)+.206*Math.cos(t*15.6+m.a);
      const size=.481+.69*m.s+.157*Math.sin(pulse*1.48);
      dummy.position.set(m.x,.009,m.z);
      dummy.rotation.set(.141*Math.sin(5*t+m.t),m.a+.38*Math.sin(pulse*.67),.26+.145*Math.sin(t*8+m.t),'ZXY');
      dummy.scale.set(size,1.303*m.s*k*fade+.008,size*.82);dummy.updateMatrix();
      mesh.setMatrixAt(i++,dummy.matrix)
    }
    mesh.count=i;mesh.visible=!!i;mesh.instanceMatrix.needsUpdate=true
  }
}
class ThrowScene{
  constructor(parent){
    this.root=group(parent);this.shots=[[],[]];this.patches=[];
  }
  show(g,v,end){
    const {flight,burn}=g.encounters;
    this.root.visible=!end&&!!(flight.length+burn.length);
    if(!this.root.visible)return;
    for(const pool of this.shots)for(const m of pool)m.visible=false;
    const used=[0,0];
    for(const q of flight){
      const k=q.k,proj=this.shots[k][used[k]++]??=thrownProp(this.root,k);
      const f=clamp(q.age/q.span,0,1);
      if(!q.from||q.age<0){
        const pos=v.models[q.owner].palm();q.from={x:pos.x,y:pos.y,z:pos.z}
      }
      const pos=thrownArc(q,f);
      proj.visible=g.revealed(pos)&&v.near(pos.x,pos.z,2);
      proj.position.set(pos.x,pos.y,pos.z);proj.rotation.set(f*PI,-q.a,-f*TAU*(k?1:2),'YXZ');
      proj.scale.setScalar(q.age<0?.79:1.1)
    }
    let n=0;
    for(const q of burn)if(v.near(q.x,q.z,q.r)&&g.revealed(q)){
      const sheet=this.patches[n]??=new FirePatch(this.root);
      sheet.pose(g,q);n++
    }
    for(let i=n;i<this.patches.length;i++)this.patches[i].root.visible=false
  }
}

;
// Island kit. Hand-built 3D meshes, packed per visible landmark.
const cargoColors=[0xc75836,0x238388,0x405b80,0xd29b38];
const signColors=['#197d77','#cb5235','#37638b','#873f31','#35695c'];
const signCache=new Map();
function placard(parent,x,y,z,w,h,text,bg,ink='#fff2ce',rot=0){
  const k=text+bg+ink;
  if(!signCache.has(k)){
    const tex=texture(512,112,(c)=>{
      c.fillStyle=bg;c.fillRect(0,0,512,112);
      c.strokeStyle=ink;c.lineWidth=2;c.strokeRect(6,6,500,100);
      c.fillStyle=ink;c.font='900 67px "PingFang SC",sans-serif';c.textAlign='center';c.textBaseline='middle';
      c.fillText(text,256,60,468)
    });
    signCache.set(k,new T.MeshLambertMaterial({map:tex}))
  }
  const p=meshAt(parent,unitPlane,signCache.get(k),x,y,z,[0,rot,0]);p.scale.set(w,h,1);return p
}
// The name and emblem are world-space fixtures, even before the rescue.
// Each service has a different silhouette so the roof reads from behind too.
function publicFacade(b,o,root){
  const {w,d,h}=o,side=w*.5,z=d*.5,med=o.facility==='clinic',
    dark=0x223844,silver=0xa7b4b4,ink=med?0x127876:0x153767,
    light=med?0x9af4e2:0x81c8ff,dim=med?0x338a80:0x315f87;
  const lit=new Body();
  b.box(0,h+.056,-.306,w+.314,.26,d,0x586870);
  for(const k of [-1,1]){
    b.box(k*side,h+.285,-.121,.181,.48,d+.488,silver);
    b.box(0,h+.29,k*z,w,.48,.194,silver);
    b.box(0,h+.491,k*z,w+.219,.11,.227,dark);
    for(let j=-1;j<=1;j++){
      const x=k*(w*.305+j*1.029);
      b.box(x,1.714,z+.42,.953,2.39,.155,ink);
      b.box(x,1.855,z+.512,.829,1.89,.058,0x1c3344);
      for(let l=0;l<6;l++)b.box(x,1.215+l*.247,z+.56,.827,.054,.045,l===1?dim:0x6a8b92);
      lit.box(x,.715,z+.518,.77,.067,.056,dim)
    }
    b.box(k*(side-.289),2.11,z+.343,.438,4.224,.632,ink);
    b.box(k*(side-.296),1.713,z+.691,.282,2.885,.061,silver);
    lit.box(k*(side-.299),3.138,z+.705,.313,.312,.079,light);
    b.box(k*3.965,h+.335,-z+.981,1.98,.654,1.268,silver);
    for(let i=0;i<12;i++)b.box(k*3.965-.784+i*.142,h+.672,-z+.981,.072,.048,1.067,dark)
  }
  b.box(0,h-.457,z+.449,w+.28,.838,.829,ink);
  b.box(0,h+.016,z+.866,w+.304,.173,.951,dark);
  lit.box(0,h-.129,z+1.244,w-.24,.053,.071,dim);
  const y=h+.896,tilt=-.51;
  b.box(0,y,z+.387,7.733,1.669,.265,dark,[tilt,0,0]);
  const sign=placard(root,0,y+.096,z+.553,7.518,1.522,o.name,med?'#00675f':'#143b70','#f2fff8');
  sign.rotation.x=tilt;
  sign.material.emissiveMap=sign.material.map;sign.material.emissive.setHex(0xc9faff);
  for(const k of [-1,1]){
    b.box(k*4.346,y,z+.407,.955,1.063,.339,ink,[tilt,0,0]);
    if(med){
      for(const [a,c] of [[.719,.23],[.23,.719]])lit.box(k*4.346,y+.107,z+.599,a,c,.096,light,[tilt,0,0])
    }else for(let i=-1;i<=1;i++)lit.box(k*4.346,y+.093+.227*i,z+.591-.123*i,.676,.118,.07,i===1&&k<0?0xfb5046:i===1?0x5a96ff:0xcee6ff,[tilt,0,0])
  }
  // Low roof equipment with a painted emergency symbol or a radio mast.
  if(med){
    const band=0xc7dfcf;
    for(const [a,c] of [[4.52,1.524],[1.524,4.52]])b.box(0,h+.216,-.827,a,.062,c,band);
    for(const [a,c] of [[4.26,1.26],[1.26,4.26]])b.box(0,h+.271,-.827,a,.056,c,0x16a589);
    for(const s of [-1,1])for(const j of [-1,1])lit.box(s*2.676,h+.22,j*2.674-.827,.192,.111,.192,0x63c5b8)
  }else{
    b.box(-4.253,h+.297,-1.789,1.144,.41,1.144,dark);
    b.tube(-4.253,h+2.029,-1.789,.114,3.249,silver,7,.046);
    for(let k=0;k<3;k++)b.box(-4.253,h+2.14+.433*k,-1.789,1.56-k*.29,.064,.086,silver);
    lit.tube(-4.253,h+3.736,-1.789,.118,.176,0xff4633);
    for(const k of [-1,1]){
      b.box(k*1.728,h+.31,-.533,.109,.072,3.016,dim);
      for(let j=-1;j<=1;j++)b.box(k*1.44,h+.322,-.533+.91*j,.74,.08,.171,0xe6d9b3,k*.4)
    }
    b.box(3.87,h+.414,.305,2.17,.514,3.06,0x253f4c);
    for(let i=-3;i<=3;i++)b.box(3.87,h+.685,.305+.394*i,1.916,.074,.126,0x688691)
  }
  lit.done(root,SHINE,false)
}
function shop(b,o,root){
  const {w,d,h,v}=o,c=o.facility?0xc6d6d3:[0xffc56e,0x72c7c3,0xe59a6f,0xffd996,0x97bdaa][v],accent=[0x318676,0xd65632,0x355c85,0xae482c,0x44846b][v];
  const sz=d/2,glass=0x204451;
  // Four walls around a genuine street-level opening, plus a separate roof.
  // No solid building-sized box occupies the floor or the doorway.
  for(const a of o.parts.slice(0,5)){
    const x=a.x-o.x,z=a.z-o.z;
    b.box(x,h/2,z,a.w,h,a.d,c);
    b.box(x,.19,z,a.w+.025,.38,a.d+.047,0x61686a);
  }
  const opening=DOOR_HALF,wing=w*.5-opening;
  // Recess the lintel and soffit so a head fits under the door from the
  // oblique camera even on the last frame before crossing the threshold.
  b.box(0,h-.19,-.51,w+.35,.24,d-.67,0xffebc0);
  for(const s of [-1,1])b.box(s*(opening+wing*.5+.0875),h-.19,sz-.33,wing+.175,.24,1.01,0xffebc0);
  b.box(0,(h+3.49)*.5,sz-.947,opening*2,h-3.49,.325,c);
  b.box(0,1.75,sz-1.36,opening*2+.22,3.51,.027,0x0c171d);
  b.box(0,.364,sz-1.338,2.88,.671,.034,0x182831);
  for(const s of [-1,1]){
    b.box(s*(opening+.043),1.77,sz-.816,.093,3.54,1.31,0x4d524b);
    b.box(s*(opening-.021),1.69,sz-.718,.056,3.38,.11,0xbfb491)
  }
  for(const s of [-1,1]){
    b.box(s*(DOOR_HALF+.024),1.55,sz+.044,.18,3.1,.27,0x172b32);
    b.box(s*(DOOR_HALF+.019),1.49,sz+.207,.083,2.95,.06,0x92d5ba);
    b.box(s*(DOOR_HALF-.436),.367,sz-1.299,.86,.063,.042,0x204941);
    b.box(s*(DOOR_HALF+.176),.575,sz+.259,.17,1.151,.17,0xa35832);
  }
  b.box(0,3.51,sz-.807,3.38,.201,.28,0x253535);
  b.box(0,3.479,sz-.632,2.941,.072,.073,0x9fffc7);
  for(const k of [-1,1]){
    b.box(k*(w/2-.16),h/2,sz+.04,.31,h,.25,0xf4d7a6);
    for(let n=0;n<Math.floor(d/3.5);n++){
      const z=-sz+2.1+n*3.27;
      b.box(k*(w/2+.043),1.91,z,.137,1.89,2.33,0xffefc6);
      b.box(k*(w/2+.128),1.91,z,.061,1.62,2.11,glass);
      b.box(k*(w/2+.17),1.91,z,.055,1.68,.089,accent);
      b.box(k*(w/2+.17),2.27,z,.055,.089,2.12,accent);
      b.box(k*(w/2+.19),2.97,z,.42,.135,2.4,accent);
    }
    b.box(w*.287*k,1.33,sz+.06,w*.294,1.885,.23,0xf5ddad);
    b.box(w*.287*k,1.36,sz+.21,w*.275,1.672,.1,glass);
    b.box(w*.287*k,1.74,sz+.273,w*.276,.077,.03,0x619c9f);
    for(let j=-1;j<=1;j++)b.box(w*(.287+.072*j)*k,1.36,sz+.28,.057,1.69,.026,accent);
    b.box(w*.287*k,.522,sz+.28,w*.313,.15,.42,0xb3855b);
  }
  if(o.facility){publicFacade(b,o,root);return}
  // Boarded display windows flank the open entrance.
  for(let j=-1;j<=1;j++)for(const s of [-1,1]){
    const angle=(j===0?-.29:.16)*s;
    b.box(s*w*.286,1.289+j*.51,sz+.367+j*.021,w*.275,.229,.106,j===0?0x704734:0x98694a,[0,0,angle]);
    for(const end of [-1,1])b.box(s*w*.286+end*w*.119,1.289+j*.51+Math.tan(angle)*end*w*.119,sz+.431+j*.021,.04,.04,.032,0x353842)
  }
  if(o.x<LOCKS[0].x)oldFacade(b,root,o,arcadeLane(o));
  else{
  const n=Math.ceil(w/.72);
  for(let j=0;j<n;j++){
    const x=(j+.5)*w/n-w*.5,col=j%2?accent:0xffefc9;
    if(Math.abs(x)<DOOR_HALF+.17)continue;
    b.box(x,2.764,sz+.678,w/n+.003,.131,1.459,col,[.312,0,0]);
    b.box(x,2.457,sz+1.361,w/n+.003,.295,.115,col)
  }
  // The nameplate tips up towards the street camera. Keep its entire
  // lower edge clear of the door and the roof a fixed distance above.
  const fascia=h+.795,tilt=-.356;
  b.box(0,fascia,sz+.034,5.17,1.048,.26,0x493324,[tilt,0,0]);
  const name=placard(root,0,fascia+.051,sz+.173,5,.94,o.name,signColors[v]);
  name.rotation.x=tilt;
  for(const s of [-1,1]){
    b.box(2.68*s,fascia,sz+.076,.216,.663,.316,0x4a4842);
    b.box(2.68*s,fascia,sz+.251,.139,.423,.044,0xffde8e);
    b.box(2.243*s,h-.091,sz+.074,.123,1.676,.166,0x654b39)
  }
  }
  if(v===0||v===3){
    const col=v===3?0xac4c2c:0xbc603c,slope=.212,run=sz+.083;
    const span=run/Math.cos(slope),rise=run*Math.tan(slope),eave=h+.391,ridge=eave+rise;
    for(const s of [-1,1]){
      const rot=[s*slope,0,0];
      b.box(0,ridge-rise*.5,s*run*.5,w+.653,.192,span,col,rot);
      // Terracotta tile courses, joints and a gutter at the drip edge.
      const rows=Math.round(run/.689);
      for(let j=0;j<rows;j++){
        const t=(j+.915)/rows,y=ridge+.111-t*rise,z=s*t*run;
        b.box(0,y,z,w+.709,.069,.096,j%3===0?0xc77149:0xe58a57,rot);
        for(let k=1;k<6;k++){
          const x=(k-3+(j%2-.5)*.43)*w/5.1;
          b.box(x,y+.046,z-s*.293,.043,.031,.563,0x743d30,rot)
        }
      }
      b.box(0,eave-.034,s*run,w+.76,.15,.166,0x543d34);
      b.box(0,eave+.084,s*(run-.044),w+.817,.066,.097,0xc49269);
      // Close the triangular gable at each side, just below the pitch.
      for(let j=0;j<10;j++){
        const height=(1-(j+.5)/10)*rise+.24;
        for(const k of [-1,1])b.box(k*(w*.5-.128),h+height*.5,s*(j+.5)*sz/10,.222,height,sz*.101,c)
      }
    }
    b.box(0,ridge+.124,0,w+.91,.24,.369,0x96442d);
    for(let k=-1;k<2;k++)b.box(k*w*.39,ridge+.178,0,.087,.208,.427,0xc28b6c)
  }else{
    b.box(0,h,0,w-.44,.095,d-.44,0xa49a83);
    for(const s of [-1,1]){
      b.box(0,h+.18,s*(sz-.132),w,.46,.246,0xe6d2a8);
      b.box(s*(w/2-.135),h+.18,0,.242,.46,d,0xe6d2a8);
    }
    for(let j=0;j<2;j++){
      const x=w*.224+j*1.46,z=-d*.161;
      b.box(x,h+.392,z,1.27,.76,1.37,0xd6cfb8);
      b.tube(x,h+.78,z,.52,.042,0x4d5959);
      b.tube(x,h+.812,z,.167,.089,0x9ba89a);
      for(let k=0;k<4;k++)b.box(x,h+.81,z,1.13,.035,.047,0x78817d,PI*k/4);
      for(let k=0;k<6;k++)b.box(x,h+.12+k*.086,z+.687,1.12,.032,.016,0x454d50)
    }
    b.tube(-w*.268,h+.7,-d*.245,.851,1.426,0x537974,14);
    for(let k=0;k<3;k++)b.tube(-w*.268,h+.22+k*.525,-d*.245,.878,.08,0x94a399,14);
    b.box(-w*.268,h+.126,.31,.144,.181,d*.58,0x766e63)
  }
}
function cargo(b,o,root){
  const side=o.d>o.w;
  if(side)root.rotation.y=PI*.5;
  for(let t=0;t<o.h/2.651;t++){
    const h=t*2.65,c=cargoColors[(o.v+t)%4],c2=mix(c,BLACK,.24);
    b.box(0,h+1.342,0,10.53,2.576,3.566,c);
    for(let j=0;j<24;j++){
      const x=-5+j*.435;
      b.box(x,h+2.632,0,.213,.085,3.354,c2);
      for(const s of [-1,1])b.box(x,h+1.325,s*1.78,.204,2.436,.071,c2)
    }
    for(const s of [-1,1]){
      for(const u of [-1,1]){
        b.box(s*5.246,h+1.328,u*1.772,.127,2.632,.118,c2);
        b.box(s*5.282,h+1.31,u*.864,.052,2.384,1.598,c2);
        for(const k of [-1,1]){
          b.box(s*5.323,h+1.323,u*.864+k*.479,.07,2.388,.061,0xbeb7a5);
          b.box(s*5.399,h+.919,u*.872+k*.408,.072,.106,.366,0x797767)
        }
        for(const y of [.118,2.518])b.box(s*5.276,h+y,u*1.76,.169,.189,.168,0x424951);
      }
      for(const y of [.12,2.546])b.box(0,h+y,s*1.783,10.51,.151,.057,c);
      b.box(-3.923,h+1.69,s*1.82,1.525,.188,.012,0xffedd0);
      b.box(-4.234,h+1.34,s*1.82,.9,.103,.016,0xffedd0)
    }
    if(!side&&t===0)placard(root,2.846,h+1.364,1.829,2.893,.663,'N° '+(37+o.id),'#303e46')
  }
}
function van(b,o,root){
  if(o.d>o.w)root.rotation.y=PI/2;
  const main=[0x43a59a,0xdfebe0,0xe08d2c][o.v],panel=[0x336e66,0xc63e2e,0xce5b22][o.v],v=o.v;
  b.box(0,.67,0,5.318,.742,2.369,main,0,.122);
  b.box(-2.29,1.053,0,.786,.439,2.331,main,0,.092);
  b.box(0,.373,0,5.148,.144,2.443,0x34393a);
  b.box(v===1?.921:.594,v===1?1.658:1.349,0,v===1?3.404:3.787,v===1?1.44:.894,2.375,main,0,.081);
  b.box(v===1?-1.315:-1.43,1.439,0,1.17,.931,2.189,0x193a49,[0,0,.188],.08);
  b.box(v===1?.378:.315,v===1?2.326:1.918,0,v===1?4.277:4.332,.131,2.337,main,0,.055);
  for(const s of [-1,1]){
    for(const x of [-1.697,1.743]){
      b.tube(x,.432,s*1.193,.456,.24,0x242532,14,.456,[PI/2,0,0]);
      b.tube(x,.432,s*1.328,.264,.062,0x81857f,10,.264,[PI/2,0,0]);
      b.tube(x,.432,s*1.364,.121,.067,0x384049,10,.121,[PI/2,0,0])
    }
    b.box(0,.886,s*1.189,5.175,.17,.042,panel);
    b.box(-1.199,1.509,s*1.117,.936,.661,.068,0x275364);
    b.box(-1.703,1.38,s*1.145,.11,1.117,.098,main,[0,0,-.391]);
    b.box(-2.663,.986,s*.825,.086,.273,.533,0xffeba2);
    b.box(2.671,.877,s*1,.075,.411,.21,0xc83122);
    b.box(-1.463,1.369,s*1.295,.221,.297,.122,0x333e48);
    if(v===1){
      b.box(1.455,1.694,s*1.19,.823,.261,.044,0xda432a);
      b.box(1.455,1.694,s*1.197,.268,.827,.049,0xda432a);
      b.box(-1.261,2.457,s*.534,.39,.192,.796,s>0?0xe94336:0x4e9dac)
    }else for(let k=0;k<3;k++)b.box(-.161+.968*k,1.48,s*1.183,.832,.572,.05,0x264751)
  }
  if(v===1){
    b.box(.935,2.408,0,.422,.021,1.355,0xde412f);b.box(.935,2.412,0,1.35,.023,.416,0xde412f);
  }else for(let i=0;i<5;i++)b.box(.375,2.002,(i-2)*.39,3.94,.049,.065,panel);
  b.box(-2.716,.592,0,.148,.19,2.46,0x42444a);
  b.box(-2.702,.989,0,.132,.279,.863,BLACK);
  for(let i=0;i<3;i++)b.box(-2.778,.893+i*.096,0,.031,.038,.797,0xb3aaa1)
}
function crate(b,o){
  const {w,d,h,v}=o,col=v?0x728678:0xba8250,ed=v?0x3e594f:0x81533a;
  b.box(0,h/2,0,w-.069,h-.114,d-.069,col,0,.044);
  for(const s of [-1,1]){
    b.box(s*w*.396,h/2,0,.112,h,d+.028,ed);
    b.box(0,h/2,s*d*.403,w+.03,h,.115,ed);
    b.box(0,h*.955,0,w*.903,.118,.121,ed,s*.78);
    for(const y of [.08,h-.08])b.box(0,y,0,w+.05,.121,d+.06,ed);
    b.box(0,h*.486,d*s*.494,1.56*h*.75,.101,.073,ed,[0,0,s*.68]);
  }
  b.box(0,h+.009,0,w*.934,.049,.126,0x64534a,.78);
  b.box(.13,h+.037,0,.422,.031,.332,0xe0d09a)
}
function concrete(b,o,root){
  const gate=o.k==='gate',wall=o.k==='wall',long=Math.max(o.w,o.d),w=Math.min(o.w,o.d);
  if(o.d>o.w)root.rotation.y=PI/2;
  b.box(0,o.h/2,0,long,o.h,w,wall?0x6d7678:0xcac2a6);
  b.box(0,.168,0,long+.078,.326,w+.241,0x606361);
  b.box(0,o.h,0,long+.08,.093,w+.06,0xcabf9d);
  if(wall){
    for(let x=-long/2+.2;x<long/2;x+=3.5){
      b.box(x,1.37,0,.237,2.83,w+.287,0x89908a);
      b.box(x,2.85,0,.218,.204,w+.094,0xf2a628)
    }
  }else{
    for(let j=0;j<2;j++){
      const s=j?1:-1;
      b.box(0,o.h*.64,s*(w/2+.02),long,.47,.066,0xffb323);
      for(let x=-long/2+.38;x<long/2-.1;x+=.66)b.box(x,o.h*.64,s*(w/2+.065),.327,.551,.041,0x293539,[0,0,-.42]);
    }
    for(let x=-long/2+.296;x<long/2;x+=.558)b.box(x,o.h+.061,0,.301,.045,w*.88,Math.round((x+3)*1.8)%2?0x243134:0xffba23);
    for(const s of [-1,1])b.tube(s*(gate?4.231:1.579),o.h+.157,0,.162,.32,0xe64327)
  }
}
function frond(b,x,y,z,a,rise,l,sw,color,tear=true){
  const cx=Math.cos(a),cz=Math.sin(a);
  const pt=(u,d=0,v=0)=>[x+cx*l*u-cz*d,y+l*(rise*u-.64*u*u)+v,z+cz*l*u+cx*d];
  const width=u=>sw*(Math.sin(PI*(u*.94+.035))**.61);
  for(const s of [-1,1])for(let j=0;j<9;j++){
    const f=j/9,g=(j+1)/9,a=pt(f),c=pt(g);
    const n=tear&&j>1&&j%3===1,dx=n?.65:1;
    const d=pt(Math.min(.998,f+.087),width(f)*s*dx,-.38*width(f)),e=pt(Math.min(1,g+.08),width(g)*s,-.29*width(g));
    b.quad(a,c,e,d,mix(color,s>0?0xd8e859:0x134d42,(j%2*.03+.085)*(s>0?1:2)));
    if(j%3===0)b.rod(a,pt(Math.min(1,f+3/9)),.028,0x6a973a,.019,5)
  }
}
function palm(b,o){
  const h=o.h,offset=Math.sin(o.x*5)*.58;
  const path=t=>[offset*t*t,t*h,-.29*t*t];
  for(let j=0;j<14;j++)b.rod(path(j/14),path((j+1)/14),.242-j*.007,[0x98623d,0xaa7546,0x835038][j%3],.207-j*.007,7);
  for(let j=0;j<11;j++){
    const l=j<7?2.614+Math.sin(j)*.37:1.683;
    frond(b,offset,h-.08,-.29,o.z+j*2.4,j<7?.298+(j%3)*.1:1.066,l,j<7?.43:.323,
      [0x2b8a4e,0x338c45,0x6dae3c,0x1a7250,0x6b9f30][j%5])
  }
  for(let j=0;j<4;j++)b.rock(offset+.232*Math.cos(j*1.57),h-.223,-.29+.216*Math.sin(j*1.57),.208,.236,.21,j%2?0x947029:0x6d8639)
}
function garden(b,o){
  b.box(0,.267,0,o.w,.545,o.d,0xb59a75);
  b.box(0,.505,0,o.w+.135,.178,o.d+.135,0xe6d3a5);
  b.box(0,.602,0,o.w-.198,.101,o.d-.196,0x64563c);
  let r=seeded(31+o.id);
  for(let j=0;j<o.w*o.d*1.6;j++){
    const x=(r()-.5)*(o.w-.59),z=(r()-.5)*(o.d-.641);
    b.rock(x,.7+r()*.203,z,.542,.274+r()*.326,.466,[0x3d8949,0x64993e,0x81b243,0x2f7753][j%4],[.12,j,.07]);
    if(j%3===0)b.rock(x,1.263,z,.136,.127,.108,0xfd6634)
  }
}
function tower(b,o,root){
  b.tube(0,.51,0,2.57,1.02,0x586167,12,2.3);
  for(let j=0;j<5;j++)b.tube(0,1.63+1.24*j,0,2.18-.226*j,1.252,j%2?0xc94732:0xffefce,12,1.954-.226*j);
  b.tube(0,7.18,0,1.685,.267,0x393d44,16);
  b.tube(0,7.953,0,1.006,1.393,0x224352,12);
  for(let j=0;j<14;j++){
    const a=TAU*j/14;
    b.tube(Math.cos(a)*1.563,7.621,Math.sin(a)*1.563,.039,.794,0x394951,6);
    if(j%2===0)b.tube(Math.cos(a),8,Math.sin(a),.078,1.347,0x293842,6)
  }
  b.torus(0,8.04,0,1.566,.038,0x353c43,[PI/2,0,0]);
  b.tube(0,9.091,0,1.47,.992,0xb3332d,14,.257);b.tube(0,9.747,0,.103,.78,0x303b40);
  b.ov(0,10.151,0,.189,.189,.189,0xffb944);
  b.box(0,1.48,2.159,1.02,2.11,.123,0x2b4247);
  b.box(.252,1.321,2.249,.205,.099,.102,0xffb841);
  placard(root,0,2.979,1.946,2.12,.48,'灯　塔','#134947')
}
function radio(b,o,root){
  b.box(0,1.15,0,3.499,2.3,2.901,0x486358,0,.052);
  b.box(0,2.327,0,3.678,.202,3.158,0xbdb895);
  for(let j=0;j<8;j++)b.box(-.726,1.666-.144*j,1.46,1.287,.083,.078,0x213033);
  b.box(.896,1.086,1.482,.99,1.88,.16,0x293e42);
  b.box(.923,1.262,1.573,.637,.496,.057,0x66edbb);
  b.tube(-.7,4.438,0,.08,4.1,0x38414c);
  b.tube(-.7,6.5,0,.157,.325,0xff5f3e);
  b.tube(.6,2.966,0,.136,1.21,0x313c44);
  b.tube(.6,3.692,0,.467,.47,0xd7d6ca,16,1.046,[.674,0,.56]);
  b.rod([.6,3.7,0],[.056,4.394,.666],.054,0x5c5e5e);
  placard(root,0,2.166,1.662,1.846,.415,'港口电台','#a84825')
}
function fieldDevice(b,o){
  const steel=0x233942,trim=0xffad3f,shell=0xc2c6b8;
  b.box(0,.115,0,1.35,.23,.9,steel);
  if(!o.v){
    b.box(0,.934,0,1.18,1.51,.72,0x196769);
    b.box(0,1.7,0,1.28,.115,.816,trim);
    b.box(0,.897,.375,.89,1.04,.05,steel);
    for(const s of [-1,1])b.rod([s*.24,.77,.42],[s*.24,1.181,.614],.051,shell);
    b.box(0,1.18,.611,.742,.143,.153,0xf7462e);
  }else if(o.v===1){
    b.box(0,.54,0,1.111,.76,.756,0xb35d27);
    b.box(0,.53,.392,.67,.41,.074,steel);
    b.box(-.133,.561,.444,.278,.246,.052,0x6df0c3);
    b.tube(0,2.196,0,.066,2.676,steel);
    for(let j=0;j<4;j++)b.box(0,2.057+j*.408,0,1.416-.163*j,.076,.084,shell);
    b.tube(0,3.541,0,.115,.206,trim)
  }else{
    b.tube(0,.505,0,.422,.673,trim,12,.275);
    b.tube(0,.923,0,.478,.198,steel);
    b.tube(0,1.171,0,.362,.383,0xc5e5ff);
    b.tube(0,1.389,0,.404,.073,steel);
    for(let j=0;j<6;j++)b.tube(.366*Math.cos(j*PI/3),1.17,.366*Math.sin(j*PI/3),.032,.39,steel,5)
  }
}
function generator(b){
  const dark=0x253640,iron=0x526270,tank=0xe88a32;
  b.box(0,.104,0,2.18,.202,1.034,dark,0,.055);
  b.box(-.09,.482,0,1.75,.534,.867,iron,0,.06);
  b.box(-.09,.932,0,1.864,.383,.862,tank,0,.081);
  b.tube(.417,1.137,0,.128,.109,dark,10);
  b.tube(-.466,.472,.451,.275,.173,dark,16,.273,[PI/2,0,0]);
  for(let i=-3;i<=3;i++)b.box(-.466,.475+i*.061,.539,.388-.01*i**2,.029,.029,iron);
  b.box(.421,.521,.484,.671,.387,.124,dark,0,.033);
  b.box(.344,.548,.553,.299,.194,.033,0x70d4b8);
  b.tube(.625,.576,.57,.061,.086,0xe94a32,8,.061,[PI/2,0,0]);
  for(const s of [-1,1]){
    for(const side of [-1,1])b.tube(s,.679,side*.436,.046,1.05,dark);
    b.rod([s,1.19,-.448],[s,1.19,.448],.056,dark);
    b.rod([-1,1.19,s*.431],[1,1.19,s*.431],.044,dark)
  }
  sweep(b,[[-.99,.462,.071],[-1.34,.205,-.036],[-1.333,.109,-.49],[-.88,.486,-.995]],.05,0x29303c)
}
const propFuncs={generator,relay:fieldDevice,shop,van,box:crate,palm,garden,radio,tower,wall:concrete,gate:concrete,stop:concrete,cargo};
function coconutCraft(parent){
  const root=group(parent),b=new Body(),rotor=group(root,0,2.918,0);
  // A broad, hollow green shell with an ivory lip. The key and leaf rotor
  // reproduce the visual motifs of the user's island countdown.
  b.ov(0,1,0,1.4,.959,1.267,0x719c29,0,22);
  b.tube(0,1.314,0,1.28,.46,0x9eba33,20,1.226);
  b.tube(0,1.562,0,1.224,.052,0xffe6a4,20);
  b.torus(0,1.635,0,1.177,.096,0xfff0ce,[PI/2,0,0],24);
  b.tube(0,1.632,0,1.066,.117,0x4e382b,20,1.075);
  b.box(-.493,1.839,0,.32,.786,1.026,0xd76b2f,[0,0,.221],.113);
  for(const s of [-1,1]){
    b.rod([-.98,.147,s*.746],[1.141,.147,s*.746],.074,0xf18623);
    b.rod([1.141,.147,s*.746],[1.416,.271,s*.746],.077,0xf18623);
    for(const x of [-.56,.581])b.rod([x,.181,s*.746],[x,.663,s*.424],.065,0xd46522)
  }
  b.box(-1.581,1.061,0,1.042,.225,.224,0xf29127,[0,0,.08]);
  b.profile([[-1.862,1.05],[-2.301,1.754],[-2.633,1.749],[-2.346,.976],[-2.04,.737]],.163,0xf08126);
  b.rod([-.8,1.657,0],[-.799,2.664,0],.075,0xb7b4a6);
  b.rod([-.799,2.664,0],[0,2.924,0],.071,0xdbbb75);
  b.rod([.415,1.656,0],[.277,2.066,0],.056,0x242f39);
  b.ov(.268,2.127,0,.157,.157,.157,0xdf482b);
  b.rod([-.397,1.014,1.105],[-.482,1.013,1.597],.115,0xf2aa21);
  for(const s of [-1,1])b.torus(-.457,1.03+s*.196,1.609,.176,.064,0xffb824,[0,.28,.46],13);
  b.done(root);
  const r=new Body();
  r.ov(0,.023,0,.21,.184,.204,0xe0361e);
  for(const s of [0,PI])frond(r,0,.041,0,s,.511,2.879,.539,0x6db82b);
  r.done(rotor);
  return {root,rotor}
}

// Coastal old town. Street plates belong to the facades, never to the HUD.
// A lane may wrap or meet a differently named lane on this fictional island.
const QUAY_STREETS=[
 ['长堤路','CHANGDI LU'],['中山路','ZHONGSHAN LU'],['得胜沙路','DESHENGSHA LU'],
 ['水巷口','SHUIXIANG KOU'],['博爱北路','BOAI BEILU'],['新华北路','XINHUA BEILU']
];
const arcadeLane=o=>o.z>90?5:o.z>58?0:o.z>28?1:2;
function enamelPlate(parent,x,y,z,key,w,tilt=-.45){
  const [han,roman]=QUAY_STREETS[key],id='street-'+key;
  if(!signCache.has(id)){
    const tex=texture(512,176,(c,W,H)=>{
      c.fillStyle=key>=3?'#006857':'#124f78';c.fillRect(0,0,W,H);
      c.fillStyle=c.strokeStyle='#f4ffe7';c.lineWidth=5;c.strokeRect(7,7,W-14,H-14);
      c.textAlign='center';c.textBaseline='middle';c.font='800 94px "PingFang SC",sans-serif';
      c.fillText(han,256,66,443);c.font='700 33px Arial,sans-serif';c.fillText(roman,256,137,418);
      for(const x of [24,488])for(const y of [23,153]){c.fillStyle='#9abfc8';c.beginPath();c.arc(x,y,5,0,TAU);c.fill()}
    });
    tex.anisotropy=2;signCache.set(id,new T.MeshBasicMaterial({map:tex,color:0xb5dded}))
  }
  const sign=meshAt(parent,unitPlane,signCache.get(id),x,y,z,[tilt,0,0]);
  sign.scale.set(w,w*.34375,1);sign.name=han;return sign
}
// Shallow arch with a solid soffit, a stone archivolt and a raised keystone.
function oldArch(b,x,y,z,r,h,t,jamb,paint){
  const points=[];
  for(let i=0;i<=14;i++){
    const a=PI*i/14;points.push([x+(r+t)*Math.cos(a),y+(h+t)*Math.sin(a)])
  }
  for(let i=14;i>=0;i--){
    const a=PI*i/14;points.push([x+r*Math.cos(a),y+h*Math.sin(a)])
  }
  b.profile(points,jamb,paint,z,0);
  b.box(x,y+h+t*.47,z+jamb*.49,t*1.42,t*1.55,.12,0xffedc7)
}
function fanlight(b,x,y,z,r,h,trim){
  let prev;
  for(let i=0;i<=12;i++){
    const a=i*PI/12,p=[x+r*Math.cos(a),y+h*Math.sin(a),z];
    if(prev)b.tri([x,y,z],prev,p,0x22454a);
    if(i%2===0&&i&&i<12)b.rod([x,y,z+.019],[p[0],p[1],z+.019],.034,trim,.03,5);
    prev=p
  }
}
function oldFacade(b,root,o,lane,close=false){
  const {w,h,d,v}=o,sz=d/2,side=w/2,stone=0xffe7b2,cornice=0xd7b889;
  const paint=[0xefcb8d,0x86b2a8,0xc08363,0xe5bfa3,0xb6c5af][v];
  const trim=[0x3d756b,0x904d37,0x395a64,0x774c39,0x436a64][v];
  const sideAxis=(DOOR_HALF+.119+side-.211)*.5,span=side-.34-DOOR_HALF,porch=sz+(close?1.32:.475);
  const spring=2.43,soffit=h-.37;
  const lamps=new Body();
  for(const s of [-1,1]){
    const x=s*sideAxis;
    b.box(x,h-.12,(porch+sz)*.5,span+.19,.32,porch-sz+.41,cornice);
    oldArch(b,x,spring,porch,span*.5-.19,.866,.209,.436,stone);
    fanlight(b,x,2.28,sz+.29,span*.5-.23,.809,trim);
    b.box(x,2.286,sz+.34,span-.294,.111,.219,trim);
    for(const X of [s*(side-.198),s*(DOOR_HALF+.133)]){
      b.box(X,spring*.5,porch,.336,spring,.382,stone);
      b.box(X,.341,porch,.392,.682,.46,0x716652);
      b.box(X,1.535,porch+.204,.126,1.42,.021,cornice);
      for(const Y of [.684,spring-.183,spring])b.box(X,Y,porch,Y===spring?.59:.468,.119,.512,cornice);
    }
    for(let j=0;j<4;j++)b.box(x+(j-1.5)*span*.226,soffit+.064,porch+.112,.135,.21,.245,stone);
    // Short pendants hang over the boarded windows, clear of the entrance.
    const l=x+s*(span*.5-.52);
    b.rod([l,3.526,porch+.2],[l,3.526,porch+.849],.045,0x312a29);
    b.tube(l,3.316,porch+.748,.024,.408,0x302322,5);
    b.tube(l,3.146,porch+.748,.18,.09,0x873323);
    lamps.ov(l,2.922,porch+.748,.234,.253,.228,v%2?0xfadb90:0xfb5c2a);
    b.tube(l,2.689,porch+.748,.119,.084,0x591f19);
    b.tube(l,2.562,porch+.748,.039,.18,0xc58b33,6);
  }
  // A recessed middle lintel leaves the entire player silhouette visible.
  if(close)oldArch(b,0,2.634,porch,DOOR_HALF-.034,.853,.191,.402,stone);
  const upper=close?3.373:1.926,face=porch-.153;
  b.box(0,h+upper*.5-.145,face-.258,w+.154,upper+.192,.653,paint);
  for(const [y,win,depth,col] of [[h-.193,.235,.83,stone],[h+.024,.128,.945,cornice],[h+upper-.091,.224,.813,stone],[h+upper+.09,.142,.984,cornice]]){
    b.box(0,y,face-.114,w+.396,win,depth,col);
  }
  const count=close?5:3;
  for(let j=0;j<count;j++){
    const x=(j-(count-1)/2)*w/count,windowW=close?Math.min(w/count*.553,1.65):Math.min(w*.139,1.511);
    if(!close&&j===1)continue;
    const r=windowW*.48,h0=h+upper*.157,h1=h+upper*.684,rise=upper*.182;
    b.box(x,(h0+h1)/2,face+.102,windowW+.096,h1-h0,.142,0x192e32);
    b.box(x,h0,face+.162,windowW+.38,.14,.364,stone);
    oldArch(b,x,h1,face+.194,r,rise,.121,.174,stone);
    fanlight(b,x,h1,face+.189,r,rise,stone);
    for(const s of [-1,1]){
      b.box(x+s*(r+.063),.5*(h0+h1),face+.179,.109,h1-h0,.181,stone);
      b.box(x+s*r*.527,.5*(h0+h1),face+.205,r*.865,h1-h0-.07,.084,trim);
      for(let k=0;k<(close?8:4);k++)b.box(x+s*r*.527,lerp(h0,h1,(k+.56)/(close?8:4)),face+.271,r*.735,.073,.084,mix(trim,stone,.118),[.194,0,0])
    }
    if(close){
      b.box(x,h+.15,face+.375,windowW+.641,.153,.576,cornice);
      for(let k=-3;k<=3;k++)b.tube(x+k*(windowW+.474)/6,h+.545,face+.548,.048,.739,stone,6);
      b.box(x,h+.919,face+.534,windowW+.677,.123,.174,stone);
    }
  }
  // Stepped gables, floral medallions and clay copings.
  const top=h+upper+.13,r=Math.min(2.84,w*.227);
  for(const s of [-1,1]){
    const x=s*(side-.174);
    b.box(x,h+upper*.523,face+.145,.325,upper+.152,.306,stone);
    b.box(x,top+.23,face,.489,.525,.426,cornice);b.ov(x,top+.561,face,.139,.196,.141,stone);
    for(let i=0;i<2;i++)b.box(s*(r+.21+i*.408),top+.246-i*.088,face,.44,.47-i*.165,.491,stone)
  }
  if(v%2===0){
    b.profile([[-r,top-.1],[r,top-.1],[0,top+1.128]],.41,paint,face,0);
    for(const s of [-1,1])b.box(r*.5*s,top+.561,face,Math.sqrt(r*r+1.27)+.227,.166,.571,stone,[0,0,-s*Math.atan2(1.122,r)])
  }else{
    for(let k=-2;k<=2;k++){
      const height=.96-.274*Math.abs(k);
      b.box(k*r*.4,top+height*.5,face,r*.4+.008,height,.44,paint);
      b.box(k*r*.4,top+height,face,r*.4+.153,.124,.583,stone)
    }
  }
  b.torus(0,top+.427,face+.228,.31,.077,stone,0,14);
  b.box(0,top+.427,face+.23,.296,.296,.046,trim,[0,0,PI/4]);
  const angle=close?-.028:-.5,Y=close?h-.267:h+.99,Z=porch+.43;
  const size=Math.min(5.012,w*.443);
  b.box(0,Y,Z,size+.216,1.003,.19,0x493324,[angle,0,0]);
  const label=placard(root,0,Y+.123*Math.sin(-angle),Z+.123*Math.cos(angle),size,.875,o.name,signColors[v]);
  label.rotation.x=angle;
  const plateWidth=clamp(span-.514,1.74,3.5),X=-sideAxis,py=3.066,pz=porch+.456,pa=close?-.105:-.686;
  b.box(X,py,pz,plateWidth+.065,plateWidth*.344+.073,.137,0x243536,[pa,0,0]);
  enamelPlate(root,X,py-.084*Math.sin(pa),pz+.084*Math.cos(pa),lane,plateWidth,pa);
  lamps.done(root,SHINE,false)
}

// Four working faces share the concrete and tile kit in the cutscene and
// beyond the playable seawall. The hands are geometric and turn independently.
function wharfClock(parent,x,z,scale=1){
  const root=group(parent,x,0,z);root.scale.setScalar(scale);
  root.name='长堤路 · 老钟楼';
  const b=new Body(),brick=0xa04c3d,trim=0xffd7a1,shade=0x985e45,green=0x345353;
  b.box(0,-.354,0,6.69,.87,6.69,0x595453);
  for(let j=0;j<4;j++)b.box(0,.129+j*.124,0,5.655-j*.305,.173,5.655-j*.305,j%2?0xa69078:0xe6c9a0);
  b.box(0,7.902,0,4,14.84,4,brick);
  for(const h of [.531,3.58,6.026,8.471,10.998,15.337]){
    b.box(0,h,0,4.328,.162,4.328,shade);
    b.box(0,h+.13,0,4.513,.144,4.513,trim);
    b.box(0,h+.283,0,4.234,.117,4.234,0xbd8060)
  }
  for(const s of [-1,1])for(const j of [-1,1]){
    b.box(s*1.903,7.905,j*1.903,.43,14.646,.43,0xb95a44);
    for(const y of [3.114,5.678,8.091,10.61,14.859]){
      b.box(s*1.939,y,j*1.939,.41,.208,.41,trim);
      b.box(s*1.939,y+.156,j*1.939,.51,.165,.51,shade)
    }
    b.tube(s*2,15.882,j*2,.196,.84,trim,8,.099);
    b.ov(s*2,16.36,j*2,.133,.165,.133,shade)
  }
  b.tube(0,16.101,0,2.991,1.369,green,4,.165,PI/4);
  b.tube(0,17.48,0,.095,1.991,trim,7,.019);b.ov(0,16.939,0,.221,.241,.224,shade);
  b.done(root,PLAIN,false);
  if(!signCache.has('harbor-clock')){
    const tex=texture(512,512,(c,w,h)=>{
      c.translate(256,256);const g=c.createRadialGradient(-68,-62,12,0,0,256);
      for(const [t,col] of [[0,'#fffada'],[.81,'#ffdf99'],[.96,'#ffa33c'],[1,'#a65416']])g.addColorStop(t,col);
      c.fillStyle=g;c.fillRect(-256,-256,w,h);
      c.textAlign='center';c.textBaseline='middle';c.fillStyle=c.strokeStyle='#402a22';c.lineWidth=4;
      for(const r of [244,211,125]){c.beginPath();c.arc(0,0,r,0,TAU);c.stroke()}
      c.font='bold 52px Georgia,serif';
      for(let i=1;i<=60;i++){
        const a=i*TAU/60;
        c.save();c.rotate(a);c.fillRect(i%5?-1.7:-4.7,-242,i%5?3.4:9.4,i%5?17:29);c.restore();
        if(i%5===0)c.fillText(['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][i/5%12],171*Math.sin(a),3-171*Math.cos(a))
      }
    });
    signCache.set('harbor-clock',new T.MeshBasicMaterial({map:tex}));
    const wall=texture(256,1024,(c,w,h)=>{
      const rnd=seeded(1972);
      c.fillStyle='#deb68c';c.fillRect(0,0,w,h);
      for(let j=0;j<80;j++)for(let i=-1;i<10;i++){
        const m=rnd();
        c.fillStyle='rgb('+Math.floor(134+71*m)+','+Math.floor(58+31*m)+','+Math.floor(42+27*m)+')';
        c.fillRect((i+(j%2)*.5)*25.6,j*12.8,24.85,12.04)
      }
    });
    signCache.set('clock-wall',new T.MeshLambertMaterial({map:wall}));
  }
  const hands=[];
  for(let i=0;i<4;i++){
    const q=group(root);q.rotation.y=i*PI/2;
    const face=new Body(),lit=new Body();
    meshAt(q,unitPlane,signCache.get('clock-wall'),0,7.948,2.004).scale.set(3.71,14.664,1);
    for(let j=0;j<4;j++){
      const y=[.71,3.889,6.34,8.789][j],H=j?1.276:1.916,w=j?.858:1.43;
      face.box(0,y+H*.5,2.021,w,H,.037,0x1d3039);
      fanlight(face,0,y+H,2.043,w/2,.544,green);
      oldArch(face,0,y+H,2.076,w/2,.545,.134,.124,trim);
      face.box(0,y+.022,2.091,w+.579,.11,.237,trim);
      for(const s of [-1,1]){
        face.box(s*(w/2+.069),y+H/2,2.066,.137,H,.148,trim);
        face.box(s*1.381,y+.803,2.068,.123,1.565,.091,shade);
        if(j)lit.box(s*w*.218,y+H*.54,2.061,w*.341,H*.805,.039,0xffb15e)
      }
      if(j)face.box(0,y+H*.62,2.089,w,.065,.029,green)
    }
    face.profile([[-2.141,15.496],[2.141,15.496],[0,17.475]],.198,brick,2,0);
    for(const s of [-1,1]){
      face.box(1.091*s,16.526,2,3.146,.221,.392,trim,[0,0,-s*.747]);
      face.box(1.126*s,16.671,2,3.246,.121,.482,green,[0,0,-s*.747]);
    }
    face.torus(0,16.241,2.111,.278,.089,trim);
    const y=13.309;
    face.torus(0,y,2.139,1.62,.169,shade,0,36);
    face.torus(0,y,2.248,1.583,.082,trim,0,40);
    face.torus(0,y,2.226,1.486,.084,green,0,48);
    meshAt(q,primitive('dial',()=>new T.CircleGeometry(1.479,56)),signCache.get('harbor-clock'),0,y,2.201);
    face.done(q,PLAIN,false);lit.done(q,SHINE,false);
    const needles=[];
    for(const [n,len,thickness] of [[0,.81,.109],[1,1.151,.065],[2,1.289,.029]]){
      const hand=group(q,0,y,2.259+.034*n),d=new Body(),t=n===2?0xb33319:0x282126;
      d.box(0,len*.387,0,thickness,len*1.2,.028,t);
      if(n!==2)d.box(0,len*.725,0,thickness*1.639,thickness*1.639,.03,t,[0,0,PI/4]);
      d.ov(0,0,0,.126-.026*n,.126-.026*n,.024,t,0,14);d.done(hand,SHINE,false);needles.push(hand)
    }
    hands.push(needles)
  }
  function set(seconds){
    const tick=Math.floor(seconds),ease=smooth(0,.147,seconds-tick);
    for(const [hour,minute,second] of hands){
      hour.rotation.z=-TAU*(seconds/43200);minute.rotation.z=-TAU*(seconds/3600);second.rotation.z=-TAU*(tick+ease)/60
    }
  }
  set(0);return {root,set}
}

;
// Room geometry is authored in metres, relative to the same fixed origin
// as the street facade. The only animated decision is which pieces to show.
const STORE_PAINT=[
  [0xcbdab4,0x31776d,0xd7a15e], [0xa6c7c4,0x277f91,0xdd733f],
  [0xb7cbc5,0x355778,0xe68d51], [0xcdbda1,0x7f4138,0xd0985f],
  [0xc2c7a7,0x39655d,0xdeae67]
];
function shopDeck(o){
  const density=32,n=Math.round(o.w*density),m=Math.round(o.d*density);
  const tex=texture(n,m,(c,w,h)=>{
    const rnd=seeded(237+o.id),v=o.v,wood=!o.facility&&(v===1||v===3||v===4);
    const rect=(x,z,u,d,col)=>{c.fillStyle=col;c.fillRect(x-u/2,z-d/2,u,d)};
    c.scale(density,density);c.translate(o.w/2,o.d/2);
    const hw=o.w/2,hd=o.d/2;
    rect(0,0,o.w,o.d,'#484542');
    if(wood){
      const a=v===1?['#99836d','#ab9179','#94816e','#867b6d']:['#9d7056','#ad8061','#94674e','#b18869'];
      for(let z=-hd+.194;z<hd+.38;z+=.388){
        for(let x=-hw-rnd()*2.4;x<hw+2.4;x+=2.4){
          rect(x,z,2.378,.37,a[Math.floor(rnd()*4)]);
          for(let i=0;i<4;i++)rect(x+(rnd()-.5),z+(rnd()-.5)*.28,.29+rnd()*.78,.024,'#372e2521');
        }
      }
    }else{
      const s=v===2?.66:.828;
      for(let i=0;i<=Math.ceil(o.w/s);i++)for(let j=0;j<=Math.ceil(o.d/s);j++){
        const x=-hw+(i+.5)*s,z=-hd+(j+.5)*s,even=(i+j)%2;
        rect(x,z,s-.025,s-.025,(o.facility==='clinic'?['#bccdc9','#9caeab']:o.facility?['#737e87','#818990']:v===2?['#b7c6c5','#768688']:['#b6b6a9','#aaa99b'])[even]);
        rect(x,z,s-.025,s-.025,'rgba(18,30,38,'+(rnd()*.118)+')');
        if(v===0)rect(x+s*.5,z+s*.5,.138,.138,'#537470')
      }
    }
    // Stockroom tiling, entry mat, and a worn runner in the inn.
    const partition=-hd+.314*o.d;
    rect(0,(-hd+partition)/2,o.w,partition+hd,'#747d78cc');
    for(let i=-hw+.5;i<hw;i+=.69)rect(i,(-hd+partition)/2,.04,partition+hd,'#3f4b4b69');
    rect(0,partition,o.w,.124,'#baa47d');
    if(o.facility){
      const med=o.facility==='clinic';
      rect(.133,2.36,.174,6.257,med?'#288981':'#d9b550');
      rect(1.786,-.684,3.414,.164,med?'#288981':'#d9b550');
      if(!med)for(let j=0;j<15;j++)rect(-5.958+.318*j,partition+.325,.177,.208,j%2?'#333841':'#f2ca71')
    }else if(v===4){
      rect(.21,1.11,2.85,hd-.428,'#71382d');
      for(const s of [-1,1]){
        rect(.21+1.16*s,1.11,.089,hd-.68,'#dfb96b');
        rect(.21+1.273*s,1.11,.04,hd-.62,'#d99062')
      }
      for(let y=1.25-hd*.45;y<hd-.94;y+=1.43){
        c.save();c.translate(.21,y);c.rotate(Math.PI/4);
        rect(0,0,.912,.912,'#a95e41');rect(0,0,.69,.69,'#603737');rect(0,0,.25,.25,'#c49256');c.restore()
      }
    }
    rect(0,hd-.87,2.94,1.47,'#293738');
    for(let j=-7;j<=7;j++)rect(.18*j,hd-.87,.058,1.269,'#53635c');
    for(const a of o.parts){
      for(let j=0;j<6;j++){
        const pad=.11+j*.146;
        rect(a.x-o.x+.056,a.z-o.z+.064,a.w+pad,a.d+pad,j<3?'#030b1425':'#030b140e')
      }
    }
    // Small evidence of hurried departure. Baked once, including grime.
    for(let j=0;j<77;j++){
      c.save();c.translate((rnd()-.5)*o.w,(rnd()-.5)*o.d);c.rotate(rnd()*PI);
      if(j%4===0){
        rect(.03,.036,.236,.328,'#35241a52');rect(0,0,.209,.305,j%8?'#e8ceb4':'#f6ead7');
        rect(0,-.089,.157,.054,'#53706f');rect(0,.052,.135,.04,'#ae9585')
      }else rect(0,0,.054+rnd()*.229,.026+rnd()*.068,j%2?'#241d1b62':'#ecd59864');
      c.restore()
    }
    c.save();c.translate(-.78,hd-2.21);c.rotate(.276);
    for(let j=0;j<13;j++){
      const x=(j%2?-.17:.17)+Math.sin(j*.35)*.315,y=-j*.529;
      c.globalAlpha=1-j*.056;
      ellipse(c,x,y,.084,.173,'#461119ac',.15);rect(x-.019,y+.224,.144,.071,'#461119ac')
    }
    c.restore();
    for(let i=0;i<50;i++)ellipse(c,1.23+(rnd()-.36)*1.477,partition+.692+(rnd()-.48)*.751,rnd()*.162+.024,rnd()*.136+.024,'#61151a85',rnd()*2);
    const vignette=c.createRadialGradient(0,0,1.21,0,0,Math.max(hw,hd)*1.276);
    vignette.addColorStop(0,'#03121600');vignette.addColorStop(.72,'#16212621');vignette.addColorStop(1,'#0f151e91');
    rect(0,0,o.w,o.d,vignette);
  });
  tex.anisotropy=2;
  return cel(new T.MeshLambertMaterial({map:tex}))
}
function entranceDetail(parent,o){
  const b=new Body(),d=o.d/2;
  // A static step and metal jambs span precisely the gap in the colliders.
  b.box(0,.029,d+.277,3.483,.057,.726,0x605d53);
  b.box(0,.049,d+.692,3.491,.061,.136,0xdbc890);
  b.box(0,.022,d+1.057,2.196,.036,.72,0x3d4a44);
  for(const s of [-1,1]){
    b.box(s*(DOOR_HALF+.085),.443,d+.197,.328,.888,.393,0x2e494a);
    b.box(s*(DOOR_HALF+.085),.892,d+.197,.352,.067,.448,0x97d9b9);
    for(let i=0;i<4;i++)b.box(s*(.712+i*.216),.063,d+.341,.117,.033,.446,i%2?0xeabe61:0x322d28,.36);
    for(const z of [.973,1.262]){
      b.box(s*.207,.055,d+z,.544,.026,.106,0x9fffe1,-s*.512)
    }
  }
  b.done(parent,PLAIN,false)
}
function dressRoom(o,parent){
  const room=group(parent),b=new Body(),lit=new Body();
  const [paint,accent,honey]=o.facility==='clinic'?[0xbdd4ce,0x1d7878,0x90c9af]:o.facility?[0xb4c2c7,0x284669,0x87a4b5]:STORE_PAINT[o.v],hw=o.w/2,hd=o.d/2;
  const dark=0x29363b,wood=0x895337,cream=0xf2e1b0,trim=0x614431;
  const tile=floorPatch(room,0,0,o.w-.078,o.d-.078,.009,shopDeck(o));tile.receiveShadow=true;
  const stockColors=[0xf5b95a,0xd7542e,0x479989,0x8fc8de,0xf2e7c3,0x76899e,0xba4c43];
  const product=(x,y,z,k)=>{
    const a=stockColors[Math.abs(k)%stockColors.length],h=.203+Math.abs(k%3)*.047;
    b.box(x,y+h*.5,z,.155,h,.173,a);
    b.box(x,y+.085,z,.161,.046,.18,k%2?dark:cream)
  };
  const bulb=(x,y,z,q=.37)=>{
    b.box(x,y,z,q+.1,.182,.185,dark);
    lit.box(x,y-.041,z+.086,q,.089,.066,0xffedb3)
  };
  const crate=(x,z,y,s)=>{
    b.box(x,y+.342,z,s,.684,.758,0xb28b5f);
    b.box(x,y+.689,z,.138,.018,.764,0xe5bc83);
    b.box(x,y+.353,z+.382,.132,.668,.023,0xd2a56c);
    b.box(x+.197,y+.399,z+.388,.194,.138,.024,cream)
  };
  const pot=(x,y,z)=>{
    b.tube(x,y+.183,z,.19,.366,0xb4563b,8,.26);
    for(let i=0;i<8;i++){
      const a=i*2.4;b.rock(x+Math.cos(a)*.183,y+.512+(i%3)*.093,z+Math.sin(a)*.19,.097,.278,.11,i%2?0x467a50:0x77a852,[.49*Math.sin(a),0,-.63*Math.cos(a)])
    }
  };
  // Full rear elevation, a cut edge along the near side and the exposed
  // cross-sections of the partitions. Their footprints never change.
  for(const a of o.parts){
    const x=a.x-o.x,z=a.z-o.z,w=a.w,d=a.d,side=a.v;
    if(['front','back','side','partition','return'].includes(a.detail)){
      const back=a.detail==='back',outer=a.detail==='side';
      const height=back?o.h:outer?(side<0?1.11:1.57):a.detail==='front'?.73:1.31;
      b.box(x,height/2,z,w,height,d,back?paint:mix(paint,accent,.27));
      b.box(x,.352,z,w+.031,.675,d+.031,accent);
      b.box(x,.111,z,w+.074,.151,d+.074,dark);
      b.box(x,.717,z,w+.044,.071,d+.044,honey);
      b.box(x,height+.031,z,w+.069,.113,d+.069,0x243338);
      b.box(x,height+.099,z,w+.016,.032,d+.016,0xd2ba91);
      if(back){
        const f=z+d*.5;
        b.box(0,height-.268,f,o.w,.171,.174,trim);
        for(const s of [-1,1]){
          const tx=s*hw*.55;
          b.box(tx,2.038,f+.04,2.613,1.86,.12,cream);
          b.box(tx,2.036,f+.111,2.422,1.663,.082,0x294456);
          b.box(tx,2.12,f+.171,2.462,.075,.054,accent);
          b.box(tx,2.037,f+.169,.088,1.69,.068,accent);
          for(const j of [-1,1])b.box(tx,2.011+.38*j,f+.201,2.49,.197,.056,j>0?wood:trim,[0,0,s*.154*j]);
          b.box(tx,1.112,f+.206,2.63,.113,.38,honey)
        }
        placard(room,0,2.41,f+.058,o.facility?3.75:2.427,.655,o.name,o.facility==='clinic'?'#145e59':o.facility?'#143c68':signColors[o.v]);
        bulb(0,2.92,f+.084,1.26);
        if(o.facility==='precinct'){
          for(let j=0;j<3;j++)b.box(0,1.324+.165*j,f+.026,.659+.237*j,.091,.093,0x33547b)
        }else{
        b.box(-.029,1.444,f+.026,.684,.817,.117,0x733734);
        b.box(-.029,1.444,f+.093,.553,.126,.036,cream);b.box(-.029,1.444,f+.095,.131,.558,.04,cream)}
      }else if(outer){
        const inX=x-side*(w*.5+.034);
        for(let i=0;i<Math.ceil(d/2.17);i++)b.box(inX,.47,z-d*.5+.53+i*2.17,.113,.875,.127,trim)
      }
      continue
    }
    if(a.detail==='cellBars'||a.detail==='cellDoor'){
      const sliding=a.detail==='cellDoor',gate=sliding?new Body():b,horizontal=w>d;
      const metal=sliding?0x648f9d:0x405865,steel=0x9cacac,bar=horizontal?w:d;
      const count=Math.ceil(bar/.376);
      for(let j=0;j<=count;j++){
        const t=(j/count-.5)*bar,s=j===0||j===count?.115:.064;
        gate.box(x+(horizontal?t:0),1.211,z+(horizontal?0:t),s,2.355,s,metal);
        gate.box(x+(horizontal?t:0),2.39,z+(horizontal?0:t),s+.015,.134,s+.016,steel)
      }
      for(const y of [.121,.881,2.381])
        gate.box(x,y,z,horizontal?w:.101,y===.881?.077:.148,horizontal?.101:d,metal);
      if(sliding){
        gate.box(x+w*.418,1.211,z+.079,.394,.586,.138,dark);
        gate.box(x+w*.418,1.356,z+.154,.253,.092,.028,0xffad50);
        gate.box(x+w*.418,1.134,z+.18,.085,.169,.08,steel);
        room.userData.gate=gate.done(room);room.userData.gate.name='拘留室滑门';
        b.box(x-.961,2.526,z,4.697,.134,.201,0x253c46);
        b.box(x-.961,2.59,z+.054,4.697,.037,.127,0x9aa5a5);
        for(let i=0;i<4;i++)b.box(x+1.181,1.632+i*.172,z+.14,.148,.091,.131,i%2?dark:0xf7bf4a);
        placard(room,x-1.704,2.24,z+.114,1.521,.501,'拘留室','#1e4368','#f6f0d3').rotation.x=-.315;
      }
      continue
    }
    if(a.detail==='dispatchDesk'||a.detail==='nurseDesk'){
      const nurse=a.detail==='nurseDesk',horizontal=w>d,steel=0xa9bdbb;
      b.box(x,.49,z,w-.128,.969,d-.118,accent);
      b.box(x,.167,z,w-.069,.109,d-.069,dark);
      b.box(x,1.001,z,w,.138,d,steel,0,.045);
      b.box(x,.864,z,w-.054,.065,d-.04,honey);
      const screenX=x+(horizontal?-.55:0),screenZ=z+(horizontal?0:-d*.304);
      b.box(screenX,1.114,screenZ,.516,.084,.324,dark);
      b.box(screenX,1.25,screenZ,.091,.32,.091,steel);
      b.box(screenX,1.49,screenZ-.061,.796,.565,.139,dark,[-.233,0,0]);
      lit.box(screenX,1.51,screenZ+.021,.676,.388,.031,nurse?0x239780:0x294c69,[-.233,0,0]);
      for(let j=0;j<3;j++)lit.box(screenX-.07,1.53-j*.045,screenZ+.04,.463-.084*j,.017,.016,0x80cabe);
      b.box(screenX,1.103,screenZ+.341,.666,.069,.214,0x283134);
      const fx=x+(horizontal?.705:.247),fz=z+(horizontal?0:.212);
      b.box(fx,1.103,fz,.839,.061,.742,nurse?0xff993e:0xb38a5b,.088);
      for(let i=0;i<3;i++)b.box(fx-.072*i,1.145+.011*i,fz+.027*i,.529,.015,.646,0xeee8d2,i*.181-.145);
      for(let i=-1;i<=1;i++)b.box(fx-.126,1.185,fz+i*.086,.351,.012,.026,i===-1?0xcc3e2c:0x788084,.192);
      if(nurse){
        const files=group(room,fx+.11,1.227,fz+.074);
        const photo=new Body();
        photo.box(0,0,0,.453,.029,.567,0xffedcd,.21);
        photo.box(0,.019,0,.391,.022,.43,0x153f4b,.21);
        photo.box(.025,.038,-.089,.331,.02,.051,0xff9451,.21);
        photo.done(files,SHINE,false);room.userData.file=files;
        const lampX=x-.367,lampZ=z+.637;
        b.tube(lampX,1.529,lampZ,.052,.936,dark);
        b.tube(lampX,1.946,lampZ,.356,.246,0x316c66,10,.175);
        lit.tube(lampX,1.809,lampZ,.293,.067,0xf5dd92,10);
        placard(room,x-.24,1.452,z+.906,1.85,.567,'护士站','#0e625d','#e4f9ee').rotation.x=-.451
      }else if(!horizontal){
        for(let j=-2;j<=2;j++)b.box(x+j*.185,1.289,z+1.366,.162,.457,.516,j%2?0x485363:0xaf9773);
        b.box(x+.15,1.427,z+1.375,.991,.072,.133,cream)
      }else if(o.facility==='precinct'){
        placard(room,x,.688,z+d*.5,1.861,.459,'值班台','#284c68','#e6e6d4')
      }
      continue
    }
    if(a.detail==='stretcher'){
      const linen=0xe1ede6,steel=0xaabbb6;
      b.box(x,.596,z,w-.065,.158,d-.067,0x48636b);
      b.box(x,.779,z,w-.141,.301,d-.125,linen,0,.127);
      b.box(x,.983,z+.319,w-.085,.176,d*.623,0x559d98,0,.074);
      b.box(x,1.026,z-.933,w*.728,.214,.625,0xf3eddf,0,.091);
      for(const i of [-1,1]){
        const tx=x+i*(w*.5-.06);
        for(const j of [-1,1]){
          b.tube(tx,.598,z+j*d*.373,.05,1.058,steel,6);
          b.tube(tx,.138,z+j*d*.373,.133,.092,dark,8,.133,[0,0,PI/2])
        }
        b.box(tx,1.065,z,.074,.09,d*.805,steel)
      }
      const sx=x-w*.41,sz=z-d*.406;
      b.tube(sx,1.695,sz,.037,2.155,steel,7);b.box(sx+.229,2.766,sz,.527,.066,.058,steel);
      b.box(sx+.384,2.432,sz,.347,.544,.191,0xd4e2d2,0,.038);
      b.box(sx+.384,2.321,sz,.359,.204,.212,0x47b2bc);
      b.tube(sx+.384,1.633,sz,.015,1.124,0xd3e2c6,5);
      b.box(x+.107,1.073,z+.52,w-.203,.024,.077,0x326f72);continue
    }
    if(a.detail==='lockers'){
      b.box(x,1.02,z,w,2.04,d,dark);
      for(let i=-1;i<=1;i++){
        const t=x+.795*i;
        b.box(t,1.064,z+.022,.744,1.952,d+.013,i?accent:0x667f79);
        b.box(t,1.182,z+.472,.099,.229,.077,dark);
        b.box(t,1.689,z+.454,.283,.151,.036,cream);
        for(let j=0;j<4;j++)b.box(t,.312+.107*j,z+.448,.398,.04,.03,dark)
      }
      b.box(x,2.082,z,w+.062,.076,d+.092,0x839598);
      crate(x-.554,z,2.12,.77);continue
    }
    if(a.detail==='till'){
      b.box(x,.54,z,w-.1,1.064,d-.05,accent);
      b.box(x,.189,z,w,.167,d,dark);b.box(x,1.042,z,w+.064,.131,d+.069,honey);
      for(let j=-1;j<=1;j++)b.box(x+j*w*.31,.626,z+d/2,w*.259,.451,.044,wood);
      b.box(x-.136,1.218,z,.732,.228,.487,0x303f43);
      b.box(x-.199,1.48,z-.123,.757,.484,.12,dark,[-.204,0,0]);
      lit.box(x-.199,1.493,z-.054,.659,.341,.03,0x5fb6a0,[-.204,0,0]);
      for(const j of [-1,1])b.box(x+w*.256,1.112,z+.041*j,.357,.023,.351,cream,j*.239);
      if(side){b.tube(x+w*.378,1.196,z,.12,.15,0xd69e43);pot(x-w*.364,1.119,z)}
      else product(x-w*.379,1.111,z+.181,1);
      continue
    }
    if(a.detail==='fruit'){
      b.box(x,.39,z,w-.113,.77,d-.079,wood);
      b.box(x,.803,z,w,.113,d,trim);
      for(const s of [-1,1])b.box(x+s*(w/2-.055),.846,z,.104,.297,d,honey);
      for(let j=-1;j<=1;j++){
        b.box(x,.919,z+.889*j-.426,w,.161,.058,honey);
        for(let f=0;f<9;f++){
          const u=x+(f%3-1)*.352,v=z+.886*j+((f/3|0)-1)*.253;
          b.rock(u,.962+.037*Math.cos(f),v,.168,.131,.134,[0xe9972b,0x89ae49,0xcb422d][j+1],0)
        }
      }
      continue
    }
    if(a.detail==='rack'){
      const along=d>w,le=Math.max(d,w);
      for(const s of [-1,1])for(const j of [-1,1])b.box(x+s*(w*.5-.063),.735,z+j*(d*.5-.064),.087,1.448,.087,0x50636a);
      for(let j=0;j<3;j++){
        const y=.289+j*.51;b.box(x,y,z,w,.097,d,j===1?honey:0x89a1a1);
        const n=Math.max(4,Math.floor(le/.309));
        for(let k=0;k<n;k++){
          if((k+j*3)%7<2)continue;
          const delta=(k+.5-n*.5)*le/n;
          product(x+(along?-.294:delta),y+.049,z+(along?delta:.252),k-j*3);
          if(j===2&&k%4)product(x+(along?.157:delta),y+.049,z+(along?delta:-.11),k+j+3)
        }
      }
      continue
    }
    if(a.detail==='chiller'){
      const n=d>3?3:2;
      b.box(x,1.057,z,w,2.104,d,0x537179);
      const dx=x-side*w*.5;
      for(let j=0;j<n;j++){
        const tz=z+((j+.5)/n-.5)*d;
        b.box(dx,1.135,tz,.056,1.764,d/n-.134,0x1c3848);
        for(let m=0;m<4;m++){
          b.box(dx-side*.047,.396+m*.401,tz,.081,.058,d/n-.15,0x85bfc0);
          for(let i=-1;i<=1;i++)b.box(dx-side*.063,.542+m*.401,tz+i*.279,.056,.237,.152,mix(stockColors[m+j],0x459897,.47))
        }
        b.box(dx-side*.114,1.017,tz+.372,.09,.489,.066,0xd6e3e8)
      }
      b.box(x,2.145,z,w+.094,.111,d+.075,0x5a7778);
      lit.box(dx-side*.036,2.094,z,.14,.134,d-.146,0x87e4ff);
      continue
    }
    if(a.detail==='boards'){
      b.box(x,.182,z,w,.324,d,trim);b.box(x-.268,1.569,z,.146,.171,d,wood);
      for(let i=0;i<5;i++){
        const tz=z+(i-2)*.718,u=x+.08;
        const rot=[0,.2,-.183];
        b.ov(u,1.336,tz,.135,1.298,.364,[0xe48f39,0x58c6ba,0xf1c861,0xd65131,0xdbe7d5][i],rot);
        b.box(u+.129,1.33,tz-.028,.074,1.864,.079,i%2?cream:accent,rot)
      }
      continue
    }
    if(a.detail==='repair'){
      for(const i of [-1,1])for(const j of [-1,1])b.box(x+i*1.36,.523,z+j*.423,.165,1.028,.132,dark);
      b.box(x,1.034,z,w,.147,d,wood);
      b.ov(x,1.148,z,1.399,.104,.381,0xeaddb6,-.046,14);b.box(x,1.248,z,2.449,.033,.082,0xd85338,-.046);
      b.tube(x+.874,1.225,z+.354,.178,.264,0x3592a3);continue
    }
    if(a.detail==='bench'||a.detail==='sofa'){
      const large=a.detail==='sofa'||side===1,wide=w>d,shade=o.v===4?0x874331:o.v===3?0x96523d:0xb58452;
      b.box(x,.27,z,w-.056,.514,d-.061,trim);
      for(let i=-1;i<=1;i++){
        b.box(x+(wide?w*i/3:0),.622,z+(wide?0:d*i/3),wide?w/3-.04:w,.241,wide?d:d/3-.04,shade,0,.088)
      }
      if(large){
        b.box(x+w*.406,.906,z,.267,.701,d,shade,0,.07);
        for(const s of [-1,1])b.box(x,.811,z+s*(d/2-.106),w,.341,.247,shade,0,.07);
        if(a.detail==='sofa')b.box(x+.172,.95,z-.681,.423,.41,.613,0xd8b069,[0,.22,-.27],.08)
      }
      continue
    }
    if(a.detail==='table'){
      b.tube(x,.081,z,.429,.116,dark,12);b.tube(x,.441,z,.127,.79,dark);
      b.tube(x,.816,z,.87,.126,wood,20);b.tube(x,.892,z,.83,.06,0xd6914d,20);
      for(const s of [-1,1]){
        b.tube(x+.243*s,.946,z-.198*s,.221,.039,cream);
        b.tube(x+.25*s,1.027,z-.201*s,.119,.173,0xfdedc9,9,.158);
        b.tube(x+.25*s,1.118,z-.201*s,.139,.014,0x3e2119)
      }
      continue
    }
    if(a.detail==='espresso'){
      b.box(x,.537,z,w-.12,1.059,d-.07,accent);
      b.box(x,1.081,z,w,.142,d,honey);
      b.box(x,1.571,z-.634,.906,.826,1.321,0x87392a);
      b.box(x+.457,1.543,z-.634,.094,.487,1.091,dark);
      for(const j of [-1,1]){
        b.box(x+.54,1.689,z-.634+.292*j,.138,.294,.158,cream);
        b.tube(x+.557,1.306,z-.634+.292*j,.132,.193,cream);
        b.tube(x,1.304,z+.583+.338*j,.132,.293,0xe3e2cb)
      }
      pot(x,1.139,z+1.637);continue
    }
    if(a.detail==='bed'){
      b.box(x,.765,z-d*.47,w,1.519,.167,trim);
      b.box(x,.313,z,w,.624,d,wood);b.box(x,.758,z,w,.325,d,cream,0,.106);
      b.box(x,.966,z+.527,w+.023,.141,d*.623,0x47817a,0,.065);
      for(const s of [-1,1])b.box(x+s*.537,1.053,z-.932,.904,.233,.684,0xe7dab2,0,.108);
      b.box(x,1.033,z+.92,w+.029,.053,.175,0xba6952);
    }
  }
  // Small emergency lamps and a pair of lights at the cutaway threshold.
  for(const s of [-1,1]){
    b.box(s*(DOOR_HALF+.123),.455,hd-.174,.263,.911,.387,dark);
    lit.box(s*(DOOR_HALF+.124),.937,hd-.174,.206,.056,.321,0x72efbd);
  }
  const mid=-hd+.314*o.d;
  b.box(0,1.88,-hd+.456,1.293,.095,.187,accent);
  const s=o.v===3||o.v===1?-1:1;
  if(o.facility!=='precinct')bulb(s*1.292,1.427,mid+.064,.316);
  b.done(room);
  lit.done(room,SHINE,false);
  room.visible=false;return room
}

;
function coastPaint(c,w,h,realistic=false){
  const r=seeded(5801),scale=w/W,rect=(x,z,a,b,color)=>{c.fillStyle=color;c.fillRect(x-a/2,z-b/2,a,b)};
  c.scale(scale,scale);
  c.fillStyle='#b9ad94';c.fillRect(0,0,W,D);
  for(let k=0;k<3;k++){
    for(let j=0;j<D;j+=2)for(let i=stageLeft(k);i<stageRight(k);i+=2){
      const x=i,z=j;
      c.fillStyle=[['#cbbca2','#bdaf99','#d4c4a8','#bfae91'],['#a0a49d','#a3a49b','#ada89b','#9e9e92'],['#c5bdad','#c0b9a9','#c9c2b2','#b9b5a8']][k][Math.floor(r()*4)];
      c.fillRect(x+.026,z+.02,1.98,1.985)
    }
  }
  for(const [x,z,a,b] of ROADS){
    rect(x,z,a+.96,b+.96,'#807d72');rect(x,z,a+.75,b+.75,'#e5cfac');
  }
  for(const [x,z,a,b] of ROADS)rect(x,z,a,b,['#5d6770','#74777a','#65727a'][district(x)]);
  const dash=(x,z,a,b)=>{
    c.save();c.translate(x,z);if(a<b)c.rotate(PI/2);
    const length=Math.max(a,b),half=Math.min(a,b)*.5;
    for(let u=-length/2+.2;u<length/2;u+=1.01){
      const behind=ROADS.some(([x1,z1,w1,h1])=>(w1>h1)!==(a>b)&&Math.abs(x+(a>b?u:0)-x1)<w1/2+.5&&Math.abs(z+(a>b?0:u)-z1)<h1/2+.5);
      if(behind)continue;
      for(const d of [-1,1]){
        rect(u,half*d-.27*d,1.03,.097,'#fff5d5ba');
        if((u+length/2)%8<4)rect(u,.097*d,1.027,.082,'#ecd168d9');
      }
      if(Math.floor(u)%4<2)rect(u,-half-.174,.98,.248,Math.floor(u)%2===0?'#bc512f':'#f4d9ae')
    }
    c.restore()
  };
  for(const road of ROADS)dash(...road);
  for(const [x,z,rot] of [[15.7,78,1],[36.6,85,0],[44,75,1],[16,61,1],[37,53,0],[44,46,1],[44,30,1],[26,23,0],[44,100,1],[21,117,0],[115,96,1],[153,105,0],[184,105,0],[171,73,0],[181,66,1],[181,29,1],[203,49,0],[226,73,0],[238,33,1]]){
    for(let j=0;j<10;j++)rect(x+(rot?j*.789-3.56:0),z+(rot?0:j*.789-3.56),rot?.492:2.274,rot?2.274:.492,'#fff6d8c4')
  }
  if(!realistic)for(const [x,z,a] of [[11,82.35,0],[22,81.6,0],[33,87.33,0],[13.6,68,-PI/2],[18.3,41,-PI/2],[42,69,-PI/2],[46.2,37,-PI/2],[34,20.6,0],[59,22.8,0],[72,22,0],[89,32,PI/2],[90,55,PI/2],[106,74,0],[113,87,PI/2],[136,105,0],[143,66,PI/2],[167,105,0],[181,97,-PI/2],[179,59,-PI/2],[179,38,-PI/2],[192,22,0],[211,67,-PI/2],[225,24,0],[238,64,-PI/2],[237,94,-PI/2]]){
    c.save();c.translate(x,z);c.rotate(a);
    paintCurve(c,'#fff8d6bd',1,[[-1.3,-.16],[.052,-.16],[.052,-.578],[1.38,0],[.052,.585],[.052,.16],[-1.3,.16]],true);c.restore()
  }
  const write=(x,z,str,size,col,rot=0)=>{
    c.save();c.translate(x,z);c.rotate(rot);
    c.scale(.025,.025);
    c.font='900 '+Math.round(size*40)+'px "Arial Black", "PingFang SC", sans-serif';
    c.textAlign='center';c.textBaseline='middle';
    c.fillStyle=col;c.fillText(str,0,0);c.restore()
  };
  for(const [x,z,t] of [[54,26,'A'],[67.3,23,'01'], [145,112,'RADIO'],[97,76,'B-02'],[165.5,103,'03'],[177,25,'H'],[213,107,'FERRY'],[235,72,'H']])if(!realistic||!['A','B-02','H','RADIO'].includes(t))write(x,z,t,t.length>2?1.3:1.98,'#f9df9ecc');
  // Painted street names are visible from ground level in either mode.
  // Nothing on these signs tracks or gives a bearing to the objective.
  for(const [i,x,z,rot] of [[0,10.56,87.393],[0,55.5,83.08],[1,7.4,55.018],[1,51.2,51.67],[2,9.3,25.33],[2,31.3,24.94],[3,18.27,69,-1],[4,41.52,57.48,-1],[4,46.27,36,-1],[5,9.82,118.91],[5,39.2,119.36]]){
    write(x,z,QUAY_STREETS[i][0],1.28,'#ffe6b2cf',rot?-PI/2:0)
  }
  for(let j=0;j<10;j++)for(const off of [6,29,60,83]){
    const x=69+j*5.6;
    rect(x,off,.093,7.2,'#efe19eae');rect(x-2.8,off-3.6,5.61,.115,'#efe19eae')
  }
  for(const [j,g] of GOALS.entries()){
    if(realistic&&j!==2)continue;
    c.save();c.translate(g.x,g.z);
    const radius=g.r+.42;
    c.beginPath();c.arc(0,0,radius+.39,0,TAU);c.fillStyle=j===2?'#476466':'#596461';c.fill();
    for(let n=0;n<32;n++){
      c.rotate(TAU/32);rect(0,radius,j===2?.918:.65,.254,n%2?'#da923e':'#e4d6ae')
    }
    c.beginPath();c.arc(0,0,radius-.31,0,TAU);c.strokeStyle='#ede9c8';c.lineWidth=.153;c.stroke();
    write(0,0,g.id,j===2?6.82:4.6,'#fff2cde4');c.restore()
  }
  if(!realistic)for(const legs of TASKS)for(const g of legs)if(g.relay){
    c.save();c.translate(g.x,g.z);
    c.fillStyle='#183340bd';c.beginPath();c.arc(0,0,g.r+.16,0,TAU);c.fill();
    for(let i=0;i<16;i++){c.rotate(TAU/16);rect(0,g.r,.84,.146,i%2?'#e09143':'#d7d4c1')}
    write(0,0,g.id,3.23,'#f5d79b');c.restore()
  }
  for(let j=0;j<190;j++){
    const x=r()*W,z=r()*D;
    c.save();c.translate(x,z);c.rotate(r()*PI);
    const a=r()*5+.8,b=r()*1.59+.18;
    for(const s of [-1,1])paintCurve(c,'#272d3548',.167,[[-a,s*.84],[0,s*.83,a*.35,s*.84+b]]);
    c.restore()
  }
  for(let j=0;j<444;j++){
    let x=r()*W,z=r()*D,angle=r()*TAU,points=[[x,z]];
    for(let i=0;i<7;i++){angle+=(r()-.5)*2.55;const s=r()*.84;x+=Math.sin(angle)*s;z+=Math.cos(angle)*s;points.push([x,z])}
    paintCurve(c,'#1e303c57',r()*.052+.014,points)
  }
  for(let j=0;j<100;j++){
    const x=r()*W,z=r()*D;
    for(let i=0;i<3;i++)ellipse(c,x,z,.732-i*.083,.72-i*.076,['#888676','#3e4750','#56606a'][i]);
    for(let i=0;i<7;i++)rect(x,z-.396+.132*i,.598,.068,'#2a343cc9')
  }
  for(let j=0;j<1150;j++){
    const x=r()*W,z=r()*D;
    for(let i=0;i<4;i++){
      c.save();c.translate(x+r()*1.58,z+r());c.rotate(r()*TAU);
      rect(0,0,.099+r()*.322,.05+r()*.158,['#e9d8ae83','#3d535ddb','#8a764c78','#c1995477'][i]);
      c.restore()
    }
  }
  for(const o of MAP){
    if(o.k==='gate')continue;
    for(let t=1;t<=7;t++){
      const dw=t*(o.k==='palm'?.23:.14);
      rect(o.x,o.z,o.w+dw,o.d+dw,'#0e202e14')
    }
    if(o.k==='palm'||o.k==='garden'){
      for(let i=0;i<25;i++){
        const a=r()*TAU,d=.4+r()*1.87;
        ellipse(c,o.x+Math.sin(a)*d,o.z+Math.cos(a)*d,.12+r()*.2,.047,['#af8b38','#648641','#9e7932','#f3a337'][i%4],a)
      }
    }
  }
  for(const s of [-1,1]){
    rect(W/2,D/2+s*(D/2-.5),W,1,'#a1947d');rect(W/2+s*(W/2-.5),D/2,1,D,'#a1947d');
    for(let a=0;a<W;a+=2)rect(a,D/2+s*(D/2-.5),1.955,.77,a%4?'#f2ab31':'#394448');
    for(let a=0;a<D;a+=2)rect(W/2+s*(W/2-.5),a,.76,1.964,a%4?'#f2ab31':'#394448')
  }
  desertedStreets(c);
  // Fine grain and broad weathering are baked once. No image downloads.
  const layer=c.getImageData(0,0,w,h),data=layer.data;
  const n=new Float32Array(w);
  for(let x=0;x<w;x++)n[x]=Math.sin(x*.017)*Math.sin(x*.0035);
  for(let y=0;y<h;y++){
    const v=Math.cos(y*.018)*13,b1=Math.sin(y*.0048)*6;
    for(let x=0;x<w;x++){
      const i=(y*w+x)*4,k=(r()-.5)*19+v*n[x]+b1;
      data[i]+=k;data[i+1]+=k;data[i+2]+=k
    }
  }
  c.putImageData(layer,0,0)
}
function ocean(root){
  const time={value:0};
  const water=new T.ShaderMaterial({uniforms:{t:time},vertexShader:[
   'varying vec3 pos; void main(){vec4 world=modelMatrix*vec4(position,1.0);pos=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}'
  ].join('\n'),fragmentShader:[
   'varying vec3 pos; uniform float t;',
   'void main(){vec2 q=pos.xz;',
   `vec2 ext=vec2(${W/2}.,${D/2}.);vec2 offs=max(abs(q-ext)-ext,vec2(0.));float dist=length(offs);`,
   'float ph=sin(q.x*.84+q.y*2.5+t)+.65*sin(q.x*1.67+q.y*4.46-t*.84);',
   'float surf=dist+.23*ph+.23*sin(t*1.71+q.x*.39);',
   'vec3 col=mix(vec3(.012,.107,.159),vec3(.008,.025,.052),smoothstep(.0,8.0,dist));',
   'float ripple=sin(q.y*8.+q.x*.97+ph*3.+t*1.55);',
   'col+=.006*ph+smoothstep(.954,.99,ripple)*smoothstep(.82,1.54,ph)*vec3(.061,.166,.245);',
   'col+=vec3(.095,.236,.331)*max(1.-smoothstep(.13,.19,abs(surf-.53)),(1.-smoothstep(.051,.134,abs(surf-1.14)))*.51);',
   'gl_FragColor=vec4(col,1.);',
   '#include <colorspace_fragment>',
   '}'
  ].join('\n')});
  floorPatch(root,W/2,D/2,W+130,D+104,-.656,water);
  const sea=new Body(),r=seeded(34);
  for(let i=0;i<54;i++){
    let x=r()*W,z=r()>.45?-6.9:-12.4;
    if(i%2)z=D+5+r()*12;
    if(i%3===0){x=W+4+r()*10;z=r()*D}
    for(let j=0;j<4;j++)sea.rock(x+r()*2,-.97,z+r(),.68+r()*.98,.82+r()*1.22,.81+r()*.955,[0x45626a,0x597677,0x365467][j%3],[r(),r(),r()])
  }
  sea.done(root,PLAIN,false);
  return time
}
function seaside(root){
  // Small props live on top of the same metric layout as the collision map.
  const r=seeded(95);
  for(let side=0;side<4;side++){
    const len=side%2?D:W;
    for(let step=0;step<len;step+=24){
      const b=new Body(),pivot=group(root,side===1?W:side===3?0:W*.5,0,side===0?0:side===2?D:D*.5);
      pivot.rotation.y=-side*PI/2;
      const span=Math.min(24,len-step);
      b.box(step-len/2+span/2,-.569,.35,span,1.164,1.04,0x817661);
      for(let i=0;i<span;i+=4){
        const x=step+i-len/2;
        b.tube(x,.362,.402,.146,.822,0x213745,8);
        b.tube(x,.746,.402,.176,.112,0xf2ba54,8);
        if(i%8===0)b.torus(x+1,-.211,-.182,.49,.124,0x202a33,0,12);
        if(i%12===0)b.torus(x+.189,.35,.558,.34,.087,0xf36b2b,0,12);
        b.rod([x,.57,.402],[x+2,.24,.402],.038,0x805d3e,.038,5);
        b.rod([x+2,.24,.402],[x+4,.57,.402],.038,0x805d3e,.038,5)
      }
      b.done(pivot);
    }
  }
  const chunks=new Map();
  const deco=(x,z)=>{
    const k=Math.floor(x/22)+16*Math.floor(z/22);
    if(!chunks.has(k))chunks.set(k,new Body());
    return chunks.get(k)
  };
  for(const o of MAP){
    const b=deco(o.x,o.z);
    if(o.k==='palm'||o.k==='garden'){
      for(let j=0;j<14;j++){
        const x=o.x+(r()-.5)*(o.w+.6),z=o.z+(r()-.5)*(o.d+.76);
        const a=r()*TAU,t=.23+r()*.53;
        b.tri([x-.081,.01,z+.027],[x+t*.56*Math.cos(a),t,z+Math.sin(a)*t*.55],[x+.096,.01,z-.062],[0x639b37,0x307446,0x42784d][j%3]);
      }
    }
    if(o.k==='van'||o.k==='stop'||o.k==='gate'){
      for(let j=0;j<2;j++){
        const x=o.l-.76-.48*j,z=o.b-.49+j*.673;
        b.box(x,.092,z,.447,.151,.447,0x343e43,o.x+.4);
        b.tube(x,.398,z,.196,.61,0xef592a,8,.043);
        b.tube(x,.469,z,.134,.137,0xfff6dd,8,.096)
      }
    }
    if(o.k==='shop'){
      const x=o.l+1.133,z=o.b+.8;
      b.tube(x,.414,z,.368,.82,0xb86b45,9,.561);
      for(let j=0;j<9;j++)b.rock(x+(r()-.5)*.926,.849+r()*.563,z+(r()-.5)*.749,.332,.38,.311,[0x468453,0x548539,0xe15139][j%3],[0,j,j*.743]);
      const cx=o.r-.7;
      b.box(cx,.58,z,.762,1.102,.751,0x146355);b.box(cx,1.157,z,.835,.198,.812,0x2b493c);
      b.box(cx,.919,z+.381,.516,.117,.046,0xabd88e)
    }
  }
  for(const [x,z] of WORK_LIGHTS){
    const b=deco(x,z);
    b.tube(x,.562,z,.224,1.084,0x36494a);
    b.tube(x,2.39,z,.101,4.811,0x37464d,8,.068);
    b.rod([x,4.769,z],[x+.644,5.176,z],.056,0x45505a);
    b.box(x+1.044,5.191,z,.994,.182,.449,0x4f595a);
    b.box(x+1.044,5.073,z,.834,.099,.326,0xffc951)
  }
  for(const [x,z] of FLARES){
    const b=deco(x,z);
    b.rod([x-.568,.08,z+.24],[x,.084,z],.081,0x9f2123,.082,8);
    b.rod([x-.135,.083,z+.057],[x,.084,z],.088,0xee8b48,.09,8)
  }
  for(const b of chunks.values())b.done(root);
}
function equipmentPickup(parent,kind,lid=false){
  const b=new Body(),body=[0x637848,0xba3831,0xe3902a,0x3c484c][kind];
  const top=[0xa2b461,0xff6955,0xffbc39,0x546064][kind],width=kind===2?1.438:kind===1?1.075:1.246;
  const depth=kind===2?.971:.843,edge=0x213238;
  if(!lid){
    b.box(0,.292,0,width,.552,depth,body,0,.083);
    b.box(0,.549,0,width+.038,.089,depth+.046,edge,0,.032);
    b.box(0,.599,0,width-.105,.032,depth-.127,0x121d23);
    for(const side of [-1,1]){
      b.box(side*(width/2-.113),.303,0,.101,.568,depth+.033,edge);
      b.box(side*(width/2-.113),.346,depth*.51,.095,.14,.064,0xc2ac7d);
      b.box(side*(width/2-.014),.323,0,.059,.236,depth*.578,edge)
    }
    if(kind===1){
      b.box(0,.31,depth*.51,.428,.137,.051,0xffffff);
      b.box(0,.31,depth*.51,.144,.39,.055,0xffffff)
    }else if(kind!==3)b.box(0,.342,depth*.51,.55,.124,.054,0xffd057);
  }else{
    // Local pivot on the back hinge.
    b.box(0,.067,depth*.5,width+.045,.157,depth+.044,top,0,.042);
    for(const side of [-1,1])b.box(side*(width/2-.113),.085,depth*.5,.106,.172,depth+.063,edge);
    if(kind===1){
      b.box(0,.168,depth*.5,.64,.054,.19,0xffffff);
      b.box(0,.17,depth*.5,.19,.058,.63,0xffffff)
    }else if(kind===0){
      for(let i=-1;i<=1;i++)b.rod([.171*i,.201,.646],[.171*i,.208,.181],.068,0xffcc4b,.045)
    }else if(kind===2){
      b.box(0,.161,depth*.5,.458,.04,.478,0x243642,PI/4);
      b.box(0,.189,depth*.5,.311,.052,.098,0xffdc88);
      b.box(0,.19,depth*.5,.095,.058,.315,0xffdc88)
    }
  }
  return b.done(parent)
}
function makeIsland(scene,realistic=false){
  const root=group(scene);
  const atlas=texture(3840,1920,(c,w,h)=>coastPaint(c,w,h,realistic));atlas.anisotropy=4;
  // A new deployment may use the same renderer. Repaint the one atlas in
  // place on a mode change, avoiding a second 4K texture on phones.
  function legend(next){
    if(next===realistic)return;
    realistic=next;
    const img=atlas.image,c=img.getContext('2d');
    c.setTransform(1,0,0,1,0,0);coastPaint(c,img.width,img.height,realistic);atlas.needsUpdate=true
  }
  const ground=floorPatch(root,W/2,D/2,W,D,0,cel(new T.MeshLambertMaterial({map:atlas})));ground.receiveShadow=true;
  const time=ocean(root);
  const objects=MAP.map(o=>{
    const prop=group(root,o.x,0,o.z),b=new Body();
    if(o.k==='shop'){
      const outside=group(prop);
      shop(b,o,outside);b.done(outside);
      entranceDetail(prop,o);
      const inside=dressRoom(o,prop);
      return {o,prop,outside,inside}
    }
    propFuncs[o.k](b,o,prop);b.done(prop);
    return {o,prop}
  });
  seaside(root);
  const oldClock=wharfClock(root,-2.71,81.46,.697);
  oldClock.root.rotation.y=PI*.171;
  new Body().box(-1.437,-.53,81.46,4.13,1.03,3.31,0x655748).done(root,PLAIN,false);
  const pickups=Array.from({length:8},(_,k)=>{
    const m=equipmentPickup(root,k%4,k>=4);m.visible=false;
    const ins=new T.InstancedMesh(m.geometry,m.material,80);
    ins.count=0;ins.frustumCulled=false;ins.castShadow=true;
    root.add(ins);return ins;
  });
  const flag=new Body(),pad=GOALS[2];
  for(const s of [-1,1]){
    flag.tube(pad.x+s*5.698,1.815,pad.z-6.58,.066,3.63,0x364654);
    for(let i=0;i<4;i++)for(let j=0;j<6;j++){
      flag.box(pad.x+s*(5.698+.15+j*.284),2.629+i*.259,pad.z-6.58+Math.sin(j)*.098,.305,.263,.055,(i+j)%2===0?0xff7528:0xfff1de)
    }
  }
  flag.done(root);
  const craft=coconutCraft(root);craft.root.visible=false;
  const lamp=new Body().tube(0,0,0,1.066,.808,0xffed7e,14).done(root,SHINE,false);lamp.position.set(51,7.971,14.5);
  const beacon=group(root,RADIO.x,6.677,RADIO.z);
  new Body().ov(0,0,0,.198,.207,.191,0x62ffb6).done(beacon,SHINE,false);
  const dummy=new T.Object3D();
  function update(g,view,dt,finalT=0){
    time.value=g.time;
    oldClock.root.visible=view.near(-2.7,81.46,15);
    if(oldClock.root.visible)oldClock.set(17*60+g.time);
    // Change the visible shell at the controlled survivor's threshold only.
    // Occlusion, following AI and aiming never alter any prop transform.
    const room=view.room=g.room;
    for(const {o,prop,outside,inside} of objects){
      if(outside){
        outside.visible=room!==o;inside.visible=room===o;
        const {gate,file}=inside.userData;
        if(gate){
          const slide=g.island.cellOpen?2.57:0;
          gate.position.x=inside.visible?lerp(gate.position.x,-slide,1-Math.exp(-dt*12)):-slide;
          gate.position.z=-.059*gate.position.x
        }
        if(file)file.visible=!g.stats.records
      }
      const vis=view.near(o.x,o.z,Math.max(o.w,o.d)*.5+8);
      prop.visible=vis;
      if(!vis)continue;
      if(o.k==='gate'){
        prop.position.y=lerp(prop.position.y,g.stage>o.v?-2.6:0,Math.min(1,dt*6));prop.visible=prop.position.y> -2.382;continue
      }
    }
    lamp.visible=g.stage>0;beacon.visible=g.stage>1;
    for(const p of pickups)p.count=0;
    const crateAt=(x,z,kind,lift,loose=false)=>{
      const angle=.19+.241*Math.sin(x+z),depth=kind===2?.971:.843;
      const size=loose?.676:1;
      dummy.scale.setScalar(size);dummy.position.set(x,loose?.18+.052*Math.sin(g.time*3+x):.032,z);
      dummy.rotation.set(0,angle,0,'YXZ');dummy.updateMatrix();
      const base=pickups[kind],lid=pickups[kind+4];
      if(base.count>=80)return;
      base.setMatrixAt(base.count++,dummy.matrix);
      dummy.translateY(.591*size);dummy.translateZ(-depth*.5*size);
      dummy.rotation.x=lift*-1.815;dummy.updateMatrix();lid.setMatrixAt(lid.count++,dummy.matrix)
    };
    for(const x of g.pickups)if(view.near(x.x,x.z,1)&&g.revealed(x)){
      const s=g.search?.item===x?g.search:null;
      crateAt(x.x,x.z,x.kind,s?smooth(.1,.71,s.time/s.duration):0,x.loose)
    }
    for(const key of g.opened){
      const [x,z]=fixedLoot[key];
      if(view.near(x,z,1)&&g.revealed({x,z}))crateAt(x,z,3,1)
    }
    for(const p of pickups)p.instanceMatrix.needsUpdate=true;
    craft.root.visible=!!g.flying;
    if(g.flying){
      const t=clamp((g.goal.hold-g.hold)/3.8,0,1);
      const fly=clamp((finalT-.96)*.59,0,1);
      craft.root.position.set(pad.x+12*t**2+fly*7,1.275+4.55*t+Math.sin(g.time*3+finalT*3)*.113+fly*6,pad.z-4.49-8*t-fly*6);
      craft.root.rotation.set(.057*t,PI-.245+clamp(finalT*.86,0,1)*2,-.156*t+.049*Math.cos(g.time*4));
      craft.rotor.rotation.y=(g.time+finalT)*13
    }
  }
  return {root,update,craft,objects,legend}
}

;
// Transient effects are projected using the camera's current basis. Artwork
// stays registered to the 3D map while the camera leads a moving player.
class Effects{
  constructor(){
    this.canvas=$('overlay');this.ctx=this.canvas.getContext('2d');
    this.clear()
  }
  clear(){this.fx=[];this.hurt=0;this.marker=0;this.taken=0;$('damage').style.opacity=0}
  resize(w,h,dpr){
    this.dpi=Math.max(1,Math.min(2,dpr,Math.sqrt(1640000/(w*h))));
    this.canvas.width=Math.round(w*this.dpi);this.canvas.height=Math.round(h*this.dpi);
    this.ctx.setTransform(this.dpi,0,0,this.dpi,0,0)
  }
  add(k,life,x,z,rest={}){
    if(this.fx.length>246)this.fx.shift();
    this.fx.push({k,life,age:0,x,z,...rest})
  }
  bits(x,z,n,c,y=1){
    for(let j=0;j<n;j++){
      const a=Math.random()*TAU,r=.159+.978*Math.random();
      this.add('chip',.168+.34*Math.random(),x,z,{c,dx:r*Math.cos(a),dz:r*Math.sin(a),dy:Math.random()*1.68,y})
    }
  }
  event(e,g,v){
    const {x,z}=e;
    if(e.type==='shot'){
      if(!e.pellet){this.add('flare',.081,x,z,{actor:e.actor,angle:e.a,big:ARMS[e.wid].pump||ARMS[e.wid].bolt});this.add('shell',.385,x,z,{a:e.a})}
      const dx=Math.cos(e.a),dz=Math.sin(e.a);
      this.add('trace',.093,x,z,{dx,dz,n:e.stop,pump:ARMS[e.wid].pump,actor:e.actor,auto:e.auto});
      if(e.wall)this.bits(x+dx*e.stop,z+dz*e.stop,3,'#ffe9a2',1)
    }
    if(e.type==='burst'&&g.revealed(e)&&v.near(x,z,e.r)){
      this.add('boom',e.k?.35:.52,x,z,{rim:spreadShape(g,e),fire:!!e.k,r:e.r});
      this.bits(x,z,e.k?8:15,e.k?'#ffae4c':'#ffdb88',.39)
    }
    if(e.type==='sob'&&!e.inside&&flow.note<=g.time){
      $('toast').classList.remove('danger');write('toast','门后传来一阵哭声…');show('toast');flow.note=g.time+1.58
    }
    if(e.type==='wake'){
      write('toast','哭泣者扑来了，侧移躲避！');
      $('toast').classList.add('danger');show('toast');flow.note=g.time+1.42
    }
    if(e.type==='hit'&&(!e.scorch||e.kill)){
      if(!e.auto){this.marker=.17;this.kill=e.kill}
      if(!e.auto&&(e.kill||!g.w.pump))this.add('text',.56,x,z,{word:e.kill?'×':String(e.amount),y:e.kind===ANCHOR?3.941:e.kind===2?3.48:2.72,dx:Math.random()-.5,c:e.kill?'#ffb948':'#fff8da'});
      if(e.kill||Math.random()<.54)this.bits(x,z,e.kill?10:3,e.kill?'#ff8654':'#ffdc89',1.33)
    }
    if(e.type==='cleave')this.add('cleave',.259,x,z,{a:e.a,id:e.actor});
    if(e.type==='dash')this.add('dash',.506,x,z,{a:e.a,stop:e.d});
    if(e.type==='block')this.bits(x,z,9,'#ffc854',1.23);
    if(e.type==='bark')this.add('call',1.74,x,z);
    if(e.type==='damage'){
      if(!e.auto)this.hurt=.52;
      this.add('text',.67,e.px,e.pz,{word:'−'+e.amount,y:3.55,dx:.79,c:'#ff7758',patient:e.actor})
    }
    if(e.type==='heal'){
      // A pack can be consumed in the very tick that takes a hit. Move the
      // red value into one readable strip, anchored beside its recipient.
      const hit=this.fx.find(f=>f.patient===e.id&&f.age<.14);
      if(hit)hit.hidden=true;
      const earlier=this.fx.find(f=>f.k==='heal'&&f.id===e.id&&f.age<.2);
      if(earlier){earlier.gain+=e.amount??40;earlier.age=0}
      else this.add('heal',1.28,x,z,{id:e.id,hit:hit?.word,gain:e.amount??40})
    }
    if(e.type==='alarm'){
      this.add('alarm',1.295,x,z,{wave:e.wave});
      write('toast',e.wave?(onFoot(g.mate?.p)?'尸潮逼近 · 队友掩护中':'尸潮逼近，小心身后'):'附近的感染者听到了动静');
      $('toast').classList.add('danger');show('toast');flow.note=g.time+(e.wave?2.638:1.74)
    }
    if(e.type==='take'&&e.loot)supplyHUD(e.loot,g.time);
    else if(e.type==='take')this.add('text',1.08,g.p.x,g.p.z,{word:e.msg||'归队',y:4.1,dx:0,c:'#76ffcd'});
    if(e.type==='pound'||e.type==='anchorDown'){
      if(e.act==='surge'){
        for(let k=0;k<e.len;k+=1.45){
          const q={x:x+k*e.u,z:z+k*e.v};
          this.add('splash',.355+k*.008,q.x,q.z,{r:e.r*.92});
          this.bits(q.x,q.z,3,'#cefcff',.412)
        }
      }else this.add(e.act==='cast'||e.act==='slam'?'splash':'shock',.542,x,z,{r:e.r||2.42});
      this.bits(x,z,14,e.type==='pound'?'#ceebf1':'#60eee1',.348)
    }
    if(e.type==='crash')this.bits(x,z,9,'#e0c392',.76);
    if(e.type==='note'){$('toast').classList.remove('danger');write('toast',e.msg);show('toast');flow.note=g.time+e.t}
    if(e.type==='wave'){
      $('toast').classList.add('danger');
      write('toast','第 '+e.number+' 波尸潮 · '+(e.number===1&&!g.realistic?'离开原点，':'')+g.order);
      show('toast');flow.note=g.time+2.66;flow.mapAt=0
    }
  }
  // Ground-only feedback. It never goes into mapDraw, the street paint,
  // or the route field. Keep the strokes readable on a small phone.
  taskZone(v,g){
    const points=g.siteBoundary;
    if(!points)return;
    const c=this.ctx,goal=g.goal,u=v.unit,at=v.proj(goal.x,goal.z,.035);
    const width=Math.max(1.75,.078*u),inZone=g.inside;
    c.save();
    c.translate(at.x,at.y);
    const trace=(amount=1)=>{
      c.beginPath();
      for(let i=0;i<=points.length*amount;i++){
        const p=points[i%points.length],x=p.x-goal.x,z=p.z-goal.z;
        c.lineTo((x*v.ca-z*v.sa)*u,(z*v.ca+x*v.sa)*u*v.sin)
      }
      if(amount===1)c.closePath()
    };
    trace();
    c.fillStyle=inZone?'#32eaba20':'#ffc04419';c.fill();
    c.lineWidth=width*2.32;c.strokeStyle='#071d29a6';c.stroke();
    c.lineWidth=width;c.strokeStyle=inZone?'#55f2c5':'#ffd477';
    if(!inZone)c.setLineDash([width*5,width*2.55]);
    c.stroke();
    if(g.hold>0){
      c.setLineDash([]);trace(g.legProgress);
      c.lineWidth=width*1.69;c.strokeStyle=inZone?'#c5fff1':'#fff4cd';c.stroke()
    }
    c.restore()
  }
  anchorDanger(g,v,ring,dash,label){
    const e=g.boss,w=e.warn,c=this.ctx,S=layout.s,u=v.unit;
    const P=(x,z,y=.07)=>v.proj(x,z,y);
    if(e.weak){
      ring(e.x,e.z,1.28,'#8bffe2',Math.max(2.4,3.45*S),'#47ffe827',e.left/e.span);
      const at=P(e.x,e.z,3.623);
      label(at.x,at.y,'伤害 ×2',Math.max(13,17*S),'#82ffdd');return
    }
    if(!w)return;
    const active=e.act==='charge',f=active?1:clamp(1-e.left/e.span,0,1);
    const color=active?'#ffac46':w.act==='cast'?'#ff7149':'#ff4751',width=Math.max(2,3.09*S);
    const base=P(w.x,w.z),warning=!roomAt(g.p)&&anchorDistance(w,g.p)<w.r&&g.island.sight(e,g.p)&&(w.act!=='cast'||g.island.sight(w,g.p));
    c.save();c.lineJoin=c.lineCap='round';
    // The officer cannot hurt anyone inside a building, even through its
    // doorway. Cut those footprints out of the ground telegraph as well.
    c.beginPath();c.rect(0,0,this.canvas.width/this.dpi,this.canvas.height/this.dpi);
    for(const room of SHOPS){
      if(room.r<w.x-18||room.l>w.x+18||room.b<w.z-18||room.t>w.z+18)continue;
      const a=P(room.l,room.b),b=P(room.r,room.b),d=P(room.r,room.t),h=P(room.l,room.t);
      c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(d.x,d.y);c.lineTo(h.x,h.y);c.closePath()
    }
    c.clip('evenodd');
    if(w.len){
      // A swept disc, with the same rounded ends and radius as the hit test.
      // Contract the trailing end with the actual charge, even in a web.
      const from=active?Math.min(w.len,dist(e,w)):0;
      const pos=(along,side)=>P(w.x+along*w.u-side*w.v,w.z+along*w.v+side*w.u);
      const body=(end,r)=>{
        c.beginPath();
        for(const [ctr,a] of [[end,-PI/2],[from,PI/2]])for(let j=0;j<=15;j++){
          const angle=a+j*PI/15,p=pos(ctr+Math.cos(angle)*r,Math.sin(angle)*r);
          c.lineTo(p.x,p.y)
        }
        c.closePath()
      };
      body(w.len,w.r);
      c.fillStyle='#f8373e41';c.fill();
      c.strokeStyle='#2b1017bb';c.lineWidth=width*1.95;c.stroke();
      c.strokeStyle=color;c.lineWidth=width;c.stroke();
      body(lerp(from,w.len,f),w.r*.96);
      c.fillStyle=warning?'#ff4a3046':'#ff90302f';c.fill();
      if(w.act==='surge'){
        // Whitecaps build along the warning, but its red banks remain
        // visible. The entire marked lane hits when the crest reaches the end.
        c.save();body(w.len,w.r*.974);c.clip();
        const k=f*w.len;
        for(let j=0;j<4;j++){
          const crest=k-.312*j;
          c.beginPath();
          for(let n=0;n<=23;n++){
            const t=n/23,s=(2*t-1)*w.r;
            const point=pos(crest+.16*Math.sin(t*13.25+g.time*5+j*.79)-.222*s*s,s);
            c.lineTo(point.x,point.y)
          }
          c.lineWidth=Math.max(1.42,u*[.114,.248,.314,.388][j]);
          c.strokeStyle=['#e3ffff','#54d5ebc9','#0caaca97','#0881a455'][j];c.stroke()
        }
        for(let n=0;n<16;n++){
          const q=pos(k-.105-.681*Math.sin(31.12*n+g.time*11),w.r*Math.sin(n*2.89));
          ellipse(c,q.x,q.y,.053*u,.043*u,'#e6fbffdb')
        }
        c.restore()
      }else for(let k=1.5;k<w.len;k+=1.452)if(k>from+.48){
        const tip=pos(k+.214,0);
        for(const s of [-1,1])dash(pos(k-.321,s*.455),tip,k<w.len*f?'#ffefc0':'#ff887d',Math.max(1.4,2.56*S))
      }
    }else{
      w.rim??=spreadShape(g,w,104);
      const pulse=scale=>{
        c.beginPath();
        for(const s of w.rim){const p=P(w.x+s.x*scale,w.z+s.z*scale);c.lineTo(p.x,p.y)}
        c.closePath()
      };
      pulse(1);c.fillStyle='#ff453537';c.fill();
      c.strokeStyle='#210c1dd9';c.lineWidth=width*2.05;c.stroke();
      c.strokeStyle=color;c.lineWidth=width;c.stroke();
      pulse(f);c.strokeStyle='#ffe1a7';c.stroke();c.fillStyle='#ff3c3541';c.fill();
      if(w.act==='cast'){
        c.save();pulse(.961);c.clip();
        for(let j=0;j<5;j++){
          c.beginPath();
          for(let n=0;n<30;n++){
            const r=w.r*(.29+n*.022),a=j*TAU/5+g.time*4.9+n*.066;
            const pt=P(w.x+Math.cos(a)*r,w.z+Math.sin(a)*r);
            c.lineTo(pt.x,pt.y)
          }
          c.lineWidth=Math.max(1.16,u*.179);c.strokeStyle='#086b9b88';c.stroke();
          c.lineWidth=Math.max(1.1,u*.05);c.strokeStyle='#78efe9de';c.stroke()
        }
        c.restore();
        for(const s of [-1,1])dash(P(w.x-.36,w.z-.36*s),P(w.x+.36,w.z+.36*s),'#fff0cc',width);
        ring(w.x,w.z,.622,'#fff2cb',Math.max(1,.07*u))
      }
    }
    if(warning&&!active){
      const a=P(g.p.x,g.p.z,3.44);
      label(a.x,a.y,w.len?'侧移！':'出圈！',Math.max(12,17*S),'#ffd78e')
    }
    c.restore()
  }
  draw(v,g,dt,ending){
    const c=this.ctx,P=(x,z,y)=>v.proj(x,z,y),u=v.unit,p=g.p,base=P(p.x,p.z,0),hand=P(p.x,p.z,1.23),S=layout.s;
    const ring=(x,z,r,col,width,fill=null,portion=1,y=.028)=>{
      const at=P(x,z,y);
      c.beginPath();c.ellipse(at.x,at.y,r*u,r*u*v.sin,0,-PI/2,-PI/2+TAU*portion);
      if(fill){c.fillStyle=fill;c.fill()}
      c.strokeStyle=col;c.lineWidth=width;c.stroke()
    };
    const dash=(a,b,color,width)=>{
      c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()
    };
    const label=(x,y,str,size,color,weight=800)=>{
      c.font=weight+' '+size+'px "DIN Alternate","PingFang SC",sans-serif';c.textAlign='center';c.textBaseline='middle';
      c.strokeStyle='#09212cee';c.lineWidth=3.42*S;c.strokeText(str,x,y);c.fillStyle=color;c.fillText(str,x,y)
    };
    c.clearRect(0,0,v.width,v.height);c.lineJoin=c.lineCap='round';
    rainVeil(c,v,g.time+(ending?flow.finish:0));
    this.hurt=Math.max(0,this.hurt-dt);this.marker=Math.max(0,this.marker-dt);
    $('damage').style.opacity=String(Math.min(1,this.hurt*1.59+(p.hp<30?.16+.086*Math.sin(g.time*4):0)));
    if(ending)return;
    if(g.onSite||!g.realistic&&g.goal.room)this.taskZone(v,g);
    if(g.boss&&g.revealed(g.boss))this.anchorDanger(g,v,ring,dash,label);
    // A small amber ring distinguishes the civilian from the active operator.
    const guest=g.cai;
    if(v.photographer?.root.visible&&guest.hp>0){
      const a=P(guest.x,guest.z,2.97),col=guest.hit>0||guest.hp<37?'#ff8a65':'#ffd580';
      if(guest.free){
        ring(guest.x,guest.z,.502,'#101d29aa',Math.max(2.7,.115*u));
        ring(guest.x,guest.z,.502,col,Math.max(1.2,.064*u));
        // Avoid drawing a second name over a crowded squad. The HP bar
        // in the corner stays readable when everyone shares a doorway.
        const gap=dist(g.p,guest);
        if((gap>3.3||guest.hit>0)&&a.y>u*1.9)
          label(a.x,a.y,'菜菜',Math.max(11,S*14),col);
      }else if(g.goal===CUSTODY&&a.y>u*1.41)
        label(a.x,a.y,'菜菜',Math.max(11,S*14),col);
      if(guest.flash>0){
        const tip=v.photographer.lamp.getWorldPosition(V());
        const light=P(tip.x,tip.z,tip.y),life=guest.flash/.47,F=life*life;
        // Confine the flash to the projected camera and revealed ground.
        // No white full-screen overlay, including in the narrow cell.
        c.save();c.globalCompositeOperation='lighter';
        const radius=u*(.918+1.411*(1-life));
        const glow=c.createRadialGradient(light.x,light.y,0,light.x,light.y,radius);
        glow.addColorStop(0,'#ffffff');glow.addColorStop(.232,'#c4f8ffcc');glow.addColorStop(1,'#5db3ff00');
        c.globalAlpha=.89*F;ellipse(c,light.x,light.y,radius,radius,glow);
        for(let q=0;q<8;q++){
          const angle=q*PI/4,len=(q%2?.61:1.07)*u*F;
          dash(light,{x:light.x+len*Math.cos(angle),y:light.y+len*Math.sin(angle)},'#f6ffff',Math.max(1,2.67*S*life))
        }
        c.restore()
      }
    }
    const dog=g.dog,mark=g.support.risk;
    const active=g.nearestCase();
    if(dog&&g.revealed(dog)&&!v.covered(dog,.73)){
      if(dog.mode==='run'){
        const q=P(dog.to.x,dog.to.z,.045);
        ring(dog.to.x,dog.to.z,.51,'#ffe896',2*S,'#ffe89639');
        label(q.x,q.y-u*.57,'诱敌点',Math.max(10,13*S),'#ffeaa7')
      }
      if(dog.mode==='bark'){
        const at=P(dog.x,dog.z,1.63);
        ring(dog.x,dog.z,.726,'#ffd369',2.9*S,null,dog.bark/5);
        label(at.x,at.y,'肉小圆',Math.max(10,13.1*S),'#ffdc82')
      }
    }
    // Draw only the reachable footprint. Use the same rays for the
    // warning outline, the visible fire and the explosion's damage test.
    const footprint=(q,rim,f)=>{
      c.beginPath();
      for(const h of rim){const pt=P(q.x+h.x*f,q.z+h.z*f,.071);c.lineTo(pt.x,pt.y)}
      c.closePath()
    };
    const path=(q,from,to)=>{
      c.beginPath();
      for(let j=0;j<=22;j++){
        const h=thrownArc(q,lerp(from,to,j/22)),pt=P(h.x,h.z,h.y);
        c.lineTo(pt.x,pt.y)
      }
    };
    for(const q of g.encounters.flight){
      const f=clamp(q.age/q.span,0,1);
      if(f<=0||!g.revealed(thrownArc(q,f)))continue;
      c.save();path(q,Math.max(0,f-.24),Math.max(0,f-.04));
      c.lineWidth=3.4*S;c.strokeStyle='#1e101b93';c.stroke();
      c.lineWidth=1.79*S;c.strokeStyle=THROWABLES[q.k].tint;c.stroke();c.restore()
    }
    if(skillStick&&skillStick.seat===g.lead&&skillStick.k!==undefined){
      const to=g.encounters.target(skillStick.k,skillStick.point),cancel=skillStick.cancel||!to.ok;
      const q=P(to.x,to.z,.07),color=cancel?'#ff8877':THROWABLES[to.k].tint;
      c.save();
      if(!cancel){
        footprint(to,spreadShape(g,to,64),1);
        c.fillStyle=color+'20';c.fill();c.strokeStyle=color+'b8';c.lineWidth=1.75*S;c.stroke();
        to.from=v.model.palm();
        path(to,0,1);c.setLineDash([.27*u,.167*u]);c.lineWidth=4.16*S;c.strokeStyle='#100e17ac';c.stroke();
        c.lineWidth=2.21*S;c.strokeStyle=color;c.stroke();c.setLineDash([]);
        ring(to.x,to.z,.35,color,2.24*S);
        ellipse(c,q.x,q.y,3.34*S,3.34*S,color)
      }
      const tip=cancel?'松手取消':(to.blocked?'障碍前落地':'松手投掷')+' · '+to.d.toFixed(1)+' m';
      label(clamp(q.x,72*S,v.width-72*S),clamp(q.y-u*1.157,65*S,v.height-55*S),tip,Math.max(11,15*S),color);
      c.restore()
    }else if(skillStick&&skillStick.seat===g.lead){
      const to=g.support.target(g.actor,skillStick.point),cancel=skillStick.cancel||!to.ok;
      const q=P(to.x,to.z,.069),r=[.68,.76,1.19,3.8][g.actor.hero],color=cancel?'#ff806d':'#ffe48a';
      c.save();
      if(!cancel){
        c.setLineDash([.21*u,.132*u]);dash(base,q,color,2*S);c.setLineDash([]);
        if(g.actor.hero===2){
          const u=Math.sin(to.a)*r,z=Math.cos(to.a)*r;
          dash(P(to.x-u,to.z+z,.092),P(to.x+u,to.z-z,.092),color,5*S)
        }else ring(to.x,to.z,r,color,2.7*S,'#ffdc722b');
        ellipse(c,q.x,q.y,3.27*S,3.27*S,color)
      }
      const tip=cancel?'松手取消':g.actor.hero===2?'举盾方向':'松手释放 · '+to.d.toFixed(1)+' m';
      label(clamp(q.x,60*S,v.width-60*S),clamp(q.y-(g.actor.hero===3?1.14:1.35)*u,62*S,v.height-55*S),tip,Math.max(11,15*S),color);
      c.restore()
    }
    for(const item of g.pickups)if(v.near(item.x,item.z,1)&&v.caseVisible(item)){
      const a=P(item.x,item.z,1.105+Math.sin(item.x+g.time*3)*.075);
      const fill=g.pin?.item===item?'#81ffde':['#d9f68e','#ff967d','#ffce5e'][item.kind];
      if(g.search?.item===item)continue;
      const hot=active===item,blink=.75+.214*Math.sin(g.time*3+item.z);
      const radius=item.loose?.56:item.kind===2?1.09:.93;
      c.save();
      c.globalAlpha=hot?1:blink;
      ring(item.x,item.z,radius,'#071522',Math.max(2,.107*u));
      ring(item.x,item.z,radius,fill,Math.max(1.18,(hot?.062:.049)*u),hot?fill+'17':null);
      c.translate(a.x,a.y-u*.103);
      const d=Math.max(3.58,.144*u);
      paintCurve(c,fill,1,[[0,1],[-d,-d*1.22],[d,-d*1.22]],true);
      c.restore();
      if(item===mark){
        const severe=mark.risk===2,col=severe?'#ff9b7d':'#ffda7d';
        ring(item.x,item.z,radius+.18,col,Math.max(1.2,1.8*S));
        const hint=severe?'肉小圆 · 尸潮风险':'肉小圆 · 小心伏击';
        label(a.x,a.y-u*.76,hint,Math.max(10.5,14*S),col,840)
      }else if(!hot&&!item.loose&&dist(item,p)<7.84){
        label(a.x,a.y-u*.781,(!g.stats.searched&&g.canWalkTo(item)?'点按搜寻 · ':'')+BOX_LABELS[item.kind],Math.max(10.5,13.64*S),fill,730)
      }
    }
    if(g.search){
      const s=g.search,pc=s.time/s.duration,at=P(p.x,p.z,3.821);
      const hw=Math.max(40,47*S);
      label(at.x,at.y-11*S,s.walking?'靠近'+BOX_LABELS[s.item.kind]:'搜寻'+BOX_LABELS[s.item.kind]+' '+(s.duration-s.time).toFixed(1)+'s',Math.max(11,15.5*S),'#fff1c8');
      dash({x:at.x-hw,y:at.y+3*S},{x:at.x+hw,y:at.y+3*S},'#061320',7.77*S);
      dash({x:at.x-hw,y:at.y+3*S},{x:at.x-hw+2*hw*pc,y:at.y+3*S},'#ffce62',4.53*S)
    }
    const goal=g.goal;
    if(!g.realistic&&goal.room&&!g.pin&&g.room?.facility!==goal.room){
      const door=roomAt(goal).entry;
      if(v.near(door.x,door.z,1.1)){
        ring(door.x,door.z+.86,.73,'#ffd672',Math.max(1.68,u*.08),'#fff08916');
        const marker=P(door.x,door.z+1.13,1.12);
        label(marker.x,marker.y,'入口',Math.max(12,17*S),'#ffdd78',800)
      }
    }
    if(!g.realistic&&!g.boss&&!goal.room&&v.near(goal.x,goal.z,goal.r+1)){
      const r=goal.r,col=g.inside?'#57ffd6':'#ffd672';
      ring(goal.x,goal.z,r,'#122c3a73',u*.147);
      ring(goal.x,goal.z,r,col,u*.084,g.inside?'#29dfae22':'#ffc1281c');
      if(g.hold>0)ring(goal.x,goal.z,r-.172,'#51f6c0',u*.147,null,g.legProgress);
      for(let i=0;i<24;i++){
        const a=i*TAU/24,x=goal.x+Math.cos(a)*r,z=goal.z+Math.sin(a)*r;
        const v0=P(x,z,.11),v1=P(x,z,.35+Math.sin(a*4+g.time*3)*.12);
        dash(v0,v1,col,1.5*S)
      }
      if(!g.inside&&dist(goal,p)>goal.r+1){
        const marker=P(goal.x,goal.z,1),y=marker.y-Math.sin(g.time*4)*3*S;
        label(marker.x,y,goal.id,Math.max(18,31*S),col,900)
      }
    }
    const route=g.visibleTrail;
    if(!g.inside&&!g.onSite&&route.length>1&&!(g.pin&&g.inReach(g.pin.item))){
      let guide=route[1];if(dist(p,guide)<1.75&&route[2])guide=route[2];
      const t=P(guide.x,guide.z,0),dx=t.x-base.x,dy=t.y-base.y,a=Math.atan2(dy,dx);
      const dd=hyp(dx,dy);
      for(let j=0;j<3;j++){
        const d=(2.39+Math.max(0,-Math.sin(a))*2.19+j*.541+g.time*1.4%1*.522)*u;
        if(dd<d&&(g.pin||dist(goal,p)<goal.r+1))continue;
        c.save();c.globalAlpha=.9-j*.16;c.translate(base.x+Math.cos(a)*d,base.y+Math.sin(a)*d);c.rotate(a);
        const l=u*.194;
        paintCurve(c,'#4f351eb5',.19*u,[[-l,-l*1.4],[.02,0],[-l,l*1.4]]);
        paintCurve(c,g.pin?'#79ffdc':'#ffda65',.118*u,[[-l,-l*1.4],[.02,0],[-l,l*1.4]]);c.restore()
      }
    }
    for(const e of g.enemies){
      if(!v.near(e.x,e.z,1)||!g.revealed(e))continue;
      if(e.k===ANCHOR)continue;
      const at=P(e.x,e.z,e.k===2?3.097:2.56);
      if(e.lured&&!v.covered(e,1.15))ring(e.x,e.z,.573,'#ffcf79bb',1.98*S);
      if(e.hp<FOES[e.k].hp||e.k===2){
        const width=e.k===2?1.71*u:.89*u,h=4*S;
        c.fillStyle='#15222bda';c.fillRect(at.x-width/2-1,at.y-1,width+2,h+2);
        c.fillStyle=e.k===2?'#ff873b':'#ff6954';c.fillRect(at.x-width/2,at.y,width*e.hp/FOES[e.k].hp,h);
      }
      if(e.k===3&&e.sleep&&!v.covered(e,1.21)){
        const phase=(g.time-(e.sobAt??0))%3.36;
        if(phase<1.98){
          const h=P(e.x,e.z,2.881);
          c.save();c.globalAlpha=clamp((1.98-phase)*2,0,1);
          label(h.x,h.y,'啜泣声…',Math.max(10,13.55*S),'#e1e8ff');
          c.restore()
        }
      }
      if(e.k===3&&(e.rise>0||e.charge>0)){
        const dx=Math.cos(e.a),dz=Math.sin(e.a);
        const reach=(e.rise>0?.47:e.charge)*e.speed+e.reach;
        const d=g.island.ray(e.x,e.z,dx,dz,reach,e.r);
        if(d>.28){
          const pts=[[0,-.32],[d*.71,-.42],[d*.63,-.66],[d,0],[d*.63,.66],[d*.71,.42],[0,.32]].map(([x,z])=>{
            const m=P(e.x+x*dx-z*dz,e.z+x*dz+z*dx,.066);return [m.x,m.y]
          });
          paintCurve(c,'#fe475458',1,pts,true);
          paintCurve(c,'#ff867f',Math.max(1,1.68*S),pts.slice(1,-1))
        }
        label(at.x,at.y-14*S,'!',Math.max(16,25*S),'#ff8990')
      }
      if(e.k===2&&(e.prep>0||e.charge>0)){
        const dx=Math.cos(e.a),dz=Math.sin(e.a),d=g.island.ray(e.x,e.z,dx,dz,9.25,.36);
        const pts=[[0,-.98],[d,-.98],[d,.98],[0,.98],[0,-.98]].map(([x,z])=>{
          const q=P(e.x+x*dx-z*dz,e.z+x*dz+z*dx,.084);return [q.x,q.y]
        });
        paintCurve(c,'#ff482e49',1,pts,true);paintCurve(c,'#ff7653',2*S,pts);
        label(at.x,at.y-14*S,'!',25*S,'#ff8661');
      }
      if(e.windup>0)ring(e.x,e.z,e.reach,'#ff533b',2.5*S,'#ff513625',1-e.windup/e.wind);
      if(e.blind>0){
        const r=.291*u;
        c.save();c.globalAlpha=Math.min(1,e.blind*2.15);
        ellipse(c,at.x,at.y,r,r,'#0d435a');
        c.lineWidth=Math.max(1,.061*u);c.strokeStyle='#e8ffff';
        c.beginPath();c.arc(at.x,at.y,r,-PI/2,TAU*clamp(e.blind/FLASH_BLIND,0,1)-PI/2);c.stroke();
        for(let i=0;i<4;i++){
          const a=PI*.5*i+.38*g.time;
          dash(at,{x:at.x+r*.613*Math.cos(a),y:at.y+r*.613*Math.sin(a)},'#b6ffff',Math.max(1.2,.077*u))
        }
        c.restore()
      }else if(e.stun>0)for(let j=0;j<3;j++)ellipse(c,at.x+Math.cos(g.time*8+j*2.094)*u*.32,at.y+Math.sin(g.time*8+j*2.094)*.089*u-4*S,2*S,2*S,'#72fff4')
    }
    // Ground rings are HUD strokes. Mask the other operator's actual
    // projected face when the team stacks up along the camera direction.
    const clearFace=(id,z,r)=>{
      if(g.solo)return;
      const m=v.models[1-id].head.userData.surface.matrixWorld.elements;
      const h=P(m[12],m[14],m[13]);
      if(Math.abs(z.x-h.x)>(r+.62)*u||Math.abs(z.y-h.y)>(r*v.sin+.59)*u)return;
      c.beginPath();c.rect(0,0,v.width,v.height);
      c.moveTo(h.x+.59*u,h.y);c.ellipse(h.x,h.y,.59*u,.58*u,0,0,TAU);c.clip('evenodd')
    };
    const beneath=(q,col,r,l)=>{
      const z=P(q.x,q.z,.039);
      c.save();clearFace(q.id,z,r);
      if(dog&&v.support.dog?.root.visible&&dist(dog,q)<3.22){
        const m=v.support.dog.face.matrixWorld.elements,h=P(m[12],m[14],m[13]);
        const db=P(dog.x,dog.z,.52);
        for(const [at,rx,ry] of [[h,.506,.506],[db,.677,.475]]){
          c.beginPath();c.rect(0,0,v.width,v.height);
          c.moveTo(at.x+rx*u,at.y);c.ellipse(at.x,at.y,rx*u,ry*u,0,0,TAU);c.clip('evenodd')
        }
      }
      c.translate(z.x,z.y);c.scale(1,v.sin);
      c.beginPath();c.arc(0,0,r*u,-.27,PI+.27);
      c.strokeStyle='#112535b5';c.lineWidth=l*1.95;c.stroke();
      c.strokeStyle=col;c.lineWidth=l;c.stroke();c.restore();
    };
    beneath(p,p.immune>0?'#fff3d2':'#68ffe0',.835,Math.max(1.8,2.8*S));
    if(g.mate){
    const buddy=g.mate.p,allyBase=P(buddy.x,buddy.z,0);
    const allyTag={x:allyBase.x,y:allyBase.y-u*(onFoot(buddy)?2.956:2.02)};
    beneath(buddy,onFoot(buddy)?'#92cbff':'#ff8567',.764,Math.max(1.39,2.19*S));
    if(onFoot(buddy)){
      const y=allyTag.y;
      if(Math.abs(allyTag.x-base.x)>.84*u||Math.abs(allyTag.y-base.y+u*1.2)>1.43*u){
        const w=1.246*u;
        c.fillStyle='#081b2bcb';c.fillRect(allyTag.x-w/2-1,y-1,w+2,3.8*S+2);
        c.fillStyle=buddy.hp<30?'#ff6d42':'#8dccff';c.fillRect(allyTag.x-w/2,y,w*(buddy.hp/100||buddy.lastStand/LAST_STAND),3.8*S);
      }
    }else{
      ring(buddy.x,buddy.z,2.47,'#ffba6e',2.41*S,'#fb996425');
      ring(buddy.x,buddy.z,2.42,'#93ffad',4.3*S,null,g.rescue/RESCUE_SECONDS);
      label(clamp(allyTag.x,55*S,v.width-55*S),clamp(allyTag.y,79*S,v.height-69*S),g.rescue>0?'救援 '+(RESCUE_SECONDS-g.rescue).toFixed(1)+'s':'＋ '+g.mate.meta.name,Math.max(12,16*S),'#ffe2a3')
    }
    }
    if(g.aiming&&!g.swap&&!g.actor.swing&&!g.actor.guard&&!g.actor.dash&&!skillStick){
      const w=g.w,dx=Math.cos(p.a),dz=Math.sin(p.a),reach=g.island.ray(p.x,p.z,dx,dz,w.reach);
      const hit=g.aimTarget,hitDist=hit?dist(hit,p):reach;
      const at=(n,a=0)=>P(p.x+Math.cos(p.a+a)*n,p.z+Math.sin(p.a+a)*n,1.208);
      const tip=v.model.tip();
      const start=P(tip.x,tip.z,tip.y),finish=at(hitDist);
      const col=hit?'#ffe0a3':'#ffefcd';
      if(reach>1.61){
        c.save();
        if(w.pump){
          const edge=w.cone*(p.v>.6?1.32:1)+p.bloom;
          const a=at(reach,-edge),b=at(reach,edge);
          paintCurve(c,'#ffc65421',1,[[start.x,start.y],[a.x,a.y],[b.x,b.y]],true);
          dash(start,a,'#ffcf747d',1.4*S);dash(start,b,'#ffcf747d',1.4*S)
        }
        c.setLineDash([.182*u,.146*u]);dash(start,finish,'#392a2377',3.1*S);dash(start,finish,col,1.4*S);c.restore()
      }
      if(hit||mouse.aim){
        const pt=hit?finish:{x:mouse.x,y:mouse.y};
        const len=hit?.421*u:13*S,open=hit?.284*u:6*S;
        for(let j=0;j<4;j++){
          const a=j*PI*.5+(this.marker>0?PI*.25:0);
          const r={x:pt.x+Math.cos(a)*len,y:pt.y+Math.sin(a)*len},t={x:pt.x+Math.cos(a)*open,y:pt.y+Math.sin(a)*open};
          dash(r,t,'#18242c9c',4.1*S);dash(r,t,this.marker>0?'#ff9c52':col,2.22*S)
        }
        ellipse(c,pt.x,pt.y,1.91*S,1.91*S,hit?'#ffae43':'#fff')
      }
    }
    for(const f of this.fx){
      f.age+=dt;const k=f.age/f.life,a=f.x,b=f.z;if(k>1||f.hidden||!g.revealed(f))continue;
      c.save();c.globalAlpha=1-k*k;
      switch(f.k){
        case 'splash':{
          const r=f.r*(1-(1-k)**2);
          ring(a,b,r,'#71eaff91',Math.max(1.1,(1-k)*.214*u),'#2187bc22');
          ring(a,b,r*.91,'#efffff99',Math.max(1,.044*u));
          for(let i=0;i<11;i++){
            const phase=i*2.398+a,spray=.86+.251*Math.sin(a+i*1.71);
            const q=P(a+r*spray*Math.cos(phase),b+r*spray*Math.sin(phase),.18+Math.sin(PI*k)*spray*(.58+.31*Math.cos(i)));
            ellipse(c,q.x,q.y,.042*u,.09*u,'#ceeef8d3',phase*.5)
          }
          break
        }
        case 'shock':{
          ring(a,b,f.r*(1-(1-k)**3),'#ffbd8e',Math.max(2*S,(1-k)*.144*u),'#fb743020');
          ring(a,b,f.r*(1-(1-k)**2),'#ffdcb4',Math.max(1,1.94*S));break
        }
        case 'boom':{
          const spread=1-Math.pow(1-Math.min(1,k*1.81),3);
          const q=P(a,b,.13),r=Math.max(1,f.r*spread*u),glow=c.createRadialGradient(q.x,q.y,0,q.x,q.y,r);
          glow.addColorStop(0,'#fff9ce');glow.addColorStop(.26,'#ffd569ce');
          glow.addColorStop(.75,'#ff71013d');glow.addColorStop(1,'#ff622b09');
          footprint(f,f.rim,spread);
          c.fillStyle=glow;c.strokeStyle=f.fire?'#ff863b':'#ffe098';c.lineWidth=(3.27-1.75*k)*S;
          c.globalAlpha=1-k;c.stroke();c.fill();c.clip();
          c.globalAlpha=Math.max(0,.55-k);
          ellipse(c,q.x,q.y,r*.76,r*.75*v.sin,'#ffead1');
          c.globalAlpha=1-k;
          for(let j=0;j<f.rim.length;j+=3){
            const rim=f.rim[j],t=spread*(.52+.456*Math.pow(Math.sin(j*3.51),2));
            const at=d=>P(a+rim.x*d,b+rim.z*d,.096+.42*Math.sin(k*PI));
            dash(at(t*.74),at(t),j%2?'#fff3ce':'#ff993b',Math.max(1,2.11*S))
          }
          break
        }
        case 'trace':{
          const st=v.models[f.actor].tip();if(!st)break;
          const start=P(st.x,st.z,st.y);
          let n=f.n;
          if(f.dz<-.001)for(const o of SHOPS){
            if(o===v.room||b<o.b)continue;
            const t=(o.b-b)/f.dz;
            if(t<n&&Math.abs(a+t*f.dx-o.x)<DOOR_HALF)n=t
          }
          if(n<1.2)break;
          const v1=P(a+f.dx*n,b+f.dz*n,1.2),v0={x:lerp(start.x,v1.x,k),y:lerp(start.y,v1.y,k)};
          if(f.auto)c.globalAlpha*=.68;
          if(!f.pump)dash(v0,v1,'#ff97196c',5.65*S);
          dash(v0,v1,f.pump?'#ffe4a6':'#fff5b2',(f.pump?1.12:2.06)*S);break
        }
        case 'shell':{
          const x=P(a+Math.cos(f.a)*.66-Math.sin(f.a)*k,b+Math.sin(f.a)*.66+Math.cos(f.a)*k,1.213+.51*Math.sin(k*PI)-k);
          c.translate(x.x,x.y);c.rotate(k*10);c.fillStyle='#ffc76a';c.fillRect(-3*S,-1.31*S,6*S,2.6*S);break
        }
        case 'flare':{
          const q=v.models[f.actor].tip();if(!q)break;
          const t=P(q.x,q.z,q.y),rad=u*(f.big?1.123:.683)*(1-.53*k);
          const gradient=c.createRadialGradient(t.x,t.y,0,t.x,t.y,rad*1.62);
          gradient.addColorStop(0,'#fffbc1');gradient.addColorStop(.217,'#ffc14fce');gradient.addColorStop(1,'#ff7d1a00');
          ellipse(c,t.x,t.y,rad*1.62,rad*1.62,gradient);c.translate(t.x,t.y);
          c.rotate(Math.atan2(Math.sin(f.angle+v.yaw)*v.sin,Math.cos(f.angle+v.yaw)));
          const pts=[];for(let i=0;i<14;i++){const l=rad*(i===0?1.41:i%2?.21:.63);pts.push([Math.cos(i*PI/7)*l,Math.sin(i*PI/7)*l])}
          paintCurve(c,'#fff6bc',0,pts,true);break
        }
        case 'chip':{
          const q=P(a+k*f.dx,b+k*f.dz,f.y+f.dy*k-2.23*k*k);c.translate(q.x,q.y);c.rotate(k*5+f.dx);c.fillStyle=f.c;
          c.fillRect(-.035*u,-.06*u,.088*u,.169*u);break
        }
        case 'dash':{
          const dx=Math.cos(f.a),dz=Math.sin(f.a),n=Math.min(1,k*1.59)*f.stop;
          for(const sign of [-1,1]){
            const s=sign*.474;
            const at=d=>P(a+dx*d-dz*s,b+dz*d+dx*s,.22);
            dash(at(Math.max(0,n-1.72+k)),at(n),'#ffbc589e',Math.max(1,4*(1-k)*S))
          }break
        }
        case 'cleave':{
          const q=P(a,b,1.19),d=f.a+v.yaw;
          c.translate(q.x,q.y);c.scale(1,v.sin);
          c.beginPath();c.arc(0,0,(1.72+k*.476)*u,d-1.27,d+1.29-k*.78);
          c.strokeStyle=f.id?'#ffd350':'#ff8c52';c.lineWidth=(1-k)*.365*u;c.stroke();
          c.strokeStyle='#fff8c8';c.lineWidth=(1-k)*.151*u;c.stroke();break
        }
        case 'heal':{
          const who=g.squad[f.id].p,ally=g.squad[1-f.id]?.p||who;
          const q=P(who.x,who.z,2.932),other=P(ally.x,ally.z,2.932);
          const side=Math.abs(q.x-other.x)<1?(f.id?1:-1):q.x>other.x?1:-1;
          const pt=Math.max(11.2,17.2*S),high=pt*1.66;
          const tokens=[[g.squad[f.id].meta.name,'#f4fff9']];
          if(f.hit)tokens.push([f.hit,'#ff967e']);
          tokens.push(['+'+f.gain,'#7bffbc']);
          c.font='800 '+pt+'px "DIN Alternate","PingFang SC",sans-serif';
          const widths=tokens.map(t=>c.measureText(t[0]).width);
          const width=widths.reduce((n,x)=>n+x,0)+pt*(1.23+(tokens.length-1)*.44);
          const left=clamp(q.x+side*.767*u-(side<0?width:0),6,v.width-width-6);
          const top=clamp(q.y-.49*high-k*u*.53,6,v.height-6-high);
          c.globalAlpha=Math.min(1,(1-k)*3.54);
          c.save();clearFace(f.id,P(who.x,who.z,.028),.554+.53*k);
          ring(who.x,who.z,.554+.53*k,'#7dffb8',2.9*S);c.restore();
          c.fillStyle='#082b29f2';c.strokeStyle='#8fffc4';c.lineWidth=Math.max(1,1.2*S);
          c.beginPath();
          if(c.roundRect)c.roundRect(left,top,width,high,pt*.43);else c.rect(left,top,width,high);
          c.fill();c.stroke();c.textAlign='left';c.textBaseline='middle';
          let x=left+pt*.612;
          tokens.forEach(([word,color],i)=>{c.fillStyle=color;c.fillText(word,x,top+high*.528);x+=widths[i]+pt*.44});
          break
        }
        case 'alarm':{
          const center=P(a,b,.028),radius=.85+k*(f.wave?6.6:4.3);
          clearFace(0,center,radius);clearFace(1,center,radius);
          c.globalAlpha=(1-k)*.55;
          ring(a,b,radius,f.wave?'#ff7051':'#ffb669',2.66*S);
          if(k>.13)ring(a,b,.85+(k-.13)*(f.wave?6.6:4.3),'#ffac72',1.56*S);
          break
        }
        case 'call':{
          if(!g.revealed(f)||v.covered(f,.63))break;
          const t=k*1.74;
          for(const delay of [0,.256,1.16]){
            const q=(t-delay)/.581;
            if(q>0&&q<1){c.globalAlpha=1-q;ring(a,b,.56+q*2.28,'#ffdf91',2.55*S)}
          }
          break
        }
        case 'text':{
          const q=P(a+f.dx*k,b,f.y+1.12*k);
          label(q.x,q.y,f.word,(f.word==='×'?23:16.78)*S,f.c);break
        }
      }
      c.restore()
    }
    this.fx=this.fx.filter(f=>f.age<f.life);
    if(g.reloading){
      const word=(g.w.pump?'逐发装填':'换弹')+'  '+g.reloading.toFixed(1)+'s';
      const at={x:base.x,y:base.y-u*3.115};label(at.x,at.y-6*S,word,Math.max(11,16.6*S),'#fff1ce');
      dash({x:at.x-39*S,y:at.y+6*S},{x:at.x+39*S,y:at.y+6*S},'#051c26d9',6.5*S);
      const progress=g.reloadPct;
      dash({x:at.x-39*S,y:at.y+6*S},{x:at.x-39*S+78*S*progress,y:at.y+6*S},'#ffbf43',3.44*S)
    }
  }
}

;
// The night pass runs inside the existing ink pass. The depth buffer
// reconstructs island coordinates, so changing zoom doesn't move the light.
// Red = distress lamps, green = old sodium/halogen, blue = cold utility light.
const WORK_LIGHTS=[
  [1.43,77.54],[1.53,47.25],[61,16],[65,29],[157,100],[164,111],[219,68],[217,35],[40,92],[97,92],[72,3],[22,4],[220,12],
  [19.9,79.66],[36.7,79.38],[39,60.6],[19.3,47.3],[38,32.8],[29,17],[55,29.66],
  [80,17.96],[95.1,33.7],[83.2,55.74],[92.7,66],[108.2,79.29],[120,68.1],
  [175.2,78.57],[185.9,55.77],[174.72,35.9],[188.6,29.6],[201,16.43],[216.9,27.9],
  [15,113],[49.7,109.5],[85.5,99],[117,110],[139,61],[129,26],[135,78.05],[155,88],[147,112],[193,109],[213,94],[231,64.4],[244,81],[244,31],[231,19]
];
// Flares and small ventilation plumes by damaged vehicles and containers.
const FLARES=[[6.6,88.1],[21.2,80.63],[42.1,75.7],[16.33,56.6],[49,49.85],[39.65,35.41],
 [27.74,26.2],[55.7,18.77],[75.3,25.3],[92.46,35.9],[86.72,55.36],[101.19,70.5],
 [119.77,77.71],[165.2,71.22],[184.8,50.9],[179.57,31.8],[194.36,23.4],[217.3,20.72],
 [19,110],[51,114],[121,103.9],[138,94.55],[142,31],[128,60],[154,108],[178,100.2],[210,99],[234,69.5],[244,48],[247,19]];
function harborLighting(realistic=false){
  const map=texture(W*8,D*8,c=>{
    c.scale(8,8);
    c.fillStyle='#000';c.fillRect(0,0,W,D);
    c.globalCompositeOperation='lighter';
    function pool(x,z,k,r,power=1,d=r,rot=0,shape=false){
      c.save();c.translate(x,z);c.rotate(rot);c.scale(r,d);c.globalAlpha=power;
      const lamp=c.createRadialGradient(0,0,0,0,0,1);
      const col=['255,0,0','0,255,0','0,0,255'][k];
      for(const [p,w] of [[0,1],[.22,.79],[.54,.278],[.87,.04],[1,0]])lamp.addColorStop(p,'rgba('+col+','+w+')');
      c.fillStyle=lamp;
      if(shape){
        c.beginPath();c.moveTo(.56,-.076);c.lineTo(-.9,-1);c.lineTo(-.9,1);c.lineTo(.56,.076);c.closePath();c.fill()
      }else c.fillRect(-1,-1,2,2);
      c.restore()
    }
    for(const [i,[x,z]] of WORK_LIGHTS.entries()){
      const kind=i%3===2?1:2;
      pool(x+1.05,z,kind,6.64,.82,6.36)
    }
    for(const [x,z] of FLARES)pool(x,z,0,4.87,.986);
    for(const o of MAP){
      if(o.k==='shop'){
        pool(o.x,o.b+1.17,o.v%2?2:1,5.89,.84,4.024);
        pool(o.l-.42,o.z+1.56,2,3.4,.49,4.2)
      }
      if(o.k==='van'){
        const side=o.d>o.w;
        const local=(a,b,k,r,f,d=r,shape=false)=>pool(o.x+(side?b:a),o.z+(side?-a:b),k,r,f,d,side?-PI/2:0,shape);
        if(o.v===1){local(-1.21,.89,0,5.1,.95);local(-1.21,-1,2,5.06,.93)}
        for(let s of [-1,1]){
          local(2.73,s*.986,0,2.68,.59,1.781);
          if(o.v) local(-5.61,s*.868,1,5.3,.536,2.78,true)
        }
      }
      if(o.k==='stop')pool(o.x,o.z,0,o.w>o.d?3.74:2.44,.52,o.d>o.w?3.74:2.44);
      if(o.k==='cargo'&&o.id%2)pool(o.l-.33,o.b+.16,o.id%3?2:1,3.72,.46);
    }
    if(!realistic)for(const [i,g] of GOALS.entries()){
      const r=g.r+.35;
      for(let j=0;j<8;j++)pool(g.x+Math.cos(j*PI/4)*r,g.z+Math.sin(j*PI/4)*r,i===2?2:1,2.8,.32);
    }
    pool(51,16.76,2,4.39,.84);pool(RADIO.x,RADIO.z+1.58,2,5,.76);
    if(!realistic)for(const a of TASKS)for(const v of a)if(v.relay)pool(v.x,v.z-2,2,3.7,.67);
  });
  map.flipY=false;map.colorSpace=T.NoColorSpace;return map
}
// A tileable multi-octave scalar field. Reused for moving fog, scattered
// shallow puddles and broken vertical reflections on the asphalt.
function squallTexture(){
  const n=256,rand=seeded(70969),data=new Uint8Array(n*n*4);
  const layers=[4,8,16,32,64,128].map(size=>{
    const a=Float32Array.from({length:size*size},()=>rand());
    const val=(x,y)=>a[(x%size)+(y%size)*size];
    return (u,v)=>{
      let x=u*size,y=v*size,i=x|0,j=y|0;
      x-=i;y-=j;x*=x*(3-2*x);y*=y*(3-2*y);
      return lerp(lerp(val(i,j),val(i+1,j),x),lerp(val(i,j+1),val(i+1,j+1),x),y)
    }
  });
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=(x+y*n)*4,u=x/n,v=y/n;
    const [a,b,c,d,e,f]=layers.map(fn=>fn(u,v));
    data[i]=255*(.42*a+.3*b+.17*c+.071*d+.039*e);
    data[i+1]=255*(.51*c+.24*d+.146*e+.074*f+.03*rand());
    data[i+2]=255*(.41*f+.236*d+.354*rand());data[i+3]=255
  }
  const t=new T.DataTexture(data,n,n,T.RGBAFormat,T.UnsignedByteType);
  t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;
  t.generateMipmaps=true;t.needsUpdate=true;return t
}
const BEAM_BINS=60;
class IslandNight{
  constructor(realistic=false){
    this.realistic=realistic;
    const samples=new Uint8Array(BEAM_BINS*4);
    this.occlusion=new T.DataTexture(samples,BEAM_BINS,1,T.RGBAFormat,T.UnsignedByteType);
    this.occlusion.minFilter=this.occlusion.magFilter=T.LinearFilter;
    const val=value=>({value});
    this.uniforms={
      roomBox:val(new T.Vector4()),islandFromScreen:val(new T.Matrix4()),streetLux:val(harborLighting(realistic)),squall:val(squallTexture()),walls:val(this.occlusion),
      pup:val(new T.Vector2(-20,-20)),lamp0:val(new T.Vector4()),lamp1:val(new T.Vector4()),storm:val(new T.Vector4()),missionLights:val(new T.Vector4()),search:val(new T.Vector4())
    }
  }
  legend(next){
    if(next===this.realistic)return;
    this.realistic=next;const lux=this.uniforms.streetLux;
    lux.value.dispose();lux.value=harborLighting(next)
  }
  update(view,g,end,options){
    const c=view.camera,u=this.uniforms;
    const room=view.room;
    if(room)u.roomBox.value.set(room.x,room.z,room.w*.5,room.d*.5);
    else u.roomBox.value.set(0,0,-1,-1);
    c.updateMatrixWorld();
    u.islandFromScreen.value.multiplyMatrices(c.matrixWorld,c.projectionMatrixInverse);
    const t=g.time+end,exposure=[.67,1,1.64][options.light??1];
    const ship=view.map.craft.root;
    u.storm.value.set(t,exposure,view.flash/.073,options.quality===0?0:1);
    u.missionLights.value.set(g.stage>0?1:0,g.stage>1?1:0,g.flying?1:0,1-clamp(end*1.36,0,1));
    u.search.value.set(Math.cos(t*.856),Math.sin(t*.856),ship.position.x,ship.position.z);
    // Use the game's collision rays, including current gate positions.
    // Both lamps have independent origins, directions and blockers.
    const samples=this.occlusion.image.data;
    const fill=(p,k,out)=>{
      const dx=Math.cos(p.a),dz=Math.sin(p.a),on=onFoot(p)?1:0;
      out.value.set(p.x,p.z,dx*on,dz*on);
      for(let j=0;j<BEAM_BINS;j++){
        const tx=(j/(BEAM_BINS-1)-.5)*1.024,scale=1/Math.sqrt(1+tx*tx);
        const len=g.island.ray(p.x,p.z,(dx-dz*tx)*scale,(dz+dx*tx)*scale,20);
        samples[j*4+k]=Math.round(len*12.75);
      }
    };
    const pup=g.dog&&g.revealed(g.dog)?g.dog:null;
    u.pup.value.set(pup?.x??-20,pup?.z??-20);
    fill(g.p,0,u.lamp0);
    if(g.mate)fill(g.mate.p,1,u.lamp1);else u.lamp1.value.set(-80,-80,0,0);
    this.occlusion.needsUpdate=true;
  }
}

// Use the existing linear scene colour as albedo plus local occlusion.
// The equipment and character viewers stay in a neutral studio.
const nightFragment=`
 uniform sampler2D streetLux, squall, walls;
 uniform mat4 islandFromScreen;
 uniform vec2 pup;
 uniform vec4 lamp0,lamp1,storm,missionLights,search,roomBox;

 float lampBeam(vec4 L,vec2 p,vec2 which,float reach){
   vec2 ray=p-L.xy;
   float along=dot(ray,L.zw);
   float side=dot(ray,vec2(-L.w,L.z));
   float slope=side/max(.25,along);
   float stop=20.*dot(texture2D(walls,vec2(.5+.96028*slope,.5)).rg,which);
   float d=length(ray);
   float wall=1.-smoothstep(stop+.08,stop+.66,d);
   float falloff=smoothstep(.61,2.64,along)*(1.-smoothstep(4.4,reach,along));
   float cone=1.-smoothstep(.284,.442,abs(slope));
   float beam=.57*cone+.43*(1.-smoothstep(0.,.285,abs(slope)));
   return wall*falloff*beam;
 }
 vec3 nightColor(vec3 raw,vec2 st,float d,float line){
   vec3 pos=(islandFromScreen*vec4(st*2.-1.,d*2.-1.,1.)).xyz;
   vec2 p=pos.xz;
   vec2 edgeDist=abs(p-roomBox.xy)-roomBox.zw;
   float indoor=1.-smoothstep(-.13,.09,max(edgeDist.x,edgeDist.y));
   float t=storm.x;
   float isGround=1.-smoothstep(.068,.198,abs(pos.y));
   float height=smoothstep(.14,1.84,pos.y);
   float dist0=length(p-lamp0.xy),dist1=length(p-lamp1.xy);
   float nearOp=min(dist0,dist1);
   float safe=1.-smoothstep(1.,6.94,nearOp);
   float actor=(1.-smoothstep(.80,1.76,nearOp))*smoothstep(.12,.69,pos.y);
   #ifndef STREET_PLANE
     float pet=(1.-smoothstep(.8,1.35,length(p-pup)))*smoothstep(.08,.47,pos.y)*(1.-smoothstep(1.42,1.96,pos.y));
     actor=max(actor,pet*.981);
   #endif
   #ifdef STREET_PLANE
     vec2 eyeOffset=-1.13*islandFromScreen[2].xz/islandFromScreen[2].y;
     float headDist=min(length(p-lamp0.xy-eyeOffset),length(p-lamp1.xy-eyeOffset));
     actor=max(actor,1.-smoothstep(.765,1.58,headDist));
   #endif
   float a=lampBeam(lamp0,p,vec2(1.,0.),17.);
   float b=lampBeam(lamp1,p,vec2(0.,1.),13.);
   float strength=missionLights.w;
   vec3 beam=(vec3(.793,.883,.831)*a+vec3(.253,.393,.58)*b)*strength*(1.-smoothstep(2.83,3.96,pos.y));
   vec2 luv=p/vec2(${W}.,${D}.);
   vec3 glow=texture2D(streetLux,luv).rgb;
   float blink=.799+.159*sin(2.79*t)+.042*sin(5.64*t+1.38);
   vec3 signal=vec3(1.11,.064,.018)*glow.r*blink;
   vec3 warm=vec3(.71,.398,.126)*glow.g;
   vec3 cold=vec3(.14,.467,.626)*glow.b;
   float pulse=.92+.08*sin(4.04*t);
   vec3 spill=(signal+warm+cold)*(.89-.61*height);
   vec2 delta=p-vec2(51.,14.5);
   float span=dot(delta,search.xy),side=abs(dot(delta,vec2(search.y,-search.x)));
   float shaft=(1.-smoothstep(.48,1.14,side/max(.73,.165*span)))*smoothstep(.0,2.,span)*(1.-smoothstep(6.,34.,span))*missionLights.x;
   float radio=missionLights.y*(1.-smoothstep(.0,5.,length(p-vec2(${RADIO.x}.,${RADIO.z}.))))*pulse;
   float rescue=missionLights.z*(1.-smoothstep(1.,8.,length(p-search.zw)));
   spill+=vec3(.5,.85,1.)*(shaft*.69+rescue*.77)+vec3(.08,.963,.64)*radio;

   vec3 nw=texture2D(squall,p*vec2(.027,.039)).rgb;
   float drift=texture2D(squall,(p+vec2(t*.441,-t*.214))*.029).r;
   float damp=smoothstep(.489,.549,nw.g);
   float sheen=texture2D(squall,p*vec2(.067,.269)).b;
   float puddle=(1.-indoor)*isGround*damp*(.23+.77*smoothstep(.29,.706,sheen));
   vec2 echo=vec2(.214,-.963)*(.69+nw.b*1.965);
   vec3 bounce=texture2D(streetLux,luv+echo/vec2(${W}.,${D}.)).rgb;
   vec3 reflected=vec3(1.,.068,.029)*bounce.r*blink+vec3(.63,.343,.126)*bounce.g+vec3(.124,.48,.625)*bounce.b;

   float lum=dot(raw,vec3(.22,.636,.144));
   vec3 paint=mix(vec3(lum),raw,.76+.221*actor);
   float edge=dot(st*2.-1.,st*2.-1.);
   float v=1.-.44*smoothstep(.32,1.83,edge);
   vec3 moon=vec3(.052,.128,.223)*(.72+.36*nw.r+.18*height);
   vec3 local=vec3(.104,.116,.113)*safe+vec3(.55,.52,.45)*actor*(1.-smoothstep(3.12,3.94,pos.y));
   vec2 flashAt=p-(lamp0.xy+lamp0.zw*1.86);
   vec3 flash=vec3(1.,.498,.128)*storm.z*(1.-smoothstep(.08,3.27,length(flashAt)));
   // Dry floors in the opened room, sodium light over the rear counter
   // and a faint cold spill through the door. Keep both torches active.
   vec2 aisle=(p-roomBox.xy)/max(roomBox.zw,vec2(1.));
   float counter=1.-smoothstep(.03,1.13,length(aisle+vec2(.06,.84)));
   float foyer=1.-smoothstep(.1,1.12,length(aisle-vec2(0.,.98)));
   spill=mix(spill,vec3(.091,.068,.051)+vec3(.36,.195,.066)*counter+vec3(.046,.147,.187)*foyer+.22*spill,indoor);
   vec3 lights=moon+local+beam*(.77-.26*height)+spill+flash;
   vec3 col=paint*lights;
   col+=vec3(.0012,.0047,.0113)+vec3(.011,.024,.029)*height*lum;
   col+=(beam*.06+spill*.128+flash*.21)*(.84-.68*line);
   col+=puddle*(reflected*.45+vec3(.013,.034,.053)*(.28+drift)+beam*.089);
   // Orange eyes stay visible in the fog; red/green supply markings keep
   // their contrast independent of the ground illumination.
   float ember=smoothstep(.844,.98,raw.r)*smoothstep(.257,.43,raw.g)*(1.-smoothstep(.082,.3,raw.b))*smoothstep(.83,1.61,pos.y)*(1.-smoothstep(2.49,3.28,pos.y));
   col+=vec3(.14,.046,.005)*ember;
   float mist=(1.-indoor)*smoothstep(.39,.744,drift)*(.26+.74*smoothstep(2.14,12.,nearOp))*(1.-.72*height);
   col+=vec3(.021,.047,.06)*mist*(.93+.39*glow.b);
   col+=vec3(.059,.109,.159)*shaft*(.14+drift);
   col*=v;
   col*=mix(storm.y,1.,.79*actor+.092*safe);
   return max(vec3(.0014,.0028,.00472),col);
 }
`;

// Depth-checked pin lights rendered with a single instanced draw, immediately
// after the ink quad. Test the actual lamp, not an approximate ground point.
const lampTones=[
  [1,.078,.022],[1,.614,.228],[.43,.839,1],[.16,1,.717],[1,.337,.027],[.816,.929,1]
];
class LampGlows{
  constructor(pass){
    const geo=this.geo=new T.InstancedBufferGeometry();
    geo.index=unitPlane.index;geo.setAttribute('position',unitPlane.attributes.position);
    const attrib=name=>{
      const a=new T.InstancedBufferAttribute(new Float32Array(512*4),4);
      a.setUsage(T.DynamicDrawUsage);geo.setAttribute(name,a);return a
    };
    this.loc=attrib('pin');this.color=attrib('flux');this.iris=attrib('iris');
    const u=this.uniforms={dep:pass.uniforms.dep,clip:{value:new T.Matrix4()},metric:{value:new T.Vector2()},range:{value:92}};
    const mat=new T.ShaderMaterial({
      transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,
      uniforms:u,
      vertexShader:`
        uniform mat4 clip;
        uniform vec2 metric;
        uniform float range;
        attribute vec4 pin,flux,iris;
        varying vec4 lamp,shape;
        varying vec3 source;
        varying vec2 q;
        void main(){
          vec4 point=clip*vec4(pin.xyz,1.);
          source=point.xyz*.5+.5;
          source.z-=iris.z/range;
          lamp=flux;shape=iris;q=position.xy*2.;
          point.xy+=q*metric*pin.w*vec2(iris.x,1.);
          gl_Position=point;
        }`,
      fragmentShader:`
        uniform sampler2D dep;
        varying vec4 lamp,shape;
        varying vec3 source;
        varying vec2 q;
        void main(){
          float vis=step(source.z,texture2D(dep,source.xy).x);
          float r=length(q);
          float hot=1.-smoothstep(shape.y*.42,shape.y,r);
          float halo=pow(max(0.,1.-r),3.)/(1.+45.*r*r);
          float streak=shape.w*(1.-smoothstep(0.,.032,abs(q.y)))*pow(max(0.,1.-abs(q.x)),3.);
          vec3 col=lamp.rgb*(.84*halo+streak)+hot*(lamp.rgb+.33);
          gl_FragColor=vec4(col*lamp.a*vis,1.);
        }`
    });
    const mesh=new T.Mesh(geo,mat);mesh.frustumCulled=false;mesh.renderOrder=2;
    pass.scene.add(mesh)
  }
  mark(x,y,z,tone,r,power,sx=1,hot=.084,bias=.177,glint=.24){
    if(this.n===512||!this.view.near(x,z,r+4))return;
    const [a,b,c]=lampTones[tone],i=this.n++;
    this.loc.setXYZW(i,x,y,z,r);this.color.setXYZW(i,a,b,c,power);this.iris.setXYZW(i,sx,hot,bias,glint)
  }
  set(view,g,end){
    this.n=0;this.view=view;
    const u=this.uniforms,c=view.camera;
    u.metric.value.set(2/(c.right-c.left),2/(c.top-c.bottom));u.range.value=c.far-c.near;
    u.clip.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);
    const t=g.time+end,pulse=.72+.215*Math.sin(2.79*t)+.065*Math.sin(5.64*t+1.38),alt=.5+.5*Math.sin(3.24*t);
    for(const [i,[x,z]] of WORK_LIGHTS.entries()){
      this.mark(x+1.044,5.21,z+.09,i%3===2?1:2,2.42,.844+.061*Math.sin(4.27*t+i),1.45,.102,.412,.36)
    }
    for(const [i,[x,z]] of FLARES.entries()){
      this.mark(x,.169,z,0,3.35,.95+.149*Math.sin(5.26*t+i),1.11,.045,.191,.44);
      this.mark(x,.184,z,4,1.04,.93,1.068,.117,.19,.08);
      if(view.quality===0||!view.near(x,z,3))continue;
      // Low drifting smoke catching the flare, with short-lived sparks.
      for(let j=0;j<8;j++){
        const u=(t*.407+j*.127+i*.19)%1,k=t*2.075+j*1.793;
        this.mark(x-u*(.712+.43*u)+u*.146*Math.cos(k),.26+u*1.747,z+.17*u*Math.cos(k),
          u>.512?1:0,.316+2.71*u,.147*(1-u)**1.35,1.16,.001,.081,0);
        const f=(t*1.57+j*.127+i*.153)%1;
        this.mark(x-f*(.52+.331*Math.cos(j*2.576)),.18+.783*f,z+.397*f*Math.sin(k),
          j%3?4:1,.116*(1-.59*f),1.14*(1-f),.75,.32,.07,0)
      }
    }
    for(const {o,prop} of view.map.objects){
      if(!prop.visible)continue;
      const x=o.x,z=o.z;
      if(o.k==='van'){
        const f=(l,h,s,k,r,p)=>this.mark(x+(o.d>o.w?s:l),h,z+(o.d>o.w?-l:s),k,r,p,1.18,.1,.27,.19);
        for(const s of [-1,1]){
          f(2.748,.949,s*1.053,0,1.37,pulse*.9);
          if(o.v>0)f(-2.714,1.024,s*.845,1,1.654,.84);
          if(o.v===1)f(-1.25,2.55,s*.534,s>0?0:2,3.341,.38+.78*(s>0?alt:1-alt))
        }
      }else if(o.k==='shop'){
        if(o===view.room){
          this.mark(x,2.879,o.t+.532,1,2.19,.9,1.21,.085,.196,.18)
        }else for(const s of [-1,1])this.mark(x+s*(o.facility?4.346:2.68),o.h+(o.facility?1:.795),o.b+(o.facility?.589:.296),o.facility==='precinct'?(s>0?2:0):o.facility?3:o.v%2?2:1,1.69,.694,1.21,.086,.29,.19);
        for(const s of [-1,1])this.mark(x+s*(DOOR_HALF+.085),.946,o.b+.258,3,1.14,.77,1.13,.093,.19,.17)
      }else if(o.k==='stop'||o.k==='gate'){
        const v=o.w>o.d,d=o.k==='gate'?4.23:1.579;
        for(const s of [-1,1])this.mark(x+(v?d*s:0),o.h+.159+prop.position.y,z+(v?0:d*s),0,1.77,pulse,1.105,.091,.272,.24)
      }else if(o.k==='tower'){
        this.mark(x,10.2,z,0,2.928,pulse,1.21,.066,.198,.55);
        if(g.stage>0)this.mark(x,8,z+.81,1,6.65,1.24,1.15,.176,1.4,.57)
      }else if(o.k==='relay'){
        const live=g.stage===o.v&&g.leg===o.step,done=g.stage>o.v||g.stage===o.v&&g.leg>o.step;
        if(live&&!g.realistic||done)this.mark(x,o.h-.06,z,done?3:1,live?3.45:1.98,live?pulse+.25:.82,1.19,.123,.35,.5)
      }else if(o.k==='radio'){
        this.mark(x-.7,6.5,z,g.stage>1?3:0,2.93,pulse,1.14,.07,.21,.48);
        this.mark(x+.923,1.26,z+1.623,3,1.543,.59,1.24,.168,.191,.22)
      }else if(o.k==='cargo'&&o.id%2)this.mark(o.l-.157,o.h-.14,o.b+.087,o.id%3?2:1,1.74,.821,1.256,.089)
    }
    // Reuse the muzzle-flash pass. The spark positions are selected
    // inside the same clipped area as the visible fire, not across a wall.
    if(!end&&view.projectiles.root.visible){
      for(const patch of view.projectiles.patches){
        if(!patch.root.visible)continue;
        const data=patch.q,fade=clamp(data.life*1.7,0,1);
        for(let i=0;i<patch.sparks.length;i+=view.quality===0?8:4){
          const a=patch.sparks[i],x=data.x+a.x,z=data.z+a.z;
          const pulse=.5+.5*Math.cos(7.4*t+a.a);
          this.mark(x,.28,z,4,1.65+a.s,(.345+pulse*.249)*fade,1.18,.119,.39,.021);
          const f=(t*.93+a.t)%1;
          if(view.quality!==0){
            this.mark(x-f*.435,.315+1.59*f,z+.117*Math.sin(a.a+5.8*t),1,.136-.057*f,(1-f)*fade*1.42,.84,.392,.13,.012);
            if(i%8===0)this.mark(x-f*.431,.737+1.03*f,z,4,1.+1.37*f,.129*fade*(1-f),1.19,.008,.1,0)
          }
        }
      }
    }
    if(!g.realistic)for(const goal of GOALS)for(let j=0;j<8;j++){
      const a=j*PI/4,r=goal.r+.35;
      this.mark(goal.x+Math.cos(a)*r,.082,goal.z+Math.sin(a)*r,g.stage>GOALS.indexOf(goal)?3:goal.id==='H'?2:1,1.64,.808,1.36,.076,.122,.17)
    }
    if(g.flying){
      const q=view.map.craft.root.position;
      this.mark(q.x,q.y+.57,q.z+1.033,5,4.93,.934,1.17,.071,.873,.49)
    }
    // Ember pupils are projected from the exact head pose including the
    // atlas orientation and the tilt of each fighter. No through-wall pips.
    const right=V().setFromMatrixColumn(c.matrixWorld,0),up=V().setFromMatrixColumn(c.matrixWorld,1);
    for(const q of view.crowd.heads){
      if(q.e.hp<=0)continue;
      const f=q.e.a+view.yaw,dz=Math.sin(f),flip=Math.cos(f)<0?-1:1,k=q.e.k;
      if(dz<-.45)continue;
      const a=q.tilt*flip,cs=Math.cos(a),sn=Math.sin(a),size=q.scale;
      const put=(ox,oy)=>{
        const dx=(ox*flip*cs-oy*sn)*size,dy=(oy*cs+ox*flip*sn)*size;
        this.mark(q.loc.x+dx*right.x+dy*up.x,q.loc.y+dy*up.y,q.loc.z+dx*right.z+dy*up.z,4,.438*size,1.02,1.103,.142,.423*size,.104)
      };
      if(dz>.44){put(k===2?-.01:.036,-.048);put(k===2?.204:.269,-.036)}
      else put(k===2?.151:.263,-.046)
    }
    this.geo.instanceCount=this.n;
    for(const a of [this.loc,this.color,this.iris])a.needsUpdate=true;
  }
}

// Baked once with the road atlas. Tracks stop at a blocked shop entrance
// or a damaged vehicle. Loose paper and wet footprints break up long roads.
function desertedStreets(c){
  const rng=seeded(5093),rnd=()=>rng()-.5;
  const streaks=[[11.77,82.26,1.67,2.98],[18.66,88.15,3.51,4.56],[28.8,82.54,3.51,3],[41.4,68,1.73,4],
    [22.9,54.6,3.26,5.61],[38.92,42.92,1.71,4.82],[17.3,35.93,1.3,4],[27.57,21.6,.19,5],[52,28.2,.23,4.31],
    [70.83,19.53,.33,4.56],[97,27.4,2.7,4.2],[90.3,44.81,1.24,5],[85.1,59.3,1.48,4.6],
    [94.11,70.01,3.43,3.5],[110.68,76.92,2.914,3],[124,70.5,2.82,4.1],[174.3,73.7,3.36,5.34],[121,96,1.7,5],[143,90,1.6,3],[165,105,3.45,6],[210,94,.94,5],[239.5,61.6,1.3,5],[233,22.5,2.91,4],
    [180.25,54.46,1.7,4.84],[186,36.29,.35,3.847],[193.2,24.44,3.55,4],[212.9,32.2,-1.38,4.3]];
  for(const [x,z,a,n] of streaks){
    c.save();c.translate(x,z);c.rotate(a);
    const turn=rnd()*.91;
    // Dried maroon swipes with a boot trail heading away from them.
    for(let i=0;i<34;i++){
      const v=rnd()*.63,l=n*(.32+.66*rng());
      paintCurve(c,i%2?'#4e101a75':'#6415218c',.018+.047*rng(),[[rnd()*.67,v],[l*.64,v+turn,l,v+turn*1.33+rnd()*.16]])
    }
    for(let i=0;i<59;i++){
      ellipse(c,rnd()*1.66,rnd()*.936,.083+.167*rng(),.027+.103*rng(),i%3?'#46101b99':'#581417ad',rng()*PI)
    }
    for(let i=0;i<106;i++){
      const u=rng(),l=u*n;
      ellipse(c,l-.54,turn*u*1.36+rnd()*(1.51+u*.49),.022+rng()*.079,.027+rng()*.046,'#641226be',u)
    }
    for(let j=2;j<=10;j++){
      const side=j%2?1:-1;
      c.save();c.translate(j*.661+.52,rnd()*.14-side*.184+turn*j*.22);c.rotate(side*.216+turn*.12);
      c.globalAlpha=(11-j)/10;
      ellipse(c,0,0,.143,.094,'#42111bef');
      c.fillStyle='#40121cfa';c.fillRect(-.252,-.081,.107,.163);c.restore()
    }
    c.restore()
  }
  for(const [i,o] of MAP.entries()){
    if(o.k==='van'){
      c.save();c.translate(o.x,o.z);if(o.d>o.w)c.rotate(-PI/2);
      const steer=2.1*rnd();
      for(const sign of [-1,1]){
        for(let n=0;n<5;n++){
          const off=sign*1.025+(n-2)*.066,length=5+rng()*3;
          paintCurve(c,'#10151ecc',.056,[[1.715,off],[3.926,off,5.135,off+steer*.48,length,off+steer*1.62]])
        }
      }
      c.restore()
    }
    if(o.k==='shop'||o.k==='cargo'||o.k==='stop'||o.k==='van'){
      for(let j=0;j<8;j++){
        c.save();c.translate(o.x+rnd()*Math.min(6,o.w+2),o.b+.31+rng()*2.05);c.rotate(PI*rng());
        c.scale(.71+rng()*.565,.673+rng()*.49);
        c.fillStyle='#1d2536b9';c.fillRect(-.148,-.172,.29,.43);
        c.fillStyle=j%3?'#aab1ac':'#c2b1a2';c.fillRect(-.139,-.214,.282,.406);
        c.fillStyle=j%4?'#4b585d':'#89322f';c.fillRect(-.104,-.166,.215,.067);
        c.fillRect(-.104,-.059,.213,.018);c.fillRect(-.104,.012,.165,.041);c.restore()
      }
    }
  }
}

// Three depths of wind driven drizzle. Draw under the sight, HUD and rings.
function rainVeil(c,v,t){
  const w=v.width,h=v.height,u=v.unit,light=v.quality===0;
  const n=light?58:Math.min(216,Math.ceil(4.16*w/u));
  const mod=(a,b)=>a-b*Math.floor(a/b);
  c.save();
  const o=v.room;
  if(o){
    c.beginPath();c.rect(0,0,w,h);
    const pts=[[o.l,o.t,1.8],[o.r,o.t,1.8],[o.r,o.b,0],[o.l,o.b,0]];
    pts.forEach(([x,z,y],i)=>{const q=v.proj(x,z,y);i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y)});
    c.closePath();c.clip('evenodd')
  }
  const wind=.288+.063*Math.cos(.873*t);
  for(let k=0;k<(light?2:3);k++){
    const world=1+.132*k;
    const width=(w+102)/u,height=(h+87)/u;
    const ax=(v.cx*v.ca-v.cz*v.sa)*world,ay=(v.cz*v.ca+v.cx*v.sa)*world*v.sin;
    c.beginPath();
    for(let i=0;i<n;i++){
      const num=i+k*n;
      const f=t*(8.17+k*3.917+.37*(num%7));
      const x=mod(num*7.6343-ax-f*.294,width)*u-51,y=mod(num*num*1.39197-ay+f,height)*u-43;
      const l=u*(.09+(i%7)*.015+.093*k);
      c.moveTo(x,y);c.lineTo(x-l*wind,y+l)
    }
    c.strokeStyle=['#a4d7ef1f','#bcdeef24','#cde9ff2e'][k];
    c.lineWidth=Math.max(.537,Math.min(1.24,(.015+k*.003)*u));c.stroke();
  }
  c.restore()
}

;
// A small depth crop for each potentially hidden operator keeps the actual
// animated hair, clothing and gun silhouette. Never shrink a building or
// reveal a room as a side effect of keeping the squad legible in the street.
class SquadLocator{
  constructor(pass){
    const n=192;
    this.crop=new T.WebGLRenderTarget(n,n,{generateMipmaps:false,stencilBuffer:false});
    this.crop.depthTexture=new T.DepthTexture(n,n,T.UnsignedIntType);
    this.camera=new T.OrthographicCamera();
    const u=this.uniforms={
      body:{value:this.crop.depthTexture},street:pass.uniforms.dep,span:pass.uniforms.span,
      pixel:{value:1/n},rect:{value:new T.Vector4()},tint:{value:new T.Color()}
    };
    this.overlay=new T.Scene();
    const material=new T.ShaderMaterial({
      uniforms:u,depthTest:false,depthWrite:false,transparent:true,
      vertexShader:`
        varying vec2 st,screen;
        uniform vec4 rect;
        void main(){
          st=uv;
          screen=rect.xy+uv*rect.zw;
          gl_Position=vec4(screen*2.-1.,0.,1.);
        }`,
      fragmentShader:`
        uniform sampler2D body,street;
        uniform float span,pixel;
        uniform vec3 tint;
        varying vec2 st,screen;
        void main(){
          float d=texture2D(body,st).x;
          if(d>.99)discard;
          float gap=(d-texture2D(street,screen).x)*span;
          if(gap<.52)discard;
          vec2 x=vec2(pixel,0.),y=x.yx;
          float edge=max(max(texture2D(body,st+x).x,texture2D(body,st-x).x),
                         max(texture2D(body,st+y).x,texture2D(body,st-y).x));
          float rim=step(.99,edge);
          float scan=step(.65,fract((gl_FragCoord.y+.29*gl_FragCoord.x)*.19));
          gl_FragColor=vec4(tint*(.38+.18*scan+.46*rim),.74+.24*rim);
          #include <colorspace_fragment>
        }`
    });
    const quad=new T.Mesh(unitPlane,material);quad.frustumCulled=false;this.overlay.add(quad);
    this.center=V();
  }
  draw(v,g){
    const {camera:c,r}=v,cam=this.camera,u=this.uniforms;
    const auto=r.autoClear,update=r.shadowMap.autoUpdate;
    const {width:w,height:h}=r.domElement,unit=v.unit*w/v.width;
    const size=Math.ceil(unit*6.96);
    for(let id=0;id<3;id++){
      const pet=id===2;
      const p=pet?g.dog:g.squad[id]?.p;
      if(!p||(pet&&(!v.support.dog?.root.visible||!g.revealed(p))))continue;
      if(!v.near(p.x,p.z,2)||!v.covered(p,.08,pet?.64:.81))continue;
      const pt=this.center.set(p.x,0,p.z).project(c);
      const x=Math.round((pt.x*.5+.5)*w-size*.5);
      const y=Math.round((pt.y*.5+.5)*h-size*.5+unit*1.18);
      cam.copy(c,false);cam.setViewOffset(w,h,x,h-y-size,size,size);
      r.shadowMap.autoUpdate=false;
      r.setRenderTarget(this.crop);r.autoClear=true;
      r.render(pet?v.support.dog.rig:v.models[id].rig,cam);
      r.setRenderTarget(null);r.autoClear=false;
      u.rect.value.set(x/w,y/h,size/w,size/h);
      u.tint.value.setHex(pet?0xffc870:!onFoot(p)?0xff9266:id===g.lead?0x65ffe0:0x84cfff);
      r.render(this.overlay,cam);
      r.autoClear=auto;r.shadowMap.autoUpdate=update
    }
  }
}
class WorldView{
  constructor(canvas,realistic=false){
    this.r=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',alpha:false,stencil:false});
    this.r.setClearColor(0x061123);
    this.r.shadowMap.enabled=true;this.r.shadowMap.type=T.PCFSoftShadowMap;
    this.night=new IslandNight(realistic);this.pass=new InkPass(this.r,this.night);
    this.locator=this.pass.depthAware?new SquadLocator(this.pass):null;
    this.glows=this.pass.depthAware?new LampGlows(this.pass):null;
    this.scene=new T.Scene();this.sun=lights(this.scene,true);
    this.camera=new T.OrthographicCamera(-15,15,9,-9,.5,92);
    this.portraits=new PortraitRig(this.scene);this.models=[];this.pool=[];this.support=new FieldKit(this.scene);this.crowd=new HordeView(this.scene);
    this.projectiles=new ThrowScene(this.scene);
    this.map=makeIsland(this.scene,realistic);
    this.cx=START.x;this.cz=START.z;this.zoom=1;this.unit=48;
    this.kick=0;this.flash=0;this.burstLight=new T.PointLight(0xff913d,0,3.71,1.5);this.scene.add(this.burstLight);
    this.yaw=-.225;this.ca=Math.cos(this.yaw);this.sa=Math.sin(this.yaw);this.angle=.823;this.sin=Math.sin(this.angle);this.cos=Math.cos(this.angle);
    // Character view has a slightly shallower elevation than the ground camera.
    // An oblique basis around the feet keeps soles on the ground. Every joint,
    // head, muzzle and carried prop shares the exact same basis.
    const d=V(this.sa,0,this.ca),s=Math.sin(this.angle-.328)/this.sin-1,l=(this.cos-Math.cos(this.angle-.328))/this.sin;
    this.basis=new T.Matrix4().set(1+s*d.x*d.x,l*d.x,s*d.z*d.x,0,0,1,0,0,s*d.x*d.z,l*d.z,1+s*d.z*d.z,0,0,0,0,1);
    this.base=1;this.fps=.016;this.adapt=1;this.lastScale=0;
  }
  resize(w,h,dpr,quality){
    this.width=w;this.height=h;this.dpr=dpr;this.occluders=null;
    this.quality=quality;
    this.pass.quality(quality===0);
    const ratio=quality===2?1.44:quality===0?.61:1;
    this.base=Math.min(Math.max(1,dpr),Math.sqrt(1470000*ratio/(w*h)),quality===0?1.57:2);
    if(quality!==1)this.adapt=1;
    this.sun.castShadow=quality!==0;
    this.r.shadowMap.enabled=this.sun.castShadow;this.resolution();
  }
  resolution(){
    const q=Math.max(Math.min(this.base,1),this.base*this.adapt);
    this.r.setSize(Math.round(this.width*q),Math.round(this.height*q),false);
  }
  near(x,z,margin=0){
    const a=this.proj(x,z,.88);return Math.abs(a.x-this.width*.5)<=this.width*.5+margin*this.unit&&Math.abs(a.y-this.height*.5)<=this.height*.5+margin*this.unit
  }
  covered(point,y,margin=0){
    // Parallel camera rays towards the unscaled street. With a cutaway,
    // the active shop's high walls are no longer part of this test.
    for(const {o,prop} of this.map.objects){
      if(!prop.visible||o===this.room||(!margin&&o.k==='palm'))continue;
      const pad=margin*(o.k==='palm'?3.2:1);
      const h=o.h+prop.position.y+pad;
      if(h<=y)continue;
      const a=Math.max(0,(o.t-point.z-pad)/this.ca);
      const b=Math.min((h-y)*this.cos/this.sin,(o.b-point.z+pad)/this.ca);
      if(a>b)continue;
      const x0=point.x+a*this.sa,x1=point.x+b*this.sa;
      if(Math.min(x0,x1)<o.r+pad&&Math.max(x0,x1)>o.l-pad)return true
    }
    return false
  }
  caseVisible(item){
    const place=roomAt(item);
    return (!place||place===this.room)&&!this.covered(item,item.loose?.45:.62)
  }
  proj(x,z,y=0){
    return {x:this.width*.5+((x-this.cx)*this.ca-(z-this.cz)*this.sa)*this.unit,y:this.height*.5+(((z-this.cz)*this.ca+(x-this.cx)*this.sa)*this.sin-(y-.88)*this.cos)*this.unit}
  }
  mouseAngle(x,y,p){
    const c=this.proj(p.x,p.z,1.25);
    return Math.atan2((y-c.y)/this.sin,x-c.x)-this.yaw
  }
  // The follower has to see the same target as the player. Rectangles use
  // logical landscape pixels, after the portrait orientation transform.
  hudAreas(){
    if(typeof logicalRect!=='function'||$('arena').hidden)return [];
    return ['status','mission','rightbar','moves','aims','partner','ammo','pulse','melee','reload','search','throws','runningBuff','toast','onboard','supplyNote','radioLine'].map(id=>{
      const el=$(id);if(!el||el.hidden)return null;
      const {x,y,w,h}=logicalRect(el);
      return w&&h?{l:x,r:x+w,t:y,b:y+h}:null
    }).filter(Boolean)
  }
  visibleEnemy(e){
    const u=this.unit,pt=this.proj(e.x,e.z,1.12),x=pt.x,y=pt.y,r=u*(e.k===2?.72:.54);
    const top=y-(e.k===2?1.14:.91)*u,bottom=y+.82*u;
    if(x<r+4||x>this.width-r-4||top<4||bottom>this.height-4)return false;
    if(this.occluders?.some(o=>x+r*.44>o.l&&x-r*.44<o.r&&y+r*.61>o.t&&y-r<o.b))return false;
    return !this.covered(e,1.23,.18)
  }
  start(g){
    this.map.legend(g.realistic);this.night.legend(g.realistic);
    for(const m of this.models)m.root.visible=false;
    this.models=g.team.map(hero=>{
      const model=this.pool[hero]??=makeFighter(this.scene,hero);
      model.rig.matrixAutoUpdate=false;model.rig.matrix.copy(this.basis);
      model.root.visible=true;return model
    });
    this.occluders=null;
    g.support.lookAt=e=>this.visibleEnemy(e);g.support.forget();
    this.cx=g.p.x+1;this.cz=g.p.z;this.zoom=1;this.kick=0;this.flash=0;
    this.crowd.corpse=[];this.model=this.models[g.lead];
    for(const {o,prop} of this.map.objects){
      if(o.k==='gate')prop.position.y=g.stage>o.v?-2.6:0;
    }
  }
  event(ev,game){
    if(ev.type==='shot'&&!ev.pellet&&!ev.auto){
      this.kick=Math.max(this.kick,game.w.bolt?.185:game.w.pump?.142:game.w.i===1?.048:.074);
      this.flash=.073
    }
    if(ev.type==='down')this.crowd.corpse.push({t:0,e:ev.e});
    if(ev.type==='burst'&&game.revealed(ev)&&this.near(ev.x,ev.z,ev.r)){
      const strength=clamp(1-dist(game.p,ev)/17,0,1);
      this.kick=Math.max(this.kick,strength*(ev.k?.12:.39))
    }
    if(ev.type==='damage'&&!ev.auto)this.kick=.29;
    if(ev.type==='pound'||ev.type==='anchorDown')this.kick=Math.max(0,.362*(1-dist(ev,game.p)/14));
    if(ev.type==='block'||ev.type==='dash')this.kick=.116;
    if(ev.type==='switch')this.model=this.models[game.lead];
  }
  draw(g,dt,end=0,options={}){
    const {p,w}=g;
    // A long optic looks farther along the barrel by panning alone.
    // Keep pixels per metre constant across aiming, doorways and swaps.
    const gaze=g.aiming?Math.min((g.room?1.64:2.72)*w.look,options.close?3.25:5.1):.84;
    this.zoom=options.close?.728:1;
    const follow=1-Math.exp(-dt*7);
    this.unit=Math.min(this.height/(this.width/this.height>2?15.73:16),this.width/23.94)/this.zoom;
    const endRatio=clamp(end*.84,0,1);
    let px=p.x+Math.cos(p.a)*gaze,pz=p.z+Math.sin(p.a)*gaze*.88-.633;
    // Only pan for a nearby, visible officer. Leave space below the task
    // banner for his cap while retaining the operator and dodge lanes.
    const boss=g.boss;
    if(boss&&!g.room&&g.anchor.onStreet&&g.revealed(boss)){
      const span=this.height/this.unit,depth=(boss.z-pz)*this.ca+(boss.x-px)*this.sa;
      const top=depth*this.sin-2.84*this.cos;
      const offset=clamp((top+.298*span)/this.sin,-2.23,0)*(1-smooth(8.2,12.5,dist(boss,p)));
      px+=offset*this.sa;pz+=offset*this.ca
    }
    this.cx=lerp(this.cx,lerp(px,GOALS[2].x+1.8*endRatio,endRatio),follow);
    this.cz=lerp(this.cz,lerp(pz,GOALS[2].z-7,endRatio),follow);
    this.kick*=Math.exp(-dt*17);this.flash=Math.max(0,this.flash-dt);
    const j=options.shake===false?0:this.kick;
    const x=this.cx+j*Math.sin(g.time*231.8),z=this.cz+j*Math.cos(g.time*136.11);
    const c=this.camera,h=this.height*.5/this.unit,w2=this.width*.5/this.unit;
    Object.assign(c,{left:-w2,right:w2,top:h,bottom:-h});c.updateProjectionMatrix();
    c.position.set(x+44*this.cos*this.sa, .88+44*this.sin,z+44*this.cos*this.ca);c.lookAt(x,.88,z);
    const sx=Math.round(x*12)/12,sz=Math.round(z*12)/12;
    this.sun.target.position.set(sx,0,sz);this.sun.position.set(sx-13,21,sz-8);
    this.map.update(g,this,dt,end);
    this.crowd.update(g,this,dt);
    this.model=this.models[g.lead];
    for(const op of g.squad){
      const m=this.models[op.id];
      m.pose(op,g.time+end,false,true);
      m.root.scale.setScalar(1.142*m.stature);
      m.root.visible=true;m.shadow.visible=!end;
      if(end>0){
        const u=clamp((end-(op.id?.112:0))/.894,0,1),q=this.map.craft.root;
        const target=V(-.2,1.095,g.solo?0:op.id?.56:-.56).applyQuaternion(q.quaternion).add(q.position);
        m.root.position.set(lerp(op.p.x,target.x,u),Math.sin(PI*u)*.788+u*target.y,lerp(op.p.z,target.z,u));
        m.root.scale.setScalar((1.142-u*.624)*m.stature);
      }
    }
    const c0=g.cai;
    const showCai=c0&&this.near(c0.x,c0.z,2.75)&&g.revealed(c0)&&
      (c0.free||g.room?.facility==='precinct');
    if(showCai||end&&g.witness){
      const actor=this.photographer??=new PhotographerRig(this.scene);
      actor.rig.matrix.copy(this.basis);actor.root.visible=true;
      actor.pose(c0,g.time+end);actor.shadow.visible=!end;
      if(end){
        const u=clamp((end-.19)/.868,0,1),q=this.map.craft.root;
        const seat=V(.377,1.078,.126).applyQuaternion(q.quaternion).add(q.position);
        actor.root.position.set(lerp(c0.x,seat.x,u),Math.sin(PI*u)*.77+seat.y*u,lerp(c0.z,seat.z,u));
        actor.root.scale.setScalar(1.117-u*.666);actor.root.visible=u<.976
      }
    }else if(this.photographer)this.photographer.root.visible=false;
    this.support.draw(g,this,end);
    this.projectiles.show(g,this,end);
    this.burstLight.intensity=this.flash*54;
    if(this.flash)this.burstLight.position.copy(this.model.tip());
    this.portraits.update(this,g);
    this.night.update(this,g,end,options);this.glows?.set(this,g,end);
    this.pass.run(this.scene,c,options.quality===0?.52:.77);
    if(!end)this.locator?.draw(this,g);
    if(!end){
      if(!this.occluders||this.hudDirty){this.occluders=this.hudAreas();this.hudDirty=false}
      g.support.observe()
    }
  }
}

;
// Audio clips by Sound. These only set playback offsets, gain and playback rate.
// Timings reference the original reels after a stereo-to-mono transcode.
const samples={
  sob:[5,0,2.08,.69],shriek:[5,2.12,1.895,.35],blast:[5,4.22,1.79,.79],flame:[5,6.56,2.97,.73],
  bark:[4,.06,1.72,1.48],
  rifle:[0,0,.56,.76],light:[0,1.553,.313,1.05],clack:[0,3.088,.354,.56],
  hit:[0,5.376,.273,.64],pulse:[0,6.605,1.29,.86],pick:[0,8.665,.428,.69],
  zombie:[1,.196,.866,.26],brute:[1,2.154,1.254,.141],step:[1,4.37,.147,1.03],
  radio:[1,6.126,.718,.21],fly:[1,7.784,2.83,1.28],
  slide:[3,.228,.131,.59],body:[3,1.56,.366,.89],lid:[3,3.422,.62,1.38],
  rustle:[3,5.758,1.23,1.05],wrap:[3,6.382,.52,1.25],empty:[3,9.194,.45,.81]
};
class Sounds{
  constructor(){this.buffers=[];this.active=true;this.live=new Set();this.forage=new Set();this.lastHit=0;this.air=null}
  enable(){
    if(!this.active||!(window.AudioContext||window.webkitAudioContext))return;
    if(!this.a){
      const ctx=this.a=new (window.AudioContext||window.webkitAudioContext)();
      this.vol=ctx.createGain();this.vol.gain.value=.78;
      const comp=ctx.createDynamicsCompressor();comp.threshold.value=-10;comp.ratio.value=5;
      this.vol.connect(comp);comp.connect(ctx.destination);
    }
    if(this.a.state==='suspended')this.a.resume().catch(()=>{})
  }
  // All three cues share one compressed clip. Each has .15 s of rolled
  // audio at each edge so the decoder can interpolate safely at the seam.
  music(g){
    if(!this.active||!this.a||!prefs.score||document.hidden)return;
    if(this.mission!==g){this.mission=g;this.cues=[];this.alarmEnd=0;this.duckEnd=0}
    const ctx=this.a,now=ctx.currentTime;
    const part=g.boss&&g.anchor.onStreet?2:g.time<this.alarmEnd?1:0;
    const clip=this.buffers[6+part];if(!clip)return;
    const low=g.time<this.duckEnd?.24:g.room?.57:1;
    const level=[.684,.719,.81][part]*(prefs.score===1?.41:1)*low;
    const old=this.song;
    if(old&&old.part===part){
      if(old.level!==level){
        old.level=level;
        old.mix.gain.setTargetAtTime(level,now,.165)
      }
      return
    }
    if(old)this.fadeMusic(old,.74);
    const start=.15,mix=ctx.createGain(),src=ctx.createBufferSource();
    src.buffer=clip;src.loop=true;src.loopStart=start;src.loopEnd=start+32;
    src.connect(mix);mix.connect(this.vol);mix.gain.value=0;
    mix.gain.setTargetAtTime(level,now,old?.184:.313);
    this.song={part,mix,src,level};
    (this.songs??=new Set()).add(src);
    src.onended=()=>{this.songs.delete(src);src.disconnect();mix.disconnect()};
    src.start(now,start+(this.cues?.[part]??0)%32);
    this.song.began=now-(this.cues?.[part]??0)%32
  }
  fadeMusic(song,seconds){
    const now=this.a.currentTime,p=song.mix.gain;
    (this.cues??=[])[song.part]=(now-song.began)%32;
    p.cancelScheduledValues(now);
    p.setValueAtTime(p.value,now);p.linearRampToValueAtTime(0,now+seconds);
    song.src.stop(now+seconds);this.song=null
  }
  stopMusic(){
    if(this.song){
      (this.cues??=[])[this.song.part]=(this.a.currentTime-this.song.began)%32;
      this.song=null
    }
    if(this.songs)for(const s of this.songs){try{s.stop()}catch{}}
  }
  ambient(g){
    this.music(g);
    if(!this.active||!this.a||!this.buffers[2])return;
    const level=g.room?.116:.31;
    if(this.air){
      if(this.level!==level){
        const now=this.a.currentTime;
        this.rain.cancelScheduledValues(now);
        this.rain.setTargetAtTime(level,now,.145);this.level=level
      }
      return
    }
    const ctx=this.a,mix=ctx.createGain(),src=ctx.createBufferSource();
    src.buffer=this.buffers[2];src.loop=true;
    src.connect(mix);mix.connect(this.vol);
    mix.gain.setValueAtTime(0,ctx.currentTime);
    this.rain=mix.gain;this.level=level;
    mix.gain.linearRampToValueAtTime(level,ctx.currentTime+.85);
    src.onended=()=>{mix.disconnect();src.disconnect()};
    src.start(ctx.currentTime,g.time%src.buffer.duration);this.air=src
  }
  mute(m){this.active=!m;if(!m){this.enable();if(game)ldAudio(this)}if(this.vol)this.vol.gain.value=m?0:.78}
  quietBox(){for(const src of this.forage)src.stop();this.forage.clear()}
  stop(){this.stopMusic();this.cry=null;this.forage.clear();if(this.air){this.air.stop();this.air=null}for(const src of this.live){try{src.stop()}catch{}}this.live.clear()}
  play(id,rate=1,level=1,delay=0){
    const [set,offset,len,gain]=samples[id],ctx=this.a;
    if(!ctx||!this.active||!this.buffers[set]||this.live.size>37)return;
    const src=ctx.createBufferSource(),mix=ctx.createGain();
    src.buffer=this.buffers[set];src.playbackRate.value=rate;
    mix.gain.value=gain*level;src.connect(mix);mix.connect(this.vol);
    const now=ctx.currentTime+delay;
    mix.gain.setValueAtTime(gain*level,now+(len-.025)/rate);
    mix.gain.linearRampToValueAtTime(0,now+len/rate);
    this.live.add(src);src.onended=()=>{this.live.delete(src);this.forage.delete(src);mix.disconnect();src.disconnect()};
    if(id==='lid'||id==='rustle')this.forage.add(src);
    src.start(now,offset,len);return src
  }
  event(ev,g){
    if(!this.active)return;
    if(ev.auto&&!['shot','damage','swing'].includes(ev.type))return;
    if(ev.type==='end')this.stopMusic();
    if(ev.type==='wave'||ev.type==='alarm'&&ev.wave)this.alarmEnd=g.time+(ev.type==='wave'?17:11);
    if(ev.type==='sob'||ev.type==='wake')this.duckEnd=g.time+2.31;
    if(ev.type==='anchorDown')this.alarmEnd=0;
    const vary=.963+.075*Math.random();
    switch(ev.type){
      case 'shot':if(!ev.pellet){
        const k=ev.wid,rate=[1,1.39,.87,1.18,.648,.731,.909,.812,.843,.777][k]*vary;
        this.play('rifle',rate,ev.auto?.263:k===1?.49:k===6?.67:k===3?.555:k===9?.876:1);
        if(ev.auto)break;
        if(k===1||k===3)this.play('light',.92*vary,.98);
        if(k===3||k===9)this.play('slide',k===3?1.115:.87,.421,.064);
        if(k===9)this.play('body',.93,.75);
        if(k===5||k===4)this.play('pulse',1.62,.52,.021);
        if(k===2||k===8)this.play('clack',1.14,.45);
      }break;
      case 'hit':if(g.time-this.lastHit>.098||g.time<this.lastHit){this.play('hit',vary,ev.kill?.81:.46,.04);this.lastHit=g.time}break;
      case 'swing':this.play('clack',.892,.42);break;
      case 'sob':this.cry=this.play('sob',vary,ev.inside?.99:.57);break;
      case 'wake':if(this.cry){this.cry.stop();this.cry=null}this.play('shriek',vary);break;
      case 'down':if(ev.e.k===3&&this.cry){this.cry.stop();this.cry=null}break;
      case 'throw':this.play('clack',1.32,.75);break;
      case 'burst':this.play(ev.k===0?'blast':'flame',vary);break;
      case 'bark':this.play('bark',vary,.97);break;
      case 'dash':this.play('slide',.82,1);this.play('step',1.2,.7,.12);break;
      case 'shield':this.play('clack',.63,1);this.play('slide',.83,1,.102);break;
      case 'block':this.play('body',.764,.95);this.play('clack',.81,.57,.04);break;
      case 'spider':this.play('clack',1.33,.75);this.play('radio',1.49,.45,.113);break;
      case 'switch':this.play('pick',.83,.53);break;
      case 'swap':this.play('clack',1.39,.85);break;
      case 'reload':this.play('clack',.96,.73);break;
      case 'insert':this.play('clack',.764,1.12);break;
      case 'ready':this.play('clack',1.27,.92);break;
      case 'cycle':this.play('clack',.747,.91);this.play('clack',1.15,.71,.152);break;
      case 'dry':this.play('empty',1,1);break;
      case 'searching':this.play('lid',ev.kind===2?.884:1,.93,.026);this.play('rustle',ev.kind===1?1.29:ev.kind===2?.746:1,.864,.319);break;
      case 'unpackStop':this.quietBox();break;
      case 'wave':this.play('radio',.91,.78);this.play('brute',.958,1.58,.15);this.play('zombie',1.063,1.68,.47);break;
      case 'alarm':this.play('radio',.806,.56);this.play(ev.wave?'brute':'zombie',.93,ev.wave?2.8:1.43,.089);if(ev.wave)this.play('zombie',1.156,1.48,.69);break;
      case 'heal':this.play('wrap',.906,.962);this.play('pick',.91,.65,.37);break;
      case 'pick':case 'take':this.play('pick',1.12,.77);break;

      case 'step':this.play('step',vary,.57);break;
      case 'snarl':this.play(ev.kind===2?'brute':'zombie',vary);break;
      case 'record':this.play('rustle',1.34,.68);this.play('radio',1.16,.63,.46);break;
      case 'freed':this.play('clack',.646,1);this.play('slide',.68,.96,.071);break;
      case 'flash':this.play('clack',1.47,.93);this.play('pick',1.607,.76,.043);break;
      case 'witnessHit':this.play('hit',.73,1.19);break;
      case 'anchor':this.play('brute',.62,.96);this.play('clack',.56,.77,.314);break;
      case 'anchorDown':this.play('body',.63,1.15);this.play('radio',.944,.693,.537);break;
      case 'pound':this.play('blast',.743,.423);this.play('clack',.666,.647,.11);break;
      case 'roar':this.play('brute',.93,.86);break;
      case 'damage':this.play('hit',.63,1.92);break;
      case 'crash':this.play('pulse',1.27,.51);break;
      case 'defend':this.play('radio',1.08,.94);break;
      case 'opened':this.play('pick');break;
      case 'fly':this.play('fly',.885,1.58);break;
      case 'end':this.play(ev.won?'pick':'brute',ev.won?.85:.73);break;
    }
  }
}

;
const $=id=>document.getElementById(id),icons={"arrows-move":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M18 9l3 3l-3 3\" /> <path d=\"M15 12h6\" /> <path d=\"M6 9l-3 3l3 3\" /> <path d=\"M3 12h6\" /> <path d=\"M9 18l3 3l3 -3\" /> <path d=\"M12 15v6\" /> <path d=\"M15 6l-3 -3l-3 3\" /> <path d=\"M12 3v6\" /> </svg>","focus-2":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <circle cx=\"12\" cy=\"12\" r=\".5\" fill=\"currentColor\" /> <path d=\"M12 12m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0\" /> <path d=\"M12 3l0 2\" /> <path d=\"M3 12l2 0\" /> <path d=\"M12 19l0 2\" /> <path d=\"M19 12l2 0\" /> </svg>","arrows-exchange":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M7 10h14l-4 -4\" /> <path d=\"M17 14h-14l4 4\" /> </svg>","box":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M12 3l8 4.5l0 9l-8 4.5l-8 -4.5l0 -9l8 -4.5\" /> <path d=\"M12 12l8 -4.5\" /> <path d=\"M12 12l0 9\" /> <path d=\"M12 12l-8 -4.5\" /> </svg>","axe":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M13 9l7.383 7.418c.823 .82 .823 2.148 0 2.967a2.11 2.11 0 0 1 -2.976 0l-7.407 -7.385\" /> <path d=\"M6.66 15.66l-3.32 -3.32a1.25 1.25 0 0 1 .42 -2.044l3.24 -1.296l6 -6l3 3l-6 6l-1.296 3.24a1.25 1.25 0 0 1 -2.044 .42z\" /> </svg>","reload":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M19.933 13.041a8 8 0 1 1 -9.925 -8.788c3.899 -1 7.935 1.007 9.425 4.747\" /> <path d=\"M20 4v5h-5\" /> </svg>","bolt":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11\" /> </svg>","bomb":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M15.349 5.349l3.301 3.301a1.2 1.2 0 0 1 0 1.698l-.972 .972a7.5 7.5 0 1 1 -5 -5l.972 -.972a1.2 1.2 0 0 1 1.698 0z\" /> <path d=\"M17 7l1.293 -1.293a2.414 2.414 0 0 0 .707 -1.707a1 1 0 0 1 1 -1h1\" /> <path d=\"M7 13a3 3 0 0 1 3 -3\" /> </svg>","flame":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.621 -2.333 5.588c0 3.704 3.134 6.706 7 6.706s7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235\" /> </svg>","skull":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M12 4c4.418 0 8 3.358 8 7.5c0 1.901 -.755 3.637 -2 4.96l0 2.54a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1v-2.54c-1.245 -1.322 -2 -3.058 -2 -4.96c0 -4.142 3.582 -7.5 8 -7.5z\" /> <path d=\"M10 17v3\" /> <path d=\"M14 17v3\" /> <path d=\"M9 11m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /> <path d=\"M15 11m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /> </svg>","clock":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0\" /> <path d=\"M12 7v5l3 3\" /> </svg>","first-aid-kit":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M8 8v-2a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v2\" /> <path d=\"M4 8m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z\" /> <path d=\"M10 14h4\" /> <path d=\"M12 12v4\" /> </svg>","arrows-maximize":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M16 4l4 0l0 4\" /> <path d=\"M14 10l6 -6\" /> <path d=\"M8 20l-4 0l0 -4\" /> <path d=\"M4 20l6 -6\" /> <path d=\"M16 20l4 0l0 -4\" /> <path d=\"M14 14l6 6\" /> <path d=\"M8 4l-4 0l0 4\" /> <path d=\"M4 4l6 6\" /> </svg>","player-pause":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M6 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z\" /> <path d=\"M14 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z\" /> </svg>","chevrons-right":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M7 7l5 5l-5 5\" /> <path d=\"M13 7l5 5l-5 5\" /> </svg>","adjustments-horizontal":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M14 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M4 6l8 0\" /> <path d=\"M16 6l4 0\" /> <path d=\"M8 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M4 12l2 0\" /> <path d=\"M10 12l10 0\" /> <path d=\"M17 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M4 18l11 0\" /> <path d=\"M19 18l1 0\" /> </svg>","device-gamepad-2":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M12 5h3.5a5 5 0 0 1 0 10h-5.5l-4.015 4.227a2.3 2.3 0 0 1 -3.923 -2.035l1.634 -8.173a5 5 0 0 1 4.904 -4.019h3.4z\" /> <path d=\"M14 15l4.07 4.284a2.3 2.3 0 0 0 3.925 -2.023l-1.6 -8.232\" /> <path d=\"M8 9v2\" /> <path d=\"M7 10h2\" /> <path d=\"M14 10h2\" /> </svg>","arrow-left":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M5 12l14 0\" /> <path d=\"M5 12l6 6\" /> <path d=\"M5 12l6 -6\" /> </svg>","user":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0\" /> <path d=\"M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2\" /> </svg>","users":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0\" /> <path d=\"M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2\" /> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\" /> <path d=\"M21 21v-2a4 4 0 0 0 -3 -3.85\" /> </svg>","compass":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M8 16l2 -6l6 -2l-2 6l-6 2\" /> <path d=\"M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\" /> <path d=\"M12 3l0 2\" /> <path d=\"M12 19l0 2\" /> <path d=\"M3 12l2 0\" /> <path d=\"M19 12l2 0\" /> </svg>","route":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0\" /> <path d=\"M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4z\" /> <path d=\"M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5\" /> </svg>","rotate-3d":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M12 3a7 7 0 0 1 7 7v4l-3 -3\" /> <path d=\"M22 11l-3 3\" /> <path d=\"M8 15.5l-5 -3l5 -3l5 3v5.5l-5 3z\" /> <path d=\"M3 12.5v5.5l5 3\" /> <path d=\"M8 15.545l5 -3.03\" /> </svg>","zoom-in":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0\" /> <path d=\"M7 10l6 0\" /> <path d=\"M10 7l0 6\" /> <path d=\"M21 21l-6 -6\" /> </svg>","run":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M13 4m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /> <path d=\"M4 17l5 1l.75 -1.5\" /> <path d=\"M15 21l0 -4l-4 -3l1 -6\" /> <path d=\"M7 12l0 -3l5 -1l3 3l3 1\" /> </svg>","chevron-right":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M9 6l6 6l-6 6\" /> </svg>","check":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M5 12l5 5l10 -10\" /> </svg>","restore":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M3.06 13a9 9 0 1 0 .49 -4.087\" /> <path d=\"M3 4.001v5h5\" /> <path d=\"M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /> </svg>","x":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M18 6l-12 12\" /> <path d=\"M6 6l12 12\" /> </svg>","player-play":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M7 4v16l13 -8z\" /> </svg>","map":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M3 7l6 -3l6 3l6 -3v13l-6 3l-6 -3l-6 3v-13\" /> <path d=\"M9 4v13\" /> <path d=\"M15 7v13\" /> </svg>","home":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M5 12l-2 0l9 -9l9 9l-2 0\" /> <path d=\"M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7\" /> <path d=\"M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6\" /> </svg>","activity-heartbeat":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M3 12h4.5l1.5 -6l4 12l2 -9l1.5 3h4.5\" /> </svg>","refresh":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4\" /> <path d=\"M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4\" /> </svg>","hand-click":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M8 13v-8.5a1.5 1.5 0 0 1 3 0v7.5\" /> <path d=\"M11 11.5v-2a1.5 1.5 0 0 1 3 0v2.5\" /> <path d=\"M14 10.5a1.5 1.5 0 0 1 3 0v1.5\" /> <path d=\"M17 11.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7l-.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47\" /> <path d=\"M5 3l-1 -1\" /> <path d=\"M4 7h-1\" /> <path d=\"M14 3l1 -1\" /> <path d=\"M15 6h1\" /> </svg>","volume":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M15 8a5 5 0 0 1 0 8\" /> <path d=\"M17.7 5a9 9 0 0 1 0 14\" /> <path d=\"M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5\" /> </svg>","volume-off":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M15 8a5 5 0 0 1 1.912 4.934m-1.377 2.602a5 5 0 0 1 -.535 .464\" /> <path d=\"M17.7 5a9 9 0 0 1 2.362 11.086m-1.676 2.299a9 9 0 0 1 -.686 .615\" /> <path d=\"M9.069 5.054l.431 -.554a.8 .8 0 0 1 1.5 .5v2m0 4v8a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l1.294 -1.664\" /> <path d=\"M3 3l18 18\" /> </svg>","maximize":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M4 8v-2a2 2 0 0 1 2 -2h2\" /> <path d=\"M4 16v2a2 2 0 0 0 2 2h2\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v2\" /> <path d=\"M16 20h2a2 2 0 0 0 2 -2v-2\" /> </svg>","minimize":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M15 19v-2a2 2 0 0 1 2 -2h2\" /> <path d=\"M15 5v2a2 2 0 0 0 2 2h2\" /> <path d=\"M5 15h2a2 2 0 0 1 2 2v2\" /> <path d=\"M5 9h2a2 2 0 0 0 2 -2v-2\" /> </svg>","target-arrow":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /> <path d=\"M12 7a5 5 0 1 0 5 5\" /> <path d=\"M13 3.055a9 9 0 1 0 7.941 7.945\" /> <path d=\"M15 6v3h3l3 -3h-3v-3z\" /> <path d=\"M15 9l-3 3\" /> </svg>","crosshair":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M4 8v-2a2 2 0 0 1 2 -2h2\" /> <path d=\"M4 16v2a2 2 0 0 0 2 2h2\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v2\" /> <path d=\"M16 20h2a2 2 0 0 0 2 -2v-2\" /> <path d=\"M9 12l6 0\" /> <path d=\"M12 9l0 6\" /> </svg>","flag":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9z\" /> <path d=\"M5 21v-7\" /> </svg>","helicopter":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M3 10l1 2h6\" /> <path d=\"M12 9a2 2 0 0 0 -2 2v3c0 1.1 .9 2 2 2h7a2 2 0 0 0 2 -2c0 -3.31 -3.13 -5 -7 -5h-2z\" /> <path d=\"M13 9l0 -3\" /> <path d=\"M5 6l15 0\" /> <path d=\"M15 9.1v3.9h5.5\" /> <path d=\"M15 19l0 -3\" /> <path d=\"M19 19l-8 0\" /> </svg>","hand-move":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M8 13v-8.5a1.5 1.5 0 0 1 3 0v7.5\" /> <path d=\"M11 11.5v-2a1.5 1.5 0 0 1 3 0v2.5\" /> <path d=\"M14 10.5a1.5 1.5 0 0 1 3 0v1.5\" /> <path d=\"M17 11.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7l-.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47\" /> <path d=\"M2.541 5.594a13.487 13.487 0 0 1 2.46 -1.427\" /> <path d=\"M14 3.458c1.32 .354 2.558 .902 3.685 1.612\" /> </svg>","keyboard":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M2 6m0 2a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2z\" /> <path d=\"M6 10l0 .01\" /> <path d=\"M10 10l0 .01\" /> <path d=\"M14 10l0 .01\" /> <path d=\"M18 10l0 .01\" /> <path d=\"M6 14l0 .01\" /> <path d=\"M18 14l0 .01\" /> <path d=\"M10 14l4 .01\" /> </svg>","mouse":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M6 3m0 4a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-4a4 4 0 0 1 -4 -4z\" /> <path d=\"M12 7l0 4\" /> </svg>","map-pin":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0\" /> <path d=\"M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z\" /> </svg>","shield-bolt":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M13.342 20.566c-.436 .17 -.884 .315 -1.342 .434a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 .117 6.34\" /> <path d=\"M19 16l-2 3h4l-2 3\" /> </svg>","walk":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M13 4m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /> <path d=\"M7 21l3 -4\" /> <path d=\"M16 21l-2 -4l-3 -3l1 -6\" /> <path d=\"M6 12l2 -3l4 -1l3 3l3 1\" /> </svg>","sword":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M20 4v5l-9 7l-4 4l-3 -3l4 -4l7 -9z\" /> <path d=\"M6.5 11.5l6 6\" /> </svg>","arrows-minimize":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M5 9l4 0l0 -4\" /> <path d=\"M3 3l6 6\" /> <path d=\"M5 15l4 0l0 4\" /> <path d=\"M3 21l6 -6\" /> <path d=\"M19 9l-4 0l0 -4\" /> <path d=\"M15 9l6 -6\" /> <path d=\"M19 15l-4 0l0 4\" /> <path d=\"M15 15l6 6\" /> </svg>","shield":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3\" /> </svg>","shield-check":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06\" /> <path d=\"M15 19l2 2l4 -4\" /> </svg>","swords":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M21 3v5l-11 9l-4 4l-3 -3l4 -4l9 -11z\" /> <path d=\"M5 13l6 6\" /> <path d=\"M14.32 17.32l3.68 3.68l3 -3l-3.365 -3.365\" /> <path d=\"M10 5.5l-2 -2.5h-5v5l3 2.5\" /> </svg>","drone":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M10 10h4v4h-4z\" /> <path d=\"M10 10l-3.5 -3.5\" /> <path d=\"M9.96 6a3.5 3.5 0 1 0 -3.96 3.96\" /> <path d=\"M14 10l3.5 -3.5\" /> <path d=\"M18 9.96a3.5 3.5 0 1 0 -3.96 -3.96\" /> <path d=\"M14 14l3.5 3.5\" /> <path d=\"M14.04 18a3.5 3.5 0 1 0 3.96 -3.96\" /> <path d=\"M10 14l-3.5 3.5\" /> <path d=\"M6 14.04a3.5 3.5 0 1 0 3.96 3.96\" /> </svg>","radar":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M21 12h-8a1 1 0 1 0 -1 1v8a9 9 0 0 0 9 -9\" /> <path d=\"M16 9a5 5 0 1 0 -7 7\" /> <path d=\"M20.486 9a9 9 0 1 0 -11.482 11.495\" /> </svg>","heart":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572\" /> </svg>","paw":"<svg class=\"ico\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"currentColor\" stroke=\"none\"><ellipse transform=\"rotate(-26 4 10)\" cx=\"4\" cy=\"10\" rx=\"2.15\" ry=\"3.2\"/><ellipse transform=\"rotate(-10 9 5)\" cx=\"9\" cy=\"5.3\" rx=\"2.17\" ry=\"3.23\"/><ellipse transform=\"rotate(10 15 5)\" cx=\"15\" cy=\"5.3\" rx=\"2.17\" ry=\"3.23\"/><ellipse transform=\"rotate(26 20 10)\" cx=\"20\" cy=\"10\" rx=\"2.15\" ry=\"3.2\"/><path d=\"M12 10c1.8 0 2.4.7 3.65 2.24l2.42 3.22c2.45 3.1 1.27 6.18-2.06 6.18-1.41 0-2.68-.95-4.01-.95s-2.6.95-4.01.95c-3.33 0-4.51-3.08-2.06-6.18l2.42-3.22C9.6 10.7 10.2 10 12 10Z\"/></svg> ","tool":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M7 10h3v-3l-3.5 -3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1 -3 3l-6 -6a6 6 0 0 1 -8 -8l3.5 3.5\" /> </svg>"},ic=n=>icons[n]||'';
const show=(id,v=true)=>{$(id).hidden=!v},write=(id,v)=>{const n=$(id);if(n.textContent!==String(v))n.textContent=v};
const format=t=>[Math.floor(t/60),Math.floor(t%60)].map(n=>String(n).padStart(2,'0')).join(':');
const label=i=>i===2?'HK437':i===6?'M249':ARMS[i].name;
const crewKey=['pair','liu','jiu','yun'],buildKey=['builds','liuBuilds','jiuBuilds','yunBuilds'];
function defPrefs(){
  const p={lead:0,team:[0,1],solo:false,mode:RECOMMENDED_MODE,bestSolo:null,bestSoloReal:null,bestReal:null,sound:true,score:2,assist:true,shake:true,close:false,light:1,quality:1,best:null};
  CREW.forEach((u,id)=>{p[crewKey[id]]=u.default.slice();p[buildKey[id]]=ARMS.map(()=>[0,0,0])});
  return p
}
const STORE='lidao.beta.squad.02';
function loadPrefs(){
  const a=defPrefs();
  try{
    const b=JSON.parse(localStorage.getItem(STORE));if(!b)return a;
    if(b.lead===1)a.lead=1;
    if(b.mode==='easy'||b.mode==='realistic')a.mode=b.mode;
    for(const key of ['bestSolo','bestSoloReal','bestReal'])if(b[key]>0&&Number.isFinite(b[key]))a[key]=b[key];
    a.team=teamOf(b.team);
    CREW.forEach((u,id)=>{
      const pair=b[crewKey[id]],builds=b[buildKey[id]];
      if(Array.isArray(pair)&&pair.length===2&&pair[0]!==pair[1]&&pair.every(n=>Number.isInteger(n)&&ARMS[n]))a[crewKey[id]]=fieldPair(pair,id);
      if(Array.isArray(builds)&&builds.length===ARMS.length&&builds.every(m=>Array.isArray(m)&&m.length===3&&m.every(n=>[0,1,2].includes(n))))a[buildKey[id]]=builds
    });
    for(const k of ['sound','assist','shake','close','solo'])if(typeof b[k]==='boolean')a[k]=b[k];
    if([0,1,2].includes(b.score))a.score=b.score;
    if([0,1,2].includes(b.light))a.light=b.light;
    if([0,1,2].includes(b.quality))a.quality=b.quality;
    if(b.best>0&&Number.isFinite(b.best))a.best=b.best
  }catch{}
  return a
}
const prefs=loadPrefs();
function persist(){try{localStorage.setItem(STORE,JSON.stringify(prefs))}catch{}}
function workshopFinish(mat){
  mat.roughness=.43;mat.metalness=.24;
  mat.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 localP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalP=position;');
    s.fragmentShader='varying vec3 localP;\n'+s.fragmentShader.replace('#include <opaque_fragment>',[
     'vec3 v=normalize(vViewPosition);',
     'float brush=fract(sin(dot(floor(localP*vec3(572.0,1440.0,1080.0)),vec3(17.971,11.893,8.278)))*43758.26);',
     'float edge=pow(1.-max(0.,dot(normal,v)),2.7);',
     'outgoingLight*=.891+brush*.208;',
     'outgoingLight+=vec3(.15,.17,.185)*edge*(.24+max(normal.y,0.));',
     'outgoingLight+=vec3(.018,.024,.032)*(.36+.51*normal.y)*brush;',
     '#include <opaque_fragment>'
    ].join('\n'))
  };
  mat.needsUpdate=true
}
const gunThumbs=new Map();
class Bench{
  constructor(){
    this.canvas=$('inspect');
    this.r=new T.WebGLRenderer({canvas:this.canvas,alpha:true,antialias:true,preserveDrawingBuffer:true});
    this.scene=new T.Scene();this.cam=new T.OrthographicCamera(-1,1,1,-1,.1,22);
    this.cam.position.z=6;this.pivot=group(this.scene);
    this.mat=STEEL.clone();workshopFinish(this.mat);
    this.scene.add(new T.HemisphereLight(0xf6fcff,0x767a82,1.89));
    for(const [color,k,x,y,z] of [[0xffdbaa,2.77,-5,4,3],[0x98cdff,2.59,5,3,2],[0xb9e3ff,4.38,1,5,-5],[0xffb978,1.96,-4,-1,-4]]){
      const lamp=new T.DirectionalLight(color,k);lamp.position.set(x,y,z);this.scene.add(lamp)
    }
    this.dx=0;this.dy=0;
    this.canvas.onpointerdown=e=>{
      const a=xy(e);this.drag={...a,id:e.pointerId};this.canvas.setPointerCapture(e.pointerId)
    };
    this.canvas.onpointermove=e=>{
      if(this.drag?.id!==e.pointerId)return;
      const a=xy(e);this.dx+=(a.x-this.drag.x)*6/this.canvas.clientWidth;this.dy=clamp(this.dy+(a.y-this.drag.y)*3/this.canvas.clientHeight,-1.25,1.25);
      this.drag={...a,id:e.pointerId};this.draw()
    };
    this.canvas.onlostpointercapture=this.canvas.onpointercancel=this.canvas.onpointerup=()=>this.drag=null;
    this.canvas.ondblclick=()=>{this.dx=this.dy=0;this.draw()}
  }
  use(i,mods){
    this.pivot.clear();
    const target=gunObject(i,mods,this.pivot);
    for(const part of target.g.children)if(part.isMesh)part.material=this.mat;
    this.pivot.rotation.set(0,0,0);
    const box=new T.Box3().setFromObject(target.g);
    target.g.position.sub(box.getCenter(V()));
    this.size=box.getSize(V());
    this.kind=i
  }
  thumb(i,m){
    const key=[i,...m].join('/');
    if(!gunThumbs.has(key)){
      this.use(i,m);this.draw(true);
      gunThumbs.set(key,this.canvas.toDataURL('image/png'))
    }
    return gunThumbs.get(key)
  }
  draw(small=false){
    const w=small?348:this.canvas.clientWidth,h=small?121:this.canvas.clientHeight;
    if(!w||!h||!this.size)return;
    const dpr=small?1:Math.max(1.25,Math.min(2,devicePixelRatio));
    if(this.canvas.width!==Math.round(w*dpr)||this.canvas.height!==Math.round(h*dpr))this.r.setSize(Math.round(w*dpr),Math.round(h*dpr),false);
    const k=w/h;
    const size=this.size;
    const hh=Math.max(size.y*(small?1.075:1.42),size.x/k*(small?1.05:1.179))*.5;
    const c=this.cam;Object.assign(c,{left:-hh*k,right:hh*k,top:hh,bottom:-hh});
    c.updateProjectionMatrix();
    this.pivot.rotation.order='YXZ';this.pivot.rotation.set(small?.073:.23+this.dy,small?-.065:-.218+this.dx,small?.01:.044);
    this.pivot.position.y=small?0:-hh*.06;
    this.r.render(this.scene,c)
  }
}
let bench,chosen=0;
function gunKey(w){return [w.i,...w.mods].join('/')}
function ensureBench(){
  if(!bench)bench=new Bench();
  return bench
}
function inventory(redraw=true){
  const inRun=flow.back==='pause',options=inRun?[...pairOf(owner)]:[0,2,8,1,4,7,5,6,3,9];
  const w=spec(chosen,buildsOf(owner)[chosen]),slot=pairOf(owner).indexOf(chosen),meta=GUNMETA[chosen];
  ensureBench();
  show('kitOwner',!inRun);
  for(const b of $('kitOwner').children)b.classList.toggle('active',Number(b.dataset.owner)===owner);
  const pistolHint=chosen===3?'普通丧尸需 3 发':'普通丧尸近 2 发，远 3 发';
  write('pairHint',w.pistol?'必备手枪 · '+pistolHint:inRun?CREW[owner].name+' · 局内改装':'主武器 + 必备手枪');
  $('inventory').classList.toggle('field',inRun);
  $('inventory').innerHTML=options.map(i=>{
    const pair=pairOf(owner).indexOf(i);
    return '<button class="pick '+(i===chosen?'selected':'')+'" data-pick="'+i+'" aria-label="'+label(i)+'"><img alt="" src="'+bench.thumb(i,buildsOf(owner)[i])+'"><span>'+label(i)+'</span>'+(pair<0?'':'<strong>'+(pair+1)+'</strong>')+'</button>'
  }).join('')+(inRun?'<div class="noteField"><b>野外整备</b><p>暂停期间可以调整配件。更换弹匣会中断装填，原有弹药保留。主武器靠搜寻补充，手枪备弹无限。</p></div>':'');
  $('weaponTitle').innerHTML='<strong>'+meta[1]+'</strong><small>'+w.type+'</small>';
  write('caliber',meta[2]);
  write('type',w.mode+'  ·  '+(w.pistol?'无限备弹':'备弹 '+(inRun?game.weapons[slot].reserve:w.spare)+' 发'));
  const one=n=>String(+n.toFixed(2));
  const labels=[
    ['伤害',w.damage+(w.pellets>1?' × '+w.pellets:''),false],
    ['射程',one(w.reach)+' m',w.mods[0]===2],
    ['射速',one(1/w.period)+'/s',false],
    [w.pump?'弹管容量':'弹容量',w.capacity+' 发',w.mods[2]===2],
    [w.pump?'单发装填':'换弹',one(w.reload)+' s',w.mods[2]!==0]
  ];
  $('specs').innerHTML=labels.map(([title,v,on])=>'<div><span>'+title+'</span><b class="'+(on?'changed':'')+'">'+v+'</b></div>').join('');
  $('attachments').innerHTML=PARTS.map((part,j)=>{
    const rows=partLabels(w,j);
    return '<div class="partRow"><b>'+ic(part.icon)+(j===2&&w.pump?'弹管':j===2&&w.i===6?'弹箱':part.title)+'</b>'+rows.map((opt,k)=>'<button data-part="'+j+'" data-mod="'+k+'" class="'+(w.mods[j]===k?'selected':'')+'">'+opt[0]+'<small>'+opt[1]+'</small></button>').join('')+'</div>'
  }).join('');
  $('loadout').innerHTML=pairOf(owner).map((i,j)=>{
    const equipped=slot===j,eligible=Number(!!w.pistol)===j,assign=!inRun&&eligible&&!equipped;
    const tip=assign?'装备 '+label(chosen):j?'手枪 · 无限备弹':'主武器 · 有限备弹';
    return '<button data-slot="'+j+'" class="'+(equipped?'active':assign?'ready':'')+'"><b>'+(j+1)+'</b><span>'+label(i)+'<small>'+tip+'</small></span>'+ic(equipped?'check':assign?'arrows-exchange':'chevron-right')+'</button>'
  }).join('');
  if(redraw)bench.dx=bench.dy=0;
  bench.use(chosen,w.mods);bench.draw()
}
function saveParts(arr){
  buildsOf(owner)[chosen]=arr;
  if(flow.back==='pause')game.remod(pairOf(owner).indexOf(chosen),arr);
  persist();inventory(false)
}
function chooseSlot(j){
  if(flow.back==='pause'||Number(!!ARMS[chosen].pistol)!==j){
    chosen=pairOf(owner)[j];inventory();return
  }
  if(pairOf(owner)[j]===chosen)return;
  pairOf(owner)[j]=chosen;
  persist();inventory(false)
}
function equipHUD(){
  ensureBench();
  const h=game.actor.meta,m=game.mate?.meta;
  show('partner',!game.solo);show('mateLegend',!game.solo);
  write('heroName',h.name);if(m)write('mateName',m.name);frame.dataset.lead=game.lead;frame.dataset.hero=game.actor.hero;
  portrait($('profile').querySelector('.avatar'),game.actor.hero);
  if(m)portrait($('partner').querySelector('.avatar'),game.mate.hero);
  $('profile').setAttribute('aria-label','切换镜头距离');$('profile').title='切换镜头距离 · C';
  if(m)$('partner').setAttribute('aria-label','切换至 '+m.name);
  $('pulse').querySelector('i').innerHTML=ic(h.icon);
  $('pulse').querySelector('span').textContent=h.skill;
  $('pulse').setAttribute('aria-label',h.skill);
  $('melee').querySelector('i').innerHTML=ic(game.actor.hero?'sword':'axe');
  $('melee').setAttribute('aria-label','近战 · '+h.melee);
  for(const [i,w] of game.weapons.entries()){
    const el=$(i?'secondary':'primary');
    el.innerHTML='<b>'+label(w.i)+'</b><kbd>'+(i+1)+'</kbd><img alt="" src="'+bench.thumb(w.i,w.mods)+'"><strong><em></em><small></small></strong><i></i>';
    el.setAttribute('aria-label','切换至 '+label(w.i))
  }
}
// Credit each operator for the amount that actually fit, even if input
// switches to the other teammate immediately after a case opens.
function supplyHUD({ammo,packs,extra},time){
  const parts=[];
  for(const [i,gain] of ammo.entries())if(gain){
    const prefix=parts.length?'':ic('box')+'备弹 ';
    parts.push('<span>'+prefix+game.squad[i].meta.name+' <b>+'+gain+'</b></span>')
  }
  if(packs)parts.push('<span>'+ic('first-aid-kit')+'血包 <b>+'+packs+'</b></span>');
  if(extra>=0){const m=THROWABLES[extra];parts.push('<span>'+ic(m.icon)+m.name+' <b>+1</b></span>')}
  if(!parts.length)return;
  $('supplyNote').innerHTML=parts.join('');
  flow.foundUntil=time+2.08;
  show('supplyNote',true)
}
function statsHUD(g){
  const p=g.p;
  const enc=g.encounters;
  for(const [k,btn] of Array.from($('throws').children).entries()){
    const count=enc.pouch[k];
    if(btn.dataset.count!==String(count)){
      view.hudDirty=true;btn.dataset.count=count;btn.hidden=!count;
      btn.querySelector('b').textContent=count;
      btn.setAttribute('aria-label',THROWABLES[k].name+'，剩余 '+count+' 枚。拖动瞄准，松开投掷')
    }
  }
  show('throws',!!(enc.pouch[0]+enc.pouch[1]));
  $('throws').classList.toggle('cool',enc.cool>0||!!g.actor.guard);
  write('meds',g.meds);
  $('aids').classList.toggle('full',g.meds>0);
  const box=g.nearestCase(),looking=g.search;
  if($('search').hidden===!!box)view.hudDirty=true;
  show('search',!!box);
  if(box){
    const el=$('search'),full=!g.canTake(box);
    const txt=looking?'取消':full?'已满':['搜弹药','搜血包','搜物资'][box.kind];
    const k=looking?'cancel':String(box.kind)+txt;
    if(el.dataset.state!==k){
      el.dataset.state=k;el.dataset.kind=box.kind;
      el.querySelector('i').innerHTML=ic(looking?'x':box.kind===1?'first-aid-kit':'box');
      el.querySelector('span').textContent=txt;
      el.setAttribute('aria-label',looking?'取消搜寻':'搜寻'+BOX_LABELS[box.kind]);
    }
    el.classList.toggle('searching',!!looking);
    el.style.setProperty('--done',looking?(100*looking.time/looking.duration)+'%':'0%')
  }
  write('health',p.hp);$('hp').style.width=p.hp+'%';$('hp').style.background=p.hp<=32?'#ff6947':'#55e7aa';
  $('health').classList.toggle('critical',p.hp<=32);
  write('kills',g.stats.kills);write('clock',format(g.elapsed));
  const guard=g.support.jiu?.guard,dog=g.dog,web=g.web;
  const buffs=[];
  if(guard)buffs.push('重盾 '+guard.armor+'/'+SHIELD.armor+' · '+guard.time.toFixed(1)+'s');
  if(dog?.mode==='bark')buffs.push('吠叫诱敌 '+dog.bark.toFixed(1)+'s');
  else if(dog?.mode==='run')buffs.push('肉小圆出动');
  if(web&&web.age>=web.flight)buffs.push('蛛网 '+web.time.toFixed(1)+'s');
  const liu=g.support.liu?.p,stand=liu?.lastStand||0,cd=liu?.lastStandCD||0;
  $('runningBuff').classList.toggle('desperate',stand>0);
  const name=liu===p?'不屈不挠':'刘锅 · 不屈不挠';
  const passive=stand>0?name+' '+Math.ceil(stand-1e-8)+' 秒 · 找血包':
    cd>0?name+' · 冷却 '+format(Math.ceil(cd-1e-7)):'';
  write('standBuff',passive);show('standBuff',!!passive);
  if(g.support.quickSearch(p)&&looking)buffs.push('拆解加速');
  const extra=buffs.join('　');
  const escort=g.cai.free,guest=g.cai;
  show('escortStatus',escort);
  if(escort){
    write('escortHP',guest.hp);$('escortBar').style.width=100*guest.hp/guest.max+'%';
    const status=$('escortStatus');
    status.classList.toggle('cool',guest.flashCD>0);
    status.classList.toggle('hurt',guest.hit>0||guest.hp<=36);
    status.classList.toggle('fired',guest.flash>0);
    write('flashTime',guest.flash>0?'闪光':guest.flashCD>0?Math.ceil(guest.flashCD-1e-7)+'s':'就绪')
  }
  show('runningBuff',!!(extra||passive||escort));show('skillBuff',!!extra);write('skillBuff',extra);
  if(g.mate){
    const buddy=g.mate.p;
    $('matehp').style.setProperty('--hp',(buddy.hp||buddy.lastStand*100/LAST_STAND||g.rescue*100/RESCUE_SECONDS)+'%');
    $('partner').classList.toggle('fallen',!onFoot(buddy));
    write('mateName',!onFoot(buddy)?'救援':g.mate.meta.name)
  }
  $('melee').classList.toggle('busy',g.actor.swingCD>0);
  const goal=g.goal,mission=$('mission'),local=g.onSite;
  const detour=g.pin&&!g.inside&&!local;
  const site=detour&&g.entranceTarget;
  const step=(g.leg+1)+'/'+g.steps.length;
  const wave='尸潮 '+(goal.wave||0)+'/'+g.waveTotal;
  const detail=goal.relay?wave:goal.finish?'返回主点':goal.place;
  const trailHint=g.realistic?(!goal.relay&&!goal.finish?' · 查看线索':''):' · '+Math.ceil(g.distance)+' m';
  const seconds=(Math.max(1,Math.ceil((goal.hold-g.hold)*10-1e-7))/10).toFixed(1)+' 秒';
  const shelter=goal.finish&&g.stage===2;
  const here=g.inside?(shelter?'圈内坚守':'圈内停留')+' · 剩 '+seconds:
    g.hold>0?'回圈继续 · 剩 '+seconds:'进入圈内'+(shelter?'坚守 ':'停留 ')+seconds;
  const task=g.inside&&g.boardingBlocked?'等菜菜进入登机区':local?here:g.inside?step+' · '+seconds:
    g.room?.facility&&goal.room===g.room.facility?(goal===CLINIC?'查看护士站的照片':'靠近拘留室门锁'):
    g.room?g.room.name+' · '+g.stockLeft(g.room)+' 箱':
    g.realistic&&g.hold>0?'进度保留 · 剩 '+seconds:detail+trailHint;
  const pinLabel=detour&&BOX_LABELS[g.pin.item.kind]+' · '+(site?'到店门 ':'')+
    (g.inReach(g.pin.item)?'已到达':Math.ceil(g.pinDistance)+' m');
  const boss=g.boss,life=boss?boss.hp/boss.max:0;
  mission.classList.toggle('boss',!!boss);mission.classList.toggle('opening',!!boss?.weak);
  write('letter',boss?boss.fury?'Ⅱ':'Ⅰ':local?step:g.realistic?'写实':goal.id);
  write('goal',boss?'击败沉锚 · '+Math.ceil(100*life)+'%':g.inside&&!g.realistic?goal.doing:g.order);
  write('remaining',boss?(boss.warn||boss.weak?g.anchor.hint:pinLabel||g.anchor.hint):pinLabel||task);
  mission.classList.toggle('detour',!!detour);
  mission.classList.toggle('wave',!!goal.relay&&!detour&&!local);
  mission.classList.toggle('onsite',local);
  mission.classList.toggle('holding',local&&g.inside);
  $('progress').style.width=(boss?life:local?g.legProgress:g.progress)*100+'%';
  for(let i=0;i<2;i++){
    const el=$(i?'secondary':'primary'),w=g.weapons[i],on=i===g.slot;
    el.classList.toggle('on',on);el.classList.toggle('empty',!w.mag);
    el.querySelector('em').textContent=w.mag;el.querySelector('small').textContent=w.pistol?'/∞':'/'+w.reserve;
    el.classList.toggle('low',!w.pistol&&w.reserve===0);
    el.querySelector('i').style.width=(on&&g.reloading?g.reloadPct:w.mag/w.capacity)*100+'%'
  }
  $('pulse').classList.toggle('cool',p.cd>0);
  $('pulse').style.setProperty('--ready',100*(1-p.cd/g.actor.meta.cd)+'%');
  if(p.cd>0)$('pulse').querySelector('strong').textContent=Math.ceil(p.cd);
  $('reload').classList.toggle('busy',g.reloading>0);
  $('reload').querySelector('span').textContent=g.reloading?g.reloading.toFixed(1)+'s':'换弹';
  if(flow.note<=g.time)show('toast',false);
  if(flow.foundUntil<=g.time)show('supplyNote',false);
  show('onboard',!box&&!g.stats.searched&&flow.foundUntil<=g.time&&g.time<5.4&&g.stats.walk<3&&g.stats.fired[g.lead]<2&&flow.note<=g.time&&p.hp===100);
  radioHUD(g,!!box);
  // Track changing overlays without synchronously measuring DOM every tick.
  const layoutKey=[$('goal').textContent,$('remaining').textContent.replace(/[0-9]/g,'#'),(Number(escort)+passive+extra).replace(/[0-9]/g,'#'),$('toast').hidden?'':$('toast').textContent,
    $('supplyNote').hidden?'':$('supplyNote').textContent,$('onboard').hidden,$('radioLine').hidden?'':$('voiceLine').textContent,g.lead].join('|');
  if(view.hudKey!==layoutKey){view.hudKey=layoutKey;view.hudDirty=true}
  if(g.time>=flow.mapAt){mapDraw($('mapSmall'),g,false);flow.mapAt=g.time+.08}
}

function showDirections(warning=''){
  const pin=game.pin;
  write('mapArea',game.realistic?'写实模式':game.goal.place);
  show('targetLegend',!game.realistic);
  const reset=$('taskPath');
  reset.querySelector('span').textContent=game.realistic?'取消标记':'任务路线';
  reset.disabled=game.realistic&&!pin;
  const place=game.entranceTarget;
  const type=pin&&BOX_LABELS[pin.item.kind];
  const description=place?place.name+'入口 · '+Math.ceil(game.pinDistance)+' m　'+type+(pin.item.kind===2?' · 高风险':''):
    pin?type+' · '+Math.ceil(pin.distance)+' m　'+(pin.item.kind===2?'高风险，可能引来尸潮':game.realistic?'搜完继续探索':'搜完恢复任务路线'):
    game.realistic||game.boss?game.clue:
    game.goal.brief+(game.arrived||game.goal.room?'':'　·　尸潮 '+game.waveTotal+' 波');
  write('mapGoal',warning||description);
  $('mapGoal').classList.toggle('tracking',!!pin);
  $('mapGoal').classList.toggle('warning',!!warning);
  for(const [i,b] of [...$('routeButtons').children].entries())b.setAttribute('aria-pressed',String((!game.realistic||!!pin)&&(pin?.kind??-1)===i-1));
  mapDraw($('mapLarge'),game,true)
}
function mapDraw(canvas,g,full){
  const c=canvas.getContext('2d'),w=full?1536:374,h=full?768:258;
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  const scale=full?Math.min(w/W,h/D):6.47,p=g.p;
  const rect=(x,z,a,b,fill)=>{c.fillStyle=fill;c.fillRect(x-a/2,z-b/2,a,b)};
  c.save();c.fillStyle='#155968';c.fillRect(0,0,w,h);
  c.translate(w/2,h/2);c.scale(scale,scale);
  if(!full)c.rotate(view.yaw);
  c.translate(full?-W/2:-p.x,full?-D/2:-p.z);
  c.fillStyle='#28404a';c.fillRect(0,0,W,D);
  for(const road of ROADS)rect(...road,'#496066');
  c.strokeStyle='#769599';c.lineWidth=.37;c.strokeRect(.7,.7,W-1.4,D-1.4);
  const room=g.room,route=g.visibleTrail;
  for(const o of g.island.footprints){
    if(['palm','stop','box'].includes(o.k)&&full)continue;
    if(g.realistic&&['tower','relay','radio','generator'].includes(o.k))continue;
    const color=o.k==='gate'?'#e89048':o.k==='wall'?'#abac95':o.k==='shop'?'#718385':o.k==='cargo'?'#947357':'#192f39';
    rect(o.x,o.z,o.w,o.d,o===room?'#1a393b':color);
    if(o.k==='shop'){
      if(o===room)for(const a of o.parts)rect(a.x,a.z,a.w,a.d,a.h>=2.5?'#efd49e':'#668983');
      rect(o.x,o.b,DOOR_HALF*2,.57,'#82f8cd')
    }
  }
  if(full){
    c.strokeStyle='#a3e5db14';c.lineWidth=.136;c.beginPath();
    for(let x=0;x<W;x+=8){c.moveTo(x,0);c.lineTo(x,D)}
    for(let z=0;z<D;z+=8){c.moveTo(0,z);c.lineTo(W,z)}
    c.stroke()
  }
  if(route.length>1){
  c.save();c.strokeStyle=g.pin?'#78ffdb':'#ffce62';c.lineWidth=g.pin?.91:full?.52:.64;c.lineCap='round';c.setLineDash([1.52,1.08]);
  c.beginPath();c.moveTo(p.x,p.z);for(const t of route)c.lineTo(t.x,t.z);c.stroke();c.restore();
  }
  function tag(x,z,str,color,bg,k=3.32){
    c.save();c.translate(x,z);if(!full)c.rotate(-view.yaw);
    c.fillStyle=bg;c.beginPath();c.moveTo(0,-k);c.lineTo(k,0);c.lineTo(0,k);c.lineTo(-k,0);c.closePath();c.fill();
    c.fillStyle=color;c.font='900 '+k+'px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(str,0,.157);c.restore()
  }
  // Draw one sign per unopened building. The pinned supply always wins
  // over the automatic priority (medical, mixed, ammunition).
  for(const [x,item] of g.mapSupplies()){
    if(!full&&dist(x,p)>34)continue;
    const tracked=g.pin?.item===item,size=tracked?2.69:full?2.07:1.65;
    if(tracked){
      ellipse(c,x.x,x.z,3.63,3.63,'#071722dc');
      c.lineWidth=.752;c.strokeStyle='#76ffda';c.beginPath();c.arc(x.x,x.z,3.34,0,TAU);c.stroke()
    }
    c.globalAlpha=full&&x.x>=stageRight(g.stage)?.46:1;
    rect(x.x,x.z,size,size,['#bfd675','#ff7966','#fbc253'][item.kind]);
    if(item.kind===2)rect(x.x,x.z,size*.37,size*.77,'#322c1c');
    if(item.kind===1){rect(x.x,x.z,.47,size*.82,'#fff');rect(x.x,x.z,size*.82,.47,'#fff')}
    c.globalAlpha=1;
  }
  for(const e of g.enemies){
    if(dist(p,e)>(full?25:22)||!g.revealed(e))continue;
    if(e.k===ANCHOR&&g.realistic&&(!g.island.sight(p,e)||!view.visibleEnemy(e)))continue;
    const k=e.k===ANCHOR?1.455:e.k===2?1.136:.731;
    ellipse(c,e.x,e.z,k,k,e.k===2?'#ffa576':'#ff5641');
    if(e.k===2||e.k===ANCHOR)ellipse(c,e.x,e.z,k*.5,k*.5,'#922a27')
  }
  if(!g.realistic)for(let j=0;j<3;j++){
    const a=j===g.stage&&(g.goal.room||g.boss)?g.goal:GOALS[j],color=j<g.stage?'#62ddbe':j===g.stage?'#ffc04a':'#89979b';
    if(!full&&j!==g.stage)continue;
    if(j===g.stage&&g.goal.relay){
      if(full)tag(a.x,a.z,a.id,'#c3ccc9','#234653');
      tag(g.goal.x,g.goal.z,g.goal.id,'#121f28','#ffca54',full?4.1:3.55)
    }else tag(a.x,a.z,a.id,'#071b20',color,full?3.94:3.32);
    if(full){
      const x=a.x,z=a.z+6;
      c.fillStyle='#0d222ae6';c.fillRect(x-10.2,z-2.15,20.4,4.3);
      c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.font='800 3.08px "PingFang SC",sans-serif';c.fillText(a.place,x,z+.059);
    }
  }
  if(g.witness){
    const q=g.witness;
    ellipse(c,q.x,q.z,full?1.92:1.36,full?1.92:1.36,'#061c21');
    ellipse(c,q.x,q.z,full?1.4:1,full?1.4:1,q.hp>36?'#ffd596':'#ff7765')
  }
  if(g.mate){
  const q=g.mate.p;
  ellipse(c,q.x,q.z,full?1.92:1.36,full?1.92:1.36,'#0c1a22');
  ellipse(c,q.x,q.z,full?1.49:1.06,full?1.49:1.06,onFoot(q)?'#91cfff':'#ff7053');
  if(!onFoot(q)){rect(q.x,q.z,2.2,.53,'#fff');rect(q.x,q.z,.53,2.2,'#fff')}
  if(full&&dist(q,p)<3.3){c.fillStyle='#bfdffa';c.font='bold 1.96px "PingFang SC",Arial';c.fillText(g.mate.meta.name,q.x-2,q.z-2.9)}
  }
  c.save();c.translate(p.x,p.z);c.rotate(p.a);
  c.beginPath();c.moveTo(0,0);c.arc(0,0,full?6:11,-.43,.43);c.closePath();c.fillStyle='#74ffe355';c.fill();
  c.fillStyle='#65ffdc';c.strokeStyle='#041e27';c.lineWidth=.35;
  c.beginPath();c.moveTo(2.6,0);c.lineTo(-1.64,1.7);c.lineTo(-1.06,0);c.lineTo(-1.64,-1.7);c.closePath();c.fill();c.stroke();c.restore();
  c.restore();
  if(!full&&(g.pin||!g.realistic)){
    const dest=g.pin?g.mapSite(g.pin.item):g.goal,j=route[1]||dest,dx=j.x-p.x,dz=j.z-p.z;
    if(dist(dest,p)>20){
      const a=Math.atan2(dz,dx)+view.yaw,L=Math.min((w/2-25)/Math.abs(Math.cos(a)),(h/2-25)/Math.abs(Math.sin(a)));
      c.save();c.translate(w/2+Math.cos(a)*L,h/2+Math.sin(a)*L);c.rotate(a);
      paintCurve(c,g.pin?'#78ffdb':'#ffd16a',.1,[[19,0],[-8,-14],[-5,0],[-8,14]],true);c.restore()
    }
  }
}
function optionsHUD(){
  ldBalance();
  write('pauseMode',(game?.solo?'单人':'双人')+' · '+(game?.realistic?'写实':'简易'));
  const names={assist:'辅助瞄准',shake:'开火震动',close:'镜头距离',light:'夜间亮度',quality:'画质',score:'行动配乐'};
  $('options').innerHTML=Object.keys(names).map(k=>{
    const t=k==='score'?['关','轻声','标准'][prefs.score]:k==='light'?['幽暗','标准','明亮'][prefs.light]:k==='quality'?['流畅','自动','高清'][prefs.quality]:k==='close'?(prefs.close?'近景':'标准'):(prefs[k]?'开':'关');
    return '<button data-pref="'+k+'">'+names[k]+'<b>'+t+ic('chevron-right')+'</b></button>'
  }).join('')
}
function endScreen(g,won){
  write('outcome',won?'撤离成功':'行动失利');
  $('outcome').style.color=won?'#ffcd58':'#ff8c68';
  $('badge').innerHTML=ic(won?'helicopter':'flag')+'离岛行动　/　'+(g.solo?'单人':'双人')+(g.realistic?'写实':'简易');
  $('badge').innerHTML+='<span id="coinsEarned">本局 +'+g.earned+' 金币</span>';
  $('result').dataset.outcome=won?'win':'loss';
  const where=g.room?.name||GOALS[district(g.p.x)].place;
  const checkpoint=g.checkpoint?.label;
  const missing=checkpoint===where?'可从上个检查点重试。':checkpoint?'可从'+checkpoint+'重试。':g.solo?'单人行动倒地即失利。':'靠近倒地队友 '+RESCUE_SECONDS+' 秒可救援。';
  const subject=g.solo?g.actor.meta.name:'小队';
  const finalMessage=CHANNEL[operation.channel].rescued;
  write('recap',won?'指挥部「'+finalMessage+'」':(g.failure==='witness'?'菜菜遇难，护送失败。':subject+'在'+(g.boss&&!g.room?'警局广场':where)+'失联。')+missing);
  $('score').innerHTML=[['行动时间',format(g.elapsed)],['击倒',g.stats.kills],['移动距离',Math.round(g.stats.walk)+' m']].map(([k,v])=>'<span>'+k+'<b class="scoreVal">'+v+'</b></span>').join('');
  const best=(g.solo?'bestSolo':'best')+(g.realistic?'Real':'');
  if(won&&!flow.retried){prefs[best]=Math.min(prefs[best]||Infinity,g.elapsed);persist()}
  const a=Math.round(100*g.stats.hits/(g.stats.shots||1));
  memoryShot=new MissionPhoto(g,won);
  write('record',g.squad.map((op,i)=>op.meta.name+' '+g.stats.byHero[i]).join('　')+'　·　命中 '+a+'%'+(g.solo?'':'　·　换人 '+g.stats.switches)+(won&&prefs[best]?'　·　最佳 '+format(prefs[best]):''));
  const waves=g.stats.missionWaves.reduce((a,n)=>a+n,0);
  write('lootRecap','任务尸潮 '+waves+' 波　·　搜箱 '+g.stats.searched+' 次'+(g.stats.waves?'，引来 '+g.stats.waves+' 波':'')+(g.cai.free?'　·　闪光致盲 '+g.stats.blinded+' 次':'　·　用血包 '+g.stats.medUsed+' 个'));
  $('again').innerHTML=ic('refresh')+(won?'再来一局':g.checkpoint?'从检查点重试':'重新开始')
}

;
// Portrait paintings are the selection view. Allocate a character renderer
// only when the player opens the interactive motion study.
let rosterView=null,owner=0;
const pairOf=id=>prefs[crewKey[id]];
const buildsOf=id=>prefs[buildKey[id]];
const gearOf=id=>pairOf(id).map(i=>({i,mods:[...buildsOf(id)[i]]}));
function portrait(el,id){
  el.style.backgroundImage='url("'+ART[['roy-user-views','liu-views','jiu-views','yun-views'][id]]+'")';
  el.classList.toggle('liu',id!==0)
}
const opArt=['roy','liu','jiu','yun'].map(id=>ART['op-'+id]);
class Lineup{
  constructor(){
    this.canvas=$('lineup');
    this.r=null;this.pool=[];this.list=[];this.dog=null;
    this.yaw=[0,0];this.last=-200;this.solo=false;this.zoomed=false;this.act=0;this.origin=0;
    this.canvas.onpointerdown=e=>{
      if(this.turning)actorTurn(false);
      const point=xy(e);
      const id=prefs.lead;
      this.drag={x:point.x,id,pointer:e.pointerId,changed:false};
      this.canvas.setPointerCapture(e.pointerId)
    };
    this.canvas.onpointermove=e=>{
      if(!this.drag||this.drag.pointer!==e.pointerId)return;
      const d=this.drag,x=xy(e).x,dx=x-d.x;
      if(!d.changed&&Math.abs(dx)<4)return;
      this.yaw[d.id]+=dx*(this.solo?(this.zoomed?3.26:5.94):8.74)/this.canvas.clientWidth;d.x=x;d.changed=true;
      this.draw(performance.now(),true)
    };
    this.canvas.onpointerup=e=>{
      if(this.drag&&!this.drag.changed)pickLead(this.drag.id);
      else if(this.drag&&this.solo&&this.act===0){
        const id=this.drag.id,snap=Math.round(this.yaw[id]*4/PI)*PI/4;
        if(Math.abs(snap-this.yaw[id])<(this.zoomed?.018:.066))this.yaw[id]=snap
      }
      this.drag=null
    };
    this.canvas.onlostpointercapture=this.canvas.onpointercancel=()=>this.drag=null;
    this.canvas.ondblclick=()=>{this.yaw=[0,0];this.draw(performance.now(),true)};
  }
  init(){
    if(this.r)return;
    this.r=new T.WebGLRenderer({canvas:this.canvas,alpha:true,antialias:true,powerPreference:'low-power'});
    this.r.setClearColor(0,0);
    this.scene=new T.Scene();this.cam=new T.OrthographicCamera(-2,2,1.8,-1.8,.1,24);
    lights(this.scene);
  }
  sync(){
    for(const m of this.list)if(m)m.root.visible=false;
    if(this.dog)this.dog.root.visible=false;
    this.members=prefs.team.map((hero,i)=>new Operator({rnd:seeded(98),team:prefs.team,lead:prefs.lead},i,{x:0,z:0},gearOf(hero)));
    this.list=[];
    if(!this.solo)return;
    this.init();
    const seat=prefs.lead,hero=prefs.team[seat];
    this.list[seat]=this.pool[hero]??=makeFighter(this.scene,hero);
    if(hero===0)this.dog??=makeDog(this.scene,this.r);
    this.draw(performance.now(),true)
  }
  draw(now,force=false){
    if(!this.solo||!this.members||(!force&&now-this.last<40)||flow.state!=='squad')return;
    const width=this.canvas.clientWidth,height=this.canvas.clientHeight;
    if(!width||!height)return;
    if(this.turning&&this.solo){
      this.yaw[prefs.lead]=(this.yaw[prefs.lead]+clamp(now-this.last,0,110)*PI/10000)%(2*PI)
    }
    this.last=now;const aspect=width/height,k=now*.001,cam=this.cam;
    const dpr=Math.min(2,Math.max(1.5,devicePixelRatio),Math.sqrt(1440000/(width*height)));
    if(this.canvas.width!==Math.round(width*dpr)||this.canvas.height!==Math.round(height*dpr))this.r.setSize(Math.round(width*dpr),Math.round(height*dpr),false);
    if(this.dog)this.dog.root.visible=false;
    const zoom=this.zoomed;
    const v=zoom?Math.max(.894,.97/aspect):Math.max(1.69,1.8/aspect);
    Object.assign(cam,{left:-v*aspect,right:v*aspect,top:v,bottom:-v});
    const center=zoom?1.883:1.24;
    cam.position.set(0,center+(zoom?.91:1.79),11);cam.lookAt(0,center,0);cam.updateProjectionMatrix();
    const i=prefs.lead,op=this.members[i],m=this.list[i];
    m.root.visible=true;
    const t=(now-this.origin)*.001,w=op.w,act=this.act;
    op.p.a=.832-this.yaw[i];op.p.heading=op.p.a;
    const side=Math.cos(op.p.a);
    op.p.x=-(zoom?.088:.225)*side;op.p.z=0;
    op.p.v=act===1?4.73:0;op.p.pose=stepClock(t*op.p.v,op.p.v,m.stature);
    const period=Math.max(.124,w.period);
    op.trigger=op.aiming=act===2;
    op.reloadTime=w.pump?.892:Math.max(w.reload,1.86);
    op.reloading=act===3?Math.max(0,op.reloadTime-t%(op.reloadTime+.618)):0;
    op.pace=act===2?period-t%period:0;
    op.burst=act===2?Math.max(0,.09-t%period):0;
    op.swing=act===4?Math.max(0,.51-t%.94):0;
    m.pose(op,k,act===0);
    if(act===0){
      m.head.rotation.y=.832-PI/4-m.chest.rotation.y;
      m.head.rotation.x=.01*Math.sin(k*2.1);
      m.head.rotation.z=.028;m.syncNeck()
    }
    m.shadow.visible=!zoom;m.root.scale.setScalar(m.stature);
    m.root.position.y=zoom?-.014:1.211-.692*v;
    if(op.hero===0&&!zoom)this.dog?.pose({x:-1.02,z:.32,a:1.09-this.yaw[i],v:act===1?3.5:0,phase:t*16},k,m.root.position.y);
    this.r.render(this.scene,cam)
  }
}
function partySize(solo){
  if(!rosterView||flow.state!=='squad'||solo===prefs.solo)return;
  prefs.solo=solo;persist();sfx.play('pick',1,.46);
  actorMode(false,false);updateRoster()
}
function chooseMode(mode){
  if(mode!=='easy'&&mode!=='realistic')return;
  if(prefs.mode!==mode){prefs.mode=mode;persist();sfx.play('pick',1,.45)}
  for(const b of $('modes').children)b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
  $('deploy').setAttribute('aria-label',(prefs.solo?'单人出发':'双人出发')+' · '+(mode==='realistic'?'写实模式，自行寻路，到场显示任务范围':'简易模式，路线引导'))
}
function updateRoster(){
  chooseMode(prefs.mode);
  $('soloMode').setAttribute('aria-pressed',String(prefs.solo));$('duoMode').setAttribute('aria-pressed',String(!prefs.solo));
  $('stage').classList.toggle('single',prefs.solo);
  $('deploy').innerHTML=(prefs.solo?'单人出发':'双人出发')+' '+ic('chevrons-right');
  write('teamHelp',prefs.solo?'单人倒地即失利':'点队员选首发，点候补换上场');
  const lead=prefs.lead,id=prefs.team[lead],hero=CREW[id];
  $('stage').dataset.lead=lead;
  for(const [i,who] of prefs.team.entries()){
    const u=CREW[who];
    const active=i===lead,el=$('choose'+i);
    el.hidden=prefs.solo&&!active;
    el.classList.toggle('picked',active);
    el.setAttribute('aria-pressed',active+'');
    const position=prefs.solo?'单人探索':active?'首发':'跟随';
    if(el.dataset.heroId!==String(who)){
      el.dataset.heroId=who;
      const img=new Image();img.alt=u.name+' 出发海报';img.decoding='sync';img.draggable=false;
      img.src=opArt[who];
      const label=document.createElement('div');label.className='cardName';
      label.innerHTML='<b>'+u.name+'</b><small>'+u.role+'</small><span></span>';
      el.replaceChildren(img,label)
    }
    el.setAttribute('aria-label',u.name+' · '+position+(active?'':'，点按设为首发'));
    el.querySelector('span').innerHTML=ic(prefs.solo?'user':active?'check':'users')+position
  }
  const grid=$('crewBar');
  for(const [who,u] of CREW.entries()){
    let b=grid.children[who];
    if(!b){
      b=document.createElement('button');b.dataset.hero=who;
      b.innerHTML='<i class="portrait"><i class="avatar"></i></i><b>'+u.name+'<small></small></b>';
      portrait(b.querySelector('.avatar'),who);grid.appendChild(b)
    }
    const active=id===who,partner=!prefs.solo&&prefs.team[1-lead]===who;
    b.className=active?'active':partner?'partner':'';
    b.setAttribute('aria-pressed',String(active||partner));
    b.setAttribute('aria-label',u.name+' · '+u.role+' · '+(active?'当前首发':partner?'设为首发':'换下'+hero.name));
    b.querySelector('small').textContent=active?(prefs.solo?'出战':'首发'):partner?'跟随':'换上'
  }
  write('leadName',hero.name);write('leadRole',hero.role);
  $('leadIcon').innerHTML=ic(hero.icon);
  $('passIcon').innerHTML=ic(hero.trait);
  $('activeName').innerHTML=hero.skill+'<small>主动 · '+hero.cd+' 秒</small>';
  $('passName').innerHTML=hero.passive+'<small>被动</small>';
  write('activeText',hero.intro);write('passText',hero.perk);
  ensureBench();
  $('weaponsList').innerHTML=gearOf(id).map(w=>'<span><img alt="" src="'+bench.thumb(w.i,w.mods)+'">'+label(w.i)+(ARMS[w.i].pistol?' ∞':'')+'</span>').join('')+'<span>'+ic(id?'sword':'axe')+hero.melee+'</span>';
  rosterView.sync()
}
// Preserve the selected party if loading a preview is interrupted. In
// poster mode there is no mesh request, even when swapping the lead.
function readyForInspect(hero){
  return !!actors.heads[hero]&&(hero!==0||!!actors.heads[4])
}
async function requestInspection(hero,apply,button){
  const label='正在准备'+(hero===0?'ROY 和肉小圆':CREW[hero].name);
  write('loadingText',label);state('loading');
  try{
    await getPortraits([hero],label)
  }catch{
    state('squad');rosterView.draw(performance.now(),true);
    const hint=button.querySelector('small')||button;
    hint.textContent='点击重试';
    button.setAttribute('aria-label',CREW[hero].name+'动作载入失败，点击重试');
    return
  }
  if(flow.state!=='loading')return;
  state('squad');button.removeAttribute('aria-label');apply()
}
function inspectLead(){
  if(flow.state!=='squad'||!rosterView)return;
  const hero=prefs.team[prefs.lead];
  if(rosterView.solo||readyForInspect(hero))return actorMode(!rosterView.solo);
  requestInspection(hero,()=>actorMode(true),$('inspectActor'))
}
function pickLead(i){
  if(flow.state!=='squad'||!rosterView)return;
  if(i===prefs.lead){rosterView.yaw[i]=0;return}
  if(rosterView.solo&&!readyForInspect(prefs.team[i]))
    return requestInspection(prefs.team[i],()=>pickLead(i),$('otherActor'));
  $('otherActor').innerHTML=ic('arrows-exchange')+' 换人';
  prefs.lead=i;owner=prefs.team[i];persist();sfx.play('pick',1,.43);
  updateRoster()
}
function selectCrew(hero){
  if(flow.state!=='squad'||!rosterView||!CREW[hero])return;
  if(rosterView.solo&&!readyForInspect(hero))
    return requestInspection(hero,()=>selectCrew(hero),$('crewBar').querySelector('[data-hero="'+hero+'"]'));
  const current=prefs.team.indexOf(hero);
  if(current!==-1){pickLead(current);return}
  prefs.team[prefs.lead]=hero;owner=hero;rosterView.yaw[prefs.lead]=0;
  persist();sfx.play('pick',1,.46);updateRoster()
}
async function roster(){
  flow.back='home';state('squad');
  owner=prefs.team[prefs.lead];
  try{
    if(!rosterView)rosterView=new Lineup();
    rosterView.yaw=[0,0];actorMode(false,false);updateRoster()
  }catch(err){fail(err)}
}
function kitPicker(i){
  if(flow.back==='pause')return;
  owner=i;chosen=pairOf(owner)[0];inventory()
}
function actorMode(enabled,redraw=true){
  const r=rosterView;if(!r)return;
  actorTurn(false);show('turnActor',enabled);
  r.solo=enabled;r.zoomed=false;r.origin=performance.now();r.yaw=[0,0];
  $('stage').classList.toggle('solo',enabled);
  show('lineup',enabled);
  $('stage').classList.remove('zoomed');
  // Keep the poster clear. In the model viewer, the back action travels
  // with the remaining camera controls and leaves room for the partner.
  $(enabled?'zoomActor':'leadRole').after($('inspectActor'));
  $('inspectActor').removeAttribute('aria-label');
  $('otherActor').removeAttribute('aria-label');$('otherActor').innerHTML=ic('arrows-exchange')+' 换人';
  $('inspectActor').setAttribute('aria-pressed',String(enabled));
  $('inspectActor').innerHTML=enabled?ic('arrow-left')+' 选人':ic('run')+' 看动作';
  $('zoomActor').innerHTML=ic('zoom-in')+' 放大';
  for(const id of ['demoActions','zoomActor'])show(id,enabled);
  show('otherActor',enabled&&!prefs.solo);
  if(redraw)r.sync();
  if(enabled)demoPose(0)
}
function demoPose(num){
  const r=rosterView;if(!r)return;
  r.act=num;r.origin=performance.now();
  for(const b of $('demoActions').children)b.classList.toggle('chosen',+b.dataset.act===num);
  r.draw(r.origin,true)
}
function actorTurn(enabled){
  const r=rosterView;
  r.turning=!!enabled;
  $('turnActor').setAttribute('aria-pressed',String(r.turning));
  $('turnActor').innerHTML=r.turning?ic('player-pause')+' 停转':ic('rotate-3d')+' 慢转'
}
function actorZoom(){
  const r=rosterView;r.zoomed=!r.zoomed;
  $('zoomActor').innerHTML=r.zoomed?ic('arrows-minimize')+' 全身':ic('zoom-in')+' 放大';
  $('stage').classList.toggle('zoomed',r.zoomed);r.draw(performance.now(),true)
}
function lensMode(){
  if(!game||flow.state!=='play')return;
  prefs.close=!prefs.close;persist();game.say(prefs.close?'近景 · 再点头像恢复':'标准视野',1.1)
}

;
// Normalized hit points follow the drawing, not the deployment order.
// Each illustration has an opening, a response for tapping either face,
// and a small exchange tied to a prop or companion in the same scene.
const POSTER_STORIES={
  '0-win':{
    title:'带你回家',desc:'机舱里，ROY 和肉小圆额头贴着额头，小爪子还搭在他胸口。',extra:'肉小圆',other:'星章',reply:'肉小圆',
    marks:[[.36,.36],[.59,.51],[.54,.682]],
    talk:[
      [0,'说好一起回家，我没食言吧？','呜汪！把脑袋又往前拱了拱。'],
      [0,'这回换我给你守夜。','把下巴搁在他手腕上，闭上眼。'],
      [0,'别舔了，我一脸都是海水。','又飞快地舔了一口。'],
      [0,'今天这颗星，得再擦亮点。','挺起胸脯，领巾上的星星晃了晃。']
    ]
  },
  '0-loss':{
    title:'雨棚下的约定',desc:'接应机渐渐远去，肉小圆用鼻尖轻轻碰了碰 ROY 的下巴。',extra:'肉小圆',other:'提灯',reply:'肉小圆',
    marks:[[.44,.31],[.57,.53],[.052,.794]],
    talk:[
      [0,'它飞走了。对不起，肉小圆。','往他怀里挤，鼻尖抵住了下巴。'],
      [0,'我没哭，头发上的雨滴下来了。','歪过头，甩了他一脸水。'],
      [0,'你还愿意跟我再跑一趟吗？','汪！爪子已经踩上了他的膝盖。'],
      [0,'灯先别灭，等雨小一点。','蜷到灯旁，耳朵始终朝向门口。']
    ]
  },
  '1-win':{
    title:'停表',desc:'刘锅在机舱门边按停腕表，身后的海岛已经越来越小。',extra:'腕表',other:'灯塔',reply:'机长',
    marks:[[.64,.31],[.54,.57],[.33,.258]],
    talk:[
      [1,'我最后那一段跑了多久？','别急着看表，先把安全带扣上。'],
      [1,'刚才是不是差点就没赶上？','你跳上来时，我正要关门。'],
      [1,'完了，我好像按成了分段。','那回程这段算我的。'],
      [1,'看，那盏灯还亮着。','嗯。刚才就是靠它找到你的。']
    ]
  },
  '1-loss':{
    title:'差半步',desc:'直升机已经远去，刘锅撑着湿滑的码头，耳机里仍有断续的声音。',extra:'腕表',other:'接应机',reply:'电台',
    marks:[[.617,.245],[.799,.78],[.235,.065]],
    talk:[
      [1,'听得到吗？我还在码头。','……收到。告诉我你能看到什么。'],
      [1,'眼镜碎了？还好，是雨水。','擦干净。先看清脚下的路。'],
      [1,'表还在走，我也没打算停。','记下时间。按原频率再呼一次。'],
      [1,'还能让它掉头吗？','风太大了，先去吊车下避雨！']
    ]
  },
  '2-win':{
    title:'擦出一片海',desc:'九锅在舱门边擦亮重盾，盾面上映出了朝阳和海浪。',extra:'重盾',other:'擦布',reply:'机长',
    marks:[[.35,.25],[.86,.639],[.455,.797]],
    talk:[
      [2,'原来这面盾还能照见海啊。','你再擦两下，都能当信号镜了。'],
      [2,'我可得找把椅子坐坐。','你刚才坐的就是我的工具箱。'],
      [2,'这里这道印子，替我挡了一扑。','留着吧。回去请你讲讲。'],
      [2,'借的毛巾，回去洗干净还你。','算了，给你的老伙计留一条吧。']
    ]
  },
  '2-loss':{
    title:'再紧一扣',desc:'九锅把重盾支在积水里，收紧快脱开的皮扣。',extra:'裂痕',other:'皮扣',reply:'电台',
    marks:[[.382,.319],[.812,.376],[.596,.672]],
    talk:[
      [2,'盾裂了，握把还能用。','听到了。靠墙走，护住身后。'],
      [2,'我这边还撑得住。','你每次这么说，都是在喘气。'],
      [2,'从边缘一直裂到中间了。','避开开阔地，别再硬扛了。'],
      [2,'带子再收一格……好了。','抓紧。下一阵风要来了。']
    ]
  },
  '3-win':{
    title:'小小的敬礼',desc:'云云举起机械蛛看海，小蛛朝他抬起了一条前腿。',extra:'小蛛',other:'灯塔',reply:'小蛛',
    marks:[[.358,.385],[.78,.488],[.803,.19]],
    talk:[
      [3,'你也跟机长道个谢吧。','抬起一条前腿，端端正正敬了个礼。'],
      [3,'镜片里怎么又多了个蓝点？','悄悄把小灯调暗了一格。'],
      [3,'今天的巡逻结束啦。','嘀。把小腿一只只收进了壳里。'],
      [3,'咱们给灯塔拍张照？','蓝光一闪，连云云也拍进去了。']
    ]
  },
  '3-loss':{
    title:'还有一颗螺丝',desc:'错过了接应，云云仍在雨棚下认真给机械蛛修腿。',extra:'小蛛',other:'断腿',reply:'小蛛',
    marks:[[.437,.367],[.342,.653],[.397,.819]],
    talk:[
      [3,'别动，差最后一颗螺丝了。','指示灯慢慢闪了两下。'],
      [3,'看着我。对，就这么亮着。','把微弱的光朝他手上移了移。'],
      [3,'不用给我照路，省点电。','嘀。小灯熄了一秒，又亮起来。'],
      [3,'这条腿丢在码头上，我给你捡回来了。','剩下的小爪子轻轻搭上他的手指。']
    ]
  },
  '01-win':{
    title:'一个都没少',desc:'肉小圆探出 ROY 的怀抱，舔花了刘锅的眼镜。',extra:'肉小圆',
    marks:[[.24,.36],[.755,.395],[.505,.435]],
    talk:[
      [1,'肉小圆上机了没？','在你脸上呢。'],
      [0,'你刚才跑得可没它快。','我还得回头捞你啊！'],
      [1,'就剩右眼能看清了。','那你最好把脸往左转。'],
      [0,'肉小圆，给他擦干净。','等等！别拿舌头擦！']
    ]
  },
  '01-loss':{
    title:'抓紧我',desc:'刘锅在信号火光里拉住抱着肉小圆的 ROY。',extra:'肉小圆',
    marks:[[.295,.39],[.653,.211],[.222,.61]],
    talk:[
      [1,'手给我！使劲！','别松，我还抱着肉小圆。'],
      [0,'刚才那声，是直升机吗？','是雷。别回头，跟我走。'],
      [1,'我数到三，咱们一起起。','好。一、二……走！'],
      [0,'它在抖。','把我帽子翻过来，给它挡雨。']
    ]
  },
  '02-win':{
    title:'签个爪印',desc:'ROY 指着盾上的泥爪印，肉小圆又举起了爪子。',extra:'肉小圆',
    marks:[[.306,.326],[.764,.33],[.465,.49]],
    talk:[
      [2,'谁把爪印按我盾上了？','肉小圆。它说谢谢你。'],
      [0,'我包里有湿巾，给你擦擦？','别擦！我还想留着呢。'],
      [2,'这面盾替它挨了三下。','它记得。上机都跟着你。'],
      [0,'它还有一只爪子没按。','那边空着呢，来，盖个章！']
    ]
  },
  '02-loss':{
    title:'往盾后躲',desc:'九锅用盾护住两位伙伴，ROY 替肉小圆捂住耳朵。',extra:'肉小圆',
    marks:[[.35,.41],[.668,.28],[.39,.738]],
    talk:[
      [2,'低头，往我这边靠！','我们仨能一起过去吗？'],
      [0,'你脸上划了一道。','蹭的。你先抱紧它。'],
      [2,'听我口令。盾挪一步，你挪一步。','明白。你别落在最后。'],
      [0,'它听见右边也有动静。','那就走左边，信它一次。']
    ]
  },
  '03-win':{
    title:'初次见面',desc:'肉小圆和云云的机械蛛在机舱里凑近打招呼。',extra:'肉小圆',other:'小蛛',
    marks:[[.302,.28],[.784,.361],[.393,.519],[.646,.54]],
    talk:[
      [0,'肉小圆，那个不能吃。','等等，它们好像在打招呼。'],
      [0,'它平时见谁都叫两声。','小蛛刚把自己调成静音了。'],
      [3,'它在闻小蛛的电池？','你摸过肉干，忘了洗手吧。'],
      [0,'点一下鼻子就算交朋友啦？','你看，它俩已经握手了。'],
      [3,'小蛛伸腿了！','肉小圆，握手。轻点儿。']
    ]
  },
  '03-loss':{
    title:'跟着它走',desc:'云云抱着失去动力的机械蛛，肉小圆在雨中找到了路。',extra:'肉小圆',other:'小蛛',
    marks:[[.438,.316],[.712,.32],[.149,.707],[.765,.628]],
    talk:[
      [3,'小蛛断电了。地图也没了。','跟着肉小圆。它还认得路。'],
      [0,'你走中间，我看着后面。','等等，别走出我的视线。'],
      [3,'我得把它带回去。','当然。谁也不丢下。'],
      [0,'它的耳朵竖起来了。','左边？好，我跟着它。'],
      [3,'小蛛的外壳裂开了。','先用我的衬衫包起来。']
    ]
  },
  '12-win':{
    title:'留个纪念',desc:'刘锅在九锅的盾牌上画下一道闪电。',extra:'闪电',
    marks:[[.314,.348],[.785,.44],[.512,.646]],
    talk:[
      [1,'你这面盾，还剩几块好漆？','给你留了一块。签个名吧。'],
      [1,'下次你跟紧我，我开路。','行。下次记得先说往哪冲。'],
      [2,'说好签名，怎么画起画了？','这闪电，整个岛就我一个。'],
      [2,'画完防水吗？','呃……回去先给它上层清漆。']
    ]
  },
  '12-loss':{
    title:'别一个人冲',desc:'九锅拽住刘锅的红帽兜，把他拉回盾后。',extra:'红帽兜',
    marks:[[.306,.347],[.759,.335],[.465,.403]],
    talk:[
      [1,'放手！我把它们引走！','你冲出去，我拿什么挡你背后？'],
      [1,'再差两步就赶上了。','下一趟，咱俩一起上。'],
      [2,'别逞强，盾还能撑一下。','那我守你左边。'],
      [1,'帽子要给你拽掉了！','掉了我给你缝。人得回来。']
    ]
  },
  '13-win':{
    title:'先把鞋还我',desc:'云云正替刘锅解开鞋上的紫色蛛网，小蛛稳稳坐在鞋面。',extra:'小蛛',
    marks:[[.24,.31],[.76,.344],[.46,.52]],
    talk:[
      [3,'下次看见紫网，先刹车。','那你先把我鞋底的丝解了。'],
      [1,'我说怎么最后几步跑不动了。','谁让你非要抄近路。'],
      [3,'幸好只粘了一只。','另一只还在舱门口呢。'],
      [1,'它怎么还不肯下来？','你刚说这双鞋送它了。']
    ]
  },
  '13-loss':{
    title:'先站起来',desc:'云云和机械蛛在雨里找到了落后的刘锅，伸手把他拉起来。',extra:'小蛛',
    marks:[[.35,.392],[.635,.296],[.831,.264]],
    talk:[
      [1,'最后那段，差了几秒？','别算了。手给我，先起来。'],
      [1,'我耳机没声音了。','听我的，往灯那儿走。'],
      [3,'你还能跑吗？','能。你跑慢点，我就跟得上。'],
      [3,'跟住这点蓝光。','这次我保证不抢跑。']
    ]
  },
  '23-win':{
    title:'搭个顺风车',desc:'机械蛛趴在九锅的盾上，和云云碰了碰指尖。',extra:'小蛛',
    marks:[[.258,.398],[.746,.428],[.463,.606]],
    talk:[
      [2,'你的小蛛怎么趴我盾上了？','搭个顺风车。你俩都辛苦了。'],
      [2,'它刚才一直帮我补漏。','那是它在给你织安全带。'],
      [3,'别动，它在充电。','我这盾什么时候有这功能了？'],
      [2,'嘿，它也会击掌？','来，伸根手指就好。']
    ]
  },
  '23-loss':{
    title:'最后一格电',desc:'九锅撑着盾挡雨，云云用小蛛仅剩的电量发出求救。',extra:'小蛛',
    marks:[[.325,.368],[.607,.543],[.526,.75]],
    talk:[
      [3,'最后一格电，够发一次求救。','我挡着雨。把信号发出去。'],
      [2,'盾往这边偏点，行吗？','行，别让雨打着天线。'],
      [3,'信号太弱，得再等几秒。','慢慢来，手别抖。'],
      [3,'它闪了两下。再试一次！','好。把它收好，咱们走。']
    ]
  }
};
// Keep only the active party's two images decoded. No character
// mesh, WebGL readback, frame, watermark or result typography goes into the PNG.
const photoCache=new Map();
const photoPair=team=>team.slice().sort((a,b)=>a-b).join('');
const photoKey=(team,won)=>photoPair(team)+(won?'-win':'-loss');
function warmPhoto(won,team){
  const key=photoKey(team,won);
  const cached=photoCache.get(key);
  if(cached)return cached;
  const poster=new Image();
  poster.decoding='sync';poster.alt=POSTER_STORIES[key].desc;poster.draggable=false;
  const ready=ok=>{
    if(!ok&&photoCache.get(key)===poster)photoCache.delete(key);
    if(memoryShot?.plate===poster)memoryShot.ready(ok)
  };
  poster.onload=()=>ready(!!poster.naturalWidth);
  poster.onerror=()=>ready(false);
  photoCache.set(key,poster);
  poster.src=ART['poster-'+key];
  return poster
}
function preparePhotos(g){
  const pair=photoPair(g.team);
  for(const id of photoCache.keys())if(!id.startsWith(pair+'-'))photoCache.delete(id);
  // Defer the transfer until the combat UI is responsive. No network
  // dependency at spawn, during a checkpoint restart or on team swap.
  setTimeout(()=>{
    if(game!==g||!['play','pause','map'].includes(flow.state))return;
    warmPhoto(false,g.team);warmPhoto(true,g.team);
  },3600)
}
let memoryShot=null;
class MissionPhoto{
  constructor(g,won){
    this.team=g.team.slice();this.won=won;
    this.pair=photoPair(this.team);this.key=photoKey(this.team,won);
    this.scene=POSTER_STORIES[this.key];
    this.people=this.pair.split('').map(Number);
    this.names=this.people.map(h=>CREW[h].name);
    this.canvas=$('memory');this.viewer=$('posterViewer');
    this.reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.length=3.42;this.chapter=0;
    this.viewer.dataset.outcome=won?'win':'loss';
    write('posterTitle',this.scene.title);
    write('posterEdition',(won?'撤离成功':'行动失利')+'　/　'+this.names.join(' × '));
    this.targets=[...this.names,this.scene.extra,this.scene.other].filter(Boolean);
    for(let i=0;i<4;i++)show('story'+i,i<this.targets.length);
    for(const [j,name] of this.targets.entries())write('story'+j,name);
    this.canvas.setAttribute('aria-label',this.scene.desc);
    this.load();this.play(0)
  }
  load(){
    this.available=false;this.failed=false;
    $('saveMemory').disabled=true;
    $('watchMemory').setAttribute('aria-label','海报加载中');
    write('artStatus','海报加载中…');
    show('artStatus',true);show('posterZoom',false);show('memory',false);
    this.plate=warmPhoto(this.won,this.team);
    if(this.plate.complete&&this.plate.naturalWidth)this.ready(true)
  }
  ready(ok){
    if(ok&&this.available)return;
    this.available=ok;this.failed=!ok;
    $('saveMemory').disabled=!ok;
    if(!ok){
      write('artStatus','海报未载入，点此重试');
      $('watchMemory').setAttribute('aria-label','重新加载小队海报');
      return
    }
    const art=this.plate,c=this.canvas;
    c.width=art.naturalWidth;c.height=art.naturalHeight;
    c.getContext('2d',{alpha:false}).drawImage(art,0,0);
    show('memory',true);show('posterZoom',true);show('artStatus',false);
    $('watchMemory').setAttribute('aria-label','放大海报，点角色互动。'+this.scene.desc)
  }
  play(chapter=this.chapter,instant=false){
    this.chapter=chapter;
    const [first,a,b]=this.scene.talk[chapter];
    this.lines=[[first,a],[this.scene.reply??this.people.find(n=>n!==first),b]];
    for(const [i,[hero,line]] of this.lines.entries()){
      for(const prefix of ['line','dialogue']){
        const row=$(prefix+i),label=row.querySelector('b');
        label.textContent=CREW[hero]?.name??hero;label.style.color=CREW[hero]?.color??'#ffda93';
        row.querySelector('span').textContent=line
      }
    }
    for(let i=0;i<this.targets.length;i++)$('story'+i).setAttribute('aria-pressed',String(chapter===i+1));
    this.clock=0;this.phase=-1;
    this.draw(instant||this.reduce?this.length:0)
  }
  draw(t){
    this.time=t;this.done=t>=this.length-.001;
    const stage=this.done?2:t<1.43?0:1;
    if(this.phase===stage)return;
    this.phase=stage;
    for(let i=0;i<2;i++)for(const prefix of ['line','dialogue']){
      const el=$(prefix+i);
      el.classList.toggle('speaking',stage===i);
      el.classList.toggle('waiting',i>stage)
    }
  }
  advance(now){
    if(this.done||document.hidden)return;
    if(!this.clock||now<this.clock)this.clock=now;
    this.draw(Math.min(this.length,(now-this.clock)*.001))
  }
  open(){
    if(this.failed){this.load();return}
    if(!this.available||this.viewer.open)return;
    // The painted frame doubles as an immediate backing layer while a mobile
    // browser prepares the native long-pressable image for its first paint.
    $('posterArt').replaceChildren(this.canvas,this.plate);
    if(this.viewer.showModal)this.viewer.showModal();
    else this.viewer.setAttribute('open','');
    this.play();$('posterClose').focus({preventScroll:true})
  }
  close(){
    if(this.viewer.open){
      if(this.viewer.close)this.viewer.close();
      else this.viewer.removeAttribute('open')
    }
    if(this.canvas.parentElement===$('posterArt'))$('watchMemory').prepend(this.canvas);
    $('posterArt').replaceChildren()
  }
  touch(x,y){
    // The dialog follows the physical viewport, even on a phone held in portrait.
    const box=$('posterArt').getBoundingClientRect();
    const px=(x-box.left)/box.width,py=(y-box.top)/box.height;
    let target=0,best=Infinity;
    this.scene.marks.forEach(([a,b],i)=>{
      const d=(a-px)**2+(b-py)**2;
      if(d<best){target=i;best=d}
    });
    this.play(target+1)
  }
  save(){
    if(!this.available)return;
    // Keep user activation alive on mobile Safari. The lightbox also uses
    // the actual image element, so a long press works in browsers without download.
    const link=document.createElement('a');
    link.download='离岛行动-'+(this.won?'撤离成功':'行动失利')+'-'+this.names.join('-')+'-'+this.scene.title+'.png';
    link.href=this.canvas.toDataURL('image/png');
    (this.viewer.open?this.viewer:document.body).append(link);
    link.click();link.remove()
  }
}

;
// All controls are mapped through the same landscape coordinate system,
// including a portrait phone held with browser orientation lock enabled.
function xy(e){
  const x=e.clientX,y=e.clientY;
  return layout.rotated?{x:y,y:layout.h-x}:{x,y}
}
function logicalRect(el){
  const b=el.getBoundingClientRect();
  return layout.rotated?{x:b.top,y:layout.h-b.right,w:b.height,h:b.width}:{x:b.left,y:b.top,w:b.width,h:b.height}
}
const keys=new Set(),mouse={x:0,y:0,aim:false,down:false,tap:false},pads=['moves','aims'].map(id=>({id:null,el:$(id),x:0,y:0,n:0}));
let pendingAim=null,meleeTouch=null,skillStick=null;
function cancelSkill(){
  skillStick?.button.classList.remove('castingSkill');skillStick=null
}
function aimSkill(p){
  const s=skillStick,dx=p.x-s.x,dy=p.y-s.y,n=hyp(dx,dy);
  if(n<9){s.cancel=!!s.moved;s.point=null;return}
  s.moved=true;s.cancel=false;
  const a=Math.atan2(dy/view.sin,dx)-view.yaw,r=clamp(n/Math.max(61,layout.h*.173),.12,1);
  const range=(s.k===undefined?[10,4.6,1.2,8][game.actor.hero]:THROWABLES[s.k].reach)*r;
  s.point={x:game.p.x+Math.cos(a)*range,z:game.p.z+Math.sin(a)*range}
}
function setStick(a,p){
  const dx=p.x-a.cx,dy=p.y-a.cy,d=hyp(dx,dy);
  const f=Math.min(1,a.r/Math.max(.01,d));
  a.x=dx*f/a.r;a.y=dy*f/a.r;a.n=Math.min(1,d/a.r);
  a.el.querySelector('b').style.transform='translate('+dx*f+'px,'+dy*f+'px)';
  if(a===pads[1]&&a.n>.17)pendingAim=Math.atan2(a.y/view.sin,a.x)-view.yaw
}
function grab(a,p,e,anchor){
  if(a.id!==null)return;
  e.preventDefault();a.id=e.pointerId;mouse.aim=mouse.down=false;
  const b=logicalRect(a.el);a.r=b.w*.329;
  a.cx=b.x+b.w/2;a.cy=b.y+b.h/2;
  if(!anchor){
    const x=clamp(p.x,b.w*.551,layout.w-b.w*.55),y=clamp(p.y,b.h*.54,layout.h-b.h*.55);
    a.el.style.transform='translate('+(x-a.cx)+'px,'+(y-a.cy)+'px)';
    a.cx=x;a.cy=y
  }
  view.hudDirty=true;a.el.classList.add('active');$('arena').setPointerCapture(e.pointerId);setStick(a,p)
}
function drop(a){
  if(a.id!==null&&view)view.hudDirty=true;
  a.x=a.y=a.n=0;a.id=null;a.el.classList.remove('active');
  a.el.style.transform='';a.el.querySelector('b').style.transform=''
}
function resetInput(){
  cancelSkill();for(const a of pads)drop(a);
  mouse.aim=mouse.down=mouse.tap=false;pendingAim=null;meleeTouch=null;keys.clear()
}
function startSearch(item){
  const ok=game.rummage(item);
  if(!ok)return;
  // The search tap releases a still-moving thumb. Any new input on either
  // stick immediately gives control back, even during the opening motion.
  for(const p of pads)if(p.id!==null)setStick(p,{x:p.cx,y:p.cy});
  mouse.down=mouse.tap=false;meleeTouch=null;pendingAim=null
}
function action(ev,fn){
  if(flow.state!=='play')return;
  ev.stopPropagation();ev.preventDefault();fn()
}
$('arena').addEventListener('pointerdown',e=>{
  if(flow.state!=='play'||e.button!==0)return;
  const b=e.target.closest('button'),p=xy(e);
  if(b){
    if(b.id==='melee')action(e,()=>{meleeTouch=e.pointerId;$('arena').setPointerCapture(e.pointerId);game.strike()});
    if(b.id==='search')action(e,()=>startSearch());
    if(b.id==='partner')action(e,()=>game.swapLeader());
    if(b.id==='pulse'||b.hasAttribute('data-throw'))action(e,()=>{
      const k=b.dataset.throw===undefined?undefined:Number(b.dataset.throw);
      if(skillStick||(k===undefined?game.p.cd>0:!game.encounters.pouch[k]||game.encounters.cool>0))return;
      skillStick={...p,id:e.pointerId,seat:game.lead,moved:false,point:null,k,button:b};
      b.classList.add('castingSkill');$('arena').setPointerCapture(e.pointerId)
    });
    if(b.id==='reload')action(e,()=>game.reload());
    if(b.id==='primary'||b.id==='secondary')action(e,()=>game.change(b.id==='primary'?0:1));
    return
  }
  const stick=pads.find(a=>a.el.contains(e.target));
  if(stick){grab(stick,p,e,true);return}
  if(!game.search){
    for(const item of game.pickups){
      if((!game.inReach(item)&&!game.canWalkTo(item))||!view.caseVisible(item))continue;
      const pt=view.proj(item.x,item.z,.484);
      if(hyp(pt.x-p.x,pt.y-p.y)<Math.max(18,view.unit*.777)){action(e,()=>startSearch(item));return}
    }
  }
  if(e.pointerType==='mouse'){
    mouse.x=p.x;mouse.y=p.y;mouse.down=mouse.aim=mouse.tap=true;
    $('arena').setPointerCapture(e.pointerId);e.preventDefault();return
  }
  if(p.x<layout.w*.5)grab(pads[0],p,e,false);else grab(pads[1],p,e,false)
},{passive:false});
$('arena').addEventListener('pointermove',e=>{
  if(flow.state!=='play')return;
  const pad=pads.find(a=>a.id===e.pointerId),p=xy(e);
  if(skillStick?.id===e.pointerId){e.preventDefault();aimSkill(p);return}
  if(pad){e.preventDefault();setStick(pad,p)}
  else if(e.pointerType==='mouse'&&pads[1].id===null&&(mouse.down||(!e.target.closest('button')&&!e.target.closest('.joystick')))){
    mouse.x=p.x;mouse.y=p.y;mouse.aim=true
  }
},{passive:false});
function release(e){
  if(skillStick?.id===e.pointerId){
    const s=skillStick;
    if(e.type==='pointerup'&&flow.state==='play'&&s.seat===game.lead){
      aimSkill(xy(e));if(!s.cancel){
        if(s.k===undefined)game.pulse(s.point);
        else game.encounters.release(s.k,s.point)
      }
    }
    cancelSkill();return
  }
  if(e.pointerId===meleeTouch)meleeTouch=null;
  const a=pads.find(a=>a.id===e.pointerId);
  if(a)drop(a);
  else if(e.pointerType==='mouse')mouse.down=false;
  if(e.type==='pointercancel'){pendingAim=null;mouse.tap=false}
}
for(const n of ['pointerup','pointercancel','lostpointercapture'])$('arena').addEventListener(n,release);
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{
  if(e.cancelable)e.preventDefault()
},{passive:false});
document.addEventListener('keydown',e=>{
  const k=e.code;
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(flow.state==='log'){
    if(k==='Escape'||k==='KeyP'){e.preventDefault();closeLog()}
    return
  }
  if(flow.state==='end'&&$('posterViewer').open){
    if(k==='Escape'){e.preventDefault();memoryShot?.close()}
    return
  }
  if(flow.state==='end')return;
  if(['Space','ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Escape','Tab'].includes(k)&&k!=='Tab')e.preventDefault();
  if(e.repeat)return;
  if(k==='Escape'||k==='KeyP'){
    if(flow.state==='play')pauseGame();else if(flow.state==='pause')resume();else if(flow.state==='squad'&&rosterView?.solo)actorMode(false);else if(flow.state==='squad')home();else back();
    return
  }
  if(k==='KeyM'&&(flow.state==='play'||flow.state==='map')){flow.state==='map'?back():openPanel('map');return}
  if(k==='Enter'&&flow.state==='home'&&!document.activeElement.matches('button')){roster();return}
  if(k==='Enter'&&flow.state==='squad'&&!document.activeElement.matches('button')){startGame();return}
  if(flow.state!=='play')return;
  keys.add(k);
  if(k==='Space')game.pulse();
  if(k==='KeyE')startSearch();
  if(!skillStick&&(k==='KeyG'||k==='KeyT'))game.encounters.release(k==='KeyG'?0:1);
  if(k==='KeyF')game.swapLeader();
  if(k==='KeyV')game.strike();
  if(k==='KeyC')lensMode();
  if(k==='KeyR')game.reload();
  if(k==='KeyQ'||k==='Digit1'||k==='Digit2')game.change(k==='KeyQ'?1-game.slot:Number(k.slice(-1))-1);
});
document.addEventListener('keyup',e=>keys.delete(e.code));
function sampleInput(){
  const has=k=>keys.has(k)?1:0,move=pads[0],aim=pads[1];
  let x=has('KeyD')-has('KeyA'),y=has('KeyS')-has('KeyW');
  if(move.n>.085){x=move.x;y=move.y}
  y/=view.sin;
  const n=Math.max(1,hyp(x,y)),dx=x/n,dz=y/n;
  const o={x:dx*view.ca+dz*view.sa,z:dz*view.ca-dx*view.sa,aim:null,fire:false,assist:prefs.assist?2:0};
  const kx=has('ArrowRight')-has('ArrowLeft'),ky=has('ArrowDown')-has('ArrowUp');
  if(aim.n>.17||pendingAim!==null){o.aim=pendingAim??(Math.atan2(aim.y/view.sin,aim.x)-view.yaw);o.fire=true}
  else if(kx||ky){o.aim=Math.atan2(ky/view.sin,kx)-view.yaw;o.fire=true}
  else if(mouse.aim||mouse.tap){
    o.aim=view.mouseAngle(mouse.x,mouse.y,game.p);o.fire=mouse.down||mouse.tap;o.assist=prefs.assist?1:0
  }
  o.melee=meleeTouch!==null||keys.has('KeyV');
  mouse.tap=false;pendingAim=null;return o
}
function tap(id,fn){$(id).addEventListener('click',e=>{sfx.enable();fn(e);e.currentTarget.blur()})}
function handlers(){
  ['frag','firebomb'].forEach((id,k)=>tap(id,e=>{if(e.detail===0&&flow.state==='play'&&!skillStick)game.encounters.release(k)}));
  tap('search',e=>{if(e.detail===0&&flow.state==='play')startSearch()});
  tap('soloMode',()=>partySize(true));tap('duoMode',()=>partySize(false));
  tap('easyMode',()=>chooseMode('easy'));tap('realMode',()=>chooseMode('realistic'));
  tap('start',roster);tap('deploy',()=>startGame());
  for(let i=0;i<2;i++)tap('choose'+i,()=>pickLead(i));
  tap('inspectActor',inspectLead);tap('zoomActor',actorZoom);
  tap('crewBar',e=>{const b=e.target.closest('[data-hero]');if(b)selectCrew(+b.dataset.hero)});
  tap('turnActor',()=>actorTurn(!rosterView.turning));
  tap('otherActor',()=>pickLead(1-prefs.lead));
  tap('demoActions',e=>{const b=e.target.closest('[data-act]');if(b)demoPose(+b.dataset.act)});
  tap('editTeam',()=>openPanel('gear'));
  tap('kitOwner',e=>{const b=e.target.closest('[data-owner]');if(b)kitPicker(+b.dataset.owner)});
  tap('gear',()=>openPanel('gear'));tap('manual',()=>openPanel('guide'));
  tap('pg',()=>openPanel('gear'));tap('pm',()=>openPanel('map'));tap('ph',()=>openPanel('guide'));
  tap('minimap',()=>openPanel('map'));tap('mission',()=>openPanel('map'));tap('profile',lensMode);
  for(const [index,id] of ['taskPath','findAmmo','findMeds'].entries())tap(id,()=>{
    if(flow.state==='map')showDirections(game.pinSupply(index-1))
  });
  tap('mapLarge',e=>{
    if(flow.state!=='map')return;
    const rect=logicalRect($('mapLarge')),at=xy(e);
    const pos={x:(at.x-rect.x)*W/rect.w,z:(at.y-rect.y)*D/rect.h};
    let choice=null,radius=Math.min(7.5,Math.max(2.3,18*W/rect.w));
    for(const [point,item] of game.mapSupplies()){
      const d=dist(point,pos);
      if(!item.loose&&d<radius){radius=d;choice=item}
    }
    if(choice)showDirections(game.pinSupply(game.pin?.item===choice?-1:choice.kind,choice));
    else if(!game.realistic&&dist(game.goal,pos)<7)showDirections(game.pinSupply(-1))
  });
  // In portrait the whole landscape canvas is rotated, including the log.
  // Scroll along the visible long list, not the physical phone's Y axis.
  let dragLog=null;
  const entries=$('radioEntries');
  entries.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.pointerType==='mouse')return;
    dragLog={id:e.pointerId,top:entries.scrollTop,y:xy(e).y};
    entries.setPointerCapture(e.pointerId)
  });
  entries.addEventListener('pointermove',e=>{
    if(dragLog?.id===e.pointerId)entries.scrollTop=dragLog.top+dragLog.y-xy(e).y
  });
  entries.addEventListener('lostpointercapture',()=>{dragLog=null});
  tap('logOpen',readLog);tap('logEnd',readLog);tap('logReturn',closeLog);
  tap('pause',pauseGame);tap('resume',resume);tap('mapResume',resume);
  tap('applyGear',back);tap('resetGear',()=>saveParts([0,0,0]));
  tap('guidePlay',()=>{if(flow.back==='home')roster();else back()});
  tap('restart',()=>confirmExit(true));tap('returnHome',()=>confirmExit(false));
  tap('accept',()=>flow.reset?startGame():home());
  tap('again',()=>startGame(game?.status==='lost'?game.checkpoint:null));
  const openPoster=()=>{if(flow.state==='end')memoryShot?.open()};
  tap('playMemory',openPoster);tap('watchMemory',openPoster);
  tap('posterClose',()=>memoryShot?.close());
  tap('posterReplay',()=>memoryShot?.play(0));
  $('posterViewer').addEventListener('cancel',e=>{e.preventDefault();memoryShot?.close()});
  $('posterViewer').addEventListener('click',e=>{if(e.target===$('posterViewer'))memoryShot?.close()});
  $('posterArt').addEventListener('click',e=>memoryShot?.touch(e.clientX,e.clientY));
  for(let i=0;i<4;i++)tap('story'+i,()=>memoryShot?.play(i+1));
  for(const id of ['saveMemory','posterDownload'])tap(id,()=>{if(flow.state==='end')memoryShot?.save()});
  tap('endHome',home);tap('endGuns',()=>{home();openPanel('gear')});
  tap('inventory',e=>{const b=e.target.closest('[data-pick]');if(b){chosen=Number(b.dataset.pick);inventory()}});
  tap('attachments',e=>{const b=e.target.closest('[data-part]');if(!b)return;const arr=[...buildsOf(owner)[chosen]];arr[+b.dataset.part]=+b.dataset.mod;saveParts(arr)});
  tap('loadout',e=>{const b=e.target.closest('[data-slot]');if(b)chooseSlot(+b.dataset.slot)});
  tap('options',e=>{
    const key=e.target.closest('button')?.dataset.pref;if(!key)return;
    prefs[key]=['quality','light','score'].includes(key)?(prefs[key]+1)%3:!prefs[key];
    persist();optionsHUD();if(key==='quality'||key==='light')resize()
  });
  document.querySelectorAll('.back').forEach(b=>b.onclick=back);
  document.querySelectorAll('.fullscreen').forEach(b=>b.onclick=toggleFull);
  document.querySelectorAll('.music').forEach(b=>b.onclick=()=>{
    prefs.sound=!prefs.sound;sfx.mute(!prefs.sound);if(prefs.sound)sfx.play('pick',1.12,.47);toolLabels();persist()
  });
  ['pulse','reload','primary','secondary','melee','partner'].forEach((id,i)=>tap(id,e=>{
    if(e.detail===0&&flow.state==='play'){if(i===0)game.pulse();else if(i===1)game.reload();else if(i===4)game.strike();else if(i===5)game.swapLeader();else game.change(i-2)}
  }));
  window.addEventListener('blur',()=>{resetInput();if(flow.state==='play')pauseGame()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){resetInput();if(flow.state==='play')pauseGame();sfx.stop()}});
  window.addEventListener('resize',resize);document.addEventListener('fullscreenchange',()=>{resize();toolLabels()})
}

;
const operation={channel:'harbor',title:'封关之夜',line:'丧尸清道夫，准许登岛。完成任务，活着回来！'};
// Radio beats live on the mission clock and never affect movement, the
// simulation seed or task completion. Only the current exchange can play
// live. Older lines remain in the log even if a fight shut the radio out.
const CHANNEL={
  harbor:{
    embark:['肉小圆，听！海上还有人。','船长，再撑一会儿。','没灯就得撞礁，得赶紧。','岸台断了，得从货场接线。'],
    answer:['肉小圆，你也看见了？','两下。他们看到灯了。','行，这趟没白来。','收到灯号，两短。'],
    return:['等着，我们去找你。','别出声，等我们。','收到了，先把门堵上。','信号断在医院那边。'],
    chart:['肉小圆，来，闻闻这条相机带。','拘留室……他还活着。','警察把人带走，没收相机？','签字的警员也来过急诊。'],
    shadows:['肉小圆在往后退。','听，有铁链在地上拖。','那动静……像船锚。','值班室的灯在闪。'],
    clear:['菜菜，跟着肉小圆。','你护好相机，我断后。','靠着我走，我的盾还扛得住。','存储卡先收好，别沾水。'],
    rescued:'菜菜和影像已接回。末班船平安靠岸。'
  }
};
class FieldRadio{
  constructor(g,story){
    this.script=CHANNEL[story.channel];this.pending=[];this.current=null;this.remaining=0;
    this.last=0;this.until=0;this.entries=[];
    if(g.checkpoint?.log){
      this.entries=g.checkpoint.log.map(u=>({...u}));
      this.until=1.25;
      if(g.witness)this.add(g,'重新集结','菜菜','相机在。走吧，我跟得上。');
      else this.add(g,'重新集结','指挥部',g.order+'。')
    }else{
      this.add(g,'登岛许可','指挥部',story.line,false);
      if(g.stage===0){
        this.add(g,'封关之夜','指挥部','零点封关。全岛封锁，岸台失联。',false);
        this.add(g,'登陆点','指挥部','末班船困在礁外。先点亮灯塔。');
        this.speak(g,'登陆点','embark');
        this.until=1.8
      }
    }
  }
  add(g,scene,who,words,live=true){
    const line={scene,who,words,stamp:g.elapsed,stage:g.stage};
    this.entries.push(line);if(live)this.pending.push(line)
  }
  speak(g,scene,key,second=false){
    const op=second&&g.mate&&onFoot(g.mate.p)?g.mate:g.actor;
    this.add(g,scene,op.meta.name,this.script[key][op.hero])
  }
  cut(g,delay=0){
    this.until=g.time+delay;this.current=null;this.pending.length=0
  }
  observe(e,g){
    switch(e.type){
      case 'wave':case 'alarm':case 'damage':case 'sob':case 'wake':
        this.until=Math.max(this.until,g.time+(e.type==='wave'?4.5:2.6));break;
      case 'shot':case 'throw':case 'swing':case 'dash':case 'block':
        this.until=Math.max(this.until,g.time+1.06);break;
      case 'opened':
        this.cut(g,1.81);
        if(e.id===0){
          this.add(g,'灯塔复明','海面','返航的渡轮闪了两下灯。');
          this.speak(g,'灯塔复明','answer',true)
        }else{
          this.add(g,'接通电台','船长','看见航道了。我们正在进港。');
          this.add(g,'接通电台','陌生男声','我是菜菜……我拍到了第一例。');
          this.add(g,'接通电台','菜菜','我把照片藏在了医院……');
          this.speak(g,'接通电台','return')
        }
        break;
      case 'record':
        this.cut(g,1.41);
        this.add(g,'医院留观单','急诊记录','00:03　巡逻艇送来的病人咬伤了接船的警员。警员拒绝留观。',false);
        this.add(g,'医院留观单','照片背面','“我拍到了船上的事。要是联系不上我，把照片交给救援队。——菜菜”',false);
        this.add(g,'拘留记录','值班护士','00:09　摄影师菜菜因越过警戒线拍摄，被带往海港警察局。',false);
        this.add(g,'拘留记录','指挥部','接船的警员被咬了。他没留观。');
        this.speak(g,'拘留记录','chart',true);
        break;
      case 'freed':
        this.cut(g);
        this.add(g,'拘留室','菜菜','押我回来的警察都变了。快走！',false);
        this.add(g,'拘留室','菜菜','别担心，我会用闪光灯。每分钟只能闪一次。',false);break;
      case 'anchor':
        this.add(g,'警局广场','菜菜','拖着船锚的，就是当时接船的警察！',false);break;
      case 'anchorDown':
        this.cut(g,1.68);
        this.add(g,'警局广场','菜菜','相机没坏。那一口，全拍下来了。');
        this.speak(g,'警局广场','clear');
        this.add(g,'警局广场','椰子号','护送摄影师到停机坪。',false);break;
      case 'flash':
        this.add(g,'护送','菜菜','闪光灯争取了几秒，快走！',false);break;
      case 'end':
        this.cut(g);
        if(e.won){
          this.add(g,'撤离','菜菜','病人下艇、警员被咬、回局发病的时间都对上了。照片交给你们。',false);
          this.add(g,'撤离','船长','最后一个乘客下船了。谢谢你们。',false)
        }
        this.add(g,e.won?'撤离':'失联','指挥部',e.won?this.script.rescued:this.loss(g),false);break
    }
    if(g.checkpoint&&['opened','record','anchorDown'].includes(e.type))
      g.checkpoint.log=this.entries.map(u=>({...u}))
  }
  loss(g){
    if(g.failure==='witness')return '菜菜没能撤出。救援失败。';
    return g.stage===0?'船还在等灯。清道夫，收到请回答。':
      g.stage===1?'灯亮了，岸台还没信号。能听见吗？':
      g.cai.free?'护送组失联。椰子号，继续搜索。':'摄影师还在等救援。清道夫，收到请回答。'
  }
  busy(g){
    if(g.status!=='play'||g.boss||g.cai.flash>0||g.cai.hit>0||g.search||g.inside||g.onSite||g.room||g.rescue||g.quiet<.86)return true;
    if(g.squad.some(op=>op.p.hp<=0||op.p.immune>0||op.swing>0||op.dash||op.toss))return true;
    for(const e of g.enemies){
      if(e.hp<=0||e.sleep)continue;
      const x=e.x-g.p.x,z=e.z-g.p.z;
      if(x*x+z*z<(e.charge>0?144:42.25)&&g.island.sight(g.p,e))return true
    }
    return false
  }
  read(g,free){
    const dt=Math.max(0,Math.min(.2,g.time-this.last));this.last=g.time;
    if(g.stage===2&&!this.shadow&&g.leg===1&&g.p.x>208&&!g.room){
      this.shadow=true;
      this.speak(g,'海港警察局','shadows',true)
    }
    if(!this.current&&!this.pending.length)return null;
    if(!free||g.time<this.until||this.busy(g))return null;
    if(!this.current){
      this.current=this.pending.shift();
      this.remaining=1.31+this.current.words.length*.129;
      if(['指挥部','陌生男声','船长'].includes(this.current.who))sfx.play('radio',1.09,.41)
    }
    this.remaining-=dt;
    if(this.remaining<=0){
      this.current=null;this.until=g.time+.34
    }
    return this.current
  }
}
function radioHUD(g,conflict){
  const visible=flow.state==='play'&&!conflict&&$('onboard').hidden&&$('supplyNote').hidden&&$('toast').hidden&&
    !mouse.down&&!pads[1].n&&!skillStick;
  const line=g.radio?.read(g,visible);
  if(line){
    write('voiceName',line.who);write('voiceLine',line.words);
    $('radioLine').classList.toggle('distant',line.who==='海面')
  }
  show('radioLine',!!line)
}
function readLog(){
  if(!['pause','end'].includes(flow.state)||!game?.radio)return;
  flow.back=flow.state;state('log');
  const list=$('radioEntries');list.replaceChildren();
  let title='';
  for(const e of game.radio.entries){
    if(title!==e.scene){
      title=e.scene;
      const h=document.createElement('h3');h.textContent=title;list.append(h)
    }
    const row=document.createElement('p');
    for(const [tag,text] of [['time',format(e.stamp)],['b',e.who],['span',e.words]]){
      const a=document.createElement(tag);a.textContent=text;row.append(a)
    }
    list.append(row)
  }
  list.scrollTop=list.scrollHeight;
  write('logReturnText',flow.back==='end'?'返回结算':'返回暂停')
}
function closeLog(){
  if(flow.state!=='log')return;
  state(flow.back==='end'?'end':'pause')
}

const layout={w:0,h:0,s:1,rotated:false},frame=$('frame');
const flow={state:'home',back:null,retried:false,reset:false,note:0,foundUntil:0,mapAt:0,finish:0,acc:0,last:0};
const sfx=new Sounds(),effects=new Effects();
let game=null,view=null;
const panels={log:'fieldLog',home:'home',squad:'squadScreen',gear:'arsenal',map:'mapScreen',guide:'guide',pause:'pauseScreen',end:'result',confirm:'confirm',loading:'loading',error:'error'};
function state(name){
  resetInput();
  if(flow.state==='end'&&name!=='end'&&name!=='log'){memoryShot?.close();memoryShot=null}
  if(name!=='play'&&name!=='depart')sfx.stop();
  flow.state=name;frame.dataset.state=name;flow.acc=0;flow.last=0;
  for(const [k,id] of Object.entries(panels))show(id,k===name||(name==='loading'&&k==='home'));
  show('arena',!!game&&['play','depart','pause','map','end','confirm'].includes(name));
  if(document.activeElement?.matches('button'))document.activeElement.blur()
}
function fail(err){
  console.error(err);state('error');
  write('reason','请检查网络连接，并用支持 WebGL 的新版 Safari、Chrome 或 Edge 打开。'+(err?.message?'（'+err.message.slice(0,110)+'）':''))
}
function resize(){
  const w=Math.max(innerWidth,innerHeight),h=Math.min(innerWidth,innerHeight);
  const s=Math.min(w/1024,h/720),rotated=innerWidth<innerHeight;
  Object.assign(layout,{w,h,s,rotated});
  frame.style.width=w+'px';frame.style.height=h+'px';
  frame.style.transform=rotated?'translateX('+h+'px) rotate(90deg)':'none';
  document.documentElement.style.fontSize=16*s+'px';
  frame.classList.toggle('compact',w/h<1.53);
  frame.style.setProperty('--landH',h+'px');frame.classList.toggle('shortResult',h<366);
  frame.classList.toggle('touch',navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches);
  effects.resize(w,h,devicePixelRatio);
  resetInput();
  if(view){
    view.resize(w,h,devicePixelRatio,prefs.quality);
    // Resizing clears both backing stores. WebKit can temporarily suspend
    // animation frames around orientation, scene and split-view changes.
    // Redraw now, without advancing the simulation or dropping the map pin.
    if(game){
      flow.mapAt=0;
      if(flow.state==='play')renderGame(0);
      else if(flow.state!=='end'){
        view.draw(game,0,flow.finish,prefs);effects.draw(view,game,0,flow.state==='depart');
        if(flow.state==='map')mapDraw($('mapLarge'),game,true)
      }
    }
  }
  if(flow.state==='gear')bench?.draw();
  if(flow.state==='squad')rosterView?.draw(performance.now(),true)
}
function toolLabels(){
  document.querySelectorAll('.music').forEach(b=>{
    b.innerHTML=ic(prefs.sound?'volume':'volume-off');
    b.title=prefs.sound?'关闭音效':'开启音效';b.setAttribute('aria-label',b.title)
  });
  document.querySelectorAll('.fullscreen').forEach(b=>{
    const full=document.fullscreenElement||document.webkitFullscreenElement;
    b.hidden=!(document.fullscreenEnabled||document.webkitFullscreenEnabled);
    b.innerHTML=ic(full?'minimize':'maximize');b.title=full?'退出全屏':'进入全屏';b.setAttribute('aria-label',b.title)
  })
}
async function toggleFull(){
  try{
    if(document.fullscreenElement||document.webkitFullscreenElement){
      if(document.exitFullscreen)await document.exitFullscreen();else document.webkitExitFullscreen()
    }else{
      if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen({navigationUI:'hide'});
      else document.documentElement.webkitRequestFullscreen?.()
    }
    toolLabels();resize()
  }catch{toolLabels()}
}
async function startGame(checkpoint=null){
  if(flow.state==='loading')return;
  const fromSquad=flow.state==='squad';
  write('loadingText','正在进入海港');state('loading');sfx.enable();ldAudio(sfx);flow.retried=!!checkpoint;
  try{
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    const team=checkpoint?.team??(prefs.solo?[prefs.team[prefs.lead]]:teamOf(prefs.team));
    try{await getPortraits([...team,5],'正在进入海港')}
    catch(err){
      if(!fromSquad)throw err;
      state('squad');updateRoster();
      $('deploy').innerHTML='加载失败，点此重试 '+ic('reload');
      $('deploy').setAttribute('aria-label','小队加载失败，重新出发');
      return
    }
    const kits=team.map(gearOf);
    const g=new Mission(kits[0],0,Math.floor(100000*Math.random())+1,checkpoint,{lead:prefs.lead,team,kits,mode:prefs.mode});
    frame.classList.toggle('unaccompanied',g.solo);
    frame.classList.toggle('realistic',g.realistic);
    $('mission').setAttribute('aria-label',g.realistic?'查看当前任务和地标线索':'打开行动地图，查看任务路线');
    if(!view)view=new WorldView($('world'),g.realistic);
    view.resize(layout.w,layout.h,devicePixelRatio,prefs.quality);view.start(g);
    g.radio=new FieldRadio(g,operation);
    g.beginKills=g.stats.kills;game=g;flow.finish=0;flow.mapAt=0;flow.note=0;effects.clear();
    equipHUD();flow.foundUntil=0;show('supplyNote',false);show('toast',false);
    $('onboard').innerHTML=frame.classList.contains('touch')?'<b>左手</b> 移动　<b>右手</b> 射击　<b>拖动技能</b> 选点':'<b>WASD</b> 移动　 <b>按住左键</b> 射击　 '+(g.solo?'':'<b>F</b> 换人　')+'<b>V</b> 近战';
    enterField();
    preparePhotos(g);
  }catch(err){fail(err)}
}
function enterField(){
    state('play');renderGame(.016);flow.last=0;if(document.hidden)pauseGame();
    if(flow.state==='play')sfx.play('clack',.901,.9)
}
function home(){game=null;sfx.mission=null;flow.finish=0;flow.back=null;state('home')}
function pauseGame(){
  if(!game||flow.state!=='play')return;
  state('pause');optionsHUD()
}
function resume(){
  if(!game)return;
  flow.back=null;state('play');flow.mapAt=0;equipHUD();sfx.enable();
  if(view)renderGame(.001)
}
function back(){
  if(flow.state==='squad'&&rosterView?.solo){actorMode(false);return}
  if(!['squad','guide','gear','map','confirm'].includes(flow.state))return;
  if(flow.back==='play')resume();
  else if(flow.back==='pause'){state('pause');optionsHUD()}
  else if(flow.back==='squad')roster();
  else home()
}
function confirmExit(reset){flow.back='pause';flow.reset=reset;state('confirm');write('confirmTitle',reset?'从起点重新开始？':'退出本局，返回首页？')}
function openPanel(k){
  flow.back=flow.state;
  state(k);
  if(k==='gear'){
    owner=flow.back==='pause'?game.actor.hero:prefs.team[prefs.lead];
    chosen=pairOf(owner)[flow.back==='pause'?game.slot:0];
    try{inventory()}catch(err){fail(err)}
  }else if(k==='map'){
    showDirections()
  }else if(k==='guide'){
    const solo=game?.solo??prefs.solo;
    write('buddyHelp',solo?'单人倒地即失利。选 ROY 出发时肉小圆同行。':'点头像换人。队友只打画面内的近敌，倒地后靠近 '+RESCUE_SECONDS+' 秒救援。');
    write('buddyHint',solo?'单人':'换人');write('buddyKey',solo?'':'F');
    write('guideMission',(game?.realistic??(prefs.mode==='realistic')?'写实模式（推荐）点顶部任务看线索，自己找路。到场后进圈停留，离圈暂停。':'简易模式沿金色箭头前进。')+'灯塔修好后接通电台，跟进求救信号。血量降至 60 自动用血包。');
    $('guidePlay').innerHTML=(flow.back==='home'?'开始行动':'返回')+ic('chevrons-right');
    document.querySelector('#guide .heroimg').style.backgroundImage='url("'+opArt[game?.actor.hero??prefs.team[prefs.lead]]+'")'
  }
}
function processEvents(){
  for(const e of game.events){
    game.radio?.observe(e,game);
    sfx.event(e,game);view.event(e,game);effects.event(e,game,view);
    if(e.type==='switch'){cancelSkill();equipHUD();flow.mapAt=0}
    if(e.type==='threshold')flow.mapAt=0
    if(e.type==='end'){ldAward(game,e.won);flow.finish=.001;warmPhoto(e.won,game.team);state('depart')}
  }
  game.events.length=0
}
function renderGame(dt){
  const end=flow.state==='depart',won=game.status==='won';
  view.draw(game,dt,end&&won?flow.finish:0,prefs);
  effects.draw(view,game,dt,end);statsHUD(game)
}
function loop(stamp){
  if(flow.state==='end'&&memoryShot){try{memoryShot.advance(stamp)}catch(err){fail(err)}}
  if(flow.state==='squad'&&rosterView?.solo)rosterView.draw(stamp);
  if(flow.state==='play'||flow.state==='depart'){
    try{
      const dt=flow.last?Math.min(.05,Math.max(0,(stamp-flow.last)/1000)):.016;
      flow.last=stamp;
      if(flow.state==='play'){
        sfx.ambient(game);
        flow.acc+=dt;
        while(flow.acc>=1/60&&flow.state==='play'){
          game.tick(1/60,sampleInput());flow.acc-=1/60;processEvents()
        }
        if(prefs.quality===1&&game.time>1.5){
          view.fps=lerp(view.fps,dt,.035);
          if(view.fps>.032&&view.adapt>.73&&view.base*view.adapt>1.005){view.adapt-=.094;view.resolution();view.fps=.018}
          else if(view.fps<.0171&&view.adapt<.99){view.adapt=Math.min(1,view.adapt+.047);view.resolution();view.fps=.023}
        }
      }else{
        flow.finish+=dt;
        if(flow.finish>(game.status==='won'?2.59:.41)){
          endScreen(game,game.status==='won');state('end')
        }
      }
      if(flow.state==='play'||flow.state==='depart')renderGame(dt)
    }catch(err){fail(err)}
  }
  requestAnimationFrame(loop)
}
function boot(){
  // The manual and results are rendered with the same rigs as the roster.
  portrait($('profile').querySelector('.avatar'),prefs.team[prefs.lead]);
  sfx.active=prefs.sound;
  handlers();resize();toolLabels();state('home');
  ldSetup();
  $('soundRetry').onclick=()=>{sfx.enable();ldAudio(sfx)};
  window.ldReady();
  $('world').addEventListener('webglcontextlost',e=>{
    e.preventDefault();pauseGame()
  });
  $('world').addEventListener('webglcontextrestored',()=>{
    if(game&&view)renderGame(.01)
  });
  requestAnimationFrame(loop)
}
if(!ldWallet?.beta)ldGateFail('测试钱包暂不可用，请重新加载。');else boot();
