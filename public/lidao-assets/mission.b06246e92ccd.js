'use strict';
const ART={"night":"/lidao-assets/night.054e5f3fe8bb.webp","series":"/lidao-assets/series.977d04ee485b.webp","roy-user-views":"/lidao-assets/roy-user-views.2d7878379568.webp","liu-views":"/lidao-assets/liu-views.bb134bf834ee.webp","jiu-views":"/lidao-assets/jiu-views.3b813a19f0e1.webp","yun-views":"/lidao-assets/yun-views.46caf61d88e3.webp","infected":"/lidao-assets/infected.a7eee6498e25.webp","roy":"/lidao-assets/roy.7a6fd1daae3b.webp","liu":"/lidao-assets/liu.58139f06ca54.webp","jiu":"/lidao-assets/jiu.5746bdea724f.webp","yun":"/lidao-assets/yun.9a983f3cbeca.webp","xiaoyuan":"/lidao-assets/xiaoyuan.e99412f6899c.webp","cai":"/lidao-assets/cai.2fa46da13114.webp","yue":"/lidao-assets/yue.844ec284d6b8.webp","op-roy":"/lidao-assets/op-roy.372b35ef34f2.webp","op-liu":"/lidao-assets/op-liu.7bd16db503a2.webp","op-jiu":"/lidao-assets/op-jiu.f5ed1af95463.webp","op-yun":"/lidao-assets/op-yun.efd50182fd21.webp","op-yue":"/lidao-assets/op-yue.d28d715ba369.webp","poster-01-win":"/lidao-assets/poster-01-win.b5eeb193d0ef.webp","poster-01-loss":"/lidao-assets/poster-01-loss.3aa6b6579b34.webp","poster-02-win":"/lidao-assets/poster-02-win.1a85999a59b7.webp","poster-02-loss":"/lidao-assets/poster-02-loss.fd924b042c37.webp","poster-03-win":"/lidao-assets/poster-03-win.dd4dc4d5bb13.webp","poster-03-loss":"/lidao-assets/poster-03-loss.8fef457f076a.webp","poster-12-win":"/lidao-assets/poster-12-win.1fd3215e015b.webp","poster-12-loss":"/lidao-assets/poster-12-loss.75b09e9c2e56.webp","poster-13-win":"/lidao-assets/poster-13-win.5e7f017db371.webp","poster-13-loss":"/lidao-assets/poster-13-loss.9939b1498ee7.webp","poster-23-win":"/lidao-assets/poster-23-win.6ac61dfca8da.webp","poster-23-loss":"/lidao-assets/poster-23-loss.8e54d3cf8a15.webp","poster-04-win":"/lidao-assets/poster-04-win.24809b4544c0.webp","poster-04-loss":"/lidao-assets/poster-04-loss.cfffdb37828b.webp","poster-14-win":"/lidao-assets/poster-14-win.56024f8e425b.webp","poster-14-loss":"/lidao-assets/poster-14-loss.a2bcae4fcb57.webp","poster-24-win":"/lidao-assets/poster-24-win.590804f0fec4.webp","poster-24-loss":"/lidao-assets/poster-24-loss.fdad5f7bc4ef.webp","poster-34-win":"/lidao-assets/poster-34-win.3fd17da8a43c.webp","poster-34-loss":"/lidao-assets/poster-34-loss.576e3309da6f.webp","poster-0-win":"/lidao-assets/poster-0-win.12d880c74375.webp","poster-0-loss":"/lidao-assets/poster-0-loss.d8d2d449783b.webp","poster-1-win":"/lidao-assets/poster-1-win.0cc20229fa3f.webp","poster-1-loss":"/lidao-assets/poster-1-loss.a8efc2caa039.webp","poster-2-win":"/lidao-assets/poster-2-win.66a2514b0113.webp","poster-2-loss":"/lidao-assets/poster-2-loss.639fc3871003.webp","poster-3-win":"/lidao-assets/poster-3-win.0e6dbe66b385.webp","poster-3-loss":"/lidao-assets/poster-3-loss.13c28a92d794.webp","poster-4-win":"/lidao-assets/poster-4-win.4499227a2039.webp","poster-4-loss":"/lidao-assets/poster-4-loss.d6040de1945e.webp","royFace":"/lidao-assets/royFace.7440bc9d7b59.webp","royCap":"/lidao-assets/royCap.bf35932326d9.webp","liuFace":"/lidao-assets/liuFace.9aa23a75e218.webp","liuCap":"/lidao-assets/liuCap.4fc850ace9d1.webp","jiuFace":"/lidao-assets/jiuFace.457c3915ad4d.webp","jiuCap":"/lidao-assets/jiuCap.393322f1532b.webp","yunFace":"/lidao-assets/yunFace.5ae9e7bb9680.webp","yunCap":"/lidao-assets/yunCap.8edd6ce57bb7.webp","dogFace":"/lidao-assets/dogFace.52ac21926ebb.webp","dogCap":"/lidao-assets/dogCap.bcc9ddbfbedf.webp","caiFace":"/lidao-assets/caiFace.c49e371927ba.webp","caiCap":"/lidao-assets/caiCap.0549e3b07273.webp","yueFace":"/lidao-assets/yueFace.71ee08e43533.webp","yueCap":"/lidao-assets/yueCap.f52ec99a3f07.webp"}, AUDIO_URLS=["/lidao-assets/action.dca4c6f87a2b.m4a","/lidao-assets/world.4a7b08fb5aa1.m4a","/lidao-assets/rain.5320bc9b28d8.m4a","/lidao-assets/supply.979540bddf4a.m4a","/lidao-assets/bark.df43dd5cc2bc.wav","/lidao-assets/encounters.a6a0c392acff.m4a","/lidao-assets/score-explore.151043fa4d9e.mp3","/lidao-assets/score-horde.662819366bd9.mp3","/lidao-assets/score-anchor.b98210ab275b.mp3"], RIG_URLS={"inflate":"/lidao-assets/inflate.24d7af8c9e2e.js","royRig":"/lidao-assets/royRig.01f7f66681e0.bin","liuRig":"/lidao-assets/liuRig.263b3f506c7c.bin","jiuRig":"/lidao-assets/jiuRig.a4df827d9047.bin","yunRig":"/lidao-assets/yunRig.b3e82436071d.bin","dogRig":"/lidao-assets/dogRig.260727245f5b.bin","caiRig":"/lidao-assets/caiRig.3c1e9e3fc97f.bin","yueRig":"/lidao-assets/yueRig.3cae1eb40264.bin","dog":"/lidao-assets/pup.50a039d2244e.json"};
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
  write('betaCoins',amount);write('funds',amount+' 金币');
  if(quote)priceView();
  write('pauseBalance',amount+' 金币');
  if(flow.state!=='pause'||!game)return;
  const bought=game.extraPack,full=game.meds>=AID_CAP;
  $('packOffer').disabled=!!bought||full||amount<60;
  write('packLabel',bought?'本局已补给':full?'血包已满':amount<60?'血包需 60 金币':'血包 +1 · 60 金币');
}
function ldAward(g,won){return settleMission(g,won)}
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
// Start the existing sound banks on demand. The squad only needs the
// selection sound and exploration loop. Reuse both at deployment.
function ldAudio(sound,squadOnly=false){
  if(!sound.a||!sound.active)return;
  sound.pending??=new Set();
  AUDIO_URLS.forEach(async(url,n)=>{
    if(squadOnly==='home'&&n!==6)return;
    if(squadOnly&&n!==0&&!(n===6&&prefs.score))return;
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
  const group=teamRigs(team);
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
  if(o.library){
    add('stacks',-hw+.91,1.014,1.12,4.76,1.91);
    add('readingSteps',4.634,.19,5.43,3.79,1.69);
    add('readingDesk',-3.913,3.61,3.46,1.22,1.02);
    add('study',5.268,3.77,3.68,1.19,.82)
  }else if(v===0){ // Produce stand, register, drinks cooler, rear provisions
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
// Fictional businesses. Their street signs are also the field guide for
// people following a witness' story rather than a route marker.
const MERCHANTS=[
 ['阿梅清补凉','长堤路西口','cool'],['椰城冲浪社','长堤路中段'],['骑楼便利店','长堤路东口'],
 ['南洋老爸茶','中山路西口','tea'],['华侨旅店','中山路中段'],['椰子鸡饭铺','中山路东口'],
 ['图书馆','西北海滨'],['榕树老爸茶','得胜沙路北口','tea'],
 ['渔市便利店','医院以北'],['水巷口老爸茶','警局西北','tea'],
 ['白沙修船铺','医院东北'],null,['海甸清补凉','码头最北边','cool'],
 ['阿婆老爸茶','新华北路西口','tea'],['南街杂货铺','新华北路中段'],['椰岛板行','新华北路东口'],
 ['阿旺清补凉','医院以南','cool'],['椰林旅店','警局西南'],['渡口便利店','警局正北'],
 null,[null,'货场西北'],[null,'货场北端'],[null,'货场中段'],[null,'货场东北'],[null,'货场西南'],[null,'电台西北']
];
for(const [i,store] of SHOPS.entries()){
  const [name,direction,menu]=MERCHANTS[i]||[];
  if(name)store.name=name;
  store.direction=direction;store.menu=menu;
  if(store.name==='图书馆'){store.library=true;store.h=5.48}
  if(store.x<LOCKS[0].x&&store.z>28&&store.z<58)store.zhongshan=true;
  planShop(store)
}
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
    this.indexSolids(this.footprints.flatMap(o=>o.parts||[o]).filter(o=>!this.cellOpen||o.detail!=='cellDoor'));
    const flag=GOALS[Math.min(2,stage)];this.fill(this.route,flag.x,flag.z);
  }
  // The harbour officer occupies more than one tile and cannot use doors.
  // Build movement, sight and pathfinding from the same obstacle list.
  indexSolids(solids,clearance=.49){
    this.solid=solids;
    this.grid=new Uint8Array(W*D);this.buckets=Array.from({length:BUCKET_X*BUCKET_Z},()=>[]);
    for(const o of this.solid){
      for(let z=Math.max(0,Math.floor((o.t-1)/8));z<=Math.min(BUCKET_Z-1,Math.floor((o.b+1)/8));z++)
      for(let x=Math.max(0,Math.floor((o.l-1)/8));x<=Math.min(BUCKET_X-1,Math.floor((o.r+1)/8));x++)
        this.buckets[z*BUCKET_X+x].push(o);
      for(let z=Math.max(0,Math.ceil(o.t-clearance-.5));z<=Math.min(D-1,Math.floor(o.b+clearance-.5));z++)
      for(let x=Math.max(0,Math.ceil(o.l-clearance-.5));x<=Math.min(W-1,Math.floor(o.r+clearance-.5));x++)
        this.grid[z*W+x]=1;
    }
    const edge=Math.ceil(.75+clearance-.5);
    for(let i=0;i<W*D;i++)if(i%W<edge||i%W>=W-edge||i<W*edge||i>=W*(D-edge))this.grid[i]=1;
    this.queue=new Int32Array(W*D);this.chase=new Uint16Array(W*D);this.route=new Uint16Array(W*D);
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
 {hp:ARMS[3].damage*20,r:.38,speed:ARMS[3].speed*1.1,hit:100,reach:1.23,wind:.42},
 {hp:22100,soloHp:14400,r:.889,speed:2.56,hit:26,reach:2.85,wind:.85}
];
const CD=18, RESCUE_SECONDS=5, LAST_STAND=30, LAST_STAND_COOLDOWN=5*60, SHIELD={time:10,armor:10};
// Playable hero IDs are permanent storage keys. The dog and witness keep
// their own rig IDs in portraits.js, independent of the squad and kit slots.
const MEDIC=4;
const MEDKIT=Object.freeze({reach:9,hold:.65,cd:26,burst:14,step:5,selfBurst:10,selfStep:4,ticks:4,rescue:3});
const DASH_CHARGE=Object.freeze({cd:18,fuse:1.8,radius:3.6,core:154,edge:54});
// Only Liu stays on his feet at zero health. Timers use simulation time.
function onFoot(p){return !!p&&(p.hp>0||p.lastStand>0)}
const CREW=[
 {name:'ROY',height:178,branch:'侦察',role:'侦察 · 驯犬',skill:'吠叫诱敌',passive:'危险嗅觉',icon:'paw',trait:'radar',melee:'消防斧',cd:CD,color:'#69ffe2',default:[0,3],intro:'肉小圆跑到指定位置吠叫，吸引普通丧尸和跑尸 5 秒。',perk:'肉小圆跟在身边时，能嗅出补给箱附近的伏击。'},
 {name:'刘锅',height:186,branch:'突击',role:'突击 · 破围',skill:'爆破冲锋',passive:'不屈不挠',icon:'chevrons-right',trait:'activity-heartbeat',melee:'棒球棍',cd:DASH_CHARGE.cd,color:'#ffbd57',default:[2,3],intro:`冲锋 4.6 米撞开尸群。起点留下 C4，${DASH_CHARGE.fuse} 秒后引爆，范围 ${DASH_CHARGE.radius} 米。`,perk:`零血后可行动 ${LAST_STAND} 秒，回血脱险。每 ${LAST_STAND_COOLDOWN/60} 分钟可触发一次。`},
 {name:'九锅',height:168,branch:'工程',role:'工程 · 重装',skill:'架设重盾',passive:'防护内衬',icon:'shield',trait:'shield-check',melee:'工程锤',cd:20,color:'#ffa34e',default:[5,3],intro:'举盾 10 秒，正面可挡哭泣者扑击。每次扑击消耗 2 格耐久，共 10 格。换人后原地持盾。',perk:'受到的伤害降低 25%，能多撑一会儿。'},
 {name:'云云',height:174,branch:'工程',role:'工程 · 控场',skill:'机械蛛网',passive:'拆解能手',icon:'drone',trait:'tool',melee:'撬棍',cd:20,color:'#d6a5ff',default:[1,3],intro:'机械蛛在落点布网 8 秒，减速网内丧尸。重型丧尸抗性更强。',perk:'云云在 4 米内时，全队搜箱用时缩短 25%。'},
 {name:'玥',height:166,branch:'医疗',role:'医疗 · 急救',skill:'医疗枪',passive:'争分夺秒',icon:'first-aid-kit',trait:'activity-heartbeat',melee:'救援棍',cd:MEDKIT.cd,color:'#66f5cb',default:[1,3],
  intro:`点按切枪，松开右摇杆治疗队友 ${MEDKIT.burst+MEDKIT.ticks*MEDKIT.step} 点。长按技能自疗 ${MEDKIT.selfBurst+MEDKIT.ticks*MEDKIT.selfStep} 点。含 ${MEDKIT.ticks} 秒缓回。`,
  perk:`扶起队友只需 ${MEDKIT.rescue} 秒。玥跟随时会主动救治重伤者。`}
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
const AID_CAP=3, SEARCH_DISTANCE=2.62, BOX_LABELS=['弹药箱','医疗箱','物资箱','茶铺电闸','失联货车','警用钥匙','警用武器箱'];
// Each teammate owns weapons, reload, health, aim and skill timers.
// Switching control only swaps input routing. Both operator clocks keep running.
class Operator{
  constructor(mission,id,spawn,loadout,first=0){
    this.mission=mission;this.id=id;this.hero=mission.team?.[id]??id;this.meta=CREW[this.hero];this.rnd=mission.rnd;
    this.p={id,x:spawn.x,z:spawn.z,r:.445,a:.891,heading:.22,v:0,hp:100,lastStand:0,lastStandCD:0,immune:0,cd:0,pose:0,bloom:0,step:0};
    this.slot=first===1?1:0;
    const kit=loadout.map((m,i)=>({i:m.i??this.meta.default[i],mods:m.mods||(Array.isArray(m)?m:[0,0,0])}));
    const pair=fieldPair(kit.map(m=>m.i),this.hero);
    if(kit[0]?.i===-1){pair[0]=-1;this.slot=1}
    this.weapons=pair.map(i=>{
      if(i===-1)return {i,mods:[0,0,0],unissued:true,mag:0,capacity:1,reserve:0,spare:0,limit:0};
      const w=spec(i,kit.find(m=>m.i===i)?.mods||[0,0,0]);
      return {...w,mag:w.capacity,reserve:w.spare}
    });
    this.fallback=false;this.reachDown=0;
    this.pace=0;this.reloading=0;this.reloadTime=0;this.swap=0;this.burst=0;this.skillFX=0;
    this.swing=0;this.swingCD=0;this.impact=false;this.aimTarget=null;this.aiming=false;this.trigger=false;
    this.lock=null;this.think=0;this.reaction=0;this.rally=0;this.shotGap=0;
    this.injector=false;this.aidPose=null;this.dash=null;this.guard=null;this.follow=null;this.forward=0;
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
    if(this.aidPose||!onFoot(this.p)||this.status!=='play'||this.guard||this.dash||this.toss||this.swingCD>0)return false;
    if(this.searching)this.mission.cancelSearch();
    if(this.injector)this.mission.support.clinic.holster();
    const p=this.p;
    this.reloading=0;this.burst=0;this.swap=0;this.swing=.51;this.swingCD=[.68,.646,.76,.61,.62][this.hero];this.impact=true;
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
      const k=[8.7,13.8,15,9,10.2][this.hero]/(d+.01);
      if(e.k!==ANCHOR){
        e.kx=k*(e.x-p.x);e.kz=k*(e.z-p.z);
        if(e.k!==2){e.stun=.52;e.windup=0}
      }
      this.hurt(e,[108,79,112,74,72][this.hero],-1)
    }
  }
  pulse(target=null){return this.mission.useSkill(this.id,target)}
  remod(i,parts){
    const old=this.weapons[i],w=spec(old.i,parts),mag=Math.min(old.mag,w.capacity);
    this.weapons[i]={...w,mag,reserve:old.reserve+(old.mag-mag)};
    if(i===this.slot){this.reloading=0;this.p.bloom=0;this.burst=0}
  }
  change(i=1-this.slot){
    if(this.aidPose)return false;
    if(this.injector&&this.status==='play'){
      this.mission.support.clinic.holster();
      if(i===this.slot){this.signal('swap');return true}
    }
    if(this.status!=='play'||this.guard||this.dash||this.toss||this.swap>0||this.swing>0||i===this.slot)return false;
    if(!this.weapons[i])return false;
    if(this.weapons[i].unissued){this.say('主武器未配备 · 回武器库购买',1.36);return false}
    if(this.weapons[i].mag+this.weapons[i].reserve===0){this.say('主武器缺弹，靠近弹药箱搜寻',1.38);return false}
    if(this.searching)this.mission.cancelSearch();
    this.fallback=false;this.cycling=false;this.pace=0;this.slot=i;this.swap=this.w.pistol?.15:.29;this.burst=0;this.p.bloom=0;this.reloading=0;
    this.signal('swap');return true
  }
  reload(manual=true){
    if(this.aidPose)return false;
    if(this.injector){
      if(!manual)return false;
      this.mission.support.clinic.holster();this.signal('swap')
    }
    const w=this.w;
    if(this.status!=='play'||this.guard||this.dash||this.toss||this.swap>0||this.swing>0||this.reloading>0)return false;
    if(this.searching){if(!manual)return false;this.mission.cancelSearch()}
    if(w.mag===w.capacity||w.reserve===0){
      if(manual)this.say(w.reserve===0?'没有备弹，切枪或寻找补给':'弹匣已满',1);
      return false
    }
    const boosted=this.mission.incidents?.run>0,clip=w.pistol&&this.readyMags>0;
    this.reloading=this.reloadTime=w.reload*(boosted?.75:1)*(clip?.63:1);
    this.quickClip=clip;
    this.shoved=false;this.pumpWait=false;this.signal('reload');return true
  }

  hurt(e,amount,slot,scorch=false){
    this.mission.hitTarget(e,amount,this.id,slot,scorch)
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
    if(!this.injector&&!this.aidPose&&this.fallback&&this.weapons[0].reserve&&!this.searching&&!this.swing&&!this.swap&&!input.melee)this.change(0);
    const w=this.w;
    this.swingCD=Math.max(0,this.swingCD-dt);this.swing=Math.max(0,this.swing-dt);
    this.shotGap=Math.max(0,this.shotGap-dt);
    if(input.melee)this.strike();
    this.reachDown=clamp(this.reachDown+(this.searching&&!this.mission.search.walking?4.6:-6.8)*dt,0,1);
    if(this.impact&&this.swing<.311)this.cleave();
    p.immune=Math.max(0,p.immune-dt);
    p.cd=p.cd<=dt+1e-8?0:p.cd-dt;
    this.burst=Math.max(0,this.burst-dt);this.skillFX=Math.max(0,this.skillFX-dt);
    this.swap=Math.max(0,this.swap-dt);this.pace=Math.max(-dt,this.pace-dt);
    if(this.cycling&&this.pace<w.period*.6){this.cycling=false;this.signal('cycle')}
    if(this.reloading&&w.pump&&input.fire&&w.mag>0&&this.pace<=0)this.reloading=0;
    if(this.reloading>0){
      this.reloading=Math.max(0,this.reloading-dt);
      if(!this.shoved&&this.reloadPct>=.68){this.shoved=true;this.signal('insert')}
      if(this.reloading===0){
        const n=Math.min(w.pump?1:w.capacity-w.mag,w.reserve);
        w.mag+=n;if(!w.pistol)w.reserve-=n;else if(this.quickClip&&this.readyMags>0)this.readyMags--;this.stats.loads++;this.signal('ready');
        if(w.pump&&w.mag<w.capacity&&w.reserve&&!input.fire)this.reload(false)
      }
    }
    if(!this.injector&&!this.aidPose&&!this.searching&&!w.mag&&!this.reloading&&this.swap===0&&!this.swing){
      if(w.reserve)this.reload(false);
      else if(this.change(1)){
        this.fallback=true;this.stats.dry++;this.signal('dry');
        this.say('已切手枪 · 点小地图找弹药',3)
      }
    }
    if(this.dash){this.mission.support.advanceDash(this,dt);return}
    const move=hyp(input.x,input.z),moving=move>.04;
    const treating=this.injector||this.aidPose;
    this.aiming=!treating&&!this.toss&&Number.isFinite(input.aim);this.trigger=!this.guard&&input.fire&&this.aiming;
    const speed=input.pursuit||((treating?4.82:w.speed)*(this.mission.incidents?.run>0?1.12:1)*(this.guard?.47:1)*(this.swing?.77:this.reloading?.8:(this.trigger?(w.i===1||w.pistol?.94:w.i===6?.62:.78):1)));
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
    if(treating){
      this.mission.support.clinic.pose(dt);
      return
    }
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
    if(!this.injector&&!this.aidPose&&engage&&range<2.08&&(w.bolt||this.reloading||range<1.52))this.strike();
    const aim=engage?Math.atan2(e.z-me.z,e.x-me.x)+Math.sin(this.mission.time*4.79)*.024:null;
    const step=this.mission.boss&&this.mission.anchor.sidestep(this);
    return {x,z,aim,fire:engage&&this.reaction<=0&&d<9,assist:0,pursuit,...step}
  }
}
// The island is rerolled on a new deployment. One hidden pressure value
// per district plus an independent draw per fixed box. Opening order,
// gunfire and checkpoint reloads cannot change the dog's prediction.
const CACHE_ODDS=Object.freeze({
  landing:[.06,.14,.32],road:[.10,.20,.29],indoor:[.24,.40,.32],
  medical:[.09,.19,.42],sealed:[.44,.70,.20]
});
// 24 original guaranteed packs × 30% = 7.2 per island.
function bonusSupplyKey(seed){
  const draw=seeded(711235+seed);
  return draw()<.2?bonusCaches[Math.floor(draw()*bonusCaches.length)]:-1
}
function cacheAmbush(seed,key,kind,x,inside){
  const band=key===0?'landing':kind===2?'sealed':kind===1?'medical':inside?'indoor':'road';
  const [lo,hi,minor]=CACHE_ODDS[band];
  const area=seeded(Math.imul(seed,23339)+Math.imul(district(x)+1,73127))();
  const rand=seeded(Math.imul(seed,65537)+Math.imul(key+1,492619)+146241);
  const waveChance=lerp(lo,hi,.46*area+.54*rand());
  const roll=rand();
  return {waveChance,risk:roll<waveChance?2:roll<waveChance+minor?1:0}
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
      op.slot=op.weapons[0].unissued?1:prev.slot;op.fallback=prev.fallback;op.readyMags=prev.readyMags||0;op.p.hp=prev.hp;op.p.cd=prev.cd||0;
      if(op.hero===1){
        if(prev.hp===0)op.p.lastStand=clamp(prev.lastStand||0,0,LAST_STAND);
        // Older checkpoints can contain an active window but no cooldown.
        const active=op.p.lastStand>0?LAST_STAND_COOLDOWN-LAST_STAND+op.p.lastStand:0;
        op.p.lastStandCD=clamp(prev.lastStandCD||0,active,LAST_STAND_COOLDOWN)
      }
    }
    this.banked=checkpoint?.banked||0;
    this.elapsed=checkpoint?.elapsed||0;this.time=0;this.spawnClock=4;this.guideClock=0;
    this.stats={injections:0,selfShots:0,restored:0,blasts:0,blastKills:0,kills:0,shots:0,hits:0,walk:0,shotsBy:[0,0],killsBy:[0,0],loads:0,pulses:0,byHero:[0,0],fired:[0,0],swings:[0,0],active:[0,0],support:0,switches:0,rescues:0,dry:0,searched:0,ammoFound:[0,0],medFound:0,medUsed:0,alarms:0,waves:0,missionWaves:[0,0,0],waveSpawns:[0,0,0],foundThrows:[0,0],usedThrows:[0,0],throwKills:[0,0],awakened:0,lastStands:0,rallies:0,lured:0,deflected:0,webbed:0,shoved:0,bossStarts:0,bossStrikes:0,bossHits:0,bossDamage:0,weakHits:0,bossKills:0,records:0,hostages:0,flashes:0,blinded:0,witnessHits:0,bossWaves:0,bossSpawns:0,washed:0,armed:0,caiShots:0,caiLoads:0,caiKills:0,caiDamage:0,keyHints:0,keys:0,keySpawns:0,incidents:0,...(checkpoint?JSON.parse(JSON.stringify(checkpoint.stats)):null)};
    this.anchor=null;this.checkpoint=checkpoint;this.events=[];this.enemies=[];this.pickups=[];
    this.hold=0;this.inside=this.onSite=false;this.leg=checkpoint?.leg||0;this.quiet=2;this.nextSnarl=3.4;
    this.fieldClock=0;this.guide=[];this.swarmId=0;this.pin=null;this.toBox=null;
    this.support=new Teamwork(this);
    if(this.support.clinic&&checkpoint?.dose)this.support.clinic.dose={...checkpoint.dose};
    this.encounters=new Encounters(this,checkpoint);
    this.incidents=new Incidents(this,checkpoint?.incidents);
    this.stockLevel();this.encounters.stockWeepers();
    if(checkpoint?.anchor&&this.cai.free)this.anchor=new AnchorEncounter(this,checkpoint.anchor);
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
  get goal(){return this.boss?this.anchor.marker:this.steps[this.leg]}
  get witness(){return this.cai.free&&this.cai.hp>0?this.cai:null}
  get boardingBlocked(){
    return this.stage===2&&this.goal.finish&&(!this.witness||dist(this.cai,this.goal)>this.goal.r||roomAt(this.cai))
  }
  routeTask(){
    this.island.fill(this.island.route,this.goal.x,this.goal.z);this.updateGuide()
  }
  get boss(){return this.anchor?.e.hp>0?this.anchor.e:null}
  get order(){return this.boss?'击败「沉锚」':this.realistic?DISPATCH[this.stage][this.leg][0]:this.goal.title}
  get clue(){return this.boss?(this.anchor.engaged?'沉锚会追出警局。借潮涌冲散尸群，趁它喘息集火。半血后招式伤害提高 30%。':'沉锚守在警局外。靠近或攻击开战，也可以沿门前横向绕走。'):DISPATCH[this.stage][this.leg][1]}
  get arrived(){return !!(this.goal.relay||this.goal.finish||this.boss)}
  get waveTotal(){return WAVE_SIZE[this.stage].length}
  get legProgress(){return clamp(this.hold/this.goal.hold,0,1)}
  get progress(){return (this.leg+this.legProgress)/this.steps.length}
  signal(type,data={}){this.events.push({type,...data})}
  say(msg,t=2){this.signal('note',{msg,t})}
  get rescueTime(){return this.actor.hero===MEDIC?MEDKIT.rescue:RESCUE_SECONDS}
  get dog(){return this.support.dog}
  get web(){return this.support.web}
  useSkill(seat,target){return this.support.activate(seat,target)}
  pulse(target=null){return this.useSkill(this.lead,target)}
  spotted(enemy){return !this.solo&&enemy.seen>=.32&&this.revealed(this.mate.p)&&this.support.inView(enemy)}
  reload(manual=true){return this.actor.reload(manual)}
  change(i){return this.actor.change(i)}
  strike(){return this.actor.strike()}
  remod(i,parts,who=this.lead){this.squad[who].remod(i,parts)}
  swapLeader(force=false){
    if(this.solo||this.status!=='play'||(!force&&this.switchDelay>0))return false;
    if(!onFoot(this.mate.p)){this.say('靠近'+this.mate.meta.name+'，停留 ' +this.rescueTime+' 秒救援',1.7);return false}
    this.support.clinic?.holster();this.cancelSearch();this.lead=1-this.lead;this.updateSite(false);
    this.switchDelay=.33;this.rescue=0;
    this.fieldClock=0;this.updateGuide();this.support.forget();
    this.actor.aiming=this.actor.trigger=false;this.actor.aimTarget=null;
    this.mate.lock=this.mate.follow=null;this.mate.think=0;
    if(!force)this.stats.switches++;
    this.signal('switch',{id:this.lead,force});
    return true
  }
  // The photographer has his own score and muzzle. His shots never
  // inflate a player's hit rate or unlock achievements for another weapon.
  hitTarget(e,amount,actor,slot=-1,scorch=false,origin=null){
    if(e.hp<=0||amount<=0||this.status!=='play')return;
    const escort=actor===2,source=origin||(escort?this.cai:this.squad[actor].p);
    if(e.k===ANCHOR){
      if(roomAt(source)||!this.anchor)return;
      if(!this.anchor.onStreet&&(actor!==this.lead||!this.anchor.engage(true)))return;
      amount=this.anchor.hurt(amount,actor)
    }
    if(escort)this.stats.caiDamage+=Math.min(e.hp,amount);
    e.hp-=amount;e.hitFx=.125;e.awake=true;
    this.signal('hit',{x:e.x,z:e.z,kind:e.k,amount,scorch,kill:e.hp<=0,uid:e.uid,actor,auto:actor!==this.lead});
    if(e.hp>0){
      if(e.k===ANCHOR)this.anchor.checkPhase();
      if(e.sleep&&!escort)this.encounters.provoke(e,actor);
      return
    }
    if(e.home!==undefined)this.encounters.cleared.add(e.home);
    this.stats.kills++;
    if(escort)this.stats.caiKills++;
    else{
      this.stats.byHero[actor]++;
      if(actor!==this.lead)this.stats.support++;
      if(slot!==-1)this.stats.killsBy[slot]++
    }
    this.signal('down',{e,actor,auto:actor!==this.lead});
    if(e.k===ANCHOR){this.anchor.down();return}
    if(this.rnd()<(e.k===2?.036:.0027)&&this.meds<AID_CAP)
      this.pickups.push({uid:this.uid++,x:e.x,z:e.z,kind:1,loose:true,life:24})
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
  // Medical rounds and supplies share this recovery path, including last stand.
  // A downed operator first needs a rescue. Treatment targets the seat,
  // so switching control cannot transfer the effect to the wrong character.
  heal(seat,amount,source='pack'){
    const p=seat===2&&source!=='pack'?this.witness:this.squad[seat]?.p;
    if(this.status!=='play'||!onFoot(p)||!Number.isFinite(amount)||amount<=0||p.hp>=100)return 0;
    const restored=Math.min(100-p.hp,amount);
    if(p.lastStand>0){
      p.lastStand=0;p.immune=Math.max(p.immune,1.2);this.stats.rallies++;
      this.say('刘锅已脱险',1.37)
    }
    p.hp+=restored;
    this.signal('heal',{x:p.x,z:p.z,id:p.id,amount:restored,source});
    return restored
  }
  collapse(p){
    const member=this.squad[p.id];
    if(p.id===this.lead)this.cancelSearch();
    this.support.clinic?.interrupt(member);
    p.lastStand=0;p.v=0;member.dash=member.guard=member.toss=null;member.reloading=member.swing=member.skillFX=0;
    member.trigger=member.aiming=member.impact=false;
    if(this.squad.every(person=>!onFoot(person.p))){
      this.lose('team');return
    }
    if(p.id===this.lead)this.swapLeader(true);
    this.say(member.meta.name+' 倒地 · 靠近 ' +this.rescueTime+' 秒救援',2.2)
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
    if(this.rescue+1e-8>=this.rescueTime){
      q.hp=52;q.immune=3.2;this.rescue=0;this.stats.rescues++;
      this.mate.think=0;this.signal('take',{msg:this.mate.meta.name+' 已归队',kind:1})
    }
  }
  stockLevel(){
    const extra=bonusSupplyKey(this.supplySeed);
    for(const [key,[x,z,baseKind]] of fixedLoot.entries()){
      const kind=key===extra?2:baseKind;
      if(this.opened.has(key)||!this.island.easy(x,z,.28))continue;
      const indoors=!!roomAt({x,z}),bonus=kind===0?this.encounters.bonus(key):-1;
      const danger=cacheAmbush(this.supplySeed,key,kind,x,indoors);
      this.pickups.push({uid:this.uid++,x,z,kind,key,...danger,bonus,life:Infinity})
    }
    if(!this.stage){
      for(const [x,z] of [[19,84.6],[22,82],[24,86.6],[31,87.5],[34,85],[16.5,71]])this.add(0,x,z,false);
    }
    for(let s=this.stage;s<3;s++)for(let i=0;i<[49,78,84][s];i++){
      let x=stageLeft(s)+4+this.rnd()*(stageRight(s)-stageLeft(s)-8),z=5+this.rnd()*(D-10);
      if(!onStreet(x,z,1)||!this.island.easy(x,z,1)||dist(this.p,{x,z})<18||this.enemies.some(e=>hyp(e.x-x,e.z-z)<1.6)||this.encounters.roadSites.some(p=>hyp(p.x-x,p.z-z)<1.6))continue;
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
  add(k,x,z,awake=true,rnd=this.rnd){
    const f=FOES[k],uid=this.uid++;
    const e={...f,uid,k,x,z,a:rnd()*TAU,phase:rnd()*TAU,v:0,speed:k===3?f.speed:f.speed*(.91+.2*rnd()),variant:uid%4,sleep:k===3&&!awake,
      awake,cd:.3,stun:0,kx:0,kz:0,hitFx:0,windup:0,prep:0,charge:0,dashCD:1+2*rnd(),life:0};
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
      this.cai.unlock(this);this.incidents.rescued();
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
      const horn=!e.lured&&!tied&&this.incidents.attracts(e);
      if(horn)e.lured=true;
      const who=tied&&e.locked!==undefined?(e.locked===2?this.witness:this.squad[e.locked]?.p):null;
      let p=horn?this.incidents.bait:e.lured?this.dog:onFoot(who)?who:onFoot(buddy)&&dist(e,buddy)+.142<dist(e,lead)&&is.sight(e,buddy)?buddy:lead;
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
          e.focus=p.id;e.way=is.toward(horn?this.incidents.sender:e.lured?this.support.field:is.chase,e,p,6,e.r-.012);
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
    for(const item of this.incidents.objects)if(this.inReach(item))return item;
    if(this.pin&&this.inReach(this.pin.item))return this.pin.item;
    let best=null,range=SEARCH_DISTANCE+.001;
    for(const item of this.pickups){
      const d=dist(this.p,item);
      if(d<range&&this.inReach(item)){best=item;range=d}
    }
    return best
  }
  canTake(item){
    if(item.event)return this.incidents.canUse(item);
    if(item.key===34&&this.field&&this.squad.some(q=>!q.weapons[0].mods[1]))return true;
    const aid=item.kind!==0&&this.meds<AID_CAP;
    const ammo=item.kind!==1&&this.squad.some(op=>op.weapons[0].unissued?(op.readyMags||0)<3:op.weapons[0].reserve<op.weapons[0].limit);
    return aid||ammo||this.encounters.roomFor(item)
  }
  rummage(item=this.nearestCase()){
    if(this.status!=='play')return false;
    if(this.search){this.cancelSearch('停止搜寻');return false}
    if((!this.inReach(item)&&!this.canWalkTo(item))||!(item.event?this.incidents.objects:this.pickups).includes(item))return false;
    if(item.event&&!this.canTake(item)){this.incidents.explain(item);return false}
    if(this.actor.aidPose||this.actor.toss||this.actor.swing>0||this.actor.guard||this.actor.dash){this.say('动作结束后可搜寻',.74);return false}
    if(!this.canTake(item)){this.say(item.kind===1?'血包已满，最多携带 3 个':'物资已满',1.3);return false}
    if(this.actor.injector)this.support.clinic.holster();
    this.search={item,id:this.lead,time:0,travel:0,walking:dist(this.p,item)>1.241&&this.canWalkTo(item),duration:(item.duration||[1.65,1.375,2.35][item.kind])*(this.support.quickSearch(this.p)?.75:1)};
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
    this.disturbed.add(item.key);
    if(!item.risk)return;
    this.island.fill(this.island.chase,this.p.x,this.p.z);
    this.quiet=0;
    for(const e of this.enemies){
      if(!e.sleep&&e.hp>0&&dist(e,item)<12+item.risk*5&&this.island.chase[this.island.cell(e.x,e.z)]<32)e.awake=true
    }
    const wave=item.risk===2;
    this.stats.alarms++;if(wave)this.stats.waves++;
    this.signal('alarm',{wave,x:item.x,z:item.z});
    // Keep the landing crate risky without a full-strength opening wave.
    const count=wave?(item.key===0?7:Math.round((9+2*this.stage)*1.5)):2+this.stage;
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
    if(item.event){this.incidents.take(item);return}
    const loot={ammo:[0,0],packs:0},extra=this.encounters.take(item);
    if(extra>=0)loot.extra=extra;
    if(item.kind!==1){
      for(const q of this.squad){
        const w=q.weapons[0],gain=Math.max(0,Math.min(w.limit-w.reserve,w.spare*(item.kind===2?2:1)));
        if(w.unissued&&(q.readyMags||0)<3){q.readyMags=(q.readyMags||0)+1;loot.quick=true;continue}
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
    item.life=0;this.signal('take',{loot,kind:item.kind,key:item.key});
    this.useAid()
  }
  collect(dt){
    const s=this.search;
    if(s){
      if(this.lead!==s.id||!(s.walking?this.canWalkTo(s.item):this.inReach(s.item)))this.cancelSearch();
      else if(!s.walking){
        if(!s.time)this.signal('searching',{x:s.item.x,z:s.item.z,kind:s.item.kind});
        s.time+=dt;
        if(!s.item.event&&s.time>=.36&&!this.disturbed.has(s.item.key))this.alarm(s.item);
        if(s.time>=s.duration){
          this.search=null;
          if(this.canTake(s.item))this.supply(s.item);
          else if(s.item.event)this.incidents.explain(s.item);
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
    return kind===1?this.meds<AID_CAP:this.squad.some(q=>q.weapons[0].unissued?(q.readyMags||0)<3:q.weapons[0].reserve<q.weapons[0].limit)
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
      if(this.boss&&this.anchor.engaged&&this.island.route[this.island.cell(this.boss.x,this.boss.z)]!==0)
        this.island.fill(this.island.route,this.boss.x,this.boss.z);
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
    this.pin=null;this.incidents.refresh();this.island.unlock(this.stage);this.fieldClock=0;this.routeTask();this.spawnClock=5;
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
    const stock=this.squad.map(q=>({hp:q.p.hp,lastStand:q.p.lastStand,lastStandCD:q.p.lastStandCD,cd:q.p.cd,slot:q.slot,fallback:q.fallback,readyMags:q.readyMags||0,weapons:q.weapons.map(w=>({i:w.i,mag:w.mag,reserve:w.pistol?null:w.reserve}))}));
    const cai=this.witness?{x:spawn.x+1.45,z:spawn.z+.6,hp:this.cai.hp,flashCD:this.cai.flashCD,armed:this.cai.armed,rounds:this.cai.rounds}:null;
    this.checkpoint={label,spawn,dose:this.support.clinic?.dose?{...this.support.clinic.dose}:null,leg:this.leg,cai,banked:this.banked,incidents:this.incidents.save(),anchor:this.boss?this.anchor.save():null,log:this.radio?.entries.map(e=>({...e})),solo:this.solo,mode:this.realistic?'realistic':'easy',team:[...this.team],stage:this.stage,elapsed:this.elapsed,lead:this.lead,stats:JSON.parse(JSON.stringify(this.stats)),
      pouch:[...this.encounters.pouch],cleared:[...this.encounters.cleared],
      supplySeed:this.supplySeed,opened:[...this.opened],disturbed:[...this.disturbed],stock,meds:this.meds}
    if(this.field)this.checkpoint.field=this.field.snapshot()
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
    this.cai.tick(this,dt);this.encounters.update(dt);this.ambushes();
    this.incidents.tick(dt);
    if(this.boss)this.anchor.reinforce(dt);
    this.horde(dt);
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
// Three crossings on the main route. Each placement leaves an open flank
// outside the waking radius, including when the adjacent gate first opens.
const ROAD_WEEPERS=[
  [[61,21.5],[61.6,24.6],[62.25,22.25]],
  [[156.8,103.5],[157.6,106.25],[158.1,104.4]],
  [[191.1,94.6],[199.8,96.4],[205.4,95.2]]
];
const WAVE_SIZE=[[18],[20,22],[24,27]],FIRST_RANK=[[12],[13,15],[16,18]];
class Encounters{
  constructor(g,save){
    this.g=g;
    this.pouch=[0,1].map(i=>clamp(save?.pouch?.[i]||0,0,POUCH_LIMIT));
    this.cleared=new Set(save?.cleared||[]);
    const road=seeded(72613+Math.imul(g.supplySeed,811));
    this.roadSites=ROAD_WEEPERS.map((sites,i)=>{
      const [x,z]=sites[Math.floor(road()*sites.length)];
      return {x,z,home:'road:'+i}
    });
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
    if(op.aidPose||op.dash||op.guard||op.swing>0){g.say('收盾或动作结束后可投掷',.99);return false}
    const to=this.target(k,point);
    if(!to.ok){g.say('前方被挡住了，拖动换个方向',1.06);return false}
    if(g.search)g.cancelSearch();
    if(op.injector)g.support.clinic.holster();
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
    for(const {x,z,home} of this.roadSites){
      if(this.cleared.has(home))continue;
      const e=g.add(3,x,z,false,rnd);
      e.home=home;e.street=true;e.breath=rnd()*TAU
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
      if(Math.abs(p.x-e.x)>15||Math.abs(p.z-e.z)>15)return;
      const room=e.street?null:SHOPS[e.home]||roomAt(e);
      if(!room&&!e.street)return;
      const inside=!!room&&g.room===room,d=dist(p,e);
      if((e.street?!g.room:inside)&&d<=CRY_RANGE&&is.sight(e,p)){this.provoke(e,g.lead);return}
      const close=e.street?!g.room&&d<9.5:inside||dist(p,room.entry)<5.25&&p.z>room.b-.3;
      if(close&&g.time>=this.nextSobs){
        this.nextSobs=g.time+3.36;e.sobAt=g.time;
        g.signal('sob',{x:e.x,z:e.z,inside,street:!!e.street})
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
const ANCHOR=4, TIDE_CLEARANCE=.05, FURY_BONUS=30;
function anchorPlace(p){
  if(dist(p,PRECINCT_YARD)<14)return '警局广场';
  return district(p.x)===2?'东港':GOALS[district(p.x)].place
}
const ANCHOR_MOVES={
  rush:{r:1.38,wind:.85,hit:26},
  slam:{r:3.77,wind:.97,hit:32},
  cast:{r:2.867,wind:1.18,hit:23},
  surge:{r:1.988,wind:1.04,hit:21}
};
function anchorDistance(shape,p){
  const x=p.x-shape.x,z=p.z-shape.z;
  if(!shape.len)return hyp(x,z);
  const h=clamp(x*shape.u+z*shape.v,0,shape.len);
  return hyp(x-shape.u*h,z-shape.v*h)
}
class AnchorEncounter{
  constructor(g,saved=null){
    this.g=g;
    const at={x:PRECINCT_YARD.x,z:PRECINCT_YARD.z};
    g.clearForWave(1);
    const e=this.e=g.add(ANCHOR,at.x,at.z);
    const max=g.solo?FOES[ANCHOR].soloHp:FOES[ANCHOR].hp;
    Object.assign(e,{max,hp:max,life:0,a:Math.atan2(g.p.z-e.z,g.p.x-e.x),
      speed:FOES[ANCHOR].speed,fury:false,cracked:false,number:0,weak:false,age:0,act:'',warn:null});
    this.nest=at;this.site={...PRECINCT_YARD,place:'沉锚'};
    const map=this.field=Object.create(g.island);
    map.indexSolids(g.island.footprints,e.r+.018);
    // Only route through cells connected to the courtyard. Some narrow
    // spaces between vehicles can be reached by operators alone.
    map.fill(map.chase,e.x,e.z);
    for(let i=0;i<map.grid.length;i++)if(map.chase[i]===65535)map.grid[i]=1;
    this.dest=-1;this.focus=-1;this.threat=[0,0];this.closing=false;
    this.enter('arrival',.82);this.interval=0;this.landed=new Set();
    this.engaged=false;this.battle=0;this.nextRank=0;this.ranks=0;
    this.pressure=seeded(Math.imul(g.supplySeed,239)+733);
    if(saved){
      e.hp=clamp(Math.round(max*saved.hp/(saved.max||max*2)),1,max);
      e.fury=e.cracked=e.hp<=max*.5;e.number=saved.number;
      if(map.easy(saved.x,saved.z,e.r-.001)){e.x=saved.x;e.z=saved.z}
      this.engaged=!!saved.engaged;this.focus=saved.focus??-1;
      if(saved.threat)this.threat=[...saved.threat];
      this.ranks=saved.ranks;this.battle=saved.battle;this.nextRank=saved.nextRank
    }else{g.stats.bossStarts++;g.signal('anchor',{x:e.x,z:e.z})}
  }
  save(){
    const e=this.e;
    return {hp:e.hp,max:e.max,x:e.x,z:e.z,engaged:this.engaged,focus:this.focus,threat:[...this.threat],
      fury:e.fury,number:e.number,ranks:this.ranks,battle:this.battle,nextRank:this.nextRank}
  }
  get onStreet(){return this.engaged}
  get nearby(){return this.engaged&&!this.g.room&&dist(this.e,this.g.p)<=24.8}
  get marker(){
    if(!this.engaged)return PRECINCT_YARD;
    this.site.x=this.e.x;this.site.z=this.e.z;
    return this.site
  }
  engage(shot=false){
    const g=this.g,e=this.e;
    if(g.room||e.hp<=0||g.status!=='play'||!shot&&dist(e,g.p)>6.25)return false;
    if(this.engaged)return true;
    this.engaged=true;
    g.signal('roar',{x:e.x,z:e.z});
    g.say('沉锚来袭 · 借潮涌冲散尸群',1.54);
    return true
  }
  // The first rank arrives immediately. Subsequent groups are based on
  // both remaining health and time in combat, never time spent exploring.
  reinforce(dt){
    const g=this.g,e=this.e;
    if(!this.nearby||e.hp<=0)return;
    this.battle+=dt;
    if(this.battle<this.nextRank)return;
    const hp=e.hp/e.max;
    const forced=[1,.82,.61,.41,.21].filter(b=>hp<=b).length;
    if(this.ranks>=forced&&this.battle<this.nextRank+12)return;
    const nearby=g.enemies.filter(v=>v.hp>0&&v.awake&&v.k!==ANCHOR&&dist(v,g.p)<24).length;
    const cap=g.solo?17:22;
    if(nearby>=cap-3)return;
    const heavy=this.ranks>0&&(this.ranks%3===1||e.fury&&this.pressure()<.51);
    const strength=(g.solo?8:11)+(e.fury?3:0)+Math.floor(this.pressure()*3);
    const count=g.spawn(Math.min(cap-nearby,strength),heavy,{x:g.p.x,z:g.p.z,key:'anchor'});
    if(!count){this.nextRank=this.battle+.5;return}
    this.ranks++;this.nextRank=this.battle+(e.fury?7.5:9.5);
    g.stats.bossSpawns+=count;g.stats.bossWaves++;
    g.signal('alarm',{wave:true,source:'anchor',x:e.x,z:e.z,count,number:this.ranks})
  }
  wash(warn){
    const g=this.g,e=this.e;
    // Give a lightly equipped squad a counterplay. Bait a real strike
    // into a crowd. Its knockback is stopped by walls like any other hit.
    if(warn.act!=='slam'&&warn.act!=='surge')return;
    for(const f of g.enemies){
      if(f.k>1||f.hp<=0||!f.awake||roomAt(f)||anchorDistance(warn,f)>warn.r+f.r*.52||!g.island.sight(e,f))continue;
      const a=warn.act==='surge'?e.a:Math.atan2(f.z-e.z,f.x-e.x);
      f.kx=14*Math.cos(a);f.kz=14*Math.sin(a);f.windup=0;f.stun=2.1;f.cd=1.4;
      f.hp-=46;f.hitFx=.115;
      if(f.hp<=0)g.signal('down',{e:f,auto:true});
      g.stats.washed++
    }
  }
  enter(act,time){
    const e=this.e;
    e.act=act;e.left=e.span=time;e.weak=act==='vent';e.v=0;
    if(act!=='charge'&&!ANCHOR_MOVES[act])e.warn=null;
    e.charge=act==='charge'?time:0;e.stun=0;
    this.interval=0
  }
  get hint(){
    if(!this.nearby){
      const q=this.g.incidents;
      if(q.alert>0||!q.open&&(!q.info||q.hasKey||this.g.room||this.g.time%7<4.6))return q.hint;
      if(this.engaged)return this.g.room?'沉锚仍在追踪 · 当心门外':'沉锚正在追来';
      return this.g.room?'去警局外广场迎战':'靠近或攻击沉锚开战'
    }
    return ({arrival:'变异警察 · 沉锚',rush:'侧移躲开冲撞',charge:'冲撞中 · 避开红线',
      surge:'潮涌 · 横向躲开浪头',slam:'离开震浪范围',cast:'漩涡抛锚 · 离开橙圈',frenzy:'即将抛锚 · 留意脚下漩涡',
      vent:'喘息 · 伤害翻倍',advance:this.e.fury?'狂暴追击':this.closing?'沉锚正在追来':'当心冲撞'})[this.e.act]
  }
  hurt(raw,actor){
    const e=this.e,g=this.g;
    const amount=Math.max(1,Math.round(raw*(e.weak?2:e.act==='arrival'?.52:e.fury?1:.83)));
    if(e.weak)g.stats.weakHits++;
    g.stats.bossDamage+=Math.min(amount,e.hp);
    if(g.squad[actor])this.threat[actor]=Math.min(8,this.threat[actor]+amount/48);
    return amount
  }
  checkPhase(){
    const e=this.e;
    if(!this.engaged||e.fury||e.hp<=0||e.hp>e.max*.5)return;
    this.frenzyDue=e.cracked=e.fury=true;
    this.g.say('沉锚进入二阶段 · 招式伤害 +'+FURY_BONUS+'%',2)
  }
  rallyPoint(){
    const g=this.g,p=g.p;
    if(dist(p,this.nest)<14)return this.nest;
    // The checkpoint restores a formation, not just the controlled actor.
    // Its three spawn positions must fit on the same stretch of clear street.
    const slots=g.solo?[[0,0],[1.45,.6]]:[[0,0],[1.45,.6],[-2.43,.99]];
    for(let r=0;r<=18;r++)for(let i=0;i<Math.max(1,6*r);i++){
      const a=i*TAU/Math.max(1,6*r);
      const q={x:p.x+r*Math.cos(a),z:p.z+r*Math.sin(a)};
      if(slots.every(([x,z])=>this.field.easy(q.x+x,q.z+z,.55)&&this.field.sight(q,{x:q.x+x,z:q.z+z},.5))&&
        !g.enemies.some(f=>f.sleep&&dist(f,q)<CRY_RANGE+3))return q
    }
    return this.nest
  }
  down(){
    const g=this.g,e=this.e;
    if(this.defeated)return;
    this.defeated=true;this.engaged=false;this.enter('down',1.35);
    g.stats.bossKills++;
    g.signal('anchorDown',{x:e.x,z:e.z,scene:anchorPlace(e)});g.say('沉锚倒下了 · 护送菜菜前往停机坪',2.56);
    g.guideClock=0;g.routeTask();g.updateSite(false);
    if(g.status==='play'&&g.witness){
      const at=this.rallyPoint();
      g.saveCheckpoint(anchorPlace(at),at)
    }
  }
  // A full wind-up locks the destination once. Input, crew swaps and
  // baiting do not move the painted warning out from under a dodging player.
  wind(act,p){
    const e=this.e,map=this.field,s=ANCHOR_MOVES[act];
    e.a=Math.atan2(p.z-e.z,p.x-e.x);
    const u=Math.cos(e.a),v=Math.sin(e.a);
    const reach=act==='surge'?13.22:e.fury?11.5:10.31;
    const len=act==='rush'||act==='surge'?Math.max(0,map.ray(e.x,e.z,u,v,reach,act==='surge'?TIDE_CLEARANCE:e.r)-.016):0;
    const at=act==='cast'?p:e;
    // A phase change cannot retroactively strengthen a telegraphed strike.
    const hit=Math.round(s.hit*(e.fury?1+FURY_BONUS/100:1));
    e.warn={x:at.x,z:at.z,r:s.r,u,v,len,act,hit};
    this.landed.clear();e.number++;
    this.flank=act==='surge'?.93:0;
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
    if(roomAt(p)||!this.field.sight(source,p)||!this.field.sight(e,p))return;
    const hp=p.hp;
    this.landed.add(p.id);
    g.injure(e,warn.hit,p);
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
    g.signal('pound',{...w});this.wash(w);
    for(const op of g.squad){
      if(e.act==='vent')break;
      this.strike(op.p,w)
    }
    if(e.act!=='vent'&&g.witness)this.strike(g.cai,w);
    if(e.act!=='vent')this.recoil(w.act==='slam'?1.472:1.184)
  }
  prey(){
    const g=this.g,e=this.e;
    let target=null,score=Infinity;
    for(const op of g.squad){
      const p=op.p;
      if(!onFoot(p)||roomAt(p))continue;
      // Recent damage is worth up to 8 m. Prefer continuing the chase to
      // oscillating between two operators at roughly the same range.
      const d=dist(e,p)+(p===g.p?0:1.3)+(this.field.sight(e,p,TIDE_CLEARANCE)?0:8)
        -this.threat[p.id]-(p.id===this.focus?1.65:0);
      if(d<score){target=p;score=d}
    }
    const id=target?.id??-1;
    if(id!==this.focus){this.focus=id;this.interval=0}
    return target
  }
  watchDoor(room){
    if(room===this.watching)return this.post;
    const map=this.field,e=this.e,door=room.entry;
    this.post=null;
    // Wait off the centreline, leaving an escape lane on the other side.
    // Use reachable pavement even if a van is parked just outside.
    let best=Infinity;
    for(let z=2.5;z<8;z++)for(let x=-6;x<=6;x++){
      const q={x:door.x+x,z:door.z+z};
      if(map.grid[Math.floor(q.z)*W+Math.floor(q.x)]||!map.easy(q.x,q.z,e.r+.02))continue;
      const score=Math.abs(Math.abs(x)-3)+Math.abs(z-3.5)+.1*dist(e,q);
      if(score<best){this.post=q;best=score}
    }
    this.watching=room;
    return this.post
  }
  approach(p){
    const map=this.field,id=map.cell(p.x,p.z);
    if(!map.grid[id])return id;
    // An operator fits between a seafront shop and the water. Find an
    // accessible firing line at the end of the passage, not a cell in it.
    let best=Infinity,out=id;
    for(let z=Math.max(2,Math.floor(p.z)-12);z<=Math.min(D-3,p.z+12);z++)
    for(let x=Math.max(2,Math.floor(p.x)-12);x<=Math.min(W-3,p.x+12);x++){
      if(map.grid[z*W+x])continue;
      const q={x:x+.5,z:z+.5},d=dist(q,p);
      if(d>=best)continue;
      const cost=d+(map.sight(p,q,TIDE_CLEARANCE)?0:15);
      if(cost<best){out=z*W+x;best=cost}
    }
    return out
  }
  advance(dt){
    const e=this.e,g=this.g,is=this.field;
    if(!this.engaged)return;
    this.checkPhase();
    if(this.frenzyDue){
      this.frenzyDue=false;this.enter('frenzy',1.217);
      g.signal('roar',{x:e.x,z:e.z});return
    }
    const target=this.prey(),p=target||(g.room&&this.watchDoor(g.room));
    if(!p){e.v=0;return}
    const d=dist(p,e);
    if(d>13.2)this.closing=true;
    if(d<8.5)this.closing=false;
    // Score and cast with the same clearance as the tide ray. A hairline
    // gap behind a palm must prompt a flank instead of endless short waves.
    if(target&&!this.closing&&d<13.2&&is.sight(e,p,TIDE_CLEARANCE)){
      if(d<2.846)return this.wind('slam',p);
      if(e.fury&&(!this.castOnce||e.number-this.lastCast>=3)&&d<12.44){
        this.castOnce=true;this.lastCast=e.number;return this.wind('cast',p)
      }
      const clear=is.sight(e,p,e.r);
      // When cover stops successive charges, step around it between waves.
      // A short limit also keeps the encounter moving in narrow alleys.
      if(!clear&&this.flank>0)this.flank-=dt;
      else if(!clear||e.number%3===0||d>=10.2)return this.wind('surge',p);
      else if(d>3.6)return this.wind('rush',p)
    }
    if(!target&&d<.456){e.v=0;return}
    this.interval-=dt;
    if(this.interval<=0||!this.way||dist(this.way,e)<.094){
      this.interval=.157;
      if(is.sight(e,p,e.r-.001))this.way=p;
      else{
        const dest=this.approach(p);
        if(dest!==this.dest){is.fill(is.chase,dest%W+.5,Math.floor(dest/W)+.5);this.dest=dest}
        this.way=is.toward(is.chase,e,p,9,e.r-.001)
      }
    }
    const pace=this.closing?(e.fury?7.4:6.65):(e.fury?3.04:e.speed);
    const left=dist(e,this.way),speed=pace*g.support.speed(e);
    const angle=Math.atan2(this.way.z-e.z,this.way.x-e.x),step=Math.min(left,dt*speed);
    e.a+=turn(e.a,angle)*Math.min(1,dt*9);
    if(g.support.wall(e))return;
    is.move(e,Math.cos(angle)*step,Math.sin(angle)*step);
    e.v=speed;e.phase+=step*2.72
  }
  tick(dt){
    const e=this.e,g=this.g;
    if(!this.engaged&&!this.engage())return;
    const decay=Math.pow(.5,dt/4);
    for(let i=0;i<this.threat.length;i++)this.threat[i]*=decay;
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
      const stopped=this.field.move(e,w.u*step,w.v*step);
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
    // Duck out of the marked path. If two directions are safe, regroup
    // on the leader's side of the wave instead of drifting across the plaza.
    const escort=p===g.cai;
    if(!w||roomAt(p)||e.left>e.span-(escort?.075:.117)&&e.act!=='charge'||anchorDistance(w,p)>w.r+(escort?.84:.33))return;
    if(escort?!g.island.sight(p,e):(!g.spotted(e)||dist(g.p,p)>6.4))return;
    if(escort&&anchorDistance(w,p)>w.r+.33&&anchorDistance(w,g.p)<w.r+.72)
      return {x:0,z:0,pursuit:0};
    const aim=w.len?Math.atan2(w.v,w.u)+Math.PI*.5:Math.atan2(p.z-w.z,p.x-w.x);
    let best=-Infinity,choice;
    for(const off of [0,Math.PI,.42,-.42,.89,-.89,1.58,-1.58]){
      const x=Math.cos(aim+off),z=Math.sin(aim+off),q={x:p.x+x*1.756,z:p.z+z*1.756};
      if(!g.island.easy(q.x,q.z,p.r)||!g.island.sight(p,q,p.r))continue;
      const range=dist(q,g.p),clearance=anchorDistance(w,q)-w.r;
      const regroup=escort?0:Math.max(0,range-4.06);
      const value=Math.min(clearance,1.64)-.106*range-(escort?Math.max(0,2-dist(q,e))*.37:.58*regroup*regroup);
      if(value>best){best=value;choice={x,z,pursuit:5.5}}
    }
    return choice
  }
}

// The photographer stays a civilian. The precinct pistol never consumes a squad seat.
// id 2 is only a contact identifier. Operator seats remain 0 and 1.
const FLASH_RECOVERY=60, FLASH_RADIUS=5.85, FLASH_BLIND=2.55;
class Witness {
  constructor(memo){
    Object.assign(this,CELL,{id:2,hp:100,max:100,r:.338,a:Math.PI/2,
      v:0,phase:0,vx:0,vz:0,free:false,immune:0,hit:0,flash:0,flashCD:0,
      pathClock:0,fireClock:0,blocked:0,turn:0,nearby:false,armed:false,rounds:0,burst:0,draw:0,load:0,fireIn:0,aim:0,target:null,targetFor:0});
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
  arm(){
    if(this.armed)return;
    this.armed=true;this.rounds=ARMS[3].capacity;this.draw=.49;this.fireIn=.54
  }
  // Caicai protects close allies first. Even in a solo run the target has
  // to be on screen and in both lines of sight. Sleeping women are skipped.
  coverFire(g,dt){
    const w=ARMS[3];
    for(const k of ['burst','aim','draw','fireIn'])this[k]=Math.max(0,this[k]-dt);
    if(this.load>0){
      this.load=Math.max(0,this.load-dt);
      if(!this.load){this.rounds=w.capacity;g.stats.caiLoads++}
    }
    if(!this.rounds&&!this.load&&!this.burst)this.load=w.reload;
    if(this.flash>0||this.draw>0||this.load>0||roomAt(this)!==g.room||dist(this,g.p)>6.48)return;
    this.targetFor-=dt;
    const valid=e=>e&&e.seen>=.32&&e.hp>0&&e.awake&&!e.sleep&&!e.lured&&
      dist(this,e)<Math.min(w.reach,8.82)&&g.support.inView(e)&&g.island.sight(this,e,.04);
    if(this.targetFor<=0||this.target&&!valid(this.target)){
      this.targetFor=.114;
      let target=null,best=1e4;
      for(const e of g.enemies){
        if(!valid(e))continue;
        const d=Math.min(dist(this,e),dist(g.p,e)*1.04);
        const score=d+(e.k===ANCHOR?3.65:0)-(e===this.target ? .62 : 0)-(e.charge>0?1.69:0);
        if(score<best){target=e;best=score}
      }
      if(target!==this.target&&target)this.fireIn=Math.max(this.fireIn,.115);
      this.target=target
    }
    const e=this.target;
    if(!valid(e)||!this.rounds)return;
    const a=Math.atan2(e.z-this.z,e.x-this.x);
    this.a+=turn(this.a,a)*Math.min(1,dt*21);this.aim=.29;
    if(this.fireIn||Math.abs(turn(this.a,a))>.104)return;
    this.a=a;
    const dx=Math.cos(a),dz=Math.sin(a);
    let target=e,stop=dist(this,e);
    for(const f of g.enemies){
      if(f===e||f.hp<=0)continue;
      const x=f.x-this.x,z=f.z-this.z,t=x*dx+z*dz;
      if(t<=0||t>=stop||Math.abs(x*dz-z*dx)>f.r+.08)continue;
      // Never shoot through an unknown silhouette just to hit a marked one.
      if(!valid(f))return;
      target=f;stop=t
    }
    this.burst=.094;this.fireIn=w.period*1.17;this.rounds--;g.stats.caiShots++;g.quiet=0;
    g.signal('shot',{actor:2,auto:true,slot:1,wid:3,x:this.x,z:this.z,a,stop,wall:false,hit:true,pellet:0});
    g.hitTarget(target,w.damage,2)
  }
  // The flash inflicts no damage, even after he picks up the handgun.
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
      x=dodge.x*5.62;z=dodge.z*5.62;this.pathClock=0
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
    if(this.armed)this.coverFire(g,dt);
    if(moved>dt*.147&&this.flash<.109&&!this.aim)this.a+=turn(this.a,Math.atan2(this.z-oz,this.x-ox))*Math.min(1,dt*14);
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

// Mission objects are deliberately separate from ordinary supply boxes.
// Supply pins (including “nearest ammunition”) cannot solve the key search.
const LOCKBOX={x:224.66,z:87.72};
const FIELD_ITEMS={
  power:{kind:3,name:'茶铺电闸',verb:'合闸',duration:1.65},
  truck:{kind:4,name:'失联货车',verb:'接通喇叭',duration:1.24},
  keyring:{kind:5,name:'警用钥匙',verb:'取钥匙',duration:.54},
  locker:{kind:6,name:'警用武器箱',verb:'开武器箱',duration:1.5}
};
const TRUCK_SITES=[
  [94,25,'货场北路西段'],[111.8,23,'北路中段'],[117.5,51,'货场中段的南北路'],
  [84,70,'货场西路口'],[146,68,'电台北边的十字路口']
];
function incidentPoint(id,p){
  const item=FIELD_ITEMS[id];
  return {event:id,...item,x:p.x,z:p.z,key:id,life:1}
}
class Incidents{
  constructor(g,slot){
    this.g=g;
    // A different stream for each incident. Replaying a checkpoint never
    // moves the evidence, rerolls a shop or changes a weapon's spread.
    const pick=(values,salt)=>values[Math.floor(seeded(Math.imul(g.supplySeed,619)+salt)()*values.length)];
    const districtRoll=seeded(Math.imul(g.supplySeed,7681)+13374)();
    const area=districtRoll<.62?2:districtRoll<.86?1:0;
    const candidates=SHOPS.filter(o=>!o.facility&&district(o.x)===area);
    this.place=pick(candidates,8103);
    // A run offers one or both detours. The precinct lead is guaranteed.
    const dispatch=pick([1,2,3,3],3569);
    this.available=[!!(dispatch&1),!!(dispatch&2)];
    this.shop=pick(SHOPS.filter(o=>o.menu==='tea'&&district(o.x)===0),1176);
    const [x,z,lane]=pick(TRUCK_SITES,4997);
    const van=MAP.find(v=>v.k==='van'&&v.x===x&&v.z===z);
    this.van=van;this.lane=lane;
    this.power=incidentPoint('power',{x:this.shop.x-1.045,z:this.shop.b-1.49});
    this.truck=incidentPoint('truck',{x:x+(van.w>van.d?0:-van.w*.5-1),z:z+(van.w>van.d?van.d*.5+1:0)});
    this.keyring=incidentPoint('keyring',{x:this.place.x+.52,z:this.place.b-2.68});
    this.locker=incidentPoint('locker',LOCKBOX);
    this.preface=pick([
      ['我的相机呢……还好，没进水。','那只箱子，你见谁开过？','押我的警察。我拍到他掉钥匙了。'],
      ['你们看，那箱子上还有血。','是押你来的那个人？','嗯。我记得他掉钥匙的地方。'],
      ['刚才那声响，你们听见了吗？','先别慌。知道箱子的钥匙在哪儿吗？','我翻下照片……拍到钥匙了！']
    ],8251);
    this.run=0;this.horn=0;this.alert=0;this.recall=0;this.lines=0;this.clock=0;
    this.started=false;this.info=false;this.hasKey=false;this.open=false;
    this.called=[false,false];this.done=[false,false];this.ranks=[];
    this.objects=[];this.bait={...this.truck,id:-2,r:.44};
    if(slot){
      Object.assign(this,slot,{done:[...slot.done],called:[...slot.called]});
      if(slot.open)g.cai.arm();
    }
    this.refresh()
  }
  save(){
    const {run,started,info,lines,clock,hasKey,open,alert,done,called}=this;
    return {run,started,info,lines,clock,hasKey,open,alert,done:[...done],called:[...called]}
  }
  refresh(){
    const g=this.g,items=this.objects;items.length=0;
    if(!g.stage&&this.available[0]&&!this.done[0])items.push(this.power);
    if(g.stage===1&&this.available[1]&&!this.done[1])items.push(this.truck);
    if(g.stage===2&&!this.open)items.push(this.locker);
    if(this.started&&!this.open&&!this.hasKey)items.push(this.keyring);
    for(const k in FIELD_ITEMS)this[k].life=items.includes(this[k])?1:0
  }
  broadcast(scene,who,words,priority=false){
    this.g.signal('exchange',{scene,who,words,priority})
  }
  get region(){return ['骑楼老街','南港货场','东港'][district(this.place.x)]}
  get directions(){return this.region+' · '+this.place.direction+'的'+this.place.name}
  get hint(){
    if(this.open)return '菜菜已装备 GLOCK 17';
    if(this.hasKey)return this.alert>0?'钥匙在手 · 突围 '+Math.ceil(this.alert)+' 秒':'带钥匙回警局开箱';
    if(this.info)return '钥匙 · '+this.place.name;
    return '武器箱上锁 · 听菜菜说'
  }
  get briefing(){
    const s=this.g.stage;
    if(s===0&&this.called[0]&&!this.done[0])return '茶铺复电 · '+this.shop.direction+'的'+this.shop.name+'。合闸可快跑、快装 90 秒。';
    if(s===1&&this.called[1]&&!this.done[1])return '失联货车 · '+this.lane+'。接通喇叭引开尸群，取走投掷物。';
    if(!this.started)return '';
    if(this.open)return '菜菜已拿到 GLOCK 17，会掩护你。相机仍可闪光。';
    if(this.hasKey)return this.alert>0?'钥匙已到手，先甩开尸潮。':'带菜菜回海港警察局，打开拘留室旁的武器箱。';
    if(this.info)return '钥匙在'+this.directions+'。回警局给菜菜取枪。';
    return '拘留室旁的武器箱上锁了，听听菜菜怎么说。'
  }
  title(item){
    if(item===this.locker)return !this.hasKey?'武器箱 · 已上锁':this.alert>0?'武器箱 · 先突围':'武器箱 · 可开锁';
    return item.name
  }
  button(item){
    if(item===this.locker&&(!this.hasKey||this.alert>0))return this.hasKey?'先突围':'已上锁';
    if(item===this.locker&&!this.canUse(item))return '等菜菜';
    return item.verb
  }
  canUse(item){
    return !!item?.life&&this.objects.includes(item)&&(item!==this.locker||!!(this.g.witness&&this.hasKey&&!this.alert&&dist(this.g.cai,item)<6.4&&this.g.revealed(this.g.cai)&&roomAt(this.g.cai)===this.g.room))
  }
  explain(item){
    if(item!==this.locker)return;
    const g=this.g;
    if(!this.started)g.say('武器箱上锁了 · 先救菜菜',1.94);
    else if(!this.hasKey)g.say(this.info?'菜菜说钥匙在'+this.place.name:'还缺钥匙 · 问问菜菜',1.72);
    else if(this.alert)g.say('先摆脱追兵 · '+Math.ceil(this.alert)+' 秒',1.3);
    else g.say('等菜菜进来，带他靠近箱子',1.6)
  }
  rescued(){
    if(this.started)return;
    this.started=true;this.refresh();
    this.g.signal('foundBox')
  }
  talk(){
    const g=this.g;
    if(this.lines>=5||this.open||this.hasKey)return;
    const i=this.lines++;
    const who=i===1?g.actor.meta.name:'菜菜';
    const words=i<3?this.preface[i]:i===3?'钥匙在'+this.place.direction+'的'+this.place.name+'。':'箱里有手枪，我能帮上忙。';
    if(i===3){
      this.info=true;g.stats.keyHints++;this.recall=38
    }
    this.broadcast('警局武器箱',who,words,true)
  }
  // Finite reinforcements. They come from streets with a live route to
  // the leader. A wave is spent only after the group has actually spawned.
  rank(tag,at,n,delay,heavy=false){
    this.ranks.push({tag,at,left:n,when:this.g.time+delay,heavy,tries:0})
  }
  spawnRanks(){
    const g=this.g;
    for(let i=this.ranks.length-1;i>=0;i--){
      const q=this.ranks[i];if(g.time<q.when)continue;
      const n=g.spawn(q.left,q.heavy,q.at);
      if(q.tag==='key')g.stats.keySpawns+=n;
      if(n)q.heavy=false;
      q.left-=n;
      if(!q.left||++q.tries>=6)this.ranks.splice(i,1);
      else q.when=g.time+.74
    }
  }
  take(item){
    const g=this.g;if(!this.canUse(item)){this.explain(item);return}
    if(item===this.power){
      this.done[0]=true;this.run=90;
      this.broadcast('茶铺复电','街坊','电来了！热茶和点心留给你们。',true);
      g.signal('tea',{x:item.x,z:item.z});g.say('茶铺复电 · 快跑、快装 90 秒',2.5);
      this.rank('power',item,5,.45)
    }else if(item===this.truck){
      this.done[1]=true;this.horn=12;this.nextHorn=0;
      const enc=g.encounters;
      for(let k=0;k<2;k++)if(enc.pouch[k]<POUCH_LIMIT){enc.pouch[k]++;g.stats.foundThrows[k]++}
      this.sender=new Uint16Array(W*D);g.island.fill(this.sender,item.x,item.z);
      this.broadcast('失联货车','司机录音','箱子给你们。喇叭响了就跑。',true);
      this.rank('horn',item,g.solo?8:10,0);
      g.say('喇叭诱敌 12 秒 · 取走投掷物',2)
    }else if(item===this.keyring){
      if(!this.info){
        this.info=true;g.stats.keyHints++;
        this.broadcast('警局武器箱','菜菜','没错！照片里就是'+this.place.name+'。',true)
      }
      this.hasKey=true;this.alert=9;this.lines=5;g.stats.keys++;g.stats.waves++;
      const n=g.solo?16:21;
      g.signal('alarm',{x:item.x,z:item.z,wave:true,source:'key'});
      this.rank('key',item,Math.ceil(n*.6),0);
      this.rank('key',item,Math.floor(n*.4),2.71,true);
      this.broadcast('警局武器箱','菜菜','就是这串！门外有脚步声。',true)
    }else if(item===this.locker){
      this.open=true;this.hasKey=false;this.alert=0;g.cai.arm();g.stats.armed++;
      this.broadcast('警局武器箱','菜菜','这把我会用。你看前面，我顾后面。',true);
      g.say('菜菜装备 GLOCK 17 · 自动掩护',2.25);
      g.signal('armed',{x:item.x,z:item.z});
      // Bank the optional detour before the long arena fight. A retry does
      // not reset a wounded boss or make the player fetch the key twice.
      if(g.boss)g.saveCheckpoint('警局武器箱',{x:224.18,z:89.02})
    }
    if(item===this.power||item===this.truck)g.stats.incidents++;
    this.refresh();this.spawnRanks()
  }
  attracts(e){
    return this.horn>0&&e.k<2&&dist(e,this.truck)<19&&this.sender[this.g.island.cell(e.x,e.z)]<26&&dist(e,this.g.p)>1.3
  }
  tick(dt){
    const g=this.g,s=g.stage;
    if(this.run>0)this.run=Math.max(0,this.run-dt);
    if(s<2&&this.available[s]&&!this.called[s]&&!this.done[s]&&(s?g.p.x>71:g.time>7.8)){
      this.called[s]=true;
      this.broadcast(s?'失联货车':'茶铺复电',s?'货场电台':'街坊',s?this.lane+'有货车，喇叭能引开它们。':this.shop.direction+'，'+this.shop.name+'的电闸跳了。',true)
    }
    if(this.horn>0){
      this.horn=Math.max(0,this.horn-dt);this.nextHorn-=dt;
      if(this.nextHorn<=0){this.nextHorn+=2.42;g.signal('horn',{x:this.truck.x,z:this.truck.z})}
    }
    this.spawnRanks();
    if(!this.started||!g.witness)return;
    this.clock+=dt;
    if(!this.hasKey&&!this.open&&this.lines<5&&this.clock>=[1.1,4.68,8.05,11.72,16.13][this.lines])this.talk();
    if(this.lines===5&&this.info&&!this.hasKey&&!this.open){
      this.recall-=dt;
      if(this.recall<=0&&this.place!==g.room&&!g.anchor?.nearby){
        this.recall=54;this.broadcast('警局武器箱','菜菜','照片上那块招牌，写的是'+this.place.name+'。')
      }
    }
    if(this.alert>0){
      this.alert=Math.max(0,this.alert-dt);
      if(!this.alert)g.say('钥匙已到手 · 回警局开武器箱',1.88)
    }
  }
}

;
// A field injector is an ability, never a gun in the armory. A dose is
// attached to a patient ID (one squad seat, or the rescued photographer).
// It keeps working while the operator moves, swaps control or is knocked down.
class FieldMedic{
  constructor(g,op){
    this.g=g;this.op=op;this.dose=null;
    this.decision=0;this.intent=null;this.focus=null;this.direction=null
  }
  person(id){return id===2?this.g.witness:this.g.squad[id]?.p}
  name(id){return id===2?'菜菜':this.g.squad[id]?.meta.name}
  wound(p){return onFoot(p)&&p.hp<100}
  canReach(p){
    const g=this.g,me=this.op.p;
    if(!this.wound(p)||!onFoot(me))return false;
    if(me===p)return true;
    if(roomAt(p)!==roomAt(me)||!g.revealed(me)||!g.revealed(p)||dist(me,p)>MEDKIT.reach||!g.island.sight(me,p,.04))return false;
    // Count both ends of the shot. The game view rejects covered or
    // offscreen partners, independently of the AI's hostile target pool.
    const visible=g.support.patientVisible;
    return !visible||visible(p)&&visible(me)
  }
  select(angle=null,auto=false){
    const me=this.op.p,aim=Number.isFinite(angle);
    let best=null,cost=Infinity;
    for(const q of [this.person(1-me.id),this.g.witness,auto?me:null]){
      if(!q||!this.canReach(q))continue;
      const self=q===me;
      if(auto&&q.hp>(self?30:q.id===2?35:45))continue;
      const dir=Math.atan2(q.z-me.z,q.x-me.x),delta=aim?Math.abs(turn(angle,dir)):0;
      if(aim&&delta>1.04)continue;
      // Tap priority is last stand, then the wounded teammate. Deliberate
      // aiming can override the priority when the escort is under attack.
      const score=aim?delta*110+dist(me,q)*.6+q.hp*.021:
        q.hp+(q.id===2?(auto?12:101):self?10:0)-(q.lastStand>0?125:0);
      if(score<cost){cost=score;best=q}
    }
    return best
  }
  clearAim(){this.focus=null;this.direction=null}
  holster(){
    this.op.injector=false;this.intent=null;this.decision=0;this.clearAim()
  }
  interrupt(member){
    if(this.dose?.id===member.id)this.dose=null;
    if(member===this.op){this.holster();member.aidPose=null}
  }
  available(){
    const op=this.op;
    return this.g.status==='play'&&onFoot(op.p)&&op.p.cd<=0&&!op.swing&&!op.toss&&!op.aidPose
  }
  prepare(){
    const op=this.op;
    if(op.searching)this.g.cancelSearch();
    op.aimTarget=null;op.trigger=op.aiming=op.cycling=false;
    op.reloading=op.burst=op.swap=op.reachDown=op.p.bloom=0;
    op.lock=null;op.think=0
  }
  toggle(){
    const op=this.op;
    if(!op.controlled||!this.available())return false;
    if(op.injector){this.holster();op.signal('swap');return true}
    this.prepare();op.injector=true;op.signal('drawMedic');return true
  }
  aim(angle){
    this.direction=Number.isFinite(angle)?angle:null;
    return (this.focus=this.select(this.direction))
  }
  release(angle=null,self=false){
    const op=this.op;
    if(!op.controlled||!this.available()||!self&&!op.injector)return false;
    const target=self?op.p:this.select(angle);
    this.clearAim();
    if(!target||!this.wound(target)){
      const buddy=this.person(1-op.id);
      op.say(self?'生命值已满':buddy&&!onFoot(buddy)?'队友已倒地 · 靠近救援 '+MEDKIT.rescue+' 秒':
        (this.wound(buddy)||this.wound(this.g.witness))?'对准同一区域内的伤员 · 射程 '+MEDKIT.reach+' 米':
        '暂无受伤队友 · 长按自疗',1.27);
      return false
    }
    return this.treat(target)
  }
  treat(target){
    const g=this.g,op=this.op,p=op.p,self=target===p;
    if(!this.available()||!this.canReach(target))return false;
    const amount=g.heal(target.id,self?MEDKIT.selfBurst:MEDKIT.burst,'injector');
    if(!amount)return false;
    this.prepare();this.holster();
    if(!self)p.a=Math.atan2(target.z-p.z,target.x-p.x);
    const duration=self?.54:.41;
    op.aidPose={self,remaining:duration,duration,a:p.a};
    this.dose={id:target.id,left:MEDKIT.ticks,until:1,step:self?MEDKIT.selfStep:MEDKIT.step};
    p.cd=op.meta.cd;op.skillFX=.38;
    g.stats.injections++;g.stats.pulses++;g.stats.active[op.id]++;
    g.stats.restored+=amount;
    if(self)g.stats.selfShots++;
    op.signal('inject',{id:target.id,x:p.x,z:p.z,a:p.a,tx:target.x,tz:target.z,self});
    return true
  }
  pose(dt){
    const op=this.op,p=op.p,shot=op.aidPose;
    op.aimTarget=null;op.trigger=false;op.aiming=false;
    if(shot){
      p.a=shot.a;
      if((shot.remaining-=dt)<=0)op.aidPose=null
    }else{
      let q;
      if(op.controlled)q=this.aim(this.direction);
      else q=this.person(this.intent);
      if(q&&q!==p&&this.canReach(q)){
        const a=Math.atan2(q.z-p.z,q.x-p.x);
        p.a+=turn(p.a,a)*Math.min(1,dt*22)
      }else if(Number.isFinite(this.direction))p.a=this.direction;
      else if(p.v>.16)p.a+=turn(p.a,p.heading)*Math.min(1,dt*13)
    }
  }
  update(dt){
    const op=this.op,t=this.dose,g=this.g;
    if(t){
      const q=this.person(t.id);
      t.until-=dt;
      while(t.left>0&&t.until<=1e-7&&this.wound(q)){
        g.stats.restored+=g.heal(t.id,t.step,'recovery');
        t.left--;t.until+=1
      }
      if(!t.left||!this.wound(q))this.dose=null
    }
    if(op.controlled||!this.available())return;
    // Give the follower time to draw and commit. No manual gesture or
    // charge is carried across a change of leadership.
    this.decision-=dt;
    if(this.decision>0)return;
    if(this.intent!==null){
      const q=this.person(this.intent);
      this.holster();
      if(q&&this.select(null,true)===q&&this.treat(q))return
    }
    const q=this.select(null,true);
    if(q){
      this.prepare();op.injector=true;this.intent=q.id;this.decision=.54;
      op.signal('drawMedic')
    }else this.decision=.18
  }
}

// All actives are resolved by seat in the simulation. UI input is just
// a world-space request. Ownership survives a swap, interruption or revive.
class Teamwork{
  constructor(game){
    this.g=game;
    this.roy=game.squad.find(op=>op.hero===0);
    this.liu=game.squad.find(op=>op.hero===1);
    this.jiu=game.squad.find(op=>op.hero===2);
    this.yun=game.squad.find(op=>op.hero===3);
    this.yue=game.squad.find(op=>op.hero===MEDIC);
    this.clinic=this.yue?new FieldMedic(game,this.yue):null;
    this.charge=null;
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
    if(this.g.cai){this.g.cai.target=null;this.g.cai.targetFor=0}
    this.lastFrame=null
  }
  inView(e){
    const g=this.g;
    if(g.solo&&!g.cai?.armed||e.hp<=0||e.sleep||e.lured||!g.revealed(e)||dist(g.p,e)>7.5)return false;
    if(e.k===ANCHOR&&(g.room||!g.anchor?.onStreet))return false;
    if(this.lookAt&&!this.lookAt(e))return false;
    return g.island.sight(g.p,e)
  }
  // Rendered games count only elapsed time between visible frames.
  // Headless simulations use a conservative leader-centred sight radius.
  observe(){
    if(this.g.solo&&!this.g.cai?.armed)return;
    const g=this.g,dt=Math.min(.1,g.time-(this.lastFrame??g.time));
    this.lastFrame=g.time;
    for(const e of g.enemies){
      e.seen=this.inView(e)?Math.min(.5,(e.seen||0)+dt):0
    }
  }
  target(op,request){
    const p=op.p,h=op.hero;
    if(h===MEDIC){
      const t=this.clinic.focus||this.clinic.select();
      return t?{x:t.x,z:t.z,d:dist(t,p),a:Math.atan2(t.z-p.z,t.x-p.x),ok:true}:{x:p.x,z:p.z,d:0,a:p.a,ok:false}
    }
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
    if(op.hero===MEDIC)return request?.self?this.clinic.release(null,true):this.clinic.toggle();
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
      // Capture the point BEFORE the first movement tick. A stopped
      // dash, a swap and a knockdown cannot relocate the planted charge.
      this.charge={x:p.x,z:p.z,owner:seat,a:to.a,left:DASH_CHARGE.fuse,pending:true,r:DASH_CHARGE.radius};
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
  advanceCharge(dt){
    const g=this.g,q=this.charge;
    if(!q)return;
    if(q.pending){
      if(this.liu.dash)return;
      q.pending=false;q.beep=1.2;
      this.liu.signal('armCharge',{x:q.x,z:q.z});
      return
    }
    q.left-=dt;
    if(q.left>1e-7){
      if(q.left<=q.beep){
        this.liu.signal('chargeTick',{x:q.x,z:q.z,urgent:q.beep<.6});
        q.beep-=q.beep>.7?.57:.33
      }
      return
    }
    this.charge=null;g.quiet=0;g.stats.blasts++;
    this.liu.signal('burst',{x:q.x,z:q.z,r:q.r,k:0,charge:true});
    for(const e of g.enemies){
      if(e.hp<=0)continue;
      const d=dist(e,q);
      if(!e.sleep&&d<14)e.awake=true;
      if(d>q.r||!g.island.sight(q,e,.026)||e.sleep&&!g.revealed(e))continue;
      const power=Math.round(lerp(DASH_CHARGE.core,DASH_CHARGE.edge,d/q.r));
      if(e.k<2){e.stun=Math.max(e.stun,.44);e.windup=0;e.kx=(e.x-q.x)*2.92;e.kz=(e.z-q.z)*2.92}
      g.hitTarget(e,power,q.owner,-1,false,q);
      if(e.hp<=0)g.stats.blastKills++
    }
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
    const map=e.k===ANCHOR?this.g.anchor.field:this.g.island;
    map.move(e,(edge-front+.004)*u,(edge-front+.004)*v);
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
  // Off duty, the dog can settle at Yue's knee. This is still Roy's
  // normal heel state: keep sniff range, line of sight and commands.
  restByYue(dt){
    const g=this.g,d=this.dog,p=this.roy.p,y=this.yue.p;
    const quiet=d.mode==='heel'&&!this.risk&&p.hp>0&&y.hp>0&&p.v<.16&&y.v<.16&&
      !this.roy.trigger&&!this.yue.trigger&&!this.yue.injector&&!g.boss&&
      roomAt(p)===roomAt(y)&&dist(p,y)<3.21&&
      !g.enemies.some(e=>e.seen>0&&dist(e,p)<7.5);
    d.rest=quiet?(d.rest||0)+dt:0;
    if(d.rest<1.6)return null;
    const a=Math.atan2(p.z-y.z,p.x-y.x);
    for(const offset of [1.04,-1.04,.72,-.72]){
      const q={x:y.x+1.17*Math.cos(a+offset),z:y.z+1.17*Math.sin(a+offset)};
      const range=dist(p,q);
      if(range>1.14&&range<2.91&&roomAt(q)===roomAt(p)&&g.island.easy(q.x,q.z,.32)&&
          g.island.sight(p,q,.28)&&g.island.sight(y,q,.28)&&g.island.sight(d,q,d.r))return q
    }
    return null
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
    const visit=this.yue&&this.restByYue(dt),run=d.mode==='run',to=run?d.to:visit||this.heel();
    d.visiting=!!visit&&dist(d,visit)<.2;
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
      const look=this.risk||(d.visiting?this.yue.p:null);
      const a=look?Math.atan2(look.z-z,look.x-x):p.a;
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
    if(this.charge)this.advanceCharge(dt);
    if(this.clinic)this.clinic.update(dt);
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
const sculptNames=['Roy','Liu','Jiu','Yun','Rouxiaoyuan','Caicai','Yue'];
function makeSolidHead(parent,hero){
  const maps=actors.heads[hero],name=sculptNames[hero],puppy=hero===4;
  if(!maps||!maps.face||!maps.cap||!maps.mesh)throw Error(name+' 缺少模型或贴图');
  const expressive=name==='Yue';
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
    if(expressive){
      // A small additive expression in the same 448-unit space as the
      // neutral sculpt. Nose, pupils, hair, visor and collar stay anchored.
      const shape=new Int8Array(n*3);
      for(let i=0;i<n;i++){
        if(id[i]!==1)continue;
        const f=448*pos[3*i],a=-448*pos[3*i+2],x=Math.abs(a),v=235-448*pos[3*i+1];
        if(f<87||x>122||v<145||v>314)continue;
        const face=smooth(87,139,f)*smooth(4,17,x)*smooth(119,97,x);
        const ridge=bump(v,224-.27*(x-25),21.6);
        const inside=bump(x,26,32.5),outside=bump(x,79,29.5);
        const orbit=bump(x,60,40);
        const lids=orbit*(1.73*bump(v,239,12.1)-.94*bump(v,280,10.6));
        const pull=inside*(a<0?8.8:9.6)-outside*(a<0?3.1:4.1);
        const offset=3*i,k=face*9;
        shape[offset]=Math.round(k*(ridge*inside*2.6+.91*orbit*bump(v,285,14)));
        shape[offset+1]=Math.round(-k*(pull*ridge+lids));
        shape[offset+2]=Math.round(k*Math.sign(a)*inside*ridge*4.81)
      }
      geo.setAttribute('focusShape',new T.BufferAttribute(shape,3))
    }
    geo.setIndex(new T.BufferAttribute(new Uint16Array(b.buffer,b.byteOffset+offset,length),1));geo.computeBoundingSphere();
    return geo
  });
  const mat=new T.ShaderMaterial({
    defines:expressive?{MEDIC_FACE:1}:{},
    side:T.DoubleSide,uniforms:{focus:{value:0},collar:{value:new T.Matrix4()},faceMap:{value:maps.face},hairMap:{value:maps.cap},art:{value:maps.detail||maps.face}},
    vertexShader:`attribute float sector;
      attribute vec4 throat;
      #ifdef MEDIC_FACE
        attribute vec3 focusShape;
        uniform float focus;
      #endif
      uniform mat4 collar;
      varying vec3 actual;varying vec3 radial;varying vec2 coord;varying float part;
      varying vec3 tint;
      void main(){
        coord=uv;part=sector;tint=throat.rgb;
        vec3 pt=position,n=normal;
        #ifdef MEDIC_FACE
          pt+=focusShape*(focus/(448.*9.));
        #endif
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
const crewScale=[.736,.726,.764,.727,0,.727,.753];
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
function placeHands(arms,chest,weapon,tool,liu,w,motion,attack,dead,t,cycle,reach=0,clock=0,guard=null,toss=null,self=0){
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
    if(self&&!right){
      contact.lerp(V(.544,1.365,-.098),self);
      back.lerp(V(-.046,-.017,-.086),self)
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
    if(self&&s<0)hand.quaternion.slerp(angleQ([-.71,-.48,.301]),self);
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
// A dedicated tool lives on the weapon socket. The equipped primary and
// sidearm retain their magazine, fitted parts and object while it is drawn.
function fieldInjector(parent){
  const g=group(parent),b=new Body(),ceramic=0xf2f2ec,grip=0x233244,jade=0x168e93,light=0x47f1de;
  b.profile([[-.128,.068],[.245,.068],[.299,.019],[.29,-.043],[.124,-.089],[.035,-.089],[-.042,-.279],[-.142,-.27],[-.087,-.058],[-.151,-.026]],.119,ceramic,0,.017);
  b.profile([[-.065,-.079],[.03,-.086],[-.04,-.258],[-.13,-.256]],.129,grip,0,.014);
  b.box(-.085,-.269,0,.124,.032,.135,jade,0,.008);
  b.box(.115,.016,0,.235,.111,.143,jade,0,.018);
  for(const s of [-1,1]){
    b.box(.116,.016,.075*s,.206,.082,.016,light,0,.007);
    b.box(.115,.016,.085*s,.061,.019,.008,ceramic);
    b.box(.115,.016,.085*s,.02,.063,.008,ceramic);
    b.box(-.072,.016,.064*s,.049,.018,.014,grip,.315,.003)
  }
  // Illuminated cartridge, stopper, barrel collar and atraumatic tip.
  b.tube(.061,.086,0,.055,.04,grip,18);
  b.tube(.061,.14,0,.042,.095,light,18);
  b.tube(.061,.196,0,.053,.035,jade,18);
  b.tube(.061,.215,0,.049,.015,ceramic,18);
  b.rod([.249,0,0],[.309,0,0],.065,grip,.06,16);
  b.rod([.31,0,0],[.327,0,0],.062,light,.058,16);
  b.rod([.327,0,0],[.382,0,0],.054,ceramic,.041,16);
  b.rod([.382,0,0],[.395,0,0],.04,jade,.031,16);
  b.done(g,figurePaint());g.visible=false;
  return {g,tip:group(g,.395),mag:group(g),seat:0,front:.395,kit:{pistol:true,period:.41}}
}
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
  }else if(hero===MEDIC){
    b.tube(0,.745,0,.044,.884,0xbac8d0,12,.05);
    b.tube(0,.415,0,.055,.148,0x1f9096,12);
    b.tube(0,1.01,0,.058,.304,0x1e3645,12);
    for(let j=0;j<3;j++)b.tube(0,.92+.079*j,0,.06,.021,0x6aefdc,12);
    b.ov(0,1.158,0,.059,.047,.059,0x1e858e)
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
  const modelId=actorIndex(index),head=makeSolidHead(chest,modelId);head.scale.setScalar(crewScale[modelId]);
  const arms=[-1,1].map(s=>armJoints(upper,s)),legs=[-1,1].map(s=>legJoints(hips,s,liu));
  const shadow=blob(root,0,0,1.69,1.43),kit=group(upper),tool=handWeapon(upper,index);
  const shield=index===2?makeShield(chest):null;
  const gadget=index===3?makeSpider(chest,true):null;
  const injector=index===MEDIC?fieldInjector(upper):null;
  const joints={arms,legs,hips,chest,kit,tool,injector,stance:0};
  const body=crewBody(rig,modelId,joints,upper);
  const syncNeck=()=>{head.updateMatrix();head.userData.fitNeck()};
  let weapon,primary,holdBlend=.84,lastClock=-1;
  function pose(g,clock,display=false,animate=false){
    const treating=injector&&(g.injector||g.aidPose)&&onFoot(g.p);
    const shot=treating&&g.aidPose;
    const progress=shot?clamp(1-shot.remaining/shot.duration,0,1):0;
    const self=shot?.self?smooth(0,.32,progress)*(1-smooth(.73,1,progress)):0;
    const {p}=g,w=treating?injector.kit:g.w,motion=clamp(p.v/2.84,0,1),breath=Math.sin(clock*3.71+index*2)*.013;
    const dead=!onFoot(p),search=dead||g.swing||g.trigger?0:smooth(0,1,g.reachDown||0),kneel=dead?1:search*1.38;
    const swing=clamp(1-(g.swing||0)/.51,0,1),attack=g.swing>0,slash=Math.sin(swing*PI);
    const t=treating?0:g.reloadPct,reload=Math.sin(PI*t),kick=clamp(g.burst/.09,0,1)**2;
    const phase=clamp(1-g.pace/w.period,0,1);
    const cycle=(w.bolt||w.pump)?Math.sin(clamp((phase-.19)/.53,0,1)*PI):0;
    const swap=Math.sin(PI*clamp(g.swap/(w.pistol?.15:.29),0,1));
    const lowReady=treating?0:display?1:!g.trigger&&!g.aiming&&g.burst===0?.84:0;
    const step=clock-lastClock;lastClock=clock;
    if(injector){
      const brow=head.userData.surface.material.uniforms.focus;
      const attention=dead ? 0 : treating ? .84+self*.16 :
        g.aiming||g.trigger ? 1 : Math.max(search*.83,reload*.71,slash*.62);
      brow.value=step>0&&step<.18?lerp(brow.value,attention,1-Math.exp(-step*(attention>brow.value?16:9))):attention
    }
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
    if(treating){head.rotation.z-=.07+self*.183;head.rotation.y+=self*.281}
    head.position.y=(index===MEDIC?1.813:liu?1.887:1.882)+breath*.17+.012*gait*rise;
    syncNeck();
    const key=[g.w.i,...g.w.mods].join('/');
    if(!primary||primary.key!==key){
      kit.clear();primary=gunObject(g.w.i,g.w.mods,kit,false);
      primary.g.scale.setScalar(g.w.pistol?1.14:g.w.i===1?.918:g.w.i===6?.814:.855)
    }
    weapon=treating?injector:primary;
    if(injector)injector.g.visible=!!treating;
    kit.visible=!treating&&!attack&&!dead&&!g.guard;tool.visible=attack&&!dead;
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
    if(treating){
      if(self){
        gun.position.lerp(V(.478,1.439,.087),self);
        gun.quaternion.slerp(angleQ([.04,1.914,-.302]),self)
      }else if(shot){
        gun.position.x-=.086*Math.sin(progress*PI);
        gun.rotation.z+=.103*Math.sin(progress*TAU)
      }
    }
    gun.updateMatrix();
    if(attack){
      const a=sweepAngle;
      tool.position.set(.328+.304*Math.cos(a),1.284+Math.cos(swing*PI)*.21,.449*Math.sin(a));
      tool.rotation.order='YXZ';tool.rotation.set(0,-a,-1.419+.696*Math.cos(PI*swing));
      tool.updateMatrix()
    }
    placeHands(arms,chest,weapon,tool,liu,w,motion,attack,dead,t,cycle,search,clock,g.guard,g.toss,self);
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
  let intent=0,excited=0,lastTime=-10;
  function pose(d,t,y=0,scale=1){
    root.visible=true;root.position.set(d.x,y,d.z);root.rotation.y=-d.a;root.scale.setScalar(scale);
    const speed=d.v||0,phase=(d.phase||0)/TAU;
    const bark=d.anim>0?Math.max(0,Math.sin((1.74-d.anim)*14.9)):0;
    const dt=t-lastTime;lastTime=t;
    const target=d.sniff&&speed<.88&&!d.anim?1:0;
    const blend=dt<0||dt>.21?1:1-Math.exp(-dt*7);
    intent=lerp(intent,target,blend);
    excited=lerp(excited,d.visiting&&!target&&!d.anim?1:0,blend)
    for(let i=0;i<base.length;i++){
      bones[i].position.fromArray(base[i][2]);bones[i].quaternion.fromArray(base[i][3])
    }
    const stride=smooth(.06,1.5,speed),running=smooth(2.1,3.8,speed);
    clip('Idle',t/frames.Idle.duration,1-stride);
    clip('Idle_2_HeadLow',t/frames.Idle_2_HeadLow.duration,intent);
    clip('Walk',phase,stride*(1-running));clip('Gallop',phase,running);
    bones[6].rotateX(.182*bark-.103*intent);bones[7].rotateX(.143*bark);
    bones[7].rotateZ(.126*excited*Math.sin(t*2.4));
    bones[31].rotateY((.18+.075*running)*Math.sin(t*8.3)+.235*excited*Math.sin(t*14.7));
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
const crewResources=['roy','liu','jiu','yun','dog','cai','yue'];
// Resource slots 4 and 5 are the dog and the civilian in saved art packs.
function actorIndex(hero){return hero===MEDIC?6:hero}
function teamRigs(team){
  const ids=new Set(team.map(actorIndex));
  if(team.includes(0))ids.add(4);
  return [...ids]
}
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
    this.lamp=group(arms[1].hand,.045,.254,-.195);
    // The camera stays attached to the right wrist. Only the free hand
    // changes pose, with contact measured in the service pistol's space.
    this.pistol=gunObject(3,[0,0,0],arms[0].hand,false);
    this.pistol.g.position.set(.051,.178,.055);
    this.pistol.g.scale.setScalar(1.14);
    this.pistol.g.visible=false
  }
  tip(){return this.root.visible&&this.pistol.g.visible?this.pistol.tip.getWorldPosition(V()):null}
  pose(c,t){
    const {root,upper,chest,head,body,hips,joints:{arms,legs}}=this;
    const dead=c.hp<=0,waiting=!c.free,move=clamp(c.v/2.84,0,1),hurt=(c.hit||0)*.6;
    const p={a:c.a,v:c.v,pose:c.phase,heading:c.v>.15?Math.atan2(c.vz,c.vx):c.a};
    if(Math.abs(turn(p.a,p.heading))>1.57&&c.flash<=0&&!c.aim)p.a=p.heading;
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
    const draw=1-clamp(c.draw/.49,0,1),aim=clamp(c.aim/.19,0,1)*(1-lift);
    const kick=clamp(c.burst/.094,0,1),load=Math.sin(PI*c.load/ARMS[3].reload);
    const gun=this.pistol;
    gun.g.visible=c.armed&&!dead;
    gun.mag.position.set(gun.seat-.052*load,-load*.196,0);
    if(gun.bolt)gun.bolt.position.x=-kick*.06;
    const right=arms[1].hand;
    right.rotation.set(.026*Math.sin(c.phase)*move,-.046,-.172+lift*.235+.053*move*Math.cos(c.phase)-lean*.52,'YXZ');
    const trigger=V(.473+lift*.047+move*.033,1.208+breath+lift*.244+move*.046*Math.cos(c.phase),.172+move*.047*Math.sin(c.phase));
    for(const arm of arms){
      const s=arm.s;
      const origin=V(.015,1.547,.292*s).applyQuaternion(chest.quaternion);
      const holding=s<0&&gun.g.visible;
      const grip=s>0?trigger:holding?
        V(.322+.128*draw+.278*aim-.073*kick-.132*lift-.099*load,1.027+.208*draw+.203*aim+.022*kick-.113*lift+.069*load+breath,-.341+.113*aim-.038*load):
        V(.169,-.085,-.241).applyQuaternion(right.quaternion).add(trigger);
      solveGrip(arm,chest,origin,grip,V(-.36,-1,.65*s),V(-.099,-.038,.012*s),...ARM_BONES[0]);
      if(holding)arm.hand.rotation.set(-.32*load,-twist*aim+.126*(1-aim)-load*.394,
        -.64*(1-aim)+.033+.176*kick-.66*lean+.28*load-.238*lift+.048*move*Math.cos(c.phase)*(1-aim),'YXZ');
      else if(s<0){arm.hand.quaternion.copy(right.quaternion);arm.hand.rotateX(-.39);arm.hand.rotateZ(1.148)}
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
  if(o.library)return cloudFacade(b,root,o);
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
  if(o.zhongshan)zhongshanRow(b,root,o);
  else if(o.x<LOCKS[0].x)oldFacade(b,root,o,arcadeLane(o));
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
  snackFascia(name,o);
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
  // Wind from the promenade bends the outer crowns away from shop names.
  // The bases stay in place, including their cover and shadows.
  const tea=o.x===4&&o.z===48,inn=o.x===37.5&&o.z===48;
  const h=o.h+(tea?.92:0),offset=tea?-.903:inn?.968:Math.sin(o.x*5)*.58;
  const path=t=>[offset*t*t,t*h,-.29*t*t];
  for(let j=0;j<14;j++)b.rod(path(j/14),path((j+1)/14),.242-j*.007,[0x98623d,0xaa7546,0x835038][j%3],.207-j*.007,7);
  for(let j=0;j<11;j++){
    const a=o.z+j*2.4;
    const trim=tea&&Math.cos(a)>.4||inn&&Math.cos(a)<-.4;
    const l=(j<7?2.614+Math.sin(j)*.37:1.683)*(trim?.74:1);
    frond(b,offset,h-.08,-.29,a,j<7?.298+(j%3)*.1:1.066,l,j<7?.43:.323,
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
  snackFascia(label,o);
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

// Hand-lettered enamel fascia. The cup and the iced coconut bowl are
// baked once into the sign, with no additional overlay or map markers.
function snackFascia(sign,o){
  if(!o.menu)return;
  const id='shopfront.'+o.name,tea=o.menu==='tea';
  if(!signCache.has(id)){
    const tex=texture(960,192,(c,w,h)=>{
      const trim=tea?'#fff0b4':'#e8fff0',base=tea?'#982c18':'#0a5d5a',ink=tea?'#602a1b':'#0f5958';
      const oval=(x,y,u,v,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,u,v,0,0,TAU);c.fill()};
      c.fillStyle=base;c.fillRect(0,0,w,h);
      c.strokeStyle=trim;c.lineWidth=5;c.strokeRect(7,7,w-14,h-14);
      c.lineWidth=2;c.strokeRect(16,16,w-32,h-32);
      for(const x of [29,w-29])for(const y of [29,h-29])oval(x,y,4,4,'#e5bc77');
      c.lineCap='round';c.lineJoin='round';
      c.save();c.translate(122,96);
      oval(0,0,74,74,tea?'#e7b746':'#bdebcf');oval(0,0,68,68,trim);
      oval(-3,36,47,7,ink);
      c.lineWidth=7;c.strokeStyle=ink;
      if(tea){
        c.beginPath();c.arc(32,1,16,0,TAU);c.stroke();
        c.fillStyle=ink;c.beginPath();c.moveTo(-42,-17);c.lineTo(33,-17);c.quadraticCurveTo(29,45,-4,31);c.quadraticCurveTo(-37,44,-42,-17);c.fill();
        oval(-5,-17,37,9,ink);oval(-5,-17,30,5,'#d99d3f');
        c.lineWidth=5;
        for(let i=-1;i<=1;i++){
          c.beginPath();c.moveTo(-6+13*i,-33);c.bezierCurveTo(0+13*i,-43,-13+13*i,-42,-5+13*i,-53);c.stroke()
        }
      }else{
        c.beginPath();c.moveTo(18,4);c.lineTo(42,-36);c.stroke();
        c.fillStyle=ink;c.beginPath();c.arc(0,-5,49,0,PI);c.fill();
        oval(0,-5,49,9,ink);
        for(const [x,y,r,col] of [[-28,-15,12,'#c24728'],[-6,-26,14,'#edb331'],[18,-18,12,'#539344'],[-6,-9,10,'#793716'],[32,-10,7,'#de6a33']])oval(x,y,r,r,col);
        oval(0,-2,40,4,'#84cdc9')
      }
      c.restore();
      c.fillStyle=trim;c.font='900 119px "Songti SC","STSong","PingFang SC",serif';c.textAlign='center';c.textBaseline='middle';
      c.fillText(o.name,552,102,673);
      c.fillStyle=tea?'#ffda7d':'#dfe880';c.fillRect(905,62,6,68);
    });
    tex.anisotropy=4;
    signCache.set(id,new T.MeshBasicMaterial({map:tex,color:tea?0xffdbb6:0xdefff8}))
  }
  sign.material=signCache.get(id);
  sign.scale.x*=1.13;sign.scale.y*=1.28;
  sign.name=o.name
}

const CLOUD_MODEL={"shell":"PhyfvYIdoL7+54PQ3bkPHte+5/GE0tHBBB7XvhnWi8eEucYhib7kA4TYlb1zIei99P2C34LBcSHXvQbyguHSxYwhSr4V5YbcXMllIsu+J8qUzPu5WyXLvt0cic1mvXsmYb7tIofRgMFGJum9+xeD323FUSbrvQgOgugTyjomWr4UAIPshjbpJvW+8qGsoCk7mCasvv24l67CPnwmvb4Gw5G4CUKvJgC/E9iJxSgqUim4vuyop6cXL88oO77zuJiuBjKKKBS+9b2VsUkzsSeovvOuoKfsNkIo4r3+04nB2DpIKN29A9eIys0+MClEvhD2gtjBQeIo2L4eE4bXLCXAKrq+6MWStCYsOirZvfTsg8cXLz0qlb346oPLAzNBKm69/eqD0O42RSqAvQX+gdsvO8kq9b0OCoLfZyUKLZO+7iCG2DIq/ywOvvIDgtYZL6stL77+LYnZBDOULUe+BCqI2u82Yy1/vgsvi9ocOhItv74TM43ZZD5gK7++Gy+N2Ma9MAqowPLvg+SBwZYJfMAD+YHrPsUJCpvAEgiC5gq6RA6+wOfxhNU5vYsNYcD++4HY6sFQDoPAFA2Dy9DEUw3lwCQii78/uSgSkcDs84PLA74zEmTADPyCwx3ByxHpwDYWj6szth8W2cDd8IfIp7m0FTrA+PCCxkW+hRVgwBPvhLvJwD0WF8E59I+kn7W7GYfA2u+Iyqy5pRjVv/Prg8aYvaQY2L8N5oS+38HEGaXAOdKYoau5mRp+v/LphMmYvZgaY78K4IXDvbS4HVzAz/mLzvbFVh2kwDmzrJS6toQejL/b+IfSP8V/H/a+IcyRxGbJIx8QwTars5IctKshccDNCIzOuLZ1IV6/1wSI0yjKeSAowC60pam3zbYh88Ayq7Ccj7UWJnrAzh+Qwrq2ZiScv9QSistTzV4lAb8d8YXh+tEuJTjAJNiNyzk6IiXFweuM0JZqProkjcD2m7ORrEK7JBPAA66foKNGZSVbwB3eib4z0Fcmfr8a/IThENVgJqDAIdqLy2kypSbFweqI3a4sNPYmgr/skMieObnzKc7A3TiUvKW6UyiPv+QwjsOQvpwo6b7wM43KgMGkKRC/9jWNzWvFtSn2vgEwitZWyYspD78LJ4jgKcwrKOa+EhiF6TzOUig+vxQZhecy0FIojb8WDYTmh9E1KkrAFCKH4CHVRCmHwBcShODAITkprsHomrm4SyWpKMjB64/LwDsohCivwOyM0LkDL80nnb/tlb+mfUbKKbvAKR6My1K9HSt4wOxClcC5zQQrLcANM43bYB3YKrnA4buarWYglioGwOO4m6xGJtQpGr/qp6iojUMKKyrAJzKSzYDBuytDwPZJmcZrxeUrKsD+RpbMVcnYKznABkGT02cdpSw4wOAGhdA6IjksCr/j7YbKvj8+LJS/IEKY0ENCBS6+wSZGncnYHdIu2MDiMY/W6yBWL33A6TyT1V0iNy6Fv+svjNdJJmYuBL/0P5LWNCq2Lt6++DuQ1j87Vy+QwBZNndJ0Psku/sAdSJvOTyXPLxjA8keY1DkpEDDkv/hOnNNtLvExbcEAV6PWFDAkMNO/BE+d1AQzCjDnvwhMmtTuNsgvGcAOTJvVsiKaAF3C6OmF7k0l1v8/wvO3mekyKo//9sH4tpnnGS/r/ovC/qCt2AQz8f6UwgKhrNmcNjH/bsIHoazb2zpK/9TCDp2x16c+oABjwha6mO23vU4CrMLpzI7kf8HZAVbC98OR7GvFuwE7wgLDkPatyd4BXcIKx4/+SiUnAdnB7PyD6jEqIwE7wfPug/IYLyEB7MD64oX5VzPJAcXA/PGC+e82HQLRwATnhP3dOhkCI8EO3If9gEJYAqrCIc2R8uu5zAWLwt3bjNyxzYcCncIQzY3/kSGSAY7C4wyF3UslwwIlwugkicUtKkADj8HsOZC2Fy8oA+/A9CWHzQgyJAPCwPkUg9/GPhwDk8EY7YX4lb0NBqHB7+OG5oDBDAYqwfrkhPJrxQsGE8EG6YP7WMkLBlbBEfGD/kPNDQblwRb0g/z/0A8Gk8IfE4bpSSqaBN/C7HHJsBUvxAThwe5erZ/2MoUF/sHySpqhPjeeBX7B9UaXpys7sAVpwQEsicAYP7YFtMENHYXO6ULsBWbCFRuGzgc2rQbqwutxyprUOjwHi8LxZbSMbT6PB3zC+1WikQa2OQrEwtDljdNBuZAJwsHh6YfaW8n9CUfBHReG2cnNhwlQwiYqjsMetSMOSsLO7I3QR8lrDYTCNEajkmbLAgyGwiw5mKfExkcPcMJBR62CUrWZEbHB1vCJzNHEQxFpwkA1oIjNsh8SucLH7ZDL6bHWFanCwvCSyf7CZBWTwmP+sHifsaAZVMK/85TJtcMgGVTCU8O2d+3EYRu2wU64unxrsYodD8K6+ZbKt8dFHTbCPqPFdg3Kbx5Vw0Cb1m1nsW0h7MG8B5XKrNHUIhXCLpnGi2NCOCNWwuyPyn6VRtQiBcIGq6KRzErJIprCFbmZntux3iVUwr4lmr3w1cAk78Eoq6ujFD/YI9TC5YjhiTxKBSWUwSrsir3aTLglrcI3AY2/TdnhJUnCJLieqxjd2SbcwiOsp6PLLjAnUcLrhuK53za3JZXC6YjepERIWSaqwCwFicinS2QmHMI2DI7CobXkKS7Czz+dtwPZTCk2wRoBhNki3jIpKsId5ofIMR5hKd3C7IvUzZYqySfDwu2G4sM3SuMposI3KJXAt91dK2jCEyyK16AWKCvMwuGoqqk3GY4qg8LknrSycLoELcDC4VOlvcW9tC2Hwu1ZqMKAwcst98H0V6TFa8X2Lc3B/FajylXJ9i3MwQNToM5Azcwt7MEJTpzRPdAZLBPBDUCT1lzRxC1ewgxLmtJQ1UwtfcIOQ5XT/tgDLBrCETSN18sVUy2Ywtn+h8tQGjUsIcHb7ojFCkYgLbDCMEahxGwZJi9IwuBBmNUOHhAxnsLnUaHUjiG1MXfC7lyr1U8lzDHiwfJap9UoKmYyBcL5XqvX4DJBMvTBCV2q2e82wDHwwQ9cqdeMOo4xisIXXKvWWyUR/nzF852y0zQqA/7Hxf+I2PQZLwL+w8UAiNf0AzMC/sXFA4jV8go3Df53xQaK0+/fub4AZ8Tftp7Ok71b/8jE75+wyXvBAf+sxPmgrs1qxez+h8QAmrTSVsnw/ozEBpuz1UPNCf+5xAmbtNgs0Vv/0cQMpajf6tKWAA3ED8CT+uoa+/9WxOLJket1HZz/+cPlxpLoZCBN/5jD6rSd4UIiTP89w+2xn+BIJq7+a8P4lrrYMyqJ/lbD+pi42OI9ZP9MwxKhrdYqP63+x8QTm7bSXkIi//HEGp21zqhD+/9TxCKupdd3RkEBjMQsxZnhs7XbAYTFz8CezdfQeAILwxLTi/991SMBHMQT04v/ztnzAWLEE9GM/7wZLwGTxNwDht53HC4B0cPeAIbgbB4tAU3D4BaH17C4HQO+w9nQkdjWuk4DA8Pf047dG9QcA1rDE9+H/xoaigIsxeJXqa12HZMCFMThSp6sYyD0Ap/D40yeqVYiSwNww+ZcraoMJt0D78LoV6eooEUcA4TDK+WM6olHRAM/xDHkjuXvSbwF0MQ0+I3WCbXoBXHEyNuU0cbUvgVSwxwLheiR2Y4FS8QeHojU7iE7BEjG73vn0UwljwStxe153csWL6wFjcPrd9ix6zI3Bh3D63PQpaJFEAYlwyMDhteYRw4GzsMqBIjUu7YIB1LD1OGN1YnWlAdJxCRCmqv1MWwG4sXpfPC08DmtB6TD6nLMkrFBvgerwgZClKBusTEKVsW445zLN9ADCenCJS6QvsHR+AkrxCxOppVM1ZMIkMQnSqGdITtNCLzF5HnnmWk+7wjqxOl00Ye5P6QIoMPwbL9+r0HUCJ/D92Gvf6VDdwkyxP1ZpoDJRrMJhsQTOpGWWUpQCSrFJiGLrYTNTQskwzNcuYRfsbENc8S96ZfLKsyGDIXDM06qimTNsAwSxTpo03ABsw0PJcPF65LNbMj0DmzDRVrIaiPKmw7axURn4mNKsOIRTMS27ZrKaMXXEXzDVkO/aJ/HEBAzxExXzGN1w8ATk8JcJLB3xcUsEirGZUjiWpqvvBRNxLbvmskkxL4UlcV1Htdct63ZFbPFrfChx7TDsRbnw3nt3V2kraAZP8Wp9aTHY8PSF7zCWOCqfOfE9BmFw2LFyWZTrcEdKsWq/qLHx8YRHIzDUKTbYBit1SFExa4LoMblrnogrsOwAJ3Ik8zSH4vDOZHlb+3O8SCLwzOR33hxRlMhtcXnjdBvKkrMIIPEBKCte5xOVCGoxCTCl5z11HcjWMMpkdKKc9UpIynGKYnsiq9B3yIfxt2H8IRzTWoimMMo0JGpta2mJWnFrCKnuznYryRTwyeVyJJX2r4kQMUjjdeVhk/cJUjEQQiTu4/e/yXtxCGSypyD4gon8MQflsGgvq+MJ2jEtTKnt52xfCryxME/prSzsnoo4cLFNp637eA/KBjDILqbq5zjLijzwx+4nKcJ56wonMQes5+jKeqGKePEHcGVp2EdFSkIxvOC9NZmTjIqkcVBO6S4AuJFKtzCGQqEz7vlQSqXwxv1hMWw5z8q/cMb6oa/teqKK4LEFw+EykcRICukxN+6m6anFFsqpsTkoLK2iBrBKYTD7IrVzsa0yCsHxNBOqLeytkQsgcPYVKq5qthkLffCDUua0ujcjyzpwg5DldPO4UIsYcMSMYzU7OI6LufED0eYzpLm4i0SxRFClc6u5wssJ8QVH4fQaw4sLenE3f2GwboROSzsw9r2h76cS1YrcMQ7Q6a977UPLt7F1V62vhi5GC+yxeNkuMUt2U8vs8QLXKnR493bLtbEDVKgz9URoi5ZxNwvkNHZF/8un8LeNpLVnUYXL+rELFeuylFK+i0PxjdRr8RevYwv0MTrZLXJgMGWL/nD82Wzy2vFwy/Dw/pksc5VydIvucMAYq/QP83FL9PDBmCt0inRnS8IxAldqtIT1WYvRsQLWabRpRXJL/TD3kGY04saijAZw+ZZqdQPPtsw3MIeWKrSp0OsL/PDKFiuzZUZsjLtxedmuNmnHfEy7sTrZLTZ0D6oMnXFHmW63TtCxzHbxSdftdd1IZwz1sTvZ7jdTyWGM+zD82a13D8orTO5w/dkstz+M6czwMMMZ7bg7jZ2MwHED2S03+E6VjPoxBZmt9+mwSr+6sb5jM3oa8Ua/uvGAInV71XJF/7oxgOJ1e91zSP+1MYEh9jwMRo3/t3G7Zi62HodLf5Rxu2attXEIRX+4sXxl7rZjDoT/s3FCYrT7rg+FP7MxgWC8fvVtqr/tMbgmbzDqLkK/4PG6pTBzXXV8/7nxQyiq9oA2eT+b8YJlrrY5d0g/7PGC6Ct28/hcP/NxgyppOKY4pUADMYRyI/5chNLAGHG3tqM6KAVt/8JxuDGlOaEGST/dsXlsaDdkEYs/5fGHZbAzBtK8AB7xjO3pdH/3RwC9MQW84T92OX8AFfGFeWG+5sVMgHaxdwaic7usnsC3Ma/z5/M298hAy3FGBKF6cviIwOwxRgPhOXF5i8DbMYbN5HBhBVuApjG5mK0toIdsQN+xu142tEvIfoDQcXqccvH5koqA/HFONqV3MWx+wVmxrbcn8vv3B0F88QcHojRoeFSBUHGHkSZq2fllgTKxhxRoqUyKj0Fe8btffDFyi7nBXzG63zvux1NtgV+xj7tk9MR2WcHFsUkWa2Xwd2IBgXGIVGkn+w2YQd8xud77qZlOesHfMble+2fDtXSCZvGKnDXhezYjQizxidowo5QQjoKlsbmddZ8vk2vCanGNBaOsUzPAgwrxjVw43S80QULW8YvcuB8MUZHC8DG7W7DaixKhQtNxg5OnXx3rhMOpMas6KPI1a2eEWHGq+ykyNPHOhB8xlFd4lzyw7IWfMZ98fNeHMXnGXzGb8TyW+HGABx8xlil81jIyR8efMZGlvZhE0uNH77G6ZHHYWtOzh7fxgSgrXEqUU4f4sYdsaGKsszDH3zGOpD3azjOdyB8xjSM92/10JohfMYui/B6ZlKeIWnGPdmYqwbY6yN7xiWJ6ZJw3Uwl6sYdhuyhFzr1JHzG44X4npA+ziN8xuCG9Y96UoglWcZME5y46eVZJ0vGG47QqpYuLCd8xuyD+bsEM20mfMbpg/ixxzayJXzG54T0p2euMSmTxrE7sLSV7iQpocYasKGhNBpRKVPG74ff3WYhwih8xvGD8NJQJWAofMbvg/DNNSrMJ3zG7oP2xAdRAinLxkkvo7aQ7TYqXMUbz46qcfK7KiHGF8uPp+/0GitixhXTi6vgCRIrz8bsq6SkfQ2zKnHG65q4ug4S/SnHxvCK1df5FZwpzMbwh93cJupkLvjFEESWzIjuBC2lxRcShMdx8tQsH8YVEITEovV7LHnGEgCCvY8GLi28xuz7g7j9CTosFsbk84W0XLIdLffGxFS2uD8Kdy5wxuQ1kMpcwSsxa8bzb8PWasVkMTjG+W/C2FXJfDElxv5uwdk/zXgxKsYDbb/aKtFZMUTGBmu82TbVIzFuxglouNfSDXcvLsbiSZzPpREVMJDF4Emd0O4VnDHJxeNaq9TYEVgx6cblYLHT/0UQMQbHLl+51WQlHzVgxvRuwug0KmU1J8b6bL3oGS95NRjGAWu76QQzWjUxxghquum/NhI1bMYQa77q0bkc/rPJ7onX7pe9A/6byf6B+f7W0C3+CccGjMznW9EC/uHJAIH9/xPVAv6ayQaK0/D92AL+q8kFiNby5N0J/p7JBYfb9bYVCf6nyf2C9f1gGQX+58n/gfz+8EE5/gDHEYvR591CAv7wyQ2F4/hsRhz+vckQhuHzlbGwAPfIwLSxv8C0Q/+RyNWcvsKWvVP+CcfzitPmGdRR/vXGB43L5MflV/9mxw2qpOGe6v7+esgMoazZ3O6A/33ID7Oc5SLykQBXyBX/g+mwCzsAY8jl7IXjzw3U/x3I5MyQ5LoQav+xx+O+l+C8ElT/N8fjuprflBWU/lPH6KOs1HRJmf9hxyadu8eDS4H/u8gtorjES07gACfJPbyoy6DqIwENxxXnhfaQ7SQBiMcV4YfzhO8mAdnHFvmD7UXyEQJSyBciiM25DRIBEcjiI4rDehJtAd7G3QyG0K2wHQNLyLTSpcqh6i4DQccaM4+/p+52A1jIGTWQtOENRgLMyOtZqK25EcMCo8jpY7S+nRYFA2rH8Hjbzo4ZagNvx+532NPGHxMEGcfwfOnSok3wAqrHQdab1Q5PNQOOyEjXoNLOr98EXciu2qfK9OOlBWvHHGe8nzTmdgUPyBtjtaKg6sMEtsgZar6r6+1YBCvJGGe6rlsfHQS8yfN98cHGT9cFNchG7ZjO4q37BeLJqt2pyc3a+QeixiRvzpL23JMHY8cib82YAOCpBkDHH23Gm4jirAaYyRt01asvUiUGCcpS4qTLJ63nCTzJpOStyBvamAgMyiN35JjBPksJd8fgevGPD1IzClDJRwuXtfmuygoax63lpMk81EQKiMcqd++FH9UCChfKKHftiGlP9gqyxzUgkaVxrGQN68ii6K7ISs0CDXfHOXH1baNHSgydydh03mt9SpEMjsfvbMBcnk5tDY7IFUycc2XL8w13xz5u82Xuq4kRZMih7a7IpKu8FAvIofCuyBWq2RXnyZvytcjRqXwZssmZ97bIRaubGpnHn/muxz6rgR1hx539sMduT2Edx8j5mrVg2lEiHfDIGq2keWJKXR8Vys+P4WOnU9Ueacg5yZ2aKauBIVbHoQutxjJWciFyyVTyorREq2YklsehFq/BE1Z4JbXJWByptuupuiXhyZ0iuL7J4nImdccbh+Wuz+YLJ+/JFoTts9GrnidAyKc1t7ej6c0ncscakcmymesuKG/HGI7NtHLyxSiYyRKM0cQf9iopxckOiNnGvFJkKnbJTECxtx2tlSoWybRJubSr8Zwp48YWoLCmW/ZGKm7HE6yin0v5kSqmxw+qpKA/+7EqyMcKqaShgf6MKmDIBKOqpxYCfiqjyPyfr7D+BXEqkMj3l7m+zA4iKm7H9Ibe00T6OCwBxwz6grYt/jUsQccD9IKxFAIzLDbH+e+Cr3JNsiz9xj1PscCTsb8u68nKYsXAhe65LtbGDVCezHDyaS4Pxw1JmctH9iEuSMcMQpTJSfk7Lp/HCzWNxn36Sy+dyAVSn8kj/h4vg8gASJfIkgFfL5bI+ESVxw8DOS6Nx/Mwi8VPTmEusMk+VbnHnrRuL6PI0mO/xJy6rDCMx+huxdDpvRoxKMftbsPU/dhNMSjHCWu82OLdwDD/xgpnttTM4Y0wQMcLYq/S0+RwMIPHC2Kw0avnFTBwxwtkstCD6swveMcLYK7Phe6qL9fHC2Guzm7ydy8XyApfrM1Z9rsv1sgIYK7M/wV6LxnI70+ey+0IwS/Lx+pMncsOC9MvVcfoV6fOxw2GME3H51us0HtLfS/EyDdbus3IuYkxpMnlb8nVXr1JMtTJ7XPN3rHdVDKhyQhzyuCA4gMyuskJcMTcPg5kMtDJ6GzC2X9GsDLmyStnw+LKFYkzvsjnbcPgZR1+NHvH623D5TEiCTX4xu9uw+gEOss058YXbMHqmz1kNKPHG2q/6RhDPjOWyCVnv+ODHYM1jcnqcszvoCFZNu3J7XTP9nE6TTbZyRZvxvd+Pls1zskdbcXyW7ZA/p/K5orY54HBAv5mygCBAP9rxQL+ZsoAgQD/VckC/mbKAIEA/z/NAv5mygCBAP/G4g/+AcoHjsjnseYb/ibKB4vO6prqE/7OygWI2PFE7jT+mMoIjsjkqQ0//lTK7qGu0AkSHf7OyeuestF8HQP+ZsoAgQD/ZiEC/mbKAIEA/1AlAv5mygCBAP81KgL+ZsoAgQD/GS8C/mbKAIEA/wMzAv5mygCBAP/tNgL+ZsoAgQD/1zoC/mbKAIEA/8E+Av5mygCBAP/TSUf+rMofj8/f7LFk/3jK2JHSyoryRv88yQ6yneBc9mb/mskMuZfhRPqW/9bJCMKR4y3+tP/2yQLIjuIVArH/9Mn6yY7g/AWH/8rJ8sOR3e8JWP9cye25mNoNTmD/scoxnr/DmK5lAqbKq8qyx132KwHvyBIAgt9G+i8BcMkNDILULv4xAb3JBheDyhUCNAHKyf4ehcP8BTYBjcn0IYbA7wknAfLI6xSEyC5RTQKSykfCq8xb8loDQMkWV6anXfbaAqbJFE6ep0T6iQL7yQ9Jmagu/q0Cu8oJWqesFgKOAsXKAluorv8FlgK8yvxgrLXoCbcCnMr2ZbO/phVtA2PK83nczZAZrwNlyvV968JsHfcDZsr0fe6+FuYTBkHKGXPPsibyQATZyhNyzMBmIUoEZsrzfvS3UCWsBGbK8X3wuTQqQAVmyu998bTFLucFZsrtffeqIt6jB2bKHXjkoSUydwZmyup88qnuNmMHZsrmfPOgVTnpB2bK5Hv0mxE7UwhmyuJ785fCPk0JZsreevONIUJUCmbK2njwg0jRVAtmyi1163s8RswLUsrYdudzSs0DDWbKOXH0bXXPCgxmyjN083XVSrANeMrccNBafFK3DSnKMi+Vj9SqOg7Eypvptskryq0OZspCa/NhBE4KD8DK5Gi9UliqTBJOypXuvcnNxTQSZspoRulc2cc9EGbKUmDzWxXEtRVmyn0N62AdxecZZsp0zfVgZKmFHenJlvu7yeHGABxmyl2q8VvIyR8eZspImPNhEE5SHbjK2JTLUthV5x1oykHOn5xcqXUh0MmWBbrJsszDH2bKO5D1azfOdiBmyjSM9W/20JkhZsotivN5S0Y1IWbK04vrdX7VJyNmyieI8ojkQcsiZsrYie+FAtjjI2bKI4fyj/fZaSRmyiCG8JXn3VolZsochu6fFzr1JGbK4obwmo8+ziNmyt6G943G4lgmZsoZhe+ouul9J1vKFIXnt5YuLCdmyuyD+KoEM20mZsrpg/elxzayJWbK5oT4njNUJSeGyFMtq7XZqvUohsqmPb612+47KBDKE4bgwNn5Zil7ygyNzMrFGU8pZsr3gvK8fB0SKWbK9oL2t2YhwihmyvSC+LNQJWAoZsrygvS1NSrMJ2bK74P0sThV5ijLylQ2srXa/akptMoHitLK6QnbKWLK+4jX0NMNwClkyveH2dK9EaMpZsr5hOjHqBWCKWbK+IPtwnCuFS2FyrZSwbcsUTst6MpEUrvCULYQMZPK22zJ0BnmpDGSyQlwxdqb6oIxBMoJcMTYhe5LMTTKCW/D1mzyGDFiyghtwNTNBS0xT8ryabrSOAqLMcfJ62a40xFKQzFFyjRgv9iYwQkzccr0dtLna8U3MzTK+XbS6VXJTzMUyv530+s/zVQzDsoBd9LrKdFIMx/KBHbS62bVKjNFygZ1zukY2QQzc8oIdM3nDRJJM+TJ527G37wZGzVIyulz0O7mQdY0tsokasXvfiUHN1bK8nTP+zQqUjcEyvlzzPwZL2036skAc8n8BDNWNwXKB3LI/NQ2FjdHyg9xx/xatQn+mM3qhef3G/I0/hPLCJLA3qDyAv7RzQCB/P9Y9gP+ic0Bgfj+QvoF/pXNAYH2/iz+CP6bzQCC9f0WAgr+ms0AgfX9AAYL/pDN/4H4/bgJC/7Uzf+B/f48Cjr+FMv1mLnX40oH/p3NBoH3/peuev/qzcOb0cBZ9mr++coIlrrYQ/qL/hjLB5yy1C3+ov4mywOhrNIVAp/+I8v+oavR/gWA/grL+Z2x0hdSs/+VzTuhxMCqrIUBus2fxsXGNVOfAcnMUsyuy8HzAwTNyhF1079i9swDYMsPdNDARfpRA1TLDW7Bv9INGgNcy/h208i8EUgDXsv2eNfI9qvkBVjMndy5yp3qZwVfyxR54LWH7tUEXssTed256fUiBO7MDXfWs0dUGAVczFbcqssZVh4G+M1d3bHLaKvvCXHLmeW7ypZW0wlqzVv1qMMEVfMKqstV/6G6VanMDWXNk+rDzHFW5A0hzVIKn6taUYsPoMoKVKFiUKjFEQ3OjPDOzhJPWhD5zNRfuFJXUY0QncvuXaxST1MfES3MEkaYZjRWmxG2zT4blYzdT6obAs3LqbVS/VFrGpXM36iqUqZSYBvzyvigrVvGVtQZSs0izZGD5qdUHZDMj//HzcxXch1CzFHdpKf8pyciP8yQDMXL8FmzIafNYf6uvz9YmCVOzF8asLm0qUgqwc2hQcu3i+3+J2DLEYPxrMX6OSnNzAmJ1bl7VkEqh81XPru4FwK4KV7LA4jWyAAGxyley/+H2ceyq44r9MusS8a2Y61rLhDOt13QvYxSUy7hzUZWwshasLIv0MzEY8vDWPZCMRnLBXDE1u/5GDEPywJtv9N//hcxEMv+a7vSFgJGMRPL+Gq60ohPlC+LzD5cws9YtQEyhs3bcNLXdPpWMr/NAHjW4vr9WTK2zf130+EdTlcxDs46YMXbZL2RM1zN8nja6yHeyzO1zQd63/Sk4oAzl80IetzxFApfM5XN7nfX6H8NrzPjzOt00OeFFsc0E8voc8/tkUe7M5fMLWnJ635KCTO9zTFnyeeaFWs1ds3odtn3T0JgNhXOIm7L/XYhlzeAze532P8sO5436cwUcsz/hT5AN7PNG3HM//exQf5nzuKI5eutuQL+UM4AgQD/l70C/lDOAIEA/4HBAv5QzgCBAP9rxQL+UM4AgQD/VckC/lDOAIEA/z/NAv5QzgCBAP8p0QL+UM4AgQD/E9UC/lDOAIEA//3YAv5QzgCBAP/i3QL+UM4AgQD/xuIC/lDOAIEA/7DmAv5QzgCBAP+a6gL+UM4AgQD/hO4C/lDOAIEA/9QNCv5QzgCBAP6+EQn+UM4AgQD+qBUH/lDOAIEA/pIZBf5QzgCBAP98HQP+UM4AgQD/ZiEC/lDOAIEA/1AlAv5QzgCBAP81KgL+UM4AgQD/GS8C/lDOAIEA/wMzAv5QzgCBAP/tNgL+UM4AgQD/1zoC/lDOAIEA/8E+Av5QzgCBAP+rQgL+UM4AgQD/lUYC/lDOAIEA/2pOPP5UziON1uMjVUYCcs5TwbfKUvf8A9vMDHrfq0b6zANjzQt42Kws/q4D9c0Ha7y9FgKHAwXOBGa0wQAGcgMOzgFmtcLqCW4DEs7+aLjC1A12AxHO/G2/vb4RiQMKzvtxxrepFagD/s36dMyxPxnIA73N+HnapXsc8ANpzfd74KPsHQwEcs32edynkqpFBnfOk97IzdLmCAYqzRZ32qMn6rEFE84Qarysgu76BFfNEHfWqmzyiQRXzQ531a7M+TUEis4IaLi5aCFTBFjN9HrdplMltgRYzfN42qidKnMF5M3xc8ypyC76BZPN7XndmyDerQcazRp005jB4sQGWc0Yd9mcCDOtBlnN6njbmzE3lAfKzed325ADOe0Hk83lddeR1qnDCR/OkuXHzaHV/QmgzSRvzYP22PoIWc0hdNmKktwaCKXNHXffi9s6WQhqzeN2247zPoIJus3fd+F/qEFACk/N23PZfzrRhwu2zSlqyHeXRcELvM3Wb9NzH87BDFrNMm3YbZpHgQxazdFs0W+BSuENTM3Ma9JjRMrIDlvNPmPOYfNNpw/OzMxmyVLwxWMSXc1aPL5Z/8dZEFvNUFzcWxFSTRJhzfI+klIQT6wRl87UPZpUFqi2FWbNj/PIzWXEsxVgzXAQxl2tUXsTas7YL5FSp1K0FXTO6AaEVjVWqBVZzjD/in/vpwsa4MyQ+MXNpsUsGoTNaMnQXtNRDBknztrQkVJByZkdeM1HpM1gDk2BHbPNx6W8XOhZuh10zlnmqrL9pt4doM6J/tPRosyCH7PNO5XeZ+lJXR+izc2bx2cSp3UhS86KC9LQL85UIFrNM5PYbWHRlSGwzSyQ1nbORT8hm83Wl8d1AtY3I3XNJZHOhbs+mCPLzd+QzYe0Qm8iWc3Zjdx8CqiHJqbNkSLNwyLYsyP/zSKL3IHx2VUkWc0fi9mMMd5YJXrNHIvYlAQ66CRZzeSO0JSSWa8lLs5hJbe64eH6Jf7NFpDJnKzm9yZZzRSJ2KKJ6n0nx80Sh96aDC44J0bN7orUpwgzXyZZzeqG5ZORNpYl5c3oi9SULe7yJ83ND4zPqmvyfihYzQ6J16xW9tooWM0MidavH/5bKYrNB4fZqsgVZCnvzfuMzbJcGVMpF835idO3fh0KKVjN94bepmkhuChZzfWF4qBZJHAoWc3zg+uVTiY7KFnN8oXknBkqqSfyzfGMzqewAW8p9s0Fi8+uAAaPKezNAozNsuoJmSnzzQCMzLPUDZYp8s3+jMyzvxGGKerN/IvOsAyyPTGAztBs0s9/uTUzHM7odtnlWuZLM6vNCHnc75vqKzMjzgh63O5T7gYzZM4Iet3tPPLSMmjOBnrc6lj2lzI1zgN52edIAssyYc74d9Tl9AUWM0jO83bU5oDB9zNUzfd63fFrxTE0VM36etz0VcmINE7O/nvh+j/NizROzgF84vvW0I80os4DfOP8JNI+NFTNBHvh+BPVJjRUzQV63/f92PozU80Getz1/BHvNDHO6XbZ9SFGHzU2zipryvUBGoQ2Wc7peNz/4h0YN9rN6nfa/08lFzhTzfF31/85KvE4Vs71d9X/GS8cORjO/nbR/wMzFTkkzgZ20f/NNuY4X84OddD/E1I7/vjRKo7c4zNRjf5wzySM3N6OVXv/2tFEoszAPFfLAU/RXsu9zRGrHQNHz5TXys0tGw0EY874csiuSqm1BY3Rjt7S0oHuiQX2zgxeq69q8kgFLs8KXqu0VPYQBVPPCV+suDr77gSKzwVDlK1B/g8Fx88ESZi4FQLzBNTPA0iXuf8F7gTjzwJGlrnqCesE6s8ARZW51A3sBOjP/0aWur8R7wTez/5JmLueFRAF28/9TJu8lBnuBJ3P+1mlvXwd3ARNz/lfrLpqIScFSM/3Xqu2VCViBRzP9l+tsjkqNwZSz/VUoaoi39MHkM4VYbGXweJqB//OE16tnrHm7AY1zxBdq6Wb6eoGm88MS5umsusnB/HPCT+Sphnuhgc10Acxi6dt8kIHRdAFLImqWPYeB1DQBCmIrkL68AZV0AQuirUh/qQGVdACH4WtxhVtBlPQ/xyEoZIZygZW0P4fhaV8HQMHVND9JIanZiEsB03Q/CiIplElUAc+0PsviqYLKX8HKtD3RJWvJC/jBj7P8lmmpQkzXQcKz+1js5/2NbAHu87qbMKWHFhfBmTQY9+4zfjYiAnLzhter4rV3eUIXM8XW6qXruL2CUbQCjCLobDmvwlY0Acnh6eM6ncJXdAGI4auhSqRCV3Q/BqEpxkvuQlZ0PojhqHtMugJSdD3LImdBzfKCIbP7VSimd46LQkWz+laqZDRPiMK8s7lWaqHAFrICeHRZuu4zR/SnguiziFUp3gP1fwKBM8cUKKB/NfgCp7PF0mbiuXaTgsi0A82jpNY3iwLS9AHHISUezbHCkvQ+RuEj5g6Zgs00PQriY/MPeMKtM/vO5GFskJVC9/O4FaofadY8gqqz2T0ssb8p4gNfdCM69LSH83yDbbOJ0adaivRywxAzyNPo3o11Q4OPdARKYmMYtltDVfQCh2Flhk7iw1d0P0LgpK2PrgNT9D2HYWNFEKADjzQ8SeIh6xD2gygz+o1j3jzRpYNNM/gRZpxD0qGDsPO002maMRY4w2Pz1/+rLjFyZ4Pes4ySqZfM87SDo7PFSSIbLnRLQ8m0BMkiIIERW0PJtDxHoV8vkyvD3DOylq4W1bGwxJ1zkIpnFcDyXYRGM80NZliQMzNEMbPJDKRcCjOSxI10BUchn0a0XARUNAJDoKFj0baEUbQ8xODf8JJjxIS0OgchnOBS8oQbs/dLY9mt1jTEKzPVwqkp0zKxBLKzxYThGZ0TcMSd8/gHolhWVrxEXTRXQGqsEinthVIz4n01NG6xbUVy85LDppaVci2FavPKg2JZE3KtxUD0BcJg2xFze0VR9ALBIJ7xUkZFjrQ7/6CeG5OthWTz98EhWG3WngVmtFc+amt0FiyFrXPT/CemvKmoRlIz4n409JbxtcZls5R4aNe+sj6GYfPK+WMZk3KqBj2zxf6g2rezcsZPtAQ8oN8tElTGSvQ6+2EdnBOpBlEz9fYj1+PUtgXXc7U5YxSPVnCGTrPTOWenx9bqxk90V/urrJ9RlgaUND19IKBfUufGtPP4d+Ja1PIGByczkPBqWBqylgdzs4yvKFlOM2XHY7PH9CObzfOkxwC0BHmhXPi0TodPtAP4YaExkKdHUrQ9OeEhU9GPB0W0OXPjn2GSpocjs/e0o5rT02EHKrO0MWaXq9OyBtxzsW3q1hKzTMftM4yp7RtKtCNHtLPFdiJdk3VJB5S0Ajsg4rcPmceWtD57oOOlkeSHoXP2riedIFKSR7BztS3omcP0YEgDM8jsqJ5C9VxIXLPGL2XgjDWUiAV0A3bh4PH2fcgOdAK34aMTTpeIUTQ9dyHkLs+iiAm0O/PjIuxQoogpc/ow5N9ekWYIOTO4bqbcpZH7B+wztisqm8S1PYh0c4jn7Z/PdkKI0bPGK2jjPndlSFO0AzSip2n4v8hXNAF6YOe9TJBIlzQ+eGFn+02riFV0PfehpjWO34i1c/rt5uRtT6UIj/P6bebhbFC4CG5zt+isX0Rp2IlRc+LGtXL5tsWJATPGKCwksPeiCQ5zxWlqpjH4Xokws8OvJaat+NFJAvQCsuNma/moCQg0AjSipqa6uMkPdAG1Imgp+42JUnQBtGKql4qBiVC0PnWiJ4aL6ckJdD30IubLTJHJBLQ9cuNmQI0dyTSz/G2mp7hNpMkT8/tr6CX3ToFJPTO6q6ijbzj4iXuzhGnp56q5iwmK88QpKqlpOqTJl7PDqOrq7ftPSbpzwq0m65t8n0lT9AE1oirWPaQJVjQA9mHr0L6oyVc0ALbh7Ms/rklXdAC3oa1FgLRJV3QAeGFtQAG5yVd0ADihbTqCfIlXdAA44Sz1A3wJV3Q/+KFs74R3yVd0P/hhbOoFcglXdD+3oazkhmwJV3Q/dSJuXwdnCVb0P3Zh7BmIYklVtD81YmuLiZuJUbQ+s6LqzErlCZrz/OopasfLzgmM8/yq6OjBzPVJd/O7qCvn35bKyZ/0WkkwsB877cn184Lo6qva/LmJwfPCqGstFX2HCg0zwmiq7g/+kkoU88HpKm7QP6JKE3PBaGsvRQCeiiGzwOsob//BXUopM8Br56/6glzKLDPALCdv9QNcyitz/+wnr+/EXcom8/+rp+/nxWVKF7P/bObt5oYaihlz/uppL2PGlgoXM/6pae8fx05KEnP+aSpumkhCCglz/igrbZTJc8n8M71lrytK1lFKFLPYDTAuQqotioq0pU52r+5WSIqCdJdQci9lqqNLEfPqVDRuTBVGi1Hz01Rw8NeU2gvjNBFW8nQ4FFFMRjSQV/L23y1XzOG0eN33uOBwXs0Sc/5e+P3a8WrNEnP/Hzk+hPVkTRJzwR96f392Gk0Sc8GfOf8ofKHM8HRCH8G+Vj2YzOB0f1/A/dC+lwzitH3fvj3LP5qM4PR+X3q9eMBojPA0fd85/boDYY0X8/red/1Y0ljNG3PLmrL8nFOCjOo0Tdnzen9DRE16dHre+n/ihGmNb/R6Xrn/1tKHjXf0TBqzviwGSs3hNHneeH/YiWuODrP73ja/9s6pzggzxV00f8kQ1c3wdAhcM//fCVmOYTR73fY/8A6pjlv0RN64v80sQ3+6tHjhuv1w7UC/jrSAIEA/625Av460gCBAP+XvQL+OtIAgQD/gcEC/jrSAIEA/2vFAv460gCBAP9VyQL+OtIAgQD/P80C/jrSAIEA/ynRAv460gCBAP8T1QL+OtIAgQD//dgC/jrSAIEA/+LdAv460gCBAP/G4gL+OtIAgQD/sOYC/jrSAIEA/5rqAv460gCBAP+E7gL+OtIAgQD/bvIC/jrSAIEA/1j2Av460gCBAP9C+gT+OtIAgQD/LP4F/jrSAIEA/xYCB/460gCBAP4ABgn+OtIAgf/+6gkK/jrSAIH//tQNCf460gCB//6+EQj+OtIAgf/+qBUH/jrSAIEA/pIZBf460gCBAP98HQP+OtIAgQD/ZiEC/jrSAIEA/1AlAv460gCBAP81KgL+OtIAgQD/GS8C/jrSAIEA/wMzAv460gCBAP/tNgL+OtIAgQD/1zoC/jrSAIEA/8E+Av460gCBAP+rQgL+OtIAgQD/lUYC/jrSAIEA/39KAv460gCBAP9pTgL+OtIBgf//aqxU//LRvJvewu+uRv6O0tiK6egHqiMCOtKYxNbNAqw4AFTQq67RvrABcAZV0AEdhKsABoQGWdABG4Ss6gmCBlrQABqEq9QNgwZa0AAahKm+EYUGWdD/G4Smflk8BnrSZ+C90A6o+Ak70orn2NWE7vkJXdABCoGxbvL5CV3QAQuBulj2+Qld0AEJgcBC+vkJXdABCYHELP75CV3QAQiBxxYC+Qld0AAGgcgABvkJXdAABoHI6gn5CV3QAAWBx9QN+Qld0AAFgcW+EfkJXdAABYHCqBX5CV3QAAaBv5IZ+Qld0AAGgbt8HfkJXdAAB4G3ZiH5CV3Q/wiBslAl+Qld0P8Lgq1G3hUOXdACBoGnxuLjDV3QAgiBtbDm4w1d0AIJgb+a6uMNXdABB4HGhO7jDV3QAQSBy27y4w1d0AABgc9Y9uMNXdAAAYHUQvrjDV3QAAGB1yz+4w1d0AABgdoWAuMNXdAAAYHbAAbjDV3QAAGB3OoJ4w1d0AAAgdvUDeMNXdAAAIHavhHjDV3QAACB2KgV4w1d0AAAgdaSGeMNXdAAAYHTfB3jDV3QAAGBz2Yh4w1d0AABgctQJeMNXdAAAYHGNSrjDV3QAAOBvxkv4w1d0P8GgbgDM+MNXdD+CIGw7TbjDV3Q/giBpJRa6g3r0Wb2tcMwpzUOi9KH7d7XwKbQEUDSiPDb1xPVzRFd0AUJgZr92M0RXdADB4Gq4t3NEV3QAQOBucbizRFd0AABgcSw5s0RXdAAAYHMmurNEV3QAAGB0oTuzRFd0AAAgdhu8s0RXdAAAIHdWPbNEV3QAACB4UL6zRFd0AAAgeQs/s0RXdAAAIHnFgLNEV3QAACB6AAGzRFd0AAAgenqCc0RXdAAAIHq1A3NEV3QAACB6b4RzRFd0AAAgeioFc0RXdAAAIHmkhnNEV3QAACB5HwdzRFd0AAAgeBmIc0RXdAAAIHcUCXNEV3QAACB1zUqzRFd0AAAgdAZL80RXdAAAIHIAzPNEV3QAACBwO02zRFd0AABgbfXOs0RXdAAAYGtwT7NEV3Q/gSBn69CxxFd0PoLgpBEpjwWQdKG9N/ZKdG3FV3QBQSBkBPVtxVd0AECgaL92LcVXdAAAYGx4t23FV3QAACBv8bitxVd0AAAgcqw5rcVXdAAAIHSmuq3FV3QAACB2ITutxVd0AAAgd1u8rcVXdAAAIHiWPa3FV3QAACB50L6txVd0AAAgeos/rcVXdAAAIHtFgK3FV3QAACB8AAGtxVd0AAAgfLqCbcVXdAAAIH01A23FV3QAACB874RtxVd0AAAgfGoFbcVXdAAAIHvkhm3FV3QAACB7HwdtxVd0AAAgehmIbcVXdAAAIHkUCW3FV3QAACB3zUqtxVd0AAAgdgZL7cVXdAAAIHQAzO3FV3QAACByO02txVd0AAAgb/XOrcVXdAAAIG1wT63FV3QAACBqatCtxVd0P4AgZmfRq8VWtD5BIGGDKawGR3Shfng2RTRExpa0Ab6gYkT1aEZXdAC/YGe/dihGV3QAf+BreLdoRld0AAAgbvG4qEZXdAAAIHHsOahGV3QAACBz5rqoRld0AAAgdWE7qEZXdAAAIHabvKhGV3QAACB31j2oRld0AAAgeRC+qEZXdAAAIHnLP6hGV3QAACB6hYCoRld0AAAgewABqEZXdAAAIHu6gmhGV3QAACB7tQNoRld0AAAge6+EaEZXdAAAIHtqBWhGV3QAACB65IZoRld0AAAgeh8HaEZXdAAAIHlZiGhGV3QAACB4VAloRld0AAAgdw1KqEZXdAAAIHVGS+hGV3QAACBzAMzoRld0AD/gcTtNqEZXdAA/4G71zqhGV3Q//6BssE+oRld0P78gaWrQqEZXdD9/IGU7qWLHevRhf3g2f3YTx5d0ATzgpfi3YsdXdAC+YGuxuKLHV3QAfyBurDmix1d0AD+gcKa6osdXdAA/4HJhO6LHV3QAP+Bz27yix1d0AD/gdRY9osdXdAAAIHYQvqLHV3QAACB2yz+ix1d0AAAgd4WAosdXdAAAIHgAAaLHV3QAACB4eoJix1d0AAAgeHUDYsdXdAAAIHgvhGLHV3QAACB36gVix1d0AAAgd2SGYsdXdAA/4HafB2LHV3QAP+B12Yhix1d0AD/gdNQJYsdXdAA/4HPNSqLHV3QAP6Bxxkvix1d0P/8gb8DM4sdXdD/+oG47TaLHV3Q/vmBrgk7DR5d0P76gZz9W4odXtFp9bnB56V1Id/Rhgjf2VvmXSJd0APwgqKa6kUiXdAC8YKvhO51IV3QAfaBvW7ydSFd0AH3gcJY9nUhXdAB+YHGQvp1IV3QAPmByiz+dSFd0AD6gc0WAnUhXdAA+4HOAAZ1IV3QAPuBz+oJdSFd0AD7gc/UDXUhXdAA+oHOvhF1IV3QAPqBzKgVdSFd0AD5gcuSGXUhXdD/+IHIfB11IV3Q//iBxGYhdSFd0P/2gcFQJXUhXdD/+YG5cyoUIl3Q/vWBqxkvMCJd0P3ygp82XHUhGdFrBLzJJKa6JWrSiR3d0TenUig80Y4m2MYMWA0rfdBWSMS+J6p5LfnRp1DWvDxWAi4O0k5TyMgyrEwv4NG1X9vCg64BMWzSxWrby6+xWDIU0tJw29axuPozPtHpeN/rCrqHNJnS7nri8Rq+5jRC0vR75PiLwRY1FdL6fOf8a8UrNdrR/X3q/lXJLzXE0QB96/8/zSc109ECfez/ddETNQ/SBH7u/x3V/jRs0gV+7/8D2dA0PtIGfvH/4t2VNDnSB37w/8biOjQ/0Qd97P6w5iI0OdIIfu//murvMznSC37z/oXuwTM50gx+/f2sBfcz5dHzfOb47wg2ND7R8Xri90wKnzSc0u986f5CFqk2fNLneeT/fkbmNlnSKG7P/ygd9Tfm0ed54P+9Iek4EtLpeN3/Wj4XOcTRGXbZ/3YqXjpm0vV31f8ZL706ctL9d9X/AzPCOmvSB3jY/8I2jjpu0g964P9Wq6r/MNOwouK/y1g3AkXTZtfB0jtb3QWj1W/iydcCqOYFbtWJ4uDcM1yaDWvUbvHC0U9czRHf02r2usf3pfkRf9WE8ujhlaWEFazVg/bs445csRaI02r0u8OvXJsZMdNp9LrDJV2KHS7Tbfm/y1VddiEs03AGxNDzXGYkMNNvFcbKhqUcJqHVhRjq3EBcnCfs02cyycJYW6oqiNVfRc/CgFcEL7DVUVXPzo+tgzHN1cFq4s3G4ms0NNMHfvT/+gZMNDTT8X3v/lFNZTRQ0zRpz/NKUscyu9U+ZNLnrbkiNaLV8Hzo9mS9fzWu1fd96vyP1U81tdUGfvP/UQr7NAfW7X3x/zdOFTXb1TZp0fiVHp04VtPmeOD/3EGpOOHSIHPU/9QdDDmi1eR44P/lQjs5/9QPfe7/oilYO0zV8XbU/wc3OzvB1BV98/vWrS/++tXOje3l2bEC/iTWAIEA/8O1Av4k1gCBAP+tuQL+JNYAgQD/l70C/iTWAIEA/4HBAv4k1gCBAP9rxQL+JNYAgQD/VckC/iTWAIEA/z/NAv4k1gCBAP8p0QL+JNYAgQD/E9UC/iTWAIEA//3YAv4k1gCBAP/i3QL+JNYAgQD/xuIC/iTWAIEA/7DmAv4k1gCBAP+a6gL+JNYAgQD/hO4C/iTWAIEA/27yAv4k1gCBAP9Y9gL+JNYAgQD/QvoC/iTWAIEA/yz+Av4k1gCBAP8WAgL+JNYAgQD/AAYC/iTWAIEA/+oJAv4k1gCBAP/UDQL+JNYAgQD/vhEC/iTWAIEA/6gVAv4k1gCBAP+SGQL+JNYAgQD/fB0C/iTWAIEA/2YhAv4k1gCBAP9QJQL+JNYAgQD/NSoC/iTWAIEA/xkvAv4k1gCBAP8DMwL+JNYAgQD/7TYC/iTWAIEA/9c6Av4k1gCBAP/BPgL+JNYAgQD/q0IC/iTWAIEA/5VGAv4k1gCBAP9/SgL+JNYAgQD/aU4C/iTWAIEA/7dSBP7D1QeB+/6gVUT+WNYzkODem6mgAKfVmbzjy3yqeP901rKe68J5V07/7tRJotLB71i3/1TWTqXWwTFYMQAw1FSyycRPWvoB+dVjx8nTUqhVA6fWi9fk3Qen+Aki1oXq6OARXK4JhNVu6sXWRqZnDk7Whe7o4k5dPw6A1nTxz9eeXf4RUNZ09M7T+13cFTnWcfTI0TqloRkj1oP57OU/XqAZ59Vz9cvUFqWLHSPWg/7s5Xheih2u1XT7zNgRpXUhI9aDBuzlfV52IanVdAnN2BReYyUn1nAezc5SplQpONaPNOfN4VzrKInWaTPOxb2nvyso1ZZA48N2qWEuRtakU+PBk1liLVDWV07OyDxVDzEz1kZe0Nt+sVIzyNXXdePdGfL/MuDVHmhDx1b2qzKy1QRkTsHw+e8yiNbfbDvLx7QlNCjV3nfh50220TS11ud65u9w2R41qtUHfvT/qt3xNF7WB371/8bioDQk1gh+9/+w5mc0JNYLfvr/7uooNNDVF30D/TXu4TPU1R55GPE6+6QzLdXufRD2Kf7iMyTW6HwK+xYCHDQk1vN+9/8ABnQ0JNbyffL/gcHBNSPW/H3t/2vFyDUk1v9+7v9VycA1JNYBfvD/P82qNSTWA37x/ynRijUk1gV+8v/UDY81JNbpfO//PRJvNkTW53vs/6YVHjfQ1eR66f84Svk27dUubdL/Pxn4N9HV43nl//JF2jhi1iRz1v+6R5c3/tQqbtH/6yEyOjvW5Xfc/4ol7joX1uh22P8eOpQ6LdUYeR3RxT7rOSrVDX4D7xkv1jso1f941/8EM+A7IdUSfOr/11Ye/uzZJoju77Nb/gC92WXA1dMoXOUEANhv38zbZacJBx7Xhejq4tZc6gkI13Psz9rrpacNhdmD7/LsWF4ZDlLZefTb3LBemhGf2Xr139dW9WUm5tf9M3R6fPJiKSPYJh52il71SCmn1/wUfYNL978p7NfYF3aJbl+QJdrZdB7X2OSllim72Yor8dpz8cgtMdhGHGaZ/vKqLn/XIDVvqif2kS5B1+8sdqbd+T0utti8JmSiRVx2K4vYY0LUx4+oXi7A2aJT7cfV+CUw09fMMmisjq13MqHZwWvo0Z/v8jJX1zpdQMBs89IxndYWTGO4dlbqMQfaSF/V4HuwwjNO2dFz592g6Us0HtcTfgD+ujn8NOvXBRp8wXE+TzY92N0wcMXXOvw2iNcBMXXFEhLxNt3Z43rt/04bvDjk1uF44/+aNZQ5p9hILV7ALTYcN6TYMyFvxuI93Deu1+g4cMVgP2844NfeRGXB+hkFOZHZ33fk/1Q3EDpx1zNOVrTaOpk5ptYYT2G12D5hOevW92JQsK5Bljkm1/R6IcIzR2w5CNkIfu//lyEhO2rZ4nXa/yYujzwG1wN52f8BMqA8NtcievP6CjQXPB/XM3IWzKE2Lju71itzIL8/Llk90dgjeOj/ZjEJPYLYHHrp+S6tFv452s+L9OvZsQL+DtoAgQD/w7UC/g7aAIEA/625Av4O2gCBAP+XvQL+DtoAgQD/gcEC/g7aAIEA/2vFAv4O2gCBAP9VyQL+DtoAgQD/P80C/g7aAIEA/ynRAv4O2gCBAP8T1QL+DtoAgQD//dgC/g7aAIEA/+LdAv4O2gCBAP/G4gL+DtoAgQD/sOYC/g7aAIEA/5rqAv4O2gCBAP+E7gL+DtoAgQD/bvIC/g7aAIEA/1j2Av4O2gCBAP9C+gL+DtoAgQD/LP4C/g7aAIEA/xYCAv4O2gCBAP8ABgL+DtoAgQD/6gkC/g7aAIEA/9QNAv4O2gCBAP++EQL+DtoAgQD/qBUC/g7aAIEA/5IZAv4O2gCBAP98HQL+DtoAgQD/ZiEC/g7aAIEA/1AlAv4O2gCBAP81KgL+DtoAgQD/GS8C/g7aAIEA/wMzAv4O2gCBAP/tNgL+DtoAgQD/1zoC/g7aAIEA/8E+Av4O2gCBAP+rQgL+DtoAgQD/lUYC/g7aAIEA/39KAv4O2gCBAP9pTgL+DtoAgQD/U1IC/g7aAIEA/+mpTv+22bGe8sUNWiv/EtpDmOPIAagVAvTZj8nu4iZcHgP+2G/a0N0epw4GDdqF5O3qcl1LBljadebV4UymjAo/2oTs8ewTXvYJDtp37tfiX6XMEQ3agvP07gilthUN2oL39e8gX7YVDNp68+DWzqShGQ3agvr28K5f2Rld2nrz3tuvpIsdDtqB/vbxAWCfHR3aevrc462kdSEO2oEF9vEQYJAhBtp5CNrl4aRhJQ3agxX07J/wkiXT2U5DSny/8q8kbtoRbT+kWvavJB/a3mo9nqL56ySu2rtkJJNb8ygmJNgkNm13Tvc/JkPYzCtsazT6jiYb2qY4RYAV8EgprdlTGF2FDvokKmvZnxpNh/820ynv2Q48b6T9Ojgq5NnjL3KeHl5UKQLabTLXzA+nPywM2pVC7s3b7o8tbdpnF0aXVzYMLpfZJBl3sac6ji7+2PIde7WPPlkuUdq/JGezmlppLjnaWVDWzu+q4jBg2rFh6sp77lkx9dlcOUOw+DW0MjbZNQ9yvAI/fzJs2dYhc8ON8DIxJdg8PF6xzPqYMYTYv0NWs1X9xjIc2rphLMTYOtUyPtgFFn2+slNDM8jYQGTU6gmz0zSC2t546elftTU1qNnoe+rxot0vNabZCH73/53h9TQ42gl++f+w5pw0DtoPfvv/oulnNA7aHXwA+7Dr2zMV2ip4C+dD7Rgzx9lBaSDKIP/jMxbZ3HkP8BkBOTQN2uR8BfwQA2U0Dtrwfvn/WwbHNFna7372/2gJLzXr2et99P9JQks2eNq1QFHCTk6oNrTZNWvV/+xRAzVs2j5m1fasuec1Ddryfez7l70qNg3a+X7u/4HBPTYO2v5+8P9rxT42DtoBfvL/VckwNg7aA37z/z/NFDYO2gR+9f8p0e01DtoFfvX/E9W7NQ7aB372//3YgjUO2gd+9//VDQI2Dtrme/H/VRXCN7vZ33jo/2xC8Dgn2dVdS7kXSu04dNorcNf/okucN+zYMWzT/xQeajpS2t523v+bQ2o5IdnhdyK0UCXzOxPZ5XXW/8cm1jyI2uh11f+HKjw9rdn7d9X/7DHOPBPaPm8HxBwzfTsO2lRNObIxNRA7PthCU0avJKt+/hPbyo323TVcFwB+3Fyu38v4XB4DBttz3dbib+9SJuraaiA/YQlgBic13XQp4NtH7oUpbNx3FSWFAO9WKf7aahpBh7gx5ykl3WA1QZ7hM48pSds3QV6mCDaKKLnaHFpVr+M3KSjf2gdsQq7POlsoytrqXVSt0D2dKvPaxDxfrBT9qi6J3YglEKEmMfotot1uCT+mdzOILiHbUhFgrrtcTywO22RE2cvf+ycvk9qhJkyjd/woL5DblSw1pyNCGC7M3ZwqQrcYQSEwpNuqI1a3IDMRMw7bWQhat05BFjPC2rMkXr+trVQzqN3Dbu7V9jL7NuzaVg1cw10XlzgJ29x35v/LRLs4w9urTDm+3TLrOc/aVhpaynlFhjkY28psJ66NJdQ96N3jc9P/JTDGPQTbRmoDyDetBf743faB/v7ZsQL++N0AgQD/w7UC/vjdAIEA/625Av743QCBAP+XvQL++N0AgQD/gcEC/vjdAIEA/2vFAv743QCBAP9VyQL++N0AgQD/P80C/vjdAIEA/ynRAv743QCBAP8T1QL++N0AgQD//dgC/vjdAIEA/+LdAv743QCBAP/G4gL++N0AgQD/sOYC/vjdAIEA/5rqAv743QCBAP+E7gL++N0AgQD/bvIC/vjdAIEA/1j2Av743QCBAP9C+gL++N0AgQD/LP4C/vjdAIEA/xYCAv743QCBAP8ABgL++N0AgQD/6gkC/vjdAIEA/9QNAv743QCBAP++EQL++N0AgQD/qBUC/vjdAIEA/5IZAv743QCBAP98HQL++N0AgQD/ZiEC/vjdAIEA/1AlAv743QCBAP81KgL++N0AgQD/GS8C/vjdAIEA/wMzAv743QCBAP/tNgL++N0AgQD/1zoC/vjdAIEA/8E+Av743QCBAP+rQgL++N0AgQD/lUYC/vjdAIEA/39KAv743QCBAP9pTgL++N0AgQD/U1IC/vjdAIEA/z1WAv743QGB//+gWUf+KN45kO3d7anb/vXds5z3yjNbHf/33Eib5sjxp+0A9t2TwPXk4F14AkbecM7g5kynHgP33Ybe9vS8pg4G+N2E5vb1ZV7kBXTdeejh6Rem9gnv3YPt+PY7X/cJ9N178+TqkKXiDfjdgvH6939f4w323X356uEnpcwR+N2C9fz4kl/NEffdfvjv2OCkthX43YH3/vjiX0EWJ9598vHXqqShGfjdgfr++CNgMhki3X3v8NyKpIsd+N2B/v761WCJHfbdffXs6IukdSH43YEE/foOYXUh9N18BefwtqRhJfjdghL795TvwST13UhoAZxu8q4k+N0XfAzBWPauJPjd+X4Jx835ryRM3shyAKvP+t8k9ty6aRKdw2AOJUjeeRjj51nukia03XYrFnLh+0om8N2TQQiG0aVfKjDeiCj44wr8UigQ3YobJn1t/FMqfd2EFhOL0jILKMvdNGoutu029if43RF4JMXXOvYn+N33fBvBFD84KKzdzGgytWk/Vimg3K06TZYJQcspc96iQjenlF7fKsjdbDvg0RunIC333ZE99dRR7Sou9N14JhGgVEA2LGncrylZsVmo5C553ZxN8s2BW08vRd5ZVN7UAF2QLVPeYUve0FuqITEp3qtd8Mw3Q08yK92eKEa/i1kzMT7eUVrb23nsBDL43WNOD7wt/i0y+d2cTQ274TARM8fdbQVBubFWLzOI3Uhi2ujOsRA16t3Yd+znq+IPNa3dCn76/zTm0jQq3hF++/+n6Vw0+N0nefzxOuuNM/ndQW0I1Hn/hDP43b1sBtQVAUI0+N3WeAXyEAOcNPjd6n37/xcGADUR3ux99/8nRbg2xd2cNDrKblIXNuvdPmfZ/cG1+jX33ep87vasuXE29930ffD+l72dNvjd+37y/4HBqTb43f9+9P9rxaU2+N0Df/f/VcmRNvjdBX/8/z/NcDb43QZ///8p0UI2+N0GfwD/E9UJNvjdBn8A//3YyDX43Qd//f/i3W41+N0If/r/6wmjNfjd6Hz0/28OpzYr3uN78f9vEWI3vd3eeez/8jDJNnzdbQdAwC1E/jWo3KApSMe+TyA3udw4atb/rhQwOP7c3njq/1YW6zgT3tp35/8uS5s5Tt0cd9//3E3NOIjeNWzX/zcaQTpI3tl14/9tHSg7lN3adN7/HzHoOvvcaSI+yqVGNTly3rJiFruERws6/dzpffvWayD0O/3c3XTb/xMi2DwS3txz2P8aKu8+2938d9P/FS4bP8DdInbg9KcvHD5B3l1WCbIaMek8F9xeTiOxnVyx/+7eWqrnypNgmhry3n3u9N/p7Ucp8959GPqFLfz4J/PehBr7eIMw0igt31lQLKr+M/Yn894deRe1xz32J/Pe8X0Oudr8Nizz3oMY+pJdqqQxeuGsX/TPtUSKMwTfkigwwPVU8jQL30Vk2/MoMPY37t53BCy/GDDmOvLedhcoxoVJkTrr3vJ97fB4rQL+sOH7gf//2bEC/uLhAIEA/8O1Av7i4QCBAP+tuQL+4uEAgQD/l70C/uLhAIEA/4HBAv7i4QCBAP9rxQL+4uEAgQD/VckC/uLhAIEA/z/NAv7i4QCBAP8p0QL+4uEAgQD/E9UC/uLhAIEA//3YAv7i4QCBAP/i3QL+4uEAgQD/xuIC/uLhAIEA/7DmAv7i4QCBAP+a6gL+4uEAgQD/hO4C/uLhAIEA/27yAv7i4QCBAP9Y9gL+4uEAgQD/QvoC/uLhAIEA/yz+Av7i4QCBAP8WAgL+4uEAgQD/AAYC/uLhAIEA/+oJAv7i4QCBAP/UDQL+4uEAgQD/vhEC/uLhAIEA/6gVAv7i4QCBAP+SGQL+4uEAgQD/fB0C/uLhAIEA/2YhAv7i4QCBAP9QJQL+4uEAgQD/NSoC/uLhAIEA/xkvAv7i4QCBAP8DMwL+4uEAgQD/7TYC/uLhAIEA/9c6Av7i4QCBAP/BPgL+4uEAgQD/q0IC/uLhAIEA/5VGAv7i4QCBAP9/SgL+4uEAgQD/aU4C/uLhAIEA/1NSAv7i4QCBAP89VgL+4uEAgQD/Rlot/pzhNI325t6nhQDO4Zi3+uPbqFL/8uG4mPvM5apA/jXizIz75Btdd//q4VSi8MlvXmUBD+JyzO3rEaceA+Lhhtz6/I2mDgbi4YPq+/1wXw0G4OF76e30AaakCeLhgu/9/vxfBAov4n758vB6peIN4uGC9P/+AGC3DUrifwD64S2lzBHi4YH3AvzOX80R4uF//AHU+qS3FePhgfgE+fhf+xXi4X7xA9HHpKEZ4+GB+QT6XWClGOLhfeoA1rxgmRri4X3q/d2apIsd4uGB/QL9QWGJHeHhfvD56ZGkdSHi4YEDAf+jYXUh4OF+APT3tqRgJeLhghD//cvv2STz4EVj2JVu8q8k5OEjb86mWPauJOLh8nriu0j5riTo4Ot986cl+gIl+uHEYcmUVGFiJeDhfBfv8JDumiaH4Gk61oQe+00muuGdP8+ElKUAKuLhhyX97Hjuiyme4W8dyIx5+7kpY+KWIcOPT/yqKuXghRfpjCMwaijO4FdYHK4DM/Yn4uEneBHD7Tb2J+LhBX8Fxtc69ifi4f1/BNLBPvYn4uHiewnMpUFqKNLhq1wWrBBgpyl74XQv6t4oLwAqpuJzMRadr0KUKq7hkDUcp/SmVS3V4ZA7+dsE7hAuZeJtJcuhMi8tLkHiewodrL1Dxi2t4YopF7T/XZ8t4uFmR+XVW6iJL+rhnU/20qv8li744Y8n1aQwRSMyvuGMKB6/TlreMf7hVljh3ldcai/n4F5Q4dZlrEMzC+K8avLUoOx1Mh7iZUbhusD9MzIx4plD4LcsLxIzLOJ8Ahy771dzM8TgSmHd6fGumDTM4cpy8N0DsWY16+HZePHn7eX1NMDhEH77/6bpgzTg4SN69fR6650z5uFGafHSN/+cM9/hu2nx1HoCxDRA4tt5+fyFBSo10OHofPf/GlY5NQXiSWLf88K1fTbh4et88fjGuew2T+L3fvT/lb39NuTh/n/2/4HBAjfF4QR//P+txQA3IuIHf///T8njNuLhDn0T+kLNozbm4Qx7HPPZ0GU2lOEIfBzzFdUWNuvhAnoi7v7Y8TXl4f99Fvji3Z014uECfwj+zeI2NePhCX/+/+sJADbi4eV79P/YDfk25eHfevH/KC/8NhviewMexLxG1DbC4Y81GMsRUxo3t+E/aNz/xBDTN+Lh3Hju/zkTtDhZ4th36/9zFVs5r+HXduj/nU61Oe/hNW3a/48Z7Trf4dR04/8jL+Y6CeJ9CxPK7EfXOeXhoFMBx7NJJjup4c907sijSww7s+EWeNz/ghzKO+jg1nTg/zoeyzwR4tVy3f/6ITw+IeLXcdj/PyUiP3zh3HLU/w0vIz7m4XA8/MM/KMo/5+Dnc9H/xirqQAXiCHbR/wEu/D8L4Ttt5NNKLehAV+JDZt3WJPAUJUbiPmLMl1HwtCZr405CtI/O+VAmbuOqKq1vqO8xKBrjYh+1hCz60SjC46gbqYeiL2Yo5uJLZgyvw2BRKNvieCbx5+X7Ki5J45wnvKOKRIIv2+KIKAy3JtLvNeriB3I32f5QzzgT4z5p3P+1SNA63OKtX/W/FCiLQM3i43PR/+qqLP7M5c2M/ejvrQL+zOUAgQD/2bEC/szlAIEA/8O1Av7M5QCBAP+tuQL+zOUAgQD/l70C/szlAIEA/4HBAv7M5QCBAP9rxQL+zOUAgQD/VckC/szlAIEA/z/NAv7M5QCBAP8p0QL+zOUAgQD/E9UC/szlAIEA//3YAv7M5QCBAP/i3QL+zOUAgQD/xuIC/szlAIEA/7DmAv7M5QCBAP+a6gL+zOUAgQD/hO4C/szlAIEA/27yAv7M5QCBAP9Y9gL+zOUAgQD/QvoC/szlAIEA/yz+Av7M5QCBAP8WAgL+zOUAgQD/AAYC/szlAIEA/+oJAv7M5QCBAP/UDQL+zOUAgQD/vhEC/szlAIEA/6gVAv7M5QCBAP+SGQL+zOUAgQD/fB0C/szlAIEA/2YhAv7M5QCBAP9QJQL+zOUAgQD/NSoC/szlAIEA/xkvAv7M5QCBAP8DMwL+zOUAgQD/7TYC/szlAIEA/9c6Av7M5QCBAP/BPgL+zOUAgQD/q0IC/szlAIEA/5VGAv7M5QCBAP9/SgL+zOUAgQD/aU4C/szlAIEA/1NSAv7M5QCBAP89VgL+zOUAgQD/hVoU/szlMYv87PenDwDM5Za7++fyqBL/y+WxnPzPkl1N/x3mU6D5zKVevgB25W7B9egmpx0Cy+WI2Pv/YV8dA8vlet75+3ymDwbM5YPq/P/3X3IG1uV+7/r8/aWJCczlgvL+/zJg+gnN5X8AAPCJpeINzOWB9wL+/V+3DZjlfgoL3F2lzRHM5YH6Bfd1X84RzeV9AhXJP6W3FczlgfkH8qRfaBZm5XzvFscLpaEZzOWB+AfyGGBUGXvme+UPzqFgmhrS5HzlB9jJpIsdzOWB+gT4PGGIHc3lfekH5qSkdSHM5YEBAf7PYXQhzOV/+wD6wKRgJczlgg/+/r7yDCUr5A5ap4pf9uwkSeTuY7KYcvhBJfXj1F+4lqlhYSXL5X4Q+/mA8ksmv+QhOJN+ZvZHJiTl7DiQfsf4UiY45Mc+oYWNpQkqzOWGI/zuYfEjKgblSR+dko3zPyrm5R0fiJUh9rMp5eXuIoeTUfmIKuLkvCGalAUv1ym75Xsa8XzBL0AoxeVbWPStAzP2J8zlHHwBu+029ifM5QR/AcnXOvYnzOX7f/3bwT72J8zl5Xz41NFBUSjS5bVm87kMYVIoy+V6Iffu1EL4Kc7lkj70qBlgECv55XUw9ePQplgtzOWOOPveFPEZLrzlRyCcoLv5MC595bwpnaUBLy0uEuZ+CPaq40MtLc3liSv8tBJeuC7v5WdH7dqF7xovx+RSJ6in8qdTL8zlmUr51q2pcTHL5aZZ99Ky0fsxoeULN3Lry+68MQ3lUUG3uQj7VzF55aw8trVb/KwxO+SiQMe3nURgL83liCn2uIdFJzLN5Ygp9776WlIymeVWWufins0XM//lITls6jLVbTKn5fU6cOv3LhIzOuZ/Ava7VKyoM8vlt2f11eCuDjXL5c1z898GzUg1/eQaZ0bLPdnrMl7m2zds6d3ZCDXd5O9kTM2C5gA1zOUKf///SeqxNB7mGnzy/J/rLjTM5DBz6eUt7l0zJuY2atPSev2eM3/lwmbV0msC7jTM5d158v2fViQ2D+ZLYuP31rEcNsvl33r07f+18jYA5u199fpWuSs3buX5f/f/zcUFN6jlH3Yl5k7JgzbN5BxxNNgp0Uc1F+QOY07OE9UvNQPkAF9Uz/ndLjXb5eZwNdU64lo1/uX7fhH7AQaDNczl5Xz3/5cKkjYf5uF79P+QDVo3muXbefH/8C78Nl/mfwL3w/VGfTbN5Yks+cmXvUs3zOUFf/7/gcFON8zlC34E/uIR2Dj05dZ27f8xUhQ57uVBaN7/HlMyOAHlQmfe/2QWjDqu5dJ06P/tLqc6sOZ/BffKHEgAOtfljzr31NRIWTup5bhk4cPHThU79OUucNr/ORmvO3zl0HLk/1QbxTwm5s9x4f9+Sx48x+T+edr9Nh4HPh/mz3De/14hJz9u5dNw2f/SLtE+y+V6He7SfiQ4QPrk13HW/0gmBEFc5d9y0/+GKrZCN+YCdMz/xy0pQjfmTlrUxxTOICq25xcaetUo0Xgpa+f/G3zTg9XlKZrn5h151lLNKy4W5xwfeOT20MctiuYGIHvkq9WDLdLm6iJ45Sj2jS7m5vEsiqkpy9cuructHnPlNdn0Lm/n1yJz5mfzJy/h5hkoiqgK2+4wtOfPJm7oq/FtMfTmLEGcurDJ/jKA5zUtauhZ9mUxpOf6Rpa8OvrlMlvn1Viwx3jcnTNH59lSWdqU8BwztOc0VrLGIv+ENMTm4nru+RVZXjSz5lRc6ev5yVM1OuYpVVXTFEv2PBXnCHfV+4BM4zyv5yhx2P+jI6tAE+fUcNf/xqol/rbpy4395u+tAv626QCBAP/ZsQL+tukAgQD/w7UC/rbpAIEA/625Av626QCBAP+XvQL+tukAgQD/gcEC/rbpAIEA/2vFAv626QCBAP9VyQL+tukAgQD/P80C/rbpAIEA/ynRAv626QCBAP8T1QL+tukAgQD//dgC/rbpAIEA/+LdAv626QCBAP/G4gL+tukAgQD/sOYC/rbpAIEA/5rqAv626QCBAP+E7gL+tukAgQD/bvIC/rbpAIEA/1j2Av626QCBAP9C+gL+tukAgQD/LP4C/rbpAIEA/xYCAv626QCBAP8ABgL+tukAgQD/6gkC/rbpAIEA/9QNAv626QCBAP++EQL+tukAgQD/qBUC/rbpAIEA/5IZAv626QCBAP98HQL+tukAgQD/ZiEC/rbpAIEA/1AlAv626QCBAP81KgL+tukAgQD/GS8C/rbpAIEA/wMzAv626QCBAP/tNgL+tukAgQD/1zoC/rbpAIEA/8E+Av626QCBAP+rQgL+tukAgQD/lUYC/rbpAIEA/39KAv626QCBAP9pTgL+tukAgQD/U1IC/rbpAIEA/z1WAv626QCBAP+mWgz+tukwiwHt7Kf//7volbv86I+oQP8I6qSp+9XKXVH/tulVoQHQC6ceArXpi9D6/k9fGgK26XXPAP1Kpq4G5umD6vv/AGBvBpjpfvUG/uellwl66YL0/f8LYAUKsul+Cw7rlKXjDbbpgfsB+W1f3Q2w6XsVF8+Ppc0RtumB/gftQF6iEVTqdhArs4ultxW26YH6CuYbXgYWHOp17S6uU6WhGbbpgvYI56ZfVBrS6XXaIMPwpIodtumB9gTw7mDbHWTpeeAU3aOkdSG26YH9//udYXMht+l+9Ar1fs0NI1/pFFhayCfRwCIW6fxWXcLU1QgjVunkTWG8pqRgJbbpggz7/8vJ0CUl6jUibrs3zV0l4+gfKXS9KNFaJUXoBSx3wZzVJyWx6Ocrdb2nYWElt+l+DAT8qNmvJfnpyTBoyGylHCq16YUh+fBEyX0prek7GW7S/8wIKTboJhl30CjRtSfI5w4be8oZ1Non2ef1HXvM8tVrKAbo5B14zwDaUykw6cwgb9XFMHkoFOpWTMqhVzP2J2PpInnsvO029ie26QJ/+LvXOvYntun1fvTJbj72J2Pp4XnryklBtyiK6b1o4bneYE0ptul7If7uqC9DKsTocyTYktVBjCoX6qJFzrWopnQttemNNvjgGcnqLdzoPhps4+DLNyzw5ysYdd9r2l0tVujQInHkjC8tLr/odwjVqhhDHS4h6pEr1LW6XlMukulvPfjgIWB2K7bpdi/95j/GYi666lEZXuLc3VcuIOq1JGDm0qeDL7bpmEn41/qpGDK16axe99LqRKcylemQKNTA+8XSMvjpUSlY50DIJTND6EQlZegA3loy7+jHPGDlhPIPM4boG2m+z1f27TLB6ABjscwV+S4zUOjpZ7rPoi9lM2npdgXRvG5bxTKD6WFR8ePyrf00xunHcfbdBcVTNZ/pSE9F1MfghTM+6sZcQtHj4vs0LenleCHjNOYRNZrp/38J/prquDS26Qp//f8z7nc0COoTfO77he/+M7PoHHXW5D76GDSw6e121Oor/pc0tenleuj6BAIMNZrp6Hz3/y9ZBjW16VZc7O7dsXs2tOnbefbtCLUgN9bp7X34+gbCEDe36Sl0H9+BxyA11uc9RFjc0OAHNcHn5XUp3QEGxDW26eR89/84Cs82tuneevX/pi/7NrzpdwTUxDhGnjbK6ZEq08qyVg43iOlNYuf6rblzN7bp/n/8/5e9hTe26RJ+B/yBDco3Y+nYePL/ohFSOYTp03bu/3dSJjrb6UNn4f+PFf46menOc+r/iy/bOrbpeAXXy0lHOzpS6pk81NaSGeA8tenMceX/5UgrPavpvmDNyRVO4Tz/6TFv2v+OT407mug8at3/hR3IPrrpy2/h/1Ev0D426XcN19IaSh8+IOrmcs7eJUtEPlzqC3XR/msg2D+76M5v3f+vIdNA8enOb9v/0iWMQrjp2HHV/z8vUELJ6WU2yc6yKb5DLOnyc8z/NS7IQ4jpLmbE201ghhye6nXWGs8ryiwjluopVFbFJcyHIl/qF2w/xTnOOSKs6gp6I7Qp0TgisOoEeSXBFNU5Iqvq9HUxygzZwyLC6tdbTsog2z8jhevBPVusbceZJbPrSSxew47chSaI67chYsPsxkgpTOtLGGTPjd2BKhPrsx9g2wFAUSjj6r5gzrHNMAgrM+tsGMKTszCtLl3raAu4rw5dATGw6mlH+OFW4J8xLeuvNFPnMzAXMrbqcQbGuT9EDTKw6pUoyb9vw/g0outPTj3WcPIgNKvqC3zl9Ff2ADSq6gB52e07+2E0r+rvfOj7iw+6OAzr0nXw/9tUxjjR6kxj5/8+SFA9BuusS8bW2CrORN3qAnHH/6cu10Rs6zpcv9c5qjX+9e3FkPvh760C/qDtAIEA/9mxAv6g7QCBAP/DtQL+oO0AgQD/rbkC/qDtAIEA/5e9Av6g7QCBAP+BwQL+oO0AgQD/a8UC/qDtAIEA/1XJAv6g7QCBAP8/zQL+oO0AgQD/KdEC/qDtAIEA/xPVAv6g7QCBAP/92AL+oO0AgQD/4t0C/qDtAIEA/8biAv6g7QCBAP+w5gL+oO0AgQD/muoC/qDtAIEA/4TuAv6g7QCBAP9u8gL+oO0AgQD/WPYC/qDtAIEA/0L6Av6g7QCBAP8s/gL+oO0AgQD/FgIC/qDtAIEA/wAGAv6g7QCBAP/qCQL+oO0AgQD/1A0C/qDtAIEA/74RAv6g7QCBAP+oFQL+oO0AgQD/khkC/qDtAIEA/3wdAv6g7QCBAP9mIQL+oO0AgQD/UCUC/qDtAIEA/zUqAv6g7QCBAP8ZLwL+oO0AgQD/AzMC/qDtAIEA/+02Av6g7QCBAP/XOgL+oO0AgQD/wT4C/qDtAIEA/6tCAv6g7QCBAP+VRgL+oO0AgQD/f0oC/qDtAIEA/2lOAv6g7QCBAP9TUgL+oO0AgQD/PVYC/qDtAIEA/6BaC/6g7TGLBO0hqHX/S+2kqffXlV0+/0/tVKEH0cymHQKe7YvQ9v/3XqsB1u11zwr+IaYdBq3tg+v3/6lfDgai7X75D/6mpfgJn+2B+fv+fl/8CaPtehcZ34+l4w2g7YECAfA0XiIO2e1vKi20waXNEaDtgQQH4QpduxGj7GkhQJq5W/sRKe5UMVJ+Aqa/Fajugv0N0k1bORV/7UX/a3OUXMQVdOxm+UySpaWhGaDtgvEL2ORd7xnP7V/HPqASpYodoO2C8ATl/F+GHaTtctMfzI6kdCGg7YH4/PUtYXEho+186xPu0MXzIgDuSFFBwDfIiiJv7DZaSMOpyTgi8+0edibPP804IqDtDHwa0inROCKg7QJ/CMsT1TgioO3+fwnJ/dg4IqDt7nsbzu/bxSKN7MleQswg3gAjYO65WjfLaKRgJZ/tggn3/zLF6yWz7V8hTrte3mclju2rMFLEcWFgJaLtfgUL/hWl2Cls7YUg9fIdxXgp7+xbF1XP1d5GKaPsqSBX1TwyuCh67ExIuKC1MzQo+uw2YMGz7Tb2J6bsCnXQvNc69iem7Ox42ri/Pn4orezXcNWw3mD5KE3tfBsG87QymCpq7VIsqqJGPiEqFu7GSquyPaZVLfDtjDL14mPEKS6b7F0VVN/c30QsouynIFXhneG+LtDtnSpE5b4+rS0A78gmlbg/QXUuLe2nLLG4/14JLqDtcTr/4z1gDiv07XcsAes1wzwuGe5mF0je5jJvLgnuVA+irqOnxi+g7ZdG9dfEqU4ynu2qXfbSVUKoMujtoyezvChdIzGg7WpG++JBwiAzLO5iMkDh58MXMjLsXhpS4pviYzJV7axIPuAHMhAzpO1bC6i9ZFtvM6rtYVH358CtMDWf7cRw+Nyd4+IzvuzGZjDJAefcNE/t53sV75rqtjSg7QJ/BP+E7nc0oO0Hf/7/G/JQNPTtBX/7/2nzSDSl7AN/+f9Y9kM0pewAfvT+QvpjNKDt9370/iz+sTSg7fB++f+pASg1oO3qffn/sVlVNfvtWFrx7zGy1jaf7eB7+fDuwG82KO1GYijHAQYCNqDt43v4/9cJCDd+7dx59v/bMfo21O1gCq7E70IzNtrurianyOpEDDfO7Jsnvsi6VzE38O1SX+35wrVtN6Dt9H77/a25nTeg7QJ//v+gvZY3ne0gegz02gwKOKDt13f0/w4P4Tiy7dF18f+RVQc5E+5OYur/khJdOqTtzXPu/9sx7To57mgIt8SmRbk6zu2jLLXShlIwO6ntR2bm/1YVljs+7clx7P9pF8I8+u3IcOn/bk7bPaLtOWze/28aPD6W7cdu5v+LMc8+Ke5qCrvMuEYrPjHuu0my2VFJ/j417NZnwtCbS0E/He0Wc8//NB2lP2ftx27j/xQft0C67chu4f8ZIk5C3e3Lbt3/IzFPQtvtZR662P4kg0NV7c9v2v8AJ75EUu7ZcdX/ODC8Q5fsYi291OsqEEbp7elzzv+MLqNGC+4caL3zfy8ZRZzsT0i7zVVZJxJ17ydAZ1nlRz8TLe83J2xXf0qMEmrvGj9rUmlOjBJq7wJCbVJTUowSau8BQmxSPVaMEmnvCkNrUpBGjxWN717rU1NQR7YUD+89+G9cf0q8FIfuEwB9X2lOvBSH7gMFf19TUrwUh+4BBX9fPVa8FIfuCwd+XyxZvBRi7h8Qel22R5QWPu8+zGJSGkpNF1bvF71pUmlONBdH7wPBblJTUjQXR+8Bwm9SPVY0F0fvDsRvUtNZERfY7jPNaGEuXIAXt+1R1FeCrVvRGGfvQrBKdCzGfCJl7i9uK7vt2zgimu7hdx/JjMX/I8XtVDlMuEfDeylQ72wUQM2w4OMpou6dIUjYrTWSKQ7vJ0KaqPo3eCgF7wVSn6bZOnUoxu7sYrGwszfnKazvCi2KliY63Smo7+c1j51xNfYtrO87GZOv1uSpMwfvvWQoyFj2RTSb7v5//f99v/U2fu5BaRvPqcE8NeTtXUE52JNDJzl8768lpsyHUPc8NO9FZ+T/l0m6QD3v92y+8qdHvkCP795csNL3MABGA+9LQ7PS6qkz/onxvpT42u+tAv6K8QCBAP/ZsQL+ivEAgQD/w7UC/orxAIEA/625Av6K8QCBAP+XvQL+ivEAgQD/gcEC/orxAIEA/2vFAv6K8QCBAP9VyQL+ivEAgQD/P80C/orxAIEA/ynRAv6K8QCBAP8T1QL+ivEAgQD//dgC/orxAIEA/+LdAv6K8QCBAP/G4gL+ivEAgQD/sOYC/orxAIEA/5rqAv6K8QCBAP+E7gL+ivEAgQD/bvIC/orxAIEA/1j2Av6K8QCBAP9C+gL+ivEAgQD/LP4C/orxAIEA/xYCAv6K8QCBAP8ABgL+ivEAgQD/6gkC/orxAIEA/9QNAv6K8QCBAP++EQL+ivEAgQD/qBUC/orxAIEA/5IZAv6K8QCBAP98HQL+ivEAgQD/ZiEC/orxAIEA/1AlAv6K8QCBAP81KgL+ivEAgQD/GS8C/orxAIEA/wMzAv6K8QCBAP/tNgL+ivEAgQD/1zoC/orxAIEA/8E+Av6K8QCBAP+rQgL+ivEAgQD/lUYC/orxAIEA/39KAv6K8QCBAP9pTgL+ivEAgQD/U1IC/orxAIEA/z1WAv6K8QCBAP99WhL+i/EzjAfqnaeo/47woqv12zldUP+R8VajC9N5Xk8Bb/F10RD9QaaHAvDxjczy/tGlvAVC8YPu8/8oXw8GjfF9/xb6WaX5CYnxgQD5+m5efQoH8nYkH85/peQNivGCDQTkZV1TDQHxZj0tpxVb+g438kJbOnUSpggSvPGCChDMakYxEmjxXjFHV3RHyRC18SxcTFJ/SrEQZvEKYVFSaU6xEGbxAWJRUlNSsRBm8QFiUVI9VrAQZvENYVFS01mNEO7wL1pMXCtc7w+u71NKPoRvprsVe/GE+Rm/9EWuFXTxbOU8WJhGDBSY718QU1THRokXiPBYykpSIabNGdfxhOkSwpZHNRnH8TerTFJ/SmEZpPEKmUlSaU5hGaTxApxOUlNSYRmk8QGdT1I9VmEZpfEMnk9SKVqsGX3xMqVJZhddRBss8U6vO5E8pYkdivGE5gfVCF8aHtbxYLottU6kDCK68YLx++86YN0gTPJ22RveHMMUI97xW1AkwT7EqCKH8FBWMsC+xTgi3fEqdBzHVck4IorxDH4LzD/NOCKK8QN/Bdkp0TgiivEBfwLhE9U4IorxAH8A3/3YOCKK8fl/BNbn3DgiivHbeBfWf9/bInjwrVYsxcJgbSKM8XvrFvAOpOYlkvGCBfT+hcI/JtLxcxwuubzDYiQP8GQvPrL44H4lW/GaODPLCGFfJY3xfgER/oTD4Cav72oXQrtzpEcp7vGGIPL1u+CjJ7/vmCM/zoTiQSre8Y0jKtuyYFAoi/F9FAz5wcGxKW7yeBMnzBFgAStB8XgoCO8WptUtZPGQO/PfcMEYLnXxdBgt3jvjNS7x8JApK+NlN6cudvAaHoe2pzqNLqnw6yGHtNU7Oyzi79knjqzEXk4uvfFyOAPmZalzMqHxp1r10/Q9/C8l8NEhj7oLP48wxe/JIpO9M10xMYrxbEMA5aXAHTOG8XIoJ+Lk5Ccy8PGjTyPZpDQXMtHvRw+YuFs2STPd8DMTjb00OiAzp/EEG4TCTz4KM97wzCKRu5RbgTOK8WVM/uiQrWM1ifHEcPjcpeeYNJLw1HUW35rqrDSK8fZ+CP2E7m80ivEEfwL/bvJKNIrxAn8B/1j2RjSK8f1/AP9C+m00ivH3f/7/i/7UNMHx8H79/2wBPjVH8el9/P/nsfY2s/Hfe/vxeL7ZNo7xSWYSyg7AqTWV8F9LJs4BBjs2ivHhe/n/gAk/N4rx2Xj3/4M2vTZ18TMTjcR3Pls2uvHgH4nIOUFAN6XwviSaxsxZoDWK8V5V+O/CtY03ivH0fv3+rbmxN4rxCX8A/qG8kTeL8R57BvPqDeA4tfHRdvT/KDT1NzrwSg6Zxc1XrDeJ8Vhb9Pj3EbI62/HLcvH/5DPQOlzwUQyfx3A24zoJ8jQSjskUQp06PPG3KaHF21MjO7LxT2Lu/9NVfzmw8VFg7/+uFAA8ivHIcO7/URbtPPHxxW/s/5xR6Tz98Ull6P+pGbc+qfHEben/8jPJPuDwVQ2iyvY1pT5P8j4Qksy3Qoo+JvLNLZXURUXlPkTwuzqm2nhO8z538T9q4v+sHDFAsPDEbeb/Hx5WQQbyw23m/5NKcEHA8SBvy/9yIQpDdfHGbeH/GjO5QoHwVhal1tBFvkGB8eJVptNgJEdEhvDLbt3/MiarRSDyzG/e/8gp5EYx8dpy1//rMp5GPvFBP6fWJS0hSIjx8XPM/zEx50cX8SFitup7p4n/gvKmqPTY/kejDy3zGGw+Un9Knw8Q8wNvPlJpTp8PEPMAbz5SU1KfDxDzBG4/Uj1Wng8P8xlrP1JfRjAZ9vJaujhWBFyhG2fzQ6I0hR7gliJw8rJfHszj4H8jePKZQSO4b6dUMHLym0zy1qLnWTSI8tN2D9yfvyU1CvNtPBna1zr4NnPy/xuExdk60jo48wsZhMnSPtk6zfLcIYvIGTrJPbDzFxiFy6s+4z2b8+0hh85oNsZCI/M5GpLUfkLlQVjz5TyT2ZNH0kJw8hZrwPx4TMdAd/M+auD/iCOaRAnzx23h/3c1A0YD80Ygm9qkLtRIb/L8ccf/uTLnSBLzH2K17cepHP5z9ciO+OXvrQL+dPUAgQD/2bEC/nT1AIEA/8O1Av509QCBAP+tuQL+dPUAgQD/l70C/nT1AIEA/4HBAv509QCBAP9rxQL+dPUAgQD/VckC/nT1AIEA/z/NAv509QCBAP8p0QL+dPUAgQD/E9UC/nT1AIEA//3YAv509QCBAP/i3QL+dPUAgQD/xuIC/nT1AIEA/7DmAv509QCBAP+a6gL+dPUAgQD/hO4C/nT1AIEA/27yAv509QCBAP9Y9gL+dPUAgQD/QvoC/nT1AIEA/yz+Av509QCBAP8WAgL+dPUAgQD/AAYC/nT1AIEA/+oJAv509QCBAP/UDQL+dPUAgQD/vhEC/nT1AIEA/6gVAv509QCBAP+SGQL+dPUAgQD/fB0C/nT1AIEA/2YhAv509QCBAP9QJQL+dPUAgQD/NSoC/nT1AIEA/xkvAv509QCBAP8DMwL+dPUAgQD/7TYC/nT1AIEA/9c6Av509QCBAP/BPgL+dPUAgQD/q0IC/nT1AIEA/5VGAv509QCBAP9/SgL+dPUAgQD/aU4C/nT1AIEA/1NSAv509QCBAP89VgL+dPUAgQD/IFoY/kP1MIsI6zunXP9w9a6g89LQXHL/ePVVow7U6aWXAb/1jsru/SFeJgKG9XPPE/8upQ4Gc/WD8fD/TV7dBWv2fAAa+Pik+Qly9YIK+PLLXacJcfVrOSXBoaWXDvT1hR4IymNanw1y9T5iM3iHXHYMfPRdSS2gc0bhDkz2V1QlXrhHYw799SNwMFV/SksO7vUHdTJVaU5LDu71AXUyVVNSSw7u9QN1MlY9VkoO6fUTczRbeaauEUP1iyQjq4BFuhFk9XQoH2auRuQPk/NJWTdSLqe3FXr0iAEqo0NFuBVx9Xz8HWulpr8aYPWO2Cmi2kWMGXL1bMgkY0RHcxsb9jmZMFp/Sncbj/UOjjZXaU53G4/1AY02VlNSdxuP9QKNNlc9Vncbj/UNjzdbxlmKGxX1LJY3bZmljh3y9YrUELveXVoepPVXriqrMaSOIa31hOX94NlfGCKr9XbdHeOPwpcia/VVXgfHa8U4InT1IHsKwlXJOCJ09QZ/A9A/zTgidPUBfwDiKdE4InT1AH8A7xPVOCJ09QB/AO/92DgidPX7fwDh4t04InT12HgE2FTh4CJt9Z5QCr6sowolHvWC+/P5iMGbJQX2eCgNvI3inyb19YorEcuaYF4lffR9+hX+FKQgKtr1hRzu9BnBUil29X0TDcpA48opHvWGIQvXCWBxKVn1fBQR+gKmxi5n9ZRC8NtywCwucvV9FQ3dxeM3LHj0hyEX33teVS6t9XQzCeuc5LguJPaKLRHgWuWgMSP1lkQM4ftcZDEh9W1CBOcQqaIyTvWsXvTT37+/MhP1eiEO4p1bfjN09WlIA+ksrX01wPXFcPncD79fNY/1bUAI1QTntDN29b1rCMia6pk0dfXwfgb7hO5gNHT1An8D/3PxRTR09QN/Av9o8z00dPUBfwH/XvU+NHT1/n8B/1P3SjR09fp/AP9C+nI0dPX2f///lv7nNHT17n7+/72xCTd09eF7/fI/vSM3ZfU6cQPZFwJ/NXT15nz8/6UGnjae9d56+v+FCYE3MvXWePj/dFlDNnT1YFT78cK1lDd09fV/AP+tubA3dPUOfgD9oA0eOXT1z3X2/4hXRTh59FpZ9/qkEf86ivXIcfP/4lX7OZf1WVr2/toVQT2b9cNv8f9ZUzQ8cvVSYPL/iRlWP0T1wWzt/1RPRj8p9Utl7P+eUbI98fVMZO3/phu0QNH1wGzr/9U6xz8r9AcbhMzIPcg/M/T8HITPER4eQpX1wGzq/9Q6t0K19BQhh9TDPrdCvfT5LYrXaEqhQoz1NGzW/z1N3kDG9UNp5f8JIcJDFfXDbOb/kUK9Qxf0/U6c2IdGL0Re9ApisPiiIuFE8vXFbeX/HiauRrX1y3Di/0k3BUdg9DY0mtyLOtNGhfUhP5fdwT6GRYL1DDqQ2i9C5kWx9RJXpuk1RjdFOvYnacX/QSkRSHn11HLe/5srekjr891z2P+xNF5IofMwTKbffyrVSGH21HPh/9UuBkrJ9eh21v8HM2tKi/UUar37wDboSRn2I1eq7Fpbg/5w9j+TC9jvW8QLFvdQWSuWHqjLFZb2mBRFf02o5hg296DhTXbjWyQdxfZBnCyMMWBTJvj2ffwW/3SjWiZs9oIG7/z6qko0bva6afbWqb+IM2/2eiIF4m5DiEbF9ihqxv4aP95HD/cfW63wCzrBSUr3IGG18ss9m0hp9x9Zq/FWqRH+p/nHj/bl760C/l75AIEA/9mxAv5e+QCBAP/DtQL+XvkAgQD/rbkC/l75AIEA/5e9Av5e+QCBAP+BwQL+XvkAgQD/a8UC/l75AIEA/1XJAv5e+QCBAP8/zQL+XvkAgQD/KdEC/l75AIEA/xPVAv5e+QCBAP/92AL+XvkAgQD/4t0C/l75AIEA/8biAv5e+QCBAP+w5gL+XvkAgQD/muoC/l75AIEA/4TuAv5e+QCBAP9u8gL+XvkAgQD/WPYC/l75AIEA/0L6Av5e+QCBAP8s/gL+XvkAgQD/FgIC/l75AIEA/wAGAv5e+QCBAP/qCQL+XvkAgQD/1A0C/l75AIEA/74RAv5e+QCBAP+oFQL+XvkAgQD/khkC/l75AIEA/3wdAv5e+QCBAP9mIQL+XvkAgQD/UCUC/l75AIEA/zUqAv5e+QCBAP8ZLwL+XvkAgQD/AzMC/l75AIEA/+02Av5e+QCBAP/XOgL+XvkAgQD/wT4C/l75AIEA/6tCAv5e+QCBAP+VRgL+XvkAgQD/f0oC/l75AIEA/2lOAv5e+QCBAP9TUgL+XvkAgQD/PVYC/l75AIEA//lZMv4z+USVDdhKpagBPfmL1Ov/iKZW/6b5oa3v2opcrv9m+FimENl3XScCWvl32hj/XKREBkv6g/Tu/6ldCAZc+XoUHu1opIgJH/qDF/no5FwOCWD5cDAixmFb+gq/+VNYKJu6pW4OafmNNQ6yN0b2DTP5YE4baopHNA1P+ShyJmJ/ShENXPkJeChmaU4RDVz5AXkoZVNSEQ1c+QN4KGY9VgsNX/kQdypqpFl6DAb5MG0teQKnyhBF+ZdAIJAhRcsRXfl6IA96Z6hvEor5qkc9bgeo4RN795wxPnwfqYgURvizMFliAKvgFbz42RB4Y++tYhUd+fUde2bZsWIVHfn+IHtlw7ViFR35+SJ6ZK+5cBUq+d8rc16pu6oVVvnAIGldE0W3FV75fwALfXipshbc97UBZmMIvIoWv/mxEWJg8qquGWn508hoWaStnRl/+fXOdGHZsZ4ZhPn+0XZjw7WeGYT5+NR3ZHy5Txll+dvmd2ZNRaoZWvl32BN1eKjiGhL5srlHaEemlx2H+aiuKIk5RgUcWflYqiBriUf3HCv6Ko0jZX9KEB0V+g2IJ2ppThAdFfoChydqU1IQHRX6A4coaoZWIB1C+hGJKXBEWnIdfvkwkyuBJl0lHxj5VKkmqh+kYSFe+YnTA81xXlEh3PlvzCHRisKTImb5VF3rxGvFOCJe+R18/r1VyTgiXvkEfwHMP804Il75AH8A4CnROCJe+QB/AO0T1TgiXvkAfwDt/dg4Il75/H/+3+LdOCJe+eJ799FH4fIiMvqqW+7MHaNdJVv5gvjy9JHBsyVE+XUs6sFO4s8lQfmMMOzIxl/xJSz5fPoZ/iuj+Siu+YUX7PlCwVMpKvp8FOrKCeNYKRv6hyHr1dyjPisJ+Ykp7O5aX58ps/l7GBT86KQHLqf5kTvu35vA5C27+XwV7N2C5LEuF/mKKeviHl4hLqD5di4O79Cm+DCw+Z9Q8dSuqNMyK/mrXvTT/L/GMrH5eSTx4YLlHzLK+Z1P99ezWxAzkfltQAjrh1zRMWT4bzwI6vyqjjRQ+b5s+NhIvyk1W/loSPXRsr+fM2P4eSb94aDnBTRd+cx0+9Wa6oA0XvnufgP7MO5RNAr5AX8D/27yMTRe+QF/Av9e9TQ0Xvn+fwH/U/dENF75+n8B/0L6czRe+fR+AP91/u80Xvntfv//Ma2zNW3503f84quxETde+eR8APV5vfw2pfk3cvjaFwKYNV755Xz9/24GtzZe+dx6/P+VWRo2vfllTQLww7WDN1759n8C/625mTde+Ql/Af6YCcI3C/nUd/r/ZA1UOV75znX4/0FW6jle+VxX/P1kEUQ7XvnHcff/7BO8PDT6wm71/zFSuD1d+VNf9f+ZFjM+Y/m/bfP/jRhfP0X5vmzy/6satEBe+b5r8P8KTgpBavlHZ+v/WE8IQEf5TmPy/+odzUKy+b5r7v8aSytDvflCaej/iiAwRGD4wWzq/3dGCUaX+Tps3/+ZIrNFzPnCbev/pUjBRNX5Qmrq/5IlSUdd+cZv6P87KFlIMvjNceT/DUO/RwD5LmvO/x4qmUnw+dBz5/8QLs9KPPngeOP/9TrdSl75IXHR/y0+90mj+Shsy//TQblIT/owbdX/AjO+S1n5+Xnb//I2rktJ+RN0z//TW1X/XvpjsxPeiUXRDlP6eSUObo2q/hKF+thOXFbvrZwSKPv5VV5a2bGcEij7/1VeWcO1nBIo+/lWXlmuuaQSMfvYUllZ4Lt1EwH7rztNWSG8axl8+rTTXF8mumwbF/vUsltaAqrCGwT72aFLUu+tqBs7+/akV1TZsagbO/v/pVlVw7WoGzv7+adaVrHjNyxa+okg495+7zw0WPoDfwP/5QpVOFn60HX5/2cni0jd+slw6v9IqQP+Uv3chvn2760C/kj9AIEA/9mxAv5I/QCBAP/DtQL+SP0AgQD/rbkC/kj9AIEA/5e9Av5I/QCBAP+BwQL+SP0AgQD/a8UC/kj9AIEA/1XJAv5I/QCBAP8/zQL+SP0AgQD/KdEC/kj9AIEA/xPVAv5I/QCBAP/92AL+SP0AgQD/4t0C/kj9AIEA/8biAv5I/QCBAP+w5gL+SP0AgQD/muoC/kj9AIEA/4TuAv5I/QCBAP9u8gL+SP0AgQD/WPYC/kj9AIEA/0L6Av5I/QCBAP8s/gL+SP0AgQD/FgIC/kj9AIEA/wAGAv5I/QCBAP/qCQL+SP0AgQD/1A0C/kj9AIEA/74RAv5I/QCBAP+oFQL+SP0AgQD/khkC/kj9AIEA/3wdAv5I/QCBAP9mIQL+SP0AgQD/UCUC/kj9AIEA/zUqAv5I/QCBAP8ZLwL+SP0AgQD/AzMC/kj9AIEA/+02Av5I/QCBAP/XOgL+SP0AgQD/wT4C/kj9AIEA/6tCAv5I/QCBAP+VRgL+SP0AgQD/f0oC/kj9AIEA/2lOAv5I/QCBAP9TUgL+SP0AgQD/PVYC/kj9AIEA/y1ZMf5J/TuQDOCSpZf/RP2hru3eBKeF/jL9wZL02DtbUP9W/WCvE9w0XBAAxPtpuxXsRaR2ApP9idrr/zFcEQFM/nbXGP7KXGYCAf133Bn/1qMWBlj9ggXv/dlcvgX6/HsMHu8dpAUKc/2HJ/vVSFtpCWb9aT4ktUZW1guX/R53In1CWRgLXP1BZyWO1aXnDXX9n08WlQJG9AxT/WJOFXqKRyUM/vwscx9xf0o5DEz8CnohcmlOOQxN/AJ7IXJTUjkMTfwFeiJzJlYwDEz8DXkkdW9YBwyb+ydzJ3o8RdcORv15JAx+qKiHEOn8uV0xaACr6hBu/etpRFrvrfEQdf39akZa2bHxEHX9/2pHWsO18RB1/fhpRlquufkQeP3bZUNbGLzeES79rko/XxJFzRFI/X4NBYyevfEVO/2OFTNmEkW3FUj9fwEDkni9Bhq3/Z3QP2kXRaMZR/185giGtqc8Hdv7v50uatGpVB1o/dqUNlnvrTodfv33k0FX2bE6HX79/5RDWMO1Oh1+/fqVRFmtuS8dfv3fmkRbCLwEHLH8v6pDWClGMR2J/VinGHlYpu0ep/2/miZ3i0foHYr9HogdbH9K9R1i/QmFHnZpTvUdYv0ChR93U1L1HWL9BIUfdz1W9x1e/RSHIX1fWu4e0/07liSVRFxbH7P7TKElpCukWSGc/Zm3DK74W5ofAf1QpCOowl0RIoX9ZLkixg3DCSP+/F1K0ri+xTgi9fwtdOjGVck4Ikj9Bn/8wD/NOCJI/QB//9Ap0TgiSP0Af//bE9U4Ikj9/n/93P3YOCJI/ft/+9Ln3DgiSP3geevQJOCNIm38sl/ey2OiACYa/oPt9O3wwuEl1P1rJ8e/v+C6IxH9lzbQr/bgySW2/Zkzysq3Xj0l0f167Rz2gqJOKa79hRjs95nCUikM/nATx8vV4a8p7P2OINHWhF4LKg7+fA0X/lSkCi74/I0y7OHXwT8uz/1xFcndyuK8LQr+kifO4qBdEi48/XkjE/RdpjQxsf2cTfDUHOQiME78jija5I6oRzOt/bBi9dMrwf8ys/1wKdTjqORFMh79nUba3K5bazKY/XA6DO2uqqs0SP2+bPnY9+WnM3H9ynLvzZrqYjRI/fV///2J7UI0TfwBfwP/1+4sNJv9An8D/27yHTRI/QB/A/9Y9i40SP37fwL/QvpwNEj9834B/2P+9DRI/ex9AP9kWRo2ef1oSQfyJ63TNUj91Hf+5MCxBzeR/eh9AvhXvtk2Rv04cO7Yd8BINfz9YkndzxcCqzVI/eN8/v9IBs02SP3bev3/w7VaN0j9938F/625bjdI/QR/BP+fvFo3SP0Zff748Ai2N0j91Hf8/4sLwjiH/c51+/9KVvE5SP1eVQD9tw44Op/9yHL6/+wQVTtI/cRw+f82E548if3Bbvj/YlLhPUj9V1z7/w4WST5O/b5s9/+XGN8/SP29a/X/JBrqQML9vGv1/7ZPOUBI/VJg+f9THfBCSP28avT/kE34QXD9TGXz/6ofjkQh/rxr9P+fScNER/1Fae//j0tyQ1b9Smb0/xsiAEZs/b9s8v+hRq9Ge/1AbOv/LiXKR0L9xG7v/9NDRkg4/Tpv6f9SJ+ZIB/3Kcu//pCqGSoj91Xbt/4c+fEq7+yxz4P/lPqxKav0sdOX/YkIQSV39NHHl/xcv9ktE/eV77f8MMllMYvzve+b//TNrTOv7+3zm//M1a0zq+wZ74v/mN1pMYfwRe+X/2jr4S0P9H3nn/3wyq0zQ/fh97P/DNrRMnP0Jfev/Nlx6Bgn/eRYg4ghHygvr/jVwGnV/StYL2v0Mexx3aU7VC9r9AnwdeFNS1Qva/Qh7HnkwpxgPMP6/ZyVvZanlD7n+020wX3i9yxLt/o0pJGYevDIdnP62qTdhgsTDIiX/U0rDtF7f9yL5/q9Sy8Ovw2Mk1f5lKsCsRKM8LEH+jC/s6KfnVzRB/u9++/NrOYlMu/4Ye+3/jqkC/gAB44X6+e+tAv4yAQCBAP/ZsQL+MgEAgQD/w7UC/jIBAIEA/625Av4yAQCBAP+XvQL+MgEAgQD/gcEC/jIBAIEA/2vFAv4yAQCBAP9VyQL+MgEAgQD/P80C/jIBAIEA/ynRAv4yAQCBAP8T1QL+MgEAgQD//dgC/jIBAIEA/+LdAv4yAQCBAP/G4gL+MgEAgQD/sOYC/jIBAIEA/5rqAv4yAQCBAP+E7gL+MgEAgQD/bvIC/jIBAIEA/1j2Av4yAQCBAP9C+gL+MgEAgQD/LP4C/jIBAIEA/xYCAv4yAQCBAP8ABgL+MgEAgQD/6gkC/jIBAIEA/9QNAv4yAQCBAP++EQL+MgEAgQD/qBUC/jIBAIEA/5IZAv4yAQCBAP98HQL+MgEAgQD/ZiEC/jIBAIEA/1AlAv4yAQCBAP81KgL+MgEAgQD/GS8C/jIBAIEA/wMzAv4yAQCBAP/tNgL+MgEAgQD/1zoC/jIBAIEA/8E+Av4yAQCBAP+rQgL+MgEAgQD/lUYC/jIBAIEA/39KAv4yAQCBAP9pTgL+MgEAgQD/U1IC/jIBAIEA/yZXB/7JARCCA/2Spff+1wDAk/PTrFnI/qcBWacS0umjGAEpAY/L6/zYWyICYAF44hv/RlwfA9r/e/Ab/yujDwYvAYIF7vq1WxAGVwF2Ih/dBaSRCv8AjTf9v7tZVwmBAVhUIqbmRmYLKwE/bBR/f0ofCzEBEHwYhGlOHgsxAQN9GIVTUh4LMQEKfBqGrFbECqABJXYeiyumgA0FAa5eFYaDRdUMLQFoRxCJfqmKDioC3nMpbe+ttg4MAvp2LmzZsbYODAL/di9sw7W2DgwC+3YvbK65uA4VAt1xLWwavHgPcwG3YClpFUXcDjIBex0Ij++t5A9U//VyN1/ZseQPVP//cjlgw7XkD1T//nE5YK655Q9h/+pwOWBkvQgRXgGpUS1tEkXNETIBfwcCnfG9xxI4AYYeFW88vrYVMAGDCRR1EkW3FTIBfwABoxa+IhoKAYbpG3QSRaEZMgF+9AOTab1WHdkBp68pb1VFnRwvAXTOC4gKp5If2ADHkx50t6lAH3YB6Israu+tOR+CAfmLMWrZsTkfggH/jDNrw7U5H4IB+4wza665Nx+KAeCQMmv3u9EelgHImjJpHUYIHi0BUaATgolHsh4rASaJGHl/SskeMQEIhBmDaU7JHjEBAYMZhlNSyR4xAQWEGYa0VgQf+wEYhhyOo1mKHx8BMpAflnGkXSEOAaWoDJzuW0MhlAFWqCC0IMZuIngAPl3ExanJOCLfABZ64sE/zTgiMgEEfvK/KdE4IjIB/3/5wxPVOCIyAfl+8Mv92DgiMgHreeHO7ds4IjgA733uriPdxSJuAcFawMnhXF4iKAFuyB7OFaKCJSQBidX62wbGfSX1AVMxrcV7xc8jIAFVObSzyN3aJRICrCaowFPfYiTY/6MzurkLXvMlRQF66Bz2CKI8KmoBhRfu83rFQykHAloUqMxD4E0pVACeHrbT/l3DKRcBfA0Y/+iiPCw2AIor7OlBxfYtkgJbFarg7eCdLksBoyi04zmkIS9EAZRB79kYXYkthwF5IRT3NsMiMJMAZBe139vizjBg/5spvuNXWysyOwFxOA/vTVy4L+0Bdi0S83mm3TElAapc9dILw9Iy4gBmKsLj8OFIMrcBrEjC3WyogTM8Abtq+tQFqwU1MgHKc/3d6+TKMy8AyG3fyavnaDQyAfF++fqg6VU0OAD+fwH/7eo1NIUBAn8D/4TuEjQyAQF/BP9u8gU0MgH/fwP/WPYeNDIB+X8C/0L6aDQyAfN+Af9e/vU0MgHrfQD/jFlcNTMBbEIM8eutHTYyAd97A+00svI2GgHtfQb81b0iN8EBFn38+9/BxDWeAU5Z0sIXArU1MgHie///MQbbNjIB2nn+/+21DDdBAvl/CP+tuSI38wEBfwf/8AjTNzIB03f+/0cLxzgyAc50/f8FWIc3oAFmSwj2fg5HOlEByHL8/79VaToyAV9VA/6tEGk7NQHEcPz/+xK1PDIBwG77/25S7D0yAVpaAf/tFXs+MgG+bPv/pBg3QDkBvGv5/9tPUUAyAVVe//+oGoxBVAG7avn/xU0YQjIBT2P6/78dl0M8Abtq+f8ZSuhEgAFHaff/ZkvzQ0IBTGb7/2gftkSoAbtr+/+8IS5GOAG9bPj/30YARzEBQmz3/1IkwUcyAcFu9/8OJr5IMQHGcff//kHRSaABOHHz//cpukp4AdB19v8oLj5MGgHcefX/Ui+XTHwB53z2/9M7R0xFASN69v/uPjxLwQEudvX/eTIcTf4A9X70/+42Mk0wAQl+9P9oOqtMdgEYfPH/A6cs/iwC24f575paqf8wAmi6Fec8ox4DKgKE7ur/YKMDCSsCiSv30vSiTyMsAp6vBrCnxuoi3wFETbW6LMmJIkIDN02rskHeRimNArAZodC/3ootPAOxH6LizMSmMuUCWC+x5O/ijzNPAtVy3Muz5Vk0KwLne+/udkSESCwCPm/7/02mMv5PBcyN9uUFqgL+HAUAgQD/760C/hwFAIEA/9mxAv4cBQCBAP/DtQL+HAUAgQD/rbkC/hwFAIEA/5e9Av4cBQCBAP+BwQL+HAUAgQD/a8UC/hwFAIEA/1XJAv4cBQCBAP8/zQL+HAUAgQD/KdEC/hwFAIEA/xPVAv4cBQCBAP/92AL+HAUAgQD/4t0C/hwFAIEA/8biAv4cBQCBAP+w5gL+HAUAgQD/muoC/hwFAIEA/4TuAv4cBQCBAP9u8gL+HAUAgQD/WPYC/hwFAIEA/0L6Av4cBQCBAP8s/gL+HAUAgQD/FgIC/hwFAIEA/wAGAv4cBQCBAP/qCQL+HAUAgQD/1A0C/hwFAIEA/74RAv4cBQCBAP+oFQL+HAUAgQD/khkC/hwFAIEA/3wdAv4cBQCBAP9mIQL+HAUAgQD/UCUC/hwFAIEA/zUqAv4cBQCBAP8ZLwL+HAUAgQD/AzMC/hwFAIEA/+02Av4cBQCBAP/XOgL+HAUAgQD/wT4C/hwFAIEA/6tCAv4cBQCBAP+VRgL+HAUAgQD/f0oC/hwFAIEA/2lOAv4cBQCBAP9TUgL+HAUAgQD/pFYL/mAFPpEL4TOkd//EBKOr79rxWZb/LAVfrhLdtaJPAo8FiN3r/9VaZwGJBXXVF/5oohMG5QWCCfDzgVoHBkcGci8d0PFZrQdsBV5QHrEcowUJGwWMM/nHC1YJCsoFJ3YZlxtZsQgdBUdlHqAzpPsKHQWeUQWi+0VJCxcFV1sOjYlHgwoWBSh3E4N/Sk0K+AURfBOSaU5NCvgFAn4TllNSTQr0BQd9FJcVpoQMcwXCbRWBO6doDfwD0nIfdQWqhQ1VBe14I3rvrYYNYQX+eSd72bGGDWEFAHkne8O1hg1hBfl5J3uuuYcNaAXkdiZ5HrwVDhoFtGAjeBZF3w0bBXgpCJuAvT0PqAWVQBZ8gL0JEIkDnkohdja+wxEcBYorFIMSRc0RHAV/BgGrd763FRwFgggJiRJFtxUcBX8AALFxvqIZGwWC8guIEkWhGRwFf/gBoeS9Hh7vBZDJFoEhRZUcGwV84wWMy7yIHxMFuZ0jdtZFkx4FBmW0DJFdR5AfTAYtixOHf0p8HygFCoMUjmlOfB8oBQGDFJRTUnwfKAUEgxWU5lWIHyMFFYUXlxymQyGbBcmQFoEFqs0g8gXvhyJ9763MIPMF/IcmftmxzCDzBf+HJ37Dtcwg8wX7hyd+e7nnIFcG5Isnfqm6JyAbBN6NKnEKvMofHATIlipy/VkTIToGSp0bq/miTyMdBaCtBarCyAQjmQM7NJ2ZA8xxIn8EGma5xzrOOCIiBAh20b0p0TgiIgT9et63E9U4IiME8nbUwR3YiSJtBN5hts2s2vsiowPMUa3B/VvUIl0Far8cyaqhmyUaBYnV+tNNyEolxQNCJ5q5jspoJQ0FNCSSuUzLbiMcBSw4l6q62PYjBAXQMZWtE9mOJSkFzDGXyIHbYiSPA7wxobYQXVElJQV55RrtaqEtKhYFggjx72jJcykDBT4Vk9AJ2n8pdAXIGpHU89tMKCEEuhqZzUpdSikfBX0HGP9zomktKwaNNPHgdskrLq4FQBaU477cwS4EBcEfl+TNXDksHQV7GRb8EFxnLhkGeSIT9+OjgS8bBZxN9NWrpY8xGwWpXPfRtcciMOYERxma4/HGBzPZBEsqouS63TcyZwXCQqfgVVr7MoEFcDkP8WGoszMcBbxr/Nb6qgw1HAXOdQHh8+COM1AE0WnKxb3jUDQeBOd65uhd5lY0yQT3fvj8muoUNBwFAn8D/4Tu8TMcBQJ/BP9u8uszHAX+fwT/WPYLNBwF+H8D/5b6ZjTIBPJ+Av9l/vE0HAXqfQH/EllyNcIEa0MN8+ytBDYdBeF7BfDYsak2HQX0fgv+b7XINnAF/n4P/6253TZDBQF+DP+bvd42LQUGfwj/iMGxNhoFHHvy9LHFejWjBTtcv8MXArg1HAXiewD/JwbiNhwF2nkA/8RXXTc4BWlHDPbwCOE3HAXTdwD/MQvPOBwFzXT//2cOUjocBchy//+1VRI6dwViUAj9xBCQOxwFxHD//+ESwzwcBcBu//8oUhI++QRbWQX/2xWSPhwFvWz//3EYO0AcBbtr///aT0pAHAVWXQX/nRqqQRwFumr//8xNHUIcBVFhAf+WHaZDHAW6av//dEsBRAoGTmQE/00fyUQcBbtr//+pIVBGHAW9bP//+kYjRxwFQ2z//xFKDUXqBUhoAP9SJPJHHAXAbv//4CXXSBwFxXEA/5NElUgcBT9uAv/bKd1KcAXOdQD/1UESSgoGOHL+/8otWkwcBdp5//82PGBMHAUleQP/0j5ySxQGL3YA/2svzUwcBeZ8AP8CM2dNHAX1fwD/7jZrTRwFCX///4061EwcBRl8/P9dzfIilAUSUZ++J9GmItwF/1mmxR7VzSK0BepXpsVv1ywjVQXfUqXFLc1QJQEGHSqMvlrR3yW3BgMoiMMX1VwlXAbnLIvA582SKb8GIBSH0XvRSikxBwUWg9BR1dspAwfpGIXUUM3aLSgHIxyJ5JfZFy6ABtMgjuXsya8ykgY4N53luNntMT8H3T2W5MvdsjO8BuRtxsfF4m00FAbyfOvzqucxNBYGBX8E/0j5PzQWBvN+Av/EU0Y8FwZfVAn/4aUe/gAKwpL23wWqAv4BCgCBAP/vrQL+AQoAgQD/2bEC/gEKAIEA/8O1Av4BCgCBAP+tuQL+AQoAgQD/l70C/gEKAIEA/4HBAv4BCgCBAP9rxQL+AQoAgQD/VckC/gEKAIEA/z/NAv4BCgCBAP8p0QL+AQoAgQD/E9UC/gEKAIEA//3YAv4BCgCBAP/i3QL+AQoAgQD/xuIC/gEKAIEA/7DmAv4BCgCBAP+a6gL+AQoAgQD/hO4C/gEKAIEA/27yAv4BCgCBAP9Y9gL+AQoAgQD/QvoC/gEKAIEA/yz+Av4BCgCBAP8WAgL+AQoAgQD/AAYC/gEKAIEA/+oJAv4BCgCBAP/UDQL+AQoAgQD/vhEC/gEKAIEA/6gVAv4BCgCBAP+SGQL+AQoAgQD/fB0C/gEKAIEA/2YhAv4BCgCBAP9QJQL+AQoAgQD/NSoC/gEKAIEA/xkvAv4BCgCBAP8DMwL+AQoAgQD/7TYC/gEKAIEA/9c6Av4BCgCBAP/BPgL+AQoAgQD/q0IC/gEKAIEA/5VGAv4BCgCBAP9/SgL+AQoAgQD/aU4C/gEKAIEA/1NSAv4BCgCBAP9RVhr+wwkyiwjqiaOE/wgIpanx2e9Ybv8EClmnDtf/od4BIgqH3fD/FFpBAYUJddIU/TZaIAMOCn0HF/floXUGMwqFHPXhqlnFBV8KbjsYxdKi+wj+CZNB/beYR9kJtQkoeA+Mf0q+CTYKBn4Pl2lOvgk2CgR+D6NTUr0JMwoYexKkylblCEgKSWUYpIxYVAgNCFFdHKh0pMkKCQq3ZwyT4abkCzIK5HoXifJFkgqDCl5VCpvppQ4MqQe+axGI56ZODDYI03UWhAWqfQwGCe16HInvrX8MBQn9eyCK2bF/DAUJAHsgisO1fwwFCf17IYquuYMMAgnweiGC07xEDX0JwWscfxJF4g0ACnsgBanZvVgOTwqNNA+IeL7MEQAKgxcJlhJFzREBCn8GAbl+vrcVAAqBBwSiEkW3FQEKfwAAvn6+oRkACoH5BJ8SRaEZAQp/9wGxQr5UHksKidYNkBZFEh19CnXPBqamvEIhYAqwoRuJn0bUHxgKPpINkH9KBiAGCQ6DEJlpTgYgBgkCghCgU1IGIAYJB4IRoENV8B8NCAyDE5/KVpAgqwooiRSnbKTMIgMKxJERkAynDCICCuWGGIwFqvIhMAr0hRyO763xITIK/oUej9mx8SEyCgCFHo/DtfEhMgr7hR6P97nkIQgK4YkeiN5ZAyJrClmoFrZpoZUlAAqPxgDBv6LhIwIKpKkGputb3SMNCGm+Gs0MXIUlbgp00xjirVxXJg4IfPIX9qCgSyn9CYIP9ejDXEopDgh9BBf/9tDILccHCBiE5N7Vui2DB+8dhuWJWwMuGwp5JBL3FqLNLcUKlkX316Gjyi8FCZpL9dN6pcUxAAqqXfvQI9IiMCgIASCF5xnUIjAZCPkchOYtzBUyYAcsJ4/oQc7uMjsIHUOY4SrRuzKgCAs7kOMS1bUynAj1QJPh01nHMrQJcjYQ8lKovTMBCsBuANjhqus0hAnTdwXlucg0NZcHKGjExnLKKzSCByxSqc9BzDw0WAgnS6HU+tiVM38I7GKxxt3dTzQCCORwzNEq3pY0kAr8fev5c+JlNLMI/X/1/bDmDTQACgN/Av+a6t0zAAoEfwX/hO7DMwAKAX8F/27yxjMACv1/BP9Y9u8zAAr4fwP/SPksNAAK9H4D/z37ZjQACu9+Av97/ug0AArpfQL/Xa2bNUAK5XwI8tixPTYCCv5+Dv+StWQ2ogkfdSf0rbmbNhAIA3kn+5e9mTYOCPx8Gv+zwWA2nQn7fRT/bcU4NgEKFH30+73KZjUoCR5uyM8XArA1AArhewL/LAbfNgAK2XkC/5dXrDZECmpFDfWNWJk1DAhtQA7z8AjeNwAK03cC/zULzjgACs10Av+QVaI53QlkTQz8ag5QOgAKyHIC/8MQjDsBCsRwAv/nEsE8AQrBbgP/7VOYO0UKX1MM/+AVjD4BCr5sA/+oUSI+AQpbWAn/dhg5QAYJvGsD/6tPG0ABCldcC/+oGqRBtAm7awX/nU39Qe8JU2AI/60doUP8CbtrBf/1Sd5EegpLZgr/XR++RLgJu2sD/7UhO0b+Cb1sB//kRgZHAgpEawj/UCTPRwEKwG4G/wQmxkgBCsZxCv97RIhIBgk/bgf/CyrFSgIK0HUK/2hCj0lTCjpwCv8SLj5MAQraeQn/5DtBTAUKJXkO/8Q+MkupCi92C/90L6NMrQnlfAv/qTIhTUoK9X4L/+82Mk0DCgd+C/9YOqlMCAoZfAr/QaNS//cKqKXz1RBY5gdkC1lYFa2RRvYJ5go6cA2NfUWeHv0JabkKnD5c8inCCn0JFP+YuYsuywoNFnxkYLyuLvIKwhJtYiS5DjOGCjAnb5UHveEyygrPIXCPqr2nNPIKvC9hqmTNFjXECRdtw8xf0d80hwoNbsLOE9VLNOkJA2/CyvvYgTT1Cfpxx9MZ4zE0TgsFfwP/+bhrNTEKKFVVxHe95DURCudfUc0DyfA1TwsRffL7lEuSQ/0KT2ML/2hXi/73C0OUCdZToloIEQ6YSACzBaplC/gN+H0XnO+tZgv7Df99F5zZsWYL+w0AfRecw7VmC/sN+n0Ym665ZgsBDt94GJUKvK4LJA7BbBaQWqn8CxwL93wake+t+QsvC/18G5LZsfkLLwsAfBySw7X5Cy8L/3wckq259gtFC/F7HIeKR0wg8gsVgwx+f0pbIPULDIINnWlOWyD1CwOCDahTUlsg9gsMgg+pa7eoKaAMWTtFYo+4pSg8DCxRV2uoumco+gvyZkqBfr2lKAINqU8xZOK9qSmhDKEkTFLOWxgpbg5+ABH/sLg5K3ALPCJrXae69Sr6CgwwdWWgvDUrbAvLK2tlsrYqLhENZRhKYpO+xC3fDJoVSWOiWeExBQ51MA/yZrYPM9IMZh1Giiy/lzLpDJQWP4Hgtgs0/gtUK1Wfp74gNOMLpC5Ko5C/8TTpDJs5NLIZ1AU1fgsHedro+tT/NMUNCH7y/P7Y2DT2CwR+8PuftlQ1zQtJSkm88r5oNaULuUZPu6XAlTUADr5iL81BzZw19QsPffD5K9FINecLDHzq9LVTMTtyDmFQDv6kGBRA9g29awn/IBoEQRUOvGsL/7pNTkFZDlNfD/+mH5FEEQ6+bA3/qaUM/uUOy4356gWqAv7lDgCBAP/vrQL+5Q4AgQD/2bEC/uUOAIEA/8O1Av7lDgCBAP+tuQL+5Q4AgQD/l70C/uUOAIEA/4HBAv7lDgCBAP9rxQL+5Q4AgQD/VckC/uUOAIEA/z/NAv7lDgCBAP8p0QL+5Q4AgQD/E9UC/uUOAIEA//3YAv7lDgCBAP/i3QL+5Q4AgQD/xuIC/uUOAIEA/7DmAv7lDgCBAP+a6gL+5Q4AgQD/hO4C/uUOAIEA/27yAv7lDgCBAP9Y9gL+5Q4AgQD/QvoC/uUOAIEA/yz+Av7lDgCBAP8WAgL+5Q4AgQD/AAYC/uUOAIEA/+oJAv7lDgCBAP/UDQL+5Q4AgQD/vhEC/uUOAIEA/6gVAv7lDgCBAP+SGQL+5Q4AgQD/fB0C/uUOAIEA/2YhAv7lDgCBAP9QJQL+5Q4AgQD/NSoC/uUOAIEA/xkvAv7lDgCBAP8DMwL+5Q4AgQD/7TYC/uUOAIEA/9c6Av7lDgCBAP/BPgL+5Q4AgQD/q0IC/uUOAIEA/5VGAv7lDgCBAP9/SgL+5Q4AgQD/aU4C/uUOAIEA/1NSAv7lDgCBAP9HVkL+rQ5HlwjV3aGTAD8Ojsrz9qCiYf8pD6il99SLWMP/5g5ksgzhalkfAusOfOwR/S6hHgPjDoL39f5moRYG4w6FIPjc+FieBZUOdDETyulXIwc7D1ZcEKzmRn8J4g49bwmZf0pICeUODH4LomlOSAnlDgV+C65UUkQJ5g4TfQ2w9lWNCOcONnIRqYSkTQrIDrdnCZsUpxUL5w7eeRKcbUXbCuMOcTkFoHC9pgyODp1OEZUSReMN5Q59GAOwQb5KDjcPhiMIkn6+zRHlDoIPBKgSRc0R5Q5/BAHCfr63FeUOgQMBtRJFtxXlDn8AAMl+vqEZ5Q6B/QGyEkWhGeUOf/kBun6+jB3lDoTmBqMVRZEd5A552QOnhb1wIeAOpqkTlhJG9x/jDlOgCJ+KR5Eg4g4ehQqJf0qgIOUOB4IKnmlOoCDlDgOBCq5TUqAg5Q4Ogguw/lYpIbcOLooPrnqlPiOwDtmIEpoFqu0i5Q73gxef763sIuQO/4MXoNmx7CLkDgCDGKDDtewi5A78gxierrnqIuIO44cYlsFZ0yKxDlGgErW1oVslGQ+grgeqTqPsI9MNtJsLnjlbTCXmDnPOEdoxoHgp5w6B+v7eJbe3KNMNZEoZYK25MijlDiN5DZqdvDIo5Q7UdwGXqbZAKtkNdh4jUqe+PirZDYwgKVQPokMu5A6TQfzU3FoMLuYOexwQ92+l0zHlDq9iAdBiv64uaA+DFgRnrL9/MRQPhBwCe761GzP7DnE5D6FbqJwz5g7GcQbbEqumNNoO2HgJ6UGtMzWzDuh8C/Xxvx805Q6TOR+lndEaNf4OCH8E//3YoDTlDgh/Bf+U3Gk0kg4GfwT/L98wNDgPBn8F/8bi/jPlDgZ/Bf+w5skz5Q4Ffwb/muqkM+UOA38G/4TukzPlDgB/Bf9u8p8z5Q78fwT/WPbPM+UO938D/0j5ETTlDvN+A/89+0405Q7vfgP/n/7ZNOUO6X0D/0dXMzbQDmtCDvTYsbg15g4Efgv/wrSENeUONnEV4Ne1HzUvDVxFNbZ8wso15g7yfRH/a8W1NeUOBH4M/1XJjjXlDgh+CP8/zV015Q4Jfwb/FwKaNeUO4XsD/0IGzzblDtp5A//wCMM35Q7TdwT/YgvFOLUOznUE/zZVRjmSDmVLDvuwDk06vQ7Jcwb/uRBYO+MOxXAG/yMTrTzcDsJvB/+oUX49hA5cVg7//RVaPu0Ov20J/9VPPj8iD1hbEP9LHflC5Q68awr/VEsrQxgPTWQR/1BJxkSTDkhnEP8bIv9Fvg7AbQ7/jUaYRtQOQmsS/zQlw0fkDsRvEP/BQzZI4w47bhb/XSfcSBEPynIT/7YqdEqUDtN1FP+8Po5K5w4sdRX/UkL8SLgONXIT/x8v0kvfDuR6Ff+JMpdM7w3yfRT/VDaVTGoOBn0V/9E6z0vfDht6F//2OIhMBw0TfBL/GlZV/nESUZ4Gz0OjUgnyD7FjCJ94pTMKghLUdg6j1BlhI9UQADhyX7gdbyPXEPs2c1hXpqUjMRLdhxCm1hHqJc0QHCR2X6gViiW2EAYPflKNGVQlthACEX5Sdx1XJbYQ/hd9WGYhkyW2EPYvdXgjJscltxDwM3NsmVlHI1gSXqwNvAErDie/EOwzcmZJoNwn3w+H2QDNCreTKOgPWlXla0G+lijoD6ZX6W1HDyoq5xA2CnJuhBHUKbYQDwN+aagVSSm2EAUEf3qSGUkpthABAn+CfB1JKbYQAAN/gmYhSSm2EP8Ff35QJUkpthD+CX910Cl7KbYQ+g9+aLksvCfBEO8meFKoLlQpthDrKXZnbbY/KuYPeCXuVOK+PirmD4os7lwgMqkqvhDmJnZaIbYrLuMPfRX7X80R+i3GECHoeHjaFcktthAI+H6WkhkuLrYQAf5/qHwdLi62EAAAf61mIS4uthAAAH+rUCUuLrYQAAB/ozUqLi62EAABf5MZLy4uthD8B39+0TKSLrYQ+gd/ZJ02hC66EOAceF/UFUgy0BAg0nKRUjqfMtQQvRVqdmS/ojJbEZg40ZmHGQMzthAJ736vfB0SM7YQA/h/wGYhEjO2EAH+f8dQJRIzthAA/3/BNSoSM7YQAP9/tBkvEjO2EAD/f6ADMxIzthD+/3+I7TYSM7YQ8gF+ayC2KTNZEWwy1JgN0dA0VhIHfgz/qDp1NuIQz+ZyX98ZNjXhEBjRc6StHbs2zhATz3SvbyHUNrYQBux9x1Al/Da2EAL1fsk1Kvw2thAB9X+8GS/8NrYQ//V/qQMz/Da2EP33f5TyNgI3thD19H51awulOPoR0HUJ/wki8jj3EBHIcbROJaY55BAK1He4NCoMOsQQBOB7r/Eu6jreEP/Lc5ePMlY6yRD43HmM0jaqOdsQ7tx4cs0TzjwoEsFuDf9cIphFJBLDbRX/fCeDSD0Ry3EX/7RBoEjQETNxGv+EKpRJZhLVdBz/EjNDTMsP+3wb/942QUzLDw17HP90pQj+qxLIjvvoBaoC/s8SAIEA/++tAv7PEgCBAP/ZsQL+zxIAgQD/w7UC/s8SAIEA/625Av7PEgCBAP+XvQL+zxIAgQD/gcEC/s8SAIEA/2vFAv7PEgCBAP9VyQL+zxIAgQD/P80C/s8SAIEA/ynRAv7PEgCBAP8T1QL+zxIAgQD//dgC/s8SAIEA/+LdAv7PEgCBAP/G4gL+zxIAgQD/sOYC/s8SAIEA/5rqAv7PEgCBAP+E7gL+zxIAgQD/bvIC/s8SAIEA/1j2Av7PEgCBAP9C+gL+zxIAgQD/LP4C/s8SAIEA/xYCAv7PEgCBAP8ABgL+zxIAgQD/6gkC/s8SAIEA/9QNAv7PEgCBAP++EQL+zxIAgQD/qBUC/s8SAIEA/5IZAv7PEgCBAP98HQL+zxIAgQD/ZiEC/s8SAIEA/1AlAv7PEgCBAP81KgL+zxIAgQD/GS8C/s8SAIEA/wMzAv7PEgCBAP/tNgL+zxIAgQD/1zoC/s8SAIEA/8E+Av7PEgCBAP+rQgL+zxIAgQD/lUYC/s8SAIEA/39KAv7PEgCBAP9pTgL+zxIAgQD/U1IC/s8SAIEA/z2ibf95EqOq+9dgWPL/1RFisAnh7aAcAswShOX6//9YIALTEnzoC/w1oRkGzhKHJ/7TnVgqBb4SeiEN1b9WlgcKE09jC6w9WB8GXRJqRQ67m6KKCNASplkGqCJGlgnOEk1lBqCKRw8JzRIeeweKf0oCCc8SDH4HpWlOAgnPEgV/CLZUUvgI0BISfQm3qFVKCGUSMXQMrgWqlgrPEvV9EqzvrZYKzxL/fhOs2bGWCs8SAH4TrMO1lgrPEvx9E6muuZgKzRLiehOgK72fC4YStWUSmEhF4wrOEnI3BKhQvtUNwxKKLgiiEkXjDc8SfhEBsn6+zRHPEoILA7QSRc0RzxJ/AwDIfr63Fc8SgQIBwBJFtxXPEn8AANB+vqEZzxKB/gG9EkWhGc8Sf/oAwH6+ix3PEoLwA6wSRY4dzxJ63QKtFr4rIc0SjcsJnfFFICDNElmlBaaKR9ggzRIkhgeQf0rmIM8SCIEHomlO5iDPEgOBB7VTUuYgzxIOggi4aFZgIdASL4sKtQWqhCN4EveDEqvvrYQjexL/ghOr2bGEI3sSAIITq8O1hCN7EvyCE6j2uYcjlhLnhROaZLwlIy4TtZsQneASSyMoEx97BWCeFdMi5REPexpjhhm4Io8RAnI3gngdzyKbEfVuP46KITojERLpdC6JEqJaJdESrKIMpS0OxCVNElBGRnmBEUQkmBEuXkh+XhajI+QQEElndm4gpiPzEPdDa25ZJnMkuRHhbDyV2SmtJT4T1Hf1X9ZagiXREnncC+GKDhkmuRE8NGNlwiiNJQ8R5VRbki4qqCXBEd1hSpxeLQUneRHRaTaKpi34JrUSz3TzUhag7inPEoEKBNtMoL0nzxKJ1APFQ7feKGcRVUS/Xoq4aygLEjJlxYCoujIo1xH/c8qSxLxuKAkS2G3Nigm+4ChjEbhd0HndDEcp+BFpB0ho3g+HJ9oQHBJ7VEAyeimCEcVjNoeTMeMovhLDb/RSVFtKKdESfgAM/hW3QCqzEWMlul9muEAqAhM2LJZgbr2bKqsSujuoZoA1YysfE7dn81T4oU0uzxKUQwTRCrecLjsSaBO5aiO4ty0tEz8Uk2govlAufBKbGbdiCQ46Ll0SUdVYZKY0gyvyENU9Z3YiN/gsYhG6UkOGeTe3LC4SsGESYlBaeS7CEnohDfWCOZIuKBKqVCh0l6XGMc8Ss2UH0c4RNDI6EjnCX3s2E58w5BAf3XaEujhYL94Q1CpvZgw66i9gEa5CSH9XO5YwQxKdRiVvBTwXMtkRnTo2dBw9bzP0EoglFW/2WBkyzxJzMw3x8qiEM9wSz3UM4P2qUjTVEdl4DOoIruo0YxLnfA73qrXBNEURaEbrrKG/GjRQEY8375yZzf40VxIGfgz/E9WJNM8SB34J/6rYWjR8Egd/CP/h3QM0zxIHfwn/xuK/M88SBn8I/7DmkzPPEgR/B/+a6nYzzxICfwb/hO5tM88S/38F/27yfzPPEvt/BP9Y9rQzzxL2fwT/QvoWNM8S8H4D/4v+vzSeEul9A/+oFCk0ARIyul2KgFapNnsSaEcP9StYqjMjE289DvFlsTo1zxL+fwr/dLU8NQQTP27121u/EjVJE81w49d+wVs13RLKcwLqZsVENdcS/X4M/9nJGzXdEgV+Df+nAWY14hLiewT/Ywa6Ns8S23kG/9MVzjUSEzmvT5UbGUI3fRIsrleeXD0ENz0Sl/VGeO8InjfPEtV3Bv9lHDc41BEjs1+lTDliORcR5t94X/cNuznPEstyD/8THuI5FBMmo06sciEJO/4SHqJQr+w6yTpqEsvAYFYJPT85NhObyzhtTlPfOtASX1MQ/pNUTjnPEmRMD/uKEX87AhPFcA7/SSWDOxsSFKlbqSEqCzyvEQq1ZqEFM/c7YRHztmaACzf/O/IR4LVhbW9R7jzQElpYEv9NFjA+txLAbQ//GCorPSwTEJZEnRgvlz0NEwKbTY0FM4k9FBPznE19ojb/PAwT3JtEbx9PJD8DE1RdFf+BGH4/0xK/axL/khrCQNASvmsV/0JN5UB9ElBhFf/hHddCihK/axP/oErxQrgSS2QY/4ZIrkTHEUdnFf9YRtlF2hJCaRr/SyUIRwQTyXAa/wNDqUcgEzluHf9xLslKpRLkeB//Gz70SX0SKHUe/wIzf0vTEvd6If/uNntL0xIKeiL/6DrPSuISGngh/z6lCv5hFsyM/+tMo5T+uBPDkf3ZS1gNAMoTcMUI7t1XAwZ5Fm4/CbxevU8LMxakVhClmBULI8gTDHvjUpIZ3iLREwN+719xHQ4juRP2fepZfyFxI0UT6nrlUiIOsiXPE1NgAWa+EDIkzxM6cQJnwRWWIxoVDnbUV5UdtyMdFfJ0zVZtIKsjJhTudNBSWSWZJNwT33joXn4luCUVFuJxzmzaKRMnChbYbs5r7bnaKEATAkuZXxS89yglE95WqXG1C7Mp1RV9Eg55IAxvKMoTczEVedMscid8FNNt0FIxLrQn0xPOceNWLTCqKN8Txm/sYae6QCqqE/cdhVLtC0QqWBN6BiJ0XTL/KhQWxGXPag8zMirPE8Fr5VWnuisuBRQDFYNet7wyLpATzBOOXLkL0CslFXnpHmYvDCws0RN05C1mozR0K1cUv2PTUqk3Ri2vE69h7ljpDUcvqRNevjZmqDYHLnEWtlzRas05Qi/OE6RY/mbEDEYvNxZuzypr1g8OMeMSULhDcbI7cjHKE5dHA2V/qUAzZxbRdRDicbcXMhQTVCGngKW4FTLkEz8XlHenutsychQKOI6VXL0UMqMTxSGVe6cO/DF8Fli3OG+jESgzqhNMrjyB7rHgNNUV934P/1G3XzSRE0Faw7PBuOQzMRQ0OpyfkrzWM0cU1j+apCa+VDSfE75Ota+Dxeo05xX+fgz/I8nDNEMWBH4O//fZKjTJEwd+Cv9eATk1ZhbkfAb/whBCMyUVTqs1fJI8sTMfFZI55FdhEms1oBZJr0KKrT3+Ns0TgvYJcOpVwzZgFmlGEPS5FTk30BU3q02aFBu9OFITLKFIpu4ZnDkRFi2iSaorO1Q7zBO1pzRkjR0OO9QVI5xFrlkldjynExqWQak3FqQ9DRbDaiL/fSWaPfgVFpM+rrc2XT5lFtqSM23vOQE9HRbCmSpil0rzQYgWSmMd/4kgNUTRE8JsF/+hIt9EOhbGbB//KCaiRmcWy28i/9xFLEVHFj1qIv9IKEdI3xPPch3/5CrASPgV13Mi/3JAgEhiFDBxIf8jL95JUBbkdib/dTrvSQoWGHYn/wWqAv65FgCBAP/vrQL+uRYAgQD/2bEC/rkWAIEA/8O1Av65FgCBAP+tuQL+uRYAgQD/l70C/rkWAIEA/4HBAv65FgCBAP9rxQL+uRYAgQD/VckC/rkWAIEA/z/NAv65FgCBAP8p0QL+uRYAgQD/E9UC/rkWAIEA//3YAv65FgCBAP/i3QL+uRYAgQD/xuIC/rkWAIEA/7DmAv65FgCBAP+a6gL+uRYAgQD/hO4C/rkWAIEA/27yAv65FgCBAP9Y9gL+uRYAgQD/QvoC/rkWAIEA/yz+Av65FgCBAP8WAgL+uRYAgQD/AAYC/rkWAIEA/+oJAv65FgCBAP/UDQL+uRYAgQD/vhEC/rkWAIEA/6gVAv65FgCBAP+SGQL+uRYAgQD/fB0C/rkWAIEA/2YhAv65FgCBAP9QJQL+uRYAgQD/NSoC/rkWAIEA/xkvAv65FgCBAP8DMwL+uRYAgQD/7TYC/rkWAIEA/9c6Av65FgCBAP/BPgL+uRYAgQD/q0IC/rkWAIEA/5VGAv65FgCBAP9/SgL+uRYAgQD/aU4C/rkWAIEA/1NSAv65FgCBAP9UVSz+uRY8kAPhJ6JL/2UWqaMC0mxXRP+0FlmlBNNTWGoAyxZyyAfyyKAdArkWg+gF/MhYdwJnFn8DCPYyoSEGsxaLMAnJfFjUBL8VfBsJ2jui+QdGFqBSC6/mVdsHuRZKZwiwGKOhCK0Ws2QOqCem4gllFtd3ELAKRnwJuBZTYASmikfhCLgWIXoFj39K1Ai5Fgh/BaVpTtQIuRYGfwW7VVLACLoWEn4GvexURgi6Fix3CLaRqRkKlhbzfRC3760cCn8W/n4Rt9mxHAp/FgB+EbfDtRwKfxb+fhGxs7kZCpsW6HsTozVF5wq4FnUwA6lwvt4NuBaEHAihEkXjDbkWfg4BtH6+zRG5FoEJBb0SRc0RuRZ/AgHMfr63FbkWgQEEyxJFtxW5Fn8AANZ+vqEZuRaB/wTHEkWhGbkWf/oBxH6+ix25FoLzBbcSRY0duRZ73wGxPb5OIbcWjcsJqN5FOyC4FluoA6qKRwchuBYmhwSUf0oUIbkWCIEFpWlOFCG5FgOBBbpTUhQhuRYOggW/JVaGIXoWLooGure8cSO2FreZEKH/GYYjQxX+dtFbS1luI7oWWqcIulaijyV0FqWsGajEpWskDxfehxOxFKcRJMAV8oMQsgWq9CO/FfmCELXvrRAkuRb/ghG42bEQJLkWAIISuMO1ECS5FvyCErKtuRAktxbohRKkpg4yJl8WP2ndWqQRDSXAFihz3GbOISElsBbqcsxynVqnJboWd9QI3Seglim5FoL+E89ZoN0nvxWL0Am/hgw2KMYWYVDuavMudimRFs9qznISW0opuhZ/AQj93qH6LZgWlkQPzqULIC3GFnrrHG8XWh8uuhZ6IAr0wzhGL40VrlfVXMqleDG7FrZmDtCVOsUxkRafSNlk8VdkM4UWbzwN75RYEjK4FnUxC+/zrCE0uhbiehHx6a51NLoW7XwS+ba18jQ2Fg5+/f2uue40txYRd9bo3736NGoW7XfY6IHB8jRcFvR+A/4/zY40uRYFfg3/1tBtNGYWBn4M/xnUUzS/FQd+DP9n1SM0DRcGfgv//dj7M7kWBn4K/+HduzO5FgZ/Cf/G4oIzuRYFfwj/sOZeM7kWBH8H/5rqSTO5FgF/Bv+E7kczuRb+fwX/bvJfM7kW+38E/1j2mTO5FvZ/BP9C+vwzuRbwfgT/Lf6RNLkW6n0E//Y8+TXSFoUW6m6XBqE2pBbfegv/2wm8N74W23gS/5ENKzm5FtdzI/92Pfc3wBWC+PRsEVNSOpcWX1IU/ZsRBTuZFs5qMv/lPCU6uBaJ1Ql/ayAOPL4VI5Y8sOEh9DygFh6XQbCvO907qhalqxttMCrWPrYWDpA6pRkvHT9nFgKPOZAEMwk/fBbxjzh9bU7TPrsWUV8a/4dQAj1dFlZaF/98GVk/+RbAYjH/lhu/QIMWv2Up/wEeKUKlFsBoIf+NTNlADBVPYRn/BSHIQxwXwmoi/6dH30PkFkJnIf/NQsJGjRY1bST/TSnyR6UW0nEj/zs+y0g2FiV0Jf8kPylIHxcscCj/sTJtSjUW9ngo/+42W0pjFgh4Kf8Uo6L+tBfFkAHZUVi0ACsad9QI9QWqxQnVGfV8F8HvrcUJ1hkAfRfC2bHFCdYZAH0YwcO1xQnWGfx8GbnfuckJsxnqeR+lBaotJLUX+YIRu5AVyCTQFw10znKSGZ4kthf+dMx5Zh3rJMAX83PLf/8RYSY6Gh5y0XCEHeMlzhnyc8uUqSHTJk4a6nHKm84ObicHGjxp2mZeJXcnvhnhb8qXQCiUJysY3W3KhSgs0Si7F9Rqyn+4CwUq0xlrQ/F3ci78Kv0ZzmjKl88wXytvGMpmy4bxM8MsmRfAYcx5fjUkLwUavF7MhI2jsS+1F69gEcxPC9Iu3Bl24CNmHqrVMika03UV4ps5pjLVGadN0W4k0j00tBcGfgz/ZAZWNjQa53sT/4oO8Tg4GftaWcIuEgk3Ghk90WWJLBfBOAYXNKJEoQ8SbTrtGOJdUdNBFpg50BgqumGWYVISOmIaWVYa+7oUSTy+F8llN/uPFt88tRjJXkDv1Bl+O/AYCM91lmweZDzJFyOYP69iTtk9KxpRXh3/pRmIPhkZy0xX20UeUz1aGRanWLM1Oj0+Kxqsph9xliUgPxwZEpRBrkM3lz/UGdKVM2loHqVBCxnCXD3/0ElNQUIaRGUk/5Qjk0QkGcdoLv9XJp1FBhrNZjj/AULvRfgZMW0s/ycsdUgyGNxzKP9RLpZIdxnncy//iDyJSH0YIXMs/0ylEP5yGtGKBe4FqgL+oxoAgQD/760C/qMaAIEA/9mxAv6jGgCBAP/DtQL+oxoAgQD/rbkC/qMaAIEA/5e9A/6jGgCBAP+BwQP+oxoAgQH/a8UE/qMaAIEB/1XJA/6jGgCBAf8/zQL+oxoAgQD/KdEC/qMaAIEA/xPVAv6jGgCBAP/92AL+oxoAgQD/4t0C/qMaAIEA/3PiCP5QGgKBAv5k5iP+7RoJhBn1muok/usaA4Yi8oTuI/7rGgCGJPFu8iP+7RoAhiTxWPYi/u4aAIYk8UL6Iv7vGgCGJfEs/iH+8BoAhiXxFgIg/vEaAIYl8gAGIP7zGgCGJfLqCR/+9BoAhiXy1A0e/vUa/4Yk8r4RHv71GvqFIPR2FRf+wBoAgg77kBkL/qca/YEE/nwdAv6jGgCBAP9mIQL+oxoAgQD/UCUC/qMaAIEA/zUqAv6jGgCBAP8ZLwL+oxoAgQD/AzMC/qMaAIEA/+02Av6jGgCBAP/XOgL+oxoAgQD/wT4C/qMaAIEA/6tCAv6jGgCBAP+VRgL+oxoAgQD/f0oC/qMaAIEA/2lOAv6jGgCBAP9TUgL+oxoAgQD/QVUx/qMaOo8D4jSiaP/5GqmkC85No5H+kxnBkgPXRlc//6QaWqYF0gWhIAKoGoTqEfGeWCEDpBp+CAvtk6HUBakaiCUVxeFXrgWkGm1ACruhookHqRqlVRmqtlXHB6MaR2gMsXKjfQisGbZlE6uapSYJ3xrQchy1WbwVCroavmchpwBGbgmjGlRfCKmKR8oIoxojegaSf0q+CKMaCH8GpmlOvgijGgZ/Br1VUqEIoxoSfgfBuVQxCKMaKXgHuuW9cQuiGpU8H6ouRekKoxp3LQapfL7iDaIahhwXrhJF4w2jGn4MBLR+vs0RpBqDBhTFEkXNEaMafwEEzn6+txWkGoIBE9USRbcVoxp/AATcfr6hGaQagv8T0RJFoRmjGn/7BMZ+vosdpBqD9hS+EkWMHaMae+AFs1S+eCGgGo/LFrLWRUkgoxpcqQWsikceIaMaJocFlX9KKiGjGgiBBaZpTiohoxoEgQW9U1IqIaMaDoIGxO5VniGkGiuJB78QvZ0jdRq+lx2fDVlUI1AaVqMHuU2lCiW2GtWOJLQEqnokpxr0hRzD761zJKUa/oQZxNmxcySlGgCDGcLDtXMkpRr+hBm5rblyJKMa7YYcpq4VxSUeGgh0zX+SGb4lNhr9dMyOYlpjJdYadtEH2FyibSaHGrCqMaIXoUUptBqM5i2v3AwOKfoaUlzjaBQqZimGGthsyp3qWkoppBp//Ab5I6JbLYwakDIgwvMKNiyiGn4NDXm/MoEtXhrFY8uR9FnfLaYaeiMJ8jCkmS/tGqpbGMhVpioxYxrAaxbRUg2+MjgaZNRBd403MTHBGrNYznqwVwEz2hpuPQ7rf1i1MakZdDML7XmtljO6GuZ7FPGFsSA0+Br0fRL807JqNKkZ+X4R/xa2cTRQGvx+D/+tuXM0oxoBfwj/l713NKMaAH8F/4HBcDSjGv9/Cf8YxWs0UBoCfg3/VcliNKkZBH4O/0XMSTSpGQR+Df+TzRs09xoEfg3/KdEANKMaBX4M/xPV1jOjGgV+C//92KozoxoFfwr/4d11M6MaBX8J/8biRzOjGgR/B/+n5iszqRoDfwb/muogM3IaAX8G/3ruIjOfGv5/Bf9u8kAzoxr6fwT/WPZ8M6Ma9n8E/0L64DOjGvF+BP8s/nI0oxrsfQX/yAEoNaMa6XwJ/00PjzWBGlDbW4CbO+U1pBqOLNxvpAkoN4Ma8Xkl+Mo8ojdPGYcZ5GmYVUM2kBplSxPw1AzdN58a+m8+17cQ/jdnGhUod2K1EhM6fRn7M3R/2xS5OWQZId12gbY8WTqWGoPr+oGbFa47SxnjO22cPDzpO6cZk8ANekcaHD6xGdMrbphkHXQ+lhrw5XuDEyLfPhYaCKtetyUdEkAiGsdFWtNBKO0/rRkRkDqpiCrPQNkaB5lKoxkv80B6Gv+SP43YMtRAlRrukDl7iEvnP74aSWMh/3kh9kIyGsRgOf/gRhRDlRo9aCf/okS1RLIZOWso/xwq40a9GtlsN//nOa1IyhkUdC//NDvnRwAbGm84/80+9Ea0GiduMf82MudIPxrzdi7/zDbnSEoaA3Ux/8Plf/4GHiaJFuMsFrv+0R3eiyXazr2qI+ocprUxqKii3ycMHaW/PZQYEo4nHh0fctF2rR1uJxQd8XLLpWwg0CfoHOxxyqdjJsAowBvdbsqjFCalKcQd3m7Kq+Ci2iy+HZErLLLHLGYrSRzSacqkGDCqLKEbyWXLn6Gk7i5oHqNPJL8UMhYvGR7DYsuboAvxMG8bcdosbNOtCDMtHuN5GO0+6v8ylB0AfwX/j+4HM8Ad/X8E/z42LjJvHrZazYPItD40nhv6fhH/ZsY/NJ4bA34O/1XJLDSeGwN+Df+OOGkz9hysUs9zoVVCNSIeZUkW6ZsJNTbiHRFwOcWuDPY11xxMI19oKjoXNkMenkTUadQOjzc3Gyg1bGj9D1k32hozCXRwsE9CPJ8bUlwf//ZKDz8rHkVjJv/SHVM/2xrZEHh5VSCePykb99B1l1MlVkBNGwijVrI3NaJABRvjkTduIh/xQOAayEBezzwhuUFrG9EicaEvJTFCwBzn6HqHTCZGQUIc/65hqWQ2lUHkHdysWGNARulBQh45aC3/JiX7Q+oby01W8NtBxES9HC1rNP+5Q1hEvRs1ai7/fiqnRSAd2D5n24Q+iEW6HR1oRP8XLqhHrBvmbTv/FDJDSMEb9WtE//Y2R0i4GwpuP//GpRj+jh7LjQnnBaoC/o0eAIEA/++tAv6NHgCBAP/ZsQL+jR4AgQD/w7UD/o0eAIEA/625BP6NHgCBAP+XvQX+jR4AgQD/gcEH/o0eAIEA/mvFCf6NHgCBAP5VyQf+jR7/gQD+P80E/o0eAIEA/ynRBf6NHgCBAP8T1Qb+jR4AgQD+/dgH/o0eAIEA/uLdCP6NHgCBAP6j4hn+jR4IgQD7VRkr/o0e7oIC93wdAv6NHgCBAP9mIQL+jR4AgQD/UCUC/o0eAIEA/zUqAv6NHgCBAP8ZLwL+jR4AgQD/AzMC/o0eAIEA/+02Av6NHgCBAP/XOgL+jR4AgQD/wT4C/o0eAIEA/6tCAv6NHgCBAP+VRgL+jR4AgQD/f0oC/o0eAIEA/2lOAv6NHgCBAP9TUgL+jR4BgQD/JlU7/o0ePJAF36Gibf9BHqaoE8uV6jz/hB4SjjbPhO4y/20eApE+zm7yMv9tHgCRPs1Y9jL/bR4AkT/OQvoy/20eAJE/ziz+Mv9tHgCRP84WAjL/bR4AkT/OAAYy/2weAJE/zuoJMv9sHgCRPs7UDTL/bB7/kT3OvhEz/3Ae9o840ChXVf+PHl2qB86ooVYBbx6F7RvmOlhcAXUeeuAL7TlYJgOlHnwWEdlnoocF+x2WPiKsgFeOBUceaUYSrfOkiAe8HshsJaZtVacHkR5EaRaqV6ZXCDAezm4org6qsgiZHux5I73yrbIIlh7+eyC+2bGzCHoeAXshu8O1sghuHgF6I7CtubMIZB75eCqba71XCUIe0WFDl/hFbAmLHlBgF6SOR8YIjB4keRGTf0q8CI4eCX4PpmlOugiPHgd+ELxXUo0IkB4TfBG9iFQkCDceKXcOtry+5go0HqE2QKEnRe8Kix5zMRaqJb/jDS4ekBQ4pRFF4w2OHn0ME7Iov80RMB6MBDS3EUXNEY8efgETyyi/txUwHowAM8YRRbcVjx5+ABPXKL+hGTAejAAzwRFFoRmPHn38E8Iov4sdMB6M+zSwEUWLHY0eeuIVrhu/diEsHpXbOqXRRU0gih5cqxSqjUchIYweJogOlX9KKyGOHgiCDKZpTishjh4Eggy8l1I3IeAeEoMMwXNVkyE5HiyKDb2cWA0jlB1NmwyzHKZVJjQexKA5oQSqmSVcHu2KK7jvrXoldh78hyW92bF6JXQeAIYju8O1eiV0Hv+GI7GtuXoldB73hyab77xpJdwe0Zg4mhVaYiWDHnHIDMrwoyon1B24rD6Z2hV0J/0dCXTNiWAZdCcBHvt0zJh2ouEp7h2Q8Dqe/g19KWAePWnaZ8EiMCm2Hudwyq22Wisqjx5/Awn0rQtnK/seXFTobNgpNStPHtZryqwMopMr7RyLFS2ymgotLY0edi7+heEucS1UHs5oyqepWRAuXB54KAzrZwp9LzYefAAddgennDB5Hr5oHs4wqZQxlh7SdBratOIQM3weA38H/4TmAzPzHQJ/Bv/78Rszsh76fwT/ZgvFMgsebP5CfadXKTKiHnA6EOXUsZczlB7wfBX5w7XkM44e+X4S/625+jONHv5+D/+XvQA0jR4Afg7/gcH9M40eAX4O/2vF8TONHgJ+Df9Vyd0zjR4Dfg3/P83DM40eBH4M/ynRpDONHgR+C/8T1YEzjR4Efwr//dhdM40eBH8J/yreLTO6HgR/CP9Y9mAzjR72fwT/QvrCM40e8n4E/zL9KDSNHu5+Bf8m/3o0jR7tfQf/HgIKNY8e8n0O/1QMCTQ4HWToSnf9Ba41kR76fBvzvQqmNW0eQE1OctVTUDduHl1TGu+sUZU5Ph5VWR749ztjOsYegwvweLJPMTu9HlBdIv/ITe48Rh5MXyP/uDoiPyYemMMpetw43UCwHsGnQV+WSNJArB1AZij/syqkQn0d79N1kBgvv0LOHfS0ZYa/MoJCDx7wnU5ztSVEQ9sc1TNsuDAptkO5HeAJeoPfQkpDvx4rajj/QyewRJoc0FVS99kudEbUHeVOYOvaMo1GfR7wO2/SiDaURowe9z9u2tw6OUY1HglbWPlVohEBjyGM2iLdGOvcAHggG6xcm4TukgAuIAWrXqtu8pIALiAAq1+xWPaSAC4gAKtftUL6kgAuIACrXrcs/pIALiAAq163FgKSAC4gAKtetwAGkgAuIACrXrbqCZIALiD/ql6z1A2SAC4g+qVZscQQkgAuIPifUrCUEgcBryDUqFCh46E2A50fiBwezFyiOQOSIY4rJL75qbcHmCHpeR250a2xB5Yh/3wcvdixfwe+IQR8HLnCtVwHtCEDex6verkiB/0h/3ojoqi61AclIPRzNZ9+vTIHqiHpbzmd9FPxByogK3Qcql7B0wn6INVBZKUywPQK5h+zJF6eMsDjDcwfqAxaojLAzRHLH6QCV60ywLcVyx+jAFe1MsChGcsfowBXtDLAix3LH6P9V6szwHUh0R+j71Wf1lfbIowfUJ8SrK6+iiQbH7e1SKJ7wfskiyHEuVeiIb/8Jekg0p5Cm7qjuCguH6fAQYzXprgn1CDOmDSeuhGpKJUfGnPQeK0UNiiKHw90zoeNGjkoiR/1c8ufjh2bKKAf73LLqRmlqyklIqPGP4OWEZopxCEcc9F8th2iKcUh8HLLrZIhuyqCIudwyrFsJVUrniHebsqyICzDLIYf0WnKrCsuAi8JIsxny6uDM8YwiR++X8yTllhCMG4fcjYP5dux/jL5Iex7GPSt3f4y6SEDfwf/sAnLNGAgRlJDdJgKGjSsH2InR3O4O9s9hx+E5gyDXErWPSAiQWQs/49Fz0BxIS9qM/+DQq9BAiIgazz6fC2pRLwe5wF9ghAwGET/Huv5fXrsMqdDMh/r2Hdu7TWtQ9gf5+d6ZwM4oENUIOcNfHvWOslDqyDzRGq9vz4nRLgfFWVL9humPP5+Ir6WFdYFqgL+dyIAgQD/760C/nciAIEA/9mxAv53IgCBAP/DtQP+dyIAgQD/rbkE/nciAIEA/5e9Bf53IgCBAP+BwQf+dyIAgQD+a8UK/nciAIEA/lXJCP53Iv+BAP4/zQT+dyIAgQD/KdEF/nciAIEA/xPVBv53IgCBAP792Af+dyIAgQD+4t0I/nciAIEA/priGf53IgeBAPxjGSn+dyLehgnxfB0C/nciAIEA/2YhAv53IgCBAP9QJQL+dyIAgQD/NSoC/nciAIEA/xkvAv53IgCBAP8DMwL+dyIAgQD/7TYC/nciAIEA/9c6Av53IgCBAP/BPgL+dyIAgQD/q0IC/nciAIEA/5VGAv53IgCBAP9/SgL+dyIAgQD/aU4C/nciAIEA/1NSAv53IgSBAf/9VEv+eCI/kgnaUKN0/4Mhp6kYxhDlZv53Ii+KBOO755L/eiJElQrA1uh6AP8hSaUzpucVc/93Ir2VDMIFV3P/eiJfrAvKhO5PAkUhC9J2lm7yTgJFIQDQdqlY9k8CRSH/0Ha6QvpPAkUh/891wyz+TwJFIQDPdcYWAk8CRiEAznXEAAZPAkYhAM10veoJTwJGIf7MdK/UDU8CRiHzx3GhNBTBAHghvJwmq+RXJQF5InznDeGO6lQDaiJb1E6jaetFA+IhM9JrjsMQHwOfIeTOcY5gEigDBCK9z2CZtVcmA3kieCYSw26jPgV7IZ5KIaMipUQGeiK3YiKkv+q6BWciSwlmpITuEQbWIRP+faZu8hEG4iEB+H+9WPYRBu8h//d/1kL6EAb8If/2f+Ys/hAGCiL+9X7xFgIPBhUi/vN+7QAGDgYeIv/yfuLqCQ4GIyL98H7N1A0OBiMi8O19t14R/gVEItHnc5/4VdAFTyJYWBuaXsF0B7oi6WZIoo7rAwfTIR0UenjgRt0H+yIbeCCIf0rMB98iCHwbmmlOuAfRIhB6HqlVUnAHlCIrcx+gPL8qCKIg1lpPnmzFlAk1Iu48b7dUyYwJKiL/OHK5P81/CSEiAjZzuSnRdQkbIgE0dLcT1W8JGCIBM3S1/dhuCRgiADN0s+LddAkcIv8zdLDG4oEJJiIAM3SrsOaKCTEiCTJ1oy7qkAmtIR4kdouE7vgJRSEJDX6YbvL4CU8hAQd/sVj2+AleIf8Hf8dC+vgJcCH+B3/VLP74CYYh/gd/2xYC+AmgIf0Hf9sABvkJvSH9B3/T6gn5Cdsh+wV/wtQN+Qn4IewDfbFtEbEJTiLEAnCmxUTZCVwhWUwxm3pGKAg9Ii1xI41/SkMIVCEMex2faU5ACDghBnwdrv9RKAjbIBJ6Hq6mQ/UKXSJXL1Ch1MHjDQQhygxyqWrF4w3QIesQfMRVyeMN0iH8EH7KP83jDdIhAA9+yinR4w3SIQAPfsoT1eMN0iEADn7J/djjDdIhAA5+yOLd4w3SIQAOfsXG4uMN0iEADn7AsObjDdIhBQ1+uZnq4w13IQwKfqiE7uMNKyEIBn+obvLjDSshAQR/tFj24w0rIf8Ef8RC+uMNLCH/BX/RLP7jDTQh/wZ/1BYC4g1CIf4Hf9AABuINVyH9CH/F6gniDXQh+gd/s9QN4w2XIesFfZ9mEeINDiLICHKKmkPjDUYiWQ5aorZE4w2rIHIUNKnUwc0RBCHIAXK3asXNEdAh6wF91VXJzRHSIfwCf9o/zc0R0iEAAn/bKdHNEdIhAAJ/2xPVzRHSIQACf9r92M0R0iEAAn/Y4t3NEdIhAAJ/1MbizRHSIQABf8+w5s0R0iEDAH/KnOrMEashCf5/voPuzRErIQf/f7Nu8s0RKyECAH+5WPbNESshAAF/wUL6zRErIQABf8ws/s0RKyH/AX/PFgLNESwh/gJ/yQAGzRE3If0Bf7vqCc0RSyH4AH+p1A3NEWUh6vl9kbkRThJFItL6dmmaQ80RRSJWA12ttUTNEasgdAI0t9TBtxUEIccAcsBqxbcV0CHrAH3jVcm3FdIh/AB/6j/NtxXSIQAAf+op0bcV0iEAAH/nE9W3FdIhAAB/5P3YtxXSIQAAf+Di3bcV0iEAAH/bxuK3FdIhAAB/1rDmtxXSIQH/f9Cb6rYV0iEH/H/Igu64FUchCfp/tW7ytxUrIQT9f7dY9rcVKyEA/3+5Qvq3FSshAP9/viz+txUrIf/+f8AWArcVLCH+/H+7AAa3FTgh+fh/suoJtxVOIfHyfaKDDWUVZiHj6HmMZhGqFeIizsxoc5pDtxVFIlYAXrG1RLcVqyB0ADS9Vg8uFz4iychjj9TBoRkEIccAcr5qxaEZ0CHrAH3dVcmhGdIh/P9/4D/NoRnSIQD/f98p0aEZ0iEA/3/dE9WhGdIhAP9/2v3YoRnSIQD/f9fi3aEZ0iEA/n/SxuKhGdIhAP5/y7DmoRnSIf/6f8ea6qEZ0iEC9X7Bhe6gGZ0hB/B+tG3yohkuIQbyfqdY9qEZKyEB93+oQvqhGSsh//Z/qyz+oRkxIf3zfq4WAqEZQSH58H6sAAaiGVwh8ul8pfMJrRmKIdzRcKJrDTUZMiLW1G+EmkOhGUUiVvtep7VEoRmrIHT+NK7UwYsdBCHH/HGzasWLHdAh6vt9ylXJix3SIfz7f8w/zYsd0iH/+n/KKdGLHdIh//h/yRPVix3SIf/2f8j92Isd0iH/9X/E4t2LHdIh/vN+v8biix3SIf7xfrew5osd0iH+8n6tm+plHuUh+9p5q4XuSh78If/Td6M58vodySEHz3WWV/aTHVIhBdx6kEP6jh1bIf/ie5Rf/hMekCH50Xaf5QENHrQh8M90nQAGdh3cIePHbpyICCcdNyLbyGyQEAu3G28izLpcnrpDBx41IlLhXJ62RIsdsCBy7jaY1cF1IQchxepupWvFdSHSIenqe69VyXgh1iH76X2vP814Idkh/uh9rSnReiHgIf7rfaYJ1Xwh7CH92Hi1/thVIfQh/NZ4suLdNCEKIvvSdq/H4hIhLCL6znWpeeYJIVki+dB1oGjzmR9jIgqsX5NW9uIfLCIKsGKTQfoqIAkiA7lqkjL9NiAPIv3GcYoSA8EfTSLksF+e6AR3H4si47hllBhFECH5IV28NJTdRsohOyIqjB+Pf0rCIeEhCYMSm2lOwiHhIQWCEa0pUsUh0yEVhBKx8VYOI0AiPJIToWvFzSNIIufEbbRVyasjUCL5xnG1P82VI1wi/MVxtNTRdSNvIvzJc61rWSglcCJpuhG10qlhJ74h44wrq8KtRieMIveGIrbZsTcntiL+hB25w7U6J7ci/4Qcsq25Oye0IvyEHKRVvUonIyPriSaeWVrgJngied0N1KgVYSlYIgh0zZCSGWwpTiL5c8ugeloxKqAifQ0P6cMNKSuMIjlq2W2NpL4sJiKVKTak0gqBLYYiX1HqbBEqUy1XItZryrA5WTAu/CFzNBLgLab4Lt0htF0pwdAJry9ZInYtCIRfqiIxLCLNcCHWlDLAMXkivl/MmZ1WkTJ9ImdGGd7hrR4yhSLfdxzlDtkUM4QiA38J/8bi2zJ3IgJ/Bv+w5s8ydyIBfwX/murPMnci/38F/4Tu3zJ3Iv1/BP948ggz+yH6fwT/vglwMsIhbisvfGg1TzOjIbdbzYiPtUUzsCL1fRT7rbmDM3gi+34R/5e9jjN3Iv9+Dv+BwY8zdyIAfg3/a8WIM3ciAX4N/1XJeTN3IgJ+DP8/zWUzdyIDfgv/KdFNM3ciA38L/0XVKzPBIgN/Cv/n9TozqSL2fwT/QvqjM3ci834F/9f9GjTLIvN+CP8l/1w0fSHufgf/agLFNCYi+34P+gEG6jRAIh13IczCCOAzeSJJWTZ2CTdENaEisFXPfl8IJDXTICFwMrQoOTg3IyKjStRw/1KqNtciWVUg6oZUTDUtIl9QG+XXOi86kiKRN+Jn/VDoOOUhUlsi9ZpOmTqgIkxeJv2xO9Y9dyKFHwphjUzuPK8gR2In/6I6gkDMIKHcTG1NO9Q/eSGP+zlxKkdUPwIjNGkx/yc5fUKuIL7dZ2HJO8RB8SG5HGZzlj4KQnwi6l9S0Z+jsP94I6KxH8e/6T8CYyN15SiOgxOKAjIjlcwtljMUSwGDI6CxGZ2WE5oC8iWJ0weXPeo4BVAjbCszlYcSJgZBI5ftRbRrxZcHyCP7aEm0VMl5B7IjA2ZLtj7NYQebIwNlTbYo0U8HiyMCZE61E9VEB4IjAWNPtP3YQAeAIwBjULLi3UQHhiP+Y0+ux+JTB5YjAmNPqLDmZgenIxtfUJ9J6fkGUCNHRk+GuRHqB3gisvtku4RFlAeRJR96E4wmwzEImyLfS2GpZRLsCUYjlAlDr6BBwAmyJDRVT569Q/QIjyNCXjaSjjp4C6wkFFdbkr4+4Qp1JBhQYJ+6P00LDiQeNW+gpEHaCtYjOitpmtUS9Q2DI58fTI61Ml4NsiQaYU5x6zYFDsgjDDJ0i9A60Q2fIwgfe5TBPuENfyMTI3mrtUHjDUUjLxR0qq4TFg/hJJw6NWy3KqsPmSQbV1hSFy8yDw8kED1uZvMywA7XIwssdncBE9IQOiO3DWduZhYmEo4krx9dUpgllxFFJB9RXVLPKaERtyMTMXRSGC/KEVsjCR17bAMzzBFPIwQTfYHtNs0RXiMCD36X1zrNEXEjAwt+q8E+zRF5Iw0Ifru4Qc0RQSMrBXe/rxTGEt4jzAB0UpchXxNCJDEVc1JHJbQS5iMaJXdSKSzGEk4jBwx+W7AUvxTsI9XodVICFmQVbyTI3GxSzhfhE2Qkye9xUooheRVYJDHUbFJeIr4UFCQf8HpSQyWyFdkjIOB3UjQquRVoIxD0fVYZL7gVRiMG+X9xAzO3FVEjAv9/iO02txVpIwAAf57XOrcVdiMBAH+xwT63FXkjDAB+wbhBtxVBIyoAeMWjDV4ajSPBr0ugxBAIGAEkwa1JiYASqRf0JMWeNnN0JaQXfCQqtF1SNSqYGYEkHb9pUzArtxjxIxbKcVkQL54Z0CMR03VwAjOkGZIjCeR8hO02ohl7IwPwfpXXOqEZeSMD9H6lwT6hGXkjDfd+tLhBoRlBIyv5d7bMCVMdTiPHqkumSDHiG0UkFMVvdvszXBwWJBHIcILaNq8c5SMM0naKKTslHbojCtR3l7s+lh2tIxLYd5+vQYwdWiMs3nKjHQabH5Qj0Zs9owEKoR0WJr6VFJlJNtsdgiQVqluEgDrOHo0kEatdkp3qliEkI/KkVqM17iUhSCPzo1WecfKdIHYj/6BUlVX2xiBnIwiRPJuP+mUhhSMFjjieLf45Iewi+JxOoiMC6iBlI+WdS6PiPrsfxCQYo1ObskHaHyUkKrZeoJJDqiBTIz+tSZoh1cYj3SL5o1a1/9ikIwsj96VZtYDdVCMtI/ahVLDP4TUjmCP0oFKtxOV8Iloj851Op4DvpiElJO6PN5NB8oohCiXyii6So/mVIdklBIISli3+siH3I/qFIY2dAWIhEibnhhedQUSlIfcjLI8ng23FQCVzI+mZR68DyQslaiP3nlC3Vs3DJFgj+p5QtyvRgyRUI/meUbbY37cj+SP0kj6mlOLEI9Qk8oswpI3BYiZcI9+QM5iqyc8l+ST3iCmpf825JXUl+YYiqQGn3ShxI8ObL5gJqSwocyPZjyqlaiafLJgj223KtN9ZGix3I3cpEeKXJXUt1CXdbcq3UKjML3cjxGkny6ytITEnJtdyJdtACvkuniVfU+9sBjCxMF4jx2XLpV9Ydi9yI20+FtsRtswyuiXxfBj2A9XxMvElAn8I/9UxQTMmJsJizJ5AUhE2GCZRWSjnhknePGclO2Yw/zA81T94I6dEPHliQbtAUCQHbj7vcjwcQdQisjVVgSOpDv5+JvOCBvzvrQL+YSYAgQD/2bEC/mEmAIEA/8O1A/5hJgCBAP+tuQT+YSYAgQD/l70G/mEmAIEA/oHBCP5hJgCBAP5rxQr+YSYAgQD+VckI/mEm/4EA/j/NBP5hJgCBAP8p0QX+YSYAgQD/E9UG/mEmAIEA/v3YB/5hJgCBAP7i3Qj+YSYAgQD+muIZ/mEmB4EA/GMZKf5hJtaIAu18HQL+YSYAgQD/ZiEC/mEmAIEA/1AlAv5hJgCBAP81KgL+YSYAgQD/GS8C/mEmAIEA/wMzAv5hJgCBAP/tNgL+YSYAgQD/1zoC/mEmAIEA/8E+Av5hJgCBAP+rQgL+YSYAgQD/lUYC/mEmAIEA/39KAv5hJgCBAP9pTgL+YSYAgQD/H1MU/kYmLIkL7qukmP8GJqqqJr/xpmz+XybJkRvZEOVm/mEmMYsA4p/ngf9hJkmYAb7xFXD/YSa4lwG/PVWe/msmPZEM1cdWq/9lJl2rEcP/o+oAiyaP3zDP5ujAAGEmabkJo1QUHgFhJpm2A6J4VyQBZiZ75hTVCaRNA4Emjh8vtvnpGQNhJn70BpZBVyoDZSZ2KhS2v6TXBP4lo00onJqmKwZEJsJpIqbV6SkFYSZ0MQ+W5hIOBmEmg+4QrPtScQaSJix1FaOiVTwFKSZVXBecAqoIB2Qm4nkXvO+tKQdiJvx+D8rasf4GYSYEfgvJw7XGBmEmBn4Lwa25jgZhJgR+DLSXvVwGYSb8fhCngsGVBmEm9X0Wo2vF4gZhJvt8G65Uya8GXyYDfBywPs2FBl8mBHsdsSjRZQZfJgN7HrET1VAGXyYCex+w/dhHBl8mAHsfr+LdTAZfJv97IKzH4mUGXyYAex+osOaEBmAmFHkgofLoRQZhJkdjJI1/SjsHYSYNfg2maU4OB2EmEn0QrsIS+glhJoMMFqz9PcMJjCYgdCmRvEJxCLMmLnMdkhc2agubJhx1KHtQE1MNtSaOMB2NGy6nDYQmI3QmWOo2OAy7JBZZWIVWFD8PYSafTB9YPSfUD9wmK3YUUq0pAw8DJydzJFIVLzIO1SQbXFNijRb9ELslrFUrUrwhQRJsJkddMVJQJcIQZCYtbS9SOygrEPskJGVEUo0Y5RJgJZssPlIqGm8TsyaGHBZS7h6YE5cmcDgSUpgj7RGYJChUV1KEGKQUaiWl001SDhoIFAsmifIrUuoeYxSXJnjaD1LVH90UPSVo3kBSZxZhFokmwZ0wUiEi6BanJUGlPVJMDqEaWCa7mRuUZBG9GMEmwZUbfc8TthfTJsiQF2BPJB4YtiU1nDpSkCY9GbYlLqJHUm4qDRvcJSqbQFKsLm0bhiQZv2pqBS94HGUlIKdVafwyox0sJRujUnjoBncfYSbFkAuVxDEtHg0nIooibnY3UB8ZJhaTPYQQ9mkhsSb+hBmfCAVVIGEm0osTnPs53h9HJhWJJoGjQnwhUiYljSiT9uWRI8ol8YglpCPqEiORJu6GH6SJ7mMiXSbuiCWeLP7IIWEm+YIOl5JGciJgJhWEEJV/SoEiYSYIggqlaU6AImEmBoIKsFNSjyJhJhaEDa9fVl0jYiY8kRKkh9GPJfAl+IYjrxPVWyWUJveGI7YA2QYlXib1hySzgN2cJJEm84YhsdnfOCRhJfOJKadKWZIlcSZouxWvdL5/J0Am9YINoYHB8yZiJuyDD5xsxTQmYCbwhBisOFqsJxUmfOoS0iap3Sh0JtOQJ6BBrtgnDybvhBe92bGtJ2Im+oIRxcO1mydhJv2CDcKtuZcnYSb8ggu3m6ZkKvIlpr08fUcPdyvoJClw1HgIEmIrLyYbc9GJBhYvK28mBXTNm7YZRitVJvhzy6mqHWMrhiXtcsuyKlq7KT8mexUW3VGmjyzTJZYYQpZwC9ItByZMYeJqHw0GLasmOmrZc0Ygvys7JehxyrT/IQAtASflcMq4+FgfLWAmdC4X1x+nIi5KJaZKM7IRqfkumia6XjHA1CkjLx8m1GrKtP1XPC/WJWs/Gtb4qmcwbCXNbibR/wgwMWQmY04Ma4kubDFPJspmy6zXsQ8yYybneR7q8rkGMzEm+H0U/GDNEDNQJgJ/Cv990QYzziUDfwr//djUMmEmAn8I/+HdvDJhJgJ/B//G4qwyYSYBfwb/sOanMmEmAH8F/5rqrTJhJv5/BP+E7sEyYSb8fwT/evLpMlUm+n8E/7P1HTMfJvd/BP9HBy4zlCY/axmP3VX6MakmX00i2Je9HTOJJvx+EP+BwSEzrSb/fg7/a8UfM6kmAH4M/6vJGTOHJgF/C/9C+oMzYSb1fgb/K/75M2Im+X4J/8IBMjS3JgR+EPAQA2Q0aSUCfhLsCAURNGQmFXsXzh4IOjPTJFRXJ3LWM980mSa7Xc2UPTZ2NvIlr1bQhmY5MDpAJqZV5HIbTnk5GCZHXyz5L0s0O7EmPmQw/hE7CT1TJpxO/G1oRjQ+NiYxaDX/2TzqPpsmr1wgkdI+tj9WJudvONC2Qj8/zSYabzj5Oj/MQHIk+W1B3S5E1gdcJyN6BYyQR18HWycNfgOb1zo6CkEnGncjjAQyXQxbJyJ4GGtaM/wLWycgeBxxfRUDEFwntGUNUl8XLxFcJ7FgGFIVGWMSXCelVRhS9xgnFVwnq6MSUkcaKhRcJ43QF1KCH38VXCddqw5S1CEUF1wnS5sUUqElPxlbJzuSGlKpKTEbWiczjhhSIyw8HFonLosSU8AuOx1aJymLHWLqNogfpycaiieFzjtbIFonE4MNgb8+vCBaJxiGGZBu8sUhWyfzgg2Zx+IMJFsn8YMSrFXJESZbJ/iCDrHyrCEoXifnhRa3rqk4LSAqpzRJnHceZixdJ+pxyrbLDQIu/ikscdmBeiU4L3op223KvBYsujBOJ9BpyrOIUS81bilOWizjdzLyNVUqv2TTotBPbDe6J0tdLO5sN284XSeqUtOAb0rfOTsqPGI2+8E71z06J7loEY0Bqjn+VCrQjx/h760C/ksq/4EB/9mxAv5LKgCBAP/DtQP+SyoAgQD/rbkE/ksqAIEA/5e9Bv5LKgCBAP+BwQj+SyoAgQD+a8UK/ksqAIEA/lXJCP5LKv+BAP4/zQT+SyoAgQD/KdEF/ksqAIEA/xPVBv5LKgCBAP792Af+SyoAgQD+4t0I/ksqAIEA/priGf5LKgeBAPxjGSn+SyrViQDtfB0C/ksqAIEA/2YhAv5LKgCBAP9QJQL+SyoAgQD/NSoC/ksqAIEA/xkvAv5LKgCBAP8DMwL+SyoAgQD/7TYC/ksqAIEA/9c6Av5LKgCBAP/BPgL+SyoAgQD/q0IC/ksqAIEA/5VGAv5LKgCBAP9/SgL+SyoAgQD/aU4C/ksqAIEA/35SK/6PKjKMEeaapov/9Cmypy66EOVm/ksqMYsA4p/ngf9LKkqYAL3xFXD/Syq4mAC/y1V3//0pU6MXvOOl4gB/KpXfPcLm6MAASyppuACoVBQeAUsqmbYAqYVWwADKKnXZHcfopR0DgiqVITyqjKagBAAqqlEvl/jpGQNLKn7uAbaOE7MCSyqJ1QCxYFZpA4MqdiIgrW+pQQZpKtFxIqnP6SsFSypzNgGo5xINBksqgvABxqxSRQZNKjJ0EqimVaIE0ClXWhea7q37Bk0q8X0Qx9qx9QZLKgF/BtDEtcYGSyoFfwPNrbmRBksqBX8BxJe9XgZLKgB/ArqAwZMGSyr7fwO5a8XdBksq/n8FxlbJqgZLKgN/Bsc/zX8GSyoFfwbHKdFeBksqA38GxhPVSQZLKgJ/BsX92D8GSyoAfwbC4d1EBksq/38Gv8biXAZLKgB/B7mw5nwGSyoSfgew7eg/BksqQmwHljpE3wdLKh97/6CVRn8HSyoUfQKqgEpJB0sqDX4Dt2tOCAdLKhd8CrjDEvoJSyqCDgK+9j2cCUsqHXwGn3tCgghLKiV5B6S0M9sLSyogewl67TYKC0sqHXwHiKA6OwpLKht7DZdmE4cNSyqNNQSKYi5mDUsqJnkGXQgyUgxLKiN6CHL6FJUPSyqmWQZSNifUD0sqLXcDUiQqzQ5LKil4ClJfFy4RSyqvYgNSpSEpEksqQ2wHUkclnxBLKjJ0C1KuGeESSyqRPQVS1R6RE0sqaEkDUvcYJxVLKq6fAVJHGioUSyqJ1AVS0R6EFEsqfeoDUoIffxVLKl+sA1J7FnkWSyrEkAZS0iEVF0sqSJcCUsYRnxhLKsSQA3fVE7cXSyrIjglhmCVDGUsqPZADUiAOyhpLKr2UBpuXKTkbSyo1jQRSAgqjHUsqvpMCqCcsThxLKi+KBVexLkUdSyoqiAVl6AZ3H0sqxo8CqRUyXR5LKiOGB3bXNogfSyobhAiIVvZrIUsq/IEDpc0BWSFLKuaEAqgIBVYgSyrTiQOq3DkWIEsqFYMJktE7YyBLKhODB5fBPsMgSyoVgwSfikKKIUsqGYQGoc/pIyNLKu6CA7GE7m4iSyrtgweqbvLGIUsq8oIFpUL6pCFLKgKBBKgs/sghSyr4gQKolEZaIksqEIIEqn9KaSJLKgeBArZpTmkiSyoKgQW9VVKiIkwqGYQKte9VcCPTKT6TE6UL1V4lSyr2ggfG/dgLJUsq9YIHxOLdlSRLKvOCB8DG4gwkSyrxggS7euaXI0sq8IIIuN5Y0iUHKmm/HKmLwfMmSyrtggK3acU5Jksq8oIExVXJESZLKviBBMY/zeAlSyr5gQbHKdGkJUsq+IIIyGCqdin0KarCRnkwrcEoCCvajCOm564dKFMp7oQTvSuy4Cf5KfODEMfCtbcnTCr6gQnMrbmeJ0sq+oEFx0W+gSdLKvOCBLlpWU0pUyp7Ah/MaqgwK2Apme5IfLcRLS1LKhZ00ZKoFQAtgSoDdM2juBkgLV0q9nPMsswday3IKexxy7oXV3IudypoPybLp1hTLFcpdCsez0ytUS/vKstoMscyC1ovEipGaO15zCG9LrQq42/KvoGrYS/kKMBgNcMUr6QwJinacifYoLESMf8p33Qn3u8IHjFLKkdpBX9AKCAwUinWa8q6PSplMTsq0mrKuh9VbjHMKVtOKdNvtacxqCrreSDorLlMMk0q83wa85e9mjJMKvh9FfqBwcIyTCr8fhH+a8XOMksq/34O/1XJyjJLKgB+DP8/zcEySyoBfwr/KdG1MksqAn8J/xPVpzJLKgJ/CP/92JkySyoCfwf/4d2KMksqAX8G/8bigjJLKgB/Bv+w5oIySyr/fwX/muqNMksq/n8F/4TupTJLKvx/Bf9u8s0ySyr6fwX/cfYOMygq+H8H/+4F/TJCKiZ4EbBILj4zCirJZsyzOlM+MzIqU1Yr2kL6YjNLKvh+Cf8r/r0zTCr+fg37FwLFM04qDH0R4zQ1ZDcqKbVaz4/qTpo2xCpIXTDqwzZ0OT0qsVvYiRhNxTgQKUJhMfbfOE07pim2ZvGFtEXkPHIpKms3/w5HeTvFKjFnOf//Ov48mirGcA6n6j5YPq0p53Ur2oFClD1pKhlvOfwAWBAleCtfsR2g3LAgKEgr7IQVvmlYpytHK3IsJMrMJtQwzSvXbMvAWVIaMsYtUlI00/IvvTQYK8Vkza5ARus5Fi4vZD/7cq0o/jcu24of6tmxAv41LgCBAP/DtQP+NS4AgQD/rbkE/jUuAIEA/5e9Bf41LgCBAP+BwQf+NS4AgQD+a8UJ/jUuAIEA/lXJB/41Lv+BAP4/zQT+NS4AgQD/KdEF/jUuAIEA/xPVBv41LgCBAP792Af+NS4AgQD+4t0I/jUuAIEA/priGf41LgeBAPxjGSn+NS7ViQDtfB0C/jUuAIEA/2YhAv41LgCBAP9QJQL+NS4AgQD/NSoC/jUuAIEA/xkvAv41LgCBAP8DMwL+NS4AgQD/7TYC/jUuAIEA/9c6Av41LgCBAP/BPgL+NS4AgQD/q0IC/jUuAIEA/5VGAv41LgCBAP9/SgL+NS4AgQD/zE4H/pQuIYcX86tRS/7vLTiRHNoyqZv/Gy6+oTS4DKty/jkt2Ysd4RDlZv41LjGLAOKf54H/NS5KmAC98RVw/zUut5gBv/lUov9CLVCjH7hnqDgBly6e2Ua35ujAADUuabgAqVQUHgE1Lpi3AqrvVaUBTC105Cy9u6hrA50unh9Kn/jpGQM1Ln7tAMyOE7MCNS6I1QLDTlUgAzUubi0soFSpuwTzLblaN5IBqwgGPS3Rbyelz+krBTUuczYAuOcSDQY1LoLwAt9BUukFGy46bhqinVRqBO4tWVUglXmtUAatLtx1I63ZsdEGNi72fRHJxLXDBjUuAX8H0a65mAY1LgN/As6XvWgGNS4AfwDHgMGXBjUu/H8AyGvF3QY1Lv9/ANVWyaoGNS4EfwHWP81/BjUuBX8B1SnRXgY1LgN/AdQT1UkGNS4CfwHS/dg/BjUuAH8BzuHdRAY1Lv9/AcnG4lwGNS4AfwHCsOZ8BjUuEn4Bt+3oPwY1LkBuAZlLROcHOy0fe/+sIUajB2cuGX0CtoBKUwc1LhR9CL9sTuwGNi4gehC5wxL6CTUugg4C0/M9mQk1Lht8AqeGQoAINS4gewGurTPZCzUuIHsDeu02Bws1Lh18A4qcOjgKNS4afAKaZhOHDTUujTYCiWIuZg01LiZ5BF0IMk8MNS4jegNy+hSVDzUuploCUjYn1A81Lix3BFIkKs0ONS4peAJSXxcuETUurmEDUqUhKRI1LkBuBFJHJZ8QNS4xdQNSrhnhEjUukDwEUtUekRM1LmZKDFL3GCcVNS6wngNSRxoqFDUuiNcCVdEehBQ1LnzmCFKCH38VNS5eqwVSexZ5FjUuxZACUtIhFRc1LkiXBFLGEZ8YNS7FjwJ91RO3FzUuyY0BYZglQxk1LjyQA1IgDsoaNS6+kwGklyk5GzUuNY0DUgIKox01Lr6TAbcnLE4cNS4vigJXsC5GHTUuKogBZegGdx81LsaPAbgUMl0eNS4jhgJ21zaIHzUuG4QBi1b2ayE1LvyBAavNAVkhNS7lhAG1CAVWIDUu04kBt9w5FiA1LhaDAZbRO2MgNS4TggGdwT7DIDUuFIMBqJFChCE1LhaDAKzP6SMjNS7uggC5hO5uIjUu7YIAr27yxiE1LvKCAalC+qQhNS4BgQGyLP7IITUu+IEBtJRGOCI1Lg+CALZ/SkgiNS4JgQLAak5kIjUuEIIJwfpSBiN6LiSIE60aVaEj3S04kRihC9VeJTUu9oEB0/3YCyU1LvWBAdDi3ZUkNS7zggDLxuIMJDUu8YIAxXrmlyM1LvCCAb9DVyMl5y1ZrSWZL8EIJ2cu7IMDxWnFOSY1LvKCAtVVyREmNS73gQHWP83gJTUu+YEB1inRpCU1LviBAdUkWMwmOy5y3y2tKa5kKfottrtNenexpSibLuKKJKsVtu4n4y3xgxTGrLm+JzYu9oIKyv+9jCcDLvCCBcWwWE8oQC149ie9a6urKt0sp9tTcvNXTCoQLnIgL8Jdqz4s7SyjE1WFBq22LFcuqBFahHuudS6mLblLSa+JsWMviC7TaDrIMg5aL+MtHXrplr4R8y50Lg542KGoFdIulS4AdtGu3Bn+LmAu83XRvdIdTy/DLepyzcKeVT4uMS5gQjPFFrb7MIQt4nMt3aq5PzG5Lux4JeSZCeUwNS4reACaZyHXLzAt43DLw6AloDE9LttuzcaWvdwxNy7zex7vgMEsMjcu+HwZ9WvFXDI2Lvt9FfpVyXQyNi7+fhH9P817MjYu/34O/ynRdzI1LgB+DP8T1W4yNS4Bfwv//dhmMjUuAX8K/+HdXjI1LgB/Cf/G4l0yNS4Afwj/sOZiMjUu/38I/5rqcDI1Lv5/CP+E7ooyNS79fwn/bvKzMjUu/H4L/1n26TI7Lvt+Dv7H+SYzLy78fhL8HwIWMzQuDXwZ2J8FZTLWLRt6FLnNKRUz6y3Ra8/CLP5BM6YuAn0W8G0ucjUVLslq1LvcTXM1Ki5CXDrkcDFNNyIuxm3ise5KDDelLjlhPO3LM/A4dS7HcO+qDzYZOmktxG/1oghJ5jhlLTZjOvd+Ogg8jy7geB3OtzuwPD0t63cm1kU+8zwWLfx2MOxbQa48yCwQcTj7b0ICO/8uHWs//WBTJ/85L0eeJr2KVPj/NC9asSq1LlTjA+0vXUkvk8a0NygyL+uGHLtRracqzy6s1lZwvFORL5AvVko4ycS0GDA3L95vM9MBIv8wPS/hctLJp09iM2UvR1g62gsstzQTL85r0cOjNww7MS/bdxbD2j7VO1EvBXM29m2ueP72MNKSLdWtsS3+UTLgjCjmWbUD/ocy64ch9K25A/4fMgCBAP+XvQX+HzIAgQD/gcEH/h8yAIEA/mvFCf4fMgCBAP5VyQf+HzIAgQD+P80E/h8yAIEA/ynRBf4fMgCBAP8T1Qb+HzIAgQD+/dgH/h8yAIEA/uLdCP4fMgCBAP6a4hn+HzIHgQD8Yxkp/h8y1YkE7XwdAv4fMgCBAP9mIQL+HzIAgQD/UCUC/h8yAIEA/zUqAv4fMgCBAP8ZLwL+HzIAgQD/AzMC/h8yAIEA/+02Av4fMgCBAP/XOgL+HzIAgQD/wT4C/h8yAIEA/6tCAv4fMgCBAP+VRgL+HzIAgQD/ikoC/isyAoED/x9OOv5YMimPKOBrq9b/LzG4skWxEOVm/h8yMYsA4p/ngf8fMkqZAL3xFXD/HzK3mQ2+FlJS/80xS6g0s0tULgAvMFixL7QFqq8BsDCi71Sw5ujAAB8yabgBqVUUHgEfMpi4CqnCUn8BXjNn7kiwf1QlAXgwadU4tuOqSwNBMaw0T5TdrEQDMjOuJFqY+OkZAx8yfu4B144TuQIfMonWC8boUj8DqjJgNEGVgFSUAoYwbxQ6qG2rgwS/MLRLRI8rrl0F2THFW0GTmrEsBmYy5HQqrc/pKwUfMnM3AbrwEg0GIDKD8Q7txk5FBnsyLHIiqMJRGwWsMURiK5VatYEGiDLxeh/ArbmPBiAy/n4NzJe9bwYfMv5/B8uAwZsGHzL7fwXNa8XcBh8y/38D21bJqgYfMgN/Atw/zX8GHzIEfwHcKdFeBh8yA38B2hPVSQYfMgJ/Adf92D8GHzIAfwHT4d1EBh8y/38BzMbiXAYfMgB/AcOw5nwGHzISfgG37eg/Bh8yQG4AmSNGrAftMRp7DreCSjUHITIdeRe7xBL6CR8ygg4N2BY7EwofMhp8B5vDPmkJHzIbfAeqhUJ2CB8yHXwFrmUz2Qs+MiB7CXjtNvcKHzIdewiJZxOGDR8yjTQOi1guVQ0fMiV5DV0aMjYMFDIjegZy+xSUDx8yp1kPUiEn0A8fMip3EVIaKsIOHzIpeAlSYBctER8ytWUUUpchFxJqMjtuFlI9JZcQHzIvdQ9StRndEh8ylkAdUsAeiBMfMlNOOFL7GCwVHzK2mhBSUhovFB8yjc0QVMQerxQWMm7OJ1JuH5sVXzJXphlSfBZ6Fh8yxpARUr0hGhccMkiaGFLGEZ8YHzLIkBN71hO3Fx8yy40IX4klUhkfMjqQD1IgDssaHzK/kwethClIGx8yM4wLUgIKox0fMr+TC8AoLGIcHzItiglWJy99HWcyJ4cGZ+gGdx8fMsePCr8CM6EeHzIfhQV61zaIHx8yGoQDi1b2ayEfMv2BA6vOAVkhHzLmhAm9BwVXIB8y1IkKv9w5FiAfMhaDApbRO2MgHzITggOdwT7DIB8yFIMEqJxCfCEfMhaDBa/P6SMjHzLuggG6hO5uIh8y7oIBr27yxiEfMvKCAqlC+qQhHzICgQW3LP7JIR8y+YEHvJVGEyIfMhCCBbqASj4iHzIPggvBa06ZIiEyFYQQuxtSbSNoMjKSJ6EL1V4lHzL2gQLZ/dgLJR8y9YIB1eLdlSQfMvOCAc/G4gwkHzLxggDHeuaXIx8y8IIAwKBVLyWeMU6nLpQpwSwnHzLqhAzEZ8VFJiAy74II2VTJEiYfMvaBBdw+zeAlHzL4gQTcKdGkJR8y94EC2zhWnCYpMmnaPaAnsmApbTHCsk+AkLXuKLMy25U5m6u5/icnMfCEFsGWvcsnIDLthBa/PVZcKSkyaxk/t06vtCqsMLLbXW9Jrz4ssTCtBGB9M7EJLbcxtilek4lSWS6+MlFJQcP9VPgs9zBdPzvAi1WiK4sxYTg8viyz5S69MNBgQ8DAtQ0vIjLQWky9NLmRLxQz4m07ztO6vDD5MOt1LN7IvQIxhTHtdS7gScE0MUgy8ngo5f8FRjGhMhF4Jb+UCc4w3DEUexmz2gxQMB8yE30Ers8OIzAeMgh/A7C+EQUwHjIBfvOyqBXbLyQx+3rdt5cYFTAiMfZ31cCKGtwwtzLufOnL9B0vMcYx5nnj0YtOPjJBMkJWQ9Q4UfEwFzFKVDzPfcVoMfIy93oh6lXJ1zEhMvp7HfE/zf0xITL8fBr1KdETMiEy/n0X+BPVHjIgMv99Ffr92CIyIDL/fhP74d0mMiAyAH4S+8biKjIgMgB+Efuw5jAyIDIAfhL7muo5MiAyAH4T+oTuRTIgMgB9Fvdu8lQyITL/fBn0WPZnMiEy/3se8UL6fDIjMgB6Iuwt/mgyIzIFeSXhSQLgMY0yDHkkzxUidjJ4Mt946dhfJUQz2jHZdeLUPSgHNCIx1W/UzFYqQzUpMtJ06dEgSoA1tzE3XUPl4i40N+kx0Hb7xdJGwzZgMi1eSeoDMwM5/zHYdxLHb0IFOeAxJGJI9W82/zmUMuF3INV/OtU6xzH0dTHpmT7nOWwyEGlG+OhEEjlbMCpjQ/aerJgAEDOt3Vqxx62P/wgzxKlGs55S9/+GMla6PbFJROwHGTMdew2vqrlQKB4z6YkmtCeyjSrHMrvdZXA2VBcr+zNcMUm65LIuLHAzvSRmjBO0yizuM8U7YJyZvEIwITPpcjPXqBVZMBkz9H71vr9LQzNwMzlYR9qQQyo3vzMnXkzs47VS/t814pM619O5G/67Nu+JKe6XvQT+CTYAgQH/gcEG/gk2AIEA/mvFCP4JNgCBAP5VyQf+CTYAgQD+P80E/gk2AIEA/ynRBf4JNgCBAP8T1Qb+CTYAgQD+/dgH/gk2AIEA/uLdCP4JNgCBAP6a4hn+CTYHgQD8tBkh/nQ23Ish6nwdAv7DNveGI/ZmIQL+CTYAgQH/UCUC/gk2AIEA/zUqAv4JNgCBAP8ZLwL+CTYAgQD/AzMC/gk2AIEA/+02Av4JNgCBAP/XOgL+CTYAgQD/wT4C/gk2AIEA/91CA/55NgKBB/9nRh3+tzYWjC7pVEpM/tE1JpM12DWv0P+eNMG7VrH8sV7/7TXSoUe5EOVm/gk2MIsC4p/ngf8JNkqZA70VFmv/wDW4oi2xK040/9M1PKpHstZQ4v+WNEKmPbKtrYABUDSvAGGs164YASQ1tepksbOxEAEaN7/marXm6MAACTZqugWp3hQTAbQ2mcQqobROtQA3N0bJWrHGUNsByTVY21Sv864MAws1uCpgmXWx5gLSNsEsZZz46RgDCTZ+7wfYpRNhA241i9UWxUBPSwPHNlAnWplIUe8C+zRdIFGdba9kBG40wUxQjxOywQSyNdFfRpS+tcgFwjXdZUWhb7kcBiw28XcpuM7pLAUKNnI3CLlvEwwGbTaL7i7ankpKBqA2J2w1pBZORQW3NTdiO5i3UGIEeDRLT0GR2b0tBr82+HwZwE3BbgZ6NvZ8G8VrxcsGCjb8fhDZVsmiBgk2An4M3D/NewYJNgN/Cdwp0VwGCTYDfwjaE9VIBgk2AX8G1/3YPwYJNgB/BtPh3UQGCTb/fwXMxuJcBgk2AH8Gw7DmfAYJNhF+B7fs6D8GCTZAbgWZWkPcB4o2IXYiqJhGUgcNNh13IK88E8kJTzaMFi7Aezr0CS82GnkblsQ+LAkLNhx6FKVZQkUI2DUgehCqeTK4C2Q2HHYlde42tgoKNhx6FoeUE0kNXDWMKx2PVCoLDjI2I3YhUh0vrgwMNiB3HWSwMR0MDzUheg5vfBUVD9o1qEk4V/olXw9ZNiJxL1KgFlkQATW8ZCZS9hmTEZ81yE1UUosd0xEINhBWXVQrITIRxzUlazpSeyRcEDM1KHIoUkQZzxUjNbqtQlKTHZwWJTYmvGRfnxVgF4c105EsUg8aJBfvNvGhU1+PHh8WDDVEpDdSCyFwFw41O5szUrYRMxkjNtOWNnI8IgQZ4TYumjxS1yVGGh42MJIqUi8OEhvjNcWYK6ApKZAbjTUsjyRSFAr9HYc2w5gpsoMrmBxdNiqLG1mkLpwdVDYiih9nKQeKH+s1zJIktgMzwR4JNh+GEHp6NosfWDYYhRKJVPZsIeI1AYISqygCcyEJNumIIbWsBNkgtDbbjCOy3TkaIA81FoMFlis7WyBdNhSED5vCPtEgCjYTgwyoSEJ9IVs2F4YZrNDpIyMJNu+DCrqE7m4iCTbvgwqvbfLHIQk29YIMqUP6sCEKNgeDF7Us/uchCjb9hB22lkYrIgo2FYUYtYxKnSIYNhSFGLU6TmIjXDYnjyymYtVdJSU29YIK2PzYDiUJNvSCCdXh3ZUkCTbyggfPGeMCJLY18YIExnvmlyMJNvCCA8BGUe8j/TQ0mDKcQVKhJYM2TsJOk0tUXSUXNE+xPJMswlsn6jXjiSK4XcWWJhY26oYbzVPJPyYLNvKEGNY+zfolCjb1gxPZKNGxJQo29oIO2pRUUyZwNF7NRZjUtpUp0zTIyWR3lrkfKa013JxGlZ294CgWN9+ZQpyQvhkoETXniCKyiFJpKcs2VR5as7BUDymSNGQATq6js0YrMzS8+2t7CbbHKm01wulseFBSOSsGNlE3UrsGtvErczXBE2yIQbYjLek0xCZplnG5ZS1FNs87ZaVwUcosizVOPU++jL3aLlQ24F9Ow61OXi6FNkFKUMWmuk4vXzTfZUbIqsFfL/w26mpCznnCYzAVNfB0Mtpcxb8wBDXzdi7fhsn6MGg19XQy4IfNDjHzNfl2LuMi+hQxBjYGcDva+/0NMZ41CHA81cMB+TALNQtzNc7oBYsw9zQLczTE6gmXL302B3A8w9MNky+KNgF1McG/EfMvGDb4eSXB+RV7MLg18XkjxRsaGzE/Nup5HssMShUyCjY0U1HUYE3wMO00PFRKzynRKTEfNvt4KuYT1T4xPzb9eSbo/dhOMVo2/noj6eHdXDF0Nv97IerG4mMxgTYAeyHqsOZkMX82AXoi6ZrqXzFzNgJ6JOiE7lUxXTYEdyzjbvJFMUE2BXUx4Fj2LTEjNgZzNtxwHdMxETblehnQzyHvMvg14XkY10Il6TMRNt53G9b5J9Y0DjXXePzVqUUdNSo1J1tQ44dG+jISNyhUVtnNKWE11TXcdh/U/i4ON7413nMp1qo+WzaYNhdXWuhFQto15DUhXFHngTKAN4g26W474/czmTj9NOtyNeDsNvM4AjX2bz3rhTr5OMI0AmxD8yw74DbmNgteVe3pTub/dTY+r0yw2K8IAhQ2uAFprhu01QPaN9BJXJXrE/YKojeiKUuXeBZQDrw301BYdEoaqg/GN+1TXnBvIt8PVzcXZkdUXhWdGHg35J5Ma+kSrBnhN+ChTnnwDDwc/TbCnTKnyuErJAQ38YIHyIPAMygHN+CPL6g6unsqZTfM3W99QbyiKbo32atWiUdQGivtN0c4Wbzvu+Ys5TfYSWCtMQJvL6c3CmNPzwAGVy9ONwhoSct5ES8vBTj1aUbKhUuDL7M3N0tWyibFqi97N+9tP9JZyEEwCjfycTnYJ//BL6E3C2ZL0qsUCTAJN/F1L8WJIwozzzfhcyzTICsxNZ4352hE24NDtjOoNyNXVt5KLuU1vDfrZUrj/TO9NrY3/FxY8O42KDc3N/5hUvCWvTj++jjujjXiTME0/gs68JM/2r7FG/6POvaMM+hwyQr+qTr9gg39P80F/rM6/4EJ/inRBf7zOQCBAP8T1Qb+8zkAgQD+/dgH/vM5AIEA/uLdCP7zOQCBAP6a4hn+8zkHgQD8ZiE8/tU4+4874FAlMP72OPyPOeI0Kif+Jzn8jzrjIi80/rg5/JA8360yOf4EOv2VRNjtNjb+CDoBkT3ewjo8/v45BJA83nE+S/7VOQqVRNYwQmn+hjkRmUjOwLMoAAY4ysNhucK06v9QONKwWLfitqX/DznWtF26pLlA/7c54aRSvRDlZv7zOSyKD+Oc54D/8zlKmg68/ha2/6A4vLBIqpgZSf+9OdSqU8R6He/+8jnxnU/PQkbl/pQ5HaJQvpNKl//mOCylTbY3tiYBjTnL5nC/5OjFAPQ5ar0Vp50VKAIUObLKVLJyF+gAFDrDx2DIHkqiAAk6NNFquzVNIwGFOD/LYbRLtuoCYznNM2miN7lbA1s61jJtp9npGQP4OXvxHNSMSjID/zk4EnGqJk0mA3o4Rghqpmy1QgQqONZSV5e6toAEdzjbV1SZ6LmVBJY54F5Qnp+9LAXMOepqQqnywcIF8znrZkiufelCBfk5dC4ZtqcVNAbpOa/0YcGBRtwF2DklXU6dDkrEBEo5MElcl7NMSAQrODxFWJVpxTIGLzr1dDLCVck6Bkc6/Xgqyz/NLwZAOgB6Jc8p0SQGMToAeyDRE9UcBiU6AHwd0P3YGwYnOv98Gs3h3SMGSzr+fRjHpuI0BpI6/34TvzzmRAbUOgx7HLOd6CIGQzpBaR2TNUIsB9c5Imk/nYEVgQmKOa0ZXKj8NrMJIDoWbT6M2zoGCfI5F3A4lJ8+bAirOR1xMp4iQSoIazgidiKjKBcsC/Y50i9tq2cu4wrIOhFgUooGM10KVjoTZ0iI3RXUDIw4wjteiaUZUw1jOeBBaJV4HcsNqTnzRGuTZCHWDbs5AkxmilEljQ2QOQ5ZWnxCKcIMoTkWZUp1LS1WDOA4GW47b4EvCwxBOBt0LW5lHukPCjgGW1ho2RV2Gng567FhkpIZ8BmJOfawYo19HfQZhjkIr2GFkiGnGnc5GqVUdnUPXhs5OM+jR5EWEmUbXznbqlWPYyWDGxo5IplCaOwNtR2wOdCqUJ0zJnocDjoenEl2qirKHUg6GZ1MgEMKYh84OdGpUKAiL/AefToVmkmH1jJ2Hwc6F4wvgUgGbSFGOducRp8RNtAfHjkWiSeItDoUIb06FI4zmNM+biH8ORaKKaIA6kkjFTrwhBa09O3XIrM684Yip2vyEyL4OfqHJqBa9vMh/DkKjDOeRfqGIuo5EpVBni3+7SKYOQeWRZwhAs0ihDnvnE2bxkLCIto6GptJoplGMiNCOh2YQqQhSmsjMjkgkTamddlXJVA68oYfyLbd5ySGOvKFG8Vw4k4kSTrxhBjAv+MDJPk48YIKw7HmuSP9OfCEFLsCThMlaTk4sFKXrMVHJ0454JM4s1LJIydKOuiYRbMyzeEm1jrvkj649NBXJnI68Youw5HVsSXcOfKIJsqEToUmAzpA3Gifx1BTJlY4SNJemd/B/Ch2OdimUJJGTqYpBjpBIWi5/VBQKIE4TvVkqqe9PSqzONPZcIM2wVsqGzrV53WQSLuUKyo4zhZzlOO9sCyvONMocKPHwSItrznbM26x6AFuLcM5C0Fs1wEGii1YOQZNZdfqCXktSjkBUmHW0w2QLV85/Vlb1aIRTi3rOfdSYNttSg4uhTk0Q1/HRE36LLU4O0FbwvpOzytoOEE8W76QxWUufznmVVvEbMlKLoM67F1Vyy7NzS6AOvNhUc899oAujToPXlTRRfpDLhk6D1pY0i/++y2/OQxcVtKiFRou4TnyXlTWfhnGLhI67Vda3MZGdi7POiZCZc0o0VkvKDr3akbTEtWEL0w6+m1B1P3YXTD8OPxzNdvh3X4w/Dj+dTLdxuKMMPw4AHUy3bDmhzD8OAJ0M9ya6nAw/DgEdDTbiu1SMP04BXQz2rfuXy+MOghrRNOU8hIvbToLZkrRxB3vMPU46WRL06MhOTG+OehiTdrSQrwxrDkfUF7ZnUU+MR05JE5d1AQdPDEtOOZ1K814JWAyhDnlaETZSSqoMh8661lY6Jc+bzIqOhVLZd/XJDczMTjicDTU+CtjNPQ47ltX5/QuXTK1OvVIaO1qLyY1zzjvXFbsAzMdNRc5+FZd7+02FDUMOQRSYezdOew06jgKVF/p/DpnMro6DEpm5Pu4zwCjOtTodcfqvXD/dDvktGLFZCFa/8c6+Klc1mYlV/8PO/qiVdKwKjr/Ujv5qVzVxC5w/9k7+qlc1rxCqv+xOxSrXMCVR8H/czoks1+67bw1AQo82+F20X0ZEAI5O9HYb+qnHVwC4jvr23j/MiGVAQU89dN2/qwlpgAFPPjGcPPJRfwAzjsmzm/GwUq+AR46OPVxud+9RQPgO94zb7Kvvw0E4DvnUF+o1xYcA3E6w+Vs1U1GJAO+OykbdbNWGhAGpzvc/3rpVEJcBd87H0Fook879AfSOxhdU54ePyoHhDseWlSeihkICuQ62SN0wfYdiAmyO/EneM2PIQgK6Dv8LnbFUCW9CsU7BkZqqh4q1Qp6OwtQYpvyEYgeUjvozHHEphXkHZE77890xq8Zkh3YO/fMc8N8HewcrTsAwG6yryFWHcY7Cbtqq1ElxB2zOxGtXpvqCZMhwjrhwmuz3g0AIsY759p31O823SCVOxCZSZgNBqciXzrpv2qq6/mPI8Y7GqlZoTn+/ySrOxS/a63OAQUlPzsFyXO0/gVaJYI7+uV8zYYKuCXpO/LxfeQHSvkkXTsrsVqd3gGzJtA7Cu19zqJKfyb/OzHkcqrhxaAoQTvbuGKUnQEdKcQ7DRJ92wEGOCokOwYjeuK4CZEq9Dr+JXnoFgseKLs7+hh98NMNRSoeO/oxdeq+EYspkTv2NHTulxVTKe079Ch49HVK0ynuOy4fcsGUxUIqyzvX+HikAP57KvM7FiZ32v8Z5SrlO/IsdvLrwKwrKjrZE3ijbMQ/LP062yhzspHG3ivTO+A4bboRAyksfzoKM3TceR0lLgg78Dxu6mMhxC2sO/A7b+1nSiYs0zoxN2jE/dhCLxw7+2hJ0uHdWi9EO/1qRtLG4mIvUjsAakbTsOZcL0Y7A2pG0prqSS8kOwZpR9JPJdouojvwRGrrnyktL+g79DZy8GhC8C7MOxc+bNUDMywyEzv6RGvu7TY0Mhw7AkRr6yjRMv7mPPqSP92W1Sv+QD37kDvhRNkj/m09/oMY9+HdGv5tPQCCE/mG4jP+iz0ekjjbe8GN/4s86bdlzkzFRP8NPe+lV8lRyaH+8Dz0nE3NPc14/jg995hI0prmHP/sPECcLLk6KRUA+zv4umroBzKs/1c8+qZZ1vwzm/9rPPu0Zd7tNo//fjwArWDW2DqU/348Bapez8g9q/9pPAmlWMi9P8X/TzwOsWLKeUODADE8G89yzYq+JwF/PN/8e9V6wSgBND3j8nvcmsU6AQo+6ep75a7ogQFCPWG9MKUyKh0C0Tz43Xr/Fi8cAi49+d16/wAzGwJ9Pfzbev/sNhwCsz0B5Xz82TodAqs9CeV88HI+yQFPPRHgeuK2QSABwTwV0XTVbsFAA7485TVwuGfFXwOfPekvdMLdyHwDMD7wMXTG9ugfA3I9bO1Av2AiHgNkPPbyfv9PJR4DoDz3633/vj8iAzE9GBh6yrBCJAOtPBwJfMa8wVEEHTzpVlqpZsXHBJ887FlYr47JjwR/PfNdVrY+zcYEiD35YVK5KNHrBJs9+mVNuBLVCQWvPftnSbf82CMFwj37aka14d0+BdU9/WxDscPiWQXSPQNvPqxc5ngFiz0lX0yf0+hZBG09YDRBpa0dDwYZPPEJfvBkIQ8GgTz1AX/2TiUPBto8+Al+9TMqEQYrPfsNfvIYLxMGYj3+E37rAjMWBoI9ARx84e42GgZ5PQkwdcrZOhkFjT0LGXzUcz6lBcc8Fi11tblEKATwOyI1bqfwOiEHnTwRQ2utTyUDCXA8/Sh40DUqBgmIPAIzdMQPLwkJaTwEOHK6BDOwCGk8CUdprvQ1dQhMPAxQYqZ+OSIIBzwTXFWefB2AHm88/NN3zGwggB53PAHMdMRRJbweXTwJwW62OykYHzI8DrRlqDotfB/sOxKjVZhxEU8hIDzx6XzlrBR4IFE88d964voVxiGpPPTwffGQGXIh8Tz17H3weh1xITo9+Ot972UhcCFpPf3he+cfJvYhmT0C2XnfgSrxIYw9BNN31EUvsyFIPQjBbr82M90hLz0JtWa01u58IxU9+5ZGnm7yRiMoPQOZS5th9WwjBD0Om0ybVPcoIzk8GalZobcSbiJtPPT4fvLuNr8imj0IvGu6vDoII4E9DrBirsU+TyMdPRWlV6Vd3nolEz3xlECwYeJDJcc98pNAqq7mrCSnPfSRPaaT6tsj2zz1jjekbfZ0JQ8+Gs9zvoP5eCUdPR/Pcbo/+8kkTDwdxGyxzw0SJh889gp+9RASDSV1PPQDfvynFWElrjz1CX7/kRlgJfk89Qd+/3sdYCVIPfYGfv9lIWAllT34A3//dSaNJeY9+/Z/+3ZCLiWqPRjPc7JFRsMlGz0izG+pk0fxJEo8JLdhoXnRlSchPeyrXKQi1SAngD3tpVeo+tiVJps976BRqab4DifLPSHyetI0/VYmajwb5XnG+/5gJhM8FPF9ymoRWCcgPPgcfPlXyM4oTzzkvGibTMqNKIY86MJsnWvMHiiRPOuxYaC5ztcokD3rwGuf0fkyKUc9HhB62jT9TyiXPB3/fNWRGVAoiDz1GXz8ex1LKa889Bx7+2UhSykMPfUce/zfJRcpdj33FH3+rSqPKb499xl8/QVGHimTPSELesuLSVAooTwq/Hi8T8lEKuU84vp7sUDOQyrFPenwfLPJ9Q8qCj4bG3nevi6pKQc++BF+/a0ydionPvkRfvxgQjgqBz4XFHvZV8jgK0084i5zv0zKZCxxPOpBa8Y9zUIs/jztNXLH7dCwK9c97iR4xnvRTi3LPPJMZcwR1VwtLD31UWHNWNlOLao9+FhbzkjqUC2sPQhTX9CF7l0tGz0NVF7RdfEgLeA8DltX0Z3yMyssPhNFadhE9k4sqjwWRWjXRPqtKzY8Fz5t2XwdnCsLPPMpd/NrIBIsNDzzKXf0TyU6LKE89Sl49bEquSztPPYnefYYLzYtGT33Jnn2VjOlLT89+Sd59e02WS4jPf4wdu+lOgMuQj0HNHPowj5iLT49EDF036NCRS2xPBk2cNWtRVsscDweMHLOkUe+Ky88JS9wyuHdTC3zPfpSYc3G4lctAz7+U2DOseZKLfQ9A1Vfzxkvoy8kPPY3cvADM+cvSDz5NXPw0jvPL0o8Cj9u48I+gi8hPA5Abd1SycP/OT7vx3DhPM17/4E+87ho2SXRSf/APvapXM8j1TP/Dj/3sWPREdnC/tw++6tey+HdsP4EPwSfUsvI4+L+7z4ko0+/Yuay/6A+M6FDsVDJJgGqPu8Afug7zSgBIj/x9n7pANIpAag/9Oh86VfmTwG9P0HPYcI8zSwDwT70NXPFJtEtAyE/9TVzwy/VwwK0P/Y1c8X72B8D1D/4OHLA4d1gA/U//Dxwu8bidAP/Pwo6cbu/5QwD6j8rJXK/kOfyAhE/UBRht73nfwRRPj87XZ8eLjcj7j0B23ndCDI3I/Q9As100JnqUiUWP/2xY6Qw7hIl9j4CsmSmcPKTJHk+CbRlqpkqLSYfPvoCf/0YL10lUj798H7yAjNbJYI+/uZ86uw2WCWtPgHlfOTfOlAlqj4H4XvXxD6TJWs+ENp4x7vd8yYJP/G6aaL+4dommz/1uWmkr+ZuJrw/+r5sp7ruGifbPwvke8dy8lUmPD8T43rKqEO2JhQ+GfN8xuFEHifwPRvmecEd0ZcpLj7r6XuwFdR0KFs+681ypePVFCh3PuzbeKj52EUoGD/u13eq9twZKd0/8dl4seDd4CevP/LVd6177q4plD8OIXracvJRKEs/FRN83Gn3PCgcPiAFe9rsNiYqhz78EX761zosKp4+AhJ+8sQ+Eyp7PgsRfeYP1RQrlj7uF3zDptjnKhU/8iR5x13eZyrQP/YcfMrG4pAq9z/+MXXPseaCKvU/Aix30s7qnCqhPwgrd9aL7QAsej4MRWrUcdWkAPI/9fd+56fYwwAyQPjpfeb22eT/DkD6zHTh4d3F/ypAAcJv28nizv8mQBSyYs/g3SkBhUD++3/jyeInAYtAEvJ94prq3yYMQAThe73W4UcoKkD38X68sOZNKFdA//V/xJvqTyg7QAX8f8wEAAAAAQAEAAEAAwAFAAIAAAAFAAAABAAGAAIABQAJAAQAAwAJAAMACAAKAAUABAAKAAQACQALAAYABQALAAUACgAMAAcABgAMAAYACwAVAA0AFAAWAA4ADQAWAA0AFQAXAA8ADgAXAA4AFgAYABAADwAYAA8AFwAbABIAEQAbABEAGgAcABMAEgAcABIAGwAcABQAEwAdABUAFAAdABQAHAAeABYAFQAeABUAHQAXABYAHgAgABEAGQAgABkAHwAgABoAEQAhABsAGgAhABoAIAAiABwAGwAiABsAIQAjAB0AHAAjABwAIgAkAB4AHQAkAB0AIwAlABcAHgArACcAJgArACYAKgAsACgAJwAsACcAKwAuACoAKQAuACkALQAvACsAKgAvACoALgAyAC4ALQAyAC0AMQA1ADEAMAA1ADAANAA2ADIAMQA2ADEANQA3ADMAMgA3ADIANgA4ADUANAA5ADYANQA5ADUAOAA3ADYAOQABADgANAABADQAOgAAADkAOAAAADgAAQACADcAOQACADkAAAA7ADcAAgABADoAPAA9ADsAAgBAADwAOgBAADoAPwADAAEAPAADADwAQAA9AAIABgAHAD0ABgAHAD4AOwAHADsAPQBBAD4ABwBCAEEABwBEAEAAPwBEAD8AQwAIAAMAQAAIAEAARABFAAcADABFAEIABwBGAEIARQAIAEQAQwBLAEYARQBHAA0ADgAPAEgARwAPAEcADgAQAEkASAAQAEgADwBKAEkAEABPAAgAQwBQAAgATwAJAAgAUABSAAoACQBSAAkAUQBTAAsACgBTAAoAUgBUAAwACwBUAAsAUwBVAEUADABVAAwAVABWAEUAVQBXAEsARQBXAEUAVgBYAEYASwBYAEsAVwBZAEwARgBZAEYAWABdABEAEgAUAF0AEgAUABIAEwAUAE0AXQAUAA0ATgAUAE4ATQBeAEoAEABeABAAGABfAAkAUABfAFAATwBfAFEACQBSAFEAXwBgAFUAVABgAFYAVQBYAFcAVgBYAFYAYAAZAFsAWgBjAFsAGQARAGMAGQARAFwAWwARAFsAYwAYABcAJQBeABgAZABlAFIAXwBmAFMAUgBmAFIAZQBnAFQAUwBnAFMAZgBgAFQAZwBpAGIAYQBpAGEAaABpAFoAYgBpAB8AGQBpABkAWgAlAB4AJABrABgAJQBrAGoAJQBkABgAawBtAGkAaABtAGgAbABuAGkAbQAfAGkAbgBwACAAHwBwAB8AbwAhACAAcAByACUAJAByACQAcQByAGoAJQBrAGoAcgBzAB8AbgBzAG4AbQBzAG8AHwB0AHAAbwB0AG8AcwB1AHAAdAB1ACEAcAB2ACEAdQB3ACIAIQB3ACEAdgB4ACMAIgB4ACIAdwBxACQAIwBxACMAeACFAHoAeQCGAHsAegCGAHoAhQCHAHwAewCHAHsAhgCIAH0AfACIAHwAhwCJAH4AfQCJAH0AiACKAH8AfgCKAH4AiQCAAH8AigCPAIUAeQCPAHkAjgCQAIYAhQCQAIUAjwCRAIcAhgCRAIYAkACSAIgAhwCSAIcAkQCTAIAAigCLAIAAkwCUAIEAjACVAIIAgQCVAIEAlACWAIMAggCWAIIAlQCXAIQAgwCXAIMAlgCYAI0AhACYAIQAlwCZAI0AmACbAJEAkACbAJAAmgCcAJIAkQCcAJEAmwCcAIgAkgCdAIkAiACdAIgAnACeAIoAiQCeAIkAnQCfAJMAigCfAIoAngCgAIsAkwCgAJMAnwChAJ0AnACiAJ4AnQCjAJ8AngAmAJQAjAAmAIwApQAnAJUAlAAnAJQAJgAoAJYAlQAoAJUAJwCmAJcAlgCmAJYAKACnAJgAlwCnAJcApgCnAJkAmAApAKUApAApAKQAqAAqACYApQAqAKUAKQCpAKYAKACpACgALACqAKcApgCqAKYAqQCpACwAqwAtACkAqAAtAKgArACtACwAKwCtACsALwCtAKsALAAwAKwArgAwAK4ArwAtADAAMQAtAKwAMAAzAC8ALgAzAC4AMgCwAC8AMwA0ADAArwA0AK8AsQCzALIANwA6ADQAsQA6ALEAtACzADcAOwA+ALUAOwA6ALcAPwA6ALQAtwBCAD4AQQBCALYAPgBDAD8AtwBDALcAvAC4AEIARgC9ALgARgC5AL4ASAC5AEgASQC6ALkASQC6AEkASgC/ALsAugC/ALoASgBMAL0ARgDBAL0ATADEAE0ATgDEAE4ADQBHAMQADQC/AEoAxQDAAL8AxgDHAEMAvABPAEMAxwDIAMEATADIAEwAWQDJAMIAwQDJAMEAyADLAFwAEQDDAMsAEQDDABEAXQDDAF0ATQBeAMUASgDMAL8AxQDMAMUAXgDMAMYAvwDNAMkAyABaAMoAYQBaAGEAYgBfAE8A0ADSAGUAXwDSAF8A0QDTAGYAZQDTAGUA0gDUAGcAZgDUAGYA0wDVAGAAZwDVAGcA1ADWAFgAYADWAGAA1QDXAFgA1gDYAFkAWADYAFgA1wDZAMgAWQDZAFkA2ADNAMgA2QDbAM8AzgDbAM4A2gDbAGgAYQDbAGEAzwBrAF4AZADcAF4AawDRAF8A0ADXANYA1QDdANsA2gBsAGgA2wBsANsA3QBtAGwA3gDgAHMAbQDgAG0A3wDhAHQAcwDhAHMA4ADhAHUAdADiAHcAdgDiAHYAdQDjAHgAdwDjAHcA4gDkAHEAeADkAHgA4wDfAG0A3gDlAPUAeQDlAHkAegD2AOUAegD3APYAegD3AHoAewB8APcAewB8AOcA5gB8AOYA9wB9AOgA5wB9AOcAfAB+AOkA6AB+AOgAfQB/AOkAfgD4AH8AgACBAOsA6gCCAOwA6wCCAOsAgQCDAO0A7ACDAOwAggCEAO4A7QCEAO0AgwCNAO8A7gCNAO4AhAD+APAA7wD+AO8AjQDxAPAA/gD/APAA8QD/APAA8QACAfMA8gACAfIAAQEDAfMAAgGOAPQA8wCOAPMAAwGOAHkA9QCOAPUA9ACAAPkA+ACLAPoA+QCLAPkAgACLAPsA+gD8APsAiwAEAeoA/QAFAeoABAGBAAUBjACBAOoABQEGAf8A8QAGAfEA/gAIAQIBAQEIAQEBBwEIAQMBAgEJAY4AAwEJAQMBCAEKAXkAjgAKAXkAjgAKAY4ACQELAY8AjgALAY4ACgELAZAAjwAMAfwAiwANAfwADAGMAAQB/QCMAP0ADwGMAAUBBAGZAP4AjQAQAQYB/gAQAf4AmQAQAf8ABgERAQAB/wARAf8AEAETAQsBCgETAQoBEgGaAJAACwGaAAsBEwEUAZsAmgAVAZwAmwAVAZsAFAEWAQwBiwAWAYsAoAAXAQ0BDAEXAQwBFgEOAQ0BFwGMAA8BGAERARABGQEaARUBFAEVAaEAnAAbAaIAnQAbAZ0AoQCjAJ4AogAcAaAAnwAcAZ8AowCkAA8BHQGkABgBDwGlAIwAGAGlABgBpAAeAZkApwAfAZkAHgEgARABmQAgAZkAHwEgARkBEAEhAaIAGwEiAaMAogAiAaIAIQEjAaMAIgEkARwBowAkAaMAIwElAaAAHAElARwBJAEmARYBoAAmAaAAJQEmARcBFgEnAQ4BFwEnARcBJgEfAR4BpwAfAacAKAGoAKQAHQGoAB0BKQEqASgBpwAqAacAqgAqAaoAqQArASgBKgGoACkBLAEtAakAqwAuAakALQGuAKwAqACuAKgALAGuACwBKQGuACkBLwEwAasArQAxAS0BqwAxAasAMAEwAa0ALwAwAS8AMgEzAa0AMAEzAa0AMAGvAC8BNAGvAK4ALwGwADIBLwA1ATABMgE1ATIBsACvADQBNgE3ATUBsACxAK8ANgGxADYBOAE5AbAAMwA5ATMANwA6ATkBNwA6AbIANwA6ATcBsAA6AbAAOQE6AbIAswC0ALEAOAG0ADgBOwE8AToBswA8AbMAOwC2ADwBOwC2ALUAOwC2ALUAPgA+ATsBPQG3ALQAOwG3ADsBPgE/AbYAQgBAAT8BQgC3AD4BPQG4AEABQgBBAbkAugC7AEIBQQG7AEEBugBHAUMBQgFHAUIBuwC8ALcAPQG8AD0BSAFEAbgAvQBJAUQBvQC+AEcASAC5AEYBvgDAALsAvwDAAEcBuwBLAUMBRwFLAUcBwADBAEkBvQDBAEoBSQHCAEoBwQBPAbwASAFPAU4BSAFQAbwATwHHALwAUAFRAcIAyQBRAUwBwgBRAU0BTAFSAU0BUQHLAFsAXADMAMAAxgBWAcAAzABLAcAAVgHHAFABTwFXAVEByQBXAVIBUQFYAVMBUgFYAVIBVwFZAVMBWAFUAVMBWQHKAF0BzwDKAM8AYQBeAccATwFfAccAXgHQAE8AxwDQAMcAXwFgAdkA2ABhAc0A2QBhAdkAYAHNAFcByQBiAVcBzQBjAVcBYgFkAVgBVwFkAVcBYwFlAVkBWAFlAVgBZAFaAVQBWQFaAVkBZQHaAFwBWwHaAFsBZwHOAFwB2gDMAF4A3ABqAdAAXwFqAV8BaQFsAWEBYAFsAWABawFsAc0AYQFjAWIBzQBjAc0AbAFtAWcBZgHaAGcBbQFuAd0A2gBwAcwA3ABwAdwAbwFyAdIA0QByAdEAcQFzAdMA0gBzAdIAcgF0AdQA0wB0AdMAcwF1AdUA1AB1AdQAdAF2AdcA1QB2AdUAdQF3AdgA1wB3AdcAdgFrAWAB2ABrAdgAdwF4AdoAbQHdANoAbgHdANoAeAHeAGwA3QDeAN0AeQF6AXIAcQBrAHIAegFvAdwAawBvAWsAewF8AXkB3QB9Ad4AeQF9AXkBfAHkAHoBcQB+AXoB5AB/AWsAegF/AXoBfgGBAeAA3wCBAd8AgAGCAeEA4ACCAeAAgQGEAeMA4gCEAeIAgwGFAeQA4wCFAeMAhAHrAJAB6gDtAIcBhgHtAIYB7ADuAIgBhwHuAIcB7QDvAIkBiAHvAIgB7gCRAfAA8QCLAZgB8gCLAfIA8wCLAYoBmAGMAYsB8wCMAfMA9ACMAfQA9QCMAfUA5QCNAekAfwD5AI0BfwD5AH8A+ACZAfoA+wCZAfsA/ADqAJABjwHqAI8B/QD/AJEB8QAAAZIBkQEAAZEB/wAAAZMBkgGbAZMBAAGVAZQBkwGVAZMBmwGcAZQBlQGcAZQBlQGdAZcBlgEBAZgBlwEBAZcBnQEBAfIAmAGaAZkB/ACgAZUBmwGgAZsBnwGgAZwBlQGhAZwBoAEHAQEBnQEHAZ0BogGjAQgBBwGkAQkBCAGkAQgBowGkAQoBCQGlAfwADQGlAQ0BDgGlAZoB/AAPAf0AngEPAZ4BpgGnAZsBAAGnAQABEQGoAZ8BmwGoAZsBpwGoAaABnwGpAaEBoAGpAaABqAESAQoBpAGqAZoAEwGrARQBmgCrAZoAqgGtAREBGQGuAacBEQGuAREBrQGuAagBpwEaARQBqwGvAaEAFQGvARUBGgGwARsBoQCwAaEArwEdAQ8BpgGxASABHwGyAa0BGQGyARkBIAEhARsBsAGzASQBIwGzASMBIgElASQBswG0AawBDgG0AQ4BJwG2AR8BKAG2ASgBtQG2AbEBHwG3ASYBJQG3ASUBswG4AScBJgEpAR0BuQErASoBqQArAakALgErAbUBKAEvASkBuQEvAbkBugG7AS4BLQG7AS0BMQG7ATEBMAG7ATABMwE2ATQBLwE2AS8BugE1ATMBMAG8ATUBNwG9AbwBNwG9ATcBOgG+Ab0BOgG+AToBPAG/Ab4BPAG/ATwBtgDDAb8BtgDDAbYAPwHEAcMBPwHEAT8BQAHFAcQBQAFDAcABQgFDAcEBwAHGAcIBwQHGAcEBQwHFAUABuABFAcUBuABFAbgARAFBAUYBuQDHAUUBRAHHAUQBSQFKAccBSQHKAckBRwDKAUcAvgDKAb4ARgHLAcYBQwHLAUMBSwFMAcgBSgFMAUoBwgDOAc0BwwDOAcMATQDPAc4BTQDPAU0AxADPAcQARwDPAUcAyQHQAU4BSAFPAU4B0AHMAU0BUgHMAVIBUwHTAVUBygDTAcoAWgDUAdMBWgDUAVoAWwDVAdQBWwDVAVsAywDNAdUBywDNAcsAwwDWAcsBSwHWAUsBVgHXAdEBVAFcAdwBWwHdAVwBzgDSAd0BzgDSAc4AzwDSAc8AXQHSAcoAVQHSAV0BygBWAcwAaAFpAV4BTwFpAV8BXgHeAVoBZQHeAWUBZAHfAdcBVAHfAVQBWgHfAdEB1wHgAdgB0QHgAdEB3wHhAdkB2AHhAdgB4AFmAdsB2gFmAdoB4wFbAWYBZwFbAdsBZgFwAWgBzABwAWgBzABwAWgBzABWAWgBcAFpAU8B5AFxAdEA0ABxAdAAagHfAVoB3gHlAeMB4gFmAeMB5QHmAXIBcQHnAXMBcgHnAXIB5gHoAXQBcwHoAXMB5wHpAXUBdAHpAXQB6AHqAXYBdQHqAXUB6QHrAXcBdgHrAXYB6gFrAXcB6wHsAWYB5QHtAW0BZgHtAWYB7AHuAXgBbQHuAW0B7QHuAd0AeAF/AXsBawBvAXsBfwHuAe0B7wF8Ad0A7gF9Ad8A3gB+AeQAhQHwAW8BfwGAAd8AfQHxAYEBgAHyAYIBgQHyAYEB8QHyAeEAggHzAXUA4QDzAeEA8gH0AeIAdQD0AXUA8wH0AYMB4gD1AYQBgwH1AYMB9AGFAYQB9QEEApAB6wAEAvYBkAGGAQQC6wCGAesA7AD4AYkB7wD4Ae8A8AAFAvgB8AAFAvAAkQGRAfoBBQKSAfoBkQGTAfwB+wGTAfsBkgEGApQBlQEOAg0ClgEOApYBlwGKAQ4ClwGKAZcBmAH/AfkA+gCZAf8B+gCZAQECAAKZAQAC/wEPApkBmgH9AAMCAgL9AAICngH9AI8BAwKcAQYClQESAgcCBgISAgYCnAETAggCBwITAgcCEgIUAggCEwIJAggCFAIWAgsCCgIXAgwCCwIXAgsCFgIXApYBDQIXAg0CDAIXAp0BlgGaARACDwIRAhACmgGeAQICGAIZAhICnAEZApwBoQEaAhMCEgIaAhICGQIaAhQCEwIVAgkCFAIVAhQCGgIcAhcCFgIcAhYCGwKiAZ0BFwKiARcCHAIeAgcBogEeAqIBHQKjAQcBHgIfAqQBowEgAhECmgEgApoBpQGmAZ4BGAKpAagBIwIkAqEBqQElAhkCoQElAqEBJAImAhoCGQImAhkCJQISAaQBHwISAaMBHwISAaMBJwKsAaUBDgGsASACpQEoAiECIAIoAiACrAGmASICKQIrAq4BrQErAq0BKgIsAqgBrgEsAq4BKwItAqgBLAItAiMCqAEdAaYBKQIdASkCLwKyASABsQGyASoCrQEwAisCKgIwAioCsgExAiIBIQGzASIBMQK0ASgCrAEyAi4CKAIyAigCtAEdAS8CMwI0ArEBtgE1ArEBNAK4ASYBtwG0AScBuAEyArQBNgK5AR0BMwK5ATMCLwK5AS8CNwK1ASsBOAI6ArgBtwE6ArcBOQI7ArQBuAE7ArgBOgI7AjYCtAEyAjYCOwI8AjgCKwE8AisBLgE2AboBPQI2AT0CPgI2AT4CPwI4ATYBPwI4AT8CQAI4AUACQQI7ATgBQQI7AUECQgLCAUQCQwLCAUMCwQFHAj0BOwFHAjsBQgLAAUEBQgHGAUYCwgFIAkYCxgFIAT0BRwJIAUcCSQJKAkgCxgFKAsYBywFIAUkCSwJMAsgBTAFMAkwBTQHMAUwCTQHQAUgBSwLQAUsCTgJPAswBUwFPAlMBVAFQAk8CVAHRAVACVAFTAssB1gFVAtEB2AFVAlEC0QFWAlUC2AFWAtgB2QFWAlICUQJWAlECVQLcAVwC2wHcAdsBWwHdAdwBXAHkAU8B0AHkAdABVALhAVYC2QFdAlcCVgJdAlYC4QFdAlgCVwJeAlkCWAJeAlgCXQJfAloCWQJfAlkCXgLiAVsCWgLiAVoCXwLaAeIB4wHaAVsC4gFgAlYBcAFTAtYBVgFiAt8B3gFjAuAB3wFjAt8BYgJkAuEB4AFkAuABYwJlAl0C4QFlAuEBZAJmAl0CZQJnAl4CXQJnAl0CZgJoAl8CXgJoAl4CZwJpAl8CaALiAV8CaQJqAmACcAFqAlYBYAJtAnEBagFtAmoBbALmAXEBbQJuAmsB6wFvAmwBawFvAmsBbgJwAmMBbAFwAmwBbwJxAmMBcAJxAmQBYwFyAmQBcQJzAt4BZAFzAmQBcgJ0AmIC3gF0At4BcwJ1AmMCYgJ1AmICdAJ2AmQCYwJ2AmMCdQJmAmUCZAJmAmQCdgJ3AuIBaQJ3AmkCaAJ4AuUB4gF4AuIBdwJ5AuUBeAJ6AuwB5QF6AuUBeQLvAe0B7AHvAewBegJwAW8B8AF9Am0CbAJ9AmwCfAJ+Am8CbgJ/AnACbwJ/Am8CfgJ/AnECcALvAXoCgAJ8Ae4BggKDAn0BfAGEAoABfQGEAn0BgwKEAvEBgAGFAoUB9QGGAn4BhQGGAoUBhQKHAn8BfgGJAoQCgwKJAoMCiAKKAoUC9QGLAoYChQKLAoUCigIDAqECAgKMAgMCjwH2AYwCjwH2AY8BkAGRAvwBkwGRApMBlAGRApQBBgKSApECBgIHApICBgIHApMCkgKUAgcCCAKUApMCBwKiAggCCQKVAqgCCgKVAgoCCwKWApUCCwKWAgsCDAKWAgwCDQKWAg0CDgKgAgECmQGgApkBDwIQAqACDwKpAhACEQKrAqMCogKrAqICCQKsAqQCowKsAqMCqwKtAqUCpAKtAqQCrAKuAqYCpQKuAqUCrQKvAqcCpgKvAqYCrgKwAqgCpwKwAqcCrwKwAgoCqAIbAhYCCgIbAgoCsAIYAgICqgKyAhUCGgKyAgkCFQKzAqsCCQKzAgkCsgK0AqwCqwK0AqsCswK1Aq0CrAK1AqwCtAK2Aq4CrQK2Aq0CtQK3Aq8CrgK3Aq4CtgK4ArACrwK4Aq8CtwIbArACuAK5AqIBHAK5Ah0CogG6Ah4CHQK6Ah0CuQK7AqMBHgK7Ah4CugIhAhECIAKxAhECIQIiAqYBGAIiAhgCqgIiAqoCKQK8AqkBIwK8AiQCIwK8AiQCqQElAiQCvAK9ArICGgK9AhoCJgInAqMBuwK+AhIBJwK/AhMBEgG/AhIBvgLAAqoBEwHAAhMBvwLBAqsBqgHBAqoBwAIuArECIQIuAiECKALCAiwCKwItAiwCwgK8AiQCIwK8AiMCLQLDAhoBqwHDAqsBwQLEAq8BGgHEAhoBwwLFArABrwHFAq8BxAIwArIBsQEwArEBNQIwAsICKwLGAiEBsAHGArABxQLHAjECIQHHAiEBxgLIArMBMQLIAjECxwI1AjQCtgE1ArYByQLKArcBswHKArMByALMAskCtgHMArYBtQHMArUBOALMAjgCywI5ArcBygLNAjoCOQI7AjoCzQLOAjICOwLQAssCOALQAjgCPALQAjwCLgHRAjsCzQI9AroBuQE9ArkBNwI9AjcCzwI9As8C0gLUAtACLgHUAi4BuwHUArsBMwHUAjMB0wI/Aj4CPQI/Aj0C0gLVAtMCMwHVAjMBNQHVAjUBvAHWAtUCvAHWArwBvQHXAkICQQLXAkECQALYAtYCvQHYAr0BvgHZAtgCvgHZAr4BvwHaAkUCwAHaAsABwQFDAtoCwQFGAkQCwgHbAkQCRgLcAkcCQgLcAkIC1wLdAtkCvwHdAr8BwwHeAt0CwwHeAsMBxAHfAt4CxAHfAsQBxQFFAuACQQFFAkEBwAFIAtsCRgLhAt8CxQHhAsUBRQHgAuICRgHgAkYBQQFLAkkCRwJLAkcC3ALjAuECRQHjAkUBxwHkAuMCxwHkAscBSgHlAuQCSgHlAkoByAHnAuYCyQHnAskBygHnAsoBRgHnAkYB4gLoAuUCyAHoAsgBTAJNAugCTAJNAkwCzAHrAuoCzQHrAs0BzgHsAusCzgHsAs4BzwHsAs8ByQHsAskB5gJKAssB7QLuAk4CSwJUAtABTgJUAk4C7gLpAk0CzAHpAswBTwLpAk8CUALvAukCUALvAlAC0QFRAu8C0QHyAvEC0gHyAtIBVQHzAvICVQHzAlUB0wH0AvMC0wH0AtMB1AH1AvQC1AH1AtQB1QHqAvUC1QHqAtUBzQFTAu0CywH2AkoC7QL2Au0CUwLwAlICVgLwAlYCVwLwAlcCWAL3AvACWAL3AlgCWQL4AlsC2gH5AvgC2gH5AtoB2wH5AtsBXAL6AvkCXAL6AlwC3AH7AvoC3AH7AtwB3QHxAvsC3QHxAt0B0gH8AtABVAL8AtABVAJhAuQBVAJhAlQC/AJTAlYBagJrAmkB5AFrAuQBYQJqAnABewL9AlMCagL+AmkBawJ8AmoBaQF8AmkB/gJ8AmwCagH/AnICcQIAA3MCcgIAA3IC/wIBA3QCcwIBA3MCAAMCA3UCdAICA3QCAQN2AnUCAgMDA3cCaAIEA3gCdwIEA3cCAwMEA3kCeAIEA3oCeQIFA3AB8AF7AnABBQMGA+YBbQIGA20CfQIHA+cB5gEHA+YBBgMIA+gB5wEIA+cBBwMJA+kB6AEJA+gBCAMKA+oB6QEKA+kBCQMLA+sB6gELA+oBCgMMA24C6wEMA+sBCwN+Am4CDAP/AnECfwKAAnoCBAMNA+8BgAINA+4B7wGBAvABfwGBAn8BhwKBAgUD8AGCAu4BDQMOA3wBggKIAoMCfAGIAnwBDgOLAn4BhgIPA4cCfgEPA34BiwIQA/EBhAIQA4QCiQIRA/IB8QERA/EBEAMSA/MB8gESA/IBEQMTA/QB8wETA/MBEgMUA/UB9AEUA/QBEwOKAvUBFAOMAqECAwIWA5QCCAIWAwgCogIhAxYDogIhA6ICowIiAyEDowIiA6MCpAIjAyIDpAIjA6QCpQIkAyMDpQIkA6UCpgIlAyQDpgIlA6YCpwIeAyUDpwIeA6cCqAKVAh4DqAKpAqACEAICAqECIAMCAiADqgKxAiYDqQKxAqkCEQIqA7MCsgIqA7ICKQMrA7QCswIrA7MCKgO1ArQCKwMsAxsCuAItAxwCGwItAxsCLAO5AhwCLQMvAyUCvAIwAyYCJQIwAyUCLwO9AiYCMAO9AikDsgIxAyoDKQMxAykDvQIuAigDsQIzAzIDLgIvAikCLgMvAi4DNAM1AzMDLgI1Ay4CMgI2AzUDMgLPAjcCLwLPAi8CNAM4AzYDMgI4AzICzgI5A84COwI5AzsC0QLSAs8CNwPSAjcDOgM8AzkD0QI8A9ECOwM9A84COQM9AzkDPAM+AzgDzgI+A84CPQNBA9oCQwJBA0MCRAJBA0ADPwNBAz8D2gLbAkEDRALbAkIDQQNEA0ID2wLcAtcCQwPcAkMDRQNGA0QD2wJGA9sCSAJLAtwCRQNHA0YDSAJHA0gCSgLuAksCSANJA+kC7wJLA0oC9gJMA/cCWQJMA1kCWgJNA0wDWgJNA1oCWwL4Ak0DWwL8AlQC7gL8Au4CTgNLA/YCUwJQA1MC/QJhAvwCUQP+AmsCYQJSA3YCAgNTA2YCdgJTA3YCUgNUA2cCZgJUA2YCUwNVA2gCZwJVA2cCVAMDA2gCVQNqAnsCBQNZA1QDUwNZA1MDWANaA2oCBQMGA30CWwNdA38CfgJdA34CXANfA4ACBANfAwQDXgNgA4ICDQNgAw4DggKBAocCDwNiAwUDgQJiA4ECYQMOA2ADYwMQA4kCZQNnA4sCigJnA4oCZgNoAyADoQIVA2gDoQIVA6ECjAKGA6ACqQImA4YDqQInA6oCIAMoAyYDsQKIAyoDMQOJAysDKgOJAyoDiAOKA7UCKwOKAysDiQOLA7YCtQKLA7UCigOMA7cCtgKMA7YCiwONA7gCtwKNA7cCjAOOAywDuAKOA7gCjQOPAy0DLAOPAywDjgOQA7kCLQOQAy0DjwORA7oCuQKRA7kCkAOSA7sCugKSA7oCkQOTA7sCkgMuAykCqgIuA6oCJwMuAycDlAOWAy8DvAKWA7wClQOXAzADLwOXAy8DlgOYA70CMAOYAzADlwMxA70CmAOZA4kDiAOZA4gDMQOTAycCuwKaA74CJwKaAycCkwObA78CvgKbA74CmgOcA8ACvwKcA78CmwOdA8ECwAKdA8ACnAMyAygDLgIzAzIDLgIzAzIDLgIzA4cDKAMzAygDMgOfAy0CwgKfA8ICngOVA7wCLQKVAy0CnwOdA8MCwQKgA8MCnQOhA8QCwwKhA8MCoAOiA8UCxAKiA8QCoQOjAzQDLgOjAy4DlAOlAzACNQKlAzUCpAOmA54DwgKmA8ICMAKmAzACpQOnA8YCxQKnA8UCogOnA6IDoQOnA6IDoQOoA8cCxgKoA8YCpwOpA8gCxwKpA8cCqAOkAzUCyQKkA8kCqgOrA8oCyAKrA8gCqQM3A88CNAM3AzQDowOsA6oDyQKsA8kCzAKsA8wCywKtAzkCygKtA8oCqwOuA80COQKuAzkCrQM4AzUDNgOvA6wDywKvA8sC0AKwA9ECzQKwA80CrgOyA68D0AKyA9AC1AKyA9QC0wKyA9MCsQM7A9ECsAOzAzwDOwM9AzwDswOzAzsDtAM+Az0DswO1Az8C0gK1A9ICOgO2A7ED0wK2A9MC1QK4A7MDtwO5Az4DswO5A7MDuAO6A0ACPwK6Az8CtQO7A7YD1QK7A9UC1gJCA7kDuANCA7gDvANCA0ADQQNCA7wDQAO6A9cCQAK6A0MD1wK7A9YC2AK9A7sD2AK9A9gC2QI/A74D2gK/A0IDRAPBA70D2QK+A8IDRQK+A0UC2gK/A0QD2wK/A0QD2wLDA0UDQwPDA0MDwAPBA9kC3QLEA8ED3QLEA90C3gLFA8QD3gLFA94C3wLCA8YD4ALCA+ACRQJGA78DRAPHA8UD3wLHA98C4QLJA8gD4gLGA8kD4gLGA+IC4ALKA0UDwwPKA0sCRQPLA8cD4QLLA+EC4wLMA8sD4wLMA+MC5ALNA8wD5ALNA+QC5QLIA84D5gLIA+YC5wLIA+cC4gLPA0YDRwPQA80D5QLQA+UC6ALRA9AD6ALRA+gCTQLSA9EDTQLSA00C6QLUA9MD6gLUA+oC6wLVA9QD6wLVA+sC7ALVA+wC5gLVA+YCzgPPA0cDSgLPA0cDSgLKA0gDSwLWA9ID6QLWA+kCSQPWA0kD7wLXA9YD7wLXA+8CUQLYA9cDUQLYA1ECUgJKA9gDUgJKA1IC8ALcA9sD8QLcA/EC8gLdA9wD8gLdA/IC8wLeA90D8wLeA/MC9ALfA94D9ALgA98D9ALgA/QC9QLTA+AD9QLTA/UC6gJLA0cDSgLPA0cDSwPZA0oD8ALZA/AC9wLhA9kD9wLhA/cCTAPiA+EDTAPiA0wDTQPjA+IDTQPjA00D+ALkA+MD+ALkA/gC+QLlA+QD+QLlA/kC+gLaA+UD+gLaA/oC+wLbA9oD+wLbA/sC8QJIA04D7gJPA/wCTgNPA04DSANLA1MCUANQA/0CagJQA2oCVgNPA1ED/ALmA2ECUQNXA/4CYQJXA2EC5gNWA2oCWgPnA3wC/gLnA/4CVwNbA30CfAJbA3wC5wPoA/8CfwLpAwAD/wLpA/8C6APqAwEDAAPqAwAD6QPrAwIDAQPrAwED6gPsA1IDAgPsAwID6wNYA1MDUgNYA1ID7APtA1UDVAPtA1QDWQPuAwMDVQPuA1UD7QNeAwQDAwNeAwMD7gNaAwUDYgPvAwYDWwPwAwcDBgPwAwYD7wPxAwgDBwPxAwcD8APyAwkDCAPyAwgD8QPzAwoDCQPzAwkD8gP0AwoD8wP1AwsDCgP1AwoD9AP2AwwDCwP2AwsD9QNcA34CDANcAwwD9gNdA+gDfwL3Aw0DgAL3A4ACXwNjA2ADDQNjAw0D9wP4A4ECDwNhA4EC+AP5Aw4DYwP6A4gCDgP6Aw4D+QP6A4kCiAJkAw8DiwJkA4sCZwNkA/gDDwNlA4kC+gP7AxADZQP8AxEDEAP8AxAD+wP9AxIDEQP9AxED/AP+AxMDEgP+AxID/QP/AxQDEwP/AxMD/gNmA4oCFANmAxQD/wMBBIYDJgOHAwIEJgOHAyYDKAOKA4kDmQMFBJIDkQOUAycDBAQHBJcDlgMIBJgDlwMIBJcDBwQJBDEDmAMJBJgDCASZAzEDCQQLBIoDmQMLBJkDCgQMBIsDigMMBIoDCwQNBIwDiwMNBIsDDAQOBI0DjAMOBIwDDQQPBI4DjQMPBI0DDgQQBI8DjgMQBI4DDwQRBJADjwMRBI8DEAQSBJEDkAMSBJADEQQSBAUEkQMTBJMDkgMTBJIDBQQTBAUEEgQUBJoDkwMUBJMDEwQVBJsDmgMVBJoDFAQWBJwDmwMWBJsDFQQzAwMEhwMYBJ8DngMYBJ4DFwQZBJUDnwMZBJ8DGAQZBJYDlQMaBJYDGQQbBJYDGgQcBAcElgMcBJYDGwQdBAgEBwQdBAcEHAQeBAkECAQeBAgEHQQfBJkDCQQfBAkEHgQfBAoEmQMgBAsECgQgBAoEHwQiBBIEEQQiBBEEIQQjBBMEEgQjBBIEIgQkBBQEEwQkBBMEIwQlBBUEFAQlBBQEJAQmBBYEFQQmBBUEJQQmBBYEnAMWBJwDJgQnBJ0DnAMnBJwDFgQoBKADnQMoBJ0DJwQpBKEDoAMpBKADKAQrBKUDpAMsBKYDpQMsBKUDKwQsBBcEngMsBJ4DpgMtBBgEFwQtBBcELAQuBBkEGAQuBBgELQQvBBoEGQQvBBkELgQvBBsEGgQwBBYEJgQxBCcEFgQxBBYEMAQyBCgEJwQyBCcEMQQzBCkEKAQzBCgEMgQzBKIDoQMzBKEDKQQ0BKcDogM0BKIDMwQ1BKgDpwM1BKcDNAQ2BCoEMwM2BDMDNQM4BKQDqgM4BKoDNwQ5BCsEpAM5BKQDOAQ6BCsEOQQ6BCwEKwQ7BCwEOgQtBCwEOwQ8BDMEMgQ9BDQEMwQ9BDMEPAQ+BDUENAQ+BDQEPQQ1BKkDqAM/BKkDNQSrA6kDPwRABDYENQNDBKoDrANDBKwDQgRDBDcEqgNEBDgENwREBDcEQwRFBDkEOARFBDgERARFBDoEOQRHBD4EPQRHBD0ERgRHBDUEPgRIBD8ENQRIBDUERwRJBD8ESARKBKsDPwRKBD8ESQRKBK0DqwNLBK4DrQNLBK0DSgRMBEAENQNMBDUDOANCBKwDrwNCBK8DTQRPBEMEQgRPBEIETgREBEMETwRQBEoESQRQBEkESARRBLADrgNRBK4DSwQ6AzcDQQRTBE0ErwNTBK8DsgNTBLIDsQNTBLEDUgRUBEIETQRUBE0EUwRVBE4EQgRVBEIEVARWBE8ETgRWBE4EVQRXBFAESARXBFAESARXBEoEUARYBEsESgRYBEoEVwRZBEsEWAS0AzsDsAO0A7ADUQS0A1EESwS0A0sEWQRaBEwEOANaBDgDPgNVBFQEUwRVBFMEWwRcBLQDWQRcBFkEWAS3A7MDtANdBFoEPgNeBLUDOgNfBFIEsQNfBLEDtgNgBFMEUgRgBFIEXwRhBFsEUwRhBFMEYARiBFUEWwRiBFsEYQRjBFgEVwRjBFgEVwRkBFwEWARkBFgEYwRkBLQDXAS4A7MDtwO4A7MDtwO4A7cDtAO4A7QDZARlBF0EPgNlBD4DuQNmBGUEuQNnBLoDtQNnBLUDXgRoBF8EtgNoBLYDuwNpBGAEXwRpBF8EaARqBGEEYARqBGAEaQRrBGIEYQRrBGEEagRtBGQEYwRtBGMEbAS8A7gDZAS8A2QEbQRuBLgDvANuBLgDvANvBGYEuQNvBLkDQgNrBGoEaQRtBGwEcgS8A20EPwO8Az8DQAPAA0MDugPAA7oDZwRzBGgEuwNzBLsDvQNzBGkEaAR0BHMEvQN0BGkEcwR1BGsEaQR1BGkEdAR2BGsEdQR3BGsEdgR6BGwEcQR6BHEEeQR6BHIEbAR7BG0EcgR7BHIEegR8BD8DbQR8BHsEvgN8BL4DPwN8BG0EewS/A28EQgO/A3AEbwR9BHQEvQN9BL0DwQN9BHUEdAR+BHcEdgR+BHYEdQSCBHoEeQSCBHkEgQS+A4IEwgO+A3sEegS+A3oEggR9BMEDxAODBH0ExAODBMQDxQODBH4EdQSDBHUEfQSDBHcEfgSEBH8EdwSEBHcEgwSFBH8EhASJBHgEgASJBIAEiASKBHkEeASKBHgEiQSLBIoExgOLBIEEeQSLBHkEigTCA4sExgPCA4IEgQTCA4EEiwSMBMUDxwOMBIQEgwSMBIMExQOEBIwExwONBIQExwONBIYEhQSNBIUEhASOBIYEjQSTBIgEhwSTBIcEkgSUBJMEyAOUBMgDyQOUBIkEiASUBIgEkwTGA5QEyQPGA4oEiQTGA4kElASVBMoDwwPLA40ExwONBMsDzAOWBI0EzAOWBMwDzQOWBI4EjQSXBJYEzQOXBI4ElgSYBI8EjgSYBI4ElwSZBI8EmASgBJAEnwShBJEEkAShBJAEoASiBKEEzgOiBIcEkQSiBJEEoQSiBJIEhwTIA6IEzgPIA5MEkgTIA5IEogTQA5cEzQPQA5gElwSjBJkEmASjBJgE0AOkBKME0AOkBNAD0QOkBJoEmQSkBJkEowSlBKQE0QOlBNED0gOlBJsEmgSlBJoEpASmBJwEmwSmBJsEpQS1BJ0EtAS2BLUE0wO2BJ4EnQS2BJ0EtQS3BLYE0wO3BNMD1AO3BJ8EngS3BJ4EtgS3BKAEnwTVA7cE1APVA6EEoATVA6AEtwTVA84DoQTWA6YEpQTWA6UE0gO5BJwEpgS5BKYE1gO6BLkE1gO6BNYD1wO6BKcEnAS6BJwEuQS7BLoE1wO7BNcD2AO7BKgEpwS7BKcEugS8BLsE2AO8BNgDSgO8BKkEqAS8BKgEuwS9BLwESgO9BEoD2QO9BKoEqQS9BKkEvAS+BKsEqgS+BKoEvQS/BKwEqwS/BKsEvgTABK0ErATABKwEvwTBBK4ErQTBBK0EwATCBK8ErgTCBK4EwQTDBLAErwTDBK8EwgTEBMME2gPEBNoD2wPEBLEEsATEBLAEwwTFBMQE2wPFBLEExATGBMUE2wPGBNsD3APGBLIEsQTGBLEExQTHBMYE3APHBNwD3QPHBLMEsgTHBLIExgTIBMcE3QPIBN0D3gPIBLQEswTIBLMExwTIBN4D3wPgA8gE3wPgA7QEyATgA7UEtATgA9MDtQTJBM8DSwO4BM8DyQRIA8oDygThA70E2QPhA74EvQTiA78EvgTiA74E4QPjA8AEvwTjA78E4gPkA8EEwATkA8AE4wPlA8IEwQTlA8EE5APaA8MEwgTaA8IE5QPLBMkESwNPA0gDzATNBEsDUAPmA1EDTwNQA1YDWgPPBFADWgPnA1cD0ATRBO8DWwPSBPAD7wPSBO8D0QTxA/AD0gTTBPUD9APTBPQD8wPUBPYD9QPUBPUD0wRcA/YD1ATWBOwD6wPWBOsD1QTXBFgD7APXBOwD1gTYBFkDWAPYBFgD1wTZBO0DWQPZBFkD2ATaBF8DXgP3A18D2gTbBGIDYQPbBGED+APcBFoDYgPeBPcD2gTeBNoE3QTfBNsE+AP6A/kD4AThBPsDZQP8A/sD4QTiBGYD/wNnA2YD4gT8A+EE5ATlBOIE/wMPBQ4FIAPmBA8FIAPmBCADaAMABAEEJgMCBAAEJgMRBScDIAMRBSADDgURBRAFJwMRBQ4FEAUDBAIEhwMQBQQEJwMGBJQDBAQGBAQEEAUSBQwECwQTBQ0EDAQTBQwEEgUUBQ4EDQQUBQ0EEwUVBQ8EDgQVBQ4EFAUWBRAEDwQWBQ8EFQUhBBEEEAQhBBAEFgUqBAMEMwMXBQMEKgQgBBIFCwQXBTMDKgQXBTMDKgQYBaMDlAMYBZQDBgQvBBwEGwQZBRwELwQaBR0EHAQaBRwEGQUbBR4EHQQbBR0EGgUcBR8EHgQcBR4EGwUdBSAEHwQdBR8EHAUeBRIFIAQeBSAEHQUfBRMFEgUfBRIFHgUgBRQFEwUgBRMFHwUhBRUFFAUhBRQFIAUiBRYFFQUiBRUFIQUjBSEEFgUjBRYFIgUkBSIEIQQkBSEEIwUlBSMEIgQlBSIEJAUmBSQEIwQmBSMEJQUnBSUEJAQnBSQEJgUwBCYEJQQwBCUEJwU2BBcFKgRBBDcDowNBBKMDGAVFBDsEOgQoBTsERQQpBS0EOwQpBTsEKAUqBS4ELQQqBS0EKQUrBS8ELgQrBS4EKgUsBRkFLwQsBS8EKwUtBRoFGQUtBRkFLAUuBRsFGgUuBRoFLQUvBRwFGwUvBRsFLgUwBR0FHAUwBRwFLwUxBR4FHQUxBR0FMAUyBR8FHgUyBR4FMQUzBSAFHwUzBR8FMgU0BSEFIAU0BSAFMwU1BSIFIQU1BSEFNAU2BSMFIgU2BSIFNQU3BSQFIwU3BSMFNgU4BSUFJAU4BSQFNwU5BSYFJQU5BSUFOAU6BScFJgU6BSYFOQU7BTAEJwU7BScFOgU8BTEEMAQ8BTAEOwU9BTIEMQQ9BTEEPAU+BTwEMgQ+BTIEPQVGBD0EPARGBDwEPgU/BTYEQAQ/BUAETARBBToDQQRBBUEEQAVCBUQETwRCBU8EVgRDBUUERARDBUQEQgVEBSgFRQREBUUEQwVFBSkFKAVFBSgFRAVGBSoFKQVGBSkFRQVHBSsFKgVHBSoFRgVIBSwFKwVIBSsFRwVJBS0FLAVJBSwFSAVKBS4FLQVKBS0FSQVLBS8FLgVLBS4FSgVMBTAFLwVMBS8FSwVNBTEFMAVNBTAFTAVOBTIFMQVOBTEFTQVPBTMFMgVPBTIFTgVQBTQFMwVQBTMFTwVRBTUFNAVRBTQFUAVSBTYFNQVSBTUFUQVTBTcFNgVTBTYFUgVUBTgFNwVUBTcFUwVVBTkFOAVVBTgFVAVWBToFOQVWBTkFVQVXBTsFOgVXBToFVgVYBTwFOwVYBTsFVwVZBT0FPAVZBTwFWAVaBT4FPQVaBT0FWQVbBUYEPgVbBT4FWgVcBUcERgRcBUYEWwVdBUgERwRdBUcEXAVdBVAESARXBFAEXQVdBD8FTARdBEwEWgReBV4EOgNeBToDQQVfBVYEVQRfBVUEYgRgBUIFVgRgBVYEXwVhBUMFQgVhBUIFYAViBUQFQwViBUMFYQVjBUUFRAVjBUQFYgVkBUYFRQVkBUUFYwVlBUcFRgVlBUYFZAVmBUgFRwVmBUcFZQVnBUkFSAVnBUgFZgVoBUoFSQVoBUkFZwVpBUsFSgVpBUoFaAVqBUwFSwVqBUsFaQVrBU0FTAVrBUwFagVsBU4FTQVsBU0FawVtBU8FTgVtBU4FbAVuBVAFTwVuBU8FbQVvBVEFUAVvBVAFbgVwBVIFUQVwBVEFbwVxBVMFUgVxBVIFcAVyBVQFUwVyBVMFcQVzBVUFVAVzBVQFcgV0BVYFVQV0BVUFcwV1BVcFVgV1BVYFdAV2BVgFVwV2BVcFdQV3BVkFWAV3BVgFdgV4BVoFWQV4BVkFdwV5BVsFWgV5BVoFeAV6BVwFWwV6BVsFeQV7BV0FXAV7BVwFegV8BVcEXQV8BV0FewV8BVgEVwRjBFgEfAV9BWcEXgR9BV4EXgV+BV8FYgR+BWIEawR/BWAFXwV/BV8FfgWABWEFYAWABWAFfwWBBWIFYQWBBWEFgAWCBWMFYgWCBWIFgQWDBWQFYwWDBWMFggWEBWUFZAWEBWQFgwWFBWYFZQWFBWUFhAWGBWcFZgWGBWYFhQWHBWgFZwWHBWcFhgWIBWkFaAWIBWgFhwWJBWoFaQWJBWkFiAWKBWsFagWKBWoFiQWLBWwFawWLBWsFigWMBW0FbAWMBWwFiwWNBW4FbQWNBW0FjAWOBW8FbgWOBW4FjQWPBXAFbwWPBW8FjgWQBXEFcAWQBXAFjwWRBXIFcQWRBXEFkAWSBXMFcgWSBXIFkQWTBXQFcwWTBXMFkgWUBXUFdAWUBXQFkwWVBXYFdQWVBXUFlAWWBXcFdgWWBXYFlQWXBXgFdwWXBXcFlgWYBXkFeAWYBXgFlwWZBXoFeQWZBXkFmAWaBXsFegWaBXoFmQVxBHwFewVxBHsFmgVjBHEEbARjBHwFcQRwBGUEZgRwBGYEbwSbBcADZwSbBWcEfQV+BWsEdwR/BH8FfgV/BH4FdwScBYAFfwWcBX8FfwSdBYEFgAWdBYAFnAWeBYIFgQWeBYEFnQWfBYMFggWfBYIFngWgBYQFgwWgBYMFnwWhBYUFhAWhBYQFoAWiBYYFhQWiBYUFoQWjBYcFhgWjBYYFogWkBYgFhwWkBYcFowWlBYkFiAWlBYgFpAWmBYoFiQWmBYkFpQWnBYsFigWnBYoFpgWoBYwFiwWoBYsFpwWpBY0FjAWpBYwFqAWqBY4FjQWqBY0FqQWrBY8FjgWrBY4FqgWsBZAFjwWsBY8FqwWtBZEFkAWtBZAFrAWuBZIFkQWuBZEFrQWvBZMFkgWvBZIFrgWwBZQFkwWwBZMFrwWxBZUFlAWxBZQFsAWyBZYFlQWyBZUFsQWzBZcFlgWzBZYFsgW0BZgFlwW0BZcFswWABJkFmAWABJgFtAV4BJoFmQV4BJkFgARxBHgEeQRxBJoFeAS1BXAEvwO2BcMDwAO2BcADmwWcBX8EhQScBYUEhgSOBJwFhgSOBJ0FnAWPBJ4FnQWPBJ0FjgS3BZ8FngW3BZ4FjwS4BaAFnwW4BZ8FtwW5BaEFoAW5BaAFuAW6BaIFoQW6BaEFuQW7BaMFogW7BaIFugW8BaQFowW8BaMFuwW9BaUFpAW9BaQFvAW+BaYFpQW+BaUFvQW/BacFpgW/BaYFvgXABagFpwXABacFvwXBBakFqAXBBagFwAXCBaoFqQXCBakFwQXDBasFqgXDBaoFwgXEBawFqwXEBasFwwXFBa0FrAXFBawFxAXGBa4FrQXGBa0FxQXHBa8FrgXHBa4FxgXIBbAFrwXIBa8FxwXJBbEFsAXJBbAFyAWQBLIFsQWQBLEFyQWRBLMFsgWRBLIFkASHBLQFswWHBLMFkQSABLQFhwSABIcEiATKBbUFvwPKBb8DRgPLBZUEwwPLBcMDtgW3BY8EmQS3BZkEmgS4BbcFmgS4BZoEmwScBLgFmwScBLkFuAWnBLoFuQWnBLkFnASoBLsFugWoBLoFpwSpBLwFuwWpBLsFqASqBL0FvAWqBLwFqQSrBL4FvQWrBL0FqgSsBL8FvgWsBL4FqwStBMAFvwWtBL8FrASuBMEFwAWuBMAFrQSvBMIFwQWvBMEFrgSwBMMFwgWwBMIFrwSxBMQFwwWxBMMFsASyBMUFxAWyBMQFsQSzBMYFxQWzBMUFsgS0BMcFxgW0BMYFswS0BMgFxwXIBbQEnQTJBcgFnQTJBZ0EngSQBMkFngSQBJ4EnwS4BMoFRgO4BEYDzwPMBcoDlQTMBZUEywW4BMkEywTKBMoDzAXLBEsDzQXOBUgDygTOBcwESAPPBc0FSwPPBUsDzQTLBM0FzwXOBU8DzATQBU8DzgXPBc0EUAPPBVADzgTRBU8D0AXSBeYDTwPSBU8D0QXOBFADzwTQBFcD5gPQBOYD0gXPBFoD3ATTBecD0ATUBecD0wXVBVsD5wPVBecD1AXWBdEEWwPWBVsD1QXXBdIE0QTXBdEE1gXYBfED0gTYBdIE1wXZBfID8QPZBfED2AXaBfMD8gPaBfID2QXbBdME8wPbBfMD2gXcBdQE0wTcBdME2wXdBVwD1ATdBdQE3AXeBV0DXAPeBVwD3QXfBegDXQPfBV0D3gXgBekD6APgBegD3wXhBeoD6QPhBekD4AXVBOsD6gPVBOoD4QXiBe4D7QPiBe0D2QTjBV4D7gPjBe4D4gXkBV4D4wXdBNoEXgPdBF4D5AXfBGID2wTcBGID3wTlBWMD9wPlBfcD3gTgBPkDYwPgBGMD5QXmBfgDZAPmBWQD4wTfBPgD5gXnBfoD4AToBWUD+gPoBfoD5wXoBeEEZQPpBWcD4gTjBGQDZwPjBGcD6QXkBOEE6AXqBfwD5ATrBf0D/APrBfwD6gXsBf4D/QPsBf0D6wXtBf8D/gPtBf4D7AXlBP8D7QXlBOkF4gQQBQ4F7gUXBe8FAwQYBQYE8QVABUEEGAXzBfIFPwXzBT8FXQReBUEF9AVeBfQF9QVlBPMFXQT3BfYFZQT3BWUEcAT4BfcFcAT4BXAEtQX5BfgFtQX5BbUFygX6BfkFygX6BcoFuAT8BbgEywTKBMwFywX+BcsEzwXPBc4EzwTUBdMF0AQABt4F3QXfBd4FAAbkBeMF4gXkBeIFAQYCBtwE3wQDBs8E3AQFBtUF1AUFBtQFBAYGBtwF2wXdBOQFBwYIBgIG3wToBecFCQYKBuME6QXmBeMECgboBQkGCwYMBgoG6QUPBjsG7gUPBu4FDgUPBg4FDwU5BgAEAgQ8BjkGAgQ6BhAF7gU6Bu4FOwY+BjwGAgQ+BgIEAwQ/Bj4GAwQ/BgME7wU/Bj0GPAY/BjwGPgZABhAFOgbxBQYEEAXxBRAFQAbwBT8G7wXwBe8FFwVBBhgF8QVCBvAFFwVCBhcFNgRDBkAFGAVDBhgFQQbyBUIGNgTyBTYEPwX0BUEFQAX0BUAFQwZFBkQG8gVFBvIF8wVGBkUG8wVGBvMFZQRGBmUE9gVHBn0FXgVHBl4F9QVIBkYG9gVIBvYF9wVJBpsFfQVJBn0FRwZKBkgG9wVKBvcF+AVLBrYFmwVLBpsFSQZMBkoG+AVMBvgF+QX7BcsFtgX7BbYFSwZNBkwG+QVNBvkF+gVNBvoFuAROBssF+wVPBk0GuARPBrgE/AVPBvwFywRPBssE/QVOBsoEywVQBsoETgZRBsoEUAb9BcsEUgZRBs4FygRSBssE/gVSBs8F/gVSBs8F/gVRBtAFzgX/BdEF0AX/BdAFUQZTBs8FzwRTBs8EAwb+Bc8FUwZUBtIF0QVUBtEF/wVYBtAE0gVYBtIFVAZZBtAEWAYEBtQF0AQEBtAEWQZbBt0F3AVbBtwFWgZcBgAG3QVcBt0FWwZdBt8FAAZdBgAGXAZeBuAF3wVeBt8FXQZfBuEF4AVfBuAFXgZVBtUE4QVVBuEFXwZWBtYE1QRWBtUEVQZXBtcE1gRXBtYEVgZgBtcEVwZhBtgE1wRhBtcEYAZiBtkE2ARiBtgEYQZjBuIF2QRjBtkEYgZjBgEG4gUHBuQFAQYHBgEGYwYIBtwEAgYDBtwECAZkBtYF1QVkBtUFBQZlBtcF1gVlBtYFZAZmBtgF1wVmBtcFZQZnBtkF2AVnBtgFZgZoBtoF2QVoBtkFZwYGBtsF2gUGBtoFaAZaBtwFBgZaBtsFBgZaBtsFBgZpBt0EBwZqBt4E3QRqBt0EaQZrBuUF3gRrBt4EagZsBt8E5gUIBt8EbAZtBuAE5QVtBuUFawYLBucF4AQLBuAEbQYLBgkG5wVuBuYFCgZuBgoGDAZvBmwG5gVvBuYFbgZwBugFCwZxBuQE6AVxBugFcAYNBuoF5AQNBuQEcQZyBuUE7QVzBukF5QRzBuUEcgYMBukFcwZ0BusF6gV0BuoFDQZ1BuwF6wV1BusFdAYOBu0F7AUOBuwFdQYOBnIG7QU9BjkGPAY/BncGPQZBBvEFeQZ6BvAFQgZEBnoGQgZEBkIG8gV9BnwGRAZ9BkQGRQaABn8GfgaBBoAGfgaCBk0GTwZRBlAGTgaFBoQGfwaGBoUGfwaGBn8GgAaBBoYGgAaIBk8G/QWHBoYGgQaKBoYGhwb/BVEGiwaNBlUGhQZWBlUGjQZWBo0GhQZWBoUGhgZXBlYGhgZXBoYGigaOBv4FUwZUBv8FjwZZBlgGVAaQBl4GXQZVBl8GjAZhBmAGVwaSBpMGkQZrBmoGlAaVBgsGbQaTBpcGkQaYBpMGkgZsBm8GbgYLBpUGmgabBpYGlwacBnIGmwacBpsGlwacBpcGkwadBnMGcgadBnIGnAadBpwGkwadBpMGmAadBpgGmQaeBgwGcwaeBnMGnQZxBnAGoAahBnQGDQaiBnUGdAaiBnQGoQajBnUGogakBg4GdQakBnUGowakBpsGcgakBnIGDgamBqIGoQamBqEGpQanBtEGOwanBjsGDwbSBnYGOQbSBjkGPQbSBj0GdwbTBjoGOwbTBjsG0QbTBkAGOgbUBncGPwbVBvEFQAbVBkAG0wZ4BtQGPwZ4Bj8G8AXWBngG8AXWBngG8AXWBtQGeAbVBnkG8QXWBngG8AXXBkEGeQbXBnkG1QbYBtYG8AXYBvAFegZ7BkMGQQZ7BkEG1wZ8BtgGegZ8BnoGRAbZBvQFQwbZBkMGewbaBvUF9AXaBvQF2QbbBn0GRQbbBkUGRgbcBkcG9QXcBvUF2gbdBtsGRgbdBkYGSAbeBkkGRwbeBkcG3AbfBt0GSAbfBkgGSgbgBksGSQbgBkkG3gbhBt8GSgbhBkoGTAbiBvsFSwbiBksG4AaCBuEGTAaCBkwGTQbnBuMG5AZ+BucG5AZ+BuQG5QboBn4G5QbpBugG5QbpBuUG5gaDBk4G+wWDBvsF4gZ/BuoG4wZ/BucGfgZ/BuMG5waBBn4G6AbrBoEG6AbrBugG6QbuBoIGTQbuBoIGTQbuBoIGTwbvBlEGTgbvBk4GgwaEBvAG6gaEBuoGfwbrBocGgQbyBvEG7AbyBuwG7QaIBu4GTwaIBv0F9AaJBlEG7wbzBvIG7Qb0Bv0FUgb1BlEGiQaEBvYG8Ab0BlIG/gX0Bv4FjgaLBlEG9Qb5BoQGhQb5BoUGVQb5BlUGjAb5BowG9gb5BvYGhAb6BlcGigb6BooGhwb8BvcG8Qb8BvEG8gb4BvwG8gb4BvIG8waOBlMGAwaOBgMG/QaLBo8G/wX+BlQGjwb/BlkGVAb/BlQG/gYBB1sGAAcBB1wGWwYCB10GXAYCB1wGAQcDB5AGXQYDB10GAgcEB14GkAYEB5AGAwcFB18GXgYFB14GBAcFB/YGjAYFB4wGXwb7BlcG+gb7BmEGVwYGB2EG+wYHB2IGYQYHB2EGBgcIB2IGBwcJB2MGYgYJB2IGCAcKBwcGYwYKB2MGCQf8BpEG9wb4BpIGkQb4BpEG/AYNBwMGCAYNBwgGDAf9BgMGDQcOBwQGWQYOB1kG/wYPBwUGBAYPBwQGDgcQB2QGBQYQBwUGDwcRB2UGZAYRB2QGEAcSB2YGZQYSB2UGEQcTB2cGZgYTB2YGEgcUB2gGZwYUB2cGEwcVBwYGaAYVB2gGFAcWB1oGBgYWBwYGFQcAB1sGWgYAB1oGFgcXB2kGBwYXBwcGCgeUBmoGaQaUBmkGFweXBvcGkQYLB5IG+AYMBwgGbAYYB2sGlAaaBm0GawaaBmsGGAeaBpUGbQaSBpkGmAYaB2wGbgYaB24GnwYbBwwHbAYbB2wGGgccBwsGmgagBnAGCwagBgsGHAcZB50GmQYZB5kGkgYZB54GnQYZB5IGCwcdBwwGngYdB54GGQcdBxkHCwcdBxkHCwefBm4GDAafBgwGHQceB3EGoAYfBw0GcQYfB3EGHgcgBw0GHwcgB6EGDQYiB6MGogYiB6IGIQcjB5YGmwYjB5sGpAYjB6QGowYjB6MGIgcjByIHlgalBqEGIAemBiEHoganBiQH0QZ3BiUH0gYmB3cG1AbWBiYH1AYqBycH4wYqB+MG6gYuB+wGLQcvB+0G7AYvB+wGLgfsBiwHLQcwB+0GLwfwBioH6gbwBikHKgczBzIHKwczBysHLAfxBjMHLAfxBiwH7AYwB/MG7QY0B+4GiAY0B4gG9AY1B4cG6wY2BzUH6wY2B+sGMQfxBvcGMwc4B/MGNwf7BvoGhwb7BocGNQf7BjUHNgc5BzMH9wY6B/gG8wY6B/MGOAcHBwYH+wY6BwsH+AaOBv0GDQc8BzkH9wY8B/cGlwY9B5oGGAcMBxsHGgc/BzwHlwY/B5cGlgZAB58GHQdABx0HGQdABxkHCwdABwsHPgcfBx4HoAYiBz8HlgYhB6YGpQYhB6UGQgdvB9EGJAduB3YG0gZwB24H0gYlB3AH0gZxB9MG0QZxB9EGbwdyByUHdwZzB9MGcQdyB3cGJgd0B9UG0wZ0B9MGcwd1B3IHJgd1ByYH1gZ2B9cG1QZ2B9UGdAd3B3UH1gZ3B9YG2AZ4B3sG1wZ4B9cGdgd5B3cH2AZ5B9gGfAZ6B9kGewZ6B3sGeAd7B3kHfAZ7B3wGfQZ8B9oG2QZ8B9kGegd9B3sHfQZ9B30G2wZ+B9wG2gZ+B9oGfAd/B30H2wZ/B9sG3QaAB94G3AaAB9wGfgeBB38H3QaBB90G3waCB+AG3gaCB94GgAeDB4EH3waDB98G4QaEB+IG4AaEB+AGggeGB+QG4waGB+MGhQeHB+UG5AaHB+QGhgeIB+YG5QaIB+UGhweJB+YGiAeKB4MH4QaKB+EGggaLB4UH4waLB+MGJweMB+kG5gaMB+YGiQcoB4oHggaNB4MG4gaNB+IGhAeLBycHKgeLByoHKQeOB+sG6QaOB+kGjAeQBywHKweRBy0HLAeRBywHkAeRBy4HLQeSBy8HLgeSBy4HkQeTBzAHLweTBy8HkgcoB4IG7gaPB+sGjgeUBzAHkweWBygH7gaXB+8GgwaXB4MGjQeYBykH8AaPBzEH6waZB/MGMAeZBzAHlAc3B5kHlAc3B5QHlQeWB+4GNAeaB4kG7waaB+8Glwc3B/MGmQecB5YHNAecBzQH9AacB/QGmwedB/UGiQadB4kGmgeYB/AG9gabB/QGnwc7B4sG9QY7B/UGnQegB5gH9gagB/YGBQehB/sGNgehBzYHMQeiBzIHMweiBzMHOQeeBzoHOAeeBzgHNwefB/QGjgafB44GowekB48GiwakB4sGOwekB/4GjwamBwIHAQemBwEHpQenBwMHAgenBwIHpgeoB6AHBQeoBwUHBAeoBwQHAweoBwMHpwepB/sGoQeqBwcH+waqB/sGqQerBwgHBwerBwcHqgesBwkHCAesBwgHqweeBwsHOgejB44GDQejBw0HrgevB/8G/gavB/4GpAewBw4H/wawB/8GrwexBw8HDgexBw4HsAeyBxAHDweyBw8HsQezBxEHEAezBxAHsge0BxIHEQe0BxEHswe1BxMHEge1BxIHtAe2BxQHEwe2BxMHtQe3BxUHFAe3BxQHtge4BxYHFQe4BxUHtwe5BwAHFge5BxYHuAe5BwEHAAelBwEHuQe6BwoHCQe6BwkHrAe7BxcHCge7BwoHuge8B5QGFwe8BxcHuwe9B6IHOQe9BzkHPAe+BwsHngetB74HngeuBw0HDAeuBwwHvwfABxgHlAbAB5QGvAfBBz0HGAfBBxgHwAetBwsHvgetBz4HCwfDBwwHGgfDBxoHwge/BwwHwwfEB5oGPQfEBz0HwQfFBxwHmgbFB5oGxAfGB70HPAfGBzwHPwfHB0AHPgfHBz4HrQfIB58GQAfIB0AHxwfCBxoHnwbCB58GyAfJB6AGHAfJBxwHxQfKB6AGyQfKBx8HoAbGBz8HIgdBBx8HygfLBx8HQQfLByAHHwfMB6UGIAfMByAHywfNB0IHpQbNB6UGzAfOB8YHIgfOByIHIQfOByEHQgfOB0IHzQfOB80HxgfPB24HcAfPB3AHJQdyB88HJQeBB9AHfweMB4kHiAfRB4sHKQfSB44HjAePB44H0gfUB5AHKwfUB5AHKweRB5AH1AfVB5MHkgcrB9MHkAeVB5QHkweYB9EHKQcxB48H1gfYB60HngfZB6MHrgfBB8AHvAeuB78HwwfbB9oHvQfbB70HxgfcB8IHyAfcB8gHxwfKB8kHxQfNB9sHxgcLCAoIbwcMCAgIbgcMCG4HzwcJCHEHbwcJCG8HCggNCAwIzwcNCM8HcgcOCHMHcQcOCHEHCQgPCHQHcwcPCHMHDggQCA0IcgcQCHIHdQcRCHYHdAcRCHQHDwgSCBAIdQcSCHUHdwcTCHgHdgcTCHYHEQgUCBIIdwcUCHcHeQcVCHoHeAcVCHgHEwgWCBQIeQcWCHkHewcXCHwHegcXCHoHFQgYCBYIewcYCHsHfQcZCH4HfAcZCHwHFwgaCBgIfQcaCH0HfwcbCBoIfwcbCH8H0AccCIAHfgccCH4HGQgdCBsI0AcdCNAHgQceCIIHgAceCIAHHAgfCB0IgQcfCIEHgwcgCIQHggcgCIIHHggiCIYHhQciCIUHIQgjCIcHhgcjCIYHIggkCIgHhwckCIcHIwglCIgHJAgmCB8IgwcmCIMHigcnCCEIhQcnCIUHiwcoCIwHiAcoCIgHJQgpCI0HhAcpCIQHIAgqCCcIiwcqCIsH0QcrCNIHjAcrCIwHKAgsCI8H0gcsCNIHKwguCJAH0wcuCNMHLQguCNQHkAcvCJEH1AcvCNQHLggwCJIHkQcwCJEHLwgxCNUHkgcxCJIHMAgxCJMH1QcyCJUHkwcyCJMHMQgzCCYIigczCIoHKAczCCgHlgc0CC0I0wc0CNMHKwc1CJUHMgg2CI0HKQg3CCoI0Qc3CNEHmAcsCNYHjwc4CDQIKwc4CCsHMgc1CDcHlQc5CDcHNQg6CDMIlgc6CJYHnAc2CJcHjQc7CJoHlwc7CJcHNgg8CDEH1gc8CNYHLAg7CJ0Hmgc/CDoInAc/CJwHmwc/CJsHPgjXB50HOwhACDsHnQdACJ0H1wdBCDcImAdBCJgHoAdCCKEHMQdCCDEHPAhDCDgIMgdDCDIHogc9CJ4HNwc9CDcHOQg9CNgHngc+CJ8Howc+CKMHRAg+CJsHnwdFCDsHQAhGCKQHOwdGCDsHRQhICKcHpgdICKYHRwhJCEEIoAdJCKAHqAdJCKgHpwdJCKcHSAhKCKkHoQdKCKEHQghLCKoHqQdLCKkHSghLCKsHqgdMCKwHqwdMCKsHSwhECKMH2QdECNkHTQhOCK8HpAdOCKQHRghPCLAHrwdPCK8HTghQCLEHsAdQCLAHTwhRCLIHsQdRCLEHUAhSCLMHsgdSCLIHUQhTCLQHswdTCLMHUghUCLUHtAdUCLQHUwhVCLYHtQdVCLUHVAhWCLcHtgdWCLYHVQhXCLgHtwdXCLcHVghYCLkHuAdYCLgHVwhZCKUHuQdZCLkHWAhZCEcIpgdZCKYHpQdaCLoHrAdaCKwHTAhbCLsHugdbCLoHWghcCEMIogdcCKIHvQddCK0H2AddCNgHPQhNCNkHrgdNCK4HXghfCLwHuwdfCLsHWwhgCLwHXwhhCMEHvAdhCLwHYAhcCL0H2gddCMcHrQdeCK4HwwdeCMMHYghjCMQHwQdjCMEHYQhkCFwI2gdkCNoH2wdlCMcHXQhmCNwHxwdmCMcHZQhnCMIH3AdnCNwHZghiCMMHwgdiCMIHZwhoCMUHxAdoCMQHYwhpCMUHaAhpCMoHxQdqCMoHaQhrCEEHygdrCMoHaghsCGQI2wdsCNsHzQdtCMsHQQdtCEEHawhuCMsHbQhvCGwIzQdvCM0HzAdvCMwHywdvCMsHbghwCG8IbggiCCEIcQglCCQIIwhyCHEIIQhyCCEIJwhyCCIIcQgoCCUIcwh0CHIIJwh0CCcIKggrCCgIcwgrCHMIdQguCC0Idgh3CCYIMwg0CHYILQg8CCwIKwg8CCsIeAhCCDwIeAhCCDwIeAg9CDkIeQg6CD8IPgg+CEQITQhWCFUIegh7CF4IYgh8CGYIZQhpCGgIYwh9CG0IawhuCG0IfQhwCGwIbwisCKsICQisCAkICgh+CKwICgh+CAoICwitCKoICAitCAgIDAiuCK0IDAiuCAwIDQivCAkIqwivCA4ICQiwCK4IDQixCA8IDgixCA4IrwiyCLAIDQiyCA0IEAizCBEIDwizCA8IsQi0CLIIEAi0CBAIEgi1CBMIEQi1CBEIswi2CLQIEgi2CBIIFAi3CBUIEwi3CBMItQi4CLYIFAi4CBQIFgi5CBcIFQi5CBUItwi6CLgIFgi6CBYIGAi7CBkIFwi7CBcIuQi8CLoIGAi8CBgIGgi9CLwIGgi9CBoIGwi+CBwIGQi+CBkIuwi/CL0IGwi/CBsIHQjACB4IHAjACBwIvgjBCL8IHQjBCB0IHwjCCCAIHgjCCB4IwAjECCMIIgjECCIIwwjFCCUIIwjFCCMIxAjGCMEIHwjGCB8IJgjHCMMIIgjHCCIIcgjICMQIwwjICMMIxwjJCHMIJQjJCCUIxQjJCMUIxAjJCMQIyAjKCCkIIAjKCCAIwgjLCMcIcgjLCHIIdAjMCMcIywjNCMgIxwjNCMcIzAjOCHUIcwjOCHMIyQjOCMkIyAjOCMgIzQjQCHYINAjQCDQIzwjRCC4IdgjRCHYI0AjSCC8ILgjSCC4I0QjTCDAILwjTCC8I0gjUCDEIMAjUCDAI0wjVCDIIMQjVCDEI1AjWCMYIJgjWCCYIdwjLCHQIKgjOCCsIdQjXCDUIMgjXCDII1QjYCNYIdwjYCHcIMwjZCDYIKQjZCCkIygjaCMsIKgjaCCoINwjbCCsIzgjcCM8INAjcCDQIOAjdCDkINQjdCDUI1wjeCNgIMwjeCDMIOgjfCNoINwjbCHgIKwjgCDsINgjgCDYI2QjhCDsI4AjfCDcI4wjkCDwIeAjkCHgI2wjlCEIIPAjlCDwI5AjmCHkIOQjmCDkI3QjnCD0IeQjnCHkI5gjeCDoIPgjeCD4I6AjhCNcHOwjjCDcIQQjrCNwIOAjrCDgIQwjsCEAI1wfsCNcH4QjtCEUIQAjtCEAI7AjyCEgIRwjyCEcI8QjzCEkISAjzCEgI8gj0COMIQQj0CEEISQj0CEkI8wj1CEII5Qj1CEoIQgj2CEsISgj2CEoI9QjoCD4ITQjoCE0I9wjtCEYIRQj4CEYI7Qj5CE4IRgj5CEYI+Aj6CE8ITgj6CE4I+QjuCFQIUwjuCFMI/Aj9CFUIVAj9CFQI7gj9CO4I6Qj9COkI4gj9CHoIVQj+CFYIegj+CHoI/Qj+CP0I4gj+COII6gjwCFcIVgjwCFYI/gjwCP4I6gjwCOoI7wj/CFgIVwj/CFcI8AgACVkIWAgACVgI/wjxCEcIWQjxCFkIAAkBCUwISwgBCUsI9ggCCVoITAgCCUwIAQkDCVsIWggDCVoIAgkECesIQwgECUMIXAgFCV0IPQgFCT0I5wgGCVAITwgGCU8I+ggHCVEIUAgHCVAIBgn7CFIIUQj7CFEIBwn7CPwIUwj7CFMIUggICV8IWwgICVsIAwkICWAIXwgKCV4IewgKCXsICQn3CE0IXgj3CF4ICgkLCWEIYAgLCWAICAkLCWMIYQgMCQQJXAgMCVwIZAgNCWUIXQgNCV0IBQkOCXwIZQgOCWUIDQkJCXsIYggJCWIIDwkQCWMICwkRCWkIYwgRCWMIEAkOCWYIfAgSCWcIZggSCWYIDgkPCWIIZwgPCWcIEgkTCWkIEQkUCWoIaQgUCWkIEwkVCQwJZAgVCWQIbAgWCWsIaggWCWoIFAkXCWsIFgkXCX0IawgXCW4IfQgYCW4IFwkZCRUJbAgZCWwIcAgZCXAIbggZCW4IGAm/CLwIvQgeCR0JGgkeCRoJGwkfCR4JGwkfCRsJHAnMCMsI2gggCc0IzAjbCM4IzQgjCcwI2gggCcwIIwnbCM0IIAnqCOIIHgnqCB4JHwnaCN8IJQnpCCYJIQnpCCEJHQniCOkIHQniCB0JHgnvCOoIHwnvCB8JIgnvCCIJJAnjCCUJ3wglCSMJ2ggnCSAJIwknCSMJJQkoCdsIIAkoCSAJJwnkCNsIKAn1COUI5AgpCfAI7wj0CPMI8ggqCSUJ4wgqCeMI9Aj1COQIKAn2CPUIKwksCegI9wgtCfwI+wgtCekI7ggtCe4I/AgtCSYJ6Qj/CPAIKQn3CAoJCQkuCRIJDgkPCRIJLgkvCQ8JLgkwCRYJFAkXCRYJMAkXCRQJMAkXCRQJMAlfCV4JqwhfCasIrAgxCV8JrAgxCawIfghgCV0JqghgCaoIrQhhCa8IqwhhCasIXgliCWAJrQhiCa0IrghiCa4IsAhjCbEIrwhjCa8IYQlkCWIJsAhkCbAIsghlCbMIsQhlCbEIYwlmCWQJsghmCbIItAhnCbUIswhnCbMIZQm0CLYIaAm0CGgJZglpCbcItQhpCbUIZwlqCWgJtghqCbYIuAhrCbkItwhrCbcIaQlsCWoJuAhsCbgIughtCbsIuQhtCbkIawluCWwJughuCboIvAhvCb4IuwhvCbsIbQlwCW4JvAhwCbwIvwhxCcAIvghxCb4IbwlyCXAJvwhyCb8IwQh2CcIIwAh2CcAIcQl5CXgJcwl5CXMJdAl6CXkJdAl6CXQJdQl7CXIJwQh7CcEIxgh9CcoIwgh9CcIIdgl/CX4Jdwl/CXcJeAmACRsJGgmACRoJfwmACX8JeAmACXgJeQmBCRwJGwmBCRsJgAmBCYAJeQmBCXkJegmCCRwJgQmCCYEJegmDCYIJegmDCXoJfAmFCdEI0AiFCdAIhAmGCdII0QiGCdEIhQmHCdMI0giHCdIIhgmICdQI0wiICdMIhwmJCdUI1AiJCdQIiAmKCXsJxgiKCcYI1giDCRwJggmLCYQJ0AiLCdAIzwiMCdcI1QiMCdUIiQmKCdYI2AiNCdkIygiNCcoIfQmPCX8JGgmPCRoJHQmPCY4JfgmPCX4JfwmQCR8JHAmQCRwJgwmRCYsJzwiRCc8I3AiSCd0I1wiSCdcIjAmUCYoJ2AiUCdgIkwkhCY8JHQkhCY4JjwkiCR8JkAmTCdgI3giXCeAI2QiXCdkIjQmYCeEI4AiYCeAIlwmQCSQJIgmSCeYI3QiZCecI5giZCeYIkgmbCZoJlQmbCZUJjgkmCY4JIQkmCZsJjgmcCe8IJAmcCSQJkAmcCZAJlgmeCScJJQmeCSUJnQmfCSgJJwmfCScJngmgCZEJ3AigCdwI6wihCZMJ3gihCd4I6AiYCewI4QiiCewImAmiCe0I7AgpCe8InAmcCf8IKQmkCf8InAmnCfII8QinCfEIpgmoCfQI8gioCfIIpwmpCfQIqAmdCSUJKgmdCfQIKgmdCfQIqQmqCSgJnwmrCfUIKAmrCSgJqgmrCSsJ9QisCfYIKwmsCSsJqwmhCegILAmhCSwJrQmuCfgI7QiuCe0IogmvCfkI+AivCfgIrgmxCZsJJgmxCSYJLQmxCS0J+wixCfsIowmxCaMJmgmxCZoJmwmyCQAJ/wiyCf8IpAmlCQAJsgmlCbIJpAmmCfEIAAmmCQAJpQmzCQEJ9gizCfYIrAm0CQIJAQm0CQEJswm1CaAJ6wi1CesIBAm2CQUJ5wi2CecImQmtCSwJ9witCfcItwm4CfoI+Qi4CfkIrwm5CQYJ+gi5CfoIuAmwCQcJBgmwCQYJuQmwCaMJ+wiwCfsIBwm6CQMJAgm6CQIJtAm7CQgJAwm7CQMJugm3CfcICQm3CQkJvAm9CQsJCAm9CQgJuwm+CbUJBAm+CQQJDAm/CQ0JBQm/CQUJtgm8CQkJDwnACRAJCwnACQsJvQnACREJEAm/CQ4JDQnBCQ4JvwnDCQ8Jwgm8CQ8JwwnECRMJEQnECREJwAnFCQwJFQnFCb4JDAnGCS4JDgnGCQ4JwQnHCS4JxgnCCQ8JLwnCCS8JLgnCCS4JxwnICRQJEwnICRMJxAnJCRQJyAnJCTAJFAnKCRcJMAnKCTAJyQnKCRgJFwnLCcUJFQnLCRUJGQnMCRgJygnNCcsJGQnNCRkJGAnNCRgJzAlhCV4JXwnOCW4JcAnRCXMJ0AnSCXQJcwnSCXMJ0QnTCXUJdAnTCXQJ0gnUCXUJ0wnPCdAJcwnPCXMJeAnPCXgJdwl8CXoJdQl8CXUJ1Al8CdQJ1Ql+CdgJ1gl+CdYJdwmDCXwJ1wnZCYMJ1wmJCYgJ2gnbCYQJiwmMCYkJ2gmOCZUJ2AmOCdgJfgmWCZAJgwmWCYMJ2QnbCYsJkQncCdsJkQneCZwJlgnfCdwJkQnfCZEJoAngCZkJkgndCZMJoQmkCZwJ3gniCZ0JqQniCakJqAnjCZ4JnQnjCZ0J4gmqCZ8JngmqCZ4J4wnkCZ8JqgnkCZ8JqgmrCaoJ5AmjCbAJ4QnlCbsJugnmCbcJvAm8CcMJwgnBCb8J5wnHCcEJxgnJCcgJxAnHCcEJxgnNCcwJ6AnpCc0J6AnpCcsJzQnqCRcKXwnqCV8JMQkYChYKXQkYCl0JYAkZCmEJXwkZCl8JFwoaChgKYAkaCmAJYgkbCmMJYQkbCmEJGQocChoKYgkcCmIJZAkdCmUJYwkdCmMJGwoeChwKZAkeCmQJZgkfCmcJZQkfCmUJHQogCh4KZgkgCmYJaAkhCmkJZwkhCmcJHwpqCSAKaAlqCSIKIAokCmsJaQkkCmkJIQomCiIKagkmCmoJbAkmCiUKIwomCiMKIgonCm0JawknCmsJJAooCiYKbAkoCmwJbgkpCm8JbQkpCm0JJwoqCigKbgkqCm4JzgkqCs4JcAkrCnEJbwkrCm8JKQosCioKcAksCnAJcgkvCs8JLgowCtAJzwkwCs8JLwowCtEJ0AkxCtIJ0QkxCtEJMAoyCtMJ0gkyCtIJMQozCtQJ0wkzCtMJMgo0CtUJ1Ak0CtQJMwo2CnYJcQk2CnEJKwrWCS4KzwnWCc8JdwnWCTcKLQrWCS0KLgo4CnwJ1Qk4CtUJNAo4CjQKNQo5CiwKcgk5CnIJewnXCXwJOAo6Cn0Jdgk6CnYJNgo7CjcK1gk7CtYJ2Ak8CtkJ1wk8CtcJOAo+CoUJhAk+CoQJPQo/CoYJhQk/CoUJPgpACocJhglACoYJPwpBCogJhwlBCocJQApBCtoJiAlCCjkKewlCCnsJiglDCj0KhAlDCoQJ2wlDCj4KPQpECowJ2glECtoJQQpFCo0JfQlFCn0JOgqVCTsK2AmVCUYKOwpHCpYJ2QlHCtkJPApDCtsJ3AlKCpIJjAlKCowJRApKCkQKSQpMCkIKiglMCooJlAlMCpQJkwlMCpMJSwpICpYJRwpOCkMK3AlPCpcJjQlPCo0JRQpQCpgJlwlQCpcJTwpRCpIJSgpLCpMJ3QlLCt0JUgpUCkYKlQlUCpUJmglUClMKTQpUCk0KRgreCZYJSApVCqQJ3glVCt4JSApWCtwJ3wlWCk4K3AlRCuAJkglSCt0JoQlSCqEJVwpYCqIJmAlYCpgJUApTClQKmglTCpoJowlTCqMJ4QlZCqUJpAlZCqQJVQpaCqYJpQlaCqUJWQpbCqcJpglbCqYJWgpcCqgJpwlcCqcJWwpdCuIJqAldCqgJXApeCuIJXQpfCuMJ4glfCuIJXgpgCqoJ4wlgCuMJXwpgCuQJqglhCqsJ5AlhCuQJYApiCqwJqwliCqsJYQpWCt8JoAlRCpkJ4Am2CZkJUQpXCqEJrQlXCq0JYwpkCq4JoglkCqIJWAplClMK4QllCuEJsAlmCrMJrAlmCqwJYgpnCrQJswlnCrMJZgpoClYKoAloCqAJtQlqCrYJmQlqCrYJmQlqCrYJUQpqClEKaQpjCq0JtwljCrcJawpkCq8JrglsCq8JZAptCrgJrwltCq8JbApuCrkJuAluCrgJbQplCrAJuQllCrkJbgpvCroJtAlvCrQJZwpwCuUJuglwCroJbwprCrcJ5glrCuYJcQpyCrsJ5QlyCuUJcApyCr0JuwlzCmgKtQlzCrUJvgl0Cr8Jtgl0CrYJagpxCuYJvAlxCrwJdQp2Cr0Jcgp3CsAJvQl3Cr0Jdgp1CrwJwgl1CsIJeAp5CsAJdwp5CsQJwAl6CnMKvgl6Cr4JxQl7CucJvwl7Cr8JdAp8CsEJ5wl8CucJewp4CsIJxwl4CscJfQp+CsQJeQp/CskJxAl/CsQJfgp8CsYJwQl9CscJxgl9CsYJfAqACskJfwqACn4KfwqACn4KfwqACsoJyQmBCnoKxQmBCsUJywmCCsoJgAqDCswJygmDCsoJggroCcwJgwqECoEKywmFCugJgwqGCukJ6AmGCugJhQqHCoQKywmHCssJ6QmHCukJhgojCiAKIgqQCo8KiQqQCokKigqRCpAKigqRCooKiwqSCpEKiwqSCosKjAqTCpIKjAqTCowKjQqUCpMKjQqUCo0KiAolCpQKiAolCogKIwqVCo4KjwqWCpUKjwqWCo8KkAqXCpYKkAqXCpAKkQqYCpcKkQqYCpEKkgqZCpgKkgqZCpIKkwqaCpkKkwqaCpMKlAqaCpQKJQqbCpoKJQqbCiUKJgooCpsKJgooCpwKmgooCpoKmwovCi4KLQovCi0KnQqeCjQKMwo1CjQKngqfCp0KLQqfCjcKLQqfCjcKLQqfCp0KLQqhCjwKOAqiCj8KPgqjCj8KogqkCkAKPwqkCj8KowpECkEKQApECkAKpAo7CqAKNwpDCqIKPgqlCqMKogpECqQKpgpNCjsKRgpNCqAKOwqhCkcKPApICkcKoQqnCqIKQwqnCkMKTgpJCkQKpgpJCkQKpgpRCkoKSQqoClkKVQqoCloKWQqpCl8KXgqpCl4KXQpgCl8KqQqrClMKZQqrClMKZQqqCmUKbgp0CmoKaQp0CmkKrAqtCnUKeAquCnwKewp9CnwKrgquCnsKrwqwCoEKhAqwCoQKhwqwCocKhgqxCt4KFwqxChcK6gnfCt0KFgrfChYKGArgCt8KGArgChgKGgrhChkKFwrhChcK3griChsKGQriChkK4QrjCuAKGgrjChoKHArkCh0KGwrkChsK4grlCuMKHArlChwKHgrmCh8KHQrmCh0K5ArnCuUKHgrnCh4KIArpCiEKHwrpCh8K5grwCiMKiArxCucKIArxCiAKIwrxCiMK8ArxCvAK6ArxCugK5wqKCokK6gqKCuoK6wqKCusK7AqLCooK7AqLCuwK7QqMCosK7QqMCu0K7gqNCowK7gqNCu4K7wqICo0K7wqICu8K8AokCiEK6QryCiQK6Qr0CuoKiQr0CokKjwr0Co8Kjgr0Co4K8wr0CvMK6gr1CvMKjgr1Co4KlQr2CicKJAr2CiQK8gr3CvUKlQr3CpUKlgr3CvMK9Qr3CvMK9Qr4CvcKlgr5CvgKlgr5CpYKlwr6CvkKlwr6CpcKmAr7CvoKmAr7CpgKmQr8CvsKmQr8CpkKmgr8CpoKnAr9CpwKKAr9CvwKnAr+CikKJwr+CicK9gr/CigKKgr/Cv0KKAoACysKKQoACykK/goBC/8KKgoBCyoKLAoEC50KLQoECy0KAwsFCy8KnQoFC50KBAsGCzAKLwoGCy8KBQsHCzEKMAoHCzAKBgsICzIKMQoICzEKBwsJCzMKMgoJCzIKCAsKC54KMwoKCzMKCQsKCzUKngoLCzUKCgsMCwELLAoNCzYKKwoNCysKAAsPCwMLLQoPCy0KNwoPCw4LAgsPCwILAwsQCzgKNQoQCzUKCwsRCwwLLAoRCywKOQoSCw8LNwoSCw4LDwsTCzoKNgoTCzYKDQsSCzcKoAoSC6AKDgsUC6EKOAoUCzgKEAsVC6EKFAsVCxQLEAumCqQKowoWCxELOQoWCzkKQgoXCw4LoAqlCqYKowoYCxYLQgoYC0IKTAoZC0UKOgoZCzoKEwsaCxcLoAoaC6AKTQoVC0gKoQocC6UKogocC6IKpwodC6YKpQodC6UKHAseC0QKpgoeC6YKHQtJCkQKHgsYC0wKSwobC0gKFQtJCh4LHQsfCxgLSwoZC08KRQogC1AKTwogC08KGQshC0kKHQsiC0kKIQsfC0sKUgofC1IKIwtTChoLTQpTCiQLGgslC1UKSAolC0gKGwsmC6cKTgomC04KVgonCxwLpwonC6cKJgsoCx0LHAsoCxwLJwspCyELHQspCx0LKAspC1EKSQopCyILSQopCyILIQsjC1IKVwojC1cKKgsrC1gKUAorC1AKIAuoClUKJQssC1oKqAosC6gKJQstC1sKWgotC1oKLAsuC1wKWwouC1sKLQsvC10KXAovC1wKLgswC6kKXQowC10KLwsxC2AKqQoxC6kKMAsyC2EKYAoyC2AKMQszC2IKYQozC2EKMgsnCyYLVgppClEKKQs0C2QKWAo0C1gKKws2CyQLUwo2C1MKZQo2C2UKqgo2C6oKNQs3C2YKYgo3C2IKMws4C2cKZgo4C2YKNws5CycLVgo5C1YKaAo7C2kKUQo7C2kKUQo7C2kKKQs7CykLOgs8CyoLVwo8C1cKYwo9C2wKZAo9C2QKNAs+C20KbAo+C2wKPQs/C24KbQo/C20KPgs1C6oKbgo1C24KPwtAC28KZwpAC2cKOAtAC3AKbwpBCzkLaAqsCmkKOwtCC2sKcQpCCzwLYwpCC2MKawpDC3IKcApDC3AKQAtEC0ELaApEC2gKcwpFCzkLQQtFC0ELRAtGC6wKaQpGC6wKaQpGC6wKOwtIC3EKdQpIC3UKRwtIC0ILcQpJC3YKcgpJC3IKQwtKC3cKdgpKC3YKSQtGC3QKrAp7CnQKRgtHC3UKSwtMC3kKdwpMC3cKSgtNC0QLcwpNC3MKegpOC0ULRAtOC0QLTQtQC3sKdApQC3sKdApQC3sKRgtQC0YLTwtLC3UKrQpLC60KeApLC3gKUQtSC34KeQpSC3kKTAtTC38KfgpTC34KUguvCnsKUAtUC30KrgpRC3gKfQpRC30KVAtVC4AKfwpVC38KUwtWC3oKgQpWC00LegpXC68KewpXC68KewpXC68KUAtUC64KrwpUC68KVwtYC4IKgApYC4AKVQuDCoIKWAtZC4MKWAtaC4MKWQtaC4UKgwpbC1YLgQpbC4EKsApcC4YKhQpcC4UKWgtdC7AKhgpdC4YKXAtbC7AKXQuxCl4L3grhCt4KXgvsCusKXwvsCl8LYAvtCuwKYAvtCmALYQvuCu0KYQvuCmELYgvvCu4KYgvvCmILYwvwCu8KYwvwCmML6ApkC/MK9Qr3CmQL9Qr/CmUL/Ar/CvwK/QoECwMLAgtmCwsLCgtnCxALCwtnCwsLZgsQC2YLZwsQC2YLZwsgCxkLaAtpCywLJQstCywLaQs6CykLKAtqCyQLNgtqCzYLNQs5CygLJwtrCygLOQs6CygLawtsC2sLOQtsCzkLRQttCzoLawttC2sLbAttC0YLOwttCzsLOgtuC2wLRQtuC0ULTgtPC0YLbQtPC20LbwtTC1ILTAtXC1ALTwtwC04LTQtwC00LVgtXC08LcQtUC1cLcgtzC1ELVAt0C1gLVQtZC1gLdAt1C3ALVgt1C1YLWwt2C1wLWgt2C1wLWgt2C10LXAt3C10Ldgt3C1sLXQt4C6ULXgt4C14LsQqmC6QL3QqmC90K3wqnC+EKXgunC14LpQuoC6YL3wqoC98K4AqpC+IK4QqpC+EKpwuqC6gL4AqqC+AK4wqrC+QK4gqrC+IKqQusC6oL4wqsC+MK5QqtC+YK5AqtC+QKqwuvC6wL5QqvC+UK5wqvC+cK6AqvC+gKrguyC2ALXwuyC18LsQuzC2ELYAuzC2ALsgu0C2ILYQu0C2ELswu1C2MLYgu1C2ILtAuuC+gKYwuuC2MLtQu2C+kK5gq2C+YKrQu4C7ELXwu4C18L6wq4C+sK6gq4C+oKtwu4C7cLsAu4C7ALsQu5C/IK6Qq5C+kKtgu6C7cL6gq6C+oK8wq7C/YK8gq7C/IKuQu8C7oL8wq8C/MKZAu9C7wLZAu9C2QL9wq+C70L9wq+C/cK+Aq/C74L+Aq/C/gK+QrAC78L+QrAC/kK+grBC8AL+grBC/oK+wrCC8EL+wrCC/sK/ArDC/4K9gq7C8ML9grCC/wKZQvEC8ILZQvEC2UL/wrFCwAL/grFC/4KwwvGC8QL/woBC8YL/wrICwQLAgvICwILxwvJCwULBAvJCwQLyAvKCwYLBQvKCwULyQvLCwcLBgvLCwYLygvMCwgLBwvMCwcLywvNCwkLCAvNCwgLzAvOCwoLCQvOCwkLzQvOC2YLCgvPC2cLZgvPC2YLzgvGCwELDAvQCw0LAAvQCwALxQvRC8cLAgvRCwILDgvSCxALZwvSC2cLzwvTC8YLDAvTCwwLEQvUCw0L0AsTCw0L1AsOCxcL1QsOC9UL0QvSCxULEAvWCxUL0gvXC9MLEQvXCxELFgvXCxYLGAvYCxkLEwvYCxML1AvZC9ULFwvZCxcLGgvaCxUL1gvbC9cLGAvbCxgLHwvcCxsLFQvcCxUL2gvYC2gLGQvcCyULGwvdCyUL3AvbCx8LIwvbCyML3gvfCyALaAvfC2gL2AvgC9kLGgvgCxoLJAveCyMLKgveCyoL4QviCysLIAviCyAL3wvkCyUL3QvkC2kLJQvlCy0LaQvlC2kL5AvmCy4LLQvmCy0L5QvnCy8LLgvnCy4L5gvoCy8L5wvpCzALLwvpCy8L6AvqCzAL6QvrCzELMAvrCzAL6gvsCzILMQvsCzEL6wvtCzQLKwvtCysL4gtqC+ALJAtqCzUL4wtqC+ML4AvvCzMLMgvvCzIL7AvwCzcLMwvwCzML7wvxCzgLNwvxCzcL8AvyC+ELKgvyCyoLPAvzCz0LNAvzCzQL7Qv0Cz4LPQv0Cz0L8wvuCz8LPgvuCz4L9AvuC+MLNQvuCzULPwv1C0ALOAv1CzgL8QvyCzwLQgvyC0IL9gv3C0MLQAv3C0AL9Qv4C/YLQgv4C0ILSAv5C0kLQwv5C0ML9wtKC0kL+QtvC20LbAtvC2wLbgv6C0cLSwv4C0gLRwv4C0cL+gv7C0wLSgv7C0oL+Qv9C0sLUQv9C1EL/Av9C/oLSwv+C1MLTAv+C0wL+wsADG8LbgsADG4L/wtxC08LbwsBDFML/gtwC24LTgsCDP8LbgsCDG4LcAsDDAAM/wsDDP8LAgwDDG8LAAxxC28LAwwFDPwLUQsFDFELcwsFDHMLVAsFDFQLBAwGDFULUwsGDFMLAQx0C1ULBgwHDHELAwwIDFcLcQsIDHELBwwIDHILVwsEDFQLcgsEDHILCAwJDFkLdAsJDHQLBgwKDFkLCQwLDHALdQsMDAIMcAsMDHALCwwNDAMMAgwNDAIMDAwODAcMAwwODAMMDQwPDAgMBwwPDAcMDgwKDFoLWQsQDFoLCgwRDFwLWgsRDFoLEAwLDHULWwsLDFsLEgwUDHYLXAsUDFwLEQwUDBEMEAwUDBAMEwwVDHcLdgsVDHYLFAwVDBIMWwsVDFsLdwsWDAsMEgwWDBIMFQymCxcMpAuuC6wLrwuuCxgMrAsZDLkLtgsaDLsLuQsaDLkLGQwbDMILxAscDMYL0wvUC9ALHQwcDNML1wvcC9oL1gviC98LHgwfDOAL4wvyC/YL+AsBDPsL/gsBDPsL/gsEDAgMDwwPDA4MIAwTDBAMCgwTDBAMCgwhDA0MDAwODA0MIQwWDAwMCwwiDAwMFgwjDCEMDAwjDAwMIgwkDFIMpQskDKULeAtTDFAMFwxTDBcMpgunC6ULUgynC1IMUQxUDFMMpgtUDKYLqAuqC1QMqAtVDKkLpwtVDKcLUQyqC1YMVAxXDKsLqQtXDKkLVQxYDFYMqgtYDKoLrAtZDFgMrAtZDKwLGAxaDK0LqwtaDKsLVwxdDLILsQtdDLELXAxeDLMLsgteDLILXQxfDLQLswtfDLMLXgxgDLULtAtgDLQLXwxhDK4LtQthDLULYAxhDFkMGAxhDBgMrguwC1wMsQuwC1sMXAxiDLYLrQtiDK0LWgxjDFsMsAtjDLALtwtkDLYLYgxlDBkMtgtlDLYLZAxmDBkMZQxmDGUMZAxtDGMMtwttDLcLugtuDBkMZgxnDG4MZgxvDGsMbAwaDBkMbgxwDBoMbgxwDG4MZwxxDHAMZwxxDGcMaAxyDHEMaAxyDGgMaQxzDHIMaQxzDGkMagx0DHMMagx0DGoMawxvDHQMawx1DG0Mugt1DLoLvAt2DLsLGgxwDHYMGgx3DLsLdgx3DMMLuwt4DHUMvAt4DLwLvQt5DHgMvQt6DHkMvQt6DL0Lvgt7DHoMvgt7DL4Lvwt8DHsMvwt8DL8LwAt9DHwMwAt9DMALwQt+DH0MwQt+DMELwgt+DMILGwx/DBsMxAt/DH4MGwyADMULwwuADMMLdwyBDMQLxguBDH8MxAuDDMgLxwuDDMcLggyEDMkLyAuEDMgLgwyFDMoLyQuFDMkLhAyGDMsLyguGDMoLhQyHDMwLywuHDMsLhgyIDM0LzAuIDMwLhwyJDM4LzQuJDM0LiAyKDM8LzguKDM4LiQyLDNALxQuLDMULgAyMDIIMxwuMDMcL0QuNDNILzwuNDM8LigyODIEMxgscDI4MxguLDB0M0AuPDNQLHQyPDB0MiwyQDIwM0QuQDNEL1QuRDNILjQwcDNcLjgySDNQLjwyRDNYL0guTDI4M1wuUDNQLkgyVDJAM1QuVDNUL2QuWDNwL1guWDNYLkQyXDJMM1wuXDNcL2wuUDNgL1AuYDNgLlAyZDN8L2AuZDNgLmAyaDJUM2QuaDNkL4AubDN0L3AubDNwLlgydDJcM2wudDNsL3gudDN4L4QudDOELnAyeDB4M3wueDN8LmQziCx4MngygDJoM4AugDOALHwygDB8M4wugDOMLnwybDOQL3QuhDOQLmwyiDOUL5AuiDOQLoQyjDOYL5QujDOULogykDOcL5gukDOYLowykDOgL5wulDOkL6AulDOgLpAymDOoL6QumDOkLpQynDOsL6gunDOoLpgyoDOwL6wuoDOsLpwypDOILngyqDO0L4guqDOILqQyfDOML7gufDO4LqwysDO8L7AusDOwLqAytDPAL7wutDO8LrAyuDJwM4QuuDOEL8guvDPML7QuvDO0LqgywDPQL8wuwDPMLrwyrDO4L9AurDPQLsAyxDPEL8AuxDPALrQyyDPUL8QuyDPELsQyuDPIL+AuuDPgLswy0DPcL9Qu0DPULsgy1DPkL9wu1DPcLtAyzDPgL+guzDPoLtgy3DPkLtQy2DPoL/Qu4DPsL+Qu4DPkLtwy5DPsLuAy7DPwLBQy7DAUMugy2DP0L/Au2DPwLuwy5DP4L+wu8DAEM/gu8DP4LuQy6DAUMBAy6DAQMvQy+DAYMAQy+DAEMvAwJDAYMvgy9DAQMDwy9DA8MvwzADAkMvgzADAoMCQy/DA8MIAy/DA8MIAzBDL0MvwzCDAoMwAzDDBAMCgzDDAoMwgwTDBAMwwzEDA4MIQzEDA8MIAzEDCAMDgy/DA8MxAzFDBMMwwzGDBMMxQzGDBQMEwzIDCEMIwzIDCEMIwzIDCMMIgzIDCIMxwzIDCEMIwzJDMQMIQzJDCEMyAzKDBUMFAzKDBQMxgzLDBYMFQzLDBUMygzLDCIMFgzHDCIMywzMDFAMUwxUDMwMUwxjDM0MWwzODGYMZAzODGcMZgxoDGcMzgxoDM4MzwxpDGgMzwxpDM8M0AxqDGkM0AxqDNAM0QxrDGoM0QxrDNEM0gxvDGsMbAxvDGsM0gxvDNIM0wzUDHQMbwzUDNUMdAzWDHcMdgzWDHYMcAzXDNYMcAzXDHAMcQzYDNcMcQzYDHEMcgzZDNgMcgzZDHIMcwzVDNkMcwzVDHMMdAzaDJYMkQycDJcMnQyaDKAMnwykDKMM2wyyDLEM3AzADL4MvAzdDMMMwgzFDMMM3QwMDQsNUgwkDAwNUgwNDQoNUAwNDVAMzAwODQ0NzAwPDVEMUgwPDVIMCw0RDQ4NzAwRDcwMVAwRDRANDQ0RDQ0NDg1VDFEMDw1VDA8NEg0TDRENVAwTDVQMVgwUDVcMVQwUDVUMEg0VDRMNVgwVDVYMWAwVDVgMWQwVDVkMFw0YDVoMVwwYDVcMFA0aDVwMWwwaDVsMGQ0bDV0MXAwbDVwMGg0cDV4MXQwcDV0MGw0dDV8MXgwdDV4MHA0eDWAMXwweDV8MHQ0fDRcNWQwfDVkMYQwfDWEMYAwfDWAMHg0fDR4NFg0fDRYNFw0gDRkNWwwgDVsMzQwhDWIMWgwhDVoMGA0hDWQMYgwoDSANzQwoDc0MYwzODGQMIQ3ODCENIg3PDM4MIg3PDCINIw3QDM8MIw3QDCMNJA3RDNAMJA3RDCQNJQ3SDNEMJQ3SDCUNJg0nDdMM0gwnDdIMJg0pDW8M0wwpDdMMJw0qDSgNYwwqDWMMbQwrDdQMbwwrDW8MKQ0sDSoNbQwsDW0MdQwrDdUM1AwuDS0NdwwuDXcM1gwvDS4N1gwvDdYM1wwwDS8N1wwwDdcM2AwxDTAN2AwxDdgM2QwyDTEN2QwyDdkM1QwzDTIN1QwzDdUMKw00DSwNdQw0DXUMeAx5DDQNeAw1DXcMLQ0uDTUNLQ02DTQNeQw3DTYNeQw3DXkMegw4DTcNegw4DXoMeww5DTgNeww5DXsMfAw6DTkNfAw6DXwMfQw7DX0Mfgw7DToNfQw8DTsNfgw8DX4Mfww9DYAMdww9DXcMNQ0/DTwNfww/DX8MgQw/DTsNPg0/DTsNPA1BDYMMggxBDYIMQA1CDYQMgwxCDYMMQQ1DDYUMhAxDDYQMQg1EDYYMhQxEDYUMQw1FDYcMhgxFDYYMRA1GDYgMhwxGDYcMRQ1HDYkMiAxHDYgMRg1IDYkMRw2KDIkMSA1JDYsMgAxJDYAMPQ1KDUANggxKDYIMjAxMDY0MigxMDYoMSA1MDUgNSw1NDT8NgQxNDYEMjgxODY8MiwxODYsMSQ1PDUoNjAxPDYwMkAxQDZEMjQxQDY0MTA1RDU0NjgxRDY4MkwxSDZIMjwxSDY8MTg2UDJIMUg1TDU8NkAxTDZAMlQxUDdoMkQxUDZEMUA1VDVENkwxVDZMMlwxUDZYM2gxWDZgMlAxWDZQMUg1XDZYMVA1YDZkMmAxYDZgMVg1ZDVMNlQxZDZUMmgxaDZsMlgxaDZYMVw1bDVUNlwxbDZcMnAxcDZ4MmQxcDZkMWA1dDZsMWg1dDaEMmwxeDaIMoQxeDaEMXQ1fDaMMogxfDaIMXg1gDdsMowxgDaMMXw1hDaQM2wxhDdsMYA1iDaUMpAxiDaQMYQ1iDaYMpQxjDacMpgxjDaYMYg1kDagMpwxkDacMYw1mDakMngxmDZ4MXA1nDaoMqQxnDakMZg1pDVkNmgxpDZoMnwxpDZ8MqwxpDasMaA1qDawMqAxqDagMZA1rDa0MrAxrDawMag2uDFsNnAyuDGUNWw1sDa8MqgxsDaoMZw1tDbAMrwxtDa8MbA1uDasMsAxuDbAMbQ1oDasMbg1vDbEMrQxvDa0Maw1wDdwMsQxwDbEMbw1wDbIM3AxlDa4MswxlDbMMcQ1yDbIMcA1yDbQMsgxzDbQMcg10DbQMcw21DLQMdA1xDbMMtgxxDbYMdQ12DbcMtQx2DbUMdA13DbgMtwx3DbcMdg14DbkMuAx4DbgMdw11DbYMuwx1DbsMeQ16DbwMuQx6DbkMeA17DboMvQx7DXkNuwx7DbsMugx8DbwMeg1+Db0MfQ17Db0Mfg1/DcAMvAx/DbwMfA19Db0MwQx9DcEMvwx9Db8MgA2BDcIMwAyBDcAMfw3dDMIMgQ2CDcQMyQyADb8MxAyADcQMgg2DDcUM3QyDDd0MgQ2EDcUMgw2GDcgMhQ2HDckMyAyHDcgMhg2HDYINyQyEDcYMxQyIDcYMhA2JDcoMxgyJDcYMiA2KDcoMiQ2LDcsMygyLDcoMig2MDcsMiw2NDccMywyNDcsMjA2GDcgMhQ2GDcgMxwyGDccMjQ2ODYoNiQ2PDYsNig2PDYoNjg2PDYwNiw0VDZANEw0aDRkNkQ2SDRsNGg2SDRoNkQ2TDRwNGw2TDRsNkg2UDR0NHA2UDRwNkw0WDR4NHQ0WDR0NlA2WDSENGA2WDRgNlQ0hDZUNlg0hDZUNlg0pDScNlw2YDTMNKw2YDTINMw0/DTsNPg2ZDUENQA2aDUgNRw2bDZkNQA2bDUANSg1MDUgNSw1MDUgNmg2cDVINTg1aDVcNVA1eDV0NnQ1gDV8NXg2ODYkNiA2NDYwNng2PDZ4NjA3LDQwN3gzLDd4Mnw3LDQsNDA3MDQoNDQ3NDQ8NCw3NDQsNyw3ODcwNDQ3ODQ0NEA3PDRANEQ3PDc4NEA3QDRINDw3QDQ8NzQ2QDc8NEQ2QDRENEw2QDdENzg2QDc4Nzw3SDRQNEg3SDRIN0A3TDdENkA3TDZANFQ3VDZINkQ3VDZEN1A3WDZMNkg3WDZIN1Q3XDZQNkw3XDZMN1g3YDRYNlA3YDZQN1w3TDRUNFw3TDRcNFg3TDRYN2A3ZDRgNFA3ZDRQN0g3aDdQNkQ3aDZENGQ3ZDZUNGA3bDZYNlQ3bDZUN2Q3hDdoNGQ3hDRkNIA2WDSINIQ3iDSMNIg3iDSINlg3iDZYN2w3iDdsN3A3jDSQNIw3jDSMN4g3jDeIN3A3jDdwN3Q3kDSUNJA3kDSQN4w3kDeMN3Q3kDd0N3g3lDSYNJQ3lDSUN5A3lDeQN3g3lDd4N3w3mDScNJg3mDSYN5Q3mDeUN3w3mDeAN3w3nDeENIA3nDSANKA2XDScN5g3oDZcN5g3pDSkNlw3pDZcN6A3qDecNKA3qDSgNKg3rDSsNKQ3rDSkN6Q3sDeoNKg3sDSoNLA3tDZgNKw3rDe0NKw3uDewNLA3uDSwNNA3wDe8NNQ3wDTUNLg3xDfANLg3xDS4NLw3yDfENLw3yDS8NMA3zDfINMA3zDTANMQ30DfMNMQ30DTENMg31DZgN7Q31DfQNMg31DTINmA32De4NNA33DfYNNA33DTQNNg34DfcNNg34DTYNNw35DfgNNw35DTcNOA36DfkNOA36DTgNOQ37DfoNOQ37DTkNOg38DfsNOg38DToNOw3vDf0NPQ3vDT0NNQ3+DfwNOw3+DTsNPw3/DUENmQ0ADkINQQ0ADkEN/w0BDkMNQg0BDkINAA4CDkQNQw0CDkMNAQ4DDkUNRA0DDkQNAg4EDkYNRQ0EDkUNAw4FDkcNRg0FDkYNBA4GDkcNBQ6aDUcNBg4HDv4NPw0IDkkNPQ0IDj0N/Q0JDpkNmw0KDv8NmQ0KDpkNCQ4MDkwNmg0MDpoNBg4MDgYOCw4NDgcOPw1NDQ0OPw0JDpsNSg0LDkwNDA4ODkkNCA5ODUkNDg4PDgkOSg0PDkoNTw0QDkwNCw5QDUwNEA4RDg0OTQ0RDk0NUQ0SDpwNTg0SDk4NDg4TDg8OTw0TDk8NUw1UDVANEA5UDRAOFA5RDVUNEQ4VDlINnA0VDpwNEg4WDhEOVQ0VDlYNUg0XDhMOUw0YDlQNFA4aDhYOVQ0bDlYNFQ5YDVYNGw4cDhcOUw0cDlMNWQ0dDloNVA0dDhgOVA0dDhgOFA5bDRoOVQ1bDRkOGg4eDlgNGw4fDlwNWA0fDlgNHg4cDlkNaQ0gDl0NWg0gDloNHQ4hDp0NXQ0hDl0NIA4iDl4NnQ0iDp0NIQ4jDl4NIg4kDmANXg0kDl4NIw4lDmENYA0lDmANJA4mDmINYQ0mDmENJQ4nDmMNYg0nDmINJg4oDmQNYw0oDmMNJw4ZDlsNZQ0ZDmUNKQ4fDmYNXA0qDmYNHw4rDmcNZg0rDmYNKg4tDlkNaQ0tDlkNaQ0tDmkNaA0tDmgNLA4tDhwOaQ0uDmoNZA0uDmQNKA4vDmsNag0vDmoNLg4wDmwNZw0wDmcNKw4xDm0NbA0xDmwNMA4sDm4NbQ0sDm0NMQ4sDmgNbg0yDm8Naw0yDmsNLw4zDnANbw0zDm8NMg40DikOZQ00DmUNcQ01DnINcA01DnANMw42DjQOcQ03DnMNcg03DnINNQ44DnQNcw04DnMNNw42DnENdQ02DnUNOQ46DnYNdA06DnQNOA47DncNdg07DnYNOg54DXcNOw45DnUNeQ05DnkNPA49DngNOw49DnoNeA0+DjwOeQ0+DnkNew0/DnoNPQ58DXoNPw5BDn4NfQ1BDn0NQA4+DnsNfg0+Dn4NQQ5DDn8NfA1DDnwNPw5DDj8OQg5ADn0NgA1ADoANRA5FDoENfw1FDn8NQw5GDoENRQ5EDoANgg1EDoINRw5GDoMNgQ1IDoQNgw1IDoMNRg5HDocNhg1HDoINhw1JDogNhA1JDoQNSA5KDogNSQ5LDo0Nng1MDoYNjQ1MDo0NSw5MDkcOhg1NDo4NiA1NDogNSg5ODo8Njg1ODo4NTQ5PDo0Nng1PDo0Nng1PDp4Njw1PDo8NTg5PDksOng1QDssNnw3ODVEOzA3QDc0NUg5TDtIN0A3tDfUN9A31DfQN7Q1WDgAO/w1WDv8NVQ4GDgUOBA5UDggO/Q0JDlUO/w0JDv8NCg4JDlYOVQ5XDhAOCw5YDhQOEA5YDhAOVw4VDhIODg5ZDhMOFw5ZDhcOHA5aDiAOHQ5bDiAOWg4hDiAOWw4jDiIOIQ4tDlkOHA5EDkcOXA6KDs0Nyw1dDooOyw1dDssNUA6LDswNUQ6MDs0Nig6NDosOUQ6NDlEOzg2MDlIOzQ2ODtANUg6ODlIOjA6PDo0Ozg2PDs4N0Q2RDlMO0A2RDtANjg6TDtMN2A2TDtgNkg7TDY8O0Q3TDZMOkA7TDZAOjw6UDtINUw6UDlMOkQ6WDtQNlQ6XDtUN1A2XDtQNlg6YDtYN1Q2YDtUNlw6ZDtcN1g2ZDtYNmA6SDtgN1w2SDtcNmQ6aDtkN0g2aDtINlA6bDtkNmg6iDpUO1A2iDtQN2g3bDdkNmw7bDZsOnA7cDdsNnA7cDZwOnQ7dDdwNnQ7dDZ0Ong7eDd0Nng7eDZ4Onw7fDd4Nnw7fDZ8OoA6hDuAN3w2hDt8NoA6iDtoN4Q2kDuYN4A2kDuANoQ6lDuYNpA6lDqQOoQ6lDqEOow6mDqIO4Q2mDuEN5w2lDugN5g2nDukN6A2nDugNpQ6oDqYO5w2oDucN6g2pDusN6Q2pDukNpw6qDqgO6g2qDuoN7A2rDu0N6w2rDusNqQ6sDqoO7A2sDuwN7g2rDq0O7Q2uDqwO7g2uDu4N9g2vDq4O9g2vDvYN9w2wDq8O9w2wDvcN+A2xDrAO+A2xDvgN+Q2yDrEO+Q2yDvkN+g2zDrIO+g2zDvoN+w20Dv0N7w21DrQO7w21Du8N8A22DrUO8A22DvAN8Q23DrYO8Q23DvEN8g24DrcO8g24DvIN8w25DrgO8w25DvMN9A26DrkO9A27DvUN7Q27Du0NrQ67DroO9A27DvQN9Q28DrMO+w28DvsN/A28DvwN/g20Dr0OVA60DlQO/Q2/DgEOAA6/DgAOVg7ADgEOvw7BDgIOAQ7BDgEOwA7CDgMOAg7CDgIOwQ7DDgQOAw7DDgMOwg7EDgQOww7EDgYOBA7FDrwO/g3FDv4NBw69DsYOCA69DggOVA7HDlYOvg7HDlYOCQ7IDlYOvg7IDr4Oxw7JDr8OVg7JDlYOyA7LDsQOww7LDsoOww7MDgsOBg7MDgYOxA7MDsQOyw7NDsUOBw7NDgcODQ4LDswOyw7ODg4OCA7ODggOxg7PDscOCQ7PDgkODw7PDsgOxw7RDgsOyw7RDssO0A5XDgsO0Q7SDs0ODQ7SDg0OEQ5XDtEO0A7TDg4Ozg7UDs8ODw7UDg8OEw5YDlcO0A5YDtAO1Q7WDtIOEQ7WDhEOFg7TDhUODg7XDtYOFg7YDhUO0w7ZDhUO2A7aDtQOEw4aDtcOFg4aDhkO1w7ZDhsOFQ7bDhMOWQ7bDtoOEw7cDh0OFA7cDhQOWA7cDlgO1Q7dDtcOGQ7eDh4OGw7eDhsO2Q7fDh8OHg7fDh4O3g7gDloOHQ7gDh0O3A7hDloO4A7iDlsOWg7iDloO4Q7iDiEOWw7jDiMOIQ7jDiEO4g7kDiQOIw7kDiMO4w7lDiUOJA7lDiQO5A7mDiYOJQ7mDiUO5Q7nDicOJg7nDiYO5g7oDigOJw7oDicO5w7dDhkOKQ7dDikO6Q7qDioOHw7qDh8O3w7rDisOKg7rDioO6g7sDjAOKw7sDisO6w7vDi0OLA7vDiwO7g7wDlkOLQ7wDi0O7w7wDtsOWQ7xDi4OKA7xDigO6A7yDi8OLg7yDi4O8Q4xDjAO7Q4sDjEO7Q4sDu0O7g70DjIOLw70Di8O8g71DjMOMg71DjIO9A40DukOKQ40DvMO6Q72DjUOMw72DjMO9Q73DvMONA73DjQONg74DjcONQ74DjUO9g75DjgONw75DjcO+A73DjYOOQ73DjkO+g77DjoOOA77DjgO+Q78DjsOOg78DjoO+w76DjkOPA76DjwO/Q7+Dj0OOw7+DjsO/A7/Dv0OPA7/DjwOPg4ADz8OPQ4ADz0O/g7/Dj4OQQ7/DkEOAQ8CD0IOPw4CDz8OAA8DD0MOQg4DD0IOAg8FD0AORA4FD0QOBA8FDwEPQQ4FD0EOQA4GD0UOQw4GD0MOAw8HD0YORQ4HD0UOBg8ED0QOXA4ED1wOCA8JD0gORg4JD0YOBw8KDwgPXA4KD1wORw4LD0kOSA4LD0gOCQ8ND0wOSw4ND0sODA8KD0cOTA4OD0oOSQ4OD0kOCw8PD00OSg4PD0oODg8QD04OTQ4QD00ODw8RD08OTg4RD04OEA8RDwwPSw4RD0sOTw6LDokOzA2NDosOzA2NDosOzA2cDpsOmg6tDrkOug6tDroOuw4SD8AOvw4TD8EOwA4TD8AOEg8UD8IOwQ4UD8EOEw8VD8MOwg4VD8IOFA8WDxIPvw4WD78OyQ4WD8kOyA4XDxMPEg8XDxIPFg8YDxQPEw8YDxMPFw/LDsoOww7LDsMOFQ/LDhUPFA/LDhQPGA8ZDxYPyA4ZD8gOzw4aDxcPFg8aDxYPGQ8bDxgPFw/QDssOGA/QDhgPGw8cDxkPzw4cD88O1A4dD9AOGw8dD9UO0A4eD9QO2g4eD9oO2w7cDtUOHQ/cDh0PHw8gD+AO3A4hD+AOIA8hD+EO4A7iDuEOIQ/jDuIOIg8jD+cO5g7tDjAO7A7wDh4P2w73DvoOJA8KD0wODQ8lD1IPig4lD4oOXQ5TD1EPiQ5TD4kOiw5UD4wOig5UD4oOUg9VD1MPiw5VD4sOjQ5WD1UPjQ6ODowOVA+ODlQPVw+PDlYPjQ5ZD5EOjg5fD48OkA5fD5AOkw5fD5MOkg5fD5IOXg9gD5QOkQ5gD5EOWQ9aD5YOlQ5aD5UOYg+XDpYOWg+XDloPWw+YDpcOWw+YDlsPXA+ZDpgOXA+ZDlwPXQ+SDpkOXQ9jD5oOlA5jD5QOYA9kD5oOYw9kD2MPYA9kD2APYQ9lD5wOmg5lD5oOZA9mD50OnA5mD5wOZQ9nD54OnQ5nD50OZg9oD58Ong5oD54OZw9pD6AOnw5pD58OaA9qD6EOoA5qD6AOaQ9rD2IPlQ5rD5UOog5qD6MOoQ5sD6MOag9tD6UOow5tD6MObA9uD2sPog5uD6IOpg5vD6cOpQ5vD6UObQ9wD24Ppg5wD6YOqA5xD6kOpw5xD6cObw9yD3APqA5yD6gOqg5zD6sOqQ5zD6kOcQ90D3IPqg50D6oOrA6uDnQPrA51D60Oqw51D7kOrQ5zD3UPqw6vDnYPrg53D68OsA54D3cPsA54D7AOsQ55D3gPsQ55D7EOsg56D3kPsg56D7IOsw57D3oPsw68DnsPsw58D70OtA59D3wPtA5+D30PtA5+D7QOtQ5/D34PtQ5/D7UOtg6AD38Ptg6AD7YOtw6BD4APtw6BD7cOuA6CD4EPuA6CD7gOuQ6CD7kOdQ+FD70OfA+FD4QPxg6FD8YOvQ6GD7wOxQ6HD4YPxQ6HD8UOzQ6ID4cPzQ6JD84Oxg6JD8YOhA8aDxsPFw+KD4gPzQ6KD80O0g7TDs4OiQ+LDxoPGQ+LDxkPHA+MDxsPGg+MDxoPiw+MDx0PGw/XDooP0g7XDtIO1g6PD9gO0w6QD9kO2A6QD9gOjw+SD4wPiw+SD4sPkQ+TDxwP1A6TD9QOHg+UDxwPkw+VD4sPHA+VDxwPlA+VD5EPiw+WD5IPkQ+WD5EPlQ+WD4wPkg8fDx0PjA8fD4wPlg+XD40P1w6XD9cO3Q6YD94O2Q6YD9kOkA+ZD98O3g6ZD94OmA+bDx4Pmg+cD5MPHg+cDx4Pmw+UD5MPnA+dDx8Plg8gD9wOHw8gDx8PnQ+eDyAP3A6eDyAP3A6fDyAPng+gDyEPIA+gDyAPnw+hD+IOIQ+hDyEPoA+hDyIP4g6iD+MOIg+iDyIPoQ+jD+QO4w6jD+MOog+kD+UO5A6kD+QOow+lD+YO5Q6lD+UOpA+mDyMP5g6mD+YOpQ+nD+cOIw+nDyMPpg+oD+gO5w6oD+cOpw+pD+oO3w6pD98OmQ+qD+sO6g6qD+oOqQ+rD+wO6w6rD+sOqg+sD+0O7A6sD+wOqw+tD+4O7Q6tD+0OrA+uD+8O7g6uD+4OrQ+vD/AO7w6vD+8Org+aDx4P8A6aD/AOrw+wD5sPmg+wD5wPmw+xD/EO6A6xD+gOqA+yD/IO8Q6yD/EOsQ+0D5cP3Q60D90O6Q60D+kO8w60D/MOsw+1D/QO8g61D/IOsg+2D/UO9A62D/QOtQ+4D/YO9Q64D/UOtg/3DrMP8w73DrcPsw+5D/gO9g65D/YOuA+6D/kO+A66D/gOuQ+3D/cOJA+3DyQPuw+8D/sO+Q68D/kOug+9D7sPJA+9DyQP+g6+D/wO+w6+D/sOvA+9D/oO/Q69D/0Ovw/AD/4O/A7AD/wOvg/BD78P/Q7BD/0O/w7CDwAP/g7CD/4OwA/BD/8OAQ/EDwIPAA/EDwAPwg/FDwMPAg/FDwIPxA8FDwQPxg8FD8MPAQ/HDwYPAw/HDwMPxQ/IDwcPBg/IDwYPxw/GDwQPCA/GDwgPyQ/KDwkPBw/KDwcPyA/LD8kPCA/LDwgPCg/MDwsPCQ/MDwkPyg/ODw0PDA/ODwwPzQ8KDw0Pyw/PDw4PCw/PDwsPzA/QDw8PDg/QDw4Pzw/RDxAPDw/RDw8P0A/SDxEPEA/SDxAP0Q/SD80PDA/SDwwPEQ8lD9MPUg9UD1IP0w9YD1YPjw5ZD44OVw9eD5IOXQ9eD1gPjw5eD48OXw9eD9QPWA9aD2IP1Q9lD2QPYQ/WD3QPrg52D9YPrg53D3YPrw57D3kPeg+DD3sPvA6HD4MPvA6HD7wOhg/XD4cPiA/XD4gPig+OD9MOiQ/XD4oP1w7XD9cOjQ+PD9MOjg/bD9oP2A/bD9gP2Q/dD5QPnA/eD5UPlA/eD5QP3Q/fD5YPlQ/fD5UP3g/gD50Plg/gD5YP3w+fDyAPnQ+fD50P4A+fDyAPng+hD6AP4Q/iD6wPqw/jD60PrA/jD6wP4g/jD+IP2g/jD9oP2w/jD9sP3A+uD60P4w/kD5oPrw+wD5oP5A/dD5wPsA+zD5cPtA/lDwEPww/BDwEP5Q/DDwUPxg/OD8sPDQ9TD+YPUQ9ZD1cP5w9aD2IP1Q/uD2UPYQ/uD2EP6A/vD2YPZQ/vD2UP7g/vD+4P6A/vD+gP6Q/wD2cPZg/wD2YP7w/wD+8P6Q/wD+kP6g/xD2gPZw/xD2cP8A/xD/AP6g/xD+oP6w/yD2kPaA/yD2gP8Q/yD/EP6w/yD+sP7A9qD2kP8g9qD/IP7A9qD+wP7Q92D3QP1g/0D/MPdg/0D3YPdw/1D/QPdw/1D3cPeA/2D/UPeA/2D3gPeQ97D/YPeQ/XD/wPhw/9D/cP+A/+D/0P+A/+D/gP+Q//D/4P+Q//D/kP+g/7D/8P+g/9DwAQ9w/+D9gP/Q//D9kP2A//D9gP/g8BEP8P+w/YDwAQ/Q8BENkP/w+QD48Pjg/aDwMQABDaDwAQ2A8EENsP2Q8EENkPARCXDwIQjQ/aDwUQAxAGENwP2w8GENsPBBAIEN8P3g8JEN8PCBAKEOAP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sRBXEbEQVhG6EE0RYxC6EGMQahCzEFkRaxCzEGsQZBBcEbUQtBBcEbQQWxFcEVsRVBFcEVQRVRFcEVYRsRBcEbEQthBcEbYQtRBcEVURVhFdEbgQtxBdEbcQshBdEbIQVxFdEVcRWBFYEbgQXRFeEbkQuBBeEbgQWBFgEboQbRC0EGERWhG0EFoRWxFiEbkQXhFjEbsQuRBjEWIRuRBjEWIRXhFjEV4RXxFkEbsQYxFnEbwQaxBnEWsQWRFnEWYRbhBnEW4QvBBpEXAQvRBpEb0QaBFqEXAQaRFrEXEQcBBrEXAQahFsEb4QcRBsEXEQaxG/EG0RWhG/EFoRYRFuEbQQwBBuEcAQvxBuEb8QYRFuEWERtBDHELsQZBFkEcgQxxBvEcgQZBFxEWARbRBxEW0Q/A9yEWgRvRByEb0QyRBzEWkRaBFzEWgRchF0EcoQvhB0Eb4QbBF0EWwRaxHLEMgQbxF2EXQQbhB2EW4QZhF3EXIRyRB3EckQzBB4EXMRchF4EXIRdxF5EXcQyhB5EcoQdBG/EHoRbRHNEL8QwBB7EcsQbxF8EdYQyxB8EcsQexF8EXsRbxF8EW8RdRF+EXER/A9+EfwPdRDNEHoRvxCAEXYQdBCAEXQQdhGBEXoRzRCCEYERzRCCEc0Q1xCDEdYQfBGEEdgQ1hCEEYMR1hCEEYMRfBGEEXwRfxF+EXUQAhDiEHcRzBDiEMwQeRDZEHcQeRHXEIERghGGEdgQhBGGEYQRhRGIEX4RAhCJEXoQdhCJEXYQgBGKEXsQehCKEXoQiRGLEXwQexCLEXsQihHiEHkQjBGNEX0QeBCNEXgQ2RCPEQkQfhCPEX4Q4xCQEX8QCRCQEQkQjxGREYAQfxCREX8QkBGREYEQgBCSEYIQgRCSEYEQkRGTEYMQghCTEYIQkhGUEYQQgxCUEYMQkxGVEYUQhBCVEYQQlBGWEYYQhRCWEYUQlRGXEYcQhhCXEYYQlhGYEYgQhxCYEYcQlxGYEYkQiBCZEYoQiRCZEYkQmBGaEYER1xDlENcQ2hCHEdgQhhGcEYgRAhCcEQIQixCcEYsQmxGdEYwQfBCdEXwQixGeEXkQjBGeEXkQjRCeEY0QjBCeEYwQnRGeEeIQjBGgEQ0QfRCgEX0QjRGgEY0R2RCgEdkQnxGgEY8QDRChEZAQjxChEY8QoBGiEZEQkBCiEZAQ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YBTGFMUUYBTGFGAUYRTHFMYUYRTHFGEUYhTIFMcUYhTIFGIUYxTJFMgUYxTJFGMUZBTKFMkUZBTKFGQUZRTLFMoUZRTLFGUUZhTMFMsUZhTMFGYUZxTNFMwUZxTNFGcUaBRqFM0UaBRqFGgUaRTOFGoUlRPOFJUTwxTPFMQU8RPPFPET8xNsFGsU8hNsFPITXhTRFNAUwhTRFMIUXxTFFNEUXxTSFM0UahTTFNIUahTUFM8U8xPUFPMT9BPVFPUTbBTYFNcU0RTYFNEUxRTZFNgUxRTZFMUUxhTaFNkUxhTaFMYUxxTbFNoUxxTbFMcUyBTcFNsUyBTcFMgUyRTdFNwUyRTdFMkUyhTeFN0UyhTeFMoUyxTfFN4UyxTfFMsUzBTgFN8UzBTgFMwUzRThFOAUzRThFM0U0hThFNIU0xTiFNQU9BPiFPQT9hPWFPcT9RPWFPUT1RRtFPcT1hRzFHIUcRTYFOQU1xTiFPgTdBTiFHQU6BTiFPYT+BNuFPsT+hNuFPoTbRTpFP8TcxR1FP8T6RR1FOkUcxR1FHMU4xTzFNcU5BT0FPMU5BT0FOQU2BT1FPQU2BT1FNgU2RT2FPUU2RT2FNkU2hT3FPYU2hT3FNoU2xT4FPcU2xT4FNsU3BT5FPgU3BT5FNwU3RT6FPkU3RT6FN0U3hT7FPoU3hT7FN4U3xT8FPsU3xT8FN8U4BT9FPwU4BT9FOAU4RT/FAEUABT/FAAU/hQAFQIUARQAFQEU/xQAFf8U5RQAFeUU5hQBFQMUAhQBFQIUABUBFQAV5hQBFeYU5xQCFQQUAxQCFQMUARUCFQEV5xQCFecU6BQCFegUdBQCFXQUBBT+FAAUBxQEFXcUdhQEFXYUdRQFFQQVdRQFFXUU6hQGFQUV6hQGFeoU6xQHFQYV6xQHFesU7BQIFQcV7BQIFewU7RQJFQgV7RQJFe0U7hQKFQkV7hQKFe4U7xQLFQoV7xQLFe8U8BQMFQsV8BQMFfAU8RQNFQwV8RQNFfEU8hQOFQ0V8hQOFfIU8xQPFQ4V8xQPFfMU9BQQFQ8V9BQQFfQU9RQRFRAV9RQRFfUU9hQSFREV9hQSFfYU9xQTFRIV9xQTFfcU+BQUFRMV+BQUFfgU+RQVFRQV+RQVFfkU+hQWFRUV+hQWFfoU+xQXFRYV+xQXFfsU/BQYFRcV/BQYFfwU/RQaFf4UBxQaFQcUCRQaFRkVAxUaFQMV/hQbFXgUdxQbFXcUBBUcFRsVBBUcFQQVBRUdFRwVBRUdFQUVBhUeFR0VBhUeFQYVBxUfFR4VBxUfFQcVCBUgFR8VCBUgFQgVCRUhFSAVCRUhFQkVChUiFSEVChUiFQoVCxUjFSIVCxUjFQsVDBUkFSMVDBUkFQwVDRUlFSQVDRUlFQ0VDhUmFSUVDhUmFQ4VDxUnFSYVDxUnFQ8VEBUoFScVEBUoFRAVERUpFSgVERUpFREVEhUqFSkVEhUqFRIVExUrFSoVExUrFRMVFBUsFSsVFBUsFRQVFRUtFSwVFRUtFRUVFhUuFS0VFhUuFRYVFxUvFS4VFxUvFRcVGBUxFRoVCRQxFQkUCxQxFTAVGRUxFRkVGhUyFXkUeBQyFXgUGxUzFTIVGxUzFRsVHBU0FTMVHBU0FRwVHRU1FTQVHRU1FR0VHhU2FTUVHhU2FR4VHxU3FTYVHxU3FR8VIBU4FTcVIBU4FSAVIRU5FTgVIRU5FSEVIhU6FTkVIhU6FSIVIxU7FToVIxU7FSMVJBU8FTsVJBU8FSQVJRU9FTwVJRU9FSUVJhU+FT0VJhU+FSYVJxU/FT4VJxU/FScVKBVAFT8VKBVAFSgVKRVBFUAVKRVBFSkVKhVCFUEVKhVCFSoVKxVDFUIVKxVDFSsVLBVEFUMVLBVEFSwVLRVFFUQVLRVFFS0VLhVGFUUVLhVGFS4VLxVIFTEVCxRIFQsUDRRIFUcVMBVIFTAVMRVGFUkVRRVKFXoUeRRKFXkUMhVLFUoVMhVLFTIVMxVMFUsVMxVMFTMVNBVNFUwVNBVNFTQVNRVOFU0VNRVOFTUVNhVPFU4VNhVPFTYVNxVQFU8VNxVQFTcVOBVRFVAVOBVRFTgVORVSFVEVORVSFTkVOhVTFVIVOhVTFToVOxVUFVMVOxVUFTsVPBVVFVQVPBVVFTwVPRVWFVUVPRVWFT0VPhVXFVYVPhVXFT4VPxVYFVcVPxVYFT8VQBVZFVgVQBVZFUAVQRVaFVkVQRVaFUEVQhVbFVoVQhVbFUIVQxVcFVsVQxVcFUMVRBVdFVwVRBVdFUQVRRVdFUUVSRVfFUgVDRRfFQ0UDxRfFV4VRxVfFUcVSBVgFXsUehRgFXoUShVhFWAVShVhFUoVSxViFWEVSxViFUsVTBVjFWIVTBVjFUwVTRVkFWMVTRVkFU0VThVlFWQVThVlFU4VTxVmFWUVTxVmFU8VUBVnFWYVUBVnFVAVURVoFWcVURVoFVEVUhVpFWgVUhVpFVIVUxVqFWkVUxVqFVMVVBVrFWoVVBVrFVQVVRVsFWsVVRVsFVUVVhVtFWwVVhVtFVYVVxVuFW0VVxVuFVcVWBVvFW4VWBVvFVgVWRVwFW8VWRVwFVkVWhVxFXAVWhVxFVoVWxVyFXEVWxVyFVsVXBVzFXIVXBV1FV8VDxR1FQ8UERR1FXQVXhV1FV4VXxV2FXwUexR2FXsUYBV3FXYVYBV3FWAVYRV4FXcVYRV4FWEVYhV5FXgVYhV5FWIVYxV6FXkVYxV6FWMVZBV7FXoVZBV7FWQVZRV8FXsVZRV8FWUVZhV9FXwVZhV9FWYVZxV+FX0VZxV+FWcVaBV/FX4VaBV/FWgVaRVqFX8VaRWBFYAVbBWBFWwVbRWCFYEVbRWCFW0VbhWDFYIVbhWDFW4VbxWFFYQVcBWFFXAVcRWGFXUVERSGFREUExSGFXQVdRWHFYYVExSHFRMUFBSIFYcVFBSIFRQUFRSJFYgVFRSJFRUUFhSKFYkVFhSKFRYUFxSLFYoVFxSLFRcUGBSLFRgUfRR/FHwUdhWMFX8UdhWMFXYVdxWNFYwVdxWNFXcVeBWOFY0VeBWOFXgVeRWPFY4VeRWPFXkVehWPFXoVexWQFYsVfRSQFX0UIRSRFRoUGxSSFZEVGxSSFRsUHBSTFZIVHBSTFRwUHRSUFZMVHRSUFR0UHhSVFZQVHhSVFR4UHxSWFZUVHxSWFR8UIBSAFJYVIBR/FIAUIBR/FIAUIBSXFZAVIRSCFBoUkRWCFIcUGhSYFYQUgxSYFYMUiBSYFSMUhBSZFSQUIxSZFSMUmBWZFYUUJBSJFIYUhRSJFIUUmRWaFZcVIRSaFSEUKBSIFCYUmxWLFCcUihSLFJwTJxScFZ0TJRScFSUUhxSbFSYUKRSbFSkUnRWeFSoUixSeFYwUKhSaFSgULhSaFS4UnxWcFaATnROgFaATnBWdFSkULBSeFY0UjBSgFTAUoBOiFTEUMBSiFTAUoBWhFZ0VLBShFSwULxSNFKETLRSjFaETjRSjFY4UoROfFS4UjxSfFY8UNhSfFTYUpBWlFaMTMRSlFTEUohWQFKMTpRWnFTIUQhSnFUIUkRSoFTMUMhSoFTIUpxWpFaQTMxSpFTMUqBWqFaUTpBOqFaQTqRWrFTQUpROrFaUTqhWsFaEVLxSsFS8UNRSjFaYTjhStFaYToxWuFTgUNxSuFTcUkBSvFTkUOBSvFTgUrhWwFToUORSwFTkUrxWxFTsUOhSxFToUsBWyFTwUOxSyFTsUsRWzFT0UPBSzFTwUshW0FT4UPRS0FT0UsxW1FT8UPhS1FT4UtBW2FUAUPxS2FT8UtRWmFUEUQBSmFUAUthWRFEIUQRSRFEEUphW3FUMUNBS3FTQUqxW4FUQUQxS4FUMUtxW5FUUURBS5FUQUuBW6FUYURRS6FUUUuRW7FUcURhS7FUYUuhWsFTUUkxSsFZMUkhSsFZIUvRW+FaYTrRWkFTYUqxO8FUkURxS8FUcUuxW/Fb0VkhS/FZIUrBO/FawTSRS/FUkUvBW/FbwVvRW+Fa4TphPAFa4TvhXCFaQVqxPCFasTSxTCFUsUwRXDFU0UrhPDFa4TwBXBFUsUTBTBFUwUxBXEFUwUThTEFU4UxRXFFU4UTxTGFZQUTRTGFU0UwxXHFcUVTxTHFU8UshPHFbITlRTHFZUUxRXJFVAUlBTJFZQUxhXJFcgVUBTKFbwTlhSVFLITvBOVFLwTyhXLFVEUUBTLFVAUyBXLFbsTURTMFcsVyBXMFcgVyRWWFLwTWBSWFFgUlxTLFZwUuxOdFJwUyxWdFMsVzBXNFZ4UnRTNFZ0UzBWXFFgUnhSXFJ4UzRWfFM4VvxReFL8UzhXRFc4UwxTRFdAVahTRFWoUzhTPFcIU0BTQFdMUahTSFdAV0RXWFNUUbBTXFNAU0RTXFNMVzxXXFM8V0BTUFeEU0xTUFdMU0BXeFdMV1xTUFd8V4RThFXUU4xTqFHUU4RXqFOMU4RXqFOMU1RXrFOoU1RXrFNUV1hXsFOsU1hXsFNYV1xXtFOwU1xXtFNcV2BXuFO0U2BXuFNgV2RXvFO4U2RXvFNkV2hXwFO8U2hXwFNoV2xXxFPAU2xXxFNsV3BXyFPEU3BXyFNwV3RXzFN4V1xTzFPIU3RXzFN0V3hX9FOEU3xXiFf0U3xXiFd8V1BX/FP4U5BX/FOQV4BX/FOAV5RTlFP8U/hTlFP8U/hQDFeQV/hQDFegV4xUDFeMV5BXpFRgV/RTpFf0U4hXtFewV5RXtFeUV5hXtFeYV5xXuFe0V5xXuFecV6BUZFe4V6BUZFegVAxXrFfIV6hXzFS8VGBXzFRgV6RX0FfMV6RX0FekV7xX3FfYV8BX3FfAV8RX4FfcV8RX4FfEV8hX5FfgV8hX5FfIV6xX6FfkV6xX6FesV7BX7FfoV7BX7FewV7RX8FfsV7RX8Fe0V7hUwFfwV7hUwFe4VGRX9FS8V8xX9FfMV9BX2Ff8V9RX3FQAW9hUBFkYVLxUBFi8V/RUCFgEW/RUCFv0V9BUDFgIW9BUFFgQW/hUGFgUW/hUGFv4V/xUHFgYW/xUHFv8V9hUHFvYVABYIFgcWABYIFgAW9xUJFggW9xUJFvcV+BUKFgkW+BUKFvgV+RULFgoW+RULFvkV+hUMFgsW+hUMFvoV+xUNFgwW+xUNFvsV/BVHFQ0W/BVHFfwVMBUCFkYVARYGFgQWBRYOFl0VSRUPFg4WSRUPFkkVRhUQFg8WRhUSFhEWBhYSFgYWBxYTFhIWBxYUFhMWBxYUFgcWCBYVFhQWCBYVFggWCRYWFhUWCRYWFgkWChYXFhYWChYXFgoWCxYYFhcWCxYYFgsWDBYZFhgWDBYZFgwWDRZeFRkWDRZeFQ0WRxUOFnMVXBUOFlwVXRUUFhIWExYaFlwVcxUaFlwVcxUaFnIVcxUOFhoWcxUbFhQWFRYcFhsWFRYdFhwWFRYdFhUWFhYeFh0WFhYeFhYWFxYfFh4WFxYfFhcWGBYgFh8WGBYgFhgWGRZ0FSAWGRZ0FRkWXhUhFoUVcRUaFiEWcRUaFnEVchUkFiMWHRYkFh0WHhYlFn8VahUmFiUWahUmFmoVaxUnFiYWaxUnFmsVbBUnFmwVgBUoFicWgBUoFoAVgRUpFigWgRUpFoEVghUqFikWghUqFoIVgxUqFoMVbxUrFioWbxUrFm8VcBUrFnAVhBUhFoUVcRUhFoUVcRUhFisWhBUhFoQVhRUtFiwWHxYtFh8WIBYuFi0WIBYuFiAWdBWGFS4WdBUwFi8WexUwFnsVfBUxFjAWfBUxFnwVfRUyFjEWfRUyFn0VfhUzFjIWfhUzFn4VfxUlFjMWfxU1FjQWJhY1FiYWJxY3FikWKhY4FjcWKhY4FioWKxaHFTkWLhaHFS4WhhU6Fn8UjBU7FjoWjBU7FowVjRU8FjsWjRU8Fo0VjhU9FjwWjhU9Fo4VjxUvFo8VexUvFj0WjxUyFj4WMRY/FjIWMxZAFpYVgBRAFoAUfxQ6FkAWfxRCFkEWOxZCFjsWPBZDFocUghREFkMWghREFoIUkRWeFYsURRaaFZ8VRhaeFUUWRxZIFqIVoBVKFp0VoRWjFY0USxZMFp8VpBWlFaIVSRa7FboVuRW+Fa0VoxXCFcEVpBXEFcUVwRVSFskVxhXKFZYUlxRUFswVyRVUFskVUhbNFcwVVBbNFVQWUhZzFs4VnxR0FnMWnxR2FnUWwBR2FsAUwRRkFncWwxRkFsMUrxR5FngWvhR5Fr4UxBR6Fl4UzhV6Fs4VcxZ7FnYWwRR7FsEUwhR7FsIUzxV8FtEVwxR8FsMUdxZ9FnkWxBR9FsQUzxR+FmwUXhR+Fl4UehZ/FnsWzxXSFdEVfBaAFn0WzxSAFs8U1BSBFtYUbBSBFmwUfhaDFn8WzxWDFs8V0xWEFtQV0BWEFtAV0hWGFoAW1BSGFtQU4hSCFtYUgRaHFm0U1hSHFtYUghaIFm4UbRSIFm0UhxaJFm8UbhSJFm4UiBaKFnAUbxSKFm8UiRaLFnEUcBSLFnAUihaMFnMUcRSMFnEUixaNFuMUcxSNFnMUjBaOFtUV4xSOFuMUjRaPFtYV1RWPFtUVjhaQFtcV1hWQFtYVjxaRFtgV1xWRFtcVkBaSFtkV2BWSFtgVkRaTFtoV2RWTFtkVkhaUFtsV2hWUFtoVkxaVFtwV2xWVFtsVlBaWFt0V3BWWFtwVlRaXFoMW0xWXFtMV3hWXFt4V3RWXFt0VlhaYFuYU5RSYFuUU4BWZFucU5hSZFuYUmBaFFugU5xSFFucUmRaGFuIU6BSGFugUhRaaFuIV1BWaFtQVhBacFuAV5BWcFuQV4xWbFuYV5RXjFegV5xXjFecV5hXjFeYVmxaeFukV4hWeFuIVmhagFusV6hWgFuoVnRblFewV6xXlFesVoBblFaAWnRbvFekVnhahFu8V6RWhFu8V6RWkFvEV8BWkFvAVnxbqFfIV8RXqFfEVpBbqFaQWnxalFvQV7xWlFu8VoRaoFvYV9RWoFvUVpxaoFqcWohaoFqIWoxbwFfYVqBbwFagWoxapFvQVpRasFqcW9RWsFvUV/xWsFv8V/hWsFv4VphasFqYWpxatFgMW9BWtFvQVqRatFgIWAxauFq0WqRauFqkWqhawFqYW/hWwFv4VBBawFq8WqxawFqsWphaxFhAWRhWxFkYVAhaxFgIWrRayFrAWBBYRFrIWBBYRFgQWBha0FrMWDha0Fg4WDxYQFrQWDxa1FhAWsRa2FrIWERa3FhEWBha3FhEWBha3FrYWERYSFrcWERa4FrcWEha4FhIWExa4FhIWExa5FhIWFBazFiIWGhazFhoWDha6FrgWEha6FhIWuRa6FrkWFBa6FhQWGxa7FroWGxa7FhsWHBYjFrsWHBYjFhwWHRYiFrwWIRYiFiEWGha7Fr0WuhYkFr4WIxYsFiQWHhYsFh4WHxa/FjUWJxa/FicWKBY2Fr8WKBY2FigWKRbAFjgWKxbAFisWIRa8FsAWIRbBFr4WJBYsFsEWJBbCFiwWLRbCFi0WLhbEFsMWMxbEFjMWJRbFFsQWJRbFFiUWJhbFFiYWNBY1FsUWNBbGFjYWKRbGFikWNxY4FsYWNxbCFi4WORbHFsIWORbHFjkWhxXIFscWhxXIFocViBXJFsgWiBXJFogViRXKFskWiRXKFokVihXLFsoWihXLFooVixXMFkIWPBbMFjwWPRbNFswWPRbNFj0WLxbOFs0WLxbOFi8WMBbPFs4WMBbPFjAWMRbQFs8WMRbQFjEWPhY/FtAWPhY/Fj4WMhbDFj8WMxbDFj8WMhbDFj8WMhbRFssWixXRFosVkBXTFtIWlhXTFpYVQBbUFtMWQBbUFkAWOhZBFtQWOhZBFjoWOxbVFtEWkBXVFpAVlxXWFkMWRBbWFkQWkRXXFtYWkRXXFpEVkhXYFtcWkhXYFpIVkxXZFtgWkxXZFpMVlBXaFtkWlBXaFpQVlRXSFtoWlRXSFpUVlhXVFpcVmhXbFocUQxbbFkMW1hbdFogUmxXdFpsV3BbeFpgViBTeFogU3RbfFpkVmBXfFpgV3hbgFokUmRXgFpkV3xbgFooUiRThFtUWmhXiFpwVhxTiFocU2xbkFpsVnRXkFp0V4xbcFpsV5BblFooU4BbmFooU5RZHFosUihRHFooU5hZHFkUWixTnFuEWmhXnFpoVRhboFqAVnBXoFpwV4hZKFuMWnRXkFuMWShbqFp4VRxbnFkYWnxXpFkgWoBXpFqAV6BbsFqIVSBbsFkgW6RZJFqIV7BZKFqEV7RbqFo0UnhXuFo0U6hbuFksWjRTrFucWnxXrFp8VTBbrFkwWpBXvFpAUpRXvFqUVSRZNFq4VkBRNFpAU7xbzFqYVthXzFrYVThb0FpEUphX0FqYV8xb1FqcVkRT1FpEU9Bb2FqgVpxX2FqcV9Rb3FqkVqBX3FqgV9hb4FqoVqRX4FqkV9xb5FqsVqhX5FqoV+BbtFqEVrBXuFqMVSxZPFqMV7hb8FusWpBXwFq8VrhXwFq4VTRb9FrAVrxX9Fq8V8Bb+FrEVsBX+FrAV/Rb/FrIVsRX/FrEV/hYAF7MVshUAF7IV/xbxFrQVsxXxFrMVABfyFrUVtBXyFrQV8RbyFk4WthXyFrYVtRX6FrcVqxX6FqsV+RYBF7gVtxUBF7cV+hYCF7kVuBUCF7gVARcDF7sVuRUDF7kVAhcEF7sVAxcFF7wVuxUFF7sVBBf7FrwVBRcGF+0WrBUGF6wVvRUGF70VvBUGF7wV+xYGF/sW7RYHF6MVTxYIF74VoxUIF6MVBxf8FqQVwRX8FsEVUBYIF8AVvhUJF8MVwBUJF8AVCBdQFsEVxRVQFsUVChcMF8MVCRcLF5UUURYKF8UVlRQKF5UUCxcMF8YVwxVRFpUUyhVRFsoVDRcOF1IWxhUOF8YVDBcPF80VUhYPF1IWDhcQF5cUUxYNF8oVlxQNF5cUEBcRF80VDxdTFpcUzRVTFs0VERdTFhEXDxdTFg8XEBeYFuAVExecFuMVmxacFhIX4BUUF+UVnRabFuUVFBcVF+oVnxYWF50W6hUWF+oVFRehFu8VnhajFp8W8BUXF6UWoRYYF/QVpRYYF6UWFxcYF/QVpRYZF6kWpRYZF6UWGBeqFqkWGRcbF64WqhYbFxoXrRYbF60WrhYcF68WsBaxFq0WGhcdFxwXsBYdF7AWsha1FrQWEBYeFx0XshYeF7IWthYeF7YWtxYfFx4XtxYfF7cWuBYgFx8XuBYhFyAXuBYhF7gWuha9FiEXuhYiF70WuxYiF7sWIxa+FiIXIxYiF74WwRYkFyMXwRYkF8EWLBbCFiQXLBYlF8UWNRa/FiUXNRYmF88W0BYmF9AWPxYmFz8WwxYnF9QWQRZCFicXQRYoF9YW1xbdFtwW5BbmFuUW4BbmFuAWKhfpFugW4hbpFuIWKRfkFuMWShZJFuwW6RbqFkcWLBfuFuoWLRcFFwQXAxcHF08WLxdQFgoXMBcJFwgXMRczFwwXCRczFwwXCRdRFg0XCxcOFwwXMxcPFw4XMxcPFw4XMxdSF3MWdBY0F1IXdBZUF1MXdRZUF3UWdhZDF1UXdxZDF3cWZBZWF1EXchZWF3IWeBZWF3gWeRZXF3oWcxZXF3MWUhdYF1QXdhZYF3YWexZZF3wWdxZZF3cWVRdaF1YXeRZaF3kWfRZbF34WehZbF3oWVxddF1gXexZdF3sWfxZeF9IVfBZeF3wWWRdfF1oXfRZfF30WgBZcF4EWfhZcF34WWxdcF4IWgRZhF10XfxZhF38WgxZiF4QW0hViF9IVXhdkF4YWhRZkF4UWYxdkF18XgBZkF4AWhhZgF4IWXBdgF4cWghZlF4gWhxZlF4cWYBdmF4kWiBZmF4gWZRdnF4oWiRZnF4kWZhdoF4sWihZoF4oWZxdpF4wWixZpF4sWaBdqF40WjBZqF4wWaRdrF44WjRZrF40WahdsF48WjhZsF44WaxdtF5AWjxZtF48WbBduF5EWkBZuF5AWbRdvF5IWkRZvF5EWbhdwF5MWkhZwF5IWbxdxF5QWkxZxF5MWcBdyF5UWlBZyF5QWcRdzF5YWlRZzF5UWchd0F2EXgxZ0F4MWlxZ0F5cWlhZ0F5YWcxd2F+AVEhd2FxIXdRd2FxMX4BV3F5gWExd3FxMXdhd4F5kWmBZ4F5gWdxdjF4UWmRZjF5kWeBd5F5oWhBZ5F4QWYhd7F5wWmxZ7F5sWehd7F3UXEhd7FxIXnBZ9F50WfBd+FxQXnRZ+F50WfRd+F3oXmxZ+F5sWFBd/F54WmhZ/F5oWeReBFxUXnxaBF58WgBd8F50WFhd8FxYXFRd8FxUXgReCF6EWnhaCF54WfxeEF6MWohaEF6IWgxeEF4AXnxaEF58WoxaCFxcXoRaFFxgXFxeFFxcXgheHF6cWphaHF6YWhheHF4MXohaHF6IWpxaIFxkXGBeIFxgXhReIF6oWGReGF6YWqxaGF6sWiReLFxsXqhaLF6oWiBeLF4oXGheLFxoXGxeMF4kXqxaMF6sWrxaNF4wXrxaNF68WHBeOF7EWGheOFxoXihePF40XHBePFxwXHReRF7UWsRaRF7EWjheRF5AXtBaRF7QWtRaSF48XHReSFx0XHheTF7MWtBaTF7QWkBeUF5IXHheUFx4XHxeTF5UXIhaTFyIWsxaWF5QXHxeWFx8XIBeXF5YXIBeXFyAXIReVF5gXvBaVF7wWIhaZF5cXIReZFyEXvRaaF5kXvRaaF70WIhedF5wXOBadFzgWwBaYF50XwBaYF8AWvBaeF5oXIheeFyIXwRafF54XwRafF8EWIxegF58XIxegFyMXJBehF6AXJBehFyQXwhajF6IXxBajF8QWxRakF6MXxRakF8UWJRebF6QXJRebFyUXvxalF5sXvxalF78WNhamF6UXNhamFzYWxhacF6YXxhacF8YWOBanF6EXwhanF8IWxxaoF6cXxxaoF8cWyBapF6gXyBapF8gWyRaqF6kXyRaqF8kWyharF6oXyharF8oWyxatF6wXzRatF80WzhauF60XzhauF84WzxavF64XzxavF88WJhewF68XJhewFyYXwxawF8MWxBawF8QWohexF6sXyxaxF8sW0RazF7IX0xazF9MW1Ba0F7MX1Ba0F9QWJxe1F7QXJxe1FycXQha2F7UXQha2F0IWzBasF7YXzBasF8wWzRa4F7cX1ha4F9YWKBe5F7gXKBe5FygX1xa6F7kX1xa6F9cW2Ba7F7oX2Ba7F9gW2Ra8F7sX2Ra8F9kW2ha9F7wX2ha9F9oW0ha9F9IW0xa9F9MWshe+F7EX0Ra+F9EW1Ra3F78X2xa3F9sW1ha+F9UW4Ra/F+IW2xYpF+IWvxcpF78XtxfAF90W5BbAF+QWKxfBF94W3RbBF90WwBfCF98W3hbCF94WwRfDF+AW3xbDF98WwhfDFyoX4BbDF+YWKhfFF74X4RbFF+EW5xYrF+QW4xYrF+MWxxfIF+YWwxcsF0cW5hYsF+YWyBfEF8UX5xbEF+cW6xbJF+kWKRfGF0kW6RbGF8kX6RbGF8kXKRfKF0kWxhfHF+MWShbHF0oW7RbHF+0WzBfNF+oWLBfOF+oWzRfOFy0X6hbEF+sW/BbEF/wWzxfLF0kWyhfLF+8WSRbQF00W7xbQF+8WyxfRF/AWTRbRF00W0BfSF/0W8BbSF/AW0RfTF/4W/RbTF/0W0hfUF/8W/hbUF/4W0xfVFwAX/xbVF/8W1BfWF/EWABfWFwAX1RfXF/IW8RbXF/EW1hfYF04W8hbYF/IW1xfZF/MWThbZF04W2BfaF/QW8xbaF/MW2RfbF/UW9BbbF/QW2hfcF/YW9RbcF/UW2xfdF/cW9hbdF/YW3BfeF/gW9xbeF/cW3RffF/kW+BbfF/gW3hfgF/oW+RbgF/kW3xfMF+0W+xbMF/sW4RfOF+4WLRfiF+4WzhfkFwEX+hbkF/oW4BflFwIXARflFwEX5BfmFwMXAhfmFwIX5RfhFwUXAxfhFwMX5hfhF/sWBRfiF08W7hYvF08W4hfjF1AWLhfjF88X/BbjF/wWUBbnFwgXBxfnFwcXLxcuF1AWMBcuFzAX6BfpFzEXCBfpFwgX5xfoFzAXChfoFwoX6hfpFwkXMRfrFwkX6RfqFwoXCxfqFwsXMhcyFwsXDRcyFw0X7RfuFwwXCRfuFwkX6xfuFzMXDBfvFw4XMxfvFzMX7hfsFw0XEBfsFxAX8BfsF+0XDRfvFw8XDhfwFxAXDxfwFw8X7xfxF6sXsRfyF7gXuRfyF7kXuhcpF78XtxcpF78XtxfzF74XxRfzF8UXxBfLF8oXxhfOF80XLBfOFywX9BfPF+MX9RfPF/UXxBcvF+IX9hcuF+gX4xfpF+cXLxfoF+oXMhfsF/AX7RcVGFIXNBcWGBUYNBcYGBcYUxcYGFMXVBcGGBkYVRcGGFUXQxcaGBQYURcaGFEXVhcbGFcXUhcbGFIXFRgcGBgYVBccGFQXWBcdGFkXVRcdGFUXGRgeGBoYVhceGFYXWhcfGFsXVxcfGFcXGxggGBwYWBcgGFgXXRchGF4XWRchGFkXHRgeGFoXXxceGF8XIhgjGFwXWxcjGFsXHxgjGGAXXBckGGAXIxglGCAYXRclGF0XYRcmGGIXXhcmGF4XIRgoGCIYXxcoGF8XZBcoGGQXYxcoGGMXJxgpGGUXYBcpGGAXJBgqGGYXZRcqGGUXKRgrGGcXZhcrGGYXKhgsGGgXZxcsGGcXKxgtGGkXaBctGGgXLBguGGoXaRcuGGkXLRgvGGsXahcvGGoXLhgwGGwXaxcwGGsXLxgxGG0XbBcxGGwXMBgyGG4XbRcyGG0XMRgzGG8XbhczGG4XMhg0GHAXbxc0GG8XMxg1GHEXcBc1GHAXNBg2GHIXcRc2GHEXNRg3GHMXchc3GHIXNhg4GCUYYRc4GGEXdBc4GHQXcxc4GHMXNxg6GHYXdRc6GHUXORg7GHcXdhc7GHYXOhg8GHgXdxc8GHcXOxgnGGMXeBcnGHgXPBg9GHkXYhc9GGIXJhg/GHsXehc/GHoXPhg/GDkYdRc/GHUXexdBGH0XfBdBGHwXQBhCGH4XfRdCGH0XQRhCGD4YehdCGHoXfhdDGH8XeRdDGHkXPRhFGIEXgBdFGIAXRBhAGHwXgRdAGIEXRRhGGIIXfxdGGH8XQxhIGIQXgxdIGIMXRxhIGEQYgBdIGIAXhBdJGIUXghdJGIIXRhhLGIcXhhdLGIYXShhLGEcYgxdLGIMXhxdMGIgXhRdMGIUXSRhKGIYXiRdKGIkXTRhPGIsXiBdPGIgXTBhPGE4YihdPGIoXixdQGE0YiRdQGIkXjBdRGFAYjBdRGIwXjRdSGI4XihdSGIoXThhTGFEYjRdTGI0XjxdVGJEXjhdVGI4XUhhVGFQYkBdVGJAXkRdWGFMYjxdWGI8XkhdXGJMXkBdXGJAXVBhYGFYYkhdYGJIXlBdXGFkYlRdXGJUXkxdaGFgYlBdaGJQXlhdbGFoYlhdbGJYXlxdZGFwYmBdZGJgXlRddGFsYlxddGJcXmRdeGF0YmRdeGJkXmhdhGGAYnBdhGJwXnRdcGGEYnRdcGJ0XmBdiGF4YmhdiGJoXnhdjGGIYnhdjGJ4XnxdkGGMYnxdkGJ8XoBdlGGQYoBdlGKAXoRdnGGYYohdnGKIXoxdoGGcYoxdoGKMXpBdfGGgYpBdfGKQXmxdpGF8YmxdpGJsXpRdqGGkYpRdqGKUXphdgGGoYphdgGKYXnBdrGGUYoRdrGKEXpxdsGGsYpxdsGKcXqBdtGGwYqBdtGKgXqRduGG0YqRduGKkXqhdvGG4YqhdvGKoXqxdxGHAYrBdxGKwXrRdyGHEYrRdyGK0XrhdzGHIYrhdzGK4Xrxd0GHMYrxd0GK8XsBd0GLAXohd0GKIXZhh1GG8Yqxd1GKsX8Rd3GHYYshd3GLIXsxd4GHcYsxd4GLMXtBd5GHgYtBd5GLQXtRd6GHkYtRd6GLUXthdwGHoYthdwGLYXrBd7GHUY8Rd7GPEXsRd9GHwYuBd9GLgX8hd9GPIXuhd+GH0Yuhd+GLoXuxd/GH4Yuxd/GLsXvBeAGH8YvBeAGLwXvReAGL0XsheAGLIXdhiBGHsYsReBGLEXvhd8GIIYtxd8GLcXuBeDGIEYvheEGCkXtxeEGLcXghiFGIQYghiFGIIYfBiDGL4X8xeDGPMXxBeFGCkXhBiGGMYXKReGGCkXhRiGGIQYhRiGGIQYhRiJGMAXKxeJGCsXiBiKGMEXwBeKGMAXiRiLGMIXwReLGMEXihiMGMMXwheMGMIXixiMGMgXwxeNGIMYxBeHGMsXxheHGMYXhhiOGNAXyxeOGMsXhxiQGMcXzBeIGCsXxxeIGMcXkBiRGMgXjBiSGCwXyBeSGMgXkRiSGPQXLBeNGMQX9RePGNEX0BePGNAXjhiTGNIX0ReTGNEXjxiUGNMX0heUGNIXkxiVGNQX0xeVGNMXlBiWGNUX1BeWGNQXlRiXGNYX1ReXGNUXlhiYGNcX1heYGNYXlxiZGNgX1xeZGNcXmBiaGNkX2BeaGNgXmRibGNoX2RebGNkXmhicGNsX2hecGNoXmxidGNwX2xedGNsXnBieGN0X3BeeGNwXnRifGN4X3RefGN0XnhigGN8X3hegGN4XnxihGOAX3xehGN8XoBiQGMwX4ReQGOEXpBilGM4X9BelGPQXkhiiGOAXoRiiGOQX4BemGOUX5BemGOQXohijGOYX5RejGOUXphikGOEX5hekGOYXoxilGOIXzhenGOIXpRinGPYX4hf1F+MX6Bf1F+gXqBinGC8X9hepGC8XpxirGC8XqRisGOkXLxesGC8XqxiqGDIXrRioGOgXMheoGDIXqhitGDIX7RetGO0X9xesGOsX6ReuGO4X6xeuGOsXrBivGO4XrhiyGPAXsRj3F+0X8Bf3F/AXshiwGO4XrxiwGO8X7hexGPAX7xexGO8XsBj4FxUYFhi0GLMYFBi0GBQYGhgeGLQYGhgoGCcYtRgoGLUYIhgpGCQYIxg/GDoYORi2GH0YfhiDGHsYgRiFGHwYtxiFGHwYtxi5GI4Yhxi6GJEYjBi6GJIYkRiNGPUXuBinGKUYvBj1F6gYuxiqGK0Y9xeuGKwYvRi+GLAYrxi+GK8YrhiyGLEYsBiyGLAYvhi/GNsYFRi/GBUY+BfdGNwYFxjdGBcYGBjNGN4YGRjNGBkYBhjfGNoYExjfGBMYFBjfGBQYsxjgGN8YsxjgGLMYtBjhGBsYFRjhGBUY2xjiGN0YGBjiGBgYHBjjGB0YGRjjGBkY3hjlGOAYtBjlGLQYHhjlGOQY3xjlGN8Y4BjhGB8YGxjmGB8Y4RjoGOIYHBjoGBwYIBjpGCEYHRjpGB0Y4xjrGOUYHhjrGB4YIhjrGCIYtRjrGLUY6hjrGOoY5BjrGOQY5RjsGCMYHxjsGB8Y5hjtGCkYIxjtGCMY7BjtGOwY5hjtGOYY5xjvGOgYIBjvGCAYJRjwGCYYIRjwGCEY6RjyGOoYtRjyGLUYJxjuGCoYKRjuGCkY7RjzGCsYKhjzGCoY7hj0GCwYKxj0GCsY8xj1GC0YLBj1GCwY9Bj2GC4YLRj2GC0Y9Rj3GC8YLhj3GC4Y9hj4GDAYLxj4GC8Y9xj5GDEYMBj5GDAY+Bj6GDIYMRj6GDEY+Rj7GDMYMhj7GDIY+hj8GDQYMxj8GDMY+xj9GDUYNBj9GDQY/Bj+GDYYNRj+GDUY/Rj/GDcYNhj/GDYY/hgAGe8YJRgAGSUYOBgAGTgYNxgAGTcY/xgCGTsYOhgCGToYARnxGDwYOxjxGDsYAhnyGCcYPBjyGDwY8RgDGT0YJhgDGSYY8BgFGT4YBBkGGT8YPhgGGT4YBRkGGQEZOhgGGToYPxgIGUEYQBgIGUAYBxkEGUIYQRgEGUEYCBkEGT4YQhgJGUMYPRgJGT0YAxkLGUUYRBgLGUQYChkHGUAYRRgHGUUYCxkMGUYYQxgMGUMYCRkOGUgYRxgOGUcYDRkOGQoZRBgOGUQYSBgPGUkYRhgPGUYYDBkRGUsYShgRGUoYEBkRGQ0ZRxgRGUcYSxgSGUwYSRgSGUkYDxkQGUoYTRgQGU0YExkVGU8YTBgVGUwYEhkVGRQZThgVGU4YTxgWGRMZTRgWGU0YUBgXGRYZUBgXGVAYURgYGVIYThgYGU4YFBkZGRcZURgZGVEYUxgbGVUYUhgbGVIYGBkbGRoZVBgbGVQYVRgcGRkZUxgcGVMYVhgdGVcYVBgdGVQYGhkeGRwZVhgeGVYYWBgdGR8ZWRgdGVkYVxggGR4ZWBggGVgYWhghGSAZWhghGVoYWxgfGSIZXBgfGVwYWRghGVsYXRgjGSEZXRgkGSMZXRgkGV0YXhgnGSYZYBgnGWAYYRgiGScZYRgiGWEYXBgoGSQZXhgoGV4YYhgpGSgZYhgpGWIYYxgqGSkZYxgqGWMYZBgrGSoZZBgrGWQYZRgtGSwZZhgtGWYYZxguGS0ZZxguGWcYaBglGS4ZaBglGWgYXxgvGSUZXxgvGV8YaRgwGS8ZaRgwGWkYahgmGTAZahgmGWoYYBgxGSsZZRgxGWUYaxgyGTEZaxgyGWsYbBgzGTIZbBgzGWwYbRg0GTMZbRg0GW0Ybhg2GTUZcBg2GXAYcRg3GTYZcRg3GXEYchg4GTcZchg4GXIYcxg5GTgZcxg5GXMYdBg5GXQYZhg5GWYYLBk6GTQZbhg6GW4Ybxg6GW8YdRg8GTsZdhg8GXYYdxg9GTwZdxg9GXcYeBg+GT0ZeBg+GXgYeRg/GT4ZeRg/GXkYehg1GT8Zehg1GXoYcBhAGToZdRhAGXUYexhCGUEZfRhCGX0YthhCGbYYfhhDGUIZfhhDGX4YfxhEGUMZfxhEGX8YgBg7GUQZgBg7GYAYdhhFGUAZexhFGXsYgxhBGUYZfBhBGXwYfRhHGYUYfBhHGXwYRhlIGUcZRhlIGUYZQRlLGUUZgxhLGYMYjRhLGY0YShlLGUUZShlIGYYYhRhIGYUYRxlIGYcYhhhMGYcYSBlKGY0YuBhKGbgYSRlNGbkYhxhNGYcYTBlNGY4YuRhOGY8YjhhOGY4YTRlPGY8YThlUGYgYkBhUGZAYUxlVGYgYVBlWGYkYiBhWGYgYVRlXGYoYiRhXGYkYVhlYGYsYihhYGYoYVxlZGYsYWBlaGYwYixhaGYsYWRlaGboYjBhJGbgY9RdJGfUXXBlQGZMYjxhQGY8YTxlRGZQYkxhRGZMYUBldGZUYlBhdGZQYURleGZYYlRheGZUYXRlfGZcYlhhfGZYYXhlgGZgYlxhgGZcYXxlhGZkYmBhhGZgYYBliGZoYmRhiGZkYYRljGZsYmhhjGZoYYhlkGZwYmxhkGZsYYxllGZ0YnBhlGZwYZBlmGZ4YnRhmGZ0YZRlnGZ8YnhhnGZ4YZhloGaAYnxhoGZ8YZxlpGaEYoBhpGaAYaBlqGaIYoRhqGaEYaRlrGaYYohhrGaIYahlsGaMYphhsGaYYaxlSGaQYoxhSGaMYbBlTGZAYpBhTGaQYUhltGboYWhluGZIYuhhuGboYbRlcGfUXuxhcGbsYWxlvGaUYkhhvGZIYbhlwGaUYbxlwGbwYpRhbGbsYqBhwGacYvBhyGacYcBmoGKoYcRmoGHEZWxlyGakYpxh0GakYchl0GasYqRhxGaoY9xdxGfcXcxl2GawYqxh2GasYdBl2Gb0YrBh1GbIYeBl5GXMZ9xd5GfcXshh5GbIYdRl5GXUZcxl3Gb0Ydhl3Ga4YvRh4Gb4Yrhh4Ga4Ydxl4GbIYvhh7GXoZ2xh7GdsYvxjAGHsZvxh6GeEY2xjkGHwZ3xjkGHwZ3xjnGOYY4RjnGOEYehkGGX0ZARkZGRcZFhkZGRcZFhl+GUIZQxlEGX4ZQxlCGX8ZQRlIGUEZfxmBGUgZfxlLGUUZShlLGUoZSRlLGUkZgBlLGYAZRRlNGUwZSBlNGUgZgRlNGYEZghmDGVAZTxmDGU8ZThmEGVcZVhlZGVgZVxlZGVcZhBlJGVwZWxlwGW8ZbhlbGXEZhRlzGXUZhhmhGaAZexmhGXsZwBihGcAYwRiHGaEZwRijGaIZ3BijGdwY3RiTGaQZ3hiTGd4YzRilGZ8Z2himGaUZ2himGdoY3xioGXoZexmoGXsZoBmoGacZehmpGagZoBmpGaAZoRmqGaMZ3RiqGd0Y4hirGeMY3hirGd4YpBmtGaYZ3xitGd8Y5BitGawZpRmtGaUZphnnGHoZpxmuGecYpxmuGacZqBmwGaoZ4hiwGeIY6BixGekY4xixGeMYqxnkGOoYsxnkGLMZrRm0Ge0Y5xi0GecYrhm1Ge4Y7Ri1Ge0YtBm1GbQZrhm1Ga4Zrxm4GbAZ6Bi4GegY7xi5GfAY6Ri5GekYsRm8GbMZ6hi8GeoY8hi8GfIY8Ri8GfEYuxm8GbsZshm8GbIZsxnzGO4YtRm2GfMY7hi2GfMY7hi2GfMYtRm3GfQY8xi3GfMYthm9GfUY9Bi9GfQYtxm+GfYY9Ri+GfUYvRm/GfcY9hi/GfYYvhnAGfgY9xjAGfcYvxnBGfkY+BjBGfgYwBnCGfoY+RjCGfkYwRnDGfsY+hjDGfoYwhnEGfwY+xjEGfsYwxnFGf0Y/BjFGfwYxBnGGf4Y/RjGGf0YxRnHGf8Y/hjHGf4YxhnIGbgZ7xjIGe8YABnIGQAZ/xjIGf8YxxnKGQEZfRnKGX0ZyRm6GQIZARm6GQEZyhm7GfEYAhm7GQIZuhnLGQMZ8BjLGfAYuRnNGQUZBBnNGQQZzBnOGQYZBRnOGQUZzRnOGckZfRnOGX0ZBhnQGQgZBxnQGQcZzxnMGQQZCBnMGQgZ0BnRGQkZAxnRGQMZyxnTGQoZ0hnUGc8ZBxnUGQcZCxnUGQsZChnUGQoZ0xnVGQwZCRnVGQkZ0RnSGQ4ZDRnSGQ0Z1hnSGQoZDhnXGQ8ZDBnXGQwZ1RnYGQ8Z1xnbGREZEBnbGRAZ2hnWGQ0ZERnWGREZ2xnYGRIZDxnaGRAZExnaGRMZ2RncGRIZFRncGRIZ2BncGRQZFRndGdwZ2BndGdgZ2RndGdkZExndGRMZFhncGRgZFBncGd4ZGBndGd8Z3BngGd0ZFhngGRYZFxnhGeAZFxnhGRcZGRneGRsZGBneGeIZGhneGRoZGxnjGeEZGRnkGeMZGRnkGRkZHBnlGR0ZGhnlGRoZ4hnmGeQZHBnmGRwZHhnlGecZHxnlGR8ZHRnoGeYZHhnoGR4ZIBnpGegZIBnpGSAZIRnnGeoZIhnnGSIZHxnrGekZIRnrGSEZIxnsGesZIxnsGSMZJBnvGe4ZJhnvGSYZJxnqGe8ZJxnqGScZIhnwGewZJBnwGSQZKBnxGfAZKBnxGSgZKRnyGfEZKRnyGSkZKhnzGfIZKhnzGSoZKxn1GfQZLBn1GSwZLRn2GfUZLRn2GS0ZLhntGfYZLhntGS4ZJRn3Ge0ZJRn3GSUZLxn4GfcZLxn4GS8ZMBnuGfgZMBnuGTAZJhn5GfMZKxn5GSsZMRn6GfkZMRn6GTEZMhn7GfoZMhn7GTIZMxk0GfsZMxn9GfwZNRn9GTUZNhn+Gf0ZNhn+GTYZNxn/Gf4ZNxn/GTcZOBkAGv8ZOBkAGjgZORkAGjkZLBkAGiwZ9BkBGvsZNBkCGgEaNBkDGgIaNBkDGjQZOhkFGgQaOxkFGjsZPBkGGgUaPBkGGjwZPRkHGgYaPRkHGj0ZPhkIGgcaPhkIGj4ZPxn8GQgaPxn8GT8ZNRkJGgMaOhkJGjoZQBkJGgIaAxoLGgoaQhkLGkIZfhkMGgsafhkMGn4ZRBkNGgwaRBkEGg0aRBkEGkQZOxkPGgkaQBkPGkAZRRkPGg4aAhoPGgIaCRoRGhAafxkRGn8ZQhkKGhEaQhkPGkUZgBkPGoAZDhoQGoEZfxkTGoIZgRkTGoEZEBoTGhAaERoUGhEaExoUGhEaChoWGg4agBkWGoAZSRkWGg4aEhoUGk0ZghkUGoIZExoVGk4ZTRkVGk0ZFBoZGk4ZFRoXGoMZThkXGk4ZGRoXGhkaFRoXGlAZgxkaGlEZUBkaGlAZFxobGlEZGhocGl0ZURkcGlEZGxojGlMZUhkjGlIZIhokGlQZUxkkGlMZIxokGlUZVBklGlYZVRklGlUZJBomGoQZVhkmGlYZJRonGlkZhBknGoQZJhoYGlsZKRpJGVsZGBpJGRgaFhodGl4ZXRkdGl0ZHBoeGl8ZXhkeGl4ZHRoqGmAZXxkqGl8ZHhorGmEZYBkrGmAZKhosGmIZYRksGmEZKxotGmMZYhktGmIZLBouGmQZYxkuGmMZLRovGmUZZBkvGmQZLhowGmYZZRkwGmUZLxoxGmcZZhkxGmYZMBoyGmgZZxkyGmcZMRozGmkZaBkzGmgZMhofGmoZaRkfGmkZMxogGmsZahkgGmoZHxohGmwZaxkhGmsZIBpSGWwZIRpSGSEaIho0GloZWRk0GlkZJxo1Gm0ZWhk1GloZNBopGlsZhRkpGoUZKBo2Gm4ZbRk2Gm0ZNRo3GnAZbhk3Gm4ZNhooGnEZcxkoGnMZORooGoUZcRk6GnAZNxo7GnIZcBk7GnAZOho4GnMZhhk4GoYZPRo4Gjkacxk+GnQZchk+GnIZOxo/GnQZPho9GnUZeBk9GngZPBqGGXUZPRp2GXQZPxpAGnYZdBlAGnYZdBlAGnYZPxpBGncZdhlBGnYZQBp4GXcZQRp4GUEaQhp4GUIaPBqpGUQaqBmsGaUZQxqsGaUZQxqvGa4ZqBmvGUQaqBmvGUQaqRmtGbMZshmtGbIZrBm2GbUZrxm2Ga8ZRRq5GbEZqxnVGdEZyxnVGcsZRhrPGdQZ0xnYGdcZ1RnYGdUZRxrYGUcaSBrZGdgZSBpJGtYZ2xlJGtsZ2hndGeAZ4RlKGuIZ3hnfGUoa3hnfGd4Z3BnjGd0Z4RlMGucZ5RnxGewZ8BlNGv4Z/xkCGvsZARpOGgwaDRpOGg0aBBpPGhEaChpPGgoaCxpQGk8aCxpQGgsaDBoTGgoaFBoTGhEaChoVGhQaExoVGhMaERoVGhEaTxoWGg4aEhoWGhgaURoWGlEaDhoXGhUaUhpXGhwaGxpXGhsaGhpYGh0aHBpYGhwaVxpTGiEaIBpTGiAaWRpUGiIaIRpUGiEaUxojGiIaVBolGiQaVRpaGiYaJRoYGikaKBoYGigaVho2GjUaWxo6GjcaNho5GjgaXRo7GjoaXBo9Gl0aOBo+GjsaXhpgGkAaPxpgGj8aPhpgGj4aXxpCGkEaQBpCGkAaYBp1GnQaoRl1GqEZhxl2GnUahxl3GnYahxl3GocZiBlhGncaiBl5Gngaohl5GqIZoxl7GnoapBl7GqQZkxl8Gnsakxl8GpMZlBlrGnwalBl+Gn0anhl+Gp4ZnxmsGX4anxmsGZ8ZpRmpGaEZdBp/GqkZdBp/GnQadRp/GnUadhqAGnkaoxmAGqMZqhmBGqsZpBmBGqQZehqCGoEaehqCGnoaexqEGqUZrBmEGqUZrBmEGoMafhqEGn4arBmFGkUarxmFGq8ZqRmFGqkZfxqHGoAaqhmHGqoZsBmJGoQarBmJGqwZshmJGogagxqJGoMahBqKGrYZRRqKGkUahRqLGrYZihqLGooahRqMGrcZthmMGrYZixqMGosahRqMGoUahhqNGr0ZtxmNGrcZjBqPGocasBmPGrAZuBmQGrkZqxmQGqsZgRqTGokashmTGrIZuxmTGrsZuhmTGroZkhqTGpIaiBqTGogaiRq+Gb0ZjRq+GY0ajhqUGr8ZvhmUGr4ZjhqVGsAZvxmVGr8ZlBqWGsEZwBmWGsAZlRqXGsIZwRmXGsEZlhqYGsMZwhmYGsIZlxqZGsQZwxmZGsMZmBqaGsUZxBmaGsQZmRqbGsYZxRmbGsUZmhqcGscZxhmcGsYZmxqdGo8auBmdGrgZyBmdGsgZxxmdGscZnBqRGsoZyRmRGskZnhq6GcoZkRq6GZEakhqfGssZuRmfGrkZkBqiGs0ZzBmiGswZoRqjGp4ayRmjGskZzhmjGs4ZzRmjGs0ZohqjGqIanhqfGkYayxmmGs8ZpRqgGtAZzxmgGs8ZphrMGdAZoBrMGaAaoRqnGtUZRhqnGkYanxqnGkca1RmnGp8apBqoGqcapBqtGtIZrBqtGtMZ0hmuGqUazxmuGs8Z0xmuGtMZrRquGq0apRqoGkgaRxqoGkcapxqpGkgaqBqrGtYZSRqrGkkaqhrWGawa0hnWGasarBqvGtkZSBqvGkgaqRqvGqoaSRqvGkka2hmvGtoZ2RmvGqkaqhpKGksa4hmxGrAaShqxGkoa3xmyGrEa3xmyGt8Z3RmzGrIa3RmzGt0Z4xm1GrQa5Rm1GuUZ4hm1GuIZSxq1GuIZSxq1GuIZSxqwGrUaSxqwGksaShq2GrMa4xm2GuMZ5Bm3GucZTBq3GuUZtBq3Gkwa5Rm1GrcatBq4GuQZ5hm4GrYa5Bm5Grga5hm5GuYZ6BnpGbka6Bm3Groa5xm7Grka6Rm8Grsa6Rm8GukZ6xnsGbwa6xm9Gu4Z7xm9Gu4Z7xm9Gu8Z6hm6Gr0a6hm6GuoZ5xm+Grwa7Bm/Gr4a7Bm/GuwZ8RnAGr8a8RnAGvEZ8hnzGcAa8hnCGsEa9BnCGvQZ9RnDGsIa9RnDGvUZ9hnEGsMa9hnEGvYZ7RnFGsQa7RnFGu0Z9xnGGsUa9xnGGvcZ+BnHGsYa+BnHGvgZ7hnHGu4Z7xm9Gsca7xnIGsAa8xnJGsga8xnJGvMZ+RnKGska+RnKGvkZ+hnLGvwZ/RnMGssa/RnMGv0Z/hnNGswa/hnNGv4ZTRrOGs0aTRrOGk0a/xnPGs4a/xnPGv8ZABrPGgAa9BnPGvQZwRrKGvoZ+xnQGsoa+xkCGtAa+xnSGtEaBRrSGgUaBhrTGtIaBhrTGgYaBxrUGtMaBxrUGgcaCBrVGtQaCBrVGgga/BnVGvwZyxrXGtYa0BrXGtAaAhrYGgwaThrYGk4aBBrRGgQaBRrRGtgaBBraGtcaAhraGgIaDhraGtka1hraGtYa1xrbGlAaDBrbGk8aUBrcGtsaDBrcGgwa2BoOGlEa2RoOGtka2hrdGhUaTxreGhUaUhreGhUa3RreGt0aTxreGk8a2xrfGt4a2xrfGtsa3BrnGtkaURrnGlEaGBrnGhga5hrnGuYa2RoXGlIa3hrfGhoaFxrfGhca3hroGhoa3xrhGlQaUxrhGlMa4BriGiMaVBriGlQa4RrjGiQaIxrjGiMa4hrkGlUaJBrkGiQa4xrmGhgaVhrmGlYa5RpXGhoa6BrpGlgaVxrpGlca6BrpGh0aWBrqGh4aHRrqGh0a6RrxGioaHhrxGh4a6hryGisaKhryGioa8RrzGiwaKxrzGisa8hr0Gi0aLBr0Giwa8xr1Gi4aLRr1Gi0a9Br2Gi8aLhr2Gi4a9Rr3GjAaLxr3Gi8a9hr4GjEaMBr4GjAa9xr5GjEa+Br6GjIaMRr6GjEa+RrrGjMaMhrrGjIa+hrsGh8aMxrsGjMa6xrtGiAaHxrtGh8a7BpZGiAa7RpTGlka7RpTGu0a4BruGloaJRruGiUaVRruGlUa5BruGiYaWhrvGicaJhrvGiYa7hr7Gica7xrlGiga8BpWGiga5Rr/GjQaJxr/Gica+xr7GjQa/xr8GjUaNBr8GjQa+xoAG1saNRoAGzUa/Br+Gjka/Ro5GvAaKBo5Gv4a8BoDGzYaWxoDG1saABsAGzYaAxsBGzoaNhoBGzYaABsBG1waOhoEG1waARv9Gj0aPBr9GjwaAhtdGv0aORpdGj0a/RpeGlwaBBsGGzsaXBoGG14aXBoGG14aBBsGGwQbBRsGGzsaXhoHGz4aXhoHG14aBhsHG18aPhoIG2AaXxoIG18aBxsJG0IaYBoJG2AaCBtCGgkbChs8GkIaChs8GgobAht3GgsbdhoMG3caYRpiGgwbYRoNG3waaxoOGw0baxoOG2sabBoPGw4bbBoPG2wabRoQGw8bbRoQG20abhp9GhEbcxqDGhIbfRqDGn0afhp/GnYaCxsTGwsbdxoTG3caDBsUG4IaexoUG4EaghoUG4EaghoVGxQbexoVG3safBoWGxUbfBoWG3waDRsXGxYbDRsXGw0bDhsYGxEbfRoYG30aEhuDGhgbEhuGGoUafxqGGn8aCxsaG4YaCxsaGwsbExscG4EaghoUGxwbghqIGh0bGBuIGhgbgxqIGoMaGRuIGoMaGRuNGowahhqNGoYaGhuOGo0aGhuOGhobGxuQGoEaHBseG5AaHBseGxwbFBseGxQbFRuSGpEaHRuSGh0biBqRGp4aHxsiG58akBoiG5AaHhsjGyIbHhuiGqEaIBuiGiAbIRuiGiEbnhoiG6QanxqoGqQaIhupGqgaIhupGiIbIxuqGqkaIxuqGiMbJBurGqoaJBurGiQbJRusGqsaJRusGiUbJhsmG6UarRomG60arBonG7catRooGycbtRooG7UasBopGygbsBopG7AasRoqGykbsRoqG7EashorGyobshorG7Iasxq4GrMathq4Gisbsxq5Grgathq5GrgathosGysbuBq5GiwbuBotG70auhouGy0buhouG7oatxonGy4btxovG7wavhq/Gi8bvhowG8cavRotGzAbvRrPGs0azhoyGzEbxRoyG8UaxhozGzIbxhozG8Yaxxo0GzMbxxo0G8caMBs1GzQbMBs1GzAbLRsuGzUbLRs2G8kayhrQGjYbyho0GzcbMxvWGjgbNhvWGjYb0Bo5G9ga0RrSGjkb0Ro6GzMbNxs7GzobNxs7GzcbNBs8GzsbNBs8GzQbNRs9GzwbNRvZGkEbOBvZGjgb1hpCG9wa2BpCG9gaORs+GzwbPRtFG9wa3xrfGkUb3BpGG98a3BpGG9waQhtHG0YbQhvgGu0aQxvgGkMbOhtIG+AaOhs7G+Ea4Bo7G+AaSBs7G0gbOhs8G+Ia4Ro8G+EaOxs+G+Ma4ho+G+IaPBvkGuMaPhvkGj4bPxvuGuQaPxvuGj8bQBvvGu4aQBvvGkAbRBvZGuYa5RrZGuUaSxvZGksbQRvoGt8aRhvoGkYbRxvpGugaRxvtGuwaQxtJG+8aRBvlGvAaSxtMG/Ma8hpNG/Qa8xpNG/MaTBtOG/Ua9BpOG/QaTRtPG/Ya9RpPG/UaThtQG/ca9hpQG/YaTxv5Gvga9xr5GvcaUBtJG/sa7xpKG/wa+xpKG/saSRtRG/waShvwGv4a/RrwGv0aUxsAG/waURsBGwAbURsBG1EbUhv9GgIbUxsFGwQbARtUGwcbBhtUGwYbBRtVGwgbBxtVGwcbVBsKGwkbCBsKGwgbVRtbGwwbYhpcG1sbYhpcG2IaYxpdG1wbYxpfG1obeBpfG3gaeRpgGxcbDhtgGw4bDxthGxAbbhphG24abxpiG2EbbxpjG2IbbxpjG28acBpkG2MbcBpkG3AacRplG2QbcRplG3EachpmG2UbchoRG2YbchoRG3IacxpnGxEbcxpnGxEbcxpoGxMbDBtpG2gbDBtpGwwbWxtqG2kbWxtqG1sbXBtrG18beRprG3kagBpsGxcbYBtsG2AbDxttG2wbDxttGw8bEBtuG20bEBtuGxAbYRtuG2EbYhtvG24bYhtvG2IbYxtwG28bYxtwG2MbZBtxG3AbZBtxG2QbZRtxG2UbZhtyG3EbZhtyG2YbERtnGxEbGBtnG3IbERsaGxMbaBtzGxsbGhtzGxobaBtzG2gbaRt0G3MbaRt0G2kbaht2G2sbgBp2G4Aahxp4G3cbFht4GxYbFxtsG3gbFxt6G3kbcRt6G3Ebcht6G3IbZxsdG3obZxsdG2cbGBt7G44aGxt7Gxsbcxt8G5Qajhp8G44aext8G3sbcxt8G3MbdBt9G5UalBp9G5QafBt9G3wbdBt9G3QbdRt+G5YalRp+G5UafRt/G5calhp/G5YafhuAG5galxqAG5cafxuBG5kamBqBG5gagBuCG5oamRqCG5kagRuDG5samhqDG5oaghuFG3YbhxqFG4cajxqFG48anRqFG50ahBuGGx4bFRuHG4YbFRuHGxUbFhuHGxYbdxuIG4cbdxuIG3cbeBuJG4gbeBuJG3gbbBuKG4kbbBuKG2wbbRuLG4obbRuLG20bbhuMG4sbbhuMG24bbxuNG4wbbxuNG28bcBuOG40bcBuOG3AbcRuOG3EbeRsfG44beRsfG3kbehuPGx0bkRqPG5EaHxuPGx8behuPG3obHRucGpsagxucGoMbhBucGoQbnRqQG4wbjRuOGyEbIBuOGyAbkBuOG5AbjRsfG54aIRsfGyEbjhsjGx4bhhskGyMbhhskG4YbhxuRGyQbhxuRG4cbiBuSG5EbiBuSG4gbiRuTG5IbiRuTG4kbihuUG6YapRqUG6UakxuUG5MbihuUG4obixuVG6AaphqVG6YalBuVG5QbixuVG4sbjBugGpUbjBuWG5AbIBuWGyAboRqWG6EaoBqWG6AajBuWG4wbkBslGyQbkRsmGyUbkRsmG5EbkhulGiYbkhulGpIbkxuXGykbKhuYG5cbKhuYGyobKxuZGysbLBuaG5kbLBuaGywbuRqbG7kauxqcGy4bJxudG5wbJxudGycbKBueG50bKBufG54bKBufGygbKRugG58bKRugGykblxuhG6AblxuhG5cbmBuhG5gbKxuiG6EbKxuiGysbmRujG6IbmRujG5kbmhujG5obuRqkG5sbuxqkG6MbuRqkG7kamxulG6QbuxqlG7savBovG6UbvBqnG6YbwhqnG8IawxqoG6cbwxqoG8MaxBqpG6gbxBoxG6kbxBoxG8QaxRqeG6obnBueG5wbnRurG6UbLxusG6sbLxusGy8bvxqtG6wbvxqtG78awBrIGq0bwBqvG64bzBqvG8wazRqwG68bzRqwG80azxqxG7AbzxqxG88awRqxG8EawhqmG7EbwhqyG6gbqRuzGzEbxRqzGzEbxRqzG7IbqRuzG6kbMRu0G7MbMRsyG7QbMRu1GzUbLhu2G7UbLhu2Gy4bnBu2G5wbqhu3G7Ybqhu3G6obnhu4G7cbnhu4G54bnxu5G7gbnxu5G58boBu6G7kboBu6G6AboRu7G7oboRu7G6Ebohu8G60byBq9G7wbyBq9G8gayRq+G70byRo2G74byRrAG78b1BrAG9Qa1RrBG8Ab1RrBG9UayxquG8sazBquG8EbyxrCG7IbsxvCG7IbsxvDG7MbtBvDG7QbMhvEG8MbMhs3G8QbMhs3GzIbMxvFG7Ubths4G70bvhs4G74bNhvGGzkb0hrHG8Yb0hrIG8cb0hrIG9Ia0xrJG8gb0xq/G8kb0xq/G9Ma1BrKG8IbsxvLG8obsxvLG7MbwxtDG8sbwxtDG8MbxBs6GzMbNxs6G0MbxBs6G8QbNxu1Gz4bPRu1Gz0bNRvFGz8bPhvFGz4btRtAGz8bxRtAG8UbthtAG7YbtxvMG0AbtxvMG7cbuBvNG8wbuBvNG7gbuRvOG80buRvOG7kbuhvPG84buhvPG7obuxvSG9EbvRvSG70bOBtBG9IbOBvTG0IbORvTGzkbxhvTG8YbxxvUG9MbxxvUG8cbyBvUG8gbyRtDG8obyxtEG0AbzBvNG0QbzBtBG9Eb0hvZG+kaRxvZG0cbQhvZG0Ib0xvaG+ka2RvaG9kb0xvbG9ob0xvbG9Mb1BvcG9sb1BvkG+Mb1RvlG+wa6xrlG+sa5BvlG+Qb1RvlG9UbyhtDG+wa5RtDG+UbyhvmG0kbRBvmG0QbzRvnG0obSRvnG0kb5hvnG+YbzRvnG80bzhtKG+cbzhvoG0obzhvoG84bzxvpG+gbzxvpG88b0BvqG+kb0BvqG9Ab1hvXG+ob1hvwG+8b2BvwG9gb0RvxG/Aa8BvxG/Ab0RtBG0sb8BpBG/Aa8RtBG/Eb0RvqGuka2hvqGtob2xvdG/Ea6hrdG+oa2xvdG9sb3BveG/Ia8RreG/Ea3RvfG0wb8hrfG/Ia3hvyG00bTBvyG0wb3xvzG04bTRvzG00b8hv0G08bThv0G04b8xvgG1AbTxvgG08b9BvhG/kaUBvhG1Ab4BviG/oa+RriG/ka4Rv6GuIb4xvrGvoa4xvrGuMb5BtRG0ob6BtSG1Eb6BtSG+gb6RvrG+ob1xvvG+4b2BtTG9gb7xtTG9gb7xvwGlMb7xvwGu8b8Bv1GwUbARv1GwEbUhv1G1Ib6Rv1G+kb6hv2G1QbBRv2GwUb9Rv2G/Ub6hv2G+ob6xvsG1UbVBvsG1Qb9hvsG/Yb6xvtGwobVRvtG1Ub7Bv3Gwob7Rv4GwIbChv4Gwob9xv4G/cb7Rv4G+0b7htTGwIb+BtTG/gb7htTG+4b7xv5G2obXBv5G1wbXRv6G/kbXRv6G10bXhv7G/obXhv7G14bVhv8G/sbVhv8G1YbVxv9G/wbVxsAHP8bWhsAHFobXxsBHGob+RsCHAEc+RsCHPkb+hsDHAIc+hsDHPob+xsDHPsb/BsEHAAcXxsEHF8baxt1G3Qbaht1G2obARwFHHUbARwFHAEcAhwGHAUcAhwGHAIcAxwHHAYcAxx2GwwcBBx2GwQcaxt+G30bdRt+G3UbBRx/G34bBRx/GwUcBhyAG38bBhyAGwYcBxyBG4AbBxyBGwccCByCG4EbCByCGwgcCRyDG4IbCRyDGwkcChyEG4MbChyEGwocCxwNHIQbCxwNHAscDByFG4QbDRyFGw0cDByFGwwcdhsOHKMbpBsPHKQbpRsQHLAbsRsRHBAcsRsRHLEbphsSHBEcphsSHKYbpxuyGxIcpxuyG6cbqBu7G6IboxsTHLsboxsUHBMcoxsUHKMbDhwUHA4cpBsVHBQcpBsVHKQbDxwVHA8cpRsWHBUcpRsWHKUbqxsXHBYcqxsXHKsbrBsYHBccrBsYHKwbrRu8GxgcrRsZHMEbrhsaHBkcrhuvGxocrhsbHBocrxsbHK8bsBsQHBscsBsdHBwcERwdHBEcEhyyGx0cEhzCG7IbsxsfHB4cvBsfHLwbvRsgHMkbvxshHCAcvxshHL8bwBsiHCEcwBsjHCIcwBsjHMAbwRskHCMcwRskHMEbGRwlHCQcGRwnHCYcHBwnHBwcHRzVGyccHRzVGx0cshsoHNUbshvCG8obKBzCGygcshsTHM8buxsTHNAbzxvWG9AbExzWGxMcFBzXG9YbFBzXGxQcFRwpHNcbFRwpHBUcFhwqHCkcFhwqHBYcFxwrHCocFxwrHBccGBzYGyscGBzYGxgcvBvYG7wbHhzRGx8cvRvRG9gbHhzRGx4cHxwgHNQbyRssHCAcIRwsHCEcIhwtHCwcIhwtHCIcIxwuHC0cIxwuHCMcJBzjGyYcJxzVG+MbJxzVGygcyhvcG9QbIBwsHN4b3RssHN0b3BssHNwbIBwtHN8b3hstHN4bLBzyG98bLRzyGy0cLhzzG/IbLhzzGy4cLxz0G/MbLxz0Gy8cMBzgG/QbMBzgGzAcMRwyHOEb4BsyHOAbMRwyHDEcJhwmHOEbMhzjG+Ib4RvjG+EbJhwpHOwb6xspHOsb1xsqHO0b7BsqHOwbKRwrHO4b7RsrHO0bKhzYG+4bKxw0HDMc/Bs0HPwb/Rs1HDQc/Rs2HDUc/Rs2HP0b/hs3HDYc/hs3HP4bWhs3HFob/xsEHDcc/xsEHP8bABwzHAMc/Bs4HDQcNRw4HDUcNhw5HDgcNhw5HDYcNxwEHDkcNxwHHAMcMxwIHAccMxwIHDMcNBwJHAgcNBwJHDQcOBwKHAkcOBwKHDgcORwLHAocORwLHDkcBBwEHAwcCxw6HBscEBwcHDocEBwcHBAcERw7HBkcGhw7HCQcJRw7HCUcGRw8HDscGhw8HBocGxw9HDwcGxw9HBscOhwmHD0cOhwmHDocHBwuHCQcOxwvHC4cOxwwHC8cOxwwHDscPBwxHDAcPBwxHDwcPRwmHDEcPRw=","eyes":[[-3.95,-0.72,1.35,1.25,2.92,0.06,-0.035,0.175],[-0.93,-2.86,0.56,0.55,3.13,0.01,0.06,0.145],[4.83,-2.33,0.82,0.91,3.41,0.16,0.02,0.168],[-5.92,1.31,0.348,0.352,3.43,0.015,0,0.09]]};
// The library faces the promenade. Only the outer shell is in this group.
// As elsewhere on the island, crossing the doorway swaps the cutaway, never
// the dimensions of the building, its cover, or the location of an item.
function cloudSkin(){
  return primitive('cloudscape',()=>{
    const raw=atob(CLOUD_MODEL.shell),bytes=new Uint8Array(raw.length);
    for(let j=0;j<raw.length;j++)bytes[j]=raw.charCodeAt(j);
    const file=new DataView(bytes.buffer),count=file.getUint16(0,true);
    const p=new Float32Array(3*count),n=new Int8Array(3*count),colors=new Float32Array(3*count);
    let cursor=2;
    for(let v=0;v<count;v++){
      const j=3*v;
      for(let k=0;k<3;k++){p[j+k]=file.getInt16(cursor,true)/3000;cursor+=2}
      for(let k=0;k<3;k++)n[j+k]=file.getInt8(cursor++);
      const x=p[j],y=p[j+1],z=p[j+2],ny=n[j+1]/127,nz=n[j+2]/127;
      const ao=bytes[cursor++]/255;
      const window=z>=2.772&&z<3.194&&nz>.81&&y<3.26||
        Math.abs(z-1.426)<.125&&nz>.76&&y>3.1||Math.abs(z+4.065)<.17&&nz<-.78||
        Math.abs(x<0?x+5.59:x-5.894)<.102&&Math.abs(n[j])>111&&y<2.916;
      const col=tint(window?0x193743:0xf5f8ef);
      const fog=clamp((y+.13)/2,.46,1),scale=ao*fog;
      colors[j]=scale*col.r;colors[j+1]=scale*col.g;colors[j+2]=scale*col.b;
      if(!window&&ny<-.22){colors[j]+=.083*ao;colors[j+1]+=.049*ao}
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.BufferAttribute(p,3));
    geo.setAttribute('normal',new T.BufferAttribute(n,3,true));
    geo.setAttribute('color',new T.BufferAttribute(colors,3));
    const index=new Uint16Array(bytes.buffer,cursor);
    geo.setIndex(new T.BufferAttribute(index,1));geo.computeBoundingSphere();
    return geo
  })
}
function islandLettering(parent,x,y,z,w,h,angle,id,label,sub,light=false){
  if(!signCache.has(id)){
    const tex=texture(960,208,(c,W,H)=>{
      const edge=light?'#e3be80':'#d4b075',ink=light?'#f8f7dc':'#594c3b';
      c.fillStyle=light?'#124944':'#ece1c6';c.fillRect(0,0,W,H);
      c.strokeStyle=edge;c.lineWidth=5;c.strokeRect(6,6,W-12,H-12);
      c.fillStyle=ink;c.font='900 132px "Songti SC","STSong","PingFang SC",serif';
      c.textAlign='center';c.textBaseline='middle';
      const stride=light?169:146;
      for(let i=0;i<label.length;i++)c.fillText(label[i],W/2+(i-(label.length-1)*.5)*stride,89,131);
      c.font='600 26px Arial,sans-serif';c.fillText(sub,W/2,173,710);
      for(const s of [-1,1]){
        c.save();c.translate(W/2+s*414,103);
        c.strokeStyle=edge;c.lineWidth=4;c.rotate(PI/4);
        c.strokeRect(-16,-16,32,32);c.fillStyle=edge;c.fillRect(-7,-7,14,14);c.restore()
      }
    });
    tex.anisotropy=4;signCache.set(id,new T.MeshBasicMaterial({map:tex}))
  }
  const m=meshAt(parent,unitPlane,signCache.get(id),x,y,z,[angle,0,0]);
  m.scale.set(w,h,1);m.name=label;return m
}
function cloudFacade(b,root,o){
  const skin=meshAt(root,cloudSkin(),new T.MeshLambertMaterial({vertexColors:true,emissive:0x11140f,side:T.FrontSide}));
  skin.name=o.name;root.scale.y=.834;skin.castShadow=skin.receiveShadow=true;
  const lit=new Body(),line=0x5c7d7a,pearl=0xe8eade;
  // Recessed glazing, thin timber screens and reading lamps are set back
  // from the actual curved edge. The centre remains the only entrance.
  b.box(0,.086,4.946,11.066,.187,1.031,pearl,0,.056);
  // A single sail of shaded glass behind the curled end. Its outer
  // edges follow ellipses so no rectangular panes protrude past the lip.
  for(const [x,y,z,w,h,a] of [[-3.333,1.832,2.995,2.6,2.187,0],[4.838,1.89,3.128,2.426,1.34,.031],[3.166,4.037,1.498,3.337,1.334,.323]]){
    const count=6,steps=30;
    const outline=(t,f)=>{
      const m=t*w*.5,n=f*h*.5*Math.sqrt(Math.max(0,1-t*t));
      return [x+m*Math.cos(a)-n*Math.sin(a),y+m*Math.sin(a)+n*Math.cos(a),z]
    };
    for(let j=0;j<steps;j++){
      const t=j*2/steps-1,u=t+2/steps;
      b.quad(outline(t,-1),outline(u,-1),outline(u,1),outline(t,1),j%10>=5?0x305565:0x1e3b47);
      if(x>0&&y<2.8){
        const p=(s,r)=>{const q=outline(s,r);q[2]+=.016;return q};
        lit.quad(p(t,-.68),p(u,-.68),p(u,.09),p(t,.09),j>15?0xffcd80:0xffe7b4)
      }
      if(j>0&&j%(steps/count)===0){
        const p=outline(t,-1),q=outline(t,1);p[2]+=.021;q[2]+=.021;
        b.rod(p,q,.023,0x263a45,.027,5)
      }
    }
  }
  for(const s of [-1,1]){
    b.box(s*1.421,1.256,3.31,.285,2.14,.128,0x274850);
    b.box(s*1.313,1.293,3.382,.063,2.113,.057,0x70837d);
    lit.box(s*1.288,1.336,3.428,.022,1.981,.033,0xffe3a3)
  }
  b.box(0,1.191,3.267,2.612,2.242,.056,0x071622);
  for(let i=0;i<3;i++)b.box(0,.204-.067*i,5.144+.39*i,3.98+.244*i,.127,.441,i===1?0xa9aea9:pearl);
  for(const [i,[x,z,rx,rz,h]] of CLOUD_MODEL.eyes.entries()){
    // A recessed glass disk at the base of each sculpted skylight.
    const n=i===0?36:24;
    for(let j=0;j<n;j++){
      const t=j*TAU/n,u=(j+1)*TAU/n;
      const pt=(v,r,y)=>[x+rx*Math.cos(v)*r,h+y,z+rz*Math.sin(v)*r];
      b.tri([x,h+.069,z],pt(u,1,.069),pt(t,1,.069),i===1?0x77a8b5:i===2?0x183d52:0x345460);
      lit.quad(pt(t,.91,.078),pt(u,.91,.078),pt(u,.979,.075),pt(t,.979,.075),i%2?0x8be8ec:0xffd594);
      if(!i&&j%3===1)b.rod(pt(t,.75,.081),pt(t,.975,.081),.022,line,.025,5)
    }
    if(!i)for(let j=-2;j<=2;j++){
      const t=j/2.66,len=Math.sqrt(1-t*t);
      b.box(x+rx*t,h+.094,z,.039,.038,rz*len*1.86,0x192f39)
    }
  }
  // A wayfinding plinth stands on the foot of the cantilever, to the side
  // of the door. The sculptural roof itself carries no signage.
  const angle=-.838;
  b.box(-4.103,.273,5.665,4.231,.723,.867,0xc0bcb0,0,.104);
  b.box(-4.103,.606,5.716,4.293,1.041,.125,0x989880,[angle,0,0]);
  islandLettering(root,-4.103,.673,5.776,4.22,.972,angle,'cloud-title',o.name,'L I B R A R Y');
  for(let j=0;j<4;j++){
    const x=-4.981+j*.754;
    b.box(x,.614,3.97,.756,.129,.637,pearl);
    b.box(x,.727,3.962,.746,.098,.595,0xbd8957)
  }
  lit.done(root,SHINE,false)
}

function readingRoom(o,parent){
  const room=group(parent),b=new Body(),lit=new Body();
  const paper=0xf7e9c8,oat=0xf8f3de,shell=0xd2e4e1,blue=0x306574,oak=0xc68a59,teak=0x905a36;
  const covers=[0x264b62,0xe1894b,0x46867d,0xbd4d42,0xeee8cd,0x8a9764,0x78b7bd,0x595355];
  const rnd=seeded(2131);
  room.name=o.name+' · 阶梯阅览室';
  const deck=floorPatch(room,0,0,o.w-.078,o.d-.078,.009,shopDeck(o));deck.receiveShadow=true;
  // A blue carpet follows the turn of the library's concrete envelope.
  const mat=texture(512,512,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.translate(256,256);
    for(const [r,col] of [[255,'#416f78'],[248,'#96baba'],[244,'#378193'],[133,'#357889'],[125,'#378193']]){
      c.fillStyle=col;c.beginPath();c.arc(0,0,r,0,TAU);c.fill()
    }
    for(let i=0;i<1300;i++){c.fillStyle='#f8ecc027';c.fillRect(418*rnd()-209,324*rnd()-162,4.3,1.09)}
  });
  floorPatch(room,.047,.19,6.47,5.02,.016,new T.MeshLambertMaterial({map:mat,alphaTest:.66}));
  function openBook(x,y,z,a){
    for(const s of [-1,1]){
      const rot=[0,a,.179*s];
      b.box(x+.178*s*Math.cos(a),y+.034,z-.178*s*Math.sin(a),.353,.055,.428,0x713629,rot);
      b.box(x+.175*s*Math.cos(a),y+.067,z-.175*s*Math.sin(a),.341,.036,.389,paper,rot)
    }
  }
  function lamp(x,y,z){
    b.tube(x,y+.042,z,.162,.065,teak);
    b.rod([x,y+.043,z],[x-.061,y+.489,z],.026,0xbba374,.024,5);
    b.tube(x-.061,y+.486,z,.203,.195,blue,12,.106);
    lit.tube(x-.061,y+.387,z,.183,.047,0xffdb84);
  }
  function bookcase(x,z,w,d,levels,side=false){
    const len=side?d:w,depth=side?w:d,H=levels*.455+.095;
    const rect=(u,y,k,a,h,f,col)=>side?b.box(x+k,y,z+u,f,h,a,col):b.box(x+u,y,z+k,a,h,f,col);
    rect(0,H/2,-.041,len,H,depth-.072,teak);
    for(let i=0;i<=levels;i++)rect(0,.062+i*.455,.014,len+.062,.079,depth+.077,i===levels?paper:oak);
    for(let i=0;i<levels;i++){
      const y=.11+i*.455;
      for(let u=-len/2+.083;u<len/2-.072;){
        const a=.09+rnd()*.112,h=.223+rnd()*.135;
        if(u+a>len/2)break;
        if(rnd()>.102)rect(u+a/2,y+h*.5,depth*.5,a-.019,h,.091,covers[(rnd()*covers.length)|0]);
        u+=a
      }
      for(let n=0,m=Math.ceil(len/1.24);n<=m;n++)rect(len*(n/m-.5),y+.194,depth*.386,.061,.4,.331,oak)
    }
  }
  for(const p of o.parts){
    const x=p.x-o.x,z=p.z-o.z,w=p.w,d=p.d;
    if(p.detail==='back'){
      // Bay-facing curved windows and deep frames. Only this room is
      // revealed when entered. The sea is still real geometry beyond it.
      b.box(x,.377,z,w,.746,d,shell);
      b.box(x,.756,z,w,.093,.48,oak);
      for(const s of [-1,1]){
        const cx=3.896*s;
        oldArch(b,cx,.724,z,3.347,2.047,.424,.386,oat);
        for(let i=-4;i<=4;i++){
          const h=1.988*Math.sqrt(1-(i/4.6)**2);
          b.box(cx+i*.73,.771+h/2,z,.058,h,.075,0x304756);
          lit.box(cx+i*.73,.84,z+.162,.036,.091,.033,0xf5c379)
        }
      }
      b.box(0,1.42,z,.486,1.46,.407,oat);
      for(const s of [-1,1])b.box(s*7.629,1.02,z,.588,2.13,.447,oat);
    }else if(p.detail==='side'||p.detail==='front'){
      const h=p.detail==='front'?.611:x<0?.94:1.243;
      b.box(x,h/2,z,w,h,d,shell);b.box(x,h+.029,z,w+.047,.087,d+.047,oat);
      b.box(x,.085,z,w+.074,.17,d+.068,teak);
    }else if(p.detail==='stacks'||p.detail==='lockers'||p.detail==='partition'){
      const side=p.detail==='stacks';
      bookcase(x,z,w,d,side?4:p.detail==='partition'?3:4,side);
      if(side){
        // The spine side faces the central aisle. Leave return piles visible
        // from overhead without spilling into either supply crate's hit area.
        const top=1.922;
        lamp(x,top,z-1.832);
        for(const [dz,n] of [[-1.187,3],[.426,2],[1.613,4]]){
          for(let j=0;j<n;j++){
            const yaw=Math.sin(2.7*j+dz)*.234,px=x+.08*Math.cos(dz+j),y=top+.045+j*.089;
            b.box(px,y,z+dz,.515,.089,.677,covers[(j+n)%covers.length],yaw);
            b.box(px+.017,y,z+dz,.506,.052,.625,paper,yaw)
          }
        }
        openBook(x,top,z-.342,-1.38)
      }
      if(p.detail==='partition'){
        lamp(x-.976,1.47,z);
        islandLettering(room,x+1.31,1.695,z+.038,2.51,.54,-.613,'reading','阅览室','R E A D I N G')
      }
    }else if(p.detail==='readingSteps'){
      const count=5;
      for(let j=0;j<count;j++){
        const Z=z+d*.5-d/count*(j+.5),H=(j+1)*.337;
        b.box(x,H*.5,Z,w,H,d/count,teak);
        b.box(x,H,Z,w+.048,.089,d/count+.035,oak);
        b.box(x,H-.046,Z+d/count*.5,w,.071,.036,0xeabe86);
        for(const s of [-1,1]){
          const cx=x+s*(w*.245+.08*(j%2));
          if((j+(s===1?1:0))%3)b.box(cx,H+.089,Z,1.164,.12,.544,j===1?0xaec3ac:blue,0,.049);
          else openBook(cx,H+.039,Z,.177*s)
        }
        for(let r=0;r<2;r++)b.box(x,H-.213+.156*r,Z+.132-.28*r,.72,.143,.369,0xdba26e);
        if(j===1||j===4)lamp(x+2.37,H+.045,Z+.09)
      }
      for(const s of [-1,1])b.box(x+s*2.576,.956,z-1.78,.204,1.918,.194,oat);
      b.box(x,1.891,z-1.78,w,.119,.15,shell)
    }else if(p.detail==='readingDesk'||p.detail==='study'){
      const H=p.h;
      b.box(x,H/2,z,w-.131,H,d-.147,teak,0,.06);
      b.box(x,H,z,w,.119,d,oat,0,.056);
      for(let i=0;i<3;i++)b.box(x-.998,H+.107+i*.088,z-.116,.56,.076,.42,covers[i+1],.128*i);
      openBook(x+.17,H+.061,z+.068,-.18);lamp(x+1.38,H+.061,z-.205);
      b.box(x,H*.664,z+d/2-.055,w-.361,.124,.07,blue)
    }
  }
  for(const s of [-1,1])lit.box(s*1.716,.641,5.32,.172,.052,.309,0x7defbd);
  b.done(room);lit.done(room,SHINE,false);room.visible=false;return room
}

// Zhongshan Road. At street level rectangular supports hold a shelter over
// the pavement. Only upper floors have paired arches. Each floor has its
// own mouldings, shutters and weathering, instead of one long shopfront.
function zhongshanRow(b,root,o){
  const {w,d,v}=o,z=d*.5,hw=w*.5,porch=z+1.071,n=v===4?3:2;
  const stone=0xf6e3bc,shadow=0x947b61,stain=0xb29b79,frame=0xe6d0a4,oak=0x62452e;
  const iron=0x395453,shutter=0x388373,light=new Body();
  const width=(w+.464)/n;
  const palette=[0xe4ceac,0xac5740,0xece5ce,0xe4c39b,0xdadaca,0xd29268,0xead7be];
  const eave=3.585;
  // A sheltered dry strip and articulated column feet meet the paving.
  b.box(0,.031,z+.675,w+.21,.061,1.51,stain);
  for(const side of [-1,1]){
    for(const a of [DOOR_HALF+.162,hw-.112]){
      const x=a*side;
      b.box(x,1.819,porch,.343,3.649,.445,stone);
      b.box(x,.418,porch,.428,.834,.481,0x584d46);
      b.box(x,2.076,porch+.219,.22,2.09,.056,frame);
      for(const [y,l] of [[.832,.467],[.976,.375],[3.162,.431],[3.373,.536]])b.box(x,y,porch,l,.126,l+.14,stain);
    }
    // A potted bougainvillea and a folded canvas shade below the arches.
    const x=side*(hw-.663);
    b.tube(x,.287,z+.931,.235,.559,0x984a33,8,.341);
    for(let i=0;i<5;i++)b.ov(x+.175*Math.cos(5*i),.724+.093*i,z+1.008+.13*Math.sin(i),.231,.307,.258,i%2?0x225d3e:0x508437,0,6);
    for(let j=0;j<6;j++)b.ov(x+.191*Math.cos(j*2.2),.927+.266*Math.sin(j),z+1.199+.028*j,.11,.095,.114,j%3?0xbb3959:0xe98391,0,6)
  }
  b.box(0,3.492,z+.663,w+.337,.258,1.24,frame);
  b.box(0,3.638,porch+.085,w+.44,.173,.698,stone);
  for(let i=0;i<n;i++){
    const id=(v===3?0:v===4?2:5)+i;
    const x=(i-(n-1)/2)*width,face=porch+.068+.121*(i%2);
    const H=[3.069,3.657,3.089,3.969,3.45,3.279,3.717][id];
    const top=eave+H,paint=palette[id],trim=id===1?0xfadabc:stone;
    const pick=id===1?0x603633:id%2?0x52756a:shutter;
    b.box(x,eave+H*.5,face-1.022,width-.023,H,2.067,paint);
    for(const [h,y,depth,col] of [[.153,eave+.139,.443,shadow],[.189,eave+.309,.471,trim],[.118,top-.266,.315,frame],[.168,top-.069,.572,trim],[.083,top+.068,.524,shadow]]){
      b.box(x,y,face+.017,width+.046,h,depth,col)
    }
    for(const s of [-1,1]){
      const X=x+s*(width*.5-.165);
      b.box(X,eave+H*.5,face+.115,.251,H,.264,trim);
      b.box(X,eave+1.61,face+.253,.108,1.662,.024,id===1?paint:frame);
      for(const y of [eave+.542,top-.48])b.box(X,y,face+.128,.309,.119,.321,frame)
    }
    const bays=id%3===1?3:2,span=(width-.705)/bays;
    for(let k=0;k<bays;k++){
      const xx=x+(k-(bays-1)*.5)*span;
      const base=eave+.648,head=top-.971,r=span*.361,dy=head-base;
      b.box(xx,base+dy*.5,face+.039,r*2,dy,.081,0x182e33);
      if((id+k)%3===0)light.box(xx,base+dy*.5,face+.088,r*1.82,dy-.13,.021,0xffb15a);
      b.box(xx,base-.12,face+.218,r*2+.427,.126,.48,trim);
      b.box(xx,head-.056,face+.106,r*2,.081,.091,iron);
      fanlight(b,xx,head,face+.106,r,.511,pick);
      oldArch(b,xx,head,face+.134,r,.52,.113,.213,trim);
      for(const s of [-1,1]){
        const edge=xx+s*(r+.054);
        b.tube(edge,base+dy*.5,face+.172,.083,dy,trim,7);
        b.tube(edge,head-.041,face+.172,.136,.111,frame,8);
        // Tilt every other shutter away from the wall on a real hinge.
        const angle=((id*7+k*3+(s>0?1:0))%4===0?1.339:.26)*s;
        const u=xx+s*r-s*r*.453*Math.cos(angle),q=face+.129+s*r*.453*Math.sin(angle);
        b.box(u,base+dy*.49,q,r*.934,dy-.077,.065,pick,angle);
        for(let j=0;j<6;j++)b.box(u+.039*Math.sin(angle),base+dy*(j+.51)/6,q+.051*Math.cos(angle),r*.801,.058,.044,mix(pick,stone,.15),angle)
      }
    }
    // Narrow balcony, turned balusters, an open round vent in the parapet.
    if(id===1||id===3||id===4||id===6){
      b.box(x,eave+.145,face+.305,width-.128,.198,.736,frame);
      b.box(x,eave+.77,face+.628,width-.121,.129,.163,trim);
      for(let j=0;j<=11;j++){
        const X=x+(width-.378)*(j/11-.5);
        b.tube(X,eave+.454,face+.598,.048,.559,trim,6,.066);
        b.tube(X,eave+.435,face+.598,.082,.148,trim,6,.058)
      }
    }
    const cut=top+.433;
    b.box(x,top+.166,face-.138,width-.133,.233,.324,paint);
    if(id%2){
      for(const s of [-1,1]){
        b.box(x+s*width*.319,cut,face-.136,width*.255,.431,.423,paint);
        b.box(x+s*width*.321,cut+.218,face-.136,width*.311,.117,.508,trim)
      }
      oldArch(b,x,top+.259,face-.091,.74,.716,.163,.361,stone);
      b.torus(x,top+.629,face-.061,.252,.09,frame,0,16)
    }else{
      for(const s of [-1,1]){
        b.box(x+s*width*.24,cut+.111,face-.176,width*.517,.166,.474,trim,[0,0,-s*.272]);
        b.box(x+s*width*.447,cut+.119,face-.152,.313,.64,.39,paint);
        b.ov(x+s*width*.447,cut+.487,face-.153,.149,.188,.154,trim,0,6)
      }
      b.torus(x,cut-.023,face-.127,.215,.092,frame,0,14)
    }
  }
  const angle=-.559,wide=v===4?4.02:4.27,fy=3.344,F=porch+.683;
  b.box(0,fy,F,wide+.208,.991,.22,oak,[angle,0,0]);
  const sign=placard(root,0,fy+.069,F+.112,wide,.866,o.name,v===4?'#653826':signColors[v]);
  sign.rotation.x=angle;snackFascia(sign,o);
  const sx=-(hw+DOOR_HALF)*.5,plate=Math.min(2.83,hw-DOOR_HALF-.41);
  enamelPlate(root,sx,2.887,porch+.537,1,plate,-.626);
  // Mount the district name on the actual corner storefront. No arch
  // or fake wall spans the open cross street.
  if(v===4){
    const a=-.668,gx=4.368,gz=porch+1.026;
    b.box(gx,4.104,gz,4.716,1.171,.19,oak,[a,0,0]);
    islandLettering(root,gx,4.181,gz+.1,4.589,1.067,a,'old-town-title','骑楼老街','Q I L O U   O L D   S T R E E T',true)
  }
  for(const s of [-1,1]){
    const x=s*(hw-.283),bz=porch+.63;
    b.rod([x,3.317,porch],[x,3.317,bz],.039,oak);
    b.tube(x,3.076,bz,.021,.507,oak,6);
    light.ov(x,2.66,bz,.224,.279,.216,0xf57630,0,8);
    for(const y of [2.405,2.902])b.tube(x,y,bz,.136,.046,0xca8935);
    b.tube(x,2.281,bz,.036,.268,0xad2920,6)
  }
  light.done(root,SHINE,false)
}

// Built into the existing diffuse atlas with a separate random sequence.
// The pavement contains no marker and never changes with a mission leg.
function landmarkPaving(c){
  const r=seeded(1978);
  const slab=(x,z,w,h,color)=>{c.fillStyle=color;c.fillRect(x,z,w,h)};
  c.save();
  // Natural grey pavers and two fine curb lines replace the traffic
  // markings on the pedestrian stretch in front of the arcades.
  c.beginPath();c.rect(1.73,44.966,58.73,12.88);c.clip();
  slab(1.73,44.965,58.73,12.89,'#544f44');
  for(let i=0;i<23;i++)for(let j=0;j<52;j++){
    const x=1.21+j*1.207+(i%2?.603:0),z=44.966+.561*i;
    const near=i<6||i>19;
    const k=(r()*4)|0;
    slab(x,z,1.18,.534,near?['#b6a484','#c3af8e','#aea387','#b5a582'][k]:['#78716a','#766f68','#847c72','#777472'][k]);
    if(r()<.3)slab(x+.028,z+.036,.541,.04,'#d5c99966');
    if(r()<.25)slab(x+.221,z+.075,.041,.27,'#605d564c')
  }
  for(const z of [48.31,56.13]){
    for(const x of [1.8,22.14,50.9]){
      const len=x<2?9.9:x<24?16.1:9.62;
      slab(x,z,len,.148,'#bda368');
      for(let y=x;y<x+len-.726;y+=.815){
        slab(y,z-.134,.751,.117,'#a29479');
        if(Math.floor(y)%5)continue;
        slab(y,z-.42,.658,.32,'#464744');
        for(let a=0;a<5;a++)slab(y+.072+.125*a,z-.41,.052,.262,'#1c2928')
      }
    }
  }
  const street=(x,z,name,size)=>{
    c.save();c.translate(x,z);c.scale(.02,.02);
    c.textAlign='center';c.textBaseline='middle';c.font='900 '+(size*50)+'px "Songti SC","PingFang SC",serif';
    c.fillStyle='#d4b67eb8';c.fillText(name,0,0);c.restore()
  };
  street(7.96,54.75,'中山路',1.36);street(54.649,52.334,'中山路',1.36);
  c.restore();
  // Pale paving and flush reflecting pools flanking the library entrance.
  c.save();
  c.beginPath();c.rect(3.24,3.68,17.534,14.011);c.clip();
  for(let i=0;i<19;i++)for(let j=0;j<19;j++){
    slab(3.22+1.01*j,3.671+i*.777,.979,.741,['#b0b2a8','#bdbdb0','#bcb8a9','#bec0b3'][(r()*4)|0])
  }
  for(const s of [-1,1]){
    const x=12+s*6.527;
    for(const [a,b,col] of [[2.11,.917,'#e3dbbb'],[1.97,.784,'#766b58'],[1.88,.665,'#386a72']])ellipse(c,x,16.164,a,b,col,.039*s);
    for(let i=0;i<21;i++){
      const dx=(r()-.5)*3.083,dz=(r()-.5)*.637;
      slab(x+dx,16.14+dz,.14+.22*r(),.036,i%2?'#9bbdb5':'#315060')
    }
  }
  c.restore()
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
  if(o.library)return readingRoom(o,parent);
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
  // Small service pieces are packed into the room's existing meshes.
  const teaSet=(x,y,z,scale=1)=>{
    const jade=0x2e776c;
    b.ov(x,y+.185*scale,z,.262*scale,.184*scale,.238*scale,jade);
    b.tube(x,y+.35*scale,z,.143*scale,.041*scale,honey);
    b.ov(x,y+.392*scale,z,.042*scale,.039*scale,.042*scale,jade);
    b.rod([x-.18*scale,y+.128*scale,z],[x-.421*scale,y+.323*scale,z],.088*scale,jade,.048*scale);
    b.torus(x+.251*scale,y+.192*scale,z,.132*scale,.038*scale,jade);
    for(const t of [-1,1]){
      const a=x+.27*t*scale,f=z+.277*scale;
      b.tube(a,y+.071*scale,f,.083*scale,.132*scale,cream,9,.116*scale);
      b.tube(a,y+.141*scale,f,.096*scale,.011,0x9f4316,9)
    }
  };
  const dimSum=(x,y,z,layers=1)=>{
    const t=y+layers*.166;
    for(let j=0;j<layers;j++){
      b.tube(x,y+.085+j*.166,z,.281,.164,0xd69a4e,14);
      b.tube(x,y+.156+j*.166,z,.292,.034,0xf8cf80,14)
    }
    b.tube(x,t+.012,z,.25,.016,0xa85f2d,14);
    for(let k=0;k<3;k++){
      const xx=x+.136*Math.sin(k*TAU/3),zz=z+.136*Math.cos(k*TAU/3);
      b.ov(xx,t+.076,zz,.098,.091,.099,cream,0,7);
      b.ov(xx,t+.155,zz,.031,.033,.031,layers>1?0xf3b343:0xe0c484,0,6)
    }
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
      if(o.menu==='cool'){
        // A glass-fronted topping counter, painted ice pail and fresh coconuts.
        const jars=[0x9e3627,0x8fa941,0xffd38d,0x452529,0xf9b622,0xd8f0d2];
        for(let j=0;j<jars.length;j++){
          const a=x-w*.391+j%3*.469,f=z+(j<3?-.226:.23);
          b.tube(a,1.276,f,.171,.31,0xb1ded0,9,.202);
          b.tube(a,1.421,f,.179,.037,jars[j],10);
          for(let k=0;k<4;k++)b.rock(a+(k%2-.5)*.117,1.456,f+((k>>1)-.5)*.115,.054,.047,.052,jars[j])
        }
        for(const t of [-1,1])b.box(x-w*.391+.46+t*.718,1.349,z+.499,.043,.555,.044,0x6b4333);
        lit.box(x-w*.391+.46,1.628,z+.499,1.477,.049,.039,0x98e9f5);
        b.tube(x+w*.191,1.443,z,.321,.694,0x1d93a4,14,.386);
        for(const h of [1.266,1.677,1.786])b.tube(x+w*.191,h,z,.392,.061,0xe0f5da,14);
        b.tube(x+w*.191,1.821,z,.325,.039,0x75cde5,14);
        for(let k=0;k<4;k++)b.rock(x+w*.191+(k%2-.5)*.228,1.863,z+((k>>1)-.5)*.234,.145,.092,.124,0xe4f3f2);
        b.rod([x+w*.191,1.798,z],[x+w*.191+.199,2.226,z-.186],.034,0xacb2b1);
        for(const s of [-1,1]){
          const xx=x+w*.385;
          b.rock(xx,1.322,z+s*.24,.231,.23,.228,0x96af44,0,1);
          b.tube(xx,1.535,z+s*.24,.14,.031,cream);
          b.rod([xx,1.55,z+s*.24],[xx+.103,1.77,z+s*.24],.02,0xf97d54)
        }
        placard(room,x,.673,z+d*.5+.06,Math.min(2.69,w*.783),.491,'鲜椰奶  ·  加冰','#12605a').rotation.x=-.3;
        continue
      }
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
      if(o.menu==='tea'){
        teaSet(x-.241,.932,z-.22,.762);dimSum(x+.337,.928,z+.188);
        b.box(x-.142,.942,z+.463,.689,.024,.353,cream,.154);
        for(let i=0;i<3;i++)b.box(x-.187,.958,z+.366+.091*i,.424,.014,.023,0x525854,.154);
        continue
      }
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
      if(o.menu==='tea'){
        for(let j=0;j<4;j++)dimSum(x+(j%2-.5)*.724,1.162,z-1.513+.677*(j>>1),j===2?3:1+j%2);
        teaSet(x,1.155,z+.012,1.11);
        b.tube(x-.347,1.577,z+1.16,.234,.84,0xb9432b,10);
        b.tube(x-.347,2.034,z+1.16,.219,.083,cream,10,.126);
        b.torus(x-.091,1.703,z+1.16,.173,.031,honey);
        dimSum(x+.316,1.16,z+1.654,2);
        placard(room,x,.645,z+d*.5+.044,1.424,.445,'一壶两笼','#88341a').rotation.x=-.282;
        continue
      }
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
// One reusable set of objects per map. Inside items use the same threshold
// as walls, people and ordinary supplies. No x-ray pointers through roofs.
function fieldProps(root){
  const shells={},navy=0x163650,edge=0x48647b,gold=0xe8a635,iron=0x102129;
  for(const key in FIELD_ITEMS){
    const obj=shells[key]=group(root);obj.name=FIELD_ITEMS[key].name;obj.visible=false
  }
  const {locker,keyring,power,truck}=shells;
  const chest=new Body(),lid=group(locker,0,.54,-.484);
  locker.rotation.y=.205;
  blob(locker,0,0,2.96,1.714);
  chest.box(0,.233,0,2.149,.428,1.03,navy,0,.052)
    .box(0,.457,0,2.074,.091,1.015,iron).box(0,.511,0,1.942,.036,.882,0x29373d);
  const top=new Body().box(0,.125,.484,2.162,.237,1.081,navy,0,.044);
  top.box(0,.239,.484,1.95,.034,.904,edge);
  for(const s of [-1,1]){
    chest.box(s*1.022,.308,0,.144,.517,1.089,edge,0,.035);
    chest.box(s*.726,.306,.528,.15,.478,.056,0xc69853,0,.014);
    chest.box(s*.726,.44,.576,.184,.195,.045,iron);
    chest.box(s*.726,.446,.604,.122,.116,.027,0xb3c6cc);
    top.box(s*.726,.222,.484,.173,.092,1.077,gold,0,.019);
    top.box(s*.726,.119,.997,.173,.226,.053,gold);
    for(let i=0;i<3;i++)chest.box(s*(.91-i*.217),.554,-.227,.132,.095,.209,0x89b6b5);
  }
  for(let i=0;i<4;i++)top.box(0,.271,.228+i*.17,1,.041,.09,navy);
  chest.box(0,.325,.572,.471,.075,.119,iron);
  top.done(lid,STEEL);chest.done(locker,STEEL);
  const clasp=group(locker,0,.585,.601);
  new Body().torus(0,.076,0,.119,.036,0xeefcfa)
    .box(0,-.057,0,.356,.256,.13,0xffbd37,0,.032)
    .ov(0,-.038,.075,.045,.062,.017,iron).done(clasp,SHINE,false);
  const sign=placard(lid,0,.306,.484,.885,.386,'警  用','#133652','#eff9fb');
  sign.rotation.x=-PI/2;
  // The large brass key has an enamel tag, two teeth and a steel ring.
  const key=group(keyring),metal=new Body();blob(keyring,0,0,1.28,.84);
  metal.torus(-.252,0,0,.174,.047,0xffd762,0,20);
  metal.box(.166,0,0,.605,.101,.059,0xffb926)
    .box(.43,-.064,0,.089,.194,.055,0xffde84).box(.272,-.045,0,.091,.156,.055,0xffde84);
  metal.torus(-.383,.059,0,.113,.018,0xd9ecfb,[0,1,0],14);
  metal.box(-.476,.033,-.088,.221,.347,.064,0x52d5e8,[0,.48,-.219],.034);
  metal.done(key,SHINE,false);key.rotation.set(-.78,0,.588);
  // Circuit breaker on an enamel utility box.
  const housing=new Body().box(0,.516,0,.774,1.013,.48,0x3a514e,0,.046)
    .box(0,.693,.223,.706,.537,.105,0xb2c7bb).box(0,.673,.299,.466,.362,.12,iron);
  for(const s of [-1,1]){
    housing.rod([s*.174,.707,.353],[s*.174,.532,.431],.039,0xb44b20);
    housing.box(s*.32,.152,0,.112,.196,.613,0x3d4a4a)
  }
  housing.box(0,.52,.431,.498,.083,.101,0xff5331);
  housing.done(power,STEEL);blob(power,0,0,1.34,1);
  const plate=placard(power,0,1.039,0,.622,.334,'当心有电','#e6ab2c','#1e2932');plate.rotation.x=-PI/2;
  const signal=new Body().ov(0,.871,.346,.067,.067,.039,0xff6439).done(power,SHINE,false);
  // A green field radio and a beacon sit beside the stranded vehicle.
  const car=new Body().box(0,.335,0,1.161,.625,.696,0x264744,0,.058)
    .box(0,.69,0,1.24,.113,.76,0x799178,0,.02)
    .box(.087,.972,.025,.608,.474,.352,0x20333d,0,.032);
  for(const s of [-1,1])car.box(s*.404,.411,.349,.114,.695,.057,0xe89b3f);
  for(let i=0;i<4;i++)car.box(.087,.836+.079*i,.206,.452,.029,.028,0x779399);
  car.rod([.294,1.21,.02],[.386,1.758,.042],.025,0x2a3335)
    .tube(-.385,.805,.032,.152,.147,iron).done(truck);
  const light=new Body().ov(-.385,.928,.032,.135,.135,.135,0xffab30).done(truck,SHINE,false);
  blob(truck,0,0,1.844,1.118);
  return function update(g,view){
    const q=g.incidents;
    for(const id in shells){
      const obj=shells[id],item=q[id];
      obj.visible=!!(item.life||id==='locker'&&q.open||id==='truck'&&q.horn>0)&&view.near(item.x,item.z,2)&&g.revealed(item);
      if(!obj.visible)continue;
      obj.position.set(item.x,0,item.z);
      if(id==='locker'){
        const s=g.search?.item===item?g.search:null,f=q.open?1:s?smooth(.42,.972,s.time/s.duration):0;
        lid.rotation.x=-1.78*f;clasp.visible=f<.04
      }
      if(id==='keyring'){
        key.position.y=.735+.066*Math.sin(g.time*3.44);key.rotation.y=.39*Math.sin(g.time*2.03)
      }
      if(id==='power')signal.visible=Math.sin(g.time*5)>.05;
      if(id==='truck')light.visible=Math.sin(g.time*(q.horn?20:6))>-.31
    }
  }
}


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
  landmarkPaving(c);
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
    if(o.k==='shop'&&!o.library&&!o.zhongshan){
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
  const incidents=fieldProps(root);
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
    incidents(g,view);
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
  clear(){this.signs=[];this.signBias=null;this.fx=[];this.hurt=0;this.marker=0;this.taken=0;$('damage').style.opacity=0}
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
      $('toast').classList.remove('danger');write('toast',e.street?'路边有哭声，小心绕行…':'门后传来一阵哭声…');show('toast');flow.note=g.time+1.58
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
    if(e.type==='inject'&&!e.self)this.add('dose',.29,x,z,{tx:e.tx,tz:e.tz});
    if(e.type==='heal'){
      // A pack can be consumed in the very tick that takes a hit. Move the
      // red value into one readable strip, anchored beside its recipient.
      const hit=this.fx.find(f=>f.patient===e.id&&f.age<.14);
      if(hit)hit.hidden=true;
      const earlier=this.fx.find(f=>f.k==='heal'&&f.id===e.id&&f.age<.2);
      if(earlier){earlier.gain+=e.amount??40;earlier.age=0}
      else this.add('heal',e.source==='recovery'?.63:e.source==='injector'?.93:1.28,x,z,{id:e.id,hit:hit?.word,gain:e.amount??40})
    }
    if(e.type==='horn'||e.type==='tea'||e.type==='armed')this.add('call',1.25,x,z,{});
    if(e.type==='alarm'){
      this.add('alarm',1.295,x,z,{wave:e.wave});
      write('toast',e.source==='key'?'钥匙到手 · 尸潮来袭！':e.source==='anchor'?'尸潮来袭 · 第 '+e.number+' 波':e.wave?(onFoot(g.mate?.p)?'尸潮逼近 · 队友掩护中':'尸潮逼近，小心身后'):'附近的感染者听到了动静');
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
  // The sign is attached to the floor item. Move it to the side with
  // the most free space, keeping a small bias to avoid hopping per frame.
  signPosition(v,g,item,at,w,h){
    const u=v.unit,avoid=[];
    const reserve=(p,r,y=2.04)=>{
      const q=v.proj(p.x,p.z,y);
      avoid.push({l:q.x-u*r,r:q.x+u*r,t:q.y-u*.89,b:q.y+u*.865})
    };
    for(const op of g.squad)if(g.revealed(op.p))reserve(op.p,.688);
    if(v.photographer?.root.visible)reserve(g.cai,.712,2.245);
    if(g.dog&&g.revealed(g.dog))reserve(g.dog,.48,.84);
    for(const x of g.pickups)if(x.life&&dist(x,item)<4.3&&g.revealed(x))reserve(x,.73,.62);
    for(const e of g.enemies){
      if(e.hp<=0||!e.awake||dist(e,item)>5.67||!g.revealed(e))continue;
      reserve(e,.622,1.81)
    }
    let best=Infinity,pick;
    const sw=w*.5+u*.602;
    for(const [i,[dx,dy]] of [[0,0],[sw*1.24,-.16*u],[-sw*1.24,-.16*u],[0,-1.34*u],
      [sw,-1.3*u],[-sw,-1.3*u],[sw,u],[-sw,u],[0,-2.54*u]].entries()){
      const x=at.x+dx,y=at.y+dy,l=x-w*.5,r=l+w,t=y-h*.5,b=t+h;
      if(l<5||r>v.width-5||t<6||b>v.height-6)continue;
      const meets=a=>a.l<r+3&&a.r>l-3&&a.t<b+3&&a.b>t-3;
      let score=hyp(dx,dy)/u+avoid.filter(meets).length*32;
      if(v.occluders?.some(meets))score+=90;
      if(this.signBias?.item===item&&this.signBias.i===i)score-=.85;
      if(score<best){best=score;pick={item,i,x,y,l,r,t,b}}
    }
    if(!pick||best>=40)return null;
    this.signBias=pick;this.signs.push(pick);
    return pick
  }
  draw(v,g,dt,ending){
    this.signs.length=0;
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
    const charge=g.support.charge;
    if(charge&&!charge.pending&&g.revealed(charge)){
      const q=charge,at=P(q.x,q.z,.18),hot=q.left<.65;
      const col=hot?'#ff7652':'#ffcb63',stroke=Math.max(1.2,2*S);
      c.save();
      footprint(q,q.rim??=spreadShape(g,q,64),1);
      c.fillStyle=hot?'#ff522126':'#ffc35412';c.fill();
      c.setLineDash([stroke*3.4,stroke*2.6]);c.lineWidth=stroke;c.strokeStyle=col;c.stroke();c.setLineDash([]);
      const rad=Math.max(.45*u,8);
      c.fillStyle='#1d212af0';c.beginPath();c.arc(at.x,at.y,rad,0,TAU);c.fill();
      c.beginPath();c.arc(at.x,at.y,rad,-PI/2,TAU*q.left/DASH_CHARGE.fuse-PI/2);
      c.lineWidth=stroke*1.46;c.strokeStyle=col;c.stroke();
      label(at.x,at.y,'C4',Math.max(9,rad*.94),col);
      label(at.x,at.y-rad*1.92,q.left.toFixed(1)+'s',Math.max(11,16*S),'#fff5db');
      c.restore()
    }
    // Put aim and recovery on the same side of the recipient, clear of
    // faces, other squad members and the stationary controls on phones.
    const aidTag=(who,other,tokens,pt,rise=0)=>{
      const q=P(who.x,who.z,2.94),ref=P(other.x,other.z,2.94);
      const side=q.x>ref.x?1:-1,high=pt*1.66;
      c.font='800 '+pt+'px "DIN Alternate","PingFang SC",sans-serif';
      const widths=tokens.map(t=>c.measureText(t[0]).width);
      const width=widths.reduce((n,x)=>n+x,0)+pt*(1.23+(tokens.length-1)*.44);
      const edge=Math.max(.82*u,pt*1.55);
      let left=q.x+side*edge-(side<0?width:0),top=q.y-high*.5-rise*u;
      const covered=(x,y)=>x<6||x+width>v.width-6||y<6||y+high>v.height-6||
        v.occluders?.some(o=>x+width>o.l&&x<o.r&&y+high>o.t&&y<o.b);
      if(covered(left,top)){
        left=clamp(q.x-width*.5,6,v.width-width-6);
        top=q.y-1.03*u-high-rise*u;
        if(covered(left,top))top=P(who.x,who.z,0).y+.68*u
      }
      top=clamp(top,6,v.height-high-6);
      this.signs.push({l:left,r:left+width,t:top,b:top+high});
      c.fillStyle='#082b29f2';c.strokeStyle='#8fffc4';c.lineWidth=Math.max(1,1.2*S);
      c.beginPath();
      if(c.roundRect)c.roundRect(left,top,width,high,pt*.43);else c.rect(left,top,width,high);
      c.fill();c.stroke();c.textAlign='left';c.textBaseline='middle';
      let x=left+pt*.612;
      tokens.forEach(([word,color],i)=>{c.fillStyle=color;c.fillText(word,x,top+high*.528);x+=widths[i]+pt*.44})
    };
    const treating=g.actor.injector||holdProgress()>.18;
    if(g.actor.hero===MEDIC){
      const aim=g.actor.injector,clinic=g.support.clinic,pt=clinic.focus;
      const fraction=holdProgress(),self=fraction>.18;
      const col='#71ffdf',thick=Math.max(1.8,2.7*S);
      if(aim||fraction>0){
        c.save();
        if(aim&&!self&&!treatment?.cancel){
          const a=pt?Math.atan2(pt.z-p.z,pt.x-p.x):clinic.direction??p.a;
          const dx=Math.cos(a),dz=Math.sin(a);
          const range=pt?dist(p,pt):g.island.ray(p.x,p.z,dx,dz,MEDKIT.reach,.04);
          const end=P(p.x+range*dx,p.z+range*dz,1.28);
          c.setLineDash([Math.max(S*6,4),Math.max(S*4,3)]);
          dash(P(p.x+dx*.71,p.z+dz*.71,1.28),end,pt?col:'#b2dfed96',thick*.8);
          c.setLineDash([]);
          if(pt){
            ring(pt.x,pt.z,.82,col,thick,'#28d4ae1e');
            aidTag(pt,p,[['✚ '+clinic.name(pt.id),'#fbfffc'],[Math.ceil(pt.hp)+'/100',col]],Math.max(11,15*S))
          }
        }
        if(self||aim&&(!pt||treatment?.cancel)){
          const tip=self?'自疗  '+Math.round(fraction*100)+'%':treatment?.cancel?'松手取消':'长按自疗 · 点技能收枪';
          aidTag(p,g.mate?.p||p,[[tip,col]],Math.max(11,15*S))
        }
        if(fraction>0)ring(p.x,p.z,.933,col,thick*1.51,null,fraction);
        c.restore()
      }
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
    for(const item of g.incidents.objects){
      if(item===g.search?.item||!v.near(item.x,item.z,.9)||!v.caseVisible(item))continue;
      const box=item.event==='locker',key=item.event==='keyring';
      const hot=item===active,ready=box&&g.incidents.canUse(item);
      const color=ready?'#7dfdd4':box||key?'#ffd15f':'#75ecd9',radius=box?1.293:key?.737:.952;
      const basePt=P(item.x,item.z,item.event==='truck'?2.34:1.92);
      c.save();
      ring(item.x,item.z,radius,'#031723',Math.max(2.6,.113*u));
      ring(item.x,item.z,radius,color,Math.max(1.32,(hot?.073:.058)*u),color+'11');
      const size=Math.max(11.5,14.7*S),title=g.incidents.title(item);
      c.font='800 '+size+'px "PingFang SC",sans-serif';
      const w=c.measureText(title).width+size*(box||key?2.42:1.19),h=size*1.73;
      const at=this.signPosition(v,g,item,basePt,w,h);
      if(!at){c.restore();continue}
      const x=at.l,y=at.t;
      if(at.i){
        const from=P(item.x,item.z,.86),to={x:clamp(from.x,x+4,x+w-4),y:clamp(from.y,y+3,y+h-3)};
        dash(from,to,'#0b1b26',Math.max(2.4,3.3*S));dash(from,to,color,Math.max(1.16,1.9*S))
      }
      c.fillStyle='#041925ee';c.strokeStyle=color;c.lineWidth=Math.max(1,.93*S);
      c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,.322*size);else c.rect(x,y,w,h);
      c.fill();c.stroke();
      c.fillStyle=color;
      if(box||key){
        c.save();c.translate(x+size,at.y);c.scale(size,size);c.lineWidth=.123;
        if(box){
          c.beginPath();c.arc(ready?.178:0,-.127,.237,PI,2*PI);c.stroke();
          c.fillRect(-.366,-.144,.732,.558);c.fillStyle='#082932';c.fillRect(-.071,-.027,.142,.244)
        }else{
          c.rotate(-.707);c.beginPath();c.arc(-.284,0,.221,0,TAU);c.stroke();
          c.fillRect(-.071,-.059,.629,.118);c.fillRect(.303,0,.185,.221)
        }
        c.restore()
      }
      c.textAlign='center';c.textBaseline='middle';c.fillText(title,at.x+(box||key?.593*size:0),at.y+size*.05);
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
        const hint=severe?'肉小圆 · 尸潮风险':item.key===0&&g.canWalkTo(item)?'点绿箱补弹 · 小心伏击':'肉小圆 · 小心伏击';
        label(a.x,a.y-u*.76,hint,Math.max(10.5,14*S),col,840)
      }else if(!treating&&!hot&&!item.loose&&dist(item,p)<7.84&&!(g.onSite&&g.room?.facility==='precinct')&&
        !this.signs.some(q=>q.l<a.x+4.25*u&&q.r>a.x-4.25*u&&q.t<a.y-.18*u&&q.b>a.y-1.34*u)){
        const tag=item.key===0&&item.kind===0&&g.canWalkTo(item)?'点绿箱 · 补主武器弹药':
          item.key===34&&g.field?'医院物资 · 瞄具':(!g.stats.searched&&g.canWalkTo(item)?'点按搜寻 · ':'')+BOX_LABELS[item.kind];
        label(a.x,a.y-u*.781,tag,Math.max(10.5,13.64*S),fill,730)
      }
    }
    if(g.search){
      const s=g.search,pc=s.time/s.duration,at=P(p.x,p.z,3.821);
      const hw=Math.max(40,47*S);
      label(at.x,at.y-11*S,s.walking?'靠近'+BOX_LABELS[s.item.kind]:(s.item.verb||'搜寻'+BOX_LABELS[s.item.kind])+' '+(s.duration-s.time).toFixed(1)+'s',Math.max(11,15.5*S),'#fff1c8');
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
        if(e.street&&!g.realistic&&!g.room&&dist(g.p,e)<8&&g.island.sight(e,g.p)){
          c.save();c.setLineDash([.22*u,.17*u]);
          ring(e.x,e.z,CRY_RANGE,'#ffb5bda8',Math.max(1.1,1.7*S));c.restore()
        }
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
      if(g.solo||id===2)return;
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
      ring(buddy.x,buddy.z,2.42,'#93ffad',4.3*S,null,g.rescue/g.rescueTime);
      label(clamp(allyTag.x,55*S,v.width-55*S),clamp(allyTag.y,79*S,v.height-69*S),g.rescue>0?'救援 '+(g.rescueTime-g.rescue).toFixed(1)+'s':'＋ '+g.mate.meta.name,Math.max(12,16*S),'#ffe2a3')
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
          const st=(f.actor===2?v.photographer:v.models[f.actor])?.tip();if(!st)break;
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
          const q=(f.actor===2?v.photographer:v.models[f.actor])?.tip();if(!q)break;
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
        case 'dose':{
          const head=1-(1-k)**3,tail=Math.max(0,head-(1-k)*.81);
          const pt=t=>P(lerp(a,f.tx,t),lerp(b,f.tz,t),1.3+.31*Math.sin(t*PI));
          const start=pt(tail),end=pt(head);
          dash(start,end,'#28eec49b',Math.max(4,S*7));
          dash(start,end,'#cffff6',Math.max(1.7,S*2.1));break
        }
        case 'heal':{
          const who=f.id===2?g.witness:g.squad[f.id]?.p,ally=g.squad[1-f.id]?.p||g.p;
          if(!who||!onFoot(who)||!g.revealed(who))break;
          const tokens=[[f.id===2?'菜菜':g.squad[f.id].meta.name,'#f4fff9']];
          if(f.hit)tokens.push([f.hit,'#ff967e']);
          tokens.push(['+'+f.gain,'#7bffbc']);
          c.globalAlpha=Math.min(1,(1-k)*3.54);
          c.save();clearFace(f.id,P(who.x,who.z,.028),.554+.53*k);
          ring(who.x,who.z,.554+.53*k,'#7dffb8',2.9*S);c.restore();
          aidTag(who,ally,tokens,Math.max(11.2,17.2*S),k*.53);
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
        pool(o.l-.42,o.z+1.56,2,3.4,.49,4.2);
        if(o.library){
          pool(o.x-4.13,o.z+1.37,1,5.3,.94,4.92);
          pool(o.x-4.7,o.b+.29,1,3.88,.77,2.22);
          pool(o.x+4.486,o.z+1.95,1,4.81,.797,4.261);
          pool(o.x+1.86,o.z-3.43,2,6.1,.83,5.11)
        }
        if(o.zhongshan){
          for(const s of [-1,1])pool(o.x+s*(o.w*.5-.8),o.b+1.658,1,4.44,.808,4.61);
          pool(o.x+.62,o.b+1,1,5.13,.65,4.39)
        }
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
        }else if(o.library){
          for(const s of [-1,1])this.mark(x+s*1.31,2.037,o.b-2.072,1,1.47,.6,1.15,.043,.122,.13)
        }else if(o.zhongshan){
          for(const s of [-1,1])this.mark(x+s*(o.w*.5-.283),2.669,o.b+1.887,1,1.552,.753,1,.082,.172,.08)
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
    g.support.lookAt=e=>this.visibleEnemy(e);
    g.support.patientVisible=p=>{
      const q=this.proj(p.x,p.z,1.21),r=this.unit*.44;
      return q.x>r&&q.x<this.width-r&&q.y>r&&q.y<this.height-r&&!this.covered(p,1.21,.14)
    };g.support.forget();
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
  // Decoded buffers survive an output device interruption. Retire just the
  // old graph, including loops and any pending foreground check.
  disconnect(){
    const ctx=this.a;
    if(!ctx)return;
    clearTimeout(this.probe);this.probe=0;
    ctx.onstatechange=null;
    this.stop();this.songs?.clear();this.vol.disconnect();
    this.a=this.vol=this.rain=null;
    if(ctx.state!=='closed')ctx.close().catch(()=>{})
  }
  // Some mobile browsers report "running" even with a frozen audio clock.
  // Coalesce foreground and input events into a single pending check.
  checkClock(){
    const ctx=this.a;
    if(!ctx||this.probe||!this.active||document.hidden||flow.state==='intro')return;
    const start=ctx.currentTime;
    this.probe=setTimeout(()=>{
      this.probe=0;
      if(ctx!==this.a||!this.active||document.hidden||flow.state==='intro')return;
      if(ctx.state==='running'&&ctx.currentTime>start){
        this.verified=true;this.stalled=false;return
      }
      // A fresh, autoplay-blocked context needs a gesture. Only replace
      // an output that has worked before, at most once until it recovers.
      this.stalled=true;
      if(this.verified){
        this.disconnect();this.recover()
      }
    },650)
  }
  recover(gesture=false){
    if(!this.active||document.hidden||flow.state==='intro')return;
    const menu=flow.state==='home'||flow.state==='squad';
    if(gesture&&this.a?.state==='running'&&!this.stalled)return this.checkClock();
    if(gesture&&this.stalled&&this.a?.state==='running')this.disconnect();
    if(menu&&prefs.score)this.prepareMenu();
    else if(this.a||game)this.enable();
    if(game&&typeof ldAudio==='function'&&this.buffers.filter(Boolean).length<9)ldAudio(this);
    this.checkClock()
  }
  background(){
    clearTimeout(this.probe);this.probe=0;
    if(this.a?.currentTime>0)this.verified=true;
    this.stop()
  }
  enable(){
    if(!this.active||document.hidden||!(window.AudioContext||window.webkitAudioContext))return;
    if(this.a?.state==='closed')this.disconnect();
    if(!this.a){
      try{this.a=new (window.AudioContext||window.webkitAudioContext)()}catch{return}
      const ctx=this.a;
      this.verified=this.stalled=false;
      ctx.onstatechange=()=>{
        if(ctx!==this.a||!this.active||document.hidden||flow.state==='intro')return;
        if(ctx.state==='running'){this.stalled=false;this.checkClock()}
        else if(!this.probe)this.recover()
      };
      this.vol=ctx.createGain();this.vol.gain.value=.78;
      const comp=ctx.createDynamicsCompressor();comp.threshold.value=-10;comp.ratio.value=5;
      this.vol.connect(comp);comp.connect(ctx.destination);
    }
    if(this.a.state==='suspended'||this.a.state==='interrupted'){
      this.a.resume().catch(()=>{});
      this.checkClock()
    }
  }
  prepareMenu(){
    if(document.hidden||!this.active||!prefs.score||!['home','squad'].includes(flow.state))return;
    this.enable();
    if(typeof ldAudio==='function')ldAudio(this,flow.state==='home'?'home':true);
    this.music(null)
  }
  menuFrame(){
    const blocked=!!(this.active&&prefs.score&&!document.hidden&&this.a&&(this.a.state!=='running'||this.stalled));
    const button=$('wakeMusic');
    if(button.hidden===blocked)button.hidden=!blocked;
    if(!blocked)this.music(null)
  }
  // All three cues share one compressed clip. Each has .15 s of rolled
  // audio at each edge so the decoder can interpolate safely at the seam.
  music(g){
    if(!this.active||this.a?.state!=='running'||!prefs.score||document.hidden)return;
    if(this.mission!==g){this.mission=g;this.cues=[];this.alarmEnd=0;this.duckEnd=0}
    const ctx=this.a,now=ctx.currentTime;
    // The title and squad share one exploration loop. Starting just past
    // its quiet lead-in gives immediate feedback on a phone speaker.
    const part=!g ? 0 : g.boss&&g.anchor.onStreet?2:g.time<this.alarmEnd?1:0;
    const clip=this.buffers[6+part];if(!clip)return;
    const low=!g ? 1.22 : g.time<this.duckEnd?.24:g.room?.57:1;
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
    mix.gain.setTargetAtTime(level,now,!g?.092:old?.184:.313);
    this.song={part,mix,src,level,squad:!g};
    (this.songs??=new Set()).add(src);
    src.onended=()=>{if(this.song?.src===src)this.song=null;this.songs.delete(src);src.disconnect();mix.disconnect()};
    const offset=(this.cues?.[part]??(g?0:1.8))%32;
    src.start(now,start+offset);
    this.song.began=now-offset
  }
  fadeMusic(song,seconds){
    const now=this.a.currentTime,p=song.mix.gain;
    (this.cues??=[])[song.part]=(now-song.began)%32;
    p.cancelScheduledValues(now);
    p.setValueAtTime(p.value,now);p.linearRampToValueAtTime(0,now+seconds);
    song.src.stop(now+seconds);this.song=null
  }
  stopMusic(){
    if(this.song?.squad&&!document.hidden&&this.a.state==='running'){
      // The intro runs on a video element. Finish the short fade even
      // when loading and intro are entered during the same gesture.
      this.songs.delete(this.song.src);
      this.fadeMusic(this.song,.075)
    }
    if(this.song){
      (this.cues??=[])[this.song.part]=(this.a.currentTime-this.song.began)%32;
      this.song=null
    }
    if(this.songs)for(const s of this.songs){try{s.stop()}catch{}}
  }
  ambient(g){
    this.music(g);
    if(!this.active||document.hidden||this.a?.state!=='running'||!this.buffers[2])return;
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
    src.onended=()=>{if(this.air===src)this.air=null;mix.disconnect();src.disconnect()};
    src.start(ctx.currentTime,g.time%src.buffer.duration);this.air=src
  }
  mute(m){
    this.active=!m;
    if(m){this.background();if(this.vol)this.vol.gain.value=0}
    // An explicit off/on cycle also repairs a silent output route.
    else{this.disconnect();this.enable();if(game&&typeof ldAudio==='function')ldAudio(this)}
  }
  quietBox(){for(const src of this.forage)src.stop();this.forage.clear()}
  stop(){this.stopMusic();this.cry=null;this.forage.clear();if(this.air){this.air.stop();this.air=null}for(const src of this.live){try{src.stop()}catch{}}this.live.clear()}
  play(id,rate=1,level=1,delay=0){
    const [set,offset,len,gain]=samples[id],ctx=this.a;
    if(ctx?.state!=='running'||document.hidden||!this.active||!this.buffers[set]||this.live.size>37)return;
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
  horn(strength){
    const ctx=this.a;if(ctx?.state!=='running'||document.hidden||strength<=0)return;
    const bus=ctx.createGain(),now=ctx.currentTime;
    [347,431].forEach((hz,i)=>{
      const note=ctx.createOscillator();note.type='sawtooth';note.frequency.value=hz;
      note.connect(bus);note.start(now);note.stop(now+.862);
      note.onended=()=>{note.disconnect();if(i)bus.disconnect()}
    });
    bus.connect(this.vol);bus.gain.value=0;
    for(const [a,b] of [[0,.214],[.32,.842]]){
      bus.gain.setValueAtTime(0,now+a);bus.gain.linearRampToValueAtTime(strength*.052,now+a+.032);
      bus.gain.exponentialRampToValueAtTime(strength*.035,now+b-.04);bus.gain.linearRampToValueAtTime(0,now+b)
    }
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
      case 'sob':this.cry=this.play('sob',vary,ev.inside?.99:ev.street?.84:.57);break;
      case 'wake':if(this.cry){this.cry.stop();this.cry=null}this.play('shriek',vary);break;
      case 'down':if(ev.e.k===3&&this.cry){this.cry.stop();this.cry=null}break;
      case 'throw':this.play('clack',1.32,.75);break;
      case 'burst':this.play(ev.k===0?'blast':'flame',vary);break;
      case 'foundBox':this.play('empty',.86,.63);break;
      case 'tea':this.play('clack',.88,.89);this.play('pick',1.36,.66,.17);break;
      case 'armed':this.play('lid',.83,.94);this.play('slide',1.04,.87,.28);break;
      case 'horn':this.horn(clamp(1-dist(ev,g.p)/29,0,1));break;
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
      case 'armCharge':this.play('clack',.67,.83);this.play('radio',1.54,.78,.081);break;
      case 'chargeTick':this.play('pick',ev.urgent?2.16:1.69,ev.urgent?.62:.39);break;
      case 'drawMedic':this.play('slide',1.182,.72);this.play('clack',1.49,.4,.056);break;
      case 'inject':this.play('slide',.791,.86);this.play('wrap',1.39,.43,.083);this.play('pick',1.32,.64,.139);break;
      case 'heal':if(!ev.source||ev.source==='pack'){this.play('wrap',.906,.962);this.play('pick',.91,.65,.37)}break;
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
// Loot is per mission. The armory belongs to the whole roster on this device.
// The web build supplies its own beta wallet. The offline build saves the
// balance and unlocks as a single record, independently of graphics settings.
const PART_COST=120, GUN_COST=[0,0,0,0,480,0,480,360,300,180];
const serviceGuns=GUN_COST.flatMap((price,i)=>price===0?[i]:[]);
const modID=(gun,row,k)=>[gun,row,k].join('.');
function issuedGun(i){return GUN_COST[i]===0||armory.guns.includes(i)}
function issuedPart(i,j,k){return !k||armory.parts.includes(modID(i,j,k))}
function betaWallet(){return typeof ldWallet!=='undefined'?ldWallet:null}
function validPurse(n){return Number.isSafeInteger(n)&&n>=0?n:0}
function balance(){return validPurse(betaWallet()?.coins()??armory.coins)}
function readArmory(){
  try{
    const item=JSON.parse(localStorage.getItem(STORE+'.armory'));
    if(item?.v!==1||!Array.isArray(item.guns)||!Array.isArray(item.parts))return null;
    // Older profiles may still have an empty primary slot. Extend their
    // collection without changing their balance or discarding rare weapons.
    const guns=GUN_COST.map((v,i)=>i).filter(i=>GUN_COST[i]===0||item.guns.includes(i));
    const parts=[];
    for(const i of guns)for(let j=0;j<3;j++)for(let k=1;k<3;k++)
      if(item.parts.includes(modID(i,j,k)))parts.push(modID(i,j,k));
    const first=item.first==='used'?'used':item.first==='ready'?'ready':'';
    return {v:1,guns,parts,coins:validPurse(item.coins),first}
  }catch{return null}
}
function storeArmory(record){
  try{localStorage.setItem(STORE+'.armory',JSON.stringify(record));return true}
  catch{return false}
}
function initArmory(p){
  const old=readArmory();
  const guns=new Set(serviceGuns),parts=new Set();
  // Import only the guns a player had equipped and the modifications
  // they had actually installed before purchases were introduced.
  if(!old){
    for(let h=0;h<CREW.length;h++){
      // Preserve deliberate pre-armory changes, including paid sidearms.
      p[crewKey[h]].forEach(i=>{if(ARMS[i])guns.add(i)});
      p[buildKey[h]].forEach((row,i)=>row.forEach((k,j)=>{
        if(k){guns.add(i);parts.add(modID(i,j,k))}
      }))
    }
  }
  const state=old||{v:1,guns:[...guns],parts:[...parts],coins:0,first:''};
  for(let h=0;h<CREW.length;h++){
    const pair=p[crewKey[h]];
    if(!state.guns.includes(pair[0])||ARMS[pair[0]]?.pistol)pair[0]=CREW[h].default[0];
    if(!state.guns.includes(pair[1])||!ARMS[pair[1]]?.pistol)pair[1]=3;
    p[buildKey[h]].forEach((row,i)=>row.forEach((k,j)=>{
      if(k&&!state.parts.includes(modID(i,j,k)))row[j]=0
    }))
  }
  storeArmory(state);
  return state
}
function refreshArmory(){
  const data=readArmory();if(data)armory=data;
  const coins=balance();
  if($('funds'))write('funds',coins+' 金币');
  if($('homeFunds')&&!betaWallet()){
    show('homeFunds');write('homeFunds',coins+' 金币');
    $('homeFunds').setAttribute('aria-label','余额 '+coins+' 金币，打开武器库')
  }
}
// Milestones, not elapsed time, earn the reward. A checkpoint carries the
// highest paid total, including the part earned after that checkpoint.
function missionValue(g,won){
  if(won)return PART_COST;
  const route=[[0,10,18],[26,32,38,43],[50,58,68,99,106,112]];
  let n=route[g.stage]?.[g.leg]||0;
  if(g.stats.bossKills)n=Math.max(n,94);
  else if(g.boss)n+=Math.floor(20*clamp(1-g.boss.hp/g.boss.max,0,1));
  return Math.min(PART_COST-1,Math.max(n,Math.min(8,Math.floor(g.stats.kills/3))))
}
function settleMission(g,won){
  if(g.earned!==undefined)return g.earned;
  const value=missionValue(g,won),prev=clamp(validPurse(g.banked),0,PART_COST);
  const due=Math.max(0,value-prev);
  g.earned=0;
  if(due){
    const wallet=betaWallet();
    if(wallet){
      const was=balance();wallet.add(due,'离岛行动');
      if(balance()!==was+due){g.walletError=true;return 0}
    }else{
      refreshArmory();
      armory={...armory,coins:armory.coins+due};
      if(!storeArmory(armory))g.noStore=true
    }
    g.earned=due
  }
  g.banked=prev+g.earned;
  if(g.checkpoint)g.checkpoint.banked=g.banked;
  return g.earned
}
let quote=null;
// Free field fittings expire with a mission. Permanent presets stay in
// prefs and can still be changed through the armory while paused.
function fieldWeapon(gun){
  return flow.state==='gear'&&flow.back==='pause'&&game?.actor.hero===owner
    ?game.actor.weapons.find(w=>w.i===gun):null
}
function activeParts(gun){return fieldWeapon(gun)?.mods||buildsOf(owner)[gun]}
function availablePart(i,row,k){
  return issuedPart(i,row,k)||!!(fieldWeapon(i)&&game.field?.parts.includes(modID(i,row,k)))
}
function closePurchase(){
  $('purchase').hidden=true;$('arsenal').inert=false;
  quote=null;
  if(flow.state==='gear')$('applyGear').focus({preventScroll:true})
}
function priceView(){
  if(!quote)return;
  const gap=quote.price-balance(),locked=gap>0;
  const b=$('buyAccept');
  write('buyAmount',quote.free?'首通免费':quote.price+' 金币');write('buyBalance','余额 '+balance()+' 金币');
  write('buyHelp',quote.free?'首次撤离可免费保留一件配件。这款枪的所有干员都能使用，取消可留到下次再选。':locked?'还差 '+gap+' 金币。按任务进度结算，每次行动最多获得 '+PART_COST+' 金币。':
    quote.row===-1?'购买后为 '+CREW[owner].name+' 装备，其他干员可在武器库免费换上。':'为 '+label(quote.gun)+' 永久解锁。使用这款枪的所有干员都能安装。');
  b.disabled=locked;write('buyAccept',quote.free?'免费保留并安装':locked?'金币不足':quote.row<0?'购买并装备':'解锁并安装')
}
function askPurchase(row=-1,k=0){
  if(flow.state!=='gear'||quote||row<0&&flow.back==='pause')return;
  if(row>=0&&!issuedGun(chosen)){askPurchase();return}
  refreshArmory();
  if(row===-1&&issuedGun(chosen)||row>=0&&issuedPart(chosen,row,k)){inventory(false);return}
  const gun=chosen,name=label(gun),part=row>=0?partLabels(spec(gun,activeParts(gun)),row)[k][0]:'';
  const free=row>=0&&armory.first==='ready';
  quote={gun,row,k,owner,free,price:free?0:row<0?GUN_COST[gun]:PART_COST};
  write('buyTitle',part?name+' · '+part:'购买 '+name);
  const preview=[...activeParts(gun)];if(row>=0)preview[row]=k;
  $('buyThumb').src=bench.thumb(gun,preview);
  $('arsenal').inert=true;show('purchase');priceView();$('buyCancel').focus({preventScroll:true})
}
function confirmPurchase(){
  if(!quote||flow.state!=='gear'||quote.owner!==owner||quote.gun!==chosen)return;
  const {gun,row,k,price,free}=quote;
  refreshArmory();
  const owned=row<0?issuedGun(gun):issuedPart(gun,row,k);
  if(!owned){
    if(free&&armory.first!=='ready'){closePurchase();inventory(false);return}
    if(balance()<price){priceView();return}
    const wallet=betaWallet(),newState={...armory,guns:[...armory.guns],parts:[...armory.parts]};
    if(row<0)newState.guns.push(gun);else newState.parts.push(modID(gun,row,k));
    if(free)newState.first='used';
    else if(wallet){
      if(!storeArmory(armory)){write('buyHelp','无法保存解锁记录，未扣金币。');return}
      if(!wallet.spend(price,'离岛行动 · '+label(gun)+(row<0?'':' 配件'))){priceView();write('buyHelp','扣款失败，请检查余额和存储权限。');return}
    }else newState.coins-=price;
    if(!storeArmory(newState)){
      if(wallet&&!free)wallet.add(price,'离岛行动 · 解锁失败退回');
      write('buyHelp','浏览器未能保存购买，金币已保留。');return
    }
    armory=newState
  }
  closePurchase();
  if(row<0)chooseSlot(Number(!!ARMS[gun].pistol));
  else selectAttachment(row,k)
}
function selectAttachment(row,k){
  if(!issuedGun(chosen)){askPurchase();return}
  if(!availablePart(chosen,row,k)){askPurchase(row,k);return}
  const arr=[...activeParts(chosen)];
  arr[row]=k;
  if(fieldWeapon(chosen)){
    // An owned part can also be on loan this run. Changing the sight
    // must not silently commit a temporary barrel or magazine as a preset.
    if(issuedPart(chosen,row,k)){
      buildsOf(owner)[chosen][row]=k;
      persist()
    }
    game.remod(pairOf(owner).indexOf(chosen),arr);
    inventory(false);
    return
  }
  saveParts(arr)
}

// A field kit lives on one Mission. Checkpoints own copies, while the
// armory owns only permanent parts. The two never alias a mods array.
class MissionFittings{
  static loadout(hero,saved){
    const kit=gearOf(hero),gun=kit[0].i;
    const prior=saved?.active.find(q=>q.hero===hero&&q.gun===gun);
    if(prior)kit[0].mods=prior.mods.map((k,row)=>
      issuedPart(gun,row,k)||saved.parts.includes(modID(gun,row,k))?k:kit[0].mods[row]);
    return kit
  }
  constructor(g,saved){
    this.g=g;this.parts=[...(saved?.parts||[])];this.pending=null
  }
  snapshot(){
    const active=this.g.squad.map(({hero,weapons:[w]})=>({hero,gun:w.i,mods:[...w.mods]}));
    return {parts:[...this.parts],active}
  }
  install(row,k){
    for(const op of this.g.squad){
      const w=op.weapons[0],key=modID(w.i,row,k);
      if(w.unissued||row===1&&w.mods[row])continue;
      if(!this.parts.includes(key))this.parts.push(key);
      if(w.mods[row]===k)continue;
      const mods=[...w.mods];mods[row]=k;
      op.remod(0,mods)
    }
  }
  observe(e){
    const g=this.g;
    if(e.type==='opened'&&(e.id===0||e.id===1))this.pending=e.id===0?2:0;
    if(e.type==='take'&&e.key===34&&e.loot&&g.squad.some(op=>!op.weapons[0].mods[1])){
      this.install(1,1);equipHUD();
      g.radio.add(g,'医院物资','指挥部','为未改瞄具的主武器装上瞄具，初始散布减少 40%。本局有效。');
      g.say('已安装瞄具 · 初始散布 −40%',2.6)
    }
    if(e.type==='anchorDown'){
      refreshArmory();
      if(!issuedGun(7)){
        const next={...armory,guns:[...armory.guns,7]};
        if(storeArmory(next)){
          armory=next;
          g.radio.add(g,'沉锚战利品','指挥部','SVD 已永久解锁。下次行动前可在武器库换装。');
          if(g.checkpoint)g.checkpoint.log=g.radio.entries.map(row=>({...row}));
          g.say('沉锚倒下 · 已解锁 SVD',3)
        }else g.say('无法保存 SVD，请检查存储空间',3)
      }
    }
    if(e.type==='end'&&e.won){
      refreshArmory();
      if(!armory.first){
        const next={...armory,first:'ready'};
        if(storeArmory(next))armory=next;
        else g.noStore=true
      }
    }
  }
  offer(){
    const row=this.pending,g=this.g;
    if(row===null||flow.state!=='play'||g.status!=='play'||g!==game)return;
    const w=g.actor.weapons[0],guns=[...new Map([g.actor,...g.squad].map(op=>[op.weapons[0].i,op.weapons[0]])).values()];
    const names=partLabels(w,row);
    write('tunePlace',row===2?'灯塔已点亮':'电台已接通');
    write('tuneTitle',row===0?'选择枪口':w.pump?'选择装填方式':w.i===6?'选择弹箱':'选择弹匣');
    write('tuneScope',(g.solo?'主武器':'全队主武器')+' · 免费改装 · 本局有效');
    write('tuneAmmo',label(w.i)+'  '+w.mag+' / '+w.reserve+' 发'+(w.mag+w.reserve?'　绿箱补弹':'　点小地图找弹药'));
    for(const b of $('tuneOptions').children){
      const k=+b.dataset.tune,preview=[...w.mods];preview[row]=k;
      const [name,detail]=names[k],now=w.mods[row]===k;
      const sub=row===2&&k===2?guns.map(v=>label(v.i)+' +'+v.ext).join('  ·  ')+' 发':row===0&&k===2?'射程 +20%':detail;
      const cost=k===2?(row===2?'换弹时间 +15%':'移动速度 −4%'):'';
      b.innerHTML='<img alt="" src="'+bench.thumb(w.i,preview)+'"><b>'+name+(now?'<em>已装</em>':'')+'</b><span>'+sub+'</span>'+(cost?'<small>'+cost+'</small>':'');
    }
    write('keepGear',g.squad.some(q=>q.weapons[0].mods[row])?'保留当前配置':'保留原厂配置');
    state('tune');$('tuneOptions').firstElementChild.focus({preventScroll:true})
  }
  choose(k){
    if(this.pending===null||flow.state!=='tune'||![0,1,2].includes(k))return;
    const g=this.g,row=this.pending;this.pending=null;
    if(k)this.install(row,k);
    const w=g.actor.weapons[0],part=partLabels(w,row)[k][0];
    const note=k?(g.solo?'主武器':'全队主武器')+'已换装'+part:'保留当前配置';
    g.radio.add(g,row===2?'灯塔改装':'电台改装','指挥部',note+'。',false);
    // The mission creates its checkpoint before dispatching the event.
    // Re-snapshot the mags too, in case a smaller capacity displaced rounds.
    if(g.checkpoint)g.saveCheckpoint(g.checkpoint.label,g.checkpoint.spawn);
    g.say(k?part+' · 本局生效':'已保留当前配置',2);
    resume()
  }
}
function drawPrizeButton(){
  const ready=armory.first==='ready';
  write('endGuns',ready?'免费留配件':'武器库');
  $('endGuns').classList.toggle('hasPrize',ready)
}
function earnedParts(){
  const parts=game?.status==='won'?game.field?.parts||[]:[];
  return parts.filter(id=>!armory.parts.includes(id))
}
function openPrize(){
  refreshArmory();
  const items=earnedParts();
  if(armory.first!=='ready'||!items.length){home();openPanel('gear');return}
  const pick=$('prizeList');
  pick.innerHTML=items.map(key=>{
    const [gun,row,k]=key.split('.').map(Number);
    const [name,desc]=partLabels(spec(gun,[0,0,0]),row)[k];
    return '<button data-prize="'+key+'" aria-pressed="false"><small>'+label(gun)+'</small><b>'+name+'</b><span>'+desc+'</span></button>'
  }).join('');
  $('prizeConfirm').disabled=true;
  write('prizeNote','选一件永久解锁，全队同款枪通用。也可稍后到武器库领取。');
  document.querySelector('.endPanel').inert=true;show('prize');
  pick.firstElementChild.focus({preventScroll:true})
}
function closePrize(){
  show('prize',false);document.querySelector('.endPanel').inert=false;
  drawPrizeButton();$('endGuns').focus({preventScroll:true})
}
function keepPrize(){
  const id=$('prizeList').querySelector('[aria-pressed="true"]')?.dataset.prize;
  if(flow.state!=='end'||$('prize').hidden||!id)return;
  refreshArmory();
  if(armory.first!=='ready'||!earnedParts().includes(id)){closePrize();return}
  const next={...armory,first:'used',parts:[...armory.parts,id]};
  if(!storeArmory(next)){write('prizeNote','无法保存，请检查设备存储空间，免费机会仍保留。');return}
  armory=next;
  const [gun,row,k]=id.split('.').map(Number);
  for(const op of game.squad)if(op.weapons[0].i===gun)buildsOf(op.hero)[gun][row]=k;
  persist();closePrize();
  const name=partLabels(spec(gun,[0,0,0]),row)[k][0];
  write('lootRecap','已永久保留 '+label(gun)+' · '+name+'　/　下次出发自动装备')
}

const $=id=>document.getElementById(id),icons={"volume":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M15 8a5 5 0 0 1 0 8\" /> <path d=\"M17.7 5a9 9 0 0 1 0 14\" /> <path d=\"M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5\" /> </svg>","chevrons-right":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M7 7l5 5l-5 5\" /> <path d=\"M13 7l5 5l-5 5\" /> </svg>","player-play":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M7 4v16l13 -8z\" /> </svg>","arrows-move":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M18 9l3 3l-3 3\" /> <path d=\"M15 12h6\" /> <path d=\"M6 9l-3 3l3 3\" /> <path d=\"M3 12h6\" /> <path d=\"M9 18l3 3l3 -3\" /> <path d=\"M12 15v6\" /> <path d=\"M15 6l-3 -3l-3 3\" /> <path d=\"M12 3v6\" /> </svg>","focus-2":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <circle cx=\"12\" cy=\"12\" r=\".5\" fill=\"currentColor\" /> <path d=\"M12 12m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0\" /> <path d=\"M12 3l0 2\" /> <path d=\"M3 12l2 0\" /> <path d=\"M12 19l0 2\" /> <path d=\"M19 12l2 0\" /> </svg>","arrows-exchange":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M7 10h14l-4 -4\" /> <path d=\"M17 14h-14l4 4\" /> </svg>","box":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M12 3l8 4.5l0 9l-8 4.5l-8 -4.5l0 -9l8 -4.5\" /> <path d=\"M12 12l8 -4.5\" /> <path d=\"M12 12l0 9\" /> <path d=\"M12 12l-8 -4.5\" /> </svg>","axe":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M13 9l7.383 7.418c.823 .82 .823 2.148 0 2.967a2.11 2.11 0 0 1 -2.976 0l-7.407 -7.385\" /> <path d=\"M6.66 15.66l-3.32 -3.32a1.25 1.25 0 0 1 .42 -2.044l3.24 -1.296l6 -6l3 3l-6 6l-1.296 3.24a1.25 1.25 0 0 1 -2.044 .42z\" /> </svg>","reload":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M19.933 13.041a8 8 0 1 1 -9.925 -8.788c3.899 -1 7.935 1.007 9.425 4.747\" /> <path d=\"M20 4v5h-5\" /> </svg>","bolt":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11\" /> </svg>","bomb":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M15.349 5.349l3.301 3.301a1.2 1.2 0 0 1 0 1.698l-.972 .972a7.5 7.5 0 1 1 -5 -5l.972 -.972a1.2 1.2 0 0 1 1.698 0z\" /> <path d=\"M17 7l1.293 -1.293a2.414 2.414 0 0 0 .707 -1.707a1 1 0 0 1 1 -1h1\" /> <path d=\"M7 13a3 3 0 0 1 3 -3\" /> </svg>","flame":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.621 -2.333 5.588c0 3.704 3.134 6.706 7 6.706s7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235\" /> </svg>","skull":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M12 4c4.418 0 8 3.358 8 7.5c0 1.901 -.755 3.637 -2 4.96l0 2.54a1 1 0 0 1 -1 1h-10a1 1 0 0 1 -1 -1v-2.54c-1.245 -1.322 -2 -3.058 -2 -4.96c0 -4.142 3.582 -7.5 8 -7.5z\" /> <path d=\"M10 17v3\" /> <path d=\"M14 17v3\" /> <path d=\"M9 11m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /> <path d=\"M15 11m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /> </svg>","clock":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0\" /> <path d=\"M12 7v5l3 3\" /> </svg>","first-aid-kit":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M8 8v-2a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v2\" /> <path d=\"M4 8m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z\" /> <path d=\"M10 14h4\" /> <path d=\"M12 12v4\" /> </svg>","arrows-maximize":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M16 4l4 0l0 4\" /> <path d=\"M14 10l6 -6\" /> <path d=\"M8 20l-4 0l0 -4\" /> <path d=\"M4 20l6 -6\" /> <path d=\"M16 20l4 0l0 -4\" /> <path d=\"M14 14l6 6\" /> <path d=\"M8 4l-4 0l0 4\" /> <path d=\"M4 4l6 6\" /> </svg>","player-pause":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M6 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z\" /> <path d=\"M14 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z\" /> </svg>","adjustments-horizontal":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M14 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M4 6l8 0\" /> <path d=\"M16 6l4 0\" /> <path d=\"M8 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M4 12l2 0\" /> <path d=\"M10 12l10 0\" /> <path d=\"M17 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\" /> <path d=\"M4 18l11 0\" /> <path d=\"M19 18l1 0\" /> </svg>","device-gamepad-2":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M12 5h3.5a5 5 0 0 1 0 10h-5.5l-4.015 4.227a2.3 2.3 0 0 1 -3.923 -2.035l1.634 -8.173a5 5 0 0 1 4.904 -4.019h3.4z\" /> <path d=\"M14 15l4.07 4.284a2.3 2.3 0 0 0 3.925 -2.023l-1.6 -8.232\" /> <path d=\"M8 9v2\" /> <path d=\"M7 10h2\" /> <path d=\"M14 10h2\" /> </svg>","arrow-left":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M5 12l14 0\" /> <path d=\"M5 12l6 6\" /> <path d=\"M5 12l6 -6\" /> </svg>","user":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0\" /> <path d=\"M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2\" /> </svg>","users":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0\" /> <path d=\"M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2\" /> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\" /> <path d=\"M21 21v-2a4 4 0 0 0 -3 -3.85\" /> </svg>","compass":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M8 16l2 -6l6 -2l-2 6l-6 2\" /> <path d=\"M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\" /> <path d=\"M12 3l0 2\" /> <path d=\"M12 19l0 2\" /> <path d=\"M3 12l2 0\" /> <path d=\"M19 12l2 0\" /> </svg>","route":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0\" /> <path d=\"M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4z\" /> <path d=\"M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5\" /> </svg>","rotate-3d":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M12 3a7 7 0 0 1 7 7v4l-3 -3\" /> <path d=\"M22 11l-3 3\" /> <path d=\"M8 15.5l-5 -3l5 -3l5 3v5.5l-5 3z\" /> <path d=\"M3 12.5v5.5l5 3\" /> <path d=\"M8 15.545l5 -3.03\" /> </svg>","zoom-in":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0\" /> <path d=\"M7 10l6 0\" /> <path d=\"M10 7l0 6\" /> <path d=\"M21 21l-6 -6\" /> </svg>","run":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M13 4m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /> <path d=\"M4 17l5 1l.75 -1.5\" /> <path d=\"M15 21l0 -4l-4 -3l1 -6\" /> <path d=\"M7 12l0 -3l5 -1l3 3l3 1\" /> </svg>","chevron-right":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M9 6l6 6l-6 6\" /> </svg>","check":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M5 12l5 5l10 -10\" /> </svg>","restore":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M3.06 13a9 9 0 1 0 .49 -4.087\" /> <path d=\"M3 4.001v5h5\" /> <path d=\"M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /> </svg>","x":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M18 6l-12 12\" /> <path d=\"M6 6l12 12\" /> </svg>","map":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M3 7l6 -3l6 3l6 -3v13l-6 3l-6 -3l-6 3v-13\" /> <path d=\"M9 4v13\" /> <path d=\"M15 7v13\" /> </svg>","home":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M5 12l-2 0l9 -9l9 9l-2 0\" /> <path d=\"M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7\" /> <path d=\"M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6\" /> </svg>","activity-heartbeat":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M3 12h4.5l1.5 -6l4 12l2 -9l1.5 3h4.5\" /> </svg>","refresh":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4\" /> <path d=\"M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4\" /> </svg>","hand-click":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M8 13v-8.5a1.5 1.5 0 0 1 3 0v7.5\" /> <path d=\"M11 11.5v-2a1.5 1.5 0 0 1 3 0v2.5\" /> <path d=\"M14 10.5a1.5 1.5 0 0 1 3 0v1.5\" /> <path d=\"M17 11.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7l-.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47\" /> <path d=\"M5 3l-1 -1\" /> <path d=\"M4 7h-1\" /> <path d=\"M14 3l1 -1\" /> <path d=\"M15 6h1\" /> </svg>","volume-off":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M15 8a5 5 0 0 1 1.912 4.934m-1.377 2.602a5 5 0 0 1 -.535 .464\" /> <path d=\"M17.7 5a9 9 0 0 1 2.362 11.086m-1.676 2.299a9 9 0 0 1 -.686 .615\" /> <path d=\"M9.069 5.054l.431 -.554a.8 .8 0 0 1 1.5 .5v2m0 4v8a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l1.294 -1.664\" /> <path d=\"M3 3l18 18\" /> </svg>","maximize":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M4 8v-2a2 2 0 0 1 2 -2h2\" /> <path d=\"M4 16v2a2 2 0 0 0 2 2h2\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v2\" /> <path d=\"M16 20h2a2 2 0 0 0 2 -2v-2\" /> </svg>","minimize":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M15 19v-2a2 2 0 0 1 2 -2h2\" /> <path d=\"M15 5v2a2 2 0 0 0 2 2h2\" /> <path d=\"M5 15h2a2 2 0 0 1 2 2v2\" /> <path d=\"M5 9h2a2 2 0 0 0 2 -2v-2\" /> </svg>","target-arrow":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /> <path d=\"M12 7a5 5 0 1 0 5 5\" /> <path d=\"M13 3.055a9 9 0 1 0 7.941 7.945\" /> <path d=\"M15 6v3h3l3 -3h-3v-3z\" /> <path d=\"M15 9l-3 3\" /> </svg>","crosshair":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M4 8v-2a2 2 0 0 1 2 -2h2\" /> <path d=\"M4 16v2a2 2 0 0 0 2 2h2\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v2\" /> <path d=\"M16 20h2a2 2 0 0 0 2 -2v-2\" /> <path d=\"M9 12l6 0\" /> <path d=\"M12 9l0 6\" /> </svg>","flag":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9z\" /> <path d=\"M5 21v-7\" /> </svg>","helicopter":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M3 10l1 2h6\" /> <path d=\"M12 9a2 2 0 0 0 -2 2v3c0 1.1 .9 2 2 2h7a2 2 0 0 0 2 -2c0 -3.31 -3.13 -5 -7 -5h-2z\" /> <path d=\"M13 9l0 -3\" /> <path d=\"M5 6l15 0\" /> <path d=\"M15 9.1v3.9h5.5\" /> <path d=\"M15 19l0 -3\" /> <path d=\"M19 19l-8 0\" /> </svg>","hand-move":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M8 13v-8.5a1.5 1.5 0 0 1 3 0v7.5\" /> <path d=\"M11 11.5v-2a1.5 1.5 0 0 1 3 0v2.5\" /> <path d=\"M14 10.5a1.5 1.5 0 0 1 3 0v1.5\" /> <path d=\"M17 11.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7l-.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47\" /> <path d=\"M2.541 5.594a13.487 13.487 0 0 1 2.46 -1.427\" /> <path d=\"M14 3.458c1.32 .354 2.558 .902 3.685 1.612\" /> </svg>","keyboard":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M2 6m0 2a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2z\" /> <path d=\"M6 10l0 .01\" /> <path d=\"M10 10l0 .01\" /> <path d=\"M14 10l0 .01\" /> <path d=\"M18 10l0 .01\" /> <path d=\"M6 14l0 .01\" /> <path d=\"M18 14l0 .01\" /> <path d=\"M10 14l4 .01\" /> </svg>","mouse":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M6 3m0 4a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-4a4 4 0 0 1 -4 -4z\" /> <path d=\"M12 7l0 4\" /> </svg>","map-pin":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0\" /> <path d=\"M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z\" /> </svg>","shield-bolt":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M13.342 20.566c-.436 .17 -.884 .315 -1.342 .434a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 .117 6.34\" /> <path d=\"M19 16l-2 3h4l-2 3\" /> </svg>","walk":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M13 4m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\" /> <path d=\"M7 21l3 -4\" /> <path d=\"M16 21l-2 -4l-3 -3l1 -6\" /> <path d=\"M6 12l2 -3l4 -1l3 3l3 1\" /> </svg>","sword":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M20 4v5l-9 7l-4 4l-3 -3l4 -4l7 -9z\" /> <path d=\"M6.5 11.5l6 6\" /> </svg>","arrows-minimize":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M5 9l4 0l0 -4\" /> <path d=\"M3 3l6 6\" /> <path d=\"M5 15l4 0l0 4\" /> <path d=\"M3 21l6 -6\" /> <path d=\"M19 9l-4 0l0 -4\" /> <path d=\"M15 9l6 -6\" /> <path d=\"M19 15l-4 0l0 4\" /> <path d=\"M15 15l6 6\" /> </svg>","shield":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3\" /> </svg>","shield-check":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06\" /> <path d=\"M15 19l2 2l4 -4\" /> </svg>","swords":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M21 3v5l-11 9l-4 4l-3 -3l4 -4l9 -11z\" /> <path d=\"M5 13l6 6\" /> <path d=\"M14.32 17.32l3.68 3.68l3 -3l-3.365 -3.365\" /> <path d=\"M10 5.5l-2 -2.5h-5v5l3 2.5\" /> </svg>","drone":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M10 10h4v4h-4z\" /> <path d=\"M10 10l-3.5 -3.5\" /> <path d=\"M9.96 6a3.5 3.5 0 1 0 -3.96 3.96\" /> <path d=\"M14 10l3.5 -3.5\" /> <path d=\"M18 9.96a3.5 3.5 0 1 0 -3.96 -3.96\" /> <path d=\"M14 14l3.5 3.5\" /> <path d=\"M14.04 18a3.5 3.5 0 1 0 3.96 -3.96\" /> <path d=\"M10 14l-3.5 3.5\" /> <path d=\"M6 14.04a3.5 3.5 0 1 0 3.96 3.96\" /> </svg>","radar":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M21 12h-8a1 1 0 1 0 -1 1v8a9 9 0 0 0 9 -9\" /> <path d=\"M16 9a5 5 0 1 0 -7 7\" /> <path d=\"M20.486 9a9 9 0 1 0 -11.482 11.495\" /> </svg>","heart":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572\" /> </svg>","paw":"<svg class=\"ico\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"currentColor\" stroke=\"none\"><ellipse transform=\"rotate(-26 4 10)\" cx=\"4\" cy=\"10\" rx=\"2.15\" ry=\"3.2\"/><ellipse transform=\"rotate(-10 9 5)\" cx=\"9\" cy=\"5.3\" rx=\"2.17\" ry=\"3.23\"/><ellipse transform=\"rotate(10 15 5)\" cx=\"15\" cy=\"5.3\" rx=\"2.17\" ry=\"3.23\"/><ellipse transform=\"rotate(26 20 10)\" cx=\"20\" cy=\"10\" rx=\"2.15\" ry=\"3.2\"/><path d=\"M12 10c1.8 0 2.4.7 3.65 2.24l2.42 3.22c2.45 3.1 1.27 6.18-2.06 6.18-1.41 0-2.68-.95-4.01-.95s-2.6.95-4.01.95c-3.33 0-4.51-3.08-2.06-6.18l2.42-3.22C9.6 10.7 10.2 10 12 10Z\"/></svg> ","tool":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"ico\" >  <path d=\"M7 10h3v-3l-3.5 -3.5a6 6 0 0 1 8 8l6 6a2 2 0 0 1 -3 3l-6 -6a6 6 0 0 1 -8 -8l3.5 3.5\" /> </svg>"},ic=n=>icons[n]||'';
const show=(id,v=true)=>{$(id).hidden=!v},write=(id,v)=>{const n=$(id);if(n.textContent!==String(v))n.textContent=v};
const format=t=>[Math.floor(t/60),Math.floor(t%60)].map(n=>String(n).padStart(2,'0')).join(':');
const label=i=>i===2?'HK437':i===6?'M249':ARMS[i].name;
const crewKey=['pair','liu','jiu','yun','yue'],buildKey=['builds','liuBuilds','jiuBuilds','yunBuilds','yueBuilds'];
function defPrefs(){
  const p={lead:0,team:[0,1],solo:false,mode:RECOMMENDED_MODE,bestSolo:null,bestSoloReal:null,bestReal:null,sound:true,score:2,assist:true,shake:true,close:false,light:1,quality:1,best:null};
  CREW.forEach((u,id)=>{p[crewKey[id]]=[u.default[0],3];p[buildKey[id]]=ARMS.map(()=>[0,0,0])});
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
      if(Array.isArray(pair)&&pair.length===2&&pair[0]===-1&&Number.isInteger(pair[1])&&ARMS[pair[1]]?.pistol)a[crewKey[id]]=pair;
      else if(Array.isArray(pair)&&pair.length===2&&pair[0]!==pair[1]&&pair.every(n=>Number.isInteger(n)&&ARMS[n]))a[crewKey[id]]=fieldPair(pair,id);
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
let armory=initArmory(prefs);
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
  const inRun=flow.back==='pause',options=inRun?pairOf(owner).filter(i=>i>=0):[3,9,1,5,0,8,2,7,6,4];
  const w=spec(chosen,activeParts(chosen)),slot=pairOf(owner).indexOf(chosen),meta=GUNMETA[chosen];
  const locked=!issuedGun(chosen);
  ensureBench();write('funds',balance()+' 金币');
  $('resetGear').disabled=locked||!w.mods.some(Boolean);
  show('kitOwner',!inRun);
  for(const b of $('kitOwner').children)b.classList.toggle('active',Number(b.dataset.owner)===owner);
  const pistolHint=chosen===3?'普通丧尸需 3 发':'普通丧尸近 2 发，远 3 发';
  write('pairHint',locked?'购枪后全队通用':armory.first==='ready'?'首通可免费保留一件配件':w.pistol?'必备手枪 · '+pistolHint:inRun?CREW[owner].name+' · 局内改装':'四款主武器免费换装');
  $('inventory').classList.toggle('field',inRun);
  $('inventory').innerHTML=options.map(i=>{
    const pair=pairOf(owner).indexOf(i),buy=!issuedGun(i);
    const price=buy?GUN_COST[i]+' 金币':pair>=0?'装备中':GUN_COST[i]?'已解锁':'免费';
    return '<button class="pick '+(i===chosen?'selected ':'')+(buy?'locked':'')+'" data-pick="'+i+'" aria-label="'+label(i)+'，'+price+'" aria-pressed="'+(i===chosen)+'"><img alt="" src="'+bench.thumb(i,activeParts(i))+'"><span>'+label(i)+'</span>'+(buy?'<strong>'+GUN_COST[i]+'</strong>':pair<0?'':'<strong>'+(pair+1)+'</strong>')+'</button>'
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
    return '<div class="partRow"><b>'+ic(part.icon)+(j===2&&w.pump?'弹管':j===2&&w.i===6?'弹箱':part.title)+'</b>'+rows.map((opt,k)=>{
      const tag=issuedPart(chosen,j,k)?'':availablePart(chosen,j,k)?'本局':!locked&&armory.first==='ready'?'免费':PART_COST;
      return '<button data-part="'+j+'" data-mod="'+k+'" '+(locked?'disabled ':'')+'class="'+(w.mods[j]===k?'selected':'')+'"><span>'+opt[0]+(tag?'<em>'+tag+'</em>':'')+'</span><small>'+opt[1]+'</small></button>'
    }).join('')+'</div>'
  }).join('');
  $('loadout').innerHTML=pairOf(owner).map((i,j)=>{
    const equipped=slot===j,eligible=Number(!!w.pistol)===j,assign=!inRun&&eligible&&!equipped;
    const buy=assign&&locked;
    const title=buy?'购买 '+label(chosen):i<0?'未配备主武器':label(i);
    const tip=buy?GUN_COST[chosen]+' 金币 · 全队通用':assign?'装备 '+label(chosen):j?'手枪 · 无限备弹':i<0?(inRun?'出发前可购买':'查看主武器'):'主武器 · 有限备弹';
    return '<button data-slot="'+j+'" '+(i<0&&inRun?'disabled ':'')+'class="'+(equipped?'active':assign?'ready':'')+'"><b>'+(j+1)+'</b><span>'+title+'<small>'+tip+'</small></span>'+ic(equipped?'check':assign?'arrows-exchange':'chevron-right')+'</button>'
  }).join('');
  if(redraw)bench.dx=bench.dy=0;
  bench.use(chosen,w.mods);bench.draw()
}
function saveParts(arr){
  if(!issuedGun(chosen)||arr.some((k,j)=>!availablePart(chosen,j,k)))return;
  const prior=buildsOf(owner)[chosen];
  buildsOf(owner)[chosen]=arr.map((k,j)=>issuedPart(chosen,j,k)?k:prior[j]);
  if(flow.back==='pause')game.remod(pairOf(owner).indexOf(chosen),arr);
  persist();inventory(false)
}
function chooseSlot(j){
  if(flow.back==='pause'||Number(!!ARMS[chosen].pistol)!==j){
    const i=pairOf(owner)[j];
    if(i<0&&flow.back==='pause')return;
    chosen=i<0?1:i;inventory();return
  }
  if(pairOf(owner)[j]===chosen)return;
  if(!issuedGun(chosen)){askPurchase();return}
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
    el.hidden=!!w.unissued;
    if(w.unissued){el.replaceChildren();continue}
    el.innerHTML='<b>'+label(w.i)+'</b><kbd>'+(i+1)+'</kbd><img alt="" src="'+bench.thumb(w.i,w.mods)+'"><strong><em></em><small></small></strong><i></i>';
    el.setAttribute('aria-label','切换至 '+label(w.i))
  }
}
// Credit each operator for the amount that actually fit, even if input
// switches to the other teammate immediately after a case opens.
function supplyHUD({ammo,packs,extra,quick},time){
  const parts=[];
  if(quick)parts.push('<span>手枪快装 <b>+1</b></span>');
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
    const txt=looking?'取消':box.event?g.incidents.button(box):full?'已满':box.key===34&&g.field&&g.squad.some(q=>!q.weapons[0].mods[1])?'搜瞄具':['搜弹药','搜血包','搜物资'][box.kind];
    const k=looking?'cancel':String(box.kind)+txt;
    if(el.dataset.state!==k){
      el.dataset.state=k;el.dataset.kind=box.kind;
      const padlock='<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></svg>';
      const key='<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="7.5" cy="16.5" r="4.6"/><path d="M11 13l9-9m-3 3 3 3m-6 0 2 2"/></svg>';
      el.querySelector('i').innerHTML=looking?ic('x'):box.kind===6&&full?padlock:box.kind===5?key:ic(box.kind===1?'first-aid-kit':box.kind===3?'bolt':box.kind===4?'volume':'box');
      el.querySelector('span').textContent=txt;
      el.setAttribute('aria-label',looking?'取消搜寻':box.event?txt+' · '+g.incidents.title(box):'搜寻'+BOX_LABELS[box.kind]);
    }
    el.classList.toggle('searching',!!looking);
    el.style.setProperty('--done',looking?(100*looking.time/looking.duration)+'%':'0%')
  }
  write('health',p.hp);$('hp').style.width=p.hp+'%';$('hp').style.background=p.hp<=32?'#ff6947':'#55e7aa';
  $('health').classList.toggle('critical',p.hp<=32);
  write('kills',g.stats.kills);write('clock',format(g.elapsed));
  const guard=g.support.jiu?.guard,dog=g.dog,web=g.web;
  const buffs=[];
  const q=g.incidents;
  if(q.run>0)buffs.push('茶点 '+Math.ceil(q.run)+'s');
  if(q.horn>0)buffs.push('喇叭 '+Math.ceil(q.horn)+'s');
  if(q.hasKey)buffs.push(q.alert>0?'突围 '+Math.ceil(q.alert)+'s':'警用钥匙');
  if(g.actor.readyMags)buffs.push('快装 ×'+g.actor.readyMags);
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
    write('escortName',guest.armed?'菜菜 · G17':'菜菜');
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
    $('matehp').style.setProperty('--hp',(buddy.hp||buddy.lastStand*100/LAST_STAND||g.rescue*100/g.rescueTime)+'%');
    const fallen=!onFoot(buddy),name=g.mate.meta.name;
    $('partner').classList.toggle('fallen',fallen);
    $('partner').classList.toggle('critical',buddy.hp<35);
    write('mateName',name);write('mateAction',fallen?'救援':'切换');
    write('mateValue',fallen?(g.rescue>0?Math.floor(g.rescue*100/g.rescueTime)+'%':'倒地'):buddy.lastStand?Math.ceil(buddy.lastStand)+'s':buddy.hp);
    const desc=fallen?'靠近'+name+'救援，需 '+g.rescueTime+' 秒':'切换至 '+name;
    if($('partner').getAttribute('aria-label')!==desc)$('partner').setAttribute('aria-label',desc)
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
  write('remaining',boss?(boss.warn||boss.weak||boss.act==='frenzy'?g.anchor.hint:pinLabel||g.anchor.hint):pinLabel||task);
  mission.classList.toggle('detour',!!detour);
  mission.classList.toggle('wave',!!goal.relay&&!detour&&!local);
  mission.classList.toggle('onsite',local);
  mission.classList.toggle('holding',local&&g.inside);
  $('progress').style.width=(boss?life:local?g.legProgress:g.progress)*100+'%';
  for(let i=0;i<2;i++){
    const el=$(i?'secondary':'primary'),w=g.weapons[i],on=i===g.slot;
    if(w.unissued)continue;
    el.classList.toggle('on',on&&!g.actor.injector);el.classList.toggle('empty',!w.mag);
    el.querySelector('em').textContent=w.mag;el.querySelector('small').textContent=w.pistol?'/∞':'/'+w.reserve;
    el.classList.toggle('low',!w.pistol&&w.reserve===0);
    el.querySelector('i').style.width=(on&&g.reloading?g.reloadPct:w.mag/w.capacity)*100+'%'
  }
  const treating=g.actor.injector,aims=$('aims'),pulse=$('pulse');
  if(aims.classList.contains('medic')!==treating){
    aims.classList.toggle('medic',treating);
    aims.querySelector('.dial b').innerHTML=ic(treating?'first-aid-kit':'focus-2');
    aims.querySelector('span').textContent=treating?'松手治疗':'瞄准射击';
    pulse.classList.toggle('treating',treating)
  }
  if(g.actor.hero===MEDIC){
    const hold=holdProgress();
    pulse.querySelector('span').textContent=hold>.18?'自疗中':treating?'收枪':'医疗枪';
    pulse.setAttribute('aria-label',treating?'收起医疗枪，长按自疗':'切换医疗枪，长按自疗')
  }
  $('pulse').classList.toggle('cool',p.cd>0);
  $('pulse').style.setProperty('--ready',100*(1-p.cd/g.actor.meta.cd)+'%');
  if(p.cd>0)$('pulse').querySelector('strong').textContent=Math.ceil(p.cd);
  $('reload').classList.toggle('busy',g.reloading>0);
  $('reload').querySelector('span').textContent=g.reloading?g.reloading.toFixed(1)+'s':'换弹';
  if(flow.note<=g.time)show('toast',false);
  if(flow.foundUntil<=g.time)show('supplyNote',false);
  show('onboard',!g.actor.injector&&!box&&!g.stats.searched&&flow.foundUntil<=g.time&&g.time<5.4&&g.stats.walk<3&&g.stats.fired[g.lead]<2&&flow.note<=g.time&&p.hp===100);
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
  const note=game.incidents.briefing;
  write('mapEvent',note);show('mapEvent',!!note);
  $('mapScreen').classList.toggle('sideBrief',!!note);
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
  drawPrizeButton();
  write('outcome',won?'撤离成功':'行动失利');
  $('outcome').style.color=won?'#ffcd58':'#ff8c68';
  $('badge').innerHTML=ic(won?'helicopter':'flag')+'离岛行动　/　'+(g.solo?'单人':'双人')+(g.realistic?'写实':'简易');
  const reward=settleMission(g,won);
  $('badge').innerHTML+='<span id="coinsEarned">'+(g.walletError?'结算失败':g.noStore?'临时 +'+reward+' 金币':'本局 +'+reward+' 金币')+'</span>';
  $('result').dataset.outcome=won?'win':'loss';
  const where=g.room?.name||(g.boss?anchorPlace(g.p):GOALS[district(g.p.x)].place);
  const checkpoint=g.checkpoint?.label;
  const missing=checkpoint===where?'可从上个检查点重试。':checkpoint?'可从'+checkpoint+'重试。':g.solo?'单人行动倒地即失利。':'靠近倒地队友 '+g.rescueTime+' 秒可救援。';
  const subject=g.solo?g.actor.meta.name:'小队';
  const finalMessage=CHANNEL[operation.channel].rescued;
  write('recap',won?'指挥部「'+finalMessage+'」':(g.failure==='witness'?'菜菜遇难，护送失败。':subject+'在'+where+'失联。')+missing);
  $('score').innerHTML=[['行动时间',format(g.elapsed)],['击倒',g.stats.kills],['移动距离',Math.round(g.stats.walk)+' m']].map(([k,v])=>'<span>'+k+'<b class="scoreVal">'+v+'</b></span>').join('');
  const best=(g.solo?'bestSolo':'best')+(g.realistic?'Real':'');
  if(won&&!flow.retried){prefs[best]=Math.min(prefs[best]||Infinity,g.elapsed);persist()}
  const a=Math.round(100*g.stats.hits/(g.stats.shots||1));
  memoryShot=new MissionPhoto(g,won);
  const members=g.squad.map((op,i)=>op.meta.name+' '+g.stats.byHero[i]);
  if(g.cai.armed)members.push('菜菜 '+g.stats.caiKills);
  write('record',members.join('　')+'　·　命中 '+a+'%'+(g.solo||g.cai.armed?'':'　·　换人 '+g.stats.switches)+(won&&prefs[best]?'　·　最佳 '+format(prefs[best]):''));
  const waves=g.stats.missionWaves.reduce((a,n)=>a+n,0);
  const tally=g.stats.bossWaves?'广场尸潮 '+g.stats.bossWaves+' 波':'任务尸潮 '+waves+' 波';
  write('lootRecap',tally+'　·　搜箱 '+g.stats.searched+' 次'+(g.cai.free?'　·　闪光致盲 '+g.stats.blinded+' 次':'　·　用血包 '+g.stats.medUsed+' 个'));
  $('again').innerHTML=ic('refresh')+(won?'再来一局':g.checkpoint?'从检查点重试':'重新开始')
}

;
// Portrait paintings are the selection view. Allocate a character renderer
// only when the player opens the interactive motion study.
let rosterView=null,owner=0;
const pairOf=id=>prefs[crewKey[id]];
const buildsOf=id=>prefs[buildKey[id]];
const gearOf=id=>pairOf(id).map(i=>({i,mods:i<0?[0,0,0]:[...buildsOf(id)[i]]}));
function portrait(el,id){
  el.style.backgroundImage='url("'+ART[['roy-user-views','liu-views','jiu-views','yun-views','op-yue'][id]]+'")';
  el.classList.toggle('liu',id!==0);el.classList.toggle('yue',id===MEDIC)
}
const opArt=['roy','liu','jiu','yun','yue'].map(id=>ART['op-'+id]);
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
    const i=prefs.lead,op=this.members[i],m=this.list[i];
    // Frame the shorter medic between the top row and the action strip,
    // leaving room for the visor as she turns on small landscape phones.
    const zoom=this.zoomed,medic=op.hero===MEDIC;
    const v=zoom?(medic?Math.max(.673,.84/aspect):Math.max(.894,.97/aspect)):Math.max(1.69,1.8/aspect);
    Object.assign(cam,{left:-v*aspect,right:v*aspect,top:v,bottom:-v});
    const center=zoom?(medic?1.69+clamp((223-height)*.00291,0,.206):1.883):1.24;
    cam.position.set(0,center+(zoom?.91:1.79),11);cam.lookAt(0,center,0);cam.updateProjectionMatrix();
    m.root.visible=true;
    const t=(now-this.origin)*.001,w=op.w,act=this.act;
    op.p.a=(medic?1.203:.832)-this.yaw[i];op.p.heading=op.p.a;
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
    op.injector=op.hero===MEDIC&&act===5;
    const span=act===6?.85:.41,cycle=t%1.6;
    op.aidPose=op.hero===MEDIC&&act>4&&cycle<span?{self:act===6,remaining:span-cycle,duration:span}:null;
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
let branchFilter='';
function filterRoster(value=''){
  const tabs=$('branches'),bar=$('crewBar');
  if(!tabs.children.length){
    const icons={侦察:'radar',突击:'chevrons-right',工程:'tool',医疗:'first-aid-kit'};
    for(const branch of ['',...new Set(CREW.map(u=>u.branch))]){
      const b=document.createElement('button');
      b.dataset.branch=branch;
      b.innerHTML=(branch?ic(icons[branch]||'user'):'')+(branch||'全部');
      b.setAttribute('aria-controls','crewBar');tabs.appendChild(b)
    }
  }
  branchFilter=value;
  for(const tab of tabs.children)tab.setAttribute('aria-pressed',String(tab.dataset.branch===value));
  bar.classList.toggle('filtered',!!value);
  for(const b of bar.children){
    const u=CREW[+b.dataset.hero];
    b.hidden=!!value&&u.branch!==value;
    b.querySelector('em').textContent=value?u.skill:''
  }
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
      b.innerHTML='<i class="portrait"><i class="avatar"></i></i><b>'+u.name+'<small></small></b><em></em>';
      portrait(b.querySelector('.avatar'),who);grid.appendChild(b)
    }
    const active=id===who,partner=!prefs.solo&&prefs.team[1-lead]===who;
    b.className=active?'active':partner?'partner':'';
    b.setAttribute('aria-pressed',String(active||partner));
    b.setAttribute('aria-label',u.name+' · '+u.role+' · '+(active?'当前首发':partner?'设为首发':'换下'+hero.name));
    b.querySelector('small').textContent=active?(prefs.solo?'出战':'首发'):partner?'跟随':'换上'
  }
  filterRoster(branchFilter);
  for(const b of $('demoActions').children)if(+b.dataset.act>4)b.hidden=id!==MEDIC;
  if(rosterView.act>4&&id!==MEDIC){
    rosterView.act=0;
    for(const b of $('demoActions').children)b.classList.toggle('chosen',b.dataset.act==='0')
  }
  write('leadName',hero.name);write('leadRole',hero.role);
  $('leadIcon').innerHTML=ic(hero.icon);
  $('passIcon').innerHTML=ic(hero.trait);
  $('activeName').innerHTML=hero.skill+'<small>主动 · '+hero.cd+' 秒</small>';
  $('passName').innerHTML=hero.passive+'<small>被动</small>';
  write('activeText',hero.intro);write('passText',hero.perk);
  ensureBench();
  const canEquip=armory.guns.some(k=>!ARMS[k].pistol);
  const empty=pairOf(id)[0]<0?'<span class="primarySpace"><svg viewBox="0 0 24 24" class="ico" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>'+(canEquip?'配备主武器':'主武器待购')+'</span>':'';
  $('weaponsList').innerHTML=empty+gearOf(id).filter(w=>w.i>=0).map(w=>'<span><img alt="" src="'+bench.thumb(w.i,w.mods)+'">'+label(w.i)+(ARMS[w.i].pistol?' ∞':'')+'</span>').join('')+'<span>'+ic(id?'sword':'axe')+hero.melee+'</span>';
  rosterView.sync()
}
// Preserve the selected party if loading a preview is interrupted. In
// poster mode there is no mesh request, even when swapping the lead.
function readyForInspect(hero){
  return !!actors.heads[actorIndex(hero)]&&(hero!==0||!!actors.heads[4])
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
  flow.back='home';branchFilter='';state('squad');
  owner=prefs.team[prefs.lead];
  try{
    if(!rosterView)rosterView=new Lineup();
    rosterView.yaw=[0,0];actorMode(false,false);updateRoster()
  }catch(err){fail(err)}
}
function kitPicker(i){
  if(flow.back==='pause')return;
  owner=i;chosen=pairOf(owner).find(k=>k>=0);inventory()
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
  },
  '04-win':{
    title:'它挑了个好位置',desc:'机舱里两个人靠着肩。肉小圆从 ROY 怀里探过去，把下巴搁在玥的手心。',extra:'肉小圆',
    marks:[[.328,.369],[.699,.413],[.501,.57]],
    talk:[
      [0,'刚才抱它上来的人，好像是我吧？','嘘。手借我靠一下，它睡着了。'],
      [0,'靠着吧。我这边肩膀还空着。','嗯。那你也歇一会儿。'],
      [4,'手伸出来，还有一处没看。','你怎么连袖子底下都看得见？'],
      [0,'肉小圆，回头看看我。','别叫了。它连耳朵都懒得动。']
    ]
  },
  '04-loss':{
    title:'留一半给你',desc:'雨棚下，ROY 把外套拢到玥的肩上。肉小圆钻进她怀里，贴着她的膝盖。',extra:'肉小圆',
    marks:[[.35,.288],[.643,.434],[.573,.683]],
    talk:[
      [0,'往我这边靠，风口在你那儿。','你也进来。挤挤，够咱仨。'],
      [0,'雨小点，我再去给他们打信号。','等我换副手套。一起。'],
      [4,'你肩膀全湿了。','那边没湿就好。'],
      [4,'它刚才还在发抖。','听见你说话就安静了。']
    ]
  },
  '14-win':{
    title:'小伤也要处理',desc:'刘锅弯起胳膊给玥检查，她用戴手套的指尖仔细压平创可贴的边角。',extra:'创可贴',
    marks:[[.282,.394],[.733,.443],[.484,.691]],
    talk:[
      [1,'这点小口子，我都忘了。','我没忘。胳膊抬一下。'],
      [1,'下次我先检查完，再来找你。','行。上次你也是这么说的。'],
      [4,'动一下，绷不绷？','正好。你这手艺可真稳。'],
      [4,'别动，还差一个角。','收到。现在听你的。']
    ]
  },
  '14-loss':{
    title:'先听完这句话',desc:'刘锅侧耳听着雨中断断续续的电台，玥趁这几秒包好他受伤的手臂。',extra:'电台',
    marks:[[.324,.33],[.708,.414],[.197,.324]],
    talk:[
      [1,'接应机折返了。我们得换地方。','给我三秒。绷带马上就好。'],
      [1,'你走前面，我还能守住路口。','别逞强。下一段我来。'],
      [4,'手指还能动吗？','能。刚好按得住通话键。'],
      [1,'听到了吗？有人在报方位。','重复一遍。我记。']
    ]
  },
  '24-win':{
    title:'盾也挂个号',desc:'九锅的盾挨了数不清的撞击，玥郑重地给它贴了一对交叉的创可贴。',extra:'重盾',
    marks:[[.31,.36],[.762,.405],[.554,.713]],
    talk:[
      [2,'大夫，它这伤还有救吗？','有。先休息一晚，别再拿它撞门。'],
      [2,'我是不是也能领一张？','手给我。你这个是真得贴。'],
      [4,'盾检查完了。下一个，九锅。','到！能不能也给我贴个十字？'],
      [2,'这一下，是在警局替咱们挡的。','嗯，我记得。它也辛苦了。']
    ]
  },
  '24-loss':{
    title:'干燥的一小块',desc:'九锅把重盾举过两个人头顶。玥抱紧药箱，检查搭扣有没有进水。',extra:'药箱',
    marks:[[.349,.349],[.645,.503],[.638,.8]],
    talk:[
      [2,'再往里来点。药箱没淋着吧？','箱子没事。你那边都漏雨了。'],
      [2,'胳膊有点酸，替我数十下。','好。慢一点，咱们轮着撑。'],
      [4,'那边有屋檐。看见了吗？','看见了。跟着盾走。'],
      [4,'封条还在，里头是干的。','那就好，下一趟还能救人。']
    ]
  },
  '34-win':{
    title:'顺手擦一下',desc:'云云把机械蛛托到玥面前，她抽出一张干净的擦拭巾，轻轻擦掉镜头上的盐渍。',extra:'机械蛛',
    marks:[[.304,.361],[.76,.472],[.486,.65]],
    talk:[
      [3,'难怪它一路都在报大雾。','镜头上这层盐，够你炒盘菜了。'],
      [3,'我还以为得换个镜头。','省下来的钱记得买擦镜纸。'],
      [4,'别拿衣角擦，刚换的镜片。','知道了。它现在比我还讲究。'],
      [3,'它在冲你眨眼。','看清了？那就好。']
    ]
  },
  '34-loss':{
    title:'一点蓝光',desc:'码头的雨越来越大。玥展开纱布挡住水滴，云云正在等机械蛛传回回音。',extra:'机械蛛',
    marks:[[.293,.406],[.747,.409],[.483,.758]],
    talk:[
      [3,'它还在发信号。','我挡着雨。你先把坐标发出去。'],
      [3,'怕就怕它撑不到下一次回应。','还有一会儿。看，它又亮了。'],
      [4,'这块给它。下一块你自己留着。','好，我把电源口裹住。'],
      [3,'蓝灯还亮着，别拔电。','我知道。再等一个周期。']
    ]
  },
  '4-win':{
    title:'刚好剩一张',desc:'接应机飞离灯塔，玥拉好了急救包，举起一张没用上的创可贴。',extra:'创可贴',other:'药包',reply:'行动记录',
    marks:[[.575,.315],[.321,.406],[.567,.883]],
    talk:[
      [4,'人都齐了。嗯，刚好剩一张。','她这才松开一直攥紧的背带。'],
      [4,'现在可以放心眨眼了。','灯塔在她身后慢慢变小。'],
      [4,'用不上最好。','她把它放进最容易摸到的侧袋。'],
      [4,'回去先洗手，再把这包重新补满。','拉链合上，两只扣头轻轻碰了一下。']
    ]
  },
  '4-loss':{
    title:'还留着一张',desc:'雨棚外的接应机渐渐飞远。玥蹲在空药箱旁，检查最后一张创可贴的包装。',extra:'创可贴',other:'电台',reply:'行动记录',
    marks:[[.489,.326],[.383,.513],[.099,.61]],
    talk:[
      [4,'刚才那一遍呼叫，再放一次。','电台的黄灯还亮着。'],
      [4,'深呼吸。先把手稳住。','她抹掉帽檐的水，重新清点药箱。'],
      [4,'封口没破。还能用。','她把这张单独收进了胸前的防水袋。'],
      [4,'这里是玥，收到请回话。','长长的杂音里，传来一声短促的电流声。']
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
let pendingAim=null,meleeTouch=null,skillStick=null,partnerPress=null;
// Ownership stays with the pointer that started on the teammate strip.
// Moving away cancels permanently for this contact, even on re-entry.
function movedOffPartner(e){
  const q=partnerPress,p=xy(e);
  return hyp(p.x-q.x,p.y-q.y)>q.slop||
    p.x<q.box.x||p.x>q.box.x+q.box.w||p.y<q.box.y||p.y>q.box.y+q.box.h
}
function tapPartner(){
  if(!game.swapLeader())return;
  clearTreatment();cancelSkill();meleeTouch=null
}
// Hold starts on an intentional press, not on the movement stick. A
// directed stroke commits only on release. A drag that returns to the
// centre cancels, so a half-finished aim cannot become a self injection.
let treatment=null;
function clearTreatment(){
  if(!treatment)return;
  const t=treatment;treatment=null;
  t.op.mission.support.clinic.clearAim();
  if(t.pad&&t.pad.id===t.id)drop(t.pad);
  pendingAim=null;mouse.down=mouse.tap=false
}
function pressTreatment(kind,id,at=null,pad=null){
  const op=game.actor;
  if(treatment||skillStick||op.hero!==MEDIC||!game.support.clinic.available())return;
  if(pads[1].id!==null&&!pad)drop(pads[1]);
  pendingAim=null;mouse.down=mouse.tap=mouse.aim=false;
  treatment={op,kind,id,at,pad,start:performance.now(),time:game.time,angle:null,cancel:false,directed:false,done:false};
  if(at&&kind!=='skill')moveTreatment(at)
}
function moveTreatment(pt){
  const t=treatment;if(!t||t.done)return;
  if(t.kind==='skill'){
    t.cancel=hyp(pt.x-t.at.x,pt.y-t.at.y)>Math.max(26,layout.s*59);
    return
  }
  if(t.pad){
    const a=t.pad;
    setStick(a,pt);pendingAim=null;
    if(a.n>.31){
      t.directed=true;t.cancel=false;t.angle=Math.atan2(a.y/view.sin,a.x)-view.yaw
    }else if(t.directed){t.cancel=true;t.angle=null}
  }else if(t.kind==='mouse'){
    // Holding a click self-treats. A quick click near a patient picks
    // them precisely, while an un-aimed tap uses the normal snap.
    t.angle=view.mouseAngle(pt.x,pt.y,game.p);
    if(hyp(pt.x-t.at.x,pt.y-t.at.y)>10)t.directed=true
  }
  if(!t.cancel)game.support.clinic.aim(t.angle)
}
function holdProgress(){
  const t=treatment;
  if(!t||t.directed||t.cancel||t.done)return 0;
  return Math.min(1,Math.max(game.time-t.time,(performance.now()-t.start)/1000)/MEDKIT.hold)
}
function holdTreatment(){
  const t=treatment;
  if(!t||t.done)return;
  if(flow.state!=='play'||game.actor!==t.op||!onFoot(t.op.p)||!game.support.clinic.available()||t.kind!=='skill'&&!t.op.injector){
    clearTreatment();return
  }
  if(holdProgress()>=1){
    t.done=true;
    game.pulse({self:true})
  }
}
function releaseTreatment(id,ok=true,pt=null){
  const t=treatment;
  if(!t||t.id!==id)return false;
  if(ok&&flow.state==='play'&&t.op===game.actor){
    if(pt)moveTreatment(pt);
    holdTreatment();
    if(treatment&&!t.done&&!t.cancel){
      if(t.kind==='skill')game.pulse();
      else game.support.clinic.release(t.angle)
    }
  }
  clearTreatment();return true
}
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
  // A wider touch target should not require a much longer thumb stroke.
  const b=logicalRect(a.el);a.r=b.w*(frame.classList.contains('touch') ? .27 : .329);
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
  partnerPress=null;clearTreatment();cancelSkill();for(const a of pads)drop(a);
  mouse.aim=mouse.down=mouse.tap=false;pendingAim=null;meleeTouch=null;keys.clear()
}
function startSearch(item){
  const ok=game.rummage(item);
  if(!ok)return;
  clearTreatment();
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
  if(b?.id==='partner'){
    action(e,()=>{
      if(partnerPress||game.solo)return;
      const box=logicalRect(b);
      partnerPress={...p,box,id:e.pointerId,op:game.actor,slop:clamp(box.h*.26,10,16)};
      $('arena').setPointerCapture(e.pointerId)
    });return
  }
  if(b&&b.id==='pulse'&&game.actor.hero===MEDIC){
    action(e,()=>{
      pressTreatment('skill',e.pointerId,p);
      if(treatment?.id===e.pointerId)$('arena').setPointerCapture(e.pointerId)
    });return
  }
  if(b){
    if(treatment)clearTreatment();
    if(b.id==='melee')action(e,()=>{meleeTouch=e.pointerId;$('arena').setPointerCapture(e.pointerId);game.strike()});
    if(b.id==='search')action(e,()=>startSearch());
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
  if(stick!==pads[0]&&(game.actor.injector||treatment)&&
     (stick===pads[1]||e.pointerType==='mouse'||p.x>=layout.w*.5)){
    e.preventDefault();
    if(treatment||skillStick)return;
    if(e.pointerType==='mouse'&&!stick){
      pressTreatment('mouse',e.pointerId,p);
      $('arena').setPointerCapture(e.pointerId)
    }else if(pads[1].id===null){
      grab(pads[1],p,e,!!stick);pressTreatment('pad',e.pointerId,p,pads[1])
    }
    return
  }
  if(stick){grab(stick,p,e,true);return}
  if(!game.search){
    for(const {item,l,r,t,b} of effects.signs){
      if(!item?.life||p.x<l-4||p.x>r+4||p.y<t-6||p.y>b+6||!view.caseVisible(item))continue;
      action(e,()=>game.inReach(item)||game.canWalkTo(item)?startSearch(item):game.say('靠近'+item.name+'再操作',1.36));
      return
    }
    for(const item of [...game.incidents.objects,...game.pickups]){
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
  if(partnerPress?.id===e.pointerId){
    e.preventDefault();
    if(movedOffPartner(e))partnerPress=null;
    return
  }
  if(treatment?.id===e.pointerId){e.preventDefault();moveTreatment(p);return}
  if(skillStick?.id===e.pointerId){e.preventDefault();aimSkill(p);return}
  if(pad){e.preventDefault();setStick(pad,p)}
  else if(e.pointerType==='mouse'&&pads[1].id===null&&(mouse.down||(!e.target.closest('button')&&!e.target.closest('.joystick')))){
    mouse.x=p.x;mouse.y=p.y;mouse.aim=true
  }
},{passive:false});
function release(e){
  if(partnerPress?.id===e.pointerId){
    const commit=e.type==='pointerup'&&flow.state==='play'&&partnerPress.op===game.actor&&!movedOffPartner(e);
    partnerPress=null;
    if(commit)tapPartner();
    return
  }
  if(releaseTreatment(e.pointerId,e.type==='pointerup',xy(e)))return;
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
// A swap is already resolved by pointerup. If the arena becomes inert
// mid-contact Chrome can retarget its synthetic click to the pause sheet.
$('partner').addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{
  if(flow.state==='log'&&$('radioEntries').contains(e.target))return;
  if(e.cancelable)e.preventDefault()
},{passive:false});
document.addEventListener('keydown',e=>{
  const k=e.code;
  if(e.metaKey||e.ctrlKey||e.altKey)return;
  if(flow.state==='intro'){
    if(k==='Escape'||k==='Space'||k==='Enter'&&!document.activeElement.matches('button')){
      e.preventDefault();
      if(!e.repeat)(k==='Space'?arrivalPlayer?.toggle():arrivalPlayer?.finish())
    }
    return
  }
  if(quote){
    if(k==='Escape'){e.preventDefault();closePurchase()}
    return
  }
  if(flow.state==='tune'){
    if(k==='Escape'&&!e.repeat){e.preventDefault();game.field.choose(0)}
    return
  }
  if(flow.state==='end'&&!$('prize').hidden){
    if(k==='Escape'){e.preventDefault();closePrize()}
    return
  }
  if(flow.state==='log'){
    if(k==='Escape'||k==='KeyP'){e.preventDefault();closeLog()}
    const list=$('radioEntries'),page=list.clientHeight*.84;
    const shift={Home:-list.scrollHeight,End:list.scrollHeight,ArrowUp:-42,ArrowDown:42,PageUp:-page,PageDown:page}[k];
    if(shift){e.preventDefault();list.scrollTop+=shift}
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
  if(k==='Space'){
    if(game.actor.hero===MEDIC)pressTreatment('skill',k);
    else game.pulse()
  }
  if(game.actor.injector&&k.startsWith('Arrow')&&!treatment){
    const x=Number(keys.has('ArrowRight'))-Number(keys.has('ArrowLeft'));
    const y=Number(keys.has('ArrowDown'))-Number(keys.has('ArrowUp'));
    if(x||y)game.support.clinic.release(Math.atan2(y/view.sin,x)-view.yaw)
  }
  if(k==='KeyE')startSearch();
  if(!skillStick&&(k==='KeyG'||k==='KeyT'))game.encounters.release(k==='KeyG'?0:1);
  if(k==='KeyF')tapPartner();
  if(k==='KeyV')game.strike();
  if(k==='KeyC')lensMode();
  if(k==='KeyR')game.reload();
  if(k==='KeyQ'||k==='Digit1'||k==='Digit2')game.change(k==='KeyQ'?1-game.slot:Number(k.slice(-1))-1);
});
document.addEventListener('keyup',e=>{keys.delete(e.code);if(e.code==='Space')releaseTreatment(e.code)});
function sampleInput(){
  holdTreatment();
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
  if(treatment||game.actor.injector||game.actor.aidPose){
    o.aim=null;o.fire=false
  }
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
  tap('branches',e=>{const b=e.target.closest('[data-branch]');if(b)filterRoster(b.dataset.branch===branchFilter?'':b.dataset.branch)});
  tap('crewBar',e=>{const b=e.target.closest('[data-hero]');if(b)selectCrew(+b.dataset.hero)});
  tap('turnActor',()=>actorTurn(!rosterView.turning));
  tap('otherActor',()=>pickLead(1-prefs.lead));
  tap('demoActions',e=>{const b=e.target.closest('[data-act]');if(b)demoPose(+b.dataset.act)});
  tap('editTeam',()=>openPanel('gear'));
  tap('kitOwner',e=>{const b=e.target.closest('[data-owner]');if(b)kitPicker(+b.dataset.owner)});
  tap('homeFunds',()=>openPanel('gear'));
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
  // Full-screen WebViews can continue to cancel native pan after a screen
  // rotation. Keep a local gesture anchor as well as the native scroller.
  let dragLog=null,touchLog=null,coast=0;
  const entries=$('radioEntries');
  const anchor=e=>{
    cancelAnimationFrame(coast);
    return {top:entries.scrollTop,y:xy(e).y,time:performance.now(),speed:0}
  };
  const scroll=(from,e)=>{entries.scrollTop=from.top+from.y-xy(e).y};
  entries.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    if(e.pointerType==='mouse'&&xy(e).x-logicalRect(entries).x>=entries.clientWidth)return;
    dragLog={id:e.pointerId,...anchor(e)};
    if(entries.hasPointerCapture&&!entries.hasPointerCapture(e.pointerId))entries.setPointerCapture(e.pointerId)
  });
  entries.addEventListener('pointermove',e=>{
    if(dragLog?.id===e.pointerId&&!touchLog)scroll(dragLog,e)
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])entries.addEventListener(type,e=>{
    if(dragLog?.id===e.pointerId)dragLog=null
  });
  entries.addEventListener('touchstart',e=>{
    touchLog=e.touches.length===1?anchor(e.touches[0]):null
  },{passive:true});
  entries.addEventListener('touchmove',e=>{
    if(!touchLog||e.touches.length!==1)return;
    // If the browser took over the gesture, don't apply the delta twice.
    if(!layout.rotated&&!e.cancelable&&touchLog.manual!==true)return;
    if(e.cancelable)e.preventDefault();
    const now=performance.now(),last=entries.scrollTop;
    scroll(touchLog,e.touches[0]);
    touchLog.manual=true;
    touchLog.speed=.45*touchLog.speed+.55*(entries.scrollTop-last)/Math.max(12,now-touchLog.time);
    touchLog.time=now
  },{passive:false});
  entries.addEventListener('touchend',e=>{
    const a=touchLog;touchLog=null;
    if(!a||!e.changedTouches.length)return;
    if(!a.manual){
      if(entries.scrollTop===a.top)scroll(a,e.changedTouches[0]);
      return
    }
    if(performance.now()-a.time>100||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let speed=clamp(a.speed,-1.35,1.35),last=performance.now(),position=entries.scrollTop;
    const glide=now=>{
      if(flow.state!=='log'||Math.abs(entries.scrollTop-position)>1||Math.abs(speed)<.045)return;
      const dt=clamp(now-last,1,40);last=now;
      position+=speed*dt;speed*=Math.exp(-dt/160);entries.scrollTop=position;
      coast=requestAnimationFrame(glide)
    };
    coast=requestAnimationFrame(glide)
  });
  entries.addEventListener('touchcancel',()=>{touchLog=null});
  entries.addEventListener('wheel',e=>{
    if(!layout.rotated||e.ctrlKey)return;
    e.preventDefault();
    entries.scrollTop+=(e.deltaY||-e.deltaX)*(e.deltaMode===1?18:e.deltaMode===2?entries.clientHeight:1)
  },{passive:false});
  entries.addEventListener('scroll',updateLogNav,{passive:true});
  tap('logFirst',()=>{cancelAnimationFrame(coast);entries.scrollTop=0});
  tap('logLast',()=>{cancelAnimationFrame(coast);entries.scrollTop=entries.scrollHeight});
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
  tap('fieldTune',e=>{
    const b=e.target.closest('[data-tune]');if(b)game?.field?.choose(+b.dataset.tune)
  });
  tap('endHome',home);tap('endGuns',openPrize);
  tap('prizeList',e=>{
    const b=e.target.closest('[data-prize]');if(!b)return;
    for(const item of $('prizeList').children)item.setAttribute('aria-pressed',item===b);
    $('prizeConfirm').disabled=false
  });
  tap('prizeLater',closePrize);tap('prizeConfirm',keepPrize);
  tap('inventory',e=>{const b=e.target.closest('[data-pick]');if(b){chosen=Number(b.dataset.pick);inventory()}});
  tap('attachments',e=>{const b=e.target.closest('[data-part]');if(b&&!b.disabled)selectAttachment(+b.dataset.part,+b.dataset.mod)});
  tap('buyAccept',confirmPurchase);tap('buyCancel',closePurchase);
  tap('loadout',e=>{const b=e.target.closest('[data-slot]');if(b)chooseSlot(+b.dataset.slot)});
  tap('options',e=>{
    const key=e.target.closest('button')?.dataset.pref;if(!key)return;
    prefs[key]=['quality','light','score'].includes(key)?(prefs[key]+1)%3:!prefs[key];
    persist();optionsHUD();if(key==='quality'||key==='light')resize()
  });
  document.querySelectorAll('.back').forEach(b=>b.onclick=back);
  document.querySelectorAll('.fullscreen').forEach(b=>b.onclick=toggleFull);
  // Touch controls can consume events before a click is generated.
  const unlockSound=e=>{if(!e.repeat)sfx.recover(true)};
  for(const event of ['pointerdown','touchend','keydown','click'])document.addEventListener(event,unlockSound,{capture:true,passive:true});
  $('wakeMusic').onclick=()=>sfx.prepareMenu();
  document.querySelectorAll('.music').forEach(b=>b.onclick=()=>{
    prefs.sound=!prefs.sound;sfx.mute(!prefs.sound);
    if(prefs.sound){sfx.prepareMenu();sfx.play('pick',1.12,.47)}
    toolLabels();persist()
  });
  ['pulse','reload','primary','secondary','melee','partner'].forEach((id,i)=>tap(id,e=>{
    if(e.detail===0&&flow.state==='play'){if(i===0)game.pulse();else if(i===1)game.reload();else if(i===4)game.strike();else if(i===5){if(!e.pointerType)tapPartner()}else game.change(i-2)}
  }));
  window.addEventListener('blur',()=>{resetInput();if(flow.state==='play')pauseGame()});
  const hideGame=()=>{resetInput();if(flow.state==='play')pauseGame();sfx.background()};
  const restoreSound=()=>sfx.recover();
  document.addEventListener('visibilitychange',()=>document.hidden?hideGame():restoreSound());
  window.addEventListener('pagehide',hideGame);
  window.addEventListener('pageshow',restoreSound);
  window.addEventListener('focus',restoreSound);
  window.addEventListener('resize',resize);
  for(const type of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(type,()=>{resize();toolLabels()})
}

;
const operation={channel:'harbor',title:'封关之夜',line:'丧尸清道夫，准许登岛。完成任务，活着回来！'};
// Radio beats live on the mission clock and never affect movement, the
// simulation seed or task completion. Only the current exchange can play
// live. Older lines remain in the log even if a fight shut the radio out.
const CHANNEL={
  harbor:{
    embark:['肉小圆，听！海上还有人。','船长，再撑一会儿。','没灯就得撞礁，得赶紧。','岸台断了，得从货场接线。','药箱齐了。先给海上的人点灯。'],
    answer:['肉小圆，你也看见了？','两下。他们看到灯了。','行，这趟没白来。','收到灯号，两短。','两短，间隔一样。是回信。'],
    return:['等着，我们去找你。','别出声，等我们。','收到了，先把门堵上。','信号断在医院那边。','听得见吗？别碰伤口，我们就到。'],
    chart:['肉小圆，来，闻闻这条相机带。','拘留室……他还活着。','警察把人带走，没收相机？','签字的警员也来过急诊。','这张留观单背面有拘留记录。'],
    shadows:['肉小圆在往后退。','听，有铁链在地上拖。','那动静……像船锚。','值班室的灯在闪。','先离门口远点。地上有拖痕。'],
    clear:['菜菜，跟着肉小圆。','你护好相机，我断后。','靠着我走，我的盾还扛得住。','存储卡先收好，别沾水。','菜菜，别踩碎玻璃。跟着我走。'],
    rescued:'菜菜和影像已接回。末班船平安靠岸。'
  }
};
class FieldRadio{
  constructor(g,story){
    this.script=CHANNEL[story.channel];this.pending=[];this.current=null;this.remaining=0;
    this.last=0;this.until=0;this.entries=[];this.notices=[];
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
    this.entries.push(line);if(live)this.pending.push(line);return line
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
      case 'exchange':{
        const line=this.add(g,e.scene,e.who,e.words,false);
        // The key lead must reach a player even under sustained fire.
        // The short subtitle is independent of the quiet-time dialogue.
        this.notices.push({line,life:clamp(1.35+e.words.length*.103,2.5,3.42),urgent:e.priority});
        break
      }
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
        this.add(g,e.scene,'菜菜','相机没坏。那一口，全拍下来了。');
        this.speak(g,e.scene,'clear');
        this.add(g,e.scene,'椰子号','护送摄影师到停机坪。',false);break;
      case 'flash':
        this.add(g,'护送','菜菜','闪光灯争取了几秒，快走！',false);break;
      case 'end':
        this.cut(g);this.notices.length=0;
        if(e.won){
          this.add(g,'撤离','菜菜','病人下艇、警员被咬、回局发病的时间都对上了。照片交给你们。',false);
          this.add(g,'撤离','船长','最后一个乘客下船了。谢谢你们。',false)
        }
        this.add(g,e.won?'撤离':'失联','指挥部',e.won?this.script.rescued:this.loss(g),false);break
    }
    if(g.checkpoint&&['opened','record','anchorDown','armed'].includes(e.type))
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
  read(g,free,canInform=free){
    const dt=Math.max(0,Math.min(.2,g.time-this.last));this.last=g.time;
    if(g.stage===2&&!this.shadow&&g.leg===1&&g.p.x>208&&!g.room){
      this.shadow=true;
      this.speak(g,'海港警察局','shadows',true)
    }
    while(this.notices.length&&(this.notices[0].life<=0||this.notices[0].line.stage!==g.stage||
      !this.notices[0].urgent&&g.incidents.hasKey))this.notices.shift();
    const notice=this.notices[0];
    if(notice&&canInform&&(notice.urgent||!g.anchor?.nearby)){
      notice.life-=dt;this.until=Math.max(this.until,g.time+.71);
      return notice.line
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
  const line=g.radio?.read(g,visible,flow.state==='play'&&$('onboard').hidden&&$('supplyNote').hidden);
  if(line){
    write('voiceName',line.who);write('voiceLine',line.words);
    $('radioLine').classList.toggle('distant',line.who==='海面')
  }
  show('radioLine',!!line)
}
function updateLogNav(){
  if(flow.state!=='log')return;
  const list=$('radioEntries'),max=list.scrollHeight-list.clientHeight;
  show('logNav',max>1);
  if(max<=1)return;
  const top=clamp(list.scrollTop,0,max);
  $('logFirst').disabled=top<=1;
  $('logLast').disabled=top>=max-1;
  write('logProgress',Math.round(100*top/max)+'%')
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
  list.scrollTop=0;list.focus({preventScroll:true});updateLogNav();
  write('logReturnText',flow.back==='end'?'返回结算':'返回暂停')
}
function closeLog(){
  if(flow.state!=='log')return;
  state(flow.back==='end'?'end':'pause')
}

// The offline movie is embedded in the single-file build. The optional web
// build supplies a set of same-origin parts fetched only at deployment.
const arrivalMedia=["/lidao-assets/arrival-0.1c26c2ef670c.bin","/lidao-assets/arrival-1.b64027eabba0.bin","/lidao-assets/arrival-2.308837146e1e.bin","/lidao-assets/arrival-3.80c25e49d7b1.bin","/lidao-assets/arrival-4.ceaa8f01d8b3.bin","/lidao-assets/arrival-5.624dada868b6.bin","/lidao-assets/arrival-6.cb767f8425ef.bin","/lidao-assets/arrival-7.109ef03f9fa5.bin","/lidao-assets/arrival-8.371740162d3e.bin","/lidao-assets/arrival-9.4b29ab78939d.bin","/lidao-assets/arrival-10.4a84283322b8.bin","/lidao-assets/arrival-11.773ddd53d1bd.bin","/lidao-assets/arrival-12.97be079a9221.bin","/lidao-assets/arrival-13.a830bc2c9f93.bin","/lidao-assets/arrival-14.75b15d76ba42.bin","/lidao-assets/arrival-15.26f12220aed5.bin","/lidao-assets/arrival-16.9e142521b29d.bin","/lidao-assets/arrival-17.5613fb61e2c9.bin"];
const arrivalLines=[
  [.10,1.98,'丧尸清道夫，准许登岛。'],
  [2.50,4.29,'感染扩散，全岛封锁。'],
  [4.48,6.03,'末班船被困礁外。'],
  [6.47,7.69,'先去骑楼老街，'],
  [7.80,9.87,'点亮灯塔，给船引航。'],
  [10.10,12.19,'再到南港货场，接通电台。'],
  [12.63,13.64,'完成任务，'],
  [14.01,15.43,'活着回来！']
];
let arrivalPlayer=null;
function localMovie(encoded){
  // Decode in bounded chunks, including on WebKit versions without fromBase64.
  if(Uint8Array.fromBase64)return [Uint8Array.fromBase64(encoded)];
  const parts=[];
  for(let i=0;i<encoded.length;i+=262144){
    const binary=atob(encoded.slice(i,i+262144)),bytes=new Uint8Array(binary.length);
    for(let n=0;n<bytes.length;n++)bytes[n]=binary.charCodeAt(n);
    parts.push(bytes)
  }
  return parts
}
function playArrival(){
  if(!arrivalMedia)return null;
  return new Promise(resolve=>{
    state('intro');show('arrival');show('arrivalWait');show('arrivalCaption',false);show('arrivalResume',false);
    const video=document.createElement('video'),sound=$('arrivalSound'),screen=$('arrivalScreen'),resume=$('arrivalResume');
    const request=new AbortController();
    let done=false,url='',timeout=0,raf=0,ready=false;
    const watch=()=>{clearTimeout(timeout);if(!document.hidden&&!done)timeout=setTimeout(finish,10000)};
    function finish(){
      if(done)return;
      done=true;arrivalPlayer=null;
      clearTimeout(timeout);cancelAnimationFrame(raf);request.abort();
      document.removeEventListener('visibilitychange',background);
      video.onpause=video.onplaying=video.ontimeupdate=video.onended=video.onerror=null;
      sound.onclick=$('arrivalSkip').onclick=$('arrivalResume').onclick=screen.onclick=null;
      video.pause();video.removeAttribute('src');video.load();video.remove();
      if(url)URL.revokeObjectURL(url);
      show('arrival',false);show('arrivalCaption',false);
      if(flow.state==='intro')state('loading');
      resolve()
    }
    function muted(v){
      video.muted=v;
      sound.innerHTML=ic(v?'volume-off':'volume');
      sound.setAttribute('aria-label',v?'开启简报声音':'静音');
      sound.setAttribute('aria-pressed',String(v))
    }
    function paused(locked=false){
      if(done||video.ended)return;
      const needsSound=locked===true&&!video.muted;
      resume.classList.toggle('audioBlocked',needsSound);
      resume.innerHTML=needsSound?ic('volume')+'点按有声播放':ic('player-play');
      resume.setAttribute('aria-label',needsSound?'点按有声播放':'继续播放');
      clearTimeout(timeout);show('arrivalWait',false);show('arrivalResume')
    }
    function play(){
      if(done||!url)return;
      if(document.hidden)return paused();
      watch();
      video.play()?.catch(error=>{
        if(done)return;
        // A rejected play request is not consent to silence the briefing.
        // Let the next real gesture start the original mix from frame one.
        if(error.name==='NotAllowedError'||error.name==='AbortError')paused(error.name==='NotAllowedError');
        else finish()
      })
    }
    function toggle(){if(video.paused)play();else video.pause()}
    function background(){
      if(document.hidden){
        clearTimeout(timeout);
        if(url){video.pause();paused()}
      }else if(!url||!video.paused)watch()
    }
    function subtitle(){
      if(done)return;
      const t=video.currentTime,line=arrivalLines.find(([a,b])=>t>=a&&t<b);
      if(line)write('arrivalCaption',line[2]);
      show('arrivalCaption',!!line);
      if(!video.paused)raf=requestAnimationFrame(subtitle)
    }
    function start(bytes){
      if(done)return;
      url=URL.createObjectURL(new Blob(bytes,{type:'video/mp4'}));
      video.src=url;play()
    }
    arrivalPlayer={finish,toggle};
    screen.appendChild(video);
    video.playsInline=true;video.setAttribute('webkit-playsinline','');
    video.disablePictureInPicture=true;video.disableRemotePlayback=true;
    video.onended=video.onerror=finish;
    video.onplaying=()=>{
      if(document.hidden){background();return}
      ready=true;show('arrivalWait',false);show('arrivalResume',false);
      watch();cancelAnimationFrame(raf);subtitle()
    };
    video.ontimeupdate=()=>{if(!video.paused)watch()};
    video.onpause=paused;
    muted(!prefs.sound);sound.onclick=()=>{muted(!video.muted);if(video.paused)play()};
    $('arrivalSkip').onclick=finish;$('arrivalResume').onclick=play;
    screen.onclick=()=>{if(ready||!resume.hidden)toggle()};
    document.addEventListener('visibilitychange',background);
    watch();
    try{
      if(typeof arrivalMedia==='string')start(localMovie(arrivalMedia));
      else Promise.all(arrivalMedia.map(async path=>{
        const response=await fetch(path,{signal:request.signal,credentials:'same-origin'});
        if(!response.ok)throw Error('开场片段未能载入');
        return response.arrayBuffer()
      })).then(start).catch(finish)
    }catch{finish()}
  })
}

const layout={w:0,h:0,s:1,rotated:false},frame=$('frame');
const flow={state:'home',back:null,retried:false,reset:false,note:0,foundUntil:0,mapAt:0,finish:0,acc:0,last:0};
const sfx=new Sounds(),effects=new Effects();
let game=null,view=null,lastDeploymentSeed=null;
const panels={tune:'fieldTune',log:'fieldLog',home:'home',squad:'squadScreen',gear:'arsenal',map:'mapScreen',guide:'guide',pause:'pauseScreen',end:'result',confirm:'confirm',loading:'loading',error:'error'};
function state(name){
  resetInput();
  if(flow.state==='end'&&name!=='end'&&name!=='log'){memoryShot?.close();memoryShot=null}
  const menu=name==='home'||name==='squad';
  const sameMenu=menu&&(flow.state==='home'||flow.state==='squad');
  if(name!=='play'&&name!=='depart'&&!sameMenu)sfx.stop();
  if(name==='home')refreshArmory();
  flow.state=name;frame.dataset.state=name;flow.acc=0;flow.last=0;
  document.documentElement.classList.toggle('readingLog',name==='log'&&!layout.rotated);
  if(menu)sfx.prepareMenu();
  for(const [k,id] of Object.entries(panels))show(id,k===name||(name==='loading'&&k==='home'));
  show('arena',!!game&&['play','depart','pause','map','end','confirm','tune'].includes(name));
  $('arena').inert=name!=='play';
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
  document.documentElement.classList.toggle('readingLog',flow.state==='log'&&!rotated);
  frame.style.width=w+'px';frame.style.height=h+'px';
  frame.style.transform=rotated?'translateX('+h+'px) rotate(90deg)':'none';
  document.documentElement.style.fontSize=16*s+'px';
  frame.classList.toggle('compact',w/h<1.53);
  frame.style.setProperty('--landW',w+'px');frame.style.setProperty('--landH',h+'px');frame.classList.toggle('shortResult',h<366);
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
  if(flow.state==='log')updateLogNav();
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
  if(flow.state==='loading'||flow.state==='intro')return;
  const fromSquad=flow.state==='squad';
  write('loadingText','正在进入海港');state('loading');sfx.enable();ldAudio(sfx);flow.retried=!!checkpoint;
  // Start media during the deployment gesture. Build the world only after
  // playback, so shaders, game input and the mission clock cannot interrupt it.
  const briefing=fromSquad&&!checkpoint?playArrival():null;
  try{
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    const team=checkpoint?.team??(prefs.solo?[prefs.team[prefs.lead]]:teamOf(prefs.team));
    try{await getPortraits([...team,5],'正在进入海港')}
    catch(err){
      arrivalPlayer?.finish();
      if(!fromSquad)throw err;
      state('squad');updateRoster();
      $('deploy').innerHTML='加载失败，点此重试 '+ic('reload');
      $('deploy').setAttribute('aria-label','小队加载失败，重新出发');
      return
    }
    if(briefing)await briefing;
    const kits=team.map(id=>MissionFittings.loadout(id,checkpoint?.field));
    let seed=Math.floor(100000*Math.random())+1;
    if(!checkpoint){
      if(seed===lastDeploymentSeed)seed=seed%100000+1;
      lastDeploymentSeed=seed
    }
    const g=new Mission(kits[0],0,seed,checkpoint,{lead:prefs.lead,team,kits,mode:prefs.mode});
    frame.classList.toggle('unaccompanied',g.solo);
    frame.classList.toggle('realistic',g.realistic);
    $('mission').setAttribute('aria-label',g.realistic?'查看当前任务和地标线索':'打开行动地图，查看任务路线');
    if(!view)view=new WorldView($('world'),g.realistic);
    view.resize(layout.w,layout.h,devicePixelRatio,prefs.quality);view.start(g);
    g.radio=new FieldRadio(g,operation);
    g.field=new MissionFittings(g,checkpoint?.field);
    game=g;flow.finish=0;flow.mapAt=0;flow.note=0;effects.clear();
    equipHUD();flow.foundUntil=0;show('supplyNote',false);show('toast',false);
    $('onboard').innerHTML=g.actor.hero===MEDIC?(frame.classList.contains('touch')?'<b>点技能</b> 切医疗枪　<b>长按</b> 给自己打针':'<b>空格</b> 切医疗枪　<b>左键</b> 治疗队友　<b>长按空格</b> 自疗'):frame.classList.contains('touch')?'<b>左手</b> 移动　<b>右手</b> 射击　<b>拖动技能</b> 选点':'<b>WASD</b> 移动　 <b>按住左键</b> 射击　 '+(g.solo?'':'<b>F</b> 换人　')+'<b>V</b> 近战';
    enterField();
    preparePhotos(g);
  }catch(err){arrivalPlayer?.finish();fail(err)}
}
function enterField(){
    state('play');renderGame(.016);flow.last=0;if(document.hidden)pauseGame();
    if(flow.state==='play'){sfx.recover();sfx.play('clack',.901,.9)}
}
function home(){game=null;sfx.mission=null;sfx.cues=[];flow.finish=0;flow.back=null;state('home')}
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
  if(quote){closePurchase();return}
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
    refreshArmory();
    chosen=flow.back==='pause'?game.w.i:pairOf(owner).find(i=>i>=0);
    try{inventory()}catch(err){fail(err)}
  }else if(k==='map'){
    showDirections()
  }else if(k==='guide'){
    const solo=game?.solo??prefs.solo;
    write('buddyHelp',solo?'单人倒地即失利。选 ROY 出发时肉小圆同行。':'点左上队友栏换人。靠近救援需 '+RESCUE_SECONDS+' 秒，玥只需 '+MEDKIT.rescue+' 秒。');
    const medic=game?.team.includes(MEDIC)??prefs.team.includes(MEDIC);
    write('skillGuide',medic?'玥点技能切枪，右摇杆松手治疗，长按技能自疗。':'拖动技能选点，按住近战可连击。');
    write('buddyHint',solo?'单人':'换人');write('buddyKey',solo?'':'F');
    write('guideMission',(game?.realistic??(prefs.mode==='realistic')?'写实模式（推荐）点顶部任务看线索，自己找路。到场后进圈停留，离圈暂停。':'简易模式沿金色箭头前进。')+'灯塔修好后接通电台，跟进求救信号。血量降至 60 自动用血包。');
    $('guidePlay').innerHTML=(flow.back==='home'?'开始行动':'返回')+ic('chevrons-right');
    document.querySelector('#guide .heroimg').style.backgroundImage='url("'+opArt[game?.actor.hero??prefs.team[prefs.lead]]+'")'
  }
}
function processEvents(){
  for(const e of game.events){
    game.radio?.observe(e,game);
    game.field?.observe(e);
    sfx.event(e,game);view.event(e,game);effects.event(e,game,view);
    if(e.type==='switch'){clearTreatment();cancelSkill();equipHUD();flow.mapAt=0}
    if(e.type==='threshold')flow.mapAt=0
    if(e.type==='end'){settleMission(game,e.won);flow.finish=.001;warmPhoto(e.won,game.team);state('depart')}
  }
  game.events.length=0;
  game.field?.offer()
}
function renderGame(dt){
  const end=flow.state==='depart',won=game.status==='won';
  view.draw(game,dt,end&&won?flow.finish:0,prefs);
  effects.draw(view,game,dt,end);statsHUD(game)
}
function loop(stamp){
  if(flow.state==='end'&&memoryShot){try{memoryShot.advance(stamp)}catch(err){fail(err)}}
  if(flow.state==='home'||flow.state==='squad'){
    sfx.menuFrame();
    if(flow.state==='squad'&&rosterView?.solo)rosterView.draw(stamp)
  }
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
