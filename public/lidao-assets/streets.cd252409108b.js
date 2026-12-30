'use strict';
class AirportKit11{
  constructor(parent,tag,air){
    this.root=group(parent);this.root.name=air?'行李投掷':'美兰 · 滞留旅客';
    this.tag=tag;this.air=air;this.bag=carryOn11(this.root,tag);
    if(!air){
      this.pack=group(this.root);dayPack11(this.pack,tag);
      this.hand=group(this.root);
      this.upper=bagJoint11(this.hand,.133,0x4f9d99,.107);
      this.fore=bagJoint11(this.hand,.092,0x759f8e,.066);
      this.sleeve=new Body('weave').ov(0,0,0,.13,.134,.127,0x4f9d99,0,8).done(this.hand);
      this.joint=new Body('dermis').ov(0,0,0,.099,.103,.1,0x75ae98,0,8).done(this.hand);
      const grip=new Body('dermis').ov(0,0,0,.081,.071,.107,0x75ae98,0,8);
      for(const z of [-.059,0,.059])grip.ov(.049,-.017,z,.047,.043,.024,0x5e947f,0,6);
      this.grip=grip.done(this.hand);
    }
    this.shade=floorPatch(this.root,0,0,1.15,.94,.031,shadeMat)
  }
  pose(e,base,fall,tilt,is,bx=0,by=0){
    const b=e.traveller11;
    this.root.visible=true;this.root.position.set(e.x,0,e.z);
    this.root.rotation.y=-e.a;
    this.pack.rotation.set(base.rotation.x,0,base.rotation.z+tilt);
    this.pack.position.set(bx,by,0).multiply(base.scale).applyEuler(new T.Euler(base.rotation.x,0,base.rotation.z));
    this.pack.position.y+=base.position.y;this.pack.scale.copy(base.scale);
    this.shade.visible=this.bag.visible=this.hand.visible=b.held&&!fall;
    if(!this.bag.visible)return;
    const f=b.draw,u=smooth(0,.74,f),v=smooth(.66,1,f);
    const pitch=-.39-.151*b.lean*(1-u)-2.048*u-1.118*v,L=.64;
    const bottom=.406*Math.cos(pitch)+.106*Math.abs(Math.sin(pitch))+.053+.108*Math.sin(pitch);
    const x=-.273-.05*u+1.133*v,y=lerp(bottom+L*Math.cos(pitch),1.783,u)-.462*v,z=.521+.177*Math.sin(f*PI)-.241*v+.142*b.sway*(1-v);
    const grip=V(x,y,z),s=V(.047,1.332,.274).applyEuler(this.pack.rotation);
    s.add(this.pack.position);
    const delta=grip.clone().sub(s),reach=delta.length(),dir=delta.normalize();
    const pole=V(-.72,-.61,.49);
    pole.addScaledVector(dir,-pole.dot(dir)).normalize();
    const elbow=s.clone().lerp(grip,.48).addScaledVector(pole,Math.sqrt(Math.max(0,.37**2-reach**2/4)));
    this.sleeve.position.copy(s);this.joint.position.copy(elbow);
    this.upper(s,elbow);this.fore(elbow,grip);this.grip.position.copy(grip);
    this.bag.rotation.set(.105*b.sway,-.38*b.sway,pitch,'YXZ');
    const pin=V(.108,.64,0).applyEuler(this.bag.rotation);
    this.grip.rotation.copy(this.bag.rotation);
    this.bag.position.copy(grip).sub(pin);
    // Fold the trailing bag alongside the hip in a narrow aisle.
    if(is&&f<.21){
      const r=this.bag.position,c=Math.cos(e.a),h=Math.sin(e.a);
      const ob=bagRay11(is,e,{x:e.x+r.x*c-r.z*h,z:e.z+r.x*h+r.z*c});
      if(!ob.clear){
        const k=clamp(dist(ob,e)/(hyp(r.x,r.z)||1),.21,1);
        r.x*=k;r.z*=k;grip.copy(r).add(pin);this.grip.position.copy(grip);this.fore(elbow,grip)
      }
    }
    this.shade.position.set(this.bag.position.x,.032,this.bag.position.z);
    this.shade.scale.set(1.18-.36*u,1.07-.36*u,1)
  }
  fly(b){
    this.root.visible=true;this.root.position.set(b.x,0,b.z);
    this.root.rotation.y=-b.a;
    const t=b.t??1,stop=!b.pickup&&!b.air,k=stop?Math.exp(-10*b.age):0;
    const hop=k*.175*Math.abs(Math.sin(27*b.age));
    this.bag.position.y=b.y+hop;
    this.bag.rotation.set((b.air?.375*Math.sin(t*PI):0)+hop,.15*k,b.air?-3.556+t*(-2.5*PI+3.556):b.pickup?-PI/2-2*smooth(0,.235,b.pickup.elapsed):-PI/2-hop*.63);
    const shrink=stop?1-smooth(b.actor<0?15.53:1.1,b.actor<0?16:1.5,b.age):1;
    this.bag.scale.setScalar(shrink);
    this.shade.scale.set(1.35*shrink,1.06*shrink,1);
  }
}
class BagPool11{
  constructor(root){this.root=root;this.groups=[]}
  reset(is){this.is=is;for(const item of this.groups)item.root.visible=false}
  take(tag,air=false){
    let kit=this.groups.find(q=>!q.root.visible&&q.tag===tag&&q.air===air);
    if(!kit){kit=new AirportKit11(this.root,tag,air);this.groups.push(kit)}
    return kit
  }
}

// The drawer, stem and screen have separate outlines. Project their actual
// extents through the game's current camera, including grade and zoom.
function outlineTill11(c,f,P,u,S,fill,hot,blink,label){
  const s=f.surface,points=[],hulls=[];
  for(const [x,y,z,w,h,d] of f.shape==='seal'?[[0,.408,0,.79,.79,.79]]:f.shape==='stock'?[[0,1.598,0,1.154,.61,.76]]:[[0,1.146,0,.894,.288,.644],[0,1.646,-.119,.841,.567,.176]]){
    const p=[];
    for(const a of [-1,1])for(const b of [-1,1])for(const v of [-1,1]){
      const dx=x+a*w*.5,dz=z+b*d*.5;
      p.push(P(s.x+dx*f.nz+dz*f.nx,s.z-dx*f.nx+dz*f.nz,y+v*h*.5))
    }
    points.push(...p);
    p.sort((a,b)=>a.x-b.x||a.y-b.y);
    const half=list=>{
      const m=[];
      for(const q of list){
        while(m.length>1){
          const b=m[m.length-1],a=m[m.length-2];
          if((b.x-a.x)*(q.y-a.y)-(b.y-a.y)*(q.x-a.x)>.01)break;
          m.pop()
        }
        m.push(q)
      }
      m.pop();return m
    };
    hulls.push([...half(p),...half(p.reverse())])
  }
  const t=Math.min(...points.map(p=>p.y)),l=Math.min(...points.map(p=>p.x)),r=Math.max(...points.map(p=>p.x)),b=Math.max(...points.map(p=>p.y));
  c.save();c.globalAlpha=hot?1:blink;c.lineJoin='round';
  for(const path of hulls){
    c.beginPath();path.forEach((p,j)=>j?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();
    c.strokeStyle='#071522';c.lineWidth=Math.max(3.1*S,.1*u);c.stroke();
    c.strokeStyle=fill;c.lineWidth=Math.max(1.47*S,(hot?.064:.043)*u);c.stroke();
    if(hot){c.fillStyle=fill+'13';c.fill()}
  }
  c.restore();
  const title=f.title+(hot||f.shape==='seal'?'':' · 可搜寻');
  const z=Math.max(11.3,14*S),x=(l+r)/2;
  label(x,t-z*.89,title,z,fill,820);
  const ext=title.length*z*.47;
  return {l:Math.min(x-ext,l-4),r:Math.max(x+ext,r+4),t:t-1.45*z,b:b+5}
}

class HordeView{
  constructor(parent,source=null){
    this.root=group(parent);this.dummy=new T.Object3D();this.matrix=new T.Matrix4();
    this.sets=[0,1,2,0,1].map((k,i)=>{
      const shared=source?.sets[i];
      const q=shared?{body:shared.kinds[0].geometry,leg:shared.kinds[1].geometry,arm:shared.kinds[2].geometry,calf:shared.kinds[4].geometry,fore:shared.kinds[5].geometry,foot:shared.kinds[6].geometry,v:shared.v}:zombieParts(k,i>2);
      const obj=(geo,mat,count)=>{
        const m=new T.InstancedMesh(geo,mat,count);
        m.count=0;m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;
        m.castShadow=m.receiveShadow=geo!==unitPlane;
        fitCrowdShadow11(m,geo===q.body?.079:.061);
        this.root.add(m);return m
      };
      const kinds=[obj(q.body,PLAIN,100),obj(q.leg,PLAIN,200),obj(q.arm,PLAIN,200),obj(unitPlane,shadeMat,100),obj(q.calf,PLAIN,200),obj(q.fore,PLAIN,200),obj(q.foot,PLAIN,200)];
      return {kinds,v:q.v}
    });
    this.mutants={lash:[],sac:[]};this.mutantN={lash:0,sac:0};
    this.workers=[];this.visibleWorkers=0;this.buoys=[];this.nBuoys=0;this.special={};
    this.heads=[];this.corpse=[];this.color=new T.Color();this.base=new T.Object3D();
  }
  add(e,fall=0,when=0){
    if(e.twinSide13||e.cableModel||fall&&e.cqRole==='king')return;
    if(e.strain){
      const j=this.mutantN[e.strain]++,rig=this.mutants[e.strain][j]??=new StrainRig(this.root,e.strain);
      rig.pose(e,when,fall,this.basis,this.plan);return
    }
    if(e.k===ANCHOR){
      if(e.cityBoss){
        const rig=this.special[e.cityBoss]??=new DistrictBossRig(this.root,e.cityBoss);
        rig.pose(e,when,fall,this.basis)
      }else{
        this.harborBoss??=new AnchorRig(this.root);
        this.harborBoss.pose(e,when,fall,this.basis)
      }
      return
    }
    if(e.k===3){
      const j=this.visibleWorkers++,m=this.workers[j]??=new HarbourWorker(this.root);
      m.pose(e,when,fall,this.basis);m.root.position.y+=cityRise(this.plan,e.x,e.z);return
    }
    const {kinds,v}=this.sets[e.loader?e.k+3:e.k],p=this.dummy,base=this.base,motion=clamp(e.v*.52,0,1),s=fall;
    if(kinds[0].count>=100)return;
    const zoom=v*(1-s**3*.91),wind=e.windup/e.wind,bob=(.029*Math.sin(e.phase*2+.26)-.013)*v*motion;
    const swim=!!e.swim,hoist=swim?smooth(.094,.696,e.spin):0;
    // Pivot the swimming chest underneath the face; it has to break the
    // waterline before the first hand can close on the safety rail.
    const dive=swim?1-hoist:0;
    if((e.swim||e.boarder)==='mine'){
      const pack=this.buoys[this.nBuoys++]??=riverFloat(this.root);
      pack.visible=true;pack.position.set(e.x,-.247+.101*Math.sin(e.stroke)-s,e.z);
      pack.rotation.set(.082*Math.sin(e.stroke),-e.a,.114);pack.scale.setScalar(1-s*.87)
    }
    const rise=cityRise(this.plan,e.x,e.z);
    base.position.set(e.x,bob+rise+Math.sin(s*PI)*.23-dive*(1.45+.079*Math.cos(e.phase)+fall),e.z);
    if(swim){
      base.position.x-=Math.cos(e.a)*.91*dive;
      base.position.z-=Math.sin(e.a)*.91*dive+hoist*e.side*.5;
    }
    base.rotation.order='YXZ';base.rotation.set(Math.sin(e.phase)*motion*(e.k===1?.016:.031),-e.a,s*1.54+(e.hitFx>0?.166:0)+(e.stun?.15:0)-dive*.72);
    base.scale.setScalar(zoom);base.updateMatrix();
    let c=this.color.setHex((e.k||e.loader)?0xffffff:[0xffffff,0xffebc1,0xddeaff,0xddffcf][e.variant]);
    if(e.hitFx>0&&!fall)c.setRGB(2.4,1.49,1.42);
    if(e.prep>0)c.setRGB(1.8,.64,.47);
    if(e.stun>0)c.setRGB(.48,.91,1.38);
    const part=(idx,x,y,z,rx,ry,rz,scaleZ=1)=>{
      const m=kinds[idx];
      p.position.set(x,y,z);p.rotation.set(rx,ry,rz);p.scale.set(1,1,scaleZ);p.updateMatrix();
      this.matrix.multiplyMatrices(base.matrix,p.matrix);
      m.setMatrixAt(m.count,this.matrix);m.setColorAt(m.count++,c);
    };
    const runner=e.k===1,brute=e.k===2;
    const f=e.traveller11,ready=f?.held?f.draw:0,wind11=smooth(.01,.38,1-wind)*smooth(0,.19,wind);
    const swing11=f?.recover?smooth(0,.33,f.recover):0;
    const pull=ready?smooth(0,.7,ready)-1.46*smooth(.64,.99,ready):-.41*swing11;
    // Pivot the spine at the hip. The neck, shoulder sockets, backpack and
    // fingers now follow that same offset through anticipation and impact.
    const tilt=e.charge?-.37:e.prep?.153:e.stun?-.265:
      -.068-motion*(runner?.187:brute?.084:.102)-.029*Math.sin(when*2+e.phase)+
      .142*wind11+.153*pull-.038*(1-wind11)*smooth(.862,1,1-wind);
    const ct=Math.cos(tilt),st=Math.sin(tilt),bx=.77*st,by=.77*(1-ct);
    const loc=V(brute?.115:.181,1.783,0).applyAxisAngle(ZAX,tilt).add(V(bx,by,0)).applyMatrix4(base.matrix);
    const boss11=e.cqRole==='king';
    if(!boss11&&(fall||e.cqRole!=='chef'))this.heads.push({e,loc,scale:(brute?1.055:runner?1.019:1.076)*zoom,roll11:.042*Math.sin(e.phase+when*.57),droop11:base.rotation.z+.627*tilt+.112*(1-fall)});
    if(!boss11)part(0,bx,by,0,0,0,tilt);
    if(f&&this.luggage11)this.luggage11.take(f.tag).pose(e,base,fall,tilt,this.luggage11.is,bx,by);
    const sc=!swim&&!fall&&this.plan?.grade?tread11(this.plan,e.x,e.z,.49):null
    const along13=sc?Math.cos(e.a)*sc.x+Math.sin(e.a)*sc.z:0
    const u13=sc?stepNumber11(sc,e.x,e.z):0
    const load13=sc?smooth(-.48,.13,Math.min(u13,sc.n-u13)*sc.width)*smooth(.32,.89,Math.abs(along13))*smooth(.12,.69,e.v):0
    const stride13=sc?clamp(Math.round((e.v>2.65?.82:.54)/sc.width),1,3):1
    const rapid=runner||e.charge,cycle=e.phase/TAU;
    const gait=swim?1:e.stun?.1:e.charge?1:motion;
    for(const sign of [-1,1]){
      const step=cycle+(sign===1?.5:rapid?.002:.037),u=step-Math.floor(step);
      const stride=Math.cos(TAU*u)*gait;
      if(dive<.6){
        const duty=rapid?.365:sign<0?.53:.641;
        const swing=clamp((u-duty)/(1-duty),0,1),sine=Math.sin(PI*swing);
        const phase=u<=duty?.5*duty-u:(smooth(0,1,swing)-.5)*duty-.613*(1-duty)*swing*(1-swing)*(1-2*swing);
        const z=sign*(brute?.218:runner?.129:.146);
        const forward=(rapid?1.674:brute?1.119:1.227)*phase;
        const lift=(rapid?.261:sign<0?.11:.061)*sine*sine;
        let ankle=(u<duty?.126*(1-smooth(0,.142,u))-.283*smooth(duty-.18,duty,u):-.283+.409*smooth(.26,1,swing)-.246*sine)*gait;
        let dx=lerp(sign*.093,forward,gait),gain13=gait*lift
        if(load13>0){
          const up=along13<0?1:-1,contact=rapid?.398:.574
          const foot=sign>0?1:0
          const pos=(up*u13/stride13+foot+contact)/2,step=Math.floor(pos)
          const a=pos-step,k=clamp((a-contact)/(1-contact),0,1)
          const tread=up*(step*2-foot)*stride13
          const goal=tread+2*stride13*up
          const offset=(u13-lerp(tread,goal,smooth(.02,.98,k)))*sc.width
          const y=lerp(clamp(tread,0,sc.n),clamp(goal,0,sc.n),up>0?smooth(0,.53,k):smooth(.43,1,k))
          const rise13=(sc.base+y*sc.rise-rise)/v
          dx=lerp(dx,clamp(offset/(along13*v),-.424,.424),load13)
          const height=rise13+(up===1?.173:.132)*Math.sin(PI*k)
          gain13=lerp(gain13,height,load13)
          ankle=lerp(ankle,(up===1?-.22:-.143)*Math.sin(k*PI),load13)
        }
        // The horizontal distance and the length of each bone bound the
        // vertical travel. A 2-link solution leaves the knee pointing forward.
        const footY=.105*Math.cos(ankle)+Math.max(.12*Math.sin(ankle),-.218*Math.sin(ankle));
        const dy=clamp(.77-footY+bob/v-gain13,.24,Math.sqrt(Math.max(.06,.741*.741-dx*dx)));
        const center=Math.atan2(dx,dy),curl=Math.acos(clamp(hyp(dx,dy)/.746,0,1));
        const swingA=center+curl;
        part(1,0,.77,z,0,0,swingA);
        part(4,.373*Math.sin(swingA),.77-.373*Math.cos(swingA),z,0,0,center-curl);
        part(6,dx,.77-dy,z,0,0,ankle)
      }
      if(boss11||sign===1&&f?.held&&!fall)continue;
      const z=sign*(brute?.399:runner?.247:.28);
      const reach11=sign<0?-.059:0;
      const x=.048*ct-.56*st,y=.77+.048*st+.56*ct;
      let yaw=-sign*(e.stun?.773:brute?.222:.157);
      let upperAngle=-.64+reach11-.341*stride+(runner?-.34-.373*stride:0)+.07*Math.cos(when*2.4+sign);
      let bend=runner?1.053+.26*stride:.642+.11*Math.cos(TAU*u+1.45);
      if(swim){
        const stroke=e.stroke+(sign>0?0:PI);
        yaw=-sign*(.615+.46*Math.cos(stroke));
        upperAngle=.024+.708*Math.sin(stroke)-hoist*.714;bend=.713+.44*Math.sin(stroke+.49)
      }else if(e.stun||fall){
        upperAngle=-1.612+sign*.331-.33*s;bend=.384
      }else if(e.windup>0){
        const strike=smooth(.238,0,wind);
        upperAngle=lerp(-.596,.361+.212*sign,smooth(1,.37,wind))-.371*strike;
        bend=lerp(.641,1.14,wind11)*(1-.789*strike);
        yaw-=sign*.191*wind11
      }else if(e.prep||e.charge){
        upperAngle=e.prep?.261:-.639-stride*.253;bend=e.prep?.826:.977
      }
      if(f&&!swim&&!fall){
        upperAngle+=sign<0?.64*pull:1.033*swing11;
        if(sign>0)bend*=1-.77*swing11
      }
      const a=upperAngle+tilt*.542,dx=.359*Math.cos(a);
      part(2,x,y,z,0,yaw,a);
      part(5,x+Math.cos(yaw)*dx,y+Math.sin(a)*.359,z-Math.sin(yaw)*dx,0,yaw*.52,a+bend)
    }

    if(swim)return;
    const sh=kinds[3];p.rotation.set(-PI/2,0,0);p.scale.set(1.71*zoom,1.28*zoom,1);p.position.set(e.x,.027+rise,e.z);p.updateMatrix();
    sh.setMatrixAt(sh.count++,p.matrix)
  }
  update(g,view,dt,subset=null){
    this.mutantN.lash=this.mutantN.sac=0;
    for(const pool of Object.values(this.mutants))for(const rig of pool)rig.root.visible=false;
    this.visibleWorkers=0;this.basis=view.basis;
    if(g.cases11&&!this.luggage11)this.luggage11=new BagPool11(this.root);
    if(this.luggage11){
      this.luggage11.reset(g.island);
      if(!subset&&g.cases11)for(const b of g.cases11)if(g.revealed(b)&&view.near(b.x,b.z,3))this.luggage11.take(b.tag,true).fly(b)
    }this.plan=(g.slope10||g.city?.plan);
    if(this.harborBoss)this.harborBoss.root.visible=false;
    for(const q of Object.values(this.special))q.root.visible=false;
    for(const q of this.buoys)q.visible=false;
    this.nBuoys=0;
    this.heads.length=0;
    for(const a of this.sets)for(const m of a.kinds)m.count=0;
    for(const e of subset||g.enemies)if(view.near(e.x,e.z,3)&&(g.cq&&g.blackout?g.bodySight13(e):g.revealed(e)))this.add(e,0,g.time);
    for(const dead of this.corpse){
      const max=dead.e.k===ANCHOR?1.27:.55;
      dead.t+=dt;if(dead.t<max&&(g.cq&&g.blackout?g.bodySight13(dead.e):g.revealed(dead.e)))this.add(dead.e,dead.t/max,g.time)
    }
    this.corpse=this.corpse.filter(a=>a.t<(a.e.k===ANCHOR?1.27:.55));
    for(let i=this.visibleWorkers;i<this.workers.length;i++)this.workers[i].root.visible=false;
    for(const q of this.sets)for(const m of q.kinds){
      m.visible=!!m.count&&!(subset&&m.geometry===unitPlane);
      uploadActors13(m)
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
    combSweep12(crown,points,f=>(.04+.075*Math.sin(Math.pow(f,.97)*PI))*(1-.967*smooth(.76,1,f)),hair,{
      axis:[c,.02,s],flat:.57,rings:8,n:13,paint:(f,u,v)=>mix(i%2?0x171f35:0x202440,glint,clamp(u*(.7+.27*Math.sin(4*f))*(.57+.3*Math.cos(f*14+i*.37)),0,.96))
    })
  }
  for(const side of [-1,1]){
    for(let i=0;i<4;i++){
      const u=i/3,dir=side*(.095+u*.277),x=.446-.143*u*u;
      combSweep12(crown,[[-.027,.53,-.117],[.232,.491,dir*.63-.066],[x-.066,.327,dir-.037],[x,.196-.03*u,dir],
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
    combSweep12(crown,[[.014,.569,z-.026],[-.205,.598,z-.044],[-.381,.513,z-.003],[-.525,.347,z+.083],[-.591,.19,z+.146]],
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
    const cycle=travelStride11(p,.86,null,1.117),breath=.014*Math.sin(t*3.14),lift=smooth(0,.28,c.flash);
    root.position.set(c.x,0,c.z);root.scale.setScalar(1.117);
    const lean=move*(cycle.lean-.134)-hurt*.52-(waiting?.063:0);
    const hipY=solveStance(hips,legs,p,move,breath,0,0,dead,false,waiting?.336:0,cycle);
    const twist=cycle.twist*move*.902,roll=cycle.roll*move*.69;
    upper.rotation.set(roll,-p.a+twist,lean,'YXZ');
    upper.position.copy(hips.position).sub(V(0,WAIST,0).applyQuaternion(upper.quaternion));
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

// A freighter's hull came back empty except for the creature on its chain.
// +X forward, +Z anchor arm. Keep each surface on the existing animated bones.
let deepSeaSculpt;
function freighterHulk(){
  const teal=0x2c4d6c,blue=0x162d49,rubber=0x262d2d,boots=0x283341,
    brass=0xc3793d,ochre=0x804328,orange=0xe95528,steel=0x628498,
    oil=0xf27424,shadow=0xb73e1c,flare=0xff9f34,tar=0x563f32,salt=0xffdc9e,
    face=[0,PI/2,0],rim=[PI/2,0,0];
  const parts={},body=()=>new Body();
  const shell=body(),head=body(),port=body(),light=body(),torn=body(),leg=body(),shin=body(),shoe=body(),sleeve=body(),bracer=body(),fist=body(),iron=body();
  const flesh=0x529999,mid=0x367980,deep=0x1c4a55,lip=0x5ea696;
  // Orange oilskin smock. The ragged hem, zipper and folded yellow hood
  // are part of the shell rather than decals on the character's back.
  shell.ov(0,.121,0,.486,.413,.651,shadow,0,14);
  shell.tube(0,.636,0,.622,.946,orange,16,.815);
  shell.ov(0,.958,0,.812,.679,.947,oil,0,18);
  shell.tube(0,.277,0,.699,.142,shadow,14,.662);
  shell.tube(0,.426,0,.667,.085,salt,16,.681);
  for(const s of [-1,1]){
    shell.ov(.082,1.104,s*.817,.489,.406,.491,s<0?shadow:oil,0,14);
    sweep(shell,[[.548,1.225,s*.172],[.315,1.477,s*.531],[-.121,1.541,s*.599],
      [-.533,1.334,s*.555],[-.729,1.061,s*.318],[-.816,.994,s*.074]],.142,flare,{rings:11,n:7});
    sweep(shell,[[.391,.58,s*.523],[.543,.704,s*.655],[.523,.914,s*.698]],.022,shadow,{rings:6,n:5})
  }
  shell.ov(-.673,1.193,0,.291,.345,.585,orange,[0,0,-.27],14);
  shell.ov(-.777,1.29,0,.164,.219,.422,shadow,[0,0,-.29],13);
  shell.torus(.1,1.438,0,.578,.103,tar,rim,20);
  shell.torus(.11,1.491,0,.587,.066,flare,rim,20);
  sweep(shell,[[.705,.239,0],[.716,.587,.024],[.815,.915,0],[.756,1.262,.02],[.571,1.437,0]],.041,tar,{rings:12,n:6});
  shell.box(.824,1.165,.023,.058,.14,.089,salt,[0,0,.21],.02);
  for(let j=0;j<11;j++){
    const angle=.578*j,c=Math.cos(angle),s=Math.sin(angle);
    shell.tri([.709*c,.251,.709*s],[.711*Math.cos(angle+.456),.251,.711*Math.sin(angle+.456)],
      [.756*Math.cos(angle+.193),.049+.112*Math.sin(1.774*j),.756*Math.sin(angle+.193)],j%3?oil:shadow)
  }
  // A rusted chain hangs across his chest, over one shoulder and down
  // behind the torn hood. Bake the resting links into the torso draw.
  const chainPath=[[.021,1.508,.968],[.303,1.432,.872],[.533,1.283,.736],[.709,1.084,.536],
    [.798,.951,.263],[.824,.84,-.014],[.731,.741,-.29],[.535,.701,-.56],[.243,.688,-.762],
    [-.094,.685,-.849],[-.358,.788,-.789],[-.615,.912,-.64],[-.784,1.033,-.382],
    [-.874,1.065,-.092],[-.902,1.132,.23],[-.774,1.232,.505],[-.63,1.319,.732],[-.34,1.46,.886]];
  for(let i=0;i<chainPath.length;i++){
    const a=V(...chainPath[i]),d=V(...chainPath[(i+1)%chainPath.length]).sub(a).normalize();
    const up=V(0,1,0).cross(d).normalize(),normal=i%2?up:up.cross(d).normalize();
    const q=new T.Quaternion().setFromUnitVectors(ZAX,normal);
    shell.torus(...chainPath[i],.172,.044,[0x813e29,0x985138,0xad6d43,0x694136][i%4],q,10)
  }
  // Funnel-shaped limestone colonies with dark open centres.
  function shellCluster(b,x,y,z,r,angle,tone){
    const dir=V(Math.sin(angle),1,.45*Math.cos(angle)).normalize();
    const q=new T.Quaternion().setFromUnitVectors(YAX,dir);
    b.tube(x,y,z,r,.97*r,tone,8,.71*r,q);
    const lip=V(x,y,z).addScaledVector(dir,.48*r);
    b.tube(lip.x,lip.y,lip.z,r*.711,.135*r,0xf6d6a1,8,.683*r,q);
    lip.addScaledVector(dir,.074*r);
    b.tube(lip.x,lip.y,lip.z,r*.464,.049*r,0x3d5250,8,.456*r,q)
  }
  // Keep the torn face exposed, with a dark crown of salt water and kelp.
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
  head.ov(-.129,.307,-.114,.542,.417,.564,0x30686a,[-.18,0,-.36],16);
  const colonies=[[.031,.689,-.075,.157],[-.199,.654,.094,.162],[.199,.613,.178,.079],
    [-.392,.574,-.146,.136],[-.041,.61,-.33,.129],[.221,.569,-.27,.087],[-.19,.502,-.473,.099],
    [-.374,.35,-.491,.119],[-.545,.363,-.257,.09],[-.367,.544,.291,.093]];
  colonies.forEach(([x,y,z,r],j)=>shellCluster(head,x,y,z,r,j*1.63,j%2?0xb69c6e:0x81a798));
  for(let j=0;j<5;j++){
    const z=.157*(j-2);
    sweep(head,[[-.229,.58,z],[-.491-.19*Math.abs(z),.383,z*1.41],[-.609,.125,z*1.47],
      [-.661,-.241,z*1.39],[-.456,-.471-.087*(j%3),z*1.79]],t=>.076-.054*t,j%2?0x26555a:0x417f72,{rings:11,n:6})
  }
  for(let j=0;j<11;j++){
    const a=j*2.41,r=.087+.047*Math.cos(j*3.76);
    shellCluster(shell,.061+.339*Math.cos(a),1.427+.068*Math.sin(j),-.934-.246*Math.sin(a),r,a,j%2?0xa18b69:0xa0b9a3)
  }
  for(const s of [-1,1]){
    // The larger coral branches only surface in phase two.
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
  shin.tube(0,.139,0,.289,.112,0xd89a41,11);
  shoe.box(.091,.141,0,.792,.293,.526,0x132336,0,.07);
  shoe.box(.132,.123,0,.797,.17,.561,boots,0,.057);
  shoe.box(.331,.193,0,.399,.216,.567,steel,0,.061);
  shoe.ov(-.024,.293,0,.256,.235,.261,boots);
  for(let j=0;j<5;j++)shoe.box(-.164+j*.139,.038,0,.077,.073,.529,0x191f25);
  sleeve.tube(0,0,0,.308,1.019,oil,11,.339);
  sleeve.tube(0,-.176,0,.341,.101,salt,11);
  sleeve.ov(0,.422,0,.304,.277,.315,oil);
  for(let j=0;j<6;j++){
    const a=j*PI/3;
    sleeve.rock(.275*Math.cos(a),-.416,.275*Math.sin(a),.099,.22+.065*Math.sin(2*j),.098,j%2?shadow:oil,[0,a,.16])
  }
  bracer.tube(0,0,0,.259,.991,flesh,12,.288);
  for(const y of [-.321,.311])bracer.tube(0,y,0,.311,.153,ochre,12);
  bracer.tube(0,.181,0,.295,.104,brass,12);
  fist.ov(0,-.058,0,.303,.282,.288,mid,0,12);
  for(let j=-1;j<=1;j++)fist.box(.14,-.088,j*.156,.313,.331,.142,j===0?steel:boots,0,.05);
  fist.ov(.069,.029,-.212,.179,.196,.123,boots);
  // Salt-pitted anchor, rust at the ring and both flukes.
  iron.torus(0,.713,0,.187,.051,brass,face,14);
  iron.tube(0,-.008,0,.087,1.24,0x49595a,10,.103);
  iron.tube(0,.389,0,.059,1.056,steel,9,.059,rim);
  for(const s of [-1,1]){
    iron.ov(0,.393,s*.522,.11,.113,.106,ochre);
    sweep(iron,[[0,-.534,0],[0,-.528,s*.277],[0,-.38,s*.51],[0,-.112,s*.69]],f=>.124-.038*f,0x525f5a,{rings:10,n:8});
    iron.rod([0,-.301,s*.585],[0,.117,s*.797],.175,0x88a5a5,.014,5);
    iron.rock(0,-.384,s*.47,.109,.086,.12,ochre)
  }
  for(const y of [.266,.168,-.494])iron.tube(0,y,0,.101,.071,brass,9);
  for(const [key,b] of Object.entries({shell,head,port,light,torn,leg,shin,shoe,sleeve,bracer,fist,iron}))parts[key]=b.geo();
  return parts
}

// Non-instanced hero enemy. Hips stay under the centre of gravity. A
// thrown anchor travels from the moving palm to its locked world target.
class AnchorRig{
  constructor(parent,art=null){
    const geo=art||(deepSeaSculpt??=freighterHulk());
    const root=this.root=group(parent);
    root.name=art?'城市感染体':'深海感染体 · 沉锚';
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
    this.eyes=part('port',head,true);this.pupil=part('light',head,true);
    this.kelp=part('torn',head);this.iron=part('iron');
    // The shank, links and hand share one rig. Draw the links in a
    // single call even during a full-length cast on a small device.
    const chain=this.chain=new T.InstancedMesh(new T.TorusGeometry(.096,.025,6,10),
      steelSurface12({color:art?0xc99958:0xab5f38,roughness:.47,metalness:.36}),86);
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

// Each visible mutant owns two swinging arms, two legs, a breathing
// throat/sac cluster and a retractable tendon. Reuse between waves.
class StrainRig{
  constructor(parent,kind){
    const base=this.root=group(parent);
    const lash=this.lash=kind==='lash';
    base.name=lash?'长舌怪':'爆囊怪';
    this.shadow=blob(base,0,0,1.64,1.18);
    this.basis=group(base);this.basis.matrixAutoUpdate=false;
    const feet=this.feet=group(this.basis),body=this.chest=group(feet,0,.76,0);
    const skin=lash?0x9298cb:0x96b981,dark=lash?0x3c284a:0x5b2d1e,trim=lash?0xc480dd:0xea933e;
    const coat=lash?0x593b77:0x42655a,pants=lash?0x383950:0x30383d;
    const b=new Body(),glow=new Body(),organs=new Body(),light=new Body();
    b.ov(0,.021,0,.27,.215,.286,pants).tube(0,.11,0,.281,.101,0x2e2635,10,.29)
      .box(.277,.11,0,.075,.086,.159,0xbcac74)
      .rod([-.04,.076,0],[.047,.652,0],.257,coat,.377,11)
      .ov(0,.58,0,.342,.245,.414,coat).tube(.074,.683,0,.242,.23,skin,10,.166);
    for(const s of [-1,1]){
      b.rod([.232,.146,s*.116],[.282,.609,s*.165],.043,trim,.049)
       .rod([-.25,.18,s*.168],[-.025,.67,s*.321],.057,pants)
       .box(.271,.38,s*.171,.066,.11,.129,dark,[0,0,.08])
       .ov(-.11,.635,s*.328,.213,.214,.173,coat);
    }
    // Narrow raised jaw for the stalker, low-forward skull for the runner.
    const xx=lash?.274:.327,yy=lash?1.012:.907;
    b.ov(xx,yy,0,.388,.394,.419,skin,0,14)
     .ov(xx-.055,yy+.139,0,.379,.317,.416,dark,0,14)
     .ov(xx+.194,yy+.065,0,.171,.272,.338,skin);
    for(const s of [-1,1]){
      b.ov(xx,yy-.079,s*.38,.11,.125,.056,skin)
       .ov(xx+.316,yy+.027,s*.151,.073,.113,.13,0x282535,[s*.31,0,0])
       .rod([xx+.384,yy+.092,s*.062],[xx+.304,yy+.177,s*.307],.043,dark,.071)
       .rod([xx-.165,yy+.315,s*.172],[xx-.482,yy+.339,s*.336],.137,dark,.018);
      glow.ov(xx+.377,yy+.015,s*.149,.035,.062,.059,lash?0xf5b0ff:0xffdb69);
    }
    if(lash){
      this.organ=group(body,.322,.649,0);
      b.ov(.538,.826,0,.224,.184,.268,0x351531)
       .torus(.678,.825,0,.164,.065,0xab477f,[0,PI/2,0]);
      for(let i=0;i<9;i++){
        const y=Math.sin(TAU*i/9),z=Math.cos(TAU*i/9);
        b.rod([.699,.825+y*.171,z*.171],[.756,.825+y*.105,z*.105],.031,0xffecbd,.003,5)
      }
      sweep(b,[[-.218,.212,.015],[-.398,.619,.03],[-.254,.918,-.08],[-.2,1.22,.015]],s=>.139-.071*s,0x795297);
      for(let i=0;i<4;i++){
        const r=i/3;
        b.rod([-.259+r*.437,1.173+.14*r,.01],[-.496+r*.482,1.484-.07*r,.038],.131,0x45274d,.015)
      }
      organs.ov(.054,-.023,0,.277,.219,.293,0xc345af);
      for(const s of [-1,1]){
        organs.ov(-.038,-.02,s*.244,.183,.163,.164,0xb464e8);
        light.ov(.034,.024,s*.358,.058,.07,.046,0xf6aeff)
      }
      light.ov(.294,-.07,.033,.036,.04,.087,0xffbaff);
      this.mouth=group(body,.705,.826,0);
      // Tongue is in world metres relative to the base. Both endpoints
      // are evaluated after the actors' display shear so it never floats.
      this.ribbon=group(base);
      new Body().tube(0,.5,0,.068,1,0xab3175,9,.059)
        .tube(.035,.5,.027,.035,1,0xff87ba,7,.023).done(this.ribbon,SHINE,false);
      this.end=group(base);
      new Body().ov(0,0,0,.104,.117,.106,0xff87b5)
        .torus(0,0,0,.237,.057,0xda396e,[PI/2,0,0]).done(this.end,SHINE,false);
      this.dir=V();this.dest=V()
    }else{
      this.organ=group(body,-.216,.527,0);
      b.ov(.605,.721,0,.128,.099,.252,0x442820).box(.705,.726,0,.037,.036,.32,0xffdeb2)
       .torus(.088,.615,0,.335,.082,0x24534b,[PI/2,0,-.21]);
      // A lopsided cluster of translucent-looking blisters. Only the
      // centres are emissive, so it holds its silhouette on wet asphalt.
      for(const [x,y,z,r] of [[-.241,.25,.014,.333],[-.272,-.05,.224,.203],[-.093,.184,-.32,.236],
        [-.052,.259,.298,.219],[-.222,-.071,-.23,.164],[-.197,.499,-.182,.16],[-.44,.316,.187,.115]]){
        organs.ov(x,y,z,r,r*1.063,r,0xa14724)
          .ov(x-r*.084,y+r*.145,z,r*.942,r,r*.952,0xff7826);
        light.ov(x-r*.21,y+r*.864,z+r*.069,r*.538,r*.396,r*.56,0xffb13a)
          .ov(x-r*.268,y+r*1.196,z+.08*r,r*.192,r*.095,r*.217,0xffefaa)
      }
      for(const s of [-1,1])sweep(b,[[-.24,.139,s*.14],[-.432,.258,s*.36],[-.235,.667,s*.467],[.051,.73,s*.292]],.04,0x463930)
    }
    b.done(body);glow.done(body,SHINE,false);organs.done(this.organ);light.done(this.organ,SHINE,false);
    this.legs=[];this.arms=[];
    for(const s of [-1,1]){
      const leg=group(feet,0,.77,s*.16),arm=group(body,.043,.615,s*.367);
      this.legs.push(leg);this.arms.push(arm);
      new Body().rod([0,0,0],[.082,-.357,.022*s],.135,pants,.123)
       .rod([.082,-.338,.022*s],[-.059,-.648,.038*s],.104,skin,.082)
       .ov(.004,-.681,s*.036,.192,.103,.119,0x2a2635)
       .rod([.065,-.405,.023*s],[.042,-.457,.028*s],.117,trim,.115).done(leg);
      const a=new Body();
      a.rod([0,0,0],[-.04,-.321,s*.125],.144,coat,.115).rod([-.04,-.309,s*.125],[.206,-.579,s*.113],.104,skin,.081)
       .rod([-.03,-.248,s*.103],[-.04,-.296,s*.122],.136,trim,.129)
       .ov(.227,-.602,s*.122,.108,.102,.107,skin);
      for(let i=-1;i<=1;i++)a.rod([.255,-.637,s*.117+i*.062],[.372,-.703,s*.129+i*.077],.037,dark,.018);
      a.done(arm)
    }
  }
  pose(e,t,fall,basis,plan){
    const {root,feet,chest,organ,lash}=this;
    const rise=cityRise(plan,e.x,e.z),swing=Math.sin(e.phase),move=clamp(e.v/(lash?2.3:5.28),0,1);
    const warn=lash?(e.aimTime>0?1-e.aimTime/LASH.notice:e.grip||e.flyingTongue?1:0):e.fuse?1-e.fuse/SAC.fuse:0;
    root.position.set(e.x,rise+.021,e.z);root.visible=true;
    this.basis.matrix.copy(basis);this.basis.matrixWorldNeedsUpdate=true;
    feet.rotation.set(0,-e.a,fall*1.44,'YXZ');feet.position.y=fall*.143;
    feet.scale.setScalar((lash?1.024:.946)*(1-fall*fall*.89));
    this.shadow.scale.set(1.74*(1-fall),1.31*(1-fall),1);
    chest.position.y=.782+Math.abs(swing)*move*.11+.024*Math.sin(t*5.43+e.uid)-.177*warn;
    chest.rotation.set(.086*swing*move,.178*swing*move,(lash?-.206:-.383)+.12*warn+.235*(e.hitFx||0)/.125);
    organ.scale.setScalar(1+warn*.218+.064*Math.sin(t*(warn?25:6.82)));
    for(let i=0;i<2;i++){
      const v=(i?1:-1)*swing*move;
      this.legs[i].rotation.z=v*.774+warn*(i?.203:-.203);
      this.arms[i].rotation.z=(lash?.431:.222)-v*.938+warn*(lash?.823:1.96)
    }
    if(!lash)return;
    const target=e.grip||e.flyingTongue;
    this.end.visible=this.ribbon.visible=!!target&&!fall;
    if(!this.end.visible)return;
    this.mouth.getWorldPosition(this.ribbon.position).sub(root.position);
    this.dest.set(0,e.grip?1.141:.945,0).applyMatrix4(basis);
    this.dest.x+=target.x-e.x;this.dest.z+=target.z-e.z;
    this.dest.y+=cityRise(plan,target.x,target.z)-rise;
    this.end.position.copy(this.dest);this.end.scale.setScalar(e.grip?1.39:.57);
    this.dir.copy(this.dest).sub(this.ribbon.position);
    const d=this.dir.length();
    this.ribbon.scale.set(1,d,1);this.ribbon.quaternion.setFromUnitVectors(YAX,this.dir.normalize())
  }
}


// Two regional silhouettes. The same articulated shoulders and knees carry
// a heavy river tyre or a climber's long claws. Only the work boots are shared.
const threatSculpts={};
function buildCityThreat(cliff){
  const base=deepSeaSculpt??=freighterHulk(),parts={leg:base.leg,shin:base.shin,shoe:base.shoe};
  const shell=new Body(),head=new Body(),port=new Body(),light=new Body(),torn=new Body(),
        sleeve=new Body(),bracer=new Body(),fist=new Body(),iron=new Body();
  const dark=0x172338,tar=0x161a29,metal=0x8ba9b5,skin=cliff?0x7b7ab0:0x5e9182,
    bone=cliff?0xffdffa:0xe2d397,hi=cliff?0xdf2d82:0xe96723,coat=cliff?0x443863:0x205369,
    cord=cliff?0x29cedb:0xd49a47,hot=cliff?0xfa287d:0xff9419;
  const cap=[PI/2,0,0],face=[0,PI/2,0],forward=[0,0,-PI/2];
  shell.ov(-.08,.221,0,.528,.447,.666,dark,0,16);
  shell.tube(-.02,.736,0,cliff?.418:.691,1.122,coat,14,cliff?.662:.861);
  shell.ov(-.097,1.133,0,cliff?.686:.845,.56,.956,coat,0,14);
  shell.tube(.01,.308,0,cliff?.502:.731,.186,tar,14);
  shell.box(cliff?.492:.731,.314,0,.116,.219,.291,metal,0,.031);
  // A sunken face, angular upper lids and broken teeth read from above.
  head.ov(.022,.046,0,.683,.71,.724,skin,0,18);
  head.ov(.367,-.232,0,.441,.376,.574,skin,0,14);
  head.ov(.711,-.22,0,.114,.229,.41,tar,0,13);
  for(let k=-2;k<=2;k++){
    const q=1-Math.abs(k)*.143;
    head.rod([.795,-.222+.174*q,k*.122],[.832,-.213+.071*q,k*.13],.074,bone,k%2?.025:.049,6);
    if(k!==-1)head.rod([.795,-.235-.158*q,k*.134],[.812,-.223-.066*q,k*.13],.061,bone,.012,6)
  }
  head.ov(.686,.012,0,.127,.096,.115,0x483544);
  head.ov(.625,-.454,0,.154,.105,.324,skin);
  for(const s of [-1,1]){
    const q=s*.326;
    head.ov(.568,.139,q,.172,.195,.232,tar,[s*.167,0,0],14);
    port.ov(.683,.135,q,.087,.126,.148,hot,[s*.205,0,0],12);
    light.ov(.759,.137,q,.038,.079,.057,0xfff6a5);
    head.rod([.681,.24,.142*s],[.427,.357,.531*s],.097,coat,.137);
    head.ov(.069,-.036,s*.692,.191,.18,.095,skin);
    head.rod([.576,-.127,.413*s],[.48,-.282,.442*s],.032,0x47394e,.01);
    shell.ov(.046,1.129,.842*s,.463,.412,.414,coat);
    if(s===1){
      // The arms are posed by two-bone IK, along local +Y.
      sleeve.tube(0,.524,0,cliff?.25:.34,1.122,coat,12,cliff?.208:.299);
      sleeve.ov(0,.053,0,.345,.453,.345,coat);
      sleeve.tube(0,.732,0,cliff?.277:.343,.135,hi,12);
      bracer.tube(0,.51,0,cliff?.221:.244,1.16,skin,12,cliff?.19:.313);
      bracer.tube(0,.759,0,cliff?.236:.327,.268,dark,12);
      bracer.tube(0,.86,0,cliff?.243:.343,.052,cord,12);
      fist.ov(0,0,0,.342,.311,.298,cliff?skin:dark);
      for(let i=0;i<4;i++){
        const z=(i-1.5)*.143,dx=.145+Math.cos(i)*.036;
        if(cliff){
          const k=.91-.1*Math.abs(i-1.45);
          fist.rod([.132,-.06,z],[.424,-.24,z*1.528],.099,skin,.074);
          fist.rod([.424,-.24,z*1.528],[k,-.513,z*1.644],.091,bone,.008);
          fist.ov(.338,-.183,z*1.42,.062,.048,.063,hi)
        }else fist.ov(dx,-.139,z,.188,.166,.099,0x35435b,0,8)
      }
      fist.ov(.231,.149,-.116,.171,.106,.141,dark);
    }
    if(cliff){
      shell.rod([.312,.405,s*.291],[.358,1.457,s*.686],.109,dark,.193);
      for(let i=0;i<4;i++)shell.rod([.579,.68+.18*i,s*.103],[.412,.585+.187*i,s*(.427+.057*i)],.061,0x997aa0,.113);
      for(let j=0;j<3;j++){
        const y=1.16-j*.293,z=s*(.712-.111*j);
        const a=[-.46,y,z],p=[-.841,y+1-j*.19,z+s*(.633+.189*j)],q=[-.147,y+1.42-.236*j,s*(1.91+.212*j)],r=[.372,y+.921-.25*j,s*(2.21+.177*j)];
        shell.rod(a,p,.135,dark,.092,7);shell.rod(p,q,.103,coat,.073,7);shell.rod(q,r,.088,bone,.002,6);
        shell.ov(...p,.147,.143,.146,hi);shell.ov(...q,.108,.111,.107,cord);
        shell.rod([a[0]+.083,a[1],a[2]],[p[0]+.08,p[1],p[2]],.042,cord,.022)
      }
      head.rod([-.147,.351,.45*s],[-.444,.715,.704*s],.122,metal,.038);
      torn.rod([-.421,.621,.667*s],[-.767,1.145,.862*s],.092,hi,.01);
      port.ov(.441,.404,.388*s,.091,.085,.07,cord)
    }else{
      shell.box(.533,.973,.443*s,.544,1.068,.579,hi,[-s*.22,0,.05],.106);
      shell.box(.757,1.253,.493*s,.097,.144,.51,0xffe6b6,[-s*.127,0,0],.039);
      shell.box(.82,.814,.389*s,.059,.135,.587,dark,[-s*.211,0,0]);
      shell.ov(-.517,.955,s*.663,.218,.597,.301,hi);
      head.box(.147,-.021,s*.722,.258,.46,.162,dark,0,.056);
      torn.rod([-.098,.32,s*.564],[-.507,.921,s*.876],.185,0x358679,.014,6)
    }
  }
  if(cliff){
    head.ov(-.16,.38,0,.629,.446,.656,tar);
    for(let i=-3;i<=3;i++)head.rod([-.012,.577,.155*i],[-.793,.966-.101*Math.abs(i),.214*i],.181,coat,.008);
    for(let m=0;m<4;m++)head.box(-.003,.81,.18*(m-1.5),.456,.06,.102,m%2?hi:cord,[0,0,.06]);
    shell.box(-.686,1.103,0,.431,.717,.845,dark,0,.149);
    for(let i=-1;i<=1;i++)shell.box(-.897,1.124,.202*i,.062,.515,.126,i?hi:cord);
    iron.ov(0,0,0,.06,.06,.062,skin)
  }else{
    // Oilskin sou'wester, tyre and coiled mooring rope.
    head.tube(-.044,.551,0,.861,.157,0xd27e28,17,.805,[0,0,-.08]);
    head.tube(-.079,.768,0,.657,.381,0xe69234,16,.468);
    head.tube(-.064,.694,0,.661,.123,0x544335,16,.611);
    head.ov(-.092,.932,0,.481,.1,.481,0xffaf39);
    head.box(.56,.701,0,.183,.242,.385,tar,0,.051);light.box(.654,.714,0,.053,.139,.279,0xf9efb8);
    for(let j=0;j<3;j++)shell.torus(-.16,.55+.1*j,-.227,.796,.066,cord,[PI*.52,0,.238]);
    shell.rod([-.674,1.17,-.458],[-.769,1.847,-.822],.141,metal,.254);
    shell.rod([-.769,1.847,-.822],[-.783,1.908,-.856],.27,tar,.206);
    iron.torus(0,-.525,0,.658,.242,tar,face,24);
    for(let j=0;j<20;j++){
      const a=j*TAU/20;
      iron.box(0,-.525+.825*Math.cos(a),.825*Math.sin(a),.409,.148,.159,0x314259,[a,.19,0],.02)
    }
    for(let j=0;j<5;j++)iron.torus(0,.018,(j-2)*.1,.275,.056,j===1?bone:cord,0,14)
  }
  for(const [id,q] of Object.entries({shell,head,port,light,torn,sleeve,bracer,fist,iron}))parts[id]=q.geo();
  return parts
}
class DistrictBossRig extends AnchorRig{
  constructor(parent,id){
    const cliff=id==='climber';
    super(parent,threatSculpts[id]??=buildCityThreat(cliff));this.cliff=cliff;
    this.root.name=cliff?'攀行者':'摆渡人'
  }
  pose(e,t,fall,basis){
    super.pose(e,t,fall,basis);
    if(this.cliff){
      this.iron.visible=this.chain.visible=false;
      const f=e.drop?clamp(e.left/e.span,0,1):0;
      this.rig.position.y+=f*(2-f)*7.71;this.shadow.scale.multiplyScalar(1-.47*f);
      this.torso.rotation.z+=f*.44-(e.act==='stalk'?.48:e.enraged?.157:0);
      if(e.warn?.returning&&e.drop){
        const q=e.warn.from,d=dist(q,e),r=Math.min(d,5.74)*f*f/Math.max(.001,d);
        this.root.position.x+=(q.x-e.x)*r;this.root.position.z+=(q.z-e.z)*r;
        this.rig.rotation.x+=.42*f
      }
      if(e.tier>1)for(const arm of this.limbs)arm.hand.rotation.z-=.25+.24*Math.sin(t*6);
    }else{
      this.iron.rotation.x-=.43;
      if(e.act==='bell'){
        this.torso.rotation.z+=.24+.043*Math.cos(t*13);
        this.head.rotation.z+=.21;
      }
      if(e.act==='line'||e.act==='twins')this.torso.rotation.y+=Math.sin(PI*e.left/e.span)*.58;
      if(e.act==='reel'||e.act==='haul')this.torso.rotation.z+=.29+.063*Math.cos(t*9);
      const w=e.warn;
      if(e.hooked||w?.hook&&e.left<.41){
        const x=e.hooked?e.hooked.x:w.x+w.len*w.u,z=e.hooked?e.hooked.z:w.z+w.len*w.v;
        const end=V(x-e.x,.92,z-e.z);
        end.applyMatrix4(basis.clone().invert()).applyAxisAngle(YAX,e.a);
        const a=this.iron.position.clone(),v=a.clone().lerp(end,e.hooked?1:smooth(0,.41,.41-e.left));
        this.uncoil(a,v)
      }
    }
  }
}
let floatGeo;
function riverFloat(root){
  if(!floatGeo){
    const b=new Body();
    b.torus(0,.319,0,.561,.165,0xf34526,[PI/2,0,0],16);
    for(let j=0;j<4;j++){
      const a=j*PI/2,x=.552*Math.cos(a),z=.552*Math.sin(a);
      b.box(x,.314,z,.382,.319,.156,0xffedca,-a,.051)
    }
    b.tube(0,.425,0,.17,.576,0x3d444b);
    b.ov(0,.811,0,.165,.178,.167,0xff4b27);
    floatGeo=b.geo()
  }
  return meshAt(root,floatGeo,PLAIN)
}




// The relief crew, neighbours and rider use the same walking cycle, joint
// lengths, contact solver and soft light as the selectable operators.
// Each outfit is one indexed mesh bound to their nineteen joint palette.
const streetPeople=new Map();
// The neighbours keep their helmet, scarf, glasses and colour families.
// The central face is a single continuous shell. Longitude runs from the
// chin seam up either side of the nose. The eyelids and iris ride that shell.
function faceShell12(b,role,id,hair){
 const older=role==='auntie'||role==='cook'||id==='deng'||id==='zhou',men=role==='porter',smile=['cook','auntie','tenant'].includes(role)
 // jaw breadth, chin length, width above the cheek, eye / brow height,
 // roll of the outer eye corner, smile, under-eye fullness
 const [jaw,chin,cheek,Y,k,sm,g,sun]=({
  zhou:[1.139,.01,1.018,-.026,-.006,-.011,.018,0xeaa571],
  deng:[.96,.024,.975,-.014,-.011,.001,.023,0xf1b27e],
  stone:[1.157,.007,1.038,-.032,.004,-.026,.009,0xef9f68],
  qin:[.94,.019,.969,-.017,.016,-.009,.003,0xffbd8e],
  auntie:[1.062,0,1.073,-.019,-.008,.022,.028,0xf5b792],
  cook:[1.142,.009,1.019,-.033,.005,.026,.026,0xf5b182],
  tech:[.908,.021,.97,-.022,.012,-.005,.008,0xf8af7b],
  tenant:[.874,-.009,.99,-.018,.015,.021,.004,0xffc899],
  rider:[.929,.006,.997,-.031,.011,-.013,.003,0xfab385],
  staff:[.974,.026,.962,-.02,.003,-.016,.009,0xeeb583]
 })[id]||[1,0,1,-.018,.005,.016,.009,0xf3b487]
 const face=tint(sun),shade=tint(mix(sun,0x7b3a3a,.422))
 const nose=tint(mix(sun,0xd45336,older?.221:.184)),lips=smile?0x8c3730:0x672d29,edge=men?0x2f201e:0x362124
 const rows=[
  [-.38-chin,.041,.047,.153],[-.354-chin*.891,.135,.152,.121],
  [-.301-chin*.67,.24,.25,.085],[-.215-chin*.4,.307,.322,.068],
  [-.136,.352,.369,.052],[-.071,.387,.394,.034],[.007,.403,.404,.027],
  [.082,.414,.408,.021],[.173,.398,.401,.012],[.267,.355,.375,-.004],
  [.366,.261,.281,-.023],[.417,.16,.163,-.041],[.455,.008,.009,-.061]
 ]
 for(const v of rows)v[2]*=1+(jaw-1)*(1-smooth(-.353,-.07,v[0]))+(cheek-1)*bump(v[0],-.09,.119)
 function sample(y){
  let i=1
  while(i<rows.length-1&&rows[i][0]<y)i++
  const a=rows[i-1],b=rows[i],r=rows[Math.max(i-2,0)],q=rows[Math.min(i+1,rows.length-1)]
  const d=b[0]-a[0],u=clamp((y-a[0])/d,0,1)
  const val=k=>lerp(a[k],b[k],u*u*(3-2*u))+d*(u*(1-u)**2*(b[k]-r[k])/(b[0]-r[0])-u*u*(1-u)*(q[k]-a[k])/(q[0]-a[0]))
  return [val(1),val(2),val(3)]
 }
 const stamp=(y,z)=>{
   const r=Math.abs(z)
   const bone=.027*bump(r,.208,.121)*bump(y,-.103,.079)
   const socket=.024*bump(y,Y,.079)*bump(r,.151,.075)
   const brow=.017*bump(r,.174,.133)*bump(y,.092,.063)
   const bridge=.047*bump(r,0,.049)*bump(y,-.029,.105)
   const tip=(men?.061:.044)*bump(y,-.098,.049)*bump(r,0,.065)
   const pout=.024*bump(y,-.197,.047)*bump(r,0,.127)
   return tip+bridge+pout+bone+brow-socket
 }
 function position(y,z,front=null){
  const [r,w,c]=sample(y),a=front??Math.sqrt(Math.max(0,1-(z/w)**2))
  return c+r*a+smooth(.016,.41,a)*stamp(y,z)
 }
 const side=(u,v)=>{
  const t=(.5-u)*TAU,y=lerp(rows[0][0],rows.at(-1)[0],v)
  const w=sample(y)[1],z=Math.sin(t)*w,a=Math.cos(t)
  return [position(y,z,a),y,z]
 }
 const faceStart12=b.norm.length
 skinGrid12(b,60,36,side,'dermis',(u,v)=>{
   const [x,y,z]=side(u,v),a=Math.abs(z)
   const blush=(.51*bump(a,.228,.077)*bump(y,-.119,.063)+.853*bump(a,0,.053)*bump(y,-.12,.056)+(men?.31:.07)*bump(a,.092,.118)*bump(y,.044,.086))*smooth(.08,.198,x)
   const ao=.337*(1-smooth(-.315,-.13,y))+.243*(1-smooth(-.342,.2,x))+.412*smooth(.099,.31,y)
   return face.clone().lerp(nose,blush).lerp(shade,ao)
 },true)
 // Smooth the lighting normal under the nose, leaving the cheek and
 // silhouette untouched. A small earthen bounce softens the down plane.
 for(let i=faceStart12;i<b.norm.length;i+=3){
   const [x,y,z]=[b.pos[i],b.pos[i+1],b.pos[i+2]]
   if(x<.316)continue
   const n=V().fromArray(b.norm,i)
   const k=.263*bump(z,0,.109)*bump(y,-.107,.061)
   n.lerp(V(1,.11,0),k).normalize().toArray(b.norm,i)
 }
 const speak=(y,z,h=.005)=>[position(y,z)+h,y,z]
 function line(path,width,colour,kind='dermis',n=8){
  const start=b.pos.length/3
  sweep(b,path,u=>typeof width==='number'?width*(.213+.79*Math.sin(u*PI)**.431):width(u),colour,{axis:[1,0,0],flat:.642,rings:6,n})
  addFinish11(b.coat(kind),colour,b.pos.length/3-start,start,.11,.05,.136)
 }
 const closed=[]
 for(const s of [-1,1]){
  const H=men?.064:older?.071:.078,w=men?.099:.106,oz=s*(.152+(men?.006:0))
  const lid=z=>Y-.019+((z-oz)/w)**2*.017+k*(z-oz)/w*s
  const ey=(z,t,layer=.0)=>{
    const h=(z-oz)/w,F=(t-h*s*k)/H
    return speak(Y+t,z,.006+layer+.049*(1.-h*h*.711-F*F*.592))
  }
  const start=b.pos.length/3
  const sclera=(u,v)=>{
    const a=PI*u,d=-Math.cos(a),q=Math.sin(a)**.858
    return ey(oz+w*d,(v-.517)*1.92*H*q+k*s*d)
  }
  skinGrid12(b,18,7,sclera,'china',(u,v)=>mix(0xfff2d7,0x936259,.32*v*v+.049))
  const pupil=(r,h,c,layer,z0=0,p=0)=>{
   skinGrid12(b,16,3,(u,v)=>{
    const a=u*TAU,z=oz-.012*s+z0+r*v*Math.cos(a),t=p+h*v*Math.sin(a)
    return ey(z,t,layer)
   },'glazing',(u,v)=>typeof c==='number'?c:c(u,v),true)
  }
  pupil(.054,H*.886,(u,v)=>mix(0x723318,0x201524,.574+.302*Math.sin(u*TAU)+.071*v),.005)
  pupil(.038,H*.762,0x221823,.008,0,.003)
  pupil(.011,.014,0xfff5dd,.011,-.019,.026)
  const rim=(v,d)=>curveLine12(9,u=>{let [x,y,z]=sclera(u,v);return [x+d,y,z]})
  line(rim(0,.003),.004,mix(0x8c3d33,face,.22))
  const lashes=b.pos.length/3
  line(rim(1,.006),u=>.003+.008*Math.sin(PI*u)**.65*(1+s*(u-.5)),edge,'locks',13)
  for(let i=start*3;i<b.pos.length;i+=3){
   const y=b.pos[i+1],z=b.pos[i+2],l=lid(z)
   const h=i>=lashes*3?l+.75*(y-Y-H*Math.sqrt(Math.max(0,1-((z-oz)/w)**2))*.866-k*(z-oz)/w*s):l
   closed.push([i,position(h,z)+(i>=lashes*3?.007:-.007),h])
  }
  const browBase=Y+(men?.126:.137)
  line(curveLine12(8,u=>{
    const z=s*(.064+u*.205)
    return speak(browBase+.026*Math.sin(PI*u)+(u-.5)*(men?.039:.012)-.023*u**3,z,.012)
  }),t=>.002+((men?.028:.018)+.0014*s)*(1-t)**.383*(.829+.509*Math.sin(t*PI)),older?mix(hair,edge,.47):hair,'locks')
  if(g>.014){
   line(curveLine12(7,u=>speak(Y-H-g+.028*u*u,s*(.148+.101*u),.004)),.0043,mix(shade,face,.311))
  }
  const z=.036*s
  b.coat('dermis').ov(position(-.124,z),-.124,z,.008,.006,.013,mix(shade,0x682519,.262),[.241*s,0,.3],7)
  if(id==='qin'||id==='tenant'||role==='tech')for(let j=0;j<3;j++){
   const u=.169+.025*j,y=-.121+.009*Math.cos(j*2+s)
   b.coat('dermis').ov(...speak(y,u*s,.00071),.006,.004,.005,mix(shade,face,.212),0,6)
  }
 }
 const width=smile?.117:men?.102:.092
 const y0=men?-.208:-.213
 line(curveLine12(9,u=>speak(y0-.01+sm*(2*u-1)**2,(u-.5)*width*1.83,.004)),.013,mix(face,0xbf483d,.26))
 line(curveLine12(11,u=>speak(y0+sm*(2*u-1)**2+.0037*(u-.47),(u-.5)*2*width,.01)),men?.01:.0086,lips)
 if(men&&id!=='qin'&&id!=='stone'){
  for(const s of [-1,1])for(let i=0;i<4;i++){
   line(curveLine12(5,t=>speak(-.146-.03*t*t-.009*i,s*(.013+t*(.133-.011*i)),.008)),.011,mix(edge,hair,i*.19),'locks',6)
  }
 }
 if(role==='auntie'||id==='deng'){
  for(const s of [-1,1]){
   const z=.158*s,tone=id==='deng'?0x583c33:0x584841
   const oval=curveLine12(26,u=>{
    const k=u*TAU
    return [.451-s*.343*.118*Math.cos(k),Y+.003+.097*Math.sin(k),z+.117*Math.cos(k)]
   })
   pipe12(b,oval,.009,'alloy',tone,6)
   pipe12(b,[[.41,Y+.01,s*.274],[.236,Y+.013,s*.349],[.023,Y+.011,s*.464],[-.058,Y-.009,s*.452]],.008,'alloy',tone,6)
   b.coat('alloy').ov(.415,Y+.012,s*.277,.014,.018,.02,0xa58147,0,7)
  }
  pipe12(b,[[.487,Y+.027,-.042],[.492,Y+.035,0],[.487,Y+.027,.042]],.009,'alloy',0x6b584e,6)
 }
 return closed
}
function closeFace12(geo,deltas){
 const f=new Float32Array(geo.attributes.position.array)
 for(const [i,x,y] of deltas){f[i]=x;f[i+1]=y}
 geo.morphAttributes.position=[new T.BufferAttribute(f,3)]
 return geo
}
// Individual crest lines are swept on the real oval cross-sections of
// the guide. The thinnest ones depart from the group at the tips. The
// distant infected LOD omits these extras, retaining the same silhouette.
function combSweep12(b,pts,radius,base,opt={},amount=5){
 const start=b.pos.length/3,rings=opt.rings||8,n=opt.n||9
 const count=Math.max(2,amount)
 const primary=tint(base),seed=seeded(41+start*7+(Math.floor(pts[0][0]*435)&127))
 const pigment=opt.paint
 sweep(b,pts,radius,base,{...opt,rings,n,paint:(t,u,v,k)=>{
   const c=pigment?pigment(t,u,v,k):primary
   return tint(c).clone().multiplyScalar(.78+.177*u+.069*Math.sin(k*6.71+t*1.842)+.056*Math.sin(t*16))
 }})
 addFinish11(b.coat('locks'),base,b.pos.length/3-start,start,.18,.16,.099)
 const ringsAt=[]
 let prev=0
 for(let i=0;i<=n;i++){
   const at=j=>V().fromArray(b.pos,3*(start+i*rings+j))
   const center=V()
   for(let j=0;j<rings;j++)center.add(at(j))
   center.multiplyScalar(1/rings)
   const u=at(0).sub(center)
   const v=at(1).sub(center).addScaledVector(u,-Math.cos(TAU/rings)).multiplyScalar(1/Math.sin(TAU/rings))
   const up=center.clone();up.x+=.046;up.y-=.049
   const unwrap=Math.atan2(up.dot(v)/Math.max(.00001,v.length()),up.dot(u)/Math.max(.00001,u.length()))
   if(!i)prev=unwrap
   const phi=prev+clamp(Math.atan2(Math.sin(unwrap-prev),Math.cos(unwrap-prev)),-.46,.46)
   prev=phi
   ringsAt.push({center,u,v,phi})
 }
 const tail=ringsAt[n].center.clone().sub(ringsAt[n-1].center).normalize()
 for(let k=0;k<count;k++){
   const delta=(k+.34+.317*seed())/count-.5,depth=(seed()-.27)*.277
   const ang=TAU*seed(),edge=2.44*delta
   const len=.014+.046*seed(),drift=(seed()-.5)*.06
   const pigment=mix(primary,primary.r>primary.b?0xd0906d:0xb0acbc,(k%3===0?.149:.081)*(.21+.792*seed()))
   const span=(k===0||k===count-1?.145:.094)*(1.079+.61*seed())
   skinGrid12(b,2,n,(u,t,j,i)=>{
    const {u:A,v:B,center,phi}=ringsAt[i],tip=smooth(.54,1,t)
    const w=1-.88*tip,a=phi+edge+(u-.5)*2*span*w+.117*Math.sin(ang+t*5.24)*(.27+tip)
    const radius=(j===1?1.1:1.004)+depth*.681+tip*.397
    const q=center.clone().addScaledVector(A,radius*Math.cos(a)).addScaledVector(B,radius*Math.sin(a))
    q.addScaledVector(tail,tip*len)
    q.z+=tip*(.013*delta+drift);q.y+=tip*tip*drift*.681
    if(i===n)q.z+=(j-1)*.000431
    return q.toArray()
   },'locks',(u,t,j)=>pigment.clone().multiplyScalar((j===1?1.092:.665)*(.91+.177*Math.sin(t*9+ang))))
 }
 return b
}
// Lay each open wave along the local tangent plane. Adjacent turns fall
// onto the curl below them. Avoid an end-on view of a repeated ring.
function spring12(b,x,y,z,t,shade,size){
 const r=V(x+.043,y-.061,z).normalize()
 const u=V(0,1,0).cross(r)
 if(u.lengthSq()<.101)u.copy(V(0,0,1).cross(r))
 u.normalize()
 const v=r.clone().cross(u).normalize(),center=V(x,y,z)
 const turn=.962*Math.cos(1.749*t)+.173
 const a1=u.clone().multiplyScalar(Math.cos(turn)).addScaledVector(v,Math.sin(turn))
 const a2=v.clone().multiplyScalar(Math.cos(turn)).addScaledVector(u,-Math.sin(turn))
 for(let j=0;j<2;j++){
   const path=curveLine12(9,f=>{
    const a=(f-.413)*(3.593+.433*Math.sin(t*.943)+.5*j),h=Math.sin(f*PI)
    return center.clone().addScaledVector(r,size*(.173+.762*h+.058*j)).addScaledVector(a1,size*(1.04*Math.sin(a)+.21*Math.sin(2*a)+.102*j)).addScaledVector(a2,size*(.537*Math.cos(a)+.303-.627*j-.681*f)).toArray()
   })
   combSweep12(b,path,u=>size*(.014+(.573-.141*j)*Math.sin(u*PI)**.659),j?mix(shade,0xe7dece,.105):shade,{n:10,rings:7,axis:r.toArray(),flat:.549},3)
 }
}
// Side part follows the ellipsoid, including the crown behind the headset.
// The older neighbours comb away from the face so the scarf stays visible.
// The apprentice has a lower, broken fringe and an asymmetric parting.
function part12(b,id,base){
 const young=id==='qin',tech=id==='tech',boss=id==='zhou'
 const dir=young||boss?1:-1
 const tone=tech?0xf19158:young?0xbf8068:0xe2d8ca
 const seed=seeded(id.charCodeAt(0)*123+id.length)
 const light=()=>mix(base,tone,(tech?.035:young?.028:boss?.102:.199)*(.13+.82*seed()))
 const hair=(pts,width,color,flat=.499,axis=[0,1,0],n=12)=>{
   combSweep12(b,pts,f=>.001+width*(.907+.111*Math.cos(PI*f))*(Math.sin(PI*f)**.573),color,{axis,n,rings:8,flat},5)
 }
 for(const s of [-1,1]){
   const count=dir===s?9:7
   for(let i=0;i<count;i++){
    const t=i/(count-1),front=1-t
    const part=-dir*((young?.097:tech?.139:boss?.089:.174)*front+.023)
    const dc=.133+front*.176,z=(s*.454+part*.217)
    const startX=.353-.719*t
    const point=(x,y,w,lift)=>{
     const p=V(x,y,w).normalize()
     const d=1+lift+.016*seed()
     return [-.014+p.x*.497*d,.039+p.y*(tech?.466:.506)*d,p.z*.474*d]
    }
    const up=dir===s?(boss?.104:tech?.14:young?.076:.05):.039
    const height=(boss?.122:young?.142:tech?.096:.161)*front
    hair([point(startX,.421,part,-.038),point(startX+.061*front,.502,part+s*dc*.69,.018+up*front),
     point(startX+.092*front,.337,s*.327+part*.44,.027+up*front),
     point(startX*.941,.09+height,z,.023),point(startX-.153,.042+height*.55,s*.451,-.037),
     point(startX-.231,-.084+.132*front,s*.393,-.11)],(.073+.023*seed())*(.76+.26*front),light())
   }
 }
 const fringe=young?7:tech?6:5
 for(let k=0;k<fringe;k++){
   const t=k/(fringe-1),h=.05*(seed()-.49)
   const L=young?.142+.052*Math.cos(4*k):.216+.067*t
   const a=(young?-.161:tech?-.209:-.144)+t*(young?.345:.258)
   const z=dir*a,extra=dir*(.076+.088*seed())
   if(tech||boss){
     hair([[.344,.322,z],[.409,.367+h,z+.031*dir],[.339,.451+h,z+.112*dir],[.151,.54+h,z+extra],[-.108,.493,z+extra]],.061+seed()*.047,light(),.561,[1,1,0])
   }else{
     const w=young?.053:.123
     hair([[.191,.461,z],[.329,.437+h,z+extra*.329],[.446,.303+h,z+extra*.666],[.479-.058*t,L+.038,z+extra],[.444-.07*t,L,z+extra+dir*w]],.049+seed()*.065,light(),.461,[1,.6,0])
   }
 }
}
function scooterShell12(b,coat){
 const seam=(t,u=1)=>{
  const a=TAU*t,w=Math.cos(a),v=Math.sin(a)
  const fall=1.514+.639*(1-smooth(.066,.731,w))+.226*(1-w)
  const h=lerp(.002,fall,u)
  const y=.176+.455*Math.cos(h)
  return [-.071+.563*Math.sin(h)*w,y,.538*Math.sin(h)*v]
 }
 skinGrid12(b,48,14,seam,'shell',coat,true)
 pipe12(b,curveLine12(64,u=>seam(u)),.026,'hide',0x3e3136,7)
 for(const s of [-1,1])pipe12(b,curveLine12(21,t=>{
   const a=lerp(.261,2.461,t)
   return [-.071+.56*Math.cos(a),.176+.451*Math.sin(a),.071*s]
 }),.022,'paint',0xfff5d2,7)
}
function scarf12(b,id,col){
 if(id==='stone')return
 const line=(u,k)=>{
   const t=u*TAU,w=Math.cos(t),v=Math.sin(t)
   const r=.399+smooth(.023,.564,w)*.079+.009*Math.cos(t*3)+.005*Math.sin(17*k+.58*Math.sin(t*3))
   const h=.197+.029*v+.011*Math.cos(4*t)+.009*w+.002*Math.cos(2*t+4*k)
   return [-.013+r*w,h+(.5-k)*(.109+.011*Math.cos(t*6)),r*.979*v]
 }
 skinGrid12(b,48,9,line,'weave',(u,v)=>mix(col,0x502a2d,.048+.146*v*v+.056*Math.sin(21*v-2*u)),true)
 for(const k of [.081,.933])pipe12(b,curveLine12(51,u=>line(u,k)),.0053,'weave',mix(col,0xffecd6,.419),5)
 if(id!=='stone'){
  b.coat('weave').ov(-.415,.195,-.233,.091,.104,.128,col,[.523,.3,.043])
  for(let i=0;i<2;i++){
   const start=b.pos.length/3
   sweep(b,[[-.413,.211,-.228],[-.486,.108,-.202-i*.081],[-.488,-.134+.103*i,-.184-i*.128],[-.458,-.221+.104*i,-.139-i*.173]],f=>.061+.011*Math.cos(5*f),col,{n:9,rings:8,axis:[-1,0,0],flat:.376})
   addFinish11(b.coat('weave'),col,b.pos.length/3-start,start,.064,.373,.091)
  }
 }
}

function reliefShape(role,id=role){
  const look=role==='porter'?BEARERS.find(o=>o.id===id):null,key=look?.id||role;
  if(streetPeople.has(key))return streetPeople.get(key);
  const porter=role==='porter',rider=role==='rider',tech=role==='tech',cook=role==='cook',granny=role==='auntie'||cook,helper=role==='staff';
  const coat=cook?0x9d4140:porter?(look?.coat||0x476587):rider?0xffb320:tech?0x278589:helper?0xd77936:granny?0x8c546b:0x54947b;
  const trim=porter?0x162c42:rider?0xc07015:tech?0x133e56:0x433540,ink=0x202536,strap=0x3d3c42,
    skin=0xffbc8b,shadow=0xd98b61,cream=0xffeed2,eyes=0x261e21,hair=porter?(id==='deng'?0x847877:id==='qin'?0x302329:0x39343a):tech?0x633729:cook?0x534952:granny?0x757180:0x32222a;
  const b=new Body(),bind=[],head=new Body(),worn=rider||tech||id==='deng';
  function bone(id){
    for(let k=bind.length/3;k<b.pos.length/3;k++)bind.push(id,id,0)
  }
  // Body space for hips and upper trunk. Arms are modelled down their
  // local y axes, in joint-to-joint lengths for the grip solver.
  b.ov(0,-.042,0,.181,.164,.281,ink,0,14);bone(0);
  b.ov(.004,1.113,0,.195,.237,.282,trim,0,12);bone(1);
  b.tube(0,1.32,0,.249,.537,coat,14,.281);
  b.ov(0,1.411,0,.226,.279,.346,coat,0,14);
  b.ov(0,1.067,0,.246,.158,.29,coat,0,12);
  b.tube(0,1.638,0,.129,.26,skin,12,.146);
  b.torus(0,1.617,0,.169,.066,trim,[PI/2,0,0],14);
  b.rod([.226,1.014,0],[.262,1.542,0],.021,trim);
  b.box(.243,1.537,0,.061,.071,.065,0x878893);
  if(helper){
    b.torus(.002,1.596,0,.18,.053,0x72a585,[PI/2,0,0],13);
    b.box(.23,1.271,.053,.06,.212,.338,0x935235,0,.022);
    b.box(.264,1.34,.053,.013,.023,.285,cream)
  }
  if(worn){
    b.box(-.338,1.353,0,.328,.613,.615,id==='deng'?0xffc63a:coat,0,.079);
    b.box(-.493,1.33,0,.051,.177,.612,trim,0,.02);
    b.box(-.488,1.564,0,.08,.058,.547,cream);
    for(const s of [-1,1])sweep(b,[[-.361,1.394,s*.226],[-.209,1.633,s*.22],[.039,1.693,s*.218],[.213,1.44,s*.201],[.156,1.137,s*.256],[-.38,1.22,s*.24]],.037,strap,{n:13,rings:5});
    for(const s of [-1,1])b.box(.214,1.432,s*.189,.062,.131,.104,cream,0,.01)
  }
  if(porter){
    // Blue work shirt, cotton towel over the free shoulder, old waist sash.
    b.tube(0,1.094,0,.306,.151,0x76513a,15,.291);
    b.box(.305,1.084,-.035,.068,.14,.227,0xb69c73,0,.026);
    sweep(b,[[-.25,1.12,-.21],[-.19,1.57,-.21],[.006,1.694,-.229],[.21,1.534,-.213],[.286,1.283,-.19]],.083,cream,{n:13,rings:7});
    b.box(.256,1.292,-.202,.116,.26,.192,cream,[0,.23,-.12],.044);
    b.box(.311,1.191,-.2,.031,.033,.183,0x5297a2);
    // The leader's red rope and knotted tail are visible from behind too.
    if(id==='zhou'){
      for(let i=0;i<3;i++)b.torus(-.25,1.337+i*.027,.116,.233,.032,i===1?0xff6940:0xbd3424,[.27,1.29,-.08],14);
      sweep(b,[[-.34,1.35,.27],[-.28,1.173,.29],[-.349,.938,.228]],.027,0xee4128,{rings:7,n:7})
    }
  }
  if(cook){
    // Brick-red knit, indigo shop apron and stitched front pocket, as in
    // the ferry illustration. The enamel food tin is kept upright in motion.
    const apron=0x344463;
    b.tube(0,1.041,0,.306,.272,apron,16,.329);
    b.box(.244,1.331,0,.093,.54,.431,apron,0,.045);
    b.box(.298,1.166,0,.022,.16,.298,0x485677,0,.018);
    b.box(.314,1.243,0,.014,.014,.294,0xddc093);
    for(const s of [-1,1]){
      sweep(b,[[.259,1.509,.176*s],[.126,1.628,.193*s],[-.015,1.656,.196*s],[-.195,1.546,.183*s],[-.246,1.104,.116*s]],.033,apron,{n:12,rings:6});
      b.ov(.296,1.514,.171*s,.016,.022,.021,0xf6c475,0,7)
    }
  }
  bone(2);
  for(let i=0;i<2;i++){
    const k=3+i*3,j=9+i*3,s=i?1:-1;
    b.tube(0,-FEMUR*.5,0,.125,FEMUR+.079,ink,10,.151);
    b.box(0,-.155,s*.116,.221,.231,.083,strap,0,.027);
    b.ov(.009,-FEMUR,0,.129,.127,.112,ink,0,10);bone(k);
    b.tube(0,-TIBIA*.5,0,.081,TIBIA+.051,0x2a2f41,11,.132);
    b.tube(0,-.323,0,.107,.061,strap,10);bone(k+1);
    b.box(.067,.026,0,.411,.162,.225,0x444152,[0,0,0],.057);
    b.box(.061,-.064,0,.419,.057,.239,0xd7ccbb,0,.021);
    for(let j=0;j<3;j++)b.box(.062+.042*j,.116-.008*j,0,.018,.018,.107,cream);
    bone(k+2);
    b.tube(0,.021,0,.11,1.061,coat,11,.132);
    b.ov(0,.455,0,.129,.331,.131,coat,0,9);
    if(worn)b.tube(0,.154,0,.127,.169,cream,11,.14);
    b.ov(0,-.434,0,.116,.249,.112,trim,0,8);bone(j);
    b.tube(0,0,0,.077,1.069,coat,11,.114);
    b.tube(0,-.415,0,.089,.166,trim,10);bone(j+1);
    b.ov(0,-.017,0,.091,.112,.077,worn?strap:skin,0,9);
    b.ov(.056,.022,-s*.051,.056,.074,.035,worn?ink:skin,0,8);bone(j+2)
  }
  const body=b.geo();
  body.userData.inverse=Array.from({length:19},()=>new T.Matrix4());
  body.setAttribute('link',new T.BufferAttribute(new Uint8Array(bind),3));
  const pigment=new Float32Array(bind.length/3*4);
  for(let i=0;i<bind.length/3;i++)for(let k=0;k<3;k++)pigment[4*i+k]=b.col[3*i+k]**(1/2.2);
  body.setAttribute('pigment',new T.BufferAttribute(pigment,4));
  body.setAttribute('uv',new T.BufferAttribute(new Float32Array(bind.length/3*2),2));
  body.boundingSphere=new T.Sphere(V(0,1.15,0),1.91);
  // A rounded forehead and short, soft chin inside a separately constructed
  // helmet opening. The reflective centre stripe follows the curved shell.
  const delta12=faceShell12(head,role,id,hair)
  neighbourhoodHair(head,role,hair,id);
  if(rider){
    // A domed, open-faced scooter helmet with ear covers and a short brim.
    scooterShell12(head,coat);
    head.ov(.294,.209,0,.347,.074,.468,0xa15b26,[0,0,-.079],16);
    head.ov(.291,.231,0,.341,.072,.471,0xffc042,[0,0,-.079],16);
    for(const s of [-1,1]){
      head.ov(-.106,.026,s*.415,.339,.331,.116,coat,0,16);
      head.tube(.011,-.061,.519*s,.084,.044,ink,12,.084,[PI/2,0,0]);
      sweep(head,[[.061,-.011,s*.453],[.144,-.199,s*.356],[.204,-.338,s*.164],[.204,-.366,0]],.025,strap,{n:8,rings:6});
    }
    head.box(.374,-.152,.217,.029,.061,.15,0xf8dfb5,[.227,.48,0],.009);
    head.box(.39,-.148,.221,.028,.044,.061,0xe9b682,[.227,.48,0],.009)
  }else if(tech){
    for(const s of [-1,1]){
      head.tube(-.009,.035,.443*s,.143,.129,ink,13,.153,[PI/2,0,0]);
      head.tube(-.009,.034,.51*s,.103,.018,0xfbb640,13,.103,[PI/2,0,0])
    }
    sweep(head,[[0,.047,.456],[0,.406,.326],[0,.514,0],[0,.406,-.326],[0,.047,-.456]],.058,ink,{rings:6,n:13});
    sweep(head,[[0,.018,.469],[.238,-.143,.438],[.427,-.196,.168]],.018,ink,{rings:6,n:8});
    head.box(.42,-.191,.144,.089,.065,.109,ink,0,.023);
    head.box(.401,.152,.12,.018,.051,.171,cream,[.21,.47,.29],.009)
  }else if(porter){
    for(const s of [-1,1]){
      if(id==='zhou'||id==='deng')for(let i=0;i<6;i++){
       const t=i/5,z=s*(.423-t*.049)
       combSweep12(head,[[.068,.197,z],[.074-.063*t,.129,z+s*.025],[.039-.199*t,.062,z+s*.018],[-.069-.069*t,.048-t*.026,z-.011*s]],
        u=>.002+.029*Math.sin(PI*u)**.563,i%2?0x807578:0x655961,{axis:[0,0,s],n:6,rings:5},2)
      }
    }
    if(id!=='qin'){
      const scarf=id==='deng'?0xd07126:id==='stone'?0x2e493e:0xf1dabc;
      scarf12(head,id,scarf)
    }
    if(id==='stone'){
     head.coat('weave').ov(-.074,.324,0,.494,.328,.503,0x2e443c,0,26)
     head.coat('weave').tube(-.027,.241,0,.486,.116,0x213b35,30,.49)
     head.coat('hide').ov(.296,.238,0,.293,.034,.447,0x41534b,[0,0,-.136],22)
     for(const s of [-1,1])pipe12(head,[[.399,.26,.061*s],[.343,.461,.068*s],[.169,.611,.079*s],[-.074,.658,.071*s],[-.317,.6,.053*s],[-.461,.529,.041*s]],.008,'weave',0x526355,5)
    }
  }
  const data={geo:closeFace12(head.geo(),delta12),body};
  streetPeople.set(key,data);return data
}
class CourierRig{
  constructor(scene,role='rider',id=role){
    this.role=role;
    const root=this.root=group(scene),rig=this.rig=group(root);
    rig.matrixAutoUpdate=false;
    this.shadow=blob(root,0,0,1.58,1.24);
    this.upper=group(rig);this.hips=group(rig);this.chest=group(this.upper);
    if(role==='porter'){
      this.pole=group(this.chest);
      porterStick(this.pole)
    }
    if(role==='cook'){
      this.tin=group(this.chest);
      const b=new Body();
      b.tube(0,-.276,0,.182,.27,0xfff1d3,16,.17);
      for(const y of [-.395,-.305,-.153])b.tube(0,y,0,.19,.027,0x206b80,16);
      b.ov(0,-.131,0,.192,.054,.192,0x278498,0,12);
      b.tube(0,-.069,0,.056,.045,0x224556,10);
      sweep(b,[[-.18,-.255,0],[-.185,-.039,0],[-.113,0,0],[.113,0,0],[.185,-.039,0],[.18,-.255,0]],.016,0xd1b998,{n:15,rings:5});
      b.done(this.tin)
    }
    const street=reliefShape(role,id);
    this.head=meshAt(this.chest,street.geo,PLAIN);this.head.castShadow=this.head.receiveShadow=true;
    this.shut12=.43+(this.root.id%397)*.09217;
    const arms=this.arms=[-1,1].map(s=>armJoints(this.upper,s));
    const legs=this.legs=[-1,1].map(s=>legJoints(this.hips,s,false));
    this.body=crewBody(rig,null,{arms,legs,hips:this.hips,chest:this.chest},this.upper,street.body);
    if(id==='dispatch'){
      this.pistol=gunObject(3,[0,0,0],arms[1].hand,false);
      this.pistol.g.position.set(.051,.178,-.055);
      this.pistol.g.scale.setScalar(1.17)
    }else if(SELF_DEFENCE[role]){
      this.tool=group(arms[0].hand);
      streetTool(this.tool,role)
    }
  }
  tip(){return this.root.visible&&this.pistol?.g.visible?this.pistol.tip.getWorldPosition(V()):null}
  pose(c,t){
    const {root,upper,chest,head,body,hips,arms,legs}=this;
    const blink=(t+this.shut12)%(4+.623*Math.cos(this.shut12))
    head.morphTargetInfluences[0]=c.hp<=0?1:smooth(0,.091,blink)*(1-smooth(.119,.212,blink));
    const down=c.hp<=0,waiting=!c.free,move=clamp((c.v||0)/3,0,1),hurt=(c.hit||0)*.56;
    const p={x:c.x,z:c.z,a:c.a,v:c.v||0,pose:c.phase,heading:c.v>.15?Math.atan2(c.vz,c.vx):c.a};
    if(Math.abs(turn(p.a,p.heading))>1.6)p.a=p.heading;
    const cycle=travelStride11(p,.94,this.plan11,this.role==='rider'?1.077:1.021),breath=.013*Math.sin(t*3.2);
    root.position.set(c.x,0,c.z);root.scale.setScalar(this.role==='rider'?1.077:1.021);
    const parry=clamp(1-(c.parry||0)/.43,0,1),bat=c.parry?Math.sin(PI*parry):0;
    const aim=this.pistol?clamp(c.raise/.22,0,1):0,kick=this.pistol?c.kick/.128:0,reload=this.pistol?Math.sin(PI*c.load/ARMS[3].reload):0;
    const lean=down?-1.18:move*(cycle.lean-.117)-hurt*.48-(waiting?.166:.023)-.177*bat-.045*aim;
    const height=solveStance(hips,legs,p,move,breath,0,0,down,false,waiting?.74:0,cycle);
    const twist=cycle.twist*move*.874,roll=cycle.roll*move*.65;
    upper.rotation.set(roll,-p.a+twist,lean,'YXZ');
    upper.position.copy(hips.position).sub(V(0,WAIST,0).applyQuaternion(upper.quaternion));
    chest.rotation.y=.027*move*Math.cos(c.phase)+.28*bat*(.41-parry);
    if(this.tool)this.tool.visible=!down&&(this.role==='cook'||!!c.parry);
    if(this.pistol?.bolt)this.pistol.bolt.position.x=-.061*kick;
    head.rotation.set(-roll*.54,-chest.rotation.y-.7*twist+.077*Math.sin(t*1.64),-.023-lean*.67-.18*hurt,'YXZ');
    head.position.set(.026,1.965+breath,0);
    const swing=this.pole&&c.strike?Math.sin(PI*clamp((1.4-c.strike)/.45,0,1)):0;
    if(this.pole){
      this.pole.visible=!down;
      this.pole.position.set(c.lift?.54:.051+.566*swing,c.lift?1.566:1.579-.338*swing,c.lift?.33:.461-.232*swing);
      this.pole.rotation.set(0,c.lift?-.51:swing*1.338,c.lift?1.392:.084+.035*Math.sin(c.phase)-swing*.218,'YXZ');
    }
    for(const arm of arms){
      const s=arm.s,m=Math.sin(c.phase)*s*move;
      const origin=V(.006,1.544,.279*s).applyQuaternion(chest.quaternion);
      const hand=V(.19+m*.343,1.015+.103*m+.071*Math.abs(m)+breath,.393*s);
      if(this.tin){
        this.tin.visible=!!c.carry;
        if(s>0&&c.carry){
          hand.set(.313+.12*m,1.075+.054*m,.456);
          this.tin.position.copy(hand);this.tin.rotation.z=-lean
        }
        if(s<0&&c.point)hand.set(.817,1.53+.046*Math.sin(t*4),-.243);
        else if(s<0&&(c.wave>0||c.wait>0))hand.set(.483,1.51+.131*Math.sin(t*5),-.267+.116*Math.sin(t*7))
      }
      if(s<0&&this.role==='rider')hand.set(.306,1.096+.054*m,.035);
      if(waiting||c.repair)hand.set(.446,1.087+Number(!!c.repair)*.236,.242*s);
      if(this.pole&&s>0&&!down)hand.copy(V(c.lift?-.083:.354,0,0).applyQuaternion(this.pole.quaternion).add(this.pole.position));
      if(this.pistol)hand.set(.453+.195*aim-.056*kick-.118*reload+(s<0?.071:0),1.267+.198*aim+.043*kick-.08*reload+breath-(s<0?.064:0),s<0?-.091-.151*reload:.083);
      if(s<0&&this.tool?.visible){
        if(c.parry)hand.set(.206+.469*bat,1.32+.157*Math.cos(PI*parry),-.396+.181*bat);
        else if(!c.point&&!c.wave&&!c.wait)hand.set(.35+.114*m,1.197+.105*m,-.443)
      }
      solveGrip(arm,chest,origin,hand,V(-.499,-1,.414*s),V(-.07,-.13,0),...ARM_BONES[0]);
      if(this.pistol)arm.hand.rotation.set(s<0?-.328:0,-.35*reload,-.384*(1-aim)+.175*kick-.66*lean+.43*reload+(s<0?.42:0),'YXZ');
      else if(s<0&&this.tool?.visible)arm.hand.rotation.set(.13,c.parry?1.03-2.31*parry:.38,c.parry?.51-.7*bat:.91+.083*m,'YXZ');
      else arm.hand.rotation.set(0,s*.26,.43+.4*m)
    }
    body.sync()
  }
}


// Everyday objects pivot with the assisting hand. Fang keeps the
// enamel lunch tin in her other hand all the way down to the ferry.
function streetTool(parent,role){
  const b=new Body();
  if(role==='cook'){
    for(const s of [-1,1]){
      b.rod([-.23,.012,.023*s],[1.02,.012,.125*s],.042,0xffca6d,.023,7);
      b.rod([-.25,.012,.023*s],[-.089,.012,.035*s],.045,0xb8321b,.045,7);
      b.rod([-.152,.012,.031*s],[-.117,.012,.033*s],.046,0xffe2a3,.046,7)
    }
  }else if(role==='rider'){
    b.rod([-.083,0,0],[.262,0,0],.062,0x453529);
    b.box(.381,.072,0,.42,.443,.353,0xf4ab22,0,.054);
    b.box(.381,.215,0,.448,.044,.37,0x333941);
    b.box(.596,.047,0,.036,.064,.303,0xfff1be)
  }else if(role==='tech'){
    b.rod([-.103,0,0],[.566,0,0],.067,0xce6139);
    b.rod([.303,0,0],[.61,0,0],.062,0x838e96);
    for(const i of [-1,1])b.rod([.531,0,0],[.739,.135*i,0],.073,0xd2dad7,.052)
  }else if(role==='staff'){
    b.rod([-.148,0,0],[.37,0,0],.077,0x233449);
    b.rod([.338,0,0],[.625,0,0],.088,0xc7a164,.163);
    b.rod([.624,0,0],[.665,0,0],.15,0xfff3b8)
  }else{
    b.rod([-.143,0,0],[.917,0,0],.035,0x293441);
    b.rod([.106,0,0],[.832,0,0],.145,role==='auntie'?0xe25247:0x55a997,.037,9);
    b.rod([.326,0,0],[.384,0,0],.121,0xffe1a4,.113,9)
  }
  b.done(parent)
}
function porterStick(parent){
  const b=new Body();
  b.rod([-1.315,0,0],[1.251,0,0],.064,0xc58939);
  for(let j=-4;j<=4;j++){
    const x=j*.283;b.rod([x,0,0],[x+.024,0,0],.071,0xeeb756);
    if(Math.abs(j)===4)b.rod([x-.062,0,0],[x+.089,0,0],.071,0x815131)
  }
  for(let i=0;i<4;i++)b.torus(-.85+i*.061,-.164,0,.221,.039,i%2?0xef3d22:0xb71823,[0,PI*.5,0],13);
  sweep(b,[[-.693,-.262,.19],[-.637,-.113,.218],[-.585,-.417,.266],[-.527,-.586,.37]],.037,0xf9522d,{rings:7,n:7});
  b.done(parent)
}
function showTravellers(view,g,end){
  view.sentry=null;
  const pool=view.locals??=new Map();
  for(const rigs of pool.values())for(const rig of rigs)rig.root.visible=false;
  for(const u of g.city?.travellers||[]){
    if(u.deck||!view.near(u.x,u.z,3)||!g.revealed(u)||u.gone)continue;
    const key=u.role==='porter'||u.id==='dispatch'?u.id:u.role;
    if(!pool.has(key))pool.set(key,[]);
    const rigs=pool.get(key);
    let rig=rigs.find(m=>!m.root.visible);
    if(!rig){rig=new CourierRig(view.scene,u.role,u.id);rigs.push(rig)}
    rig.rig.matrix.copy(view.basis);rig.root.visible=true;rig.shadow.visible=true;
    rig.plan11=g.city.plan;rig.pose(u,g.time+end);
    if(u.aboard!==undefined)rig.root.position.y+=.246;
    rig.root.position.y+=cityRise(g.city.plan,u.x,u.z);
    if(u.id==='dispatch'){view.sentry=rig;rig.root.position.y=SCHOOL_POST.y;rig.shadow.visible=false}
    if(u.id==='cook'&&end>0){
      const p=clamp(end/.891,0,1),q=view.map.craft.root;
      rig.root.position.set(lerp(u.x,q.position.x-.25,p),p*1.05+Math.sin(PI*p)*.49,lerp(u.z,q.position.z-.54,p));
      rig.root.scale.setScalar(1.02-p*.406);rig.root.visible=p<.987;rig.shadow.visible=false
    }
    if(g.city.plan.id==='roof'&&end>0){
      const p=clamp((end-.21)/.864,0,1),q=view.map.craft.root;
      const seat=V(.49,1.078,.09).applyQuaternion(q.quaternion).add(q.position);
      rig.root.position.set(lerp(u.x,seat.x,p),Math.sin(PI*p)*.75+seat.y*p,lerp(u.z,seat.z,p));
      rig.root.scale.setScalar(1.02-p*.631);rig.root.visible=p<.975;rig.shadow.visible=false
    }
  }
}


// A fitted scalp with a raised frontal hairline and a low nape. Locks run
// over its surface so there are no bare spots at the gameplay camera pitch.
// All strands, cap and brows are baked into the head's indexed draw.
function neighbourhoodHair(b,role,hair,id){
  const cook=role==='cook',perm=role==='auntie',cap=role==='staff',
    porter=role==='porter',tech=role==='tech',rider=role==='rider';
  const grey=cook||perm||porter,base=tint(hair),light=mix(base,grey?0xe4d4ba:0xd29163,cook?.40:perm?.31:porter?.19:.123);
  const dark=base.clone().multiplyScalar(.56),rx=.497,ry=tech?.466:.506,rz=.474;
  const start=b.pos.length/3,steps=28,N=11;
  for(let j=0;j<=N;j++)for(let i=0;i<=steps;i++){
    const t=TAU*i/steps,front=Math.cos(t),s=Math.sin(t),w=j/N;
    const hem=1.088+.665*(1-front)+.056*Math.sin(4*t)-.193*s**8;
    const a=hem*w,x=Math.sin(a)*front,y=Math.cos(a),z=Math.sin(a)*s;
    const q=(rider||cap||id==='stone'?.937:1)*(1+.016*Math.cos(t*7)*Math.sin(a)+(w>.93?-.045:0));
    b.pos.push(-.014+rx*q*x,.039+ry*q*y,rz*z*q);
    b.norm.push(x,y,z);
    const shade=base.clone().lerp(dark,.17+.62*w*w);
    b.col.push(shade.r,shade.g,shade.b);
    if(i&&j){
      const k=start+j*(steps+1)+i,h=k-steps-1;
      b.index.push(k-1,h-1,k,k,h-1,h)
    }
  }
  function wave(path,width,tip=.06,colour=base,flat=.58,steps=9,axis=[0,1,0]){
    colour=tint(colour);
    const high=mix(colour,light,.53),root=mix(colour,dark,.39);
    combSweep12(b,path,t=>width*(.011+(.956+.09*Math.cos(t*PI))*(Math.max(0,Math.sin(PI*t))**.59)*(1-.42*t)+tip*t),colour,
      {n:steps,rings:7,axis,flat,paint:(f,u,v)=>u>.73&&f<.76?high:u>0?colour:root})
  }
  // Ears and the two small wedges of hair in front are never covered by
  // a full sphere. The shorter taper stays clear of the glasses and eyes.
  for(const s of [-1,1]){
    wave([[.034,.28,.307*s],[.201,.20,.367*s],[.222,.067,.382*s],[.185,-.078,.386*s]],.082,.029,hair,.64,7,[0,0,s]);
    b.ov(.013,-.063,.414*s,.088,.114,.064,0xfab381,0,10);
    b.ov(.044,-.057,.469*s,.05,.063,.014,0xcf7e57,[0,.13*s,0],8)
  }
  // Back locks follow the skull, reaching the collar without a bald patch
  // or a gap when the camera crosses the parting.
  b.ov(-.199,.011,0,.299,.389,.398,dark,0,16);
  if(!rider)for(let j=-2;j<=2;j++){
    const z=j*.139,h=.029*j*j;
    wave([[-.155,.431-h,z],[-.342,.348-h,z],[-.46+h,.122,z*1.12],
      [-.459+h,-.112,z*1.08],[-.324+h*.43,-.327+h*.55,z*.814]],.128,.071,j%2?mix(hair,dark,.34):hair,.53,10,[-1,.3,0])
  }
  if(rider||cap){
    for(let j=-2;!rider&&j<=2;j++){
      const z=j*.123,edge=Math.abs(j)*.045;
      wave([[.187,.351,z],[.342-edge,.274,z],[.39-edge,.222,z+.04],[.405-edge,.15+.014*j,z+.071]],.079,.023,hair,.73,7)
    }
    if(rider)return;
    // The volunteer wears a faded canvas sun hat with a broad, soft brim.
    b.coat('weave').ov(-.051,.409,0,.508,.243,.522,0xdbb477,[0,0,-.079],34)
    b.coat('weave').tube(-.044,.339,0,.551,.255,0xd8ac67,38,.487,[0,0,-.067])
    b.coat('hide').tube(-.051,.265,0,.559,.094,0x895337,45,.554,[0,0,-.067])
    skinGrid12(b,48,5,(u,v)=>{
      const a=TAU*u,r=.491+v*.19
      return [r*Math.cos(a)-.023,.208+.014*Math.sin(3*a)-.029*r*Math.cos(a)-.024*v**1.49,r*Math.sin(a)]
    },'weave',(u,v)=>mix(0xc3935e,0xf1ce86,v))
    pipe12(b,curveLine12(52,t=>[-.023+.681*Math.cos(t*TAU),.184+.014*Math.sin(3*t*TAU)-.0197*Math.cos(t*TAU),.681*Math.sin(t*TAU)]),.012,'weave',0xffdb8c,6)
    return
  }
  if(cook){
    // Grey waves combed across the temples into a tied low bun.
    for(const s of [-1,1]){
      for(let i=0;i<6;i++){
        const t=i/5,a=.35-t*.712,h=Math.sqrt(1-(a/.53)**2);
        const col=i===1||i===4?mix(hair,0xc8bcb7,.365):i%2?hair:mix(hair,0xf4d3b5,.073);
        const sweep=s*.032*(1-t)+.026*Math.sin(2.3*i),part=-.123+.077*t;
        wave([[a,.53*h+.034,part],[a+.025+sweep,.45*h+.066,.271*h*s+part*.27],
          [a-.063+sweep,.229*h+.109,.446*h*s],[a-.2,.09,.437*h*s],
          [-.445,-.028,.119*s]],.109+.015*Math.cos(i*3.8),.041,col,.59,12);
      }
      wave([[.293,.438,-.041],[.411,.31,.159*s],[.318,.229,.329*s],[.155,.105,.431*s]],.104,.015,light,.47);
      wave([[.296,.329,.219*s],[.292,.184,.366*s],[.145,.124,.427*s],[-.163,.048,.417*s]],.071,.016,0x9e9190,.48);
      b.ov(-.456,.042,s*.04,.117,.129,.141,0x8a3121)
    }
    b.ov(-.519,-.035,0,.231,.218,.252,0x514a4e,0,15);
    for(let i=-2;i<=2;i++){
      const k=1-Math.abs(i)*.086;
      wave([[-.481,.131,.071*i],[-.655,.154*k,.094*i],[-.732*k,-.054,.093*i],[-.549,-.226*k,.071*i]],.089,.05,i%2?hair:0x75666a,.72,8)
    }
    return
  }
  if(perm){
    // Curls at the nape are visible as she turns away from the camera.
    for(let i=-3;i<=3;i++){
      const z=.117*i,y=.119+.061*Math.cos(i*4.3),x=-.447*Math.sqrt(1-z*z/.219);
      b.ov(x,y,z,.114,.16,.126,i%2?mix(hair,dark,.19):hair,[.09,i*.26,.36],10);
      wave([[x-.061,y+.09,z-.071],[x-.117,y+.053,z],[x-.126,y-.018,z+.035],
        [x-.096,y-.064,z-.02]],.032,.014,light,.65,6,[1,0,0])
    }
    // Short lilac-grey waves, tighter curls over the ears.
    for(let j=0;j<32;j++){
      const t=j*2.397,a=.11+Math.sqrt((j+.27)/32)*1.105;
      const front=Math.cos(t),s=Math.sin(t),v=a+.38*(1-front);
      const x=.443*Math.sin(v)*front,z=.442*Math.sin(v)*s,y=.045+.469*Math.cos(v);
      b.coat('locks').ov(x,y,z,.065,.061,.074,j%4===1?mix(hair,light,.238):hair,[s*.41,t,.31],12)
      spring12(b,x,y,z,t,j%2?hair:mix(hair,light,.179),.118)
    }
    return
  }
  if(id==='stone')return;
  if(porter){part12(b,id,hair);return}
  // Swept crop on the resident; the repair worker has a shorter copper
  // forelock that parts behind the headset. Vary the part and the crown.
  for(let j=-2;j<=2;j++){
    const z=.139*j,dh=j*j*.029;
    wave([[-.046,ry+.029,z*.71],[-.241,ry-.012-dh,z],[-.433,.323-dh,z*.99],
      [-.471,.054-dh,z*.854],[-.417,-.209,z*.64]],.123,.034,j%2?hair:mix(hair,light,.27),.72,10);
  }
  if(tech)part12(b,'tech',hair)
  if(tech)return;
  for(let j=0;j<5;j++){
    const d=.146*j,h=.027*j;
    wave([[.311-d,.387+h*.17,-.195],[.301-d,.48+h*.16,-.025],[.272-d,.47+h*.06,.183],
      [.243-d,.341,.361],[.13-d*.84,.14,.441]],.138,.024,j%2?0x4a302d:hair,.74,12)
  }
  wave([[.262,.401,-.182],[.389,.396,.042],[.395,.263,.219],[.218,.151,.368]],.114,.04,hair,.79);
  wave([[.264,.329,-.154],[.371,.206,-.106],[.446,.167,.044],[.419,.21,.162]],.061,.028,0x50332f,.64);
  for(let i=0;i<3;i++)wave([[.311-i*.152,.377,-.172],[.261-i*.173,.404,-.26],[.218-i*.19,.259,-.429],[.109-i*.181,.069,-.449]],.097,.034,hair,.72)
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
    const plan=(g.slope10||g.city?.plan),level=cityRise(plan,q.x,q.z);
    for(const [j,r] of rim.entries())this.points.setXYZ(j+1,r.x,cityRise(plan,q.x+r.x,q.z+r.z)-level,r.z);
    this.points.needsUpdate=true;
    this.root.position.set(q.x,.055+level,q.z);
    for(let j=0;j<this.count;j++){
      const a=2.3999632*j+.129*rnd(),dx=Math.cos(a),dz=Math.sin(a);
      const d=Math.sqrt((j+.31)/this.count)*q.r*(.769+.231*rnd());
      if(g.island.ray(q.x,q.z,dx,dz,d+.043,.03)<d)continue;
      const x=dx*d,z=dz*d;
      if(!g.revealed({x:q.x+x,z:q.z+z}))continue;
      this.sparks.push({x,z,a,rise:cityRise(plan,q.x+x,q.z+z)-level,t:rnd()*TAU,s:.28+.91*rnd()**1.71+.329*(1-d/q.r)})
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
      dummy.position.set(m.x,.009+m.rise,m.z);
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
        const pos=v.models[q.owner].palm();q.from={x:pos.x,y:pos.y-cityRise((g.slope10||g.city?.plan),pos.x,pos.z),z:pos.z}
      }
      const pos=thrownArc(q,f);
      proj.visible=g.revealed(pos)&&v.near(pos.x,pos.z,2);
      proj.position.set(pos.x,pos.y+cityRise((g.slope10||g.city?.plan),pos.x,pos.z),pos.z);proj.rotation.set(f*PI,-q.a,-f*TAU*(k?1:2),'YXZ');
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
// A working cargo shed, readable both from the bridge and at the door.
// All fittings sit on the existing footprint and share two merged meshes.
function freightFacade(b,o,root){
  const {w,d,h}=o,s=w/2,z=d/2,metal=0x365355,rib=0x638483,tar=0x20353b,
    cream=0xd8c7a1,amber=0xffac32,roof=0x397273,lit=new Body();
  // Long profiled roof sheets, two raised banks of wired skylights.
  b.box(0,h+.095,0,w+.48,.26,d+.47,roof);
  for(let i=-11;i<=11;i++)b.box(i*.567,h+.241,0,.072,.092,d+.34,rib);
  for(const k of [-1,1]){
    b.box(k*(s+.164),h+.169,0,.145,.414,d+.54,metal);
    b.box(0,h+.208,k*(z+.18),w+.52,.36,.173,tar);
    const tx=k*2.981;
    b.box(tx,h+.311,-.69,2.478,.266,7.943,tar);
    for(let j=0;j<6;j++){
      const p=-3.89+j*1.278;
      b.box(tx,h+.48,p,2.296,.087,1.151,j===2&&k<0?0x365761:0x77a4a7);
      b.box(tx-.72,h+.531,p,.165,.027,1.15,0x9ab9b4);
      b.box(tx,h+.54,p,.069,.054,1.187,metal)
    }
    for(const i of [-1,1])b.box(tx+i*1.163,h+.456,-.689,.094,.175,7.994,cream);
    const wing=k*4.063;
    // Side cladding and closed roller bays flank the open personnel door.
    for(let i=0;i<22;i++)b.box(k*(s+.054),2.35,-z+.305+i*.59,.113,4.398,.095,rib);
    b.box(wing,1.811,z+.086,4.808,3.66,.201,metal);
    b.box(wing,1.692,z+.206,3.897,3.297,.131,tar);
    for(let i=0;i<13;i++)b.box(wing,.177+i*.246,z+.298,3.744,.213,.09,i===2?amber:0x889894);
    for(const j of [-1,1]){
      const p=wing+j*2.062;
      b.box(p,1.744,z+.287,.221,3.47,.332,tar);
      for(let i=0;i<3;i++)b.box(p,.376+i*.421,z+.464,.209,.178,.051,amber,[0,0,-.28*k]);
      b.box(p,3.047,z+.61,.096,1.524,.086,metal,[.71,0,0])
    }
    b.box(wing,3.468,z+.444,4.426,.237,.647,metal);
    b.box(wing,3.486,z+.786,1.165,.118,.11,tar);
    lit.box(wing,3.474,z+.844,1.072,.08,.059,0xffdd85);
    // Boxed sodium lamps beside the loading-bay sign.
    b.box(k*4.346,h+.969,z+.351,.827,.451,.321,tar,0,.051);
    lit.box(k*4.346,h+.978,z+.52,.68,.297,.156,0xffc65a,0,.035);
    for(const t of [-1,1])b.box(k*4.346+.161*t,h+.97,z+.612,.024,.318,.046,metal);
    b.box(k*(DOOR_HALF+.11),1.648,z+.214,.214,3.236,.385,amber)
  }
  b.box(0,h-.652,z+.362,w+.51,1.118,.787,metal);
  b.box(0,h-.919,z+.818,w+.49,.211,.284,amber);
  b.box(0,h-.21,z+.615,w+.685,.192,1.12,tar);
  b.box(0,h+.855,z+.322,7.816,1.657,.281,tar,[-.61,0,0]);
  const sign=placard(root,0,h+.954,z+.467,7.584,1.479,o.name,'#124643','#ffdc87');
  sign.rotation.x=-.61;sign.material.emissiveMap=sign.material.map;sign.material.emissive.setHex(0xffe8b4);
  b.box(0,3.414,z+.594,3.718,.154,1.491,metal);
  lit.box(0,3.38,z+1.361,3.518,.094,.056,0xffd989);
  lit.done(root,SHINE,false)
}
function clinicFacade(b,o,root){
  const {w,d,h}=o,side=w*.5,z=d*.5,
    dark=0x223844,silver=0xa7b4b4,ink=0x127876,light=0x9af4e2,dim=0x338a80;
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
  const sign=placard(root,0,y+.096,z+.553,7.518,1.522,o.name,'#00675f','#f2fff8');
  sign.rotation.x=tilt;
  sign.material.emissiveMap=sign.material.map;sign.material.emissive.setHex(0xc9faff);
  for(const k of [-1,1]){
    b.box(k*4.346,y,z+.407,.955,1.063,.339,ink,[tilt,0,0]);
    for(const [a,c] of [[.719,.23],[.23,.719]])lit.box(k*4.346,y+.107,z+.599,a,c,.096,light,[tilt,0,0])
  }
  {
    const band=0xc7dfcf;
    for(const [a,c] of [[4.52,1.524],[1.524,4.52]])b.box(0,h+.216,-.827,a,.062,c,band);
    for(const [a,c] of [[4.26,1.26],[1.26,4.26]])b.box(0,h+.271,-.827,a,.056,c,0x16a589);
    for(const s of [-1,1])for(const j of [-1,1])lit.box(s*2.676,h+.22,j*2.674-.827,.192,.111,.192,0x63c5b8)
  }
  lit.done(root,SHINE,false)
}
function shop(b,o,root){
  if(o.library)return cloudFacade(b,root,o);
  if(o.mixc)return bayAtrium(b,o,root);
  if(['terminal','rail','trade','campus'].includes(o.kind))return bayBuilding(b,o,root);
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
  if(o.facility==='precinct')return freightFacade(b,o,root);
  for(const k of [-1,1]){
    b.box(k*(w/2-.16),h/2,sz+.04,.31,h,.25,0xf4d7a6);
    for(let n=0;n<Math.floor(d/3.5);n++){
      const z=-sz+2.1+n*3.27;
      b.box(k*(w/2+.043),1.91,z,.137,1.89,2.33,0xffefc6);
      b.coat('glazing').box(k*(w/2+.128),1.91,z,.061,1.62,2.11,glass);
      b.box(k*(w/2+.17),1.91,z,.055,1.68,.089,accent);
      b.box(k*(w/2+.17),2.27,z,.055,.089,2.12,accent);
      b.box(k*(w/2+.19),2.97,z,.42,.135,2.4,accent);
    }
    b.box(w*.287*k,1.33,sz+.06,w*.294,1.885,.23,0xf5ddad);
    b.coat('glazing').box(w*.287*k,1.36,sz+.21,w*.275,1.672,.1,glass);
    b.box(w*.287*k,1.74,sz+.273,w*.276,.077,.03,0x619c9f);
    for(let j=-1;j<=1;j++)b.box(w*(.287+.072*j)*k,1.36,sz+.28,.057,1.69,.026,accent);
    b.box(w*.287*k,.522,sz+.28,w*.313,.15,.42,0xb3855b);
  }
  if(o.facility==='clinic')return clinicFacade(b,o,root);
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
      condense12(b,x,h+.021,z,1.27,.786,1.37);
    }
    b.coat('iron').tube(-w*.268,h+.7,-d*.245,.851,1.426,0x537974,24);
    b.coat('iron').ov(-w*.268,h+1.397,-d*.245,.867,.147,.867,0x497475,0,18);
    b.coat('tread').tube(-w*.268,h+1.557,-d*.245,.284,.086,0x2d3941,14);
    b.coat('alloy').tube(-w*.268,h+1.617,-d*.245,.271,.041,0x899ca1,14);
    pipe12(b,[[-w*.268,h+1.406,-d*.245+.26],[-w*.268,h+1.478,-d*.245+.783],[-w*.268,h+1.419,-d*.245+.986],[-w*.268,h+1.319,-d*.245+1.085],[-w*.268,h+.136,-d*.245+1.085],[-w*.268,h+.107,-d*.245+1.27]],.071,'iron',0x6f7675,6);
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
// Three vans share the original footprint and obstacle pivots. A bent
// shoulder line and swept front glazing follow the body sections, while
// wheel wells, side doors, wipers and luggage rails are separate surfaces.
function van(b,o,root){
  if(o.d>o.w)root.rotation.y=PI/2;
  const v=(o.v||0)%3,aid=v===1,transfer=v===2,main=[0x397e79,0xe2e8df,0xe99a30][v],accent=[0xd0c6a2,0xcc4828,0x9a3d1d][v];
  const roof=aid?2.36:transfer?2.113:1.876,shoulder=1.105;
  const seal=0x202b32,chrome=0x91a3a7,glass=0x193747,dark=0x121e2c;
  const curve=[[-2.643,.743,.974],[-2.594,.937,1.064],[-2.264,1.053,1.151],[-2.059,1.106,1.176],
    [-1.281,roof-.111,1.067],[-1.066,roof-.008,1.039],[-.457,roof+.021,1.039],[1.568,roof+.021,1.029],
    [2.297,roof-.031,1.045],[2.472,roof-.172,1.068],[2.566,1.161,1.154],[2.595,.683,1.122]];
  // A continuous roll runs from the A-pillar to the pressed gutter,
  // with a very shallow crown across the roof. Keep the windscreen and
  // tail glass separate so the reflected headlight is clipped at the seal.
  const rim=([x,y,d],s)=>[x,y-.152,s*d]
  const profile=(a,c,t,zone)=>{
    const x=lerp(a[0],c[0],t),h=lerp(a[1],c[1],t),z=lerp(a[2],c[2],t)
    let p=t*(1-t)
    return [x+(zone===4?-.082:zone===10?.064:0)*p,h+(zone===5?.142:zone===9?.092:.013)*p,z]
  }
  function section(a,c,t,s,zone){
    const [x,y,d]=profile(a,c,t,zone),q=Math.abs(s)
    const u=Math.min(PI*.5,Math.max(0,(q-.673)/.327)*PI*.5)
    const offset=q<.673?(d-.179)*q/.673:d-.179+.179*Math.sin(u)
    const crown=.027*(1-Math.min(1,q/.673)**2)
    return [x,y+crown-.152*(1-Math.cos(u)),Math.sign(s)*offset]
  }
  b.finish('lacquer');
  for(let i=1;i<curve.length;i++){
    const a=curve[i-1],c=curve[i],shield=i===4||i===10,n=shield?4:i===5||i===9?3:1
    for(const s of [-1,1]){
      if(i>=4&&i<=10)b.quad([a[0],.962,s*1.186],[c[0],.962,s*1.186],rim(c,s),rim(a,s),aid&&i>6?main:dark)
      // The painted portions bend around the shoulder. The centre panel
      // of glass on both ends has its own seals, tint and roughness.
      skinGrid12(b,n,4,(u,v)=>section(a,c,u,s*(.673+.327*(s<0?v:1-v)),i),'lacquer',
        (u,v)=>mix(main,seal,.12*(s<0?v:1-v)))
    }
    skinGrid12(b,n,6,(u,v)=>section(a,c,u,1.346*(.5-v),i),shield?'glazing':'lacquer',
       (u,v)=>shield?mix(0x112336,0x506579,.471*u+.291*Math.sin(5.14*v+.26)*Math.sin(5.14*v+.26)):mix(main,0xbac8c9,.053+.037*Math.cos(4.19*v)))
    if(shield)for(const s of [-1,1]){
      const f=(u,v)=>section(a,c,u,v,i)
      pipe12(b,curveLine12(5,t=>f(t,s*.678)),.025,'tread',seal,5)
      pipe12(b,curveLine12(6,t=>f(s>0?1:0,1.34*(t-.5))),.025,'tread',seal,5)
    }
  }
  b.box(.018,.691,0,5.206,.736,2.372,main,0,.136)
   .box(.018,.345,0,5.107,.161,2.336,seal,0,.046)
   .box(-2.511,.769,0,.289,.433,2.187,main,0,.112)
   .box(-2.596,.494,0,.238,.201,2.232,seal,0,.079)
   .box(2.552,.481,0,.207,.202,2.312,seal,0,.083);
  b.coat('iron').box(-2.665,.795,0,.103,.397,1.123,seal,0,.032);
  for(let j=0;j<4;j++)b.coat('alloy').box(-2.721,.682+.078*j,0,.028,.026,1.046,chrome);
  b.box(-2.737,.593,0,.025,.137,.448,0x145379)
   .box(2.672,.729,0,.043,.147,.452,0x17567a)
   .box(2.607,1.035,0,.083,.104,.73,seal);
  const point=(x,y,s)=>[x,y,s*(1.199-.091*(y-shoulder))];
  for(const s of [-1,1]){
    // Window recesses. Rubber surrounds remain visible between the panes.
    const pane=(a,c,d,e,low,top,col)=>{
      b.finish('glazing').quad(point(a,low,s),point(c,low,s),point(d,top,s),point(e,top,s),col)
       .finish('lacquer');
      b.rod(point(a,low,s),point(e,top,s),.038,main,.032,6);
      b.rod(point(c,low,s),point(d,top,s),.031,main,.029,6);
      b.coat('alloy').rod(point(a,low-.039,s),point(c,low-.039,s),.018,chrome,.016,6)
    };
    const head=roof-.197;
    pane(-1.906,-.597,-.597,-1.253,1.124,head,glass);
    if(!aid){
      pane(-.484,.851,.851,-.484,1.124,head,0x183442);
      pane(.966,2.38,2.253,.966,1.124,head-.039,0x1d3745)
    }else{
      b.box(.987,1.65,s*1.144,2.987,1.145,.125,main,0,.049)
       .box(1.179,1.711,s*1.214,.891,.253,.017,accent)
       .box(1.179,1.711,s*1.215,.234,.864,.019,accent)
       .box(.924,2.167,s*1.208,2.748,.046,.021,accent);
      for(const x of [.039,2.127])b.box(x,1.858,s*1.221,.379,.187,.051,0x183d51,0,.021)
    }
    b.box(.046,.965,s*1.182,5.001,.137,.032,accent)
     .box(.046,.857,s*1.182,4.974,.041,.032,aid?0xe88136:seal)
     .box(.043,.456,s*1.198,2.082,.081,.036,seal);
    for(const x of [-.534,1.02])b.box(x,.752,s*1.215,.023,.576,.018,0x3f4546);
    for(const x of [-.806,.639]){
      b.box(x,.922,s*1.214,.291,.089,.038,seal,0,.017);
      b.coat('alloy').box(x,.925,s*1.237,.209,.035,.031,chrome)
    }
    b.rod([-1.684,1.213,s*1.111],[-1.711,1.241,s*1.334],.047,seal)
     .box(-1.733,1.316,s*1.344,.218,.237,.137,seal,0,.045);
    b.coat('glazing').box(-1.623,1.326,s*1.344,.022,.167,.097,chrome);
    // Raised bumper reflectors and wipers lie directly against the windshield.
    b.box(-2.631,.896,s*.828,.082,.239,.474,seal,0,.032)
     .coat('glazing').box(-2.679,.906,s*.818,.045,.153,.396,0xffe6ae,0,.017)
     .box(-2.676,.905,s*1.054,.041,.155,.078,0xf6a021)
     .box(2.614,.956,s*1.035,.104,.437,.201,0xc92a23,0,.032)
     .box(2.669,.981,s*1.035,.027,.073,.182,0xffb56d)
     .box(2.604,.594,s*.836,.097,.063,.3,0xf05d38);
    const u=(r,t)=>[-2.059+r*.778-.037,1.106+r*(roof-1.217)+.047,t*s];
    b.coat('tread').rod(u(.044,.789),u(.163,.172),.016,seal,.022,5);
    b.coat('tread').rod(u(.106,.57),u(.217,.02),.021,seal,.016,5);
    for(const x of [-1.654,1.711]){
      b.coat('tread').tube(x,.435,s*1.177,.454,.181,dark,20,.454,[PI/2,0,0]);
      b.coat('tread').tube(x,.43,s*1.257,.425,.18,0x252832,20,.411,[PI/2,0,0]);
      b.coat('alloy').tube(x,.431,s*1.359,.272,.051,chrome,16,.274,[PI/2,0,0]);
      b.coat('iron').tube(x,.431,s*1.389,.197,.022,seal,12,.197,[PI/2,0,0]);
      b.coat('alloy').tube(x,.431,s*1.416,.085,.033,chrome,9,.071,[PI/2,0,0]);
      for(let i=0;i<6;i++){
        const a=PI*i/3;
        b.coat('alloy').box(x+.142*Math.cos(a),.431+.142*Math.sin(a),s*1.407,.182,.049,.027,chrome,[0,0,a+.12])
      }
      const arc=a=>[x+.487*Math.cos(a),.45+.487*Math.sin(a),s*1.205];
      for(let i=0;i<8;i++)b.coat('tread').rod(arc(i*PI/8),arc((i+1)*PI/8),.041,seal,.041,5)
    }
    pipe12(b,[[-1.152,roof+.011,.821*s],[-.819,roof+.087,.875*s],[1.65,roof+.087,.875*s],[2.29,roof-.013,.859*s]],.029,'alloy',0x919991)
    const corner=(a,z)=>[a[0],a[1]-.145,s*(a[2]+z)]
    pipe12(b,curve.slice(3,11).map(k=>corner(k,.005)),.021,'tread',0x263643,5)
    b.coat('glazing').ov(-2.689,.904,s*.748,.042,.072,.104,0xfff1c9,0,8)
     .coat('glazing').ov(-2.685,.904,s*.914,.046,.079,.077,0xffea9e,0,8)
    b.coat('iron').rod([1.661,.502,s*1.149],[1.702,.502,s*1.217],.034,seal,.026,6)
    if(!aid)for(const x of [-.946,2.186])b.box(x,roof+.061,s*.786,.219,.079,.141,seal,0,.029)
  }
  if(aid){
    b.box(1.364,roof+.061,0,.387,.041,1.351,accent)
     .box(1.364,roof+.067,0,1.314,.037,.389,accent)
     .box(-.863,roof+.121,0,.337,.138,1.716,seal,0,.048);
    for(const s of [-1,1]){
      const beam=s<0?0xe5351b:0x287bf2
      b.coat('glazing').box(-.859,roof+.213,s*.54,.324,.144,.569,beam,0,.066)
       .coat('glazing').ov(-.859,roof+.207,s*.787,.155,.077,.117,beam,0,9)
      for(const x of [-1,1])for(let n=0;n<5;n++)b.coat('ember').box(-.858+x*.163,roof+.223,s*(.327+.094*n),.026,.058,.074,mix(beam,0xffffff,.376))
    }
    b.coat('iron').box(.142,roof+.081,0,.733,.101,1.213,0x89969b,0,.045)
    for(let j=0;j<6;j++)b.coat('alloy').box(-.151+j*.118,roof+.134,0,.049,.034,1.156,0x536071)
  }else{
    for(let k=-2;k<=2;k++)b.box(.522,roof+.049,k*.321,3.136,.022,.048,mix(main,0xffffff,.086));
    if(transfer){
      b.box(.628,roof+.097,0,1.429,.17,1.318,0xb4bfbc,0,.054);
      for(let i=0;i<8;i++)b.box(.137+.134*i,roof+.186,0,.063,.019,1.021,0x38474e)
    }else for(const x of [-.93,2.185])b.coat('iron').box(x,roof+.107,0,.091,.062,1.777,seal)
  }
  b.finish()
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
// Leaflets are swept from a bowed midrib. Each strip has a folded edge,
// a tapered tip and its own tangent. No billboard rotates with the viewer.
function frond(b,x,y,z,a,rise,l,sw,color,tear=true){
  const c=Math.cos(a),s=Math.sin(a),rand=seeded(Math.round((x+44*y+541*a)*397));
  const pt=(u,k=0,v=0)=>[x+c*l*u-s*k,y+l*(rise*u-.668*u*u)+v,z+s*l*u+c*k];
  const previous=b.material11;
  b.finish('leaf');
  for(let k=0;k<4;k++)b.rod(pt(k/4),pt((k+1)/4),(.047-k*.008)*l/2.75,mix(color,0xd1b861,.27),(.038-k*.007)*l/2.75,5);
  const n=clamp(Math.floor(l*5.23),8,16);
  for(const side of [-1,1]){
    const main=mix(color,side>0?0x8cb637:0x102f30,side>0?.213:.384);
    for(let j=0;j<n;j++){
      const u=.034+j*.837/n,v=u+(.73+rand()*.36)/n;
      const f=Math.min(.991,u+.125+rand()*.058);
      const span=side*sw*(.691+.5*rand())*Math.sin((u+.067)*PI)**.61*(tear&&j%7===4?.65:1);
      const fold=-Math.abs(span)*(.377+.406*rand()),tip=pt(f,span,fold);
      const p=pt(u),q=pt(v),k=pt(lerp(u,f,.49),span*.71,fold*.36+.021),d=pt(lerp(v,f+.033,.62),span*.71,fold*.37-.016);
      const hue=mix(main,0xd8b76d,rand()*.089);
      b.quad(p,q,d,k,hue).tri(k,d,tip,mix(hue,0x4b6a26,.271))
    }
    b.tri(pt(.857),pt(.953,sw*.208*side,-.061),pt(1.074,0,-.065),main)
  }
  b.material11=previous
}
function spray11(b,x,y,z,h,r,rand,palette,n=13){
  const mat=b.material11;
  b.finish('leaf');
  for(let j=0;j<n;j++){
    const a=j*2.397+rand()*.321,c=Math.cos(a),s=Math.sin(a),l=r*(.61+.47*rand()),k=h*(.32+.91*rand());
    const wide=.13*l,root=[x,y,z],tip=[x+c*l,y+k*(.44+.51*rand()),z+s*l];
    const pt=t=>[x+c*l*.514-s*wide*t,y+k*.715-Math.abs(t)*l*.067,z+s*l*.514+c*wide*t];
    const col=palette[j%palette.length];
    b.quad(root,pt(-1),tip,pt(0),col).quad(root,pt(0),tip,pt(1),mix(col,0x9ac453,.186))
  }
  b.material11=mat
}
function crown11(b,x,y,z,w,h,d,color,q,level=1){
  const rnd=seeded((y*613+x*131+z*127+q*1114)|0),mat=b.material11;
  const n=level?21:10;
  b.finish('leaf');
  for(let j=0;j<4;j++){
    const t=j*1.571+q,r=.381+rnd()*.18;
    const ax=x+Math.cos(t)*w*.36,az=z+Math.sin(t)*d*.36;
    b.rock(ax,y+(rnd()-.52)*h*.499,az,w*r,h*(r+.132),d*r,
      mix(color,0x0e312e,.46+rnd()*.21),[q,j,.28*j])
  }
  // Golden-angle branch sprays, dark leaf undersides and brighter tips.
  for(let j=0;j<n;j++){
    const u=(j+.57)/n*1.64-.569,t=j*2.399+q;
    const radius=Math.sqrt(Math.max(0,1-u*u))*(.479+.412*rnd());
    const cx=Math.cos(t),cz=Math.sin(t),ax=x+cx*w*radius,az=z+cz*d*radius,ay=y+u*h*.77;
    const col=mix(color,0x99b74c,clamp(u*.431+rnd()*.19,0,.54));
    for(let k=-1;k<=1;k++){
      const a=t+k*.912,c=Math.cos(a),s=Math.sin(a),l=w*(.216+rnd()*.233),r=(.161+rnd()*.131)*l,hh=(rnd()-.47)*h*.365;
      const start=[ax,ay,az],end=[ax+c*l,ay+hh,az+s*l];
      const p=t=>[ax+c*l*.449-s*r*t,ay+.136*h+hh*.632-Math.abs(t)*r*.362,az+s*l*.449+c*r*t];
      b.quad(start,p(-1),end,p(0),col).quad(start,p(0),end,p(1),mix(col,0x143a26,.238))
    }
  }
  b.material11=mat
}
function planter11(b,o){
  const w=o.w,d=o.d;
  b.finish('masonry').box(0,.271,0,w,.525,d,0x90755e,0,.066)
    .box(0,.55,0,w+.076,.136,d+.071,0xc3ae89,0,.033)
    .box(0,.628,0,w-.194,.078,d-.188,0x3f392c);
  const rand=seeded(238+o.id);
  for(let i=0;i<Math.floor(w*d*1.7);i++){
    const x=(rand()-.5)*(w-.457),z=(rand()-.5)*(d-.511);
    spray11(b,x,.632,z,.49+rand()*.53,.482+rand()*.277,rand,[0x295d41,0x376f3c,0x709b49,0x588639],10);
    if(i%4===0)for(let j=-1;j<=1;j++){
      b.finish('leaf').rod([x,.681,z],[x+j*.13,1.096,z],.017,0x57733b,.009,4)
       .ov(x+.137*j,1.108,z,.113,.098,.069,j?0xbf3d25:0xf9a12e,[0,.425,j*.49],6)
    }
  }
  b.finish()
}

function rotorBlade11(b,x,y,z,a,rise,l,sw,color,tear=true){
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
  const tea=o.x===2.29&&o.z===57.47,inn=o.x===37.79&&o.z===55.41;
  const h=o.h+(tea?.92:0),offset=o.x===10.42?-.902:tea?-.903:inn?.968:Math.sin(o.x*5)*.58;
  const path=t=>[offset*t*t,t*h,-.29*t*t];
  const scatter=seeded(o.id*613);
  for(let i=0;i<3;i++)spray11(b,(scatter()-.5)*.68,.017,(scatter()-.5)*.68,.448+.392*scatter(),.445+.275*scatter(),scatter,[0x526d28,0x46672d,0x87a842],9);
  b.finish('timber');
  for(let j=0;j<14;j++)b.rod(path(j/14),path((j+1)/14),.242-j*.007,[0x98623d,0xaa7546,0x835038][j%3],.207-j*.007,7);
  for(let j=0;j<11;j++){
    const a=o.z+j*2.4;
    const trim=tea&&Math.cos(a)>.4||inn&&Math.cos(a)<-.4||o.x===10.42&&Math.sin(a)<.1;
    const l=(j<7?2.614+Math.sin(j)*.37:1.683)*(trim?.74:1);
    frond(b,offset,h-.08,-.29,a,j<7?.298+(j%3)*.1:1.066,l,j<7?.43:.323,
      [0x2b8a4e,0x338c45,0x6dae3c,0x1a7250,0x6b9f30][j%5])
  }
  for(let j=0;j<4;j++)b.rock(offset+.232*Math.cos(j*1.57),h-.223,-.29+.216*Math.sin(j*1.57),.208,.236,.21,j%2?0x947029:0x6d8639)
}
function garden(b,o){planter11(b,o)}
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
  b.coat('masonry').box(0,2.327,0,3.678,.202,3.158,0x99988b,0,.069);
  b.coat('tread').box(0,2.434,0,3.429,.051,2.972,0x505a56);
  for(let i=-1;i<=1;i++)b.coat('iron').box(-.862+i*.24,2.486,.738,.157,.123,.697,0x69706c,0,.047);
  for(const side of [-1,1]){
   b.coat('iron').rod([-.7,5.048,0],[1.448,2.457,side*1.202],.015,0x809291,.021,4)
   b.coat('alloy').tube(1.448,2.458,side*1.202,.065,.168,0x809291,6)
  }
  pipe12(b,[[.611,3.436,.043],[.736,2.912,.097],[.495,2.506,.346],[-.526,2.472,.423],[-.701,2.49,.312],[-.702,2.611,.027]],.047,'tread',0x172636,6);
  for(let j=0;j<8;j++)b.box(-.726,1.666-.144*j,1.46,1.287,.083,.078,0x213033);
  b.box(.896,1.086,1.482,.99,1.88,.16,0x293e42);
  b.box(.923,1.262,1.573,.637,.496,.057,0x66edbb);
  b.tube(-.7,4.438,0,.08,4.1,0x38414c);
  b.tube(-.7,6.5,0,.157,.325,0xff5f3e);
  b.tube(.6,2.966,0,.136,1.21,0x313c44);
  dish12(b);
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
const propFuncs={landmark:bayLandmark,generator,relay:fieldDevice,shop,van,box:crate,palm,garden,radio,tower,wall:concrete,gate:concrete,stop:concrete,cargo};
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
  for(const s of [0,PI])rotorBlade11(r,0,.041,0,s,.511,2.879,.539,0x6db82b);
  r.done(rotor);
  return {root,rotor}
}

// Coastal old town. Street plates belong to the facades, never to the HUD.
// A lane may wrap or meet a differently named lane on this fictional island.
const QUAY_STREETS=[
 ['长堤路','CHANGDI LU'],['中山路','ZHONGSHAN LU'],['得胜沙路','DESHENGSHA LU'],
 ['水巷口','SHUIXIANG KOU'],['博爱北路','BOAI BEILU'],['新华北路','XINHUA BEILU'],['海甸一西路','HAIDIAN 1 XILU'],['金贸东路','JINMAO DONGLU'],['人民大道','RENMIN DADAO'],['世纪大桥','SHIJI DAQIAO'],['人民大桥','RENMIN DAQIAO'],['滨海大道','BINHAI DADAO'],['和平桥','HEPING QIAO'],
 ['琼州大桥','QIONGZHOU DAQIAO'],['南渡江大桥','NANDUJIANG DAQIAO'],['美兰机场路','MEILAN JICHANG LU']
];
const arcadeLane=o=>o.x<63?o.z>90?7:o.z>43?11:6:o.z>83?o.x<83?2:1:o.z>50&&o.x>100?3:0;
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
    if(!close)oldStreet11(b,o,face,x,h0,windowW,j);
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


// The library faces the promenade. Only the outer shell is in this group.
// As elsewhere on the island, crossing the doorway swaps the cutaway, never
// the dimensions of the building, its cover, or the location of an item.
function cloudSkin(){
  return primitive('cloudscape',()=>{
    const bytes=CLOUD_MODEL.shell;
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
    arcade12(b,x,face,width,top,eave,id,trim);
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
  c.translate(62,19.93);c.beginPath();c.rect(4.4,44.966,53.43,12.7);c.clip();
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
  street(14.53,52.07,'得胜沙路',1.18);street(29,52.07,'骑楼老街',1.36);street(49.649,52.07,'水巷口',1.21);
  c.restore();
  // Pale paving and flush reflecting pools flanking the library entrance.
  c.save();
  const library=SHOPS.find(s=>s.library);c.translate(library.x-12,library.z-9);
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

// Haikou. Shops and unenterable skyline pieces share a small window /
// canopy kit. Keep text on the sloping fascias above the entrance, where
// an oblique phone camera can see it without revealing the floor plan.
function baySign(root,x,y,z,w,h,name,c='#164757',ink='#fff0cc',tilt=-.78){
  const m=placard(root,x,y,z,w,h,name,c,ink);
  m.rotation.x=tilt;
  m.material.emissiveMap=m.material.map;m.material.emissive.setHex(0xb8ced3);return m
}
function bayCurtain(b,w,d,h,seed,wall,frame,glass,floors){
  const rnd=seeded(seed+187),hw=w/2,hd=d/2;
  b.box(0,h*.49,0,w-.18,h*.98,d-.18,wall);
  for(let f=0;f<floors;f++){
    const floor=h/floors,mid=floor*(f+.5),high=.69*floor;
    b.box(0,floor*(f+.95),0,w,.121,d,frame);
    for(const side of [-1,1]){
      const z=side*(hd-.073),x=side*(hw-.073);
      for(let axis=0;axis<=1;axis++){
        const len=(axis?d:w)-.58,n=Math.max(2,Math.floor(len/1.41)),step=len/n;
        for(let i=0;i<n;i++){
          const a=-len/2+(i+.5)*step,lit=rnd()>.818,g=lit?0xffcf89:mix(glass,0xb0dde1,rnd()*.109);
          b.box(axis?x:a,mid,axis?a:z,axis?.095:step-.167,high,axis?step-.167:.095,g);
          if(!axis)b.box(a,mid+.12*high,z+.068*side,step-.148,.046,.042,frame)
        }
      }
    }
  }
  b.box(0,h-.12,0,w+.136,.25,d+.136,frame)
}
function terminalShell(b,o,root,kind,open){
  const {w,d,h}=o,z=d/2,hw=w/2,flight=kind!=='rail',blue=flight?0x22647b:0x426175,stone=0xe1ebeb;
  const lamp=new Body();
  b.box(0,1.68,-.218,w-.14,3.36,d-.45,blue)
    .box(0,.14,0,w,.29,d,0x506976);
  for(const s of [-1,1]){
    b.box(s*(hw-.049),2.01,0,.17,3.98,d,blue);
    for(let i=0;i<=9;i++)b.box(s*(hw+.066),1.95,z*(i/4.5-1),.13,3.87,.11,stone);
    b.box(0,3.44,s*z,w+.38,.263,.39,0x7aa4b1);
    const start=open?DOOR_HALF:.056;
    b.box(s*(start+hw)/2,1.772,z-.156,hw-start,3.183,.23,0x19516a);
    b.box(s*(start+hw)/2,.581,z+.031,hw-start,.083,.061,0x9db6b6);
    const n=Math.ceil((hw-start)/1.27);
    for(let i=0;i<=n;i++){
      const x=s*(start+(hw-start)*i/n);
      b.box(x,1.76,z+.087,.105,3.33,.13,stone);
      if(i%3===0&&i>0){
        b.tube(x,1.53,z+.311,.084,3.06,0xb5cece);
        for(const j of [-1,1])b.rod([x,2.57,z+.31],[x+.519*j,3.69,z+.42],.079,stone,.128,6)
      }
    }
  }
  if(open){
    b.box(0,1.42,z-.479,DOOR_HALF*2,2.84,.066,0x122f43);
    b.box(0,3.13,z-.23,DOOR_HALF*2,.511,.49,0x214452);
    lamp.box(0,2.819,z+.082,DOOR_HALF*1.961,.072,.164,0x87ffee)
  }
  // T2's shallow lifted eaves are independent from the four fingers;
  // each finger has a glass wall and an illuminated gate number.
  for(let i=0;i<18;i++){
    const k=(i+.5)/18,t=2*k-1,x=t*hw;
    const y=flight?h-.779+.599*t*t:h-.48-.948*Math.abs(t);
    const r=flight?Math.atan2(1.195*t,hw):Math.atan2(-Math.sign(t)*.948,hw);
    b.box(x,(y+3.12)/2,-.077,w/18+.033,Math.max(.36,y-3.14),d-.08,blue)
     .box(x,y,-.018,w/18+.047,.197,d+1.593,i%3===2?0xbbd1d6:stone,[0,0,r])
     .box(x,y+.101,-.018,.073,.062,d+1.586,0x73949d,[0,0,r]);
    lamp.box(x,y-.18,z+.652,w/18+.042,.093,.073,flight?0x66e3ef:0xffc367,[0,0,r]);
    if(i===2||i===7||i===10||i===15){
      b.box(x,y+.123,-.892,w/18*.991,.114,d*.63,0x38596a,[0,0,r]);
      for(let j=-2;j<=2;j++)b.box(x,y+.18,-.892+j*d*.127,w/18,.042,.046,0x9db2ba)
    }
  }
  b.box(0,3.51,z+.486,w+.166,.185,1.14,0x7d9ca6);
  lamp.box(0,3.552,z+1.057,w+.166,.088,.069,0xffd592);
  const text=kind==='terminal'?'美兰机场  T2':flight?'美兰机场  T1':'海 口 东 站';
  baySign(root,0,3.978,z+1.048,Math.min(w*.69,8.97),1.574,text,flight?'#135276':'#71332b');
  if(flight){
    for(const s of [-1,1])baySign(root,s*w*.347,2.311,z+.229,2.57,.655,s>0?'出发  DEP':'到达  ARR','#082f48','#ffcf64',-.318)
  }else{
    for(const s of [-1,1])b.rod([s*hw*.39,.24,z+.38],[s*hw*.489,3.46,z+.39],.165,stone,.25);
    b.tube(0,h+.026,-.43,.939,.064,0xe6e9cf,20);
    for(let j=0;j<12;j++)b.box(.765*Math.sin(j*PI/6),h+.073,-.43+.765*Math.cos(j*PI/6),.085,.05,.145,0x495963,j*PI/6);
    b.rod([0,h+.12,-.43],[.453,h+.12,-.796],.063,0x79322a);
    b.rod([0,h+.12,-.43],[-.26,h+.12,-.719],.063,0x253e4a)
  }
  lamp.done(root,SHINE,false)
}
function bayBuilding(b,o,root){
  const {w,d,h,kind,name}=o,z=d*.5;
  if(kind==='rail'||kind==='terminal')return terminalShell(b,o,root,kind,true);
  const uni=kind==='campus';
  bayCurtain(b,w,d,h,o.id,uni?0xefd5a2:0x376072,uni?0xd5c097:0x9eb5bf,uni?0x305b54:0x16425a,2);
  b.box(0,1.511,z+.03,3.28,3.02,.136,0x162c3c)
   .box(0,3.33,z+.24,w+.265,.237,.97,uni?0x995039:0xd4d9c7);
  for(const s of [-1,1]){
    const x=s*(DOOR_HALF+.13);
    b.box(x,1.68,z+.219,.223,3.33,.389,uni?0xf9e2b4:0x92bdc9);
    b.box(s*w*.285,h+.27,-.67,1.63,.55,2.06,0x80a0a8);
    for(let i=0;i<4;i++)b.box(s*w*.285,h+.559,-1.19+.38*i,1.42,.03,.21,0x44505c);
    if(uni)b.box(0,h+.293,z*.521*s,w+.45,.16,z*1.16,0xae5939,[.172*s,0,0])
  }
  baySign(root,0,3.542,z+.84,Math.min(6.05,w*.69),1.147,name,uni?'#864732':'#204459');
  if(!uni)enamelPlate(root,w*.334,1.981,z+.248,o.z>110?7:11,2.336)
}
function bayLandmark(b,o,root){
  const {w,d,h,detail:k,v}=o,z=d*.5,hw=w*.5;
  root.name=k+' · '+o.id;
  const glow=new Body();
  if(k==='trade'||k==='campus'){
    const edu=k==='campus',white=edu?0xffe7c6:0xb2cecf;
    bayCurtain(b,w,d,h,o.id,edu?0xd0b38f:[0x305165,0x476572,0x5d6168][v],white,edu?0x466d68:0x214f65,Math.floor(h/1.47));
    b.box(0,h+.143,0,w*.79,.317,d*.72,0x617581);
    for(let i=0;i<3;i++){
      b.box((i-1)*1.47,h+.501,0,1.211,.658,1.367,0xa4b3b2);
      b.tube((i-1)*1.47,h+.871,0,.494,.115,0x253d47,10)
    }
    for(const s of [-1,1]){
      b.box(s*(hw-.128),h*.5,z,.225,h,.258,white);
      if(!edu)glow.box(s*(hw-.128),h*.5,z+.132,.084,h,.064,v===1?0xffbe69:0x80e0ef);
      if(edu)b.box(0,h+.716,s*d*.264,w+.39,.258,d*.562,0xa44e39,[s*.286,0,0])
    }
    if(edu){
      baySign(root,0,1.902,z+.329,w*.673,1.384,v?'海 南 大 学':'海大图书楼','#803d33')
    }else if(o.x<70){
      baySign(root,0,2.258,z+.339,w*.7,1.196,['国贸中心','海口湾广场','滨海驿站'][v],'#183749')
    }
  }else if(k==='arcade'){
    b.box(0,h/2,0,w,h,d,v?0xe0c6a0:0xe4d1b9);oldFacade(b,root,o,v?1:2,true);
    baySign(root,0,2.718,z+.772,5,1.12,v?'骑楼钟表行':'老街茶庄','#732d2e')
  }else if(k==='park'){
    b.box(0,.206,0,w,.41,d,0x4e625d)
     .box(0,.947,-.06,w-.631,1.294,d-.306,0x77796b)
     .box(0,1.653,-.092,w-.22,.224,d-.203,0xbdb397);
    for(let i=0;i<14;i++)b.rock(-hw+.222+i*(w-.444)/13,.35,.49,.232,.34+.18*Math.sin(i),.25,i%2?0x2e784f:0x79a052);
    baySign(root,0,1.329,z-.04,w*.753,1.18,v?'白沙门公园':'万 绿 园','#165442','#ffeab3',-.808)
  }else if(k==='sail'){
    b.tube(0,.247,0,1.14,.495,0x49676d,14,1.047);
    for(const s of [-1,1]){
      const a=[-.11*s,.465,s*.33],tip=[.276*s,s>0?h:h-.952,.226*s],edge=[s*1.22,1.543,s*.469];
      b.tri(a,edge,tip,s>0?0xf0e3be:0x559e9a)
       .rod(a,tip,.114,0xdeefec,.037).rod(edge,tip,.072,0xb7c6c4,.02)
       .rod(a,edge,.071,0xf4e9ce,.071)
    }
    glow.tube(0,.411,0,1.084,.077,0xffd189)
  }else if(k==='pavilion'||k==='temple'){
    const large=k==='temple',base=large?1.22:.392;
    b.box(0,base/2,0,w,base,d,0xc1b18f);
    if(large){
      b.box(0,2.44,-.33,w-.61,3.02,d-1.206,0xab412d);
      for(let i=-2;i<=2;i++)b.box(i*1.663,2.254,z-.167,1.445,2.391,.212,0x522e25);
      for(let i=0;i<5;i++)b.box(0,.14+i*.213,z+.821-i*.217,4.38,.271,.303,0xc1b398)
    }
    const h0=h-1.4;
    for(const s of [-1,1])for(let j=0;j<(large?6:3);j++){
      const x=(j/(large?5:2)-.5)*(w-.768);
      b.tube(x,(base+h0)/2,s*(z-.422),.14,h0-base,large?0xab3025:0x7c392a);
      b.box(x,base+.12,s*(z-.422),.454,.24,.454,0xdfc293)
    }
    for(const s of [-1,1]){
      const a=[-hw-.53,h0,s*(z+.4)],p=[hw+.53,h0,s*(z+.4)],l=[-hw+.408,h,0],r=[hw-.408,h,0];
      b.quad(a,p,r,l,large?0x3c4f49:0x734834);
      for(let i=0;i<=24;i++)b.rod([lerp(a[0],p[0],i/24),h0+.054,a[2]],[lerp(l[0],r[0],i/24),h+.057,0],.069,large?0x557068:0xbd673c,.063,6);
      b.rod(a,p,.098,0xcd9b4d);b.rod(l,r,.135,0xc89758);
      b.rod([s*(hw-.43),h,0],[s*(hw+.118),h+.428,0],.14,0xb2783d,.069);
      glow.ov(s*w*.343,h0-.428,z,.177,.308,.184,0xff723f)
    }
    if(large)baySign(root,0,3.235,z+.433,4.14,.988,'五 公 祠','#4c2821','#ffda76')
  }else if(k==='museum'){
    b.box(0,.51,0,w,1.08,d,0x8a9690).box(0,2.29,0,w-.57,2.59,d-.64,0x245667);
    const cladding=[0xc6a276,0xb78d64,0xd6b891,0x9e7551];
    for(let i=0;i<28;i++){
      const x=w*((i+.5)/28-.5);
      b.box(x,4.719,-.164,w/28-.026,2.662,d+.04,cladding[(i*733%7)%4]);
      b.box(x,2.117,z-.294,.128,2.301,.25,0xd2c3b0)
    }
    for(const i of [-1,1])b.box(w*.353*i,5.98,.27,w*.298,1.27,d*.955,0x9d704e);
    b.box(0,6.11,-.12,w+.48,.262,d+.492,0xe2ce9c);
    baySign(root,0,3.648,z+.38,8,1.614,'海南省博物馆','#694739')
  }else if(k==='airport')return terminalShell(b,o,root,k,false);
  else if(k==='tower'){
    b.tube(0,3.682,0,1.141,7.381,0xd8d9d1,12,.836).tube(0,7.392,0,1.121,.732,0x687986,12,1.735)
     .tube(0,8.207,0,1.562,1.187,0x214d5b,10,1.903).tube(0,8.927,0,1.913,.241,0xe0e2cc,10)
     .tube(0,9.211,0,.837,.534,0x53626d).tube(0,9.885,0,.051,1.431,0x93a6ab);
    for(let i=0;i<10;i++){
      const a=TAU*i/10,x=Math.cos(a),z=Math.sin(a);
      b.rod([x*1.524,7.59,z*1.524],[x*1.93,8.858,z*1.93],.063,0xc0d0cf);
      glow.rod([x*1.546,7.946,z*1.546],[x*1.764,8.437,z*1.764],.053,0x99e7ef)
    }
    glow.ov(0,10.53,0,.151,.165,.15,0xff5442)
  }else if(k==='jet'){
    const a=v===1?-1:1,paint=[0xdb4e35,0x306fb0,0x1d8972][v],silver=0xc5d3d7;
    b.rod([-4.68*a,1.423,0],[4.942*a,1.427,0],.873,0xecead9,.775,14)
     .ov(-4.622*a,1.42,0,2.271,.867,.884,0xeaece1,0,16)
     .rod([4.837*a,1.418,0],[6.901*a,1.841,0],.787,0xd5dcd8,.133,12)
     .profile([[3.682*a,2.017],[5.784*a,4.274],[6.55*a,4.268],[6.158*a,1.928]],.126,paint,0,.039);
    for(const s of [-1,1]){
      b.quad([-1.967*a,1.372,.61*s],[.947*a,1.322,5.726*s],[1.99*a,1.305,5.688*s],[1.77*a,1.184,.46*s],silver)
       .quad([4.37*a,1.83,.21*s],[5.53*a,2.074,2.641*s],[6.453*a,2.121,2.641*s],[6.071*a,1.761,.11*s],silver)
       .rod([.95*a,1.31,5.697*s],[1.038*a,1.813,5.86*s],.086,paint,.052)
       .rod([-1.799*a,.863,2.36*s],[.065*a,.863,2.36*s],.434,paint,.39,11)
       .rod([-1.833*a,.863,2.36*s],[-1.883*a,.863,2.36*s],.338,0x1d2e38,.335,10)
       .box(-5.825*a,1.841,.575*s,.931,.292,.183,0x203c49,[0,-.28*s,0]);
      for(let i=0;i<16;i++)b.ov(a*(-4.413+.546*i),1.652,s*(.847-.006*i),.119,.153,.056,0x29445a);
      for(const x of [-4.787,.754]){
        b.rod([x*a,.183,s*.349],[x*a,.963,s*.349],.075,0x34454d)
         .tube(x*a,.23,.389*s,.233,.19,0x14242b,8,.233,[PI/2,0,0])
      }
      glow.ov(1.014*a,1.81,5.86*s,.079,.079,.093,s>0?0xff604a:0x38fac1)
    }
  }else if(k==='airbridge'){
    b.box(0,1.306,0,w-.53,2.6,d,0x386677).box(0,2.686,0,w,.322,d+.093,0xcedae2);
    for(const s of [-1,1])for(let j=-5;j<=5;j++){
      b.box(s*(hw-.217),1.382,j*1.147,.11,2.61,.087,0xbdccd1);
      b.box(s*hw,2.217,j*1.11,.16,.231,.95,0x73939d)
    }
    for(let j=-4;j<5;j++)b.box(0,2.867,j*1.36,w*.94,.154,.099,0x77959d);
    b.box(0,1.312,z,.966,2.54,.34,0x1b4455);
    baySign(root,0,2.31,z+.355,2.637,.866,'T2 · '+(o.x<215?'A':o.x<222?'B':o.x<244?'C':'D'),'#174466','#ffe394')
  }
  if(glow.pos.length)glow.done(root,SHINE,false)
}


;
// Room geometry is authored in metres, relative to the same fixed origin
// as the street facade. The only animated decision is which pieces to show.
const STORE_PAINT=[
  [0xcbdab4,0x31776d,0xd7a15e], [0xa6c7c4,0x277f91,0xdd733f],
  [0xb7cbc5,0x355778,0xe68d51], [0xcdbda1,0x7f4138,0xd0985f],
  [0xc2c7a7,0x39655d,0xdeae67]
];
// T2 international arrivals. Geometry, paint and type are built locally.
// No photography, real transaction path, bank UI, or scannable material.
function airportDeck13(o,c,w,d){
 c.save()
 const mat='#b7c0c1'
 c.fillStyle='#82919a';c.fillRect(-w,-d,o.w,o.d)
 for(let i=-10;i<10;i++)for(let j=-6;j<6;j++){
  c.fillStyle=['#c9ceca','#bec7c6',mat,'#c1cbcd'][(i*i+3*j*j+17*i*j+2000)&3]
  c.fillRect(i*w/10+.01,j*d/6+.01,w/10-.019,d/6-.019)
 }
 for(const s of [-1,1]){
  c.fillStyle='#8ca0a4';c.fillRect(1.493*s,-d,.187,o.d)
  c.fillStyle='#e2cb95';c.fillRect(1.587*s,-d,.052,o.d)
 }
 const grad=c.createLinearGradient(-9.6,1.22,-3.05,4.16)
 grad.addColorStop(0,'#234f99');grad.addColorStop(.6,'#264f9b');grad.addColorStop(1,'#2e8b99')
 c.fillStyle=grad;c.fillRect(-9.93,-.65,6.81,6.314)
 c.save();c.beginPath();c.rect(-9.93,-.65,6.81,6.314);c.clip()
 for(let j=0;j<5;j++){
  c.strokeStyle=['#56a7cb','#36abbe','#a5c568','#24689b','#7bc1bd'][j]
  c.lineWidth=.19
  c.beginPath();c.moveTo(-10,1.73-j*.27)
  c.bezierCurveTo(-6,-1.3-j*.19,-5.17,1.91-j*.27,-2.36,.25-j*.28);c.stroke()
 }
 for(let j=0;j<14;j++){
  c.fillStyle=j%2?'#519baf':'#237ca8'
  c.beginPath();c.ellipse(-3.51+Math.cos(.53*j),5.52+Math.sin(.53*j),.9,.164,.53*j,0,TAU);c.fill()
 }
 c.strokeStyle='#f4ca43';c.lineWidth=.105
 c.beginPath();c.ellipse(-7.6,3.07,2.299,1.45,0,0,TAU);c.stroke()
 c.font='800 .476px sans-serif';c.fillStyle='#fcfffc';c.textAlign='center'
 c.fillText('国际到达',-5.372,2.47,3.67)
 c.font='700 .216px sans-serif';c.fillText('INTERNATIONAL  ARRIVALS',-5.384,2.825,3.67)
 c.restore()
 // Warm reflected cabinets at the foot of the change desk.
 for(const [x,ink] of [[2.1,'#446988'],[3.3,'#944d50'],[4.5,'#2b8277'],[7.18,'#298d7a']]){
  const v=c.createLinearGradient(0,-2.34,0,-.41)
  v.addColorStop(0,ink+'c0');v.addColorStop(1,ink+'00')
  c.fillStyle=v;c.fillRect(x-.41,-2.38,.85,2.22)
 }
 c.restore()
}
function airportDesk13(o,a,b,lit,room){
 const f=a.pos11,L=f.length,D=f.width,front=D*.49
 // Curved cladding with three raised laminate edges. Keep the same
 // accessible counter lip, touchscreen, search outline and drawer travel.
 const strip=(y,r)=>[-1,1].map(s=>[s*(L*.5-r),y,front-r])
 const layer=(y,h,r,ink)=>{
  const q=[]
  for(const [cx,,cz] of strip(y,r)){
   const start=cx<0?PI:0,sign=cx<0?-1:1
   for(let i=0;i<=10;i++){
    const angle=start+sign*PI*.05*i
    q.push([cx+r*Math.cos(angle),cz+r*Math.sin(angle)])
   }
  }
  // Countertop perimeter in plan order.
  q.splice(11,11,...q.slice(11).reverse())
  q.push([L*.5,-front],[-L*.5,-front])
  for(let i=0;i<q.length;i++){
   const [x,z]=q[i],[xx,zz]=q[(i+1)%q.length]
   b.quad([x,y,z],[xx,y,zz],[xx,y+h,zz],[x,y+h,z],ink)
   b.quad([x,y+h,z],[xx,y+h,zz],[0,y+h,-.031],[-.002,y+h,-.028],ink)
  }
 }
 layer(.012,.142,.496,0x35414a);layer(.154,.685,.494,0x235198)
 layer(.839,.081,.482,0x98b6bc);layer(.92,.102,.475,0xeff4ee)
 lit.box(0,.909,front+.006,L-.98,.024,.013,0xc8f3fd)
 const pole=-1.065
 b.tube(pole,1.921,-.22,.046,1.88,0x4f5a63,9)
 b.box(pole,2.708,-.194,.69,.952,.461,0x182e4b,0,.044)
  .box(pole,3.186,-.194,.702,.052,.473,0xf0b657,0,.022)
 for(let i=0;i<3;i++){
  b.box(.886+i*.159,1.199,.115,.156,.352,.034,[0xb8d997,0x49acac,0xe5f6f2][i],[-.28,0,0],.014)
  lit.box(.886+i*.159,1.253,.15,.12,.061,.011,0xeffff8,[-.28,0,0])
 }
 // Orchid and pamphlets seen at the under-window counter.
 b.tube(1.39,1.117,-.16,.13,.198,0xe7e4d1,11,.145)
 for(let i=0;i<4;i++){
  const a=i*2.39,p=[1.39+.11*Math.sin(a),1.378+.083*i,-.16+.13*Math.cos(a)]
  b.rod([1.39,1.17,-.16],p,.011,0x396448,.008,4)
  b.ov(1.39+.103*Math.cos(a),1.25,-.16+.117*Math.sin(a),.136,.032,.063,0x3e895e,[.15,a,.26],6)
  b.ov(...p,.077,.058,.083,i===3?0xf5cfef:0xce81cd,0,6)
 }
 const sx=a.x-o.x,sz=a.z-o.z
 const sign=placard(room,sx+pole,2.764,sz+.124,.693,.843,'？','#132e56','#f3f9ff')
 sign.rotation.x=-.339
 const title=placard(room,sx,.537,sz+front+.103,2.493,.453,'国际问讯  Enquiry','#194990','#f3f8ff')
 title.rotation.x=-.294
}
function airportWall13(o,a,room,b,lit){
 const x=a.x-o.x,z=a.z-o.z,w=a.w,d=a.d,F=z+d*.5,H=2.659
 const paper=0xe5eae6,frame=0xc0c8c7,ink=0x283344,tint=0x293e52
 // The back wall turns into the tall glazed arrivals facade.
 if(a.detail==='back'){
  b.box(0,2.73,z,w,5.46,d,0x365765).box(0,.247,F,w,.48,.07,0x759095)
  for(let j=0;j<12;j++){
   const dx=(j-5.5)*w/12
   b.box(dx,2.803,F+.023,w/12-.074,4.79,.054,j%2?0x476777:0x3b6274)
   b.box(dx+w/24,2.811,F+.051,.061,5.57,.102,0xabb9bb)
   if(j%3===0)b.rod([dx-.8,.68,F+.087],[dx+.8,4.87,F+.087],.037,0x829aa4,.037,6)
   lit.box(dx,4.481,F+.075,w/12-.19,.045,.014,0x95c5ce)
  }
  for(const y of [.63,2.42,4.56,5.42])b.box(0,y,F+.082,w,.063,.079,0xbccbcf)
  for(const x of [-7.46,.42,9.14])b.tube(x,2.8,F+.014,.189,5.6,0xd4d1c9,12,.214)
  const board=placard(room,-2.65,2.62,F+.33,8.25,1.04,'T2   国际到达  /  支付服务示范区','#163552','#f2fbfc')
  board.rotation.x=-.49
  return true
 }
 if(a.detail!=='partition')return false
 const panel=(at,y,z,width,height,txt,bg,fg,turn=-.44)=>{
  const p=placard(room,at,y,z,width,height,txt,bg,fg);p.rotation.x=turn;return p
 }
 b.box(x,1.288,z-d*.5+.088,w,2.59,.173,frame)
  .box(x,.114,F-.375,w,.23,.73,ink,0,.028)
  .box(x,2.332,F-.366,w,.514,.733,paper,0,.052)
  .box(x,H-.105,F-.359,w,.118,.763,0xb4bec0,0,.038)
 lit.box(x,2.072,F-.145,w-.13,.047,.168,0xe5fafd)
 const left=x-w/2,mid=left+2.041
 for(const j of [-1,0,1]){
  const u=mid+j*1.246,tone=[0x9a3235,0xb42524,0x178579][j+1],metal=[0x838e94,0x3a454d,0xd0d7cf][j+1]
  b.box(u,1.036,F-.707,1.184,2.011,.155,0x7e9299)
   .box(u-.598,1.147,F-.34,.057,1.875,.61,paper,0,.016)
   .box(u,1.896,F-.294,1.138,.261,.351,tone,0,.034)
   .box(u,.793,F-.362,.862,1.292,.656,metal,0,.049)
   .box(u,.979,F-.195,.752,.877,.314,ink,0,.021)
   .box(u,1.21,F-.042,.614,.44,.09,0x161e29,[-.3,0,0],.025)
   .box(u,.805,F-.038,.73,.112,.289,metal,[-.18,0,0],.029)
   .box(u,.573,F-.024,.471,.064,.043,0x18252e,0,.012)
   .box(u,.262,F-.072,.716,.235,.115,metal,0,.037)
  lit.box(u,1.217,F+.019,.547,.382,.014,j===0?0x488bc9:0x6cabc9,[-.3,0,0])
     .box(u-.04,1.262,F+.055,.342,.047,.016,0xdaf6ff,[-.3,0,0])
     .box(u+.27,.942,F-.022,.098,.027,.032,0x60ffc1)
     .box(u,1.899,F-.107,.473,.042,.029,0xfff9cf)
  for(let k=0;k<3;k++)b.box(u-.114+.113*k,.874,F+.023,.067,.023,.084,0xb6c5cc)
 }
 panel(mid,2.401,F+.14,4.022,.691,'智能服务区  ATM','#e9eeef','#1d3045')
 const u=left+5.756
 b.box(u,.556,F-.337,3.227,1.044,.722,paper,0,.056)
  .box(u,1.083,F-.319,3.269,.142,.801,frame,0,.054)
  .box(u,1.612,F-.699,3.197,.991,.065,0x496b7b)
  .box(u,2.275,F-.28,3.282,.484,.617,0x14467c,0,.043)
 for(const s of [-1,1]){
  const dx=u+s*.626
  b.box(dx,1.323,F-.275,.574,.34,.257,ink,0,.019)
   .box(u+s*1.608,1.18,F-.283,.123,2.039,.61,paper)
  lit.box(dx,1.668,F-.636,.886,.353,.07,0x2b679a)
  for(let i=0;i<3;i++)lit.box(dx-.062,1.575+.084*i,F-.581,.687,.024,.022,0xa4d0fc)
 }
 b.box(u,1.257,F-.068,.376,.221,.048,0xf4dbb7,[-.18,0,0])
 panel(u,2.394,F+.149,3.27,.696,'外币兑换','#174986','#ffffff')
 panel(u,.671,F+.098,2.73,.413,'EXCHANGE   ⇄','#e4ebe7','#13715c')
 const ad=left+8.192
 b.box(ad,1.296,F-.37,1.459,2.31,.657,0xe5e9d9,0,.047)
  .box(ad,1.321,F-.03,1.115,1.37,.163,tint,0,.048)
 lit.box(ad,1.331,F+.064,1,1.274,.04,0x309586)
 for(let i=0;i<5;i++){
  const y=.91+i*.168
  lit.box(ad, y,F+.088,.834-i*.102,.066,.03,i===4?0xfdfdce:0xbde6d9)
 }
 panel(ad,2.365,F+.112,1.44,.66,'支付指南','#27665e','#fcfcdf')
 return true
}

function shopDeck(o){
  const density=32,n=Math.round(o.w*density),m=Math.round(o.d*density);
  const tex=texture(n,m,(c,w,h)=>{
    const rnd=seeded(237+o.id),v=o.v,wood=!o.facility&&o.upper!==3&&!/补凉|凉虾/.test(o.name)&&(/椰子|茶馆/.test(o.name)||v===1||v===3||v===4);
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
        rect(x,z,s-.025,s-.025,(o.facility==='clinic'?['#bccdc9','#9caeab']:o.facility||o.upper===3?['#737e87','#818990']:/补凉|凉虾/.test(o.name)?['#8ebcb1','#d1dbbb']:v===2?['#b7c6c5','#768688']:['#b6b6a9','#aaa99b'])[even]);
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
    if(o.kind==='terminal')airportDeck13(o,c,hw,hd);
    if(o.venue11==='food')cafeTiles11(o,c,hw,hd);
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
// The stock is baked into the room's two merged meshes. Even the shop
// windows and the tall endcaps cost no extra draw calls on a phone.
function shelfDisplay(b,lit,o,a){
  const x=a.x-o.x,z=a.z-o.z,{w,d,h}=a,along=d>w,L=along?d:w,T=along?w:d;
  const type=o.stockStyle;
  const paint=[0xdf9050,0xd4b168,0x45968a,0x466a84,0xbd4434,0xffe1aa,0x568a56];
  const pale=0xffedce,ink=0x29404c,steel=0x57767b;
  const cool=type==='medicine'||type==='photo'||type==='tools',oak=cool?0xc7d9d5:0xba7040;
  const trim=cool?0x297878:type==='parcel'?steel:0x633c2a;
  const X=(u,v)=>x+(along?v:u),Z=(u,v)=>z+(along?u:v);
  const box=(u,y,v,w,h,d,c)=>b.box(X(u,v),y,Z(u,v),along?d:w,h,along?w:d,c);
  const levels=h>=1.42?3:2,level=(h-.52)/(levels-1),front=along&&x>0?-1:1;
  box(0,.13,0,L-.04,.25,T-.07,trim);
  for(const s of [-1,1]){
    box(s*(L*.5-.05),h*.5,0,.095,h,T-.02,trim);
    box(s*(L*.5-.05),h-.03,0,.107,.09,T,oak)
  }
  const rowCount=T>1.3?2:1;
  const count=Math.max(3,Math.floor(L/(type==='parcel'?.69:.49)));
  const width=(L-.25)/count;
  for(let j=0;j<levels;j++){
    const y=.26+level*j;
    box(0,y-.045,0,L,.085,T,oak);
    for(const s of [-1,1]){
      box(0,y+.007,s*(T*.5-.022),L,.062,.046,trim);
      for(let i=1;i<5;i++)box(L*(.2*i-.5),y+.029,s*T*.5,.167,.071,.019,i===3?0xffbd49:pale)
    }
    for(let row=0;row<rowCount;row++)for(let i=0;i<count;i++){
      const seed=(i*3+row*5+j*4+o.id)%19;
      if(seed===7||seed===11&&j===0)continue;
      const u=(i-(count-1)*.5)*width,v=rowCount===1?T*.176*front:(row-.5)*T*.485;
      const q=X(u,v),p=Z(u,v),c=paint[seed%paint.length],qH=.219+seed%4*.038;
      if(type==='flowers'&&j===levels-1){
        b.tube(q,y+.103,p,.097,.208,seed%2?pale:0xb36e49,7,.167);
        for(let k=-1;k<=1;k++){
          const sx=q+k*.107,sz=p+(k===0?.088:-.066);
          b.rod([q,y+.149,p],[sx,y+.374,sz],.042,0x438243,.066,5);
          b.rock(sx,y+.399-(k*k)*.054,sz,.116,.101,.12,[0xffcea8,0xfb9288,0xf15d65,0xffbc36][(seed+k+1)%4])
        }
      }else if(type==='books'||type==='photo'&&j===0){
        for(let k=-1;k<=1;k++){
          const t=u+k*width*.295,hei=qH+.071+.035*k;
          box(t,y+hei*.5,v,width*.268,hei,.341,paint[(seed+k+3)%7]);
          box(t,y+hei*.77,v,width*.194,.046,.349,pale)
        }
      }else if(type==='photo'||type==='tools'){
        if(type==='photo'&&j===levels-1&&seed%2===0){
          box(u,y+.118,v,.376,.21,.219,ink);
          box(u-.064,y+.25,v,.156,.07,.144,0x222935);
          b.rod([q,y+.114,p],[X(u,v+.17*front),y+.114,Z(u,v+.17*front)],.096,0x162731,.117,9);
          b.rod([X(u,v+.18*front),y+.114,Z(u,v+.18*front)],[X(u,v+.197*front),y+.114,Z(u,v+.197*front)],.072,steel,.079,9)
        }else{
          box(u,y+.144,v,width*.91,.286,.393,seed%2?0x495560:0x293644);
          box(u,y+.212,v,width*.91,.067,.408,seed%3?0xba443c:0xffb930)
        }
      }else if(type==='medicine'){
        const stripe=[0x409a8c,0x3683a5,0xd26e48][(i+j)%3];
        box(u,y+qH*.5,v,width*.895,qH,.35,0xe2efea);
        box(u,y+qH*.28,v,width*.903,.082,.361,stripe);
        box(u,y+qH*.76,v,.112,.037,.361,ink)
      }else if(type==='bread'){
        box(u,y+.046,v,width*.963,.091,.442,0x67311a);
        b.ov(q,y+.153,p,.19,.123,.142,seed%2?0xf1b563:0xd08639,0,7);
        for(const k of [-1,1])b.box(q+.062*k,y+.267,p,.027,.02,.111,pale,.327)
      }else if(type==='cloth'||type==='house'){
        for(let k=0;k<3;k++)box(u,y+.052+k*.101,v,width*.936,.092,.416,paint[(seed+k)%7])
      }else if(type==='parcel'){
        box(u,y+.177,v,width*.938,.35,.513,seed%2?0xc99965:0x9d744e);
        box(u,y+.18,v,.096,.36,.519,0xe8c68a);box(u+.158,y+.361,v,.135,.014,.204,pale)
      }else if(type==='tea'||type==='kitchen'||type==='dessert'){
        const jar=type==='tea'?[0x9e281f,0x548262,0x394f4c][(seed+j)%3]:c;
        b.tube(q,y+.162,p,.157,.318,jar,7);
        b.tube(q,y+.166,p,.162,.088,pale,7);
        b.tube(q,y+.339,p,.169,.052,seed%2?0xe7ba6d:ink,7);
      }else{
        box(u,y+qH*.5,v,width*.818,qH,.357,c);
        box(u,y+qH*.777,v,width*.823,.082,.369,pale)
      }
    }
  }
  if(type==='medicine'||type==='photo'||type==='bread'){
    lit.box(x,h-.025,z,along?.052:L-.06,.051,along?L-.06:.052,type==='bread'?0xffd472:0x95eee4)
  }
}
// Display modules fit the original 1.21 m wide partitions exactly. The
// hangers share one draw per room, including their angled rails and tags.
function mallDisplay11(a,b,w,d){
 const fashion=a.detail==='garments',frame=0x3e4a54,rod=0xb7ccca,neon=0xe6b267;
 const seed=Math.round(a.x*31+a.z*17),left=-w*.5,right=w*.5;
 const dark=0x182731,paper=0xffeed0;
 const card=(x,z,y,c)=>{
  b.coat('paper').box(x,y,z,.294,.194,.016,paper,[-.61,0,0]);
  b.box(x,y+.038,z-.019,.287,.076,.017,c,[-.61,0,0]);
  for(const s of [-1,1])b.box(x+.051*s,y-.027,z+.033,.079,.019,.011,dark,[-.61,0,0])
 };
 b.coat('iron').box(0,.079,0,w-.146,.146,d-.16,frame);
 b.coat(fashion?'timber':'shell').box(0,.186,0,w,.108,d-.028,fashion?0x945c36:0xb5c5c3,0,.024);
 if(fashion){
   const glaze=0x9b7641,colors=[0x385573,0xdfb372,0x973d47,0xecdbc6,0x237377,0xd66642,0x555069];
   for(const s of [-1,1]){
     const x=s*(right-.104);
     b.coat('iron').box(x,.265,0,.114,.082,d-.095,frame)
      .coat('alloy').tube(x,.982,0,.036,1.447,rod,7)
      .coat('brass').tube(x,1.667,0,.058,.097,glaze,7);
   }
   b.coat('alloy').rod([left+.077,1.656,0],[right-.077,1.656,0],.036,rod,.036,7);
   const n=Math.max(3,Math.floor((w-.32)/.717)),interval=(w-.32)/n;
   for(let i=0;i<n;i++){
    const x=(i-(n-1)*.5)*interval,style=(i+seed)%5,side=style===1?-1:1;
    const c=colors[(seed+Math.floor(i*.65)*3)%colors.length];
    const t=colors[(seed+3+Math.floor(i*.65)*3)%colors.length];
    const h=style===2?.995:style===4?.724:.838;
    const y=1.431-h*.5,turn=.064*Math.sin(i*2.72);
    // The triangular wooden hanger carries a gathered collar, a rounded
    // upper seam, separate sleeves, waist band and contrasting cuffs.
    b.coat('alloy').rod([x,1.49,0],[x,1.682,0],.013,rod,.017,5);
    for(const k of [-1,1])b.coat('timber').rod([x,1.544,0],[x+k*.244,1.394,0],.026,0xc9965b,.032,5);
    b.finish('weave')
     .box(x,y,.026,.44,h,.248,c,[.076,turn,0],.065)
     .box(x,1.37,0,.461,.171,.226,c,0,.056);
    for(const k of [-1,1]){
     const za=.065*side+.096,xa=x+k*.302;
     b.rod([x+k*.171,1.389,.018],[xa,1.055,za],.099,c,.077,7)
      .rod([xa,1.057,za],[xa+.006*k,1.01,za+.018],.079,t,.078,7)
      .box(x+k*.071,1.403,.142,.152,.077,.058,t,[0,-k*.13,k*.54]);
    }
    if(style===2){
     b.tube(x,1.432-h+.128,.078,.28,.32,c,8,.149,[.082,0,0]);
    }else{
     b.box(x,1.431-h+.065,.061,.434,.046,.239,t,[.076,turn,0]);
    }
    if(style%2===0)b.box(x,y,.161,.018,h*.82,.023,t,[.076,turn,0]);
    else b.box(x+.09,1.215,.155,.147,.111,.036,t,[0,turn,-.039]);
    b.finish()
   }
   for(const s of [-1,1])card(s*(right-.285),.465,.337,0xa83432)
 }else{
   b.coat('paint').box(0,.26,0,w-.056,.15,d-.077,0x516170)
    .coat('shell').box(0,.346,0,w,.066,d-.034,0xdad6c6);
   const n=Math.max(2,Math.floor(w/1.516)),interval=w/n;
   for(let i=0;i<n;i++){
    const x=(i-(n-1)*.5)*interval,s=(i+seed)%3;
    const sw=Math.min(1.866,interval-.107),h=sw*9/16,y=.56+h*.5;
    b.coat('shell').box(x,y,-.033,sw,h,.134,0x1a2228,0,.028)
     .coat('iron').box(x,y-.041,-.15,sw*.672,h*.726,.136,frame,0,.027)
     .coat('glazing').box(x,y,.039,sw-.074,h-.091,.011,[0x28404d,0x283146,0x204550][s])
     .coat('alloy').box(x,.571,.049,sw-.083,.023,.023,rod)
     .coat('alloy').box(x,.565,.064,.131,.019,.018,paper);
    for(const k of [-1,1]){
      const u=x+k*sw*.364;
      b.coat('alloy').rod([u,.581,0],[u+k*.056,.392,.218],.024,rod,.021,6)
       .coat('iron').rod([u,.569,-.032],[u,.386,-.21],.022,frame,.02,5);
    }
    for(let i=0;i<4;i++)b.box(x-sw*.284,.673+i*.054,-.227,sw*.087,.021,.024,dark);
    b.coat('shell').box(x-sw*.283,.405,.286,.103,.057,.314,0x243444,.075);
    for(let k=0;k<4;k++)b.box(x-sw*.285,.438,.229+k*.048,.058,.01,.021,k?0xb6c4c7:0xd46042);
    card(x+sw*.219,.463,.505,s===0?0xb44431:0x2e6486)
   }
 }
}

// Only food venues get these tabletop and ceramics variations. Dishes are
// scenic, and never duplicate the two interactable meal types.
function cafeTable11(o,b,x,y,r){
 const n=o.name||'',coco=/椰子/.test(n),dessert=/清补凉|凉虾/.test(n);
 const spicy=/小面|酸辣|抄手|豆花|江鱼|过早/.test(n);
 if(!coco&&!dessert&&!spicy)return false;
 const mint=0x439c91,blue=0x326e80,red=0x8f3729,ivory=0xf3e5bc;
 const small=Math.min(r*.74,.385);
 const garnish=(X,Z,k,h,s=1)=>{
   const theme=[[0xe7bd38,0xb44026,0x902e39,0xedefaa,0x618c32],[0xffe79f,0xe9c49c,0xef7327,0xf6dc75,0x54a44e],[0xb3240d,0x678b2e,0xebc575,0xe3b767,0xeddb9a]][k];
   for(let i=0;i<13;i++){
     const u=X+Math.sin(i*2.4)*s*(.07+.006*i),v=Z+Math.cos(i*2.4)*s*(.071+.006*i);
     b.rock(u,y+h+.014*(i%2),v,.046*s,.024*s,.038*s,theme[(i*7)%5],i*.761)
   }
 };
 if(coco){
   b.coat('alloy').tube(x,y+.04,0,.21,.081,0xa6a393,12)
    .coat('china').tube(x,y+.155,0,.196,.203,ivory,16,.259)
    .coat('broth').tube(x,y+.26,0,.236,.012,0xe5b94c,15);
   for(const s of [-1,1]){
     b.coat('china').torus(x,y+.166,s*.26,.063,.021,0xd9c492,0,8);
     const t=x-small*s,cz=.222*s;
     b.coat('leaf').ov(t,y+.131,cz,.146,.148,.138,0x79a431,0,9)
      .tube(t,y+.234,cz,.121,.045,ivory,9,.109)
      .tube(t,y+.259,cz,.066,.009,0xba9962,10)
      .rod([t,y+.25,cz],[t+s*.077,y+.42,cz],.011,0xf27838,.011,5)
   }
   garnish(x,0,1,.276,1.14);
 }else if(dessert){
   b.coat('timber').tube(x,y+.028,0,.216,.057,0xae6640,16,.253)
    .coat('china').tube(x,y+.112,0,.137,.151,mint,16,.22)
    .coat('china').torus(x,y+.185,0,.207,.012,ivory,[Math.PI/2,0,0],15)
    .coat('broth').tube(x,y+.186,0,.19,.012,n.includes('虾')?0xdb9151:0xf5e7ce,16);
   garnish(x,0,0,.206);
   b.coat('alloy').rod([x+.112,y+.209,.036],[x+.298,y+.325,.143],.019,0xc4d4d0,.032,7);
   for(const s of [-1,1]){
     const dx=x+small*.854*s,z=-.233*s;
     b.coat('china').tube(dx,y+.083,z,.084,.165,blue,11,.103)
      .tube(dx,y+.16,z,.089,.019,0xe9daba,9)
      .rod([dx,y+.179,z],[dx+s*.044,y+.318,z],.011,0xe7aa30,.012,5)
   }
 }else{
   b.coat('china').tube(x,y+.077,0,.123,.151,ivory,14,.254)
    .tube(x,y+.129,0,.235,.035,blue,14,.244)
    .coat('broth').tube(x,y+.154,0,.237,.014,n.includes('豆花')?0xecdbb2:0xb53519,16);
   if(!n.includes('抄手'))for(let j=0;j<3;j++)b.torus(x-.058+j*.054,y+.183,.01,.101,.018,0xecc27d,[Math.PI/2,0,0],9);
   garnish(x,0,2,.184);
   for(let j=0;j<2;j++)b.box(x+.063,y+.237,-.057+j*.043,.509,.025,.018,red,-.24)
 }
 return true
}
function cafeTiles11(o,c,hw,hd){
 const dessert=/补凉|凉虾/.test(o.name||'');
 const dark=dessert?'#316758':'#733722',rust=dessert?'#6ea493':'#c18242';
 // A perimeter band and diamond inlays follow the physical tiles.
 c.save();
 for(const d of [.28,.414]){
   c.strokeStyle=d>.3?rust:dark;c.lineWidth=d>.3?.085:.143;
   c.strokeRect(-hw+d,-hd+d,2*hw-2*d,2*hd-2*d)
 }
 for(let j=-1;j<=1;j++){
    const u=j*1.71;
    c.save();c.translate(u,hd-2.2);c.rotate(Math.PI*.25);
    for(const [r,t] of [[.369,dark],[.248,'#e4cb96'],[.148,rust]]){
      c.fillStyle=t;c.fillRect(-r*.5,-r*.5,r,r)
    }
    c.restore()
 }
 c.restore()
}

// Furniture is assembled in its own local axes and batched into the room.
// Drawer is the only moving mesh. No per-product draw calls.
const drawerRigs11=new WeakMap();
function placeFixture11(dst,src,x,z,a){
  const c=Math.cos(a),s=Math.sin(a),at=dst.pos.length/3;
  for(let i=0;i<src.pos.length;i+=3){
    dst.pos.push(x+src.pos[i]*c+src.pos[i+2]*s,src.pos[i+1],z-src.pos[i]*s+src.pos[i+2]*c);
    dst.norm.push(src.norm[i]*c+src.norm[i+2]*s,src.norm[i+1],-src.norm[i]*s+src.norm[i+2]*c);
    dst.col.push(src.col[i],src.col[i+1],src.col[i+2])
  }
  for(const k of src.index)dst.index.push(at+k);
  if(src.finish11)for(const q of src.finish11)dst.finish11.push(q)
}
function register11(o,a,b,lit,room){
  const f=a.pos11,L=f.length,D=f.width,u=f.along,v=D/2-.397;
  const paper=0xece4cd,ink=0x152632,steel=0x9dafb0,wood=0x985133;
  const type=o.venue11,food=type==='food',ticket=type==='ticket',medicine=type==='pharmacy';
  const trim=ticket?0x264775:food?(/补凉|凉虾/.test(o.name)?0x26776f:/茶|咖啡/.test(o.name)?0x346956:0x903c28):medicine?0x087874:type==='hotel'?0x543d34:0x1e5857;
  const top=food?(/凉/.test(o.name)?0xb6dcd0:0xd5ab71):ticket?0xb9ccd1:0xc7bca2;
  if(o.kind==='terminal')airportDesk13(o,a,b,lit,room)
  else{
  b.box(0,.076,0,L-.17,.15,D-.14,ink)
   .box(0,.539,0,L-.096,.851,D-.075,trim,0,.046)
   .box(0,.257,D/2-.018,L-.11,.036,.021,0xc19b59)
   .box(0,.966,0,L,.113,D,top,0,.037)
   .box(0,.889,D/2-.02,L-.07,.06,.04,ink);
  for(let i=0,n=Math.floor(L/.159);i<n;i++)b.box((i+.5-n/2)*L/n,.562,D/2-.027,.019,.592,.022,mix(trim,0x1f1011,.27));
  }
  // Touchscreen, keyboard, hand scanner in cradle, receipt printer & paper.
  if(L>3.08){
    const sign=u>0?-1:1,qty=Math.max(1,Math.floor((L*.5+Math.abs(u)-1.32)/.44));
    for(let j=0;j<qty;j++){
      const x=u+sign*(.96+j*.423);
      if(Math.abs(x)>L/2-.829)continue;
      if(food){
        b.tube(x,1.133,v+.056,.139,.223,0xd6c9a0,10,.163)
         .tube(x,1.248,v+.056,.149,.018,[0xb04216,0xe39828,0x7c9e52][j%3],10)
      }else{
        b.box(x,1.152,v,.344,.254,.429,j%2?0x7f6e51:0x6d897b)
         .box(x,1.282,v,.222,.008,.241,0xeee5ca)
         .box(x,1.288,v,.136,.008,.029,ink)
      }
    }
  }
  b.box(u,1.137,v,.86,.224,.609,ink,0,.041)
   .box(u,1.277,v,.809,.064,.588,steel,0,.024)
   .box(u,1.432,v-.112,.109,.33,.103,ink)
   .box(u,1.652,v-.118,.798,.514,.113,ink,[-.164,0,0],.034)
   .box(u,1.316,v+.163,.61,.033,.186,ink,[-.091,0,0],.008);
  lit.box(u,1.655,v-.059,.723,.438,.014,ticket?0x346098:0x20545a,[-.164,0,0])
     .box(u-.127,1.775,v-.03,.343,.047,.018,0xa6efe1,[-.164,0,0]);
  for(let i=0;i<4;i++){
    const y=1.681-.052*i;
    lit.box(u-.138,y,v-.038-.008*i,.203+.049*(i%2),.016,.014,0x91c3bb,[-.164,0,0])
       .box(u+.246,y,v-.038-.008*i,.094,.016,.014,i===3?0xffc261:0xbddbc8,[-.164,0,0])
  }
  for(let j=0;j<3;j++)for(let i=0;i<6;i++)b.box(u+(i-2.5)*.092,1.341-j*.004,v+.103+j*.055,.081,.014,.046,i===5?0x58a38a:0x69777c);
  const s=u>0?-1:1;
  b.box(u+s*.588,1.141,v,.268,.234,.342,0x445362,0,.036)
   .box(u+s*.59,1.255,v+.06,.17,.014,.024,ink)
   .box(u+s*.59,1.32,v+.036,.137,.144,.012,paper,[-.235,0,0]);
  for(let i=0;i<4;i++)b.box(u+s*.59,1.297+i*.021,v+.055-.005*i,.084,.009,.012,0x526068);
  const span=Math.max(.01,(L-.26)*.5-Math.abs(u));
  if(span>.82){
    b.box(u-.605*s,1.048,v+.063,.222,.053,.268,ink,0,.017)
     .rod([u-.603*s,1.042,v],[u-.62*s,1.249,v+.079],.048,ink,.039)
     .box(u-.636*s,1.27,v+.101,.133,.101,.196,0x45464a,[-.32,0,0],.024);
    lit.box(u-.636*s,1.285,v+.196,.094,.031,.017,0xff8358)
  }
  if(f.key!==undefined){
    const dx=f.surface.x-o.x,dz=f.surface.z-o.z;
    const cash=new Body().box(0,0,0,.803,.15,.489,0x34464b,0,.019)
      .box(0,-.014,.247,.754,.109,.037,0x4f6265,0,.012)
      .box(0,-.009,.274,.171,.037,.045,steel,0,.014);
    for(let j=-2;j<=2;j++){
      cash.box(j*.151,.085,.094,.138,.034,.21,[0xbb8d78,0x9fba8f,0xb39d78,0xa4c1b6,0xb7857f][j+2]);
      cash.box(j*.151,.106,.054,.042,.012,.112,steel)
    }
    const drawer=cash.done(room);drawer.name=f.title+' · 钱匣';
    drawer.rotation.y=f.r;drawer.position.set(dx+f.nx*.066,1.144,dz+f.nz*.066);
    drawerRigs11.set(f,{drawer,dx,dz})
  }
  // Category-specific ancillary equipment stays inside the walkable footprint.
  const spare=L*.5+Math.abs(u);
  if(spare>=1.36){
    const x=u+s*(spare-.421);
    if(food){
      const cold=/冰|凉|茶|咖啡/.test(o.name);
      b.tube(x,1.244,v-.026,.198,.435,cold?0x298c86:0x872e21,14,.226)
       .tube(x,1.468,v-.026,.231,.043,steel,14)
       .tube(x,1.512,v-.026,.064,.051,ink)
       .rod([x,1.16,v+.156],[x,1.188,v+.285],.034,steel,.023)
       .box(x,1.561,v-.022,.187,.035,.033,ink);
      for(const j of [-1,1])b.tube(x+j*.189,1.115,v+.217,.071,.184,paper,9,.098)
    }else if(ticket){
      b.box(x,1.054,v,.471,.051,.551,0x556776,0,.014)
       .box(x,1.253,v-.145,.414,.381,.039,ink,[.11,0,0])
       .box(x,1.277,v-.112,.347,.224,.023,paper);
      for(let j=0;j<4;j++)b.box(x,1.204+.039*j,v-.091,.23,.014,.016,0x264775)
    }else{
      for(let j=0;j<3;j++)b.box(x,1.072+.09*j,v,.397,.084,.265,j%2?trim:paper,.047*j)
    }
  }
  const face=placard(room,a.x-o.x+.5*D*f.nx,.584,a.z-o.z+.5*D*f.nz,Math.min(1.582,L-.14),.408,f.title,'#18323a','#ffe7b0',f.r);
  face.position.x+=.026*f.nx;face.position.z+=.026*f.nz;face.rotation.order='YXZ';face.rotation.x=-.176
}
function animateTill11(g){
  const f=g.room?.checkout11;if(!f)return;
  const rig=drawerRigs11.get(f);if(!rig)return;
  const s=g.search;
  const v=g.opened.has(f.key)?1:s?.item.checkout11===f?smooth(.08,.69,s.time/s.duration):0;
  rig.drawer.position.set(rig.dx+f.nx*(.066+.382*v),1.144,rig.dz+f.nz*(.066+.382*v))
}
function dining11(o,b,light,L,D){
  const tea=/茶|咖啡|补凉|凉虾|米酒|烘焙/.test(o.name),hot=o.name.includes('火锅');
  const cold=/补凉|凉虾/.test(o.name),hotMeal=/椰子/.test(o.name);
  const walnut=cold?0x266f72:tea?0x684533:0x874527,seat=cold?0x70b3a0:tea?0x3b6659:0x99352a,enameled=0xeedcc1,iron=0x343237;
  const n=L>=3.76?2:1,interval=L/n;
  for(let j=0;j<n;j++){
    const x=(j-.5*(n-1))*interval,r=Math.min(.62,interval*.296,D*.432),wide=interval>2.22&&!cold;
    const s=Math.min(.99,interval*.5-.209);
    if(wide){
      b.box(x,.788,0,1.28,.095,D*.776,walnut,0,.031);
      if(hotMeal)for(const k of [-1,1])b.box(x+.409*k,.84,0,.397,.011,D*.608,0xad4331);
      for(const a of [-1,1])for(const z of [-1,1])b.box(x+.543*a,.396,z*D*.301,.075,.788,.064,walnut)
    }else{
      b.tube(x,.086,0,.335,.116,iron,12)
       .tube(x,.426,0,.084,.707,iron,9,.116)
       .tube(x,.75,0,r*.969,.131,walnut,22)
       .tube(x,.827,0,r,.047,tea?0xbe8d56:0xc68452,22)
    }
    const v=wide?.847:.858;
    for(const side of [-1,1]){
      // Chairs are tucked under the edge. The chair backs terminate at
      // the actual box used by the path finder and bullet test.
      const dx=x+s*side,sz=(j===0?-.041:.047)*side;
      for(const h of [-1,1])for(const m of [-1,1]){
        const leg=dx+h*.137,t=sz+m*.154;
        b.rod([leg+h*.035,.035,t+m*.041],[leg,.441,t],.027,walnut,.038,6)
      }
      b.box(dx,.446,sz,.383,.072,.443,walnut)
       .box(dx,.492,sz,.37,.042,.413,seat,0,.017);
      for(const z of [-1,1])b.rod([dx+side*.152,.445,sz+.173*z],[dx+side*.184,.972,sz+.177*z],.029,walnut,.027,6);
      b.box(dx+.173*side,.893,sz,.052,.166,.419,walnut,[0,0,-.063*side],.02);
      const t=x+side*(wide?.439:r*.634),z=side*.105;
      b.tube(t,v+.013,z,.145,.028,enameled,12,.157)
       .tube(t,v+.089,z,.078,.122,enameled,12,.116)
       .tube(t,v+.151,z,.104,.007,tea?0x9c5823:0xc75321,12);
      for(const k of [0,1])b.box(t,v+.024,z-side*(.199+k*.031),.253,.017,.014,0x53321e,-.082*side);
      const tx=t*.99,cz=side*Math.min(.315,D*.334);
      b.tube(tx,v+.061,cz,.049,.116,enameled,7,.068).tube(tx,v+.122,cz,.056,.008,tea?0x783217:0x923a24,8)
    }
    if(cafeTable11(o,b,x,v,r))continue;
    if(hot){
      b.tube(x,v+.061,0,.211,.114,iron,16,.256)
       .tube(x,v+.177,0,.204,.177,0xb27441,18,.247)
       .tube(x,v+.266,0,.228,.017,0x942f11,18);
      light.tube(x,v+.107,0,.23,.027,0xff8325,13);
      for(let k=0;k<11;k++){
        const a=2.4*k;
        b.ov(x+.161*Math.cos(a),v+.283,.157*Math.sin(a),.047,.019,.042,[0xf29025,0xe7dc89,0x881f13,0x78a737][k%4],0,5)
      }
      for(const s of [-1,1])b.torus(x,v+.222,s*.264,.058,.012,0x30343a,[0,0,0],9)
    }else if(tea){
      b.ov(x,v+.139,-.137,.131,.113,.119,0x326b62,0,10)
       .tube(x,v+.237,-.137,.089,.038,0xce8f4c,10)
       .torus(x+.126,v+.15,-.15,.056,.015,0x325c54,0,9)
       .rod([x-.096,v+.135,-.137],[x-.187,v+.229,-.134],.042,0x2a655b,.024,8)
       .tube(x,v+.05,.148,.131,.093,0xbb7448,13,.141);
      for(let k=-1;k<=1;k++)b.ov(x+k*.071,v+.116,.154+Math.abs(k)*.013,.046,.045,.058,0xf2ddad,0,7)
    }else{
      for(let k=-1;k<=1;k++){
        const t=x+k*.109,z=-.274;
        b.tube(t,v+.093,z,.043,.18,k?0xa7311f:0xe3b06b,8,.058)
         .tube(t,v+.209,z,.024,.063,0x381f16,8)
      }
      b.box(x,v+.086,.194,.186,.171,.136,0x376464,0,.029)
       .box(x+.01,v+.197,.195,.093,.084,.021,enameled,[.071,0,.28])
    }
  }
}
function stocked11(o,b,light,L,D,h,type){
  const medical=type==='pharmacy',cloth=type==='fashion',books=type==='books',machine=type==='electro',left=type==='ticket';
  const post=medical?0x509994:machine?0x434b58:books?0x764e34:0x485456;
  const deck=medical?0xf6eedc:books?0xb8895b:0xb9bcb6;
  const colors=medical?[0xf0f1e5,0xecf0f3,0xadccc4,0x68b5cf,0x61ae7a]:[0xae3930,0xe69428,0x388f88,0x558598,0xe1d4a9,0x4e639d,0x91614c,0x683b38];
  const H=clamp(h,.9,2.04),N=H>1.45?3:2,w=L-.099,t=Math.min(.97,D-.026);
  const count=Math.ceil(w/2.1),gap=w/count;
  b.box(0,.118,0,w,.203,t,post).box(0,H-.105,-t*.404,w,.116,t*.176,post);
  if(!cloth)b.box(0,H-.105,t*.421,w,.054,.053,deck);
  for(let i=0;i<=count;i++){
    const x=(i-count/2)*gap;
    for(const s of [-1,1])b.box(x,H/2,s*(.5*t-.047),.062,H,.081,post)
  }
  if(cloth&&H>=1.3){
    b.rod([-w*.5,H-.215,0],[w*.5,H-.215,0],.026,0xb0b6b3,.026,7);
    for(let i=0,n=Math.max(2,Math.floor(w/.257));i<n;i++){
      const x=(i+.5-n*.5)*w/n,c=colors[(i*3+o.id)%colors.length];
      b.rod([x,H-.19,0],[x,H-.329,0],.012,0xd3c9a5,.019,5)
       .box(x,H-.392,.004,.125,.163,.633,c,[0,0,.021],.043)
       .box(x,H-.74,.008,.146,.613,.438,c,[.038,0,.036])
       .box(x,H-.973,.018,.161,.058,.461,mix(c,0x1f1819,.29))
    }
    return
  }
  const rnd=seeded(o.id*1631+Math.floor(L*173));
  for(let j=0;j<N;j++){
    const rise=(H-.165)/N,y=.193+rise*j;
    b.box(0,y,0,w,.047,t,deck);
    for(const s of [-1,1])b.box(0,y,s*(t*.5-.019),w,.073,.046,post);
    for(let col=0;col<count;col++){
      const cells=Math.max(1,Math.floor((gap-.087)/(books?.101:left?.406:machine?.432:.222)));
      const span=(gap-.098)/cells;
      for(let i=0;i<cells;i++){
        const x=(col-count/2)*gap+.049+(i+.5)*span,z=.5*t-.093;
        const index=(col+j+i+o.id)%colors.length,c=colors[index];
        if(rnd()<.092)continue;
        const h=rise*(.56+.275*rnd());
        if(machine){
          b.box(x,y+.049,0,span*.66,.056,.226,post)
           .box(x,y+.049+h*.5,0,span*.92,h,.114,0x222836)
           .box(x,y+.052+h*.5,.062,span*.847,h*.836,.021,0x496071);
          if(index===1)light.box(x,y+.052+h*.5,.076,span*.776,h*.768,.013,0x6794b4)
        }else if(left){
          b.box(x,y+.023+h*.5,.056,span*.906,h,t*.677,c,0,.042);
          b.box(x,y+h+.043,.061,span*.432,.053,.071,post);
          b.box(x,y+.023+h*.5,t*.336+.061,.054,h,.022,post)
        }else if(!books&&!medical&&(index+j)%3===1&&rise>.345){
          const r=Math.min(.081,span*.358);
          b.tube(x,y+.021+.442*h,z-.04,r,h*.88,c,8,r*.831)
           .tube(x,y+.027+h*.947,z-.04,r*.42,h*.164,post,6)
           .tube(x,y+.02+h*.416,z-.04,r+.004,h*.291,0xe8d6aa,8)
        }else{
          b.box(x,y+.023+h*.5,.017,span*.85,h,t*.849,c);
          b.box(x,y+.023+h*.61,.023+t*.423,span*.717,h*(books?.09:.276),.017,medical?0x277991:0xecdabb);
          if(!books&&i%3===1)b.box(x,y+.031+h*.54,.037+t*.423,span*.483,.016,.011,post)
        }
      }
      b.box((.5+col-count/2)*gap,y+.017,.5*t+.006,.174,.064,.017,0xffedb7)
    }
  }
}
function waiting11(o,b,L,D){
  const n=Math.max(1,Math.floor(L/.768)),w=L/n-.079,blue=o.kind==='terminal'?0x365575:0x3f6971,steel=0x8097a4;
  b.box(0,.389,0,L-.11,.093,.14,steel);
  for(const s of [-1,1]){
    b.box(s*(L*.5-.304),.203,0,.087,.389,.128,steel)
     .box(s*(L*.5-.304),.053,0,.101,.08,D*.747,steel)
  }
  for(let i=0;i<n;i++){
    const x=(i+.5-n/2)*L/n;
    b.box(x,.495,.012,w,.123,.61,blue,0,.04)
     .box(x,.759,-.277,w,.664,.121,blue,[-.214,0,0],.039)
     .box(x,.679,-.182,w*.744,.052,.021,steel,[-.214,0,0])
     .box(x,.772,-.213,w*.744,.052,.021,steel,[-.214,0,0]);
    for(const s of [-1,1]){
      const dx=x+s*w*.52;
      b.rod([dx,.423,0],[dx,.707,.033],.026,steel,.023,6)
       .box(dx,.723,0,.052,.058,.41,0x293643,0,.014)
    }
  }
}
function venueFitting11(o,a,room,b,lit){
  if(!a.fit11||a.fit11==='display'||a.fit11==='lobby')return false;
  const box=new Body(),lamp=new Body(),L=Math.max(a.w,a.d),D=Math.min(a.w,a.d);
  const x=a.x-o.x,z=a.z-o.z;
  let rot=a.d>a.w?(x<0?PI/2:-PI/2):0;
  if(a.fit11==='counter'){rot=a.pos11.r;register11(o,a,box,lamp,room)}
  else if(a.fit11==='dining')dining11(o,box,lamp,L,D);
  else if(a.fit11==='seats')waiting11(o,box,L,D);
  else stocked11(o,box,lamp,L,D,a.h,o.venue11);
  placeFixture11(b,box,x,z,rot);placeFixture11(lit,lamp,x,z,rot);
  return true
}

function dressRoom(o,parent){
  if(o.library)return readingRoom(o,parent);
  const room=group(parent),b=new Body(),lit=new Body();
  const [paint,accent,honey]=/补凉|凉虾/.test(o.name)?[0xc1ddc8,0x2c817b,0xeae1b7]:/椰子/.test(o.name)?[0xeab87b,0x973c23,0xf1ce9b]:o.facility==='clinic'?[0xbdd4ce,0x1d7878,0x90c9af]:o.facility==='precinct'?[0xadae9c,0x306965,0xf7ab48]:o.facility?[0xb4c2c7,0x284669,0x87a4b5]:STORE_PAINT[o.v],hw=o.w/2,hd=o.d/2;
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
  const bowl=(x,y,z,hotpot=false)=>{
    // A double-flavour copper pot, or enamel bowls with chopped scallions.
    const r=hotpot?.48:.309;
    b.tube(x,y+.116,z,r*.84,.231,hotpot?0x92341d:0xf9e3af,12,r);
    b.tube(x,y+.237,z,r+.012,.034,hotpot?0xea944c:0x579291,13);
    b.tube(x,y+.257,z,r-.027,.02,0xa73d1a,13);
    if(hotpot){
      for(const s of [-1,1])b.box(x+s*.537,y+.162,z,.136,.107,.207,dark);
      for(const k of [-1,0,1])b.box(x+k*.14,y+.279,z,.024,.048,.818,cream);
      for(const k of [-1,0,1])b.box(x,y+.278,z+k*.14,.816,.044,.024,cream)
    }else{
      b.ov(x-.037,y+.261,z+.031,.193,.035,.142,0xf8c37a,0,7);
      for(const k of [-1,1])b.rod([x-.36,y+.294,z-.084+k*.024],[x+.334,y+.297,z-.158+k*.037],.015,0x5e3728)
    }
    for(let k=0;k<5;k++)b.rock(x+Math.sin(k*2.1)*r*.6,y+.302,z+Math.cos(k*2.1)*r*.61,.052,.04,.061,k%2?0x70a83f:0x408153)
  };
  const pantry=(x,y,z)=>{
    for(const j of [0,1,2]){
      b.tube(x+(j-1)*.373,y+.172,z,.154,.355,j===0?0x8c2e19:0xeae9c7,9);
      b.tube(x+(j-1)*.373,y+.361,z,.166,.068,j===1?0xe06c32:0x51423b,9)
    }
  };
  // Full rear elevation, a cut edge along the near side and the exposed
  // cross-sections of the partitions. Their footprints never change.
  for(const a of o.parts){
    const x=a.x-o.x,z=a.z-o.z,w=a.w,d=a.d,side=a.v;
    if(o.kind==='terminal'&&airportWall13(o,a,room,b,lit))continue;
    
if(venueFitting11(o,a,room,b,lit))continue;
    
if(o.menu==='redOil'&&breakfastDetail(room,b,lit,a,x,z))continue;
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
        placard(room,0,2.41,f+.058,o.facility?3.75:2.427,.655,o.name,o.facility==='clinic'?'#145e59':o.facility==='precinct'?'#154f49':o.facility?'#143c68':signColors[o.v]);
        bulb(0,2.92,f+.084,1.26);
        if(o.facility==='precinct'){
          b.box(0,1.316,f+.023,1.101,.946,.072,0x805732);
          for(let j=-1;j<=1;j++){
            b.box(j*.274,1.342,f+.082,.254,.536,.056,j===0?cream:0xf0b766,[0,0,.047*j]);
            for(let i=0;i<3;i++)b.box(j*.274,1.471-i*.084,f+.119,.145,.023,.019,0x6f6250)
          }
        }else if(o.facility==='clinic'){
          b.box(-.029,1.444,f+.026,.684,.817,.117,0x733734);
          b.box(-.029,1.444,f+.093,.553,.126,.036,cream);b.box(-.029,1.444,f+.095,.131,.558,.04,cream)
        }else{
          // A wall calendar in ordinary shops. Reserve the medical cross
          // for clinics so it cannot be confused for a first-aid pickup.
          b.box(0,1.412,f+.073,.681,.829,.111,cream);
          b.box(0,1.73,f+.142,.701,.226,.053,0x9e3428);
          for(let j=0;j<3;j++)b.box(0,1.16+j*.147,f+.144,.457,.042,.037,j===1?0xbb4427:dark)
        }
      }else if(outer){
        const inX=x-side*(w*.5+.034);
        for(let i=0;i<Math.ceil(d/2.17);i++)b.box(inX,.47,z-d*.5+.53+i*2.17,.113,.875,.127,trim)
      }
      continue
    }
    if(a.detail==='serviceDoor')continue; // Matches the separate stair or lift.
    if(a.detail==='garments'||a.detail==='televisions'){const unit11=new Body();mallDisplay11(a,unit11,w,d);placeFixture11(b,unit11,x,z,0);continue}
    if(a.detail==='shutter'){
      b.box(x,.83,z,w,1.66,d,0x55626a);
      for(let m=0;m<11;m++)b.box(x,.09+.155*m,z,w+.01,.066,d+.054,m===1?0xb96d31:0x8f9c9d);
      for(const s of [-1,1])b.box(x+s*(w*.5-.11),.936,z,.188,1.874,d+.1,0x34424a);
      b.box(x,1.74,z,w+.097,.165,d+.088,0x45525e);
      if(w>10){
        enamel(room,o.upper===2?'试衣间  ·  服装区':o.upper===3?'影音区  ·  家电':'顾客服务台  ·  步梯',x,1.54,z+.342,4.15,.87,'#214451','#ffecbd',-.71);
        for(let j=-2;j<=2;j++)b.box(x+j*1.23,1.83,z,.87,.04,d+.09,0xd2ad57)
      }
      continue
    }
    // The steel loading door slides over the adjacent ribbed panel.
    // The lock is part of the moving leaf. Occupancy follows the same
    // door footprint as the previous build, including mid-rescue saves.
    if(a.detail==='cellBars'||a.detail==='cellDoor'){
      const sliding=a.detail==='cellDoor',gate=sliding?new Body():b,along=w>d,
        L=along?w:d,paint=sliding?0xc96b39:0x3e7975,rib=sliding?0xea9252:0x598c83;
      gate.box(x,1.143,z,along?L:.122,2.286,along?.122:L,paint);
      for(let j=0;j<7;j++){
        const y=.269+j*.284;
        gate.box(x,y,z,along?L:.146,.076,along?.146:L,rib)
      }
      for(const y of [.126,2.274])gate.box(x,y,z,along?L:.199,.124,along?.199:L,dark);
      for(const s of [-1,1]){
        const end=s*(L/2-.062);
        gate.box(x+(along?end:0),1.187,z+(along?0:end),.109,2.344,.179,dark);
      }
      if(sliding){
        gate.box(x,1.588,z+.096,1.323,.62,.079,0x814125);
        gate.box(x,1.593,z+.143,1.224,.541,.021,0xf1d29e);
        // Large painted A remains readable when the operator is close.
        for(const s of [-1,1])gate.rod([x+.17*s,1.366,z+.166],[x,1.803,z+.166],.048,dark,.041,6);
        gate.box(x,1.533,z+.169,.205,.058,.059,dark);
        gate.box(x+.969,1.11,z+.108,.331,.718,.079,dark);
        gate.torus(x+.97,1.329,z+.2,.114,.032,cream,0,12);
        gate.box(x+.97,1.166,z+.209,.31,.246,.087,0xffbe40,0,.034);
        gate.ov(x+.97,1.18,z+.265,.043,.055,.034,dark,0,7);
        room.userData.gate=gate.done(room);room.userData.gate.name='A 仓移门';
        b.box(x-1.045,2.461,z,4.886,.159,.279,0x253c46);
        b.box(x-1.045,2.54,z+.109,4.886,.059,.127,0x9aa5a5);
        for(let i=0;i<5;i++)b.box(x+1.257,.8+i*.272,z+.14,.132,.155,.1,i%2?dark:0xf7bf4a);
        const tag=placard(room,x-1.98,2.01,z+.202,1.636,.689,'A 仓','#24413e','#ffdd81');
        tag.rotation.x=-.59;bulb(x-1.989,2.444,z+.164,1.028)
      }
      continue
    }
    if(o.facility==='precinct'&&a.detail==='lockers'){
      // Loading shelves. Leave the yellow loot box visibly separate.
      for(const s of [-1,1])for(const k of [-1,1])b.box(x+s*(w/2-.06),1.106,z+k*(d/2-.052),.095,2.201,.081,accent);
      for(let j=0;j<3;j++){
        const h=.141+.784*j;
        b.box(x,h,z,w,.105,d,0xd78d3c);
        crate(x+(j%2?.526:-.485),z,h+.061,j===2?1.039:.883);
        if(j!==1)crate(x+.504,z,h+.061,.835)
      }
      continue
    }
    if(o.facility==='precinct'&&a.detail==='bench'){
      // Strapped cargo on timber skids rather than a waiting area.
      for(const i of [-1,0,1])b.box(x+i*1.112,.096,z,.166,.191,d,wood);
      for(let i=-2;i<=2;i++)b.box(x+i*.552,.221,z,.504,.086,d+.024,0xca985e);
      for(const i of [-1,0,1]){
        crate(x+.87*i,z,.274,.821);
        b.box(x+i*.87,.973,z,.063,.032,.792,0x446460)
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
      }else if(!horizontal&&o.facility==='precinct'){
        crate(x,z+.844,1.07,1.144);
        crate(x-.24,z+1.661,1.07,.82)
      }else if(!horizontal){
        for(let j=-2;j<=2;j++)b.box(x+j*.185,1.289,z+1.366,.162,.457,.516,j%2?0x485363:0xaf9773);
        b.box(x+.15,1.427,z+1.375,.991,.072,.133,cream)
      }else if(o.facility==='precinct'){
        placard(room,x,.692,z+d*.5+.014,1.858,.501,'收  货','#27534c','#fff2bf').rotation.x=-.31;
        b.tube(x+.987,1.191,z-.417,.149,.166,honey,10);
        b.tube(x+.987,1.28,z-.417,.09,.018,dark,10)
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
      if(o.stockStyle==='kitchen'){
        pantry(x-.62,1.115,z-.212);
        bowl(x+.596,1.115,z+.005);
        b.box(x-.347,1.14,z+.261,1.057,.034,.369,cream,.051);
        for(const k of [-1,1])b.box(x-.347,1.166,z+.249+k*.05,.72,.021,.027,dark);
        continue
      }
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
    if(a.detail==='shelf'){shelfDisplay(b,lit,o,a);continue}
    if(a.detail==='fruit'&&o.stockStyle==='kitchen'){
      b.box(x,.475,z,w-.06,.914,d-.078,wood);b.box(x,.96,z,w,.092,d,cream);
      pantry(x,1.01,z-.909);
      b.tube(x,1.115,z-.017,.511,.218,0xa66437,15);
      if(o.name==='椰子鸡饭铺'){
        // Chopping block, poached chicken and a ginger dipping dish.
        b.ov(x-.12,1.355,z,.285,.188,.354,0xebac47,0,9);
        for(const s of [-1,1])b.ov(x-.263,1.33,z+s*.197,.171,.128,.189,0xffca60,0,7);
        b.box(x+.242,1.359,z,.044,.271,.476,0xa7bab9,[0,.091,-.11]);
        b.rod([x+.26,1.458,z+.24],[x+.289,1.47,z+.542],.051,trim);
        b.tube(x+.136,1.063,z+.864,.205,.129,cream,9,.222);
        b.tube(x+.136,1.132,z+.864,.197,.02,0x909b39,9)
      }else{bowl(x,1.223,z);bowl(x+.211,1.01,z+.874)}
      for(const k of [-1,1])b.box(x-.617,1.531,z+1.156*k,.069,1.115,.073,trim);
      b.box(x-.619,2.066,z,.131,.103,2.417,trim);
      lit.box(x-.561,2.02,z,.046,.089,2.329,0xffcf77);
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
      if(o.stockStyle==='kitchen'){
        if(o.name.includes('火锅'))bowl(x,.932,z,true);
        else{bowl(x-.296,.932,z-.239);bowl(x+.285,.932,z+.276)}
        b.tube(x+.334,1.061,z-.461,.112,.258,cream,8);
        b.tube(x+.334,1.192,z-.461,.106,.009,0x773419,8);
        continue
      }
      if(o.stockStyle==='tea'&&!o.name.includes('咖啡')){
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
      if(o.stockStyle==='kitchen'){
        pantry(x,1.15,z-1.635);
        for(let j=-1;j<=1;j++){
          const q=z+j*.936+.295;
          if(j>0){bowl(x,1.156,q);continue}
          b.box(x,1.18,q,1.227,.045,.813,dark);
          b.tube(x,1.399,q,.394,.419,0x849997,12);
          b.tube(x,1.611,q,.411,.033,cream,12);
          b.tube(x,1.637,q,.379,.026,j?0xb93811:0xd5954c,12);
          for(const s of [-1,1])b.box(x+s*.458,1.525,q,.15,.067,.207,dark);
          b.rod([x+.105,1.637,q],[x+.477,1.998,q+.063],.026,cream)
        }
        continue
      }
      if(o.stockStyle==='tea'&&!o.name.includes('咖啡')){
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
// A single continuous play field. Cut the three water openings in one
// atlas mesh so the stream can reflect the lights below the two decks.
function waterfront(root,atlas){
  const {north,south,limit,spans}=ESTUARY,pts=[],uv=[],ndx=[];
  function panel(l,t,r,b){
    const n=pts.length/3;
    for(const [x,z] of [[l,t],[r,t],[r,b],[l,b]]){
      pts.push(x,0,z);uv.push(x/W,1-z/D)
    }
    ndx.push(n,n+2,n+1,n,n+3,n+2)
  }
  // Derive all coast cutouts directly from collision bounds. This keeps
  // the city, clinic and airport crossings in agreement at every junction.
  const water=MAP.filter(o=>o.k==='inlet');
  const cuts=[...new Set([0,D,...water.flatMap(o=>[o.t,o.b])])].sort((a,b)=>a-b);
  for(let i=1;i<cuts.length;i++){
    const t=cuts[i-1],b=cuts[i],middle=(t+b)*.5;
    const wet=water.filter(o=>o.t<middle&&o.b>middle).sort((a,b)=>a.l-b.l);
    let x=0;
    for(const o of wet){
      if(o.l>x)panel(x,t,o.l,b);x=Math.max(x,o.r)
    }
    if(x<W)panel(x,t,W,b)
  }
  const floor=new T.BufferGeometry();
  floor.setAttribute('position',new T.Float32BufferAttribute(pts,3));
  floor.setAttribute('uv',new T.Float32BufferAttribute(uv,2));floor.setIndex(ndx);
  floor.computeVertexNormals();
  const land=meshAt(root,floor,cel(new T.MeshLambertMaterial({map:atlas})));
  land.receiveShadow=true;
  return land
}
function shoreSpan(root){
  const {north,south,limit,spans}=ESTUARY,mid=(north+south)/2,d=south-north;
  const rail=0x637782,stone=0xe5dac1,dark=0x2f4150;
  const bank=new Body(),streak=new Body();
  const bridge=group(root);
  bridge.name='海甸溪';
  function bankSide(x1,z1,x2,z2,side){
    const length=hyp(x1-x2,z1-z2),nx=(x2-x1)/length,nz=(z2-z1)/length;
    const dx=side*nz,dz=side*nx,horizontal=!!nx;
    const line=(yy,width,height,col,offset=0)=>bank.box((x1+x2)*.5+dx*offset,yy,(z1+z2)*.5+dz*offset,
      horizontal?length:width,height,horizontal?width:length,col);
    line(-.54,.55,1.114,0x776f60,.264);
    line(.107,.257,.179,0xb8ad98);line(.47,.059,.05,rail);line(.81,.063,.05,rail);
    const n=Math.ceil(length/1.527);
    for(let i=0;i<=n;i++){
      const x=lerp(x1,x2,i/n),z=lerp(z1,z2,i/n);
      bank.box(x,.46,z,.068,.721,.072,dark);
      if(i%3===0){
        bank.box(x,.37,z,.213,.85,.22,rail);
        streak.box(x,.809,z,.225,.083,.236,0xffc572);
        if(i%2)bank.torus(x-.142*dx,.052,z-.142*dz,.268,.081,0x213036,horizontal?0:PI/2,9)
      }
    }
  }
  for(const o of MAP)if(o.river==='creek'){
    bankSide(Math.max(o.l,30),north,o.r,north,-1);
    bankSide(Math.max(o.l,24),south,o.r,south,1)
  }
  for(const [x,t,b] of [[30,0,north],[24,south,57.5],[7,57.5,71],[3,71,80]])bankSide(x,t,x,b,1);
  bankSide(7,57.5,24,57.5,1);bankSide(3,71,7,71,1);bankSide(0,80,3,80,1);
  for(const {l,r,t,b} of NANDU){
    if(t!==0){bankSide(l,t,l,b,-1)}
    else{bankSide(l,t,l,north,-1);bankSide(l,south,l,b,-1)}
    bankSide(r,t,r,b,1)
  }
  bankSide(196,83,200,83,-1);
  for(const [x,z,w,h,name] of JIANG_SPANS){
    bank.box(x,-.26,z,w+.191,.5,h+.139,0x788989);
    const color=z<82?0x9be7ff:0xffbe68;
    for(const s of [-1,1]){
      const rz=z+s*(h/2-.057);
      bank.box(x,.087,rz,w,.176,.284,rail);
      for(let j=0;j<=w;j++){
        const xi=x-w/2+j;
        bank.box(xi,.427,rz,.089,.701,.087,stone);
        if(!(j%2)){
          bank.box(xi,.106,rz-.171*s,1.94,.182,.126,j%4?0xc5963d:0x414246)
        }
        if(!(j%5)){
          bank.tube(xi,1.23,rz,.076,2.426,rail);
          bank.rod([xi,2.26,rz],[xi,2.67,rz-.545*s],.066,rail);
          streak.box(xi,2.708,rz-.619*s,.184,.13,.443,color)
        }
      }
      for(const y of [.46,.755])bank.box(x,y,rz,w,.065,.061,rail);
      streak.box(x,.786,rz,w,.036,.059,color);
    }
    const ox=x-w/2-1.312,oz=z+h/2+.283;
    for(const s of [-1,1])bank.tube(ox+s*1.251,.806,oz,.056,1.617,rail,6);
    bank.box(ox,1.659,oz,3.577,1.116,.116,rail,[-.723,0,0]);
    enamelPlate(bridge,ox,1.765,oz+.104,z<82?13:14,3.452,-.723)
  }
  const high=[];
  for(const [x,w,label] of spans){
    const big=x===46,half=w/2,lit=big?0x72d9f4:0xffc558;
    bank.box(x,-.29,mid,w+.21,.57,d+.1,0x617481);
    for(const s of [-1,1]){
      const u=x+s*(half-.088);
      bank.box(u,.108,mid,.24,.216,d,stone);
      bank.box(u,.68,mid,.11,.14,d,dark);
      streak.box(u,.743,mid,.099,.055,d,lit);
      bank.box(u,.353,mid,.051,.056,d,rail);
      for(let j=0;j<=16;j++){
        const z=north+j*d/16;
        bank.box(u,.43,z,.088,.54,.091,rail);
        bank.box(u-s*.133,.135,z,.061,.117,d/16-.08,j%2?0x34444a:0xf7ad44)
      }
      for(const z of [north+.23,south-.23]){
        bank.box(u,.78,z,.34,1.55,.37,dark);
        streak.box(u,1.27,z,.36,.334,.39,lit);
        bank.box(u,1.56,z,.43,.109,.452,stone)
      }
      // Keep the approach clear, including when the dog draws a crowd.
      if(!big)for(const z of [mid-3.16,mid+3.16]){
        bank.tube(u,.871,z,.073,1.83,rail,7);
        streak.ov(u,1.906,z,.176,.203,.176,0xffecb8,0,7)
      }
    }
    if(big)for(const j of [-1,1]){
      // Twin diamond pylons and two planes of harp stays.
      const z=mid+j*3.728,tower=new Body(),strings=new Body();
      for(const s of [-1,1]){
        const u=x+s*(half+.229);
        bank.box(u,.228,z,.94,1.815,.863,0x879999);
        bank.box(u,1.08,z,.816,.27,.851,stone);
        const foot=[u,1.12,z],crown=[x+s*.44,8.42,z];
        tower.rod(foot,crown,.346,0xd6dedc,.236,6);
        tower.rod([u,1.13,z+.322],[crown[0],8.41,z+.234],.042,0xb9efee,.045,5);
        tower.rod([x+s*1.34,6.76,z],[x-s*.06,6.76,z],.145,0x97aeb2,.114,6);
        for(let k=1;k<=7;k++){
          const kx=lerp(crown[0],foot[0],k*.047),ky=8.43-k*.33;
          for(const end of [-1,1]){
            const run=(8-k)*(end===j?.714:.488);
            strings.rod([kx,ky,z],[u,.29,z+end*run],k%3?.028:.045,
              k%3?0xdae6e0:0xd1b779,.023,5)
          }
        }
      }
      tower.box(x,8.584,z,1.35,.528,.579,0xeaf4ee);
      tower.box(x,8.936,z,.59,.238,.559,0xff4131);
      const pylons=group(bridge);pylons.name=label;
      const m=cel(PLAIN.clone()),wire=SHINE.clone();
      m.transparent=wire.transparent=true;m.depthWrite=wire.depthWrite=false;
      tower.done(pylons,m,false);strings.done(pylons,wire,false);
      high.push({x,z,m,wire})
    }
    const ox=x+(big?-1:1)*(half+1.456),oz=south+1.144;
    for(const s of [-1,1])bank.tube(ox+s*1.157,.875,oz,.049,1.75,rail,6);
    bank.box(ox,1.66,oz,3.284,.992,.103,rail,[-.73,0,0]);
    enamelPlate(bridge,ox,1.766,oz+.11,big?9:x===105?10:12,3.16,-.73)
  }
  bank.done(bridge);streak.done(bridge,SHINE,false);
  // A moored skiff and net floats on the estuary, well outside both lanes.
  const skiff=group(bridge,81,-.49,mid+.75),hull=new Body();
  hull.box(0,0,0,3.81,.25,1.36,0x29758c);
  for(const s of [-1,1]){
    hull.box(-.26,.21,.628*s,3.42,.485,.109,0x45858c);
    hull.box(-.22,.45,.63*s,3.428,.078,.103,0xfad98e);
    hull.rod([1.46,.24,s*.618],[2.392,.296,0],.22,0x3e6374,.104,6);
    hull.box(-1.21,.014,s*.773,.291,.32,.213,0xe57525)
  }
  for(const x of [-1.37,.02,1.08])hull.box(x,.24,0,.33,.068,1.24,0xab7248);
  hull.box(-1.628,.564,0,.49,.802,.46,0x263744);hull.box(-1.83,.865,0,.628,.286,.464,0xf05232);
  hull.torus(-.38,.274,.087,.353,.114,0xee6a2d,[PI/2,0,0],12);
  hull.done(skiff);
  return (g,view)=>{
    bridge.visible=view.near(111,64,121);
    if(!bridge.visible)return;
    skiff.position.y=-.469+.054*Math.sin(g.time*1.66);
    skiff.rotation.set(.087*Math.sin(g.time*1.362),.342+.04*Math.sin(g.time*.8),.048*Math.cos(g.time*1.8));
    for(const {x,z,m,wire} of high){
      // Fade just the overhead superstructure once a teammate is underneath.
      let fade=1;
      for(const {p} of g.squad){
        if(p.hp<=0||Math.abs(p.x-x)>4.8)continue;
        fade=Math.min(fade,clamp((Math.abs(p.z-z+2.11)-2.136)/1.92,0,1))
      }
      m.opacity=.145+.85*fade;wire.opacity=.104+.84*fade
    }
  }
}

// Jinmao East Road. The glass atrium and ribbed metal corners share the
// real entrance and hide along with the entire exterior when we step in.
function bayAtrium(b,o,root){
  const lights=new Body(),sz=o.d*.5,hw=o.w*.5,h=o.h;
  const brass=0xc09666,glass=0x23455a,frame=0x52606c,beige=0xddd7c9;
  for(const a of o.parts.slice(0,5)){
    b.box(a.x-o.x,h/2,a.z-o.z,a.w,h,a.d,glass);
    b.box(a.x-o.x,.146,a.z-o.z,a.w+.027,.291,a.d+.034,0x394451)
  }
  b.box(0,h-.16,-.46,o.w+.19,.33,o.d-.517,beige);
  b.box(0,h+.086,-1.076,7.4,.22,7.95,0x173d4b);
  for(let i=-5;i<=5;i++)b.box(i*.703,h+.218,-1,.079,.09,8.245,0x95a9ad);
  for(let i=-3;i<=3;i++)b.box(0,h+.235,-1+i*1.19,7.61,.093,.085,0x95a9ad);
  b.box(0,h*.57+1.33,sz-.137,o.w-.26,h-2.22,.21,glass);
  b.box(0,2.92,sz+.28,o.w,.12,.904,frame);
  lights.box(0,2.876,sz+.675,o.w-.12,.044,.132,0xffdda8);
  for(const s of [-1,1]){
    b.box(s*(hw-.13),3,0,.234,6.1,o.d,beige);
    for(let i=0;i<=13;i++){
      const z=sz-i*.923;
      b.box(s*hw,3,z,.33,6.05,.112,brass);
      if(i<13)b.box(s*hw,1.33,z-.453,.252,2.36,.849,glass)
    }
    for(let k=0;k<8;k++){
      const x=s*(DOOR_HALF+.37+k*.797);
      b.box(x,1.41,sz+.116,.76,2.746,.12,k%3===1?0x486776:0x234450);
      b.box(x-s*.386,1.41,sz+.197,.046,2.786,.142,brass);
      b.box(x,1.83,sz+.249,.795,.09,.145,frame);
      lights.box(x,2.34,sz+.181,.71,.635,.042,k%4===1?0x21516a:0xb78559)
    }
    for(let i=0;i<5;i++)b.box(s*(.316+i*.72),4.49,sz+.031,.054,3.21,.092,brass);
    for(let i=0;i<20;i++){
      const f=i/19,x=s*(3.42+f*4.543);
      const lip=.284+.369*Math.sin(PI*f);
      const base=3.58-.604*Math.cos(PI*f*1.45);
      b.box(x,(h+base)/2,sz+lip,.168,h-base+.67,.329,brass,[-.042,0,.09*s]);
      lights.box(x+.046*s,base-.283,sz+lip+.17,.134,.154,.087,0xffda96);
      if(i%4===0)lights.box(x-s*.051,(h+base)/2,sz+lip+.158,.048,h-base+.47,.068,0xf1e5b0)
    }
  }
  b.box(0,3.72,sz+.56,6.284,1.46,.19,0x123549,[-.639,0,0]);
  islandLettering(root,0,3.806,sz+.71,6.04,1.352,-.639,'jinmao-east-mall','万象城','H A I K O U    ·    M I X C',true);
  enamelPlate(root,-4.76,2.58,sz+.574,7,2.78,-.579);
  for(const i of [-1,1])b.box(i*1.78,1.36,sz+.098,.161,2.72,.196,beige);
  lights.done(root,SHINE,false)
}


// One reusable set of objects per map. Inside items use the same threshold
// as walls, people and ordinary supplies. No x-ray pointers through roofs.
function fieldProps(root){
  const shells={},navy=0x21665d,edge=0x429080,gold=0xf3af31,iron=0x102129;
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
  const sign=placard(lid,0,.306,.484,.885,.386,'补  给','#115448','#fff4c1');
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


// Paper folds share a narrow gold edge, river ink and a paperweight. Rely on
// the existing incident hit areas; the prop itself is never a collider.
function paperMaps(root){
  const pool=[];
  function makeCopy(){
    const board=group(root),paper=new Body();
    board.rotation.y=-.34;
    blob(board,0,0,1.89,1.175);
    for(let i=-1;i<=1;i++){
      const x=i*.482,tilt=i%2?-.21:.21,y=.109;
      const x0=x+.012;
      paper.box(x,y,0,.501,.039,.968,i===0?0xfff2cc:0xe9d296,[0,0,tilt]);
      for(const s of [-1,1]){
        paper.box(x0+.114*s,y+.023+s*tilt*.11,0,.032,.009,.808,0xc8996c,[0,0,tilt]);
        paper.box(x,y+.028,s*.307,.483,.012,.024,0xb48755,[0,0,tilt])
      }
      paper.box(x,y+.035,.068*i,.511,.017,.132,0x218eae,[0,-.134,tilt])
    }
    paper.tube(.46,.161,.25,.109,.117,0xb44024,11);
    paper.tube(.46,.242,.25,.092,.062,0xfbbc51,10);
    paper.done(board,SHINE,false);
    return board
  }
  return (g,v)=>{
    let n=0;
    if(!g.hasMap)for(const item of g.incidents.objects){
      if(item.event!=='chart'||!item.life||!v.near(item.x,item.z,1.4)||!g.revealed(item))continue;
      const obj=pool[n]??=makeCopy();n++;
      obj.visible=true;obj.position.set(item.x,cityRise((g.slope10||g.city?.plan),item.x,item.z)+.022,item.z)
    }
    for(let i=n;i<pool.length;i++)pool[i].visible=false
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
  // The green belt is a pedestrian park. A pair of curving running
  // tracks runs from the waterfront path to Binhai Avenue.
  for(const [x,z,a,b,pad] of [[24.3,68.44,35.48,23.71,0],[38.87,7.17,17.74,14.28,1],[93.07,9.41,40.15,16.562,2]]){
    c.save();c.beginPath();c.rect(x-a*.5,z-b*.5,a,b);c.clip();rect(x,z,a,b,'#5e835d');
    for(let i=0;i<275;i++)ellipse(c,x+(r()-.5)*a,z+(r()-.5)*b,.33+r()*2,.14+r()*1.47,
      ['#80946699','#92a67570','#174f395c','#305c3e65','#667c4757'][i%5],r()*2.79);
    if(pad===0){
      const loop=[[8,66],[11,59,21,59,28,61.686],[37,65,42,61,40,72],[38,79,23,75,20,76],[8,78,9,72,8,66]];
      for(const [n,k] of [[2.84,'#b6b392'],[2.39,'#945340'],[.081,'#edd4b4']])paintCurve(c,k,n,loop);
      for(const path of [[[23,68],[24.323,74,27,76],[29,80,31.6,81]],[[12,68],[15,65,14.4,60],[17,56]],[[35,67],[36,62,31,56]]]){
        paintCurve(c,'#c5ae85',1.92,path);
        c.save();c.setLineDash([.62,.064]);paintCurve(c,'#d2bf9e',1.728,path);c.restore()
      }
    }else paintCurve(c,'#9a9883',2.64,[[x-a*.39,z+7],[x-a*.354,z-.75,x+.743,z+.612],[x+a*.346,z+1.77,x+a*.375,z+8]]);
    c.restore()
  }
  rect(226.5,94.5,53,66.84,'#8e9995');
  for(let i=0;i<11;i++)for(let j=0;j<13;j++){
    rect(202.473+i*5,64.18+j*5.04,4.927,4.976,['#747d80','#767c7f','#707e83','#7f8889'][Math.floor(r()*4)])
  }
  for(const [x,z,a,b] of ROADS){
    rect(x,z,a+.96,b+.96,'#807d72');rect(x,z,a+.75,b+.75,'#e5cfac');
  }
  for(const [n,pts] of CITY_CURVES)paintCurve(c,'#decbaf',n+.771,pts);
  for(const [x,z,a,b] of ROADS)rect(x,z,a,b,['#5d6770','#626a6e','#65727a'][district(x)]);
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
  for(const [n,pts] of CITY_CURVES){
    c.save();const trail=pts[0][0]===7;
    paintCurve(c,trail?'#a89680':'#646d73',n,pts);
    c.setLineDash(trail?[.44,.26]:[2.566,1.641]);
    paintCurve(c,trail?'#dac687':'#ebc765',trail?.089:.129,pts);c.restore()
  }
  for(const [x,z,rot] of [[24,84,0],[37.6,84,0],[44.8,89.9,1],[44.8,103.5,1],[25.61,107.8,0],
    [46,16,1],[105,15.73,1],[46,44.62,1],[113.22,21,0],[126.51,21,0],[104.98,53.48,1],
    [138.71,49,0],[145,26,1],[80.33,86.44,1],[75.64,107.72,0],[96.56,100.51,0],[126.71,72,0],[134.25,72,0],
    [167.37,72,0],[179.34,79.12,1],[179.34,91.66,1],[158.46,104.25,0],[202.64,72,0],[228.5,84.946,0],[246,62,1],[225,56,0]]){
    for(let j=0;j<8;j++)rect(x+(rot?j*.79-2.76:0),z+(rot?0:j*.79-2.76),rot?.46:2.217,rot?2.217:.46,'#fff6d8b4')
  }
  for(const [x,z,a] of [[7,82.35,0],[39,106.1,0],[47.77,57.17,-PI/2],[44.28,31.1,PI/2],[47.82,38.2,-PI/2],
    [59,23,0],[69,19,PI],[87,23,0],[103.42,34,PI/2],[106.82,41.53,-PI/2],[122.81,19,PI],
    [87.34,50.6,0],[143.13,38.8,PI/2],[146.94,33.2,-PI/2],[168,82.64,PI],[170,74.31,0],[181,97,-PI/2],
    [193,93.69,PI],[193,98.41,0],[193,74.56,0],[193,69.44,PI],[214.58,54.47,PI],[234.62,57.62,0],[241.4,86.4,0]]){
    c.save();c.translate(x,z);c.rotate(a);
    paintCurve(c,'#fff8d6ac',1,[[-1.3,-.16],[.052,-.16],[.052,-.578],[1.38,0],[.052,.585],[.052,.16],[-1.3,.16]],true);c.restore()
  }
  const write=(x,z,str,size,col,rot=0)=>{
    c.save();c.translate(x,z);c.rotate(rot);
    c.scale(.025,.025);
    c.font='900 '+Math.round(size*40)+'px "Arial Black", "PingFang SC", sans-serif';
    c.textAlign='center';c.textBaseline='middle';
    c.fillStyle=col;c.fillText(str,0,0);c.restore()
  };
  // Geographic names and lane markings are permanent pieces of scenery.
  for(const [x,z,name,rot] of HK_LABELS){
    if(z===72&&x<122)continue;
    write(x,z,name,name.length>4?1.234:1.31,'#ffe6b2cf',rot===1?-PI/2:rot||0)
  }
  for(const [x,z,t] of [[240,99,'T2  ·  04'],[205,107,'T2  ·  03'],[252,74,'06'],[234,118,'05'],[232,46,'07']]){
    rect(x,z,6.368,1.632,'#243139ac');write(x,z,t,1.123,'#ffcf6e')
  }
  for(const [x,z,direction] of [[245.22,114.77,-1],[207.14,112.66,1],[238.67,44.46,1]]){
    for(const s of [-1,1]){
      rect(x,z+6.5*s,15.836,.132,'#e5e3d9ce');
      rect(x+8.03*s,z,.16,12.95,'#eeece394');
      for(let i=0;i<7;i++)rect(x+(i-3)*2.47,z+6.88*s,1.92,.168,'#e8b153')
    }
    paintCurve(c,'#efba46',.196,[[x,z],[x+8.73*direction,z],[x+13*direction,z,x+13*direction,z-6],[x+13*direction,z-13]])
  }
  const hub=GOALS[2];
  for(const s of [-1,1]){
    rect(hub.x+s*8.86,hub.z,.159,18.93,'#f6cd61');
    rect(hub.x,hub.z+s*9.39,17.861,.163,'#f6cd61');
    for(let i=0;i<8;i++)rect(hub.x+s*9.7,hub.z-8.18+i*2.3,.891,.578,i%2?'#faf0d4':'#d77033')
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
    if(o.k==='gate'||o.k==='inlet')continue;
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
// Mooring hardware and the worn seaward edge of the first playable quay.
// All rigid pieces sit on the water side of the existing navigation line.
function shoreline11(root){
  const dry=new Body('masonry'),fixtures=new Body('iron'),rand=seeded(9839);
  const waterline=(x,a,b)=>{
    for(let z=a;z<b;z+=1.584){
      const span=Math.min(1.565,b-z);
      dry.box(x-.205,-.275,z+span*.5,.399,.593,span,0x727576,0,.027)
       .box(x-.207,.053,z+span*.5,.409,.097,span,0x9b9788,0,.019);
      for(let j=0;j<3;j++){
        const u=x-.38-rand()*.489,v=z+span*rand();
        dry.rock(u,-.488-rand()*.214,v,.259+.36*rand(),.237+rand()*.282,.285+.428*rand(),[0x455d5a,0x4a6264,0x555967][j],[rand()*.57,rand()*PI,.145],1);
        if(rand()>.32)dry.rock(u-.122,-.329,v,.233,.153,.311,0x385147,[0,j,.397])
      }
    }
    for(let z=a+.6;z<b-.34;z+=3.15){
      fixtures.tube(x-.162,.22,z,.113,.432,0x243642,11,.096)
        .tube(x-.162,.398,z,.161,.068,0x344451,11,.151)
        .coat('lacquer').tube(x-.162,.355,z,.115,.079,0xc48931,9,.107)
        .box(x-.16,.107,z,.329,.062,.396,0x3f4d51);
      if(z+3.15<b-.18)for(let j=0;j<6;j++){
        const p=k=>[x-.171,.287-.24*Math.sin(k*PI/6),z+k*.525];
        fixtures.coat('weave').rod(p(j),p(j+1),.026,0xab8353,.024,5)
      }
      if(z+1.58<b){
        fixtures.coat('tread').torus(x-.448,-.194,z+1.53,.374,.096,0x1e292a,[0,PI/2,0],14)
          .coat('weave').rod([x-.321,.013,z+1.53],[x-.461,.241,z+1.492],.038,0x987255,.03,6)
      }
    }
  };
  waterline(7,57.53,70.97);waterline(3,71.04,79.99);waterline(24,43.27,57.41);
  const x=7.296;
  for(let j=0;j<8;j++){
    const z=58.38+j*1.493;
    dry.box(x,.023,z,.09,.033,1.44,j%2?0xf0d68e:0x4b5154);
    if(j===1||j===6)spray11(dry,x-.204,.059,z,.413,.332,rand,[0x274830,0x658444,0x486535],13)
  }
  for(let i=0;i<3;i++)fixtures.coat('weave').torus(7.83,.059+.041*i,61.78,.247+.019*i,.035,0xbd9d69,[PI/2,0,0],15);
  const wall=dry.done(root);wall.name='海堤 · 潮间带';
  const post=fixtures.done(root);post.name='海堤 · 缆桩';
}
const islandSurf11=`
  vec2 flowingUV=q*vec2(.049,.073)+vec2(t*.0091,-t*.033);
  vec3 freq1=texture2D(chop11,flowingUV).rgb;
  vec3 freq2=texture2D(chop11,q*vec2(.079,.184)+vec2(-t*.0184,t*.046)).rgb;
  float ph=.68*sin(q.x*.84+q.y*1.71+t)+.46*sin(q.x*1.67+q.y*3.46-t*.84)+freq1.g;
  vec2 slope=vec2(.3*(freq1.g-.51)+.12*(freq2.b-.5),.46*(freq2.g-.47)+.14*(freq1.b-.5)+.074*ph);
  vec3 n11=normalize(vec3(slope.x,1.,slope.y));
  vec3 v11=normalize(vec3(-.151,.735,.664));
  vec3 r11=reflect(-v11,n11);
  float f11=.021+.979*pow(1.-max(dot(n11,v11),0.),5.);
  float surf=dist+.246*ph+.147*sin(t*1.71+q.x*.39)+.51*(freq2.g-.5);
  float offshore=smoothstep(.02,5.618,dist+freq1.r*2.1);
  vec3 deep=mix(vec3(.035,.224,.212),vec3(.008,.049,.087),offshore);
  vec3 col=deep*(.81+freq1.r*.59+slope.y*.456);
  float ripple=sin(q.y*6.8+q.x*.97+ph*3.+t*1.55);
  float wave=smoothstep(.114,.712,freq2.g)*(.25+.75*max(0.,ripple));
  float glint=pow(max(0.,dot(r11,normalize(vec3(.138,.763,-.612)))),98.);
  col+=vec3(.304,.546,.738)*(f11*3.1+glint*(.12+.623*wave));
  vec2 edgeNoise=texture2D(chop11,q*.172+t*.007).gb;
  float foam=1.-smoothstep(.07,.362,abs(surf-.52+edgeNoise.y*.21));
  foam+=.413*(1.-smoothstep(.021,.197,abs(surf-1.295+edgeNoise.x*.57)));
  foam*=smoothstep(.382,.636,edgeNoise.x+.15*edgeNoise.y);
  col=mix(col,vec3(.632,.843,.838),min(.817,foam*.84));
  if(q.x>=0.&&q.x<64.&&q.y>27.&&q.y<42.){
    float dx=abs(abs(q.x-20.)-4.28+ph*.22);
    float band=pow(.5+.5*ripple,3.)*(.13+.87*abs(sin(q.y*2.1+ph)));
    col+=vec3(.039,.281,.394)*band*exp(-dx*1.52);
    col+=vec3(.389,.146,.036)*band*exp(-abs(abs(q.x-43.8)-3.64+ph*.34)*1.74);
  }
`;

// An offshore ferry turns into the channel as the beacon comes on.
// The horn is a one-shot mission event, independent of visibility. Motion
// uses simulation time so the hull, wake and signal pause simultaneously.
function ferryTrack12(t){
 const a=.94,r=11,K=3.021
 const dt=clamp(t-.431,0,30),s=K*(dt-1.92*(1-Math.exp(-dt/1.92)))
 const w=Math.max(0,a-s/r)
 return {x:55.74-r*(Math.sin(a)-Math.sin(w))-Math.max(0,s-r*a),z:-8.818+r*(Math.cos(w)-Math.cos(a)),yaw:PI+w,speed:K*(1-Math.exp(-dt/1.92))}
}
function pilotage12(root,time){
 const boat=group(root),b=new Body('paint'),l=new Body('ember')
 const rib=[[-5.93,.96,.639],[-5.685,1.421,.773],[-4.436,1.638,.791],[.043,1.716,.792],[3.211,1.53,.877],[4.711,1.168,.961],[5.424,.764,1.139],[6.052,.018,1.374]]
 const navy=0x172733,white=0xe2dbc3,teal=0x257361,iron=0x647681,ink=0x1c3543
 for(const s of [-1,1]){
  for(let j=1;j<rib.length;j++){
   const p=(h,r,k=j)=>[rib[k][0],h*rib[k][2],s*r*rib[k][1]]
   const skin=(h,r,H,R,c)=>b.quad(p(h,r,j-1),p(h,r),p(H,R),p(H,R,j-1),c)
   skin(-.61,.62,.187,.89,0x943625);skin(.187,.89,.64,1,teal)
   skin(.64,1,.835,1.006,navy);skin(.835,1.006,1,.944,white)
   skin(1,.944,1,0,0x91684a)
   pipe12(b,[p(.72,1.008,j-1),p(.72,1.008)],.074,'tread',navy,6)
   if(j<3||j>=5){
    const rail=(n,k)=>{const q=p(1,.903,k);q[1]+=n;return q}
    b.coat('iron').rod(rail(.566,j-1),rail(.566,j),.027,white,.029,5)
    b.coat('iron').rod(rail(.01,j),rail(.571,j),.024,iron,.024,5)
   }
  }
  for(let i=0;i<4;i++){
   const x=i*2.161-3.517
   b.coat('tread').torus(x,.444,s*1.687,.252,.084,navy,0,12)
   b.coat('weave').rod([x-.051,.736,s*1.636],[x,.633,s*1.67],.023,0xc18d4b)
  }
  b.box(-.433,1.072,s*1.294,7.77,.421,.139,white,0,.049)
  for(let j=0;j<8;j++){
   const x=-3.703+j*.943
   b.coat('glazing').box(x,1.773,s*1.264,.921,.933,.118,j>4?0x3e585e:ink)
   b.coat('iron').box(x+.443,1.778,s*1.293,.088,1.057,.165,white)
   if(j===3||j===6||j===2)l.box(x,1.82,s*1.33,.776,.766,.022,j===3?0xffb469:0xfbc583)
  }
  b.box(-.466,2.294,s*1.287,7.92,.165,.126,teal,0,.053)
  b.coat('hide').rod([-.815,1.63,1.361*s],[-.779,2.336,1.335*s],.056,navy)
  b.torus(-.813,1.654,1.389*s,.316,.084,0xf75a20,0,14)
  b.coat('iron').rod([3.43,1.317,1.27*s],[3.61,2.341,1.298*s],.059,white)
  b.coat('glazing').box(3.476,1.772,.633*s,.115,.964,1.189,0x35424b,[0,0,-.159])
  l.coat('ember').ov(3.419,2.533,s*1.264,.071,.09,.094,s>0?0xef291a:0x41f08b,0,7)
 }
 b.box(-.512,2.422,0,8.409,.194,2.991,white,0,.085)
 b.box(-.541,2.521,0,7.964,.052,2.774,0xadb0a2)
 for(let i=0;i<2;i++){
  const x=-3.42+i*1.577
  b.coat('shell').box(x,2.716,0,1.235,.396,1.749,teal,0,.156)
  for(const k of [-1,1])b.coat('weave').box(x+k*.373,2.743,0,.105,.394,1.784,white,.006,.041)
 }
 b.coat('iron').tube(1.976,3.289,0,.047,1.596,navy,7,.034)
 b.coat('alloy').rod([1.976,3.467,-.737],[1.976,3.467,.737],.036,white)
 b.coat('shell').tube(1.976,3.879,0,.174,.162,white,8)
 b.box(-.628,2.624,0,1.436,.139,1.284,0x718481,0,.042)
 for(let j=-3;j<=3;j++)b.box(-.614+.166*j,2.704,0,.064,.041,1.124,navy)
 b.box(2.961,2.576,0,.424,.141,.887,0x435061,0,.047)
 l.box(3.174,2.596,0,.053,.096,.749,0xffe5a7)
 b.done(boat,PLAIN,false);l.done(boat,SHINE,false)
 boat.name='海口湾 · 末班船'
 const mast=group(boat,1.976,4.096,0)
 new Body().ov(0,0,0,.106,.094,.104,0xffffac,0,9).done(mast,SHINE,false)
 const sprite=texture(128,128,(ctx,w,h)=>{
   const a=ctx.createRadialGradient(w/2,h/2,2,w/2,h/2,w/2)
   for(const [k,v] of [[0,'#ffffff'],[.07,'#fffcdfdd'],[.301,'#ffce7a59'],[.723,'#ffb95e12'],[1,'#ffa55e00']])a.addColorStop(k,v)
   ctx.fillStyle=a;ctx.fillRect(0,0,w,h)
 })
 const glow=(target,x,y,z,size)=>{
   const m=new T.Sprite(new T.SpriteMaterial({map:sprite,depthWrite:false,transparent:true,blending:T.AdditiveBlending}))
   m.scale.setScalar(size);m.position.set(x,y,z);target.add(m);return m
 }
 const lamp=glow(mast,0,0,0,2.121)
 const focus=glow(root,LIGHTHOUSE.x,8.137,LIGHTHOUSE.z+1.16,6.643)
 const top=group(root,LIGHTHOUSE.x,7.958,LIGHTHOUSE.z)
 const cone=new T.CylinderGeometry(.307,2.119,23,24,4,true)
 const mat=new T.MeshBasicMaterial({color:0xffe1ac,transparent:true,blending:T.AdditiveBlending,opacity:.129,depthWrite:false})
 mat.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 beamN12,beamV12; varying float beamT12;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
    beamN12=normalMatrix*normal;
    beamV12=-mvPosition.xyz;
    beamT12=1.-uv.y;`)
   s.fragmentShader='varying vec3 beamN12,beamV12; varying float beamT12;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float view12=max(dot(normalize(beamN12),normalize(beamV12)),0.);
    diffuseColor.a*=smoothstep(.0,.758,view12)*(1.-smoothstep(.54,1.,beamT12))/(.49+beamT12*.784);`)
 }
 mat.customProgramCacheKey=()=> 'tower-beam-12'
 meshAt(top,cone,mat,0,-4.064,-10.763,[1.209,0,0])
 return (g,view)=>{
   const age=g.stage?g.time-(g.towerAt12??-99):-1
   const {x,z,yaw,speed}=ferryTrack12(age)
   const blink=age>=0?(age%2.48):1.114
   const signal=blink<.251||blink>.523&&blink<.822
   const shown=boat.visible=age<25&&view.near(x,z,11)
   if(shown){
     boat.position.set(x,-.613+.041*Math.sin(g.time*2.121),z)
     boat.rotation.set(Math.sin(g.time*2.17)*.043,yaw,Math.cos(g.time)*.014,'YXZ')
     lamp.material.opacity=signal?.968:.107
     mast.scale.setScalar(signal?1.151:1)
   }
   top.visible=focus.visible=age>=0&&view.near(45,6,32)
   top.rotation.y=.891*Math.sin(age*1.062-1.18)
   focus.material.opacity=.584+.331*Math.cos(top.rotation.y*3.82)
   time.route12.value.set(age>=0?top.rotation.y:20,x,z,age<25?yaw:20)
   time.reply12.value.set(speed,Number(signal))
   root.userData.harbour12={x,z,yaw,age,shown,signal,lit:top.visible}
 }
}
const signalWater12=`
  if(q.y<.48){
   if(route12.x<4.){
    vec2 offset=q-vec2(45.,6.);
    vec2 lateral=vec2(cos(route12.x),-sin(route12.x));
    float k=dot(offset,lateral)+freq2.g*.493-.316,m=dot(offset,vec2(-lateral.y,-lateral.x));
    float pool=exp(-k*k*.172-pow(abs(m-20.4)*.146,2.));
    float glimmer=exp(-.413*abs(offset.x+.743*ripple))*exp(q.y*.151);
    col+=vec3(.856,.583,.159)*(.414*pool+.52*glimmer)*(.163+.837*wave);
   }
   if(route12.w<5.){
    vec2 hd=vec2(cos(route12.w),-sin(route12.w)),crossWake=vec2(-hd.y,hd.x);
    vec2 delta=q-route12.yz;
    float d=-dot(delta,hd),l=dot(delta,crossWake);
    float side=abs(l)+.237*ph;
    float v=clamp(reply12.x*.339,0.,1.);
    float tail=smoothstep(.9,5.54,d)*(1.-smoothstep(8.,18.,d));
    float wake=exp(-abs(side-(1.163+.203*d))*(2.57-.061*clamp(d,0.,19.)));
    float churn=(1.-smoothstep(.27,2.62,side))*smoothstep(4.76,6.,d);
    col*=1.-.619*(1.-smoothstep(.71,1.22,length(vec2(d/7.024,l/2.21))));
    float wink=exp(-.816*abs(d+1.7+.631*ripple))*(1.-smoothstep(1.6,4.9,side));
    col=mix(col,vec3(.54,.822,.871),v*tail*(.198+.67*freq2.g)*(.317*churn+.684*wake));
    col+=vec3(.833,.641,.36)*(.086+.664*reply12.y)*wink*(.079+.921*wave);
   }
  }
`

function ocean(root){
  const time={value:0,route12:{value:new T.Vector4(20,0,0,20)},reply12:{value:new T.Vector2()}};
  const water=new T.ShaderMaterial({uniforms:{t:time,chop11:{value:squallTexture()},route12:time.route12,reply12:time.reply12},vertexShader:[
   'varying vec3 pos; void main(){vec4 world=modelMatrix*vec4(position,1.0);pos=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}'
  ].join('\n'),fragmentShader:[
   'varying vec3 pos; uniform float t; uniform sampler2D chop11; uniform vec4 route12; uniform vec2 reply12;',
   'void main(){vec2 q=pos.xz;',
   `vec2 ext=vec2(${W/2}.,${D/2}.);vec2 offs=max(abs(q-ext)-ext,vec2(0.));float dist=length(offs);`,
   `if(q.x<${ESTUARY.limit.toFixed(1)}&&q.y>${ESTUARY.north.toFixed(1)}&&q.y<${ESTUARY.south.toFixed(1)})dist=min(${ESTUARY.limit.toFixed(1)}-q.x,min(q.y-${ESTUARY.north.toFixed(1)},${ESTUARY.south.toFixed(1)}-q.y));`,
   'if(q.x>=185.&&q.x<=200.)dist=max(0.,min(q.x-185.,(q.y<83.?196.:200.)-q.x));',
   'if(q.x<30.&&q.y<28.)dist=30.-q.x;',
   'if(q.x<24.&&q.y>=43.&&q.y<57.5)dist=min(24.-q.x,57.5-q.y);',
   'if(q.x<7.&&q.y>=57.5&&q.y<80.)dist=(q.y>71.?3.:7.)-q.x;',
   islandSurf11,signalWater12,
   'gl_FragColor=vec4(col,1.);',
   '#include <colorspace_fragment>',
   '}'
  ].join('\n')});
  floorPatch(root,W/2,D/2,W+130,D+104,-.656,water);
  const land=new Body(),r=seeded(34);
  // The airport is inland. Beyond the retaining wall, roads run into
  // mist instead of meeting another sea at the south or east boundary.
  land.box(91.5,-.297,D+22.05,187,.478,44.1,0x546657).box(W+22,-.297,D/2,44,.478,D+84,0x495f5b)
   .box(228,-.297,D+22.05,56,.48,44.1,0x4b6159).box(226,-.297,-20.01,60,.48,40.02,0x54695c);
  for(let i=0;i<34;i++){
    const x=4+i*7.6;
    if(x>182&&x<203)continue;
    const ht=2.7+r()*6.31;
    land.box(x,ht*.5-.09,D+11+r()*4.5,6.65,ht,7.4,0x496068)
     .box(x,ht-.21,D+12,6.77,.177,7.38,0x91a7a3)
  }
  land.done(root,PLAIN,false);
  const sea=new Body();
  for(let i=0;i<54;i++){
    let x=r()*W,z=r()>.45?-6.9:-12.4;
    if(i%2){x=-7-r()*6.5;z=r()*78.5}
    if(x>179)continue
    if(x>0&&x<69&&z<0)z-=10.731
    for(let j=0;j<4;j++)sea.rock(x+r()*2,-.97,z+r(),.68+r()*.98,.82+r()*1.22,.81+r()*.955,[0x45626a,0x597677,0x365467][j%3],[r(),r(),r()])
  }
  sea.done(root,PLAIN,false);
  return time
}
// Screen the upper column and emissive lens together when the opened
// cutaway lies behind the lamp. The concrete base stays on the pavement.
function hidePost11(view,x,z){
  const o=view.room;if(!o)return false;
  for(const y of [2.1,4.35,5.24]){
    const reach=y*view.cos/view.sin;
    const px=x+(y>5?1.04:0)-view.sa*reach,pz=z-view.ca*reach;
    if(px>=o.l-.56&&px<=o.r+.56&&pz>=o.t-.78&&pz<=o.b+.53)return true
  }
  return false
}
function lightPosts11(root){
  const b=new Body(),iron=0x37464d;
  b.tube(0,2.95,0,.094,3.92,iron,12,.057)
   .tube(0,1.198,0,.136,.197,0x63747c,12,.104)
   .tube(0,4.716,0,.103,.096,0x607378,10)
   .rod([0,4.733,0],[.488,5.171,0],.065,iron,.051)
   .rod([0,4.335,0],[.582,5.137,0],.027,iron,.02)
   .rod([.456,5.162,0],[.854,5.19,0],.051,iron,.057)
   .box(1.044,5.191,0,.994,.182,.449,0x56626a,0,.057)
   .box(1.044,5.076,0,.834,.076,.326,0xffc951,0,.027);
  for(let i=0;i<6;i++)b.box(.78+i*.108,5.284,0,.034,.033,.355,0x303b40);
  const inst=new T.InstancedMesh(b.geo(),PLAIN,WORK_LIGHTS.length);
  inst.frustumCulled=false;inst.castShadow=true;inst.receiveShadow=true;
  root.add(inst);
  const transform=new T.Matrix4();inst.name='沿街 · 路灯';
  return view=>{
    inst.count=0;
    for(const [x,z] of WORK_LIGHTS){
      if(!view.near(x,z,9)||hidePost11(view,x,z))continue;
      inst.setMatrixAt(inst.count++,transform.makeTranslation(x,0,z))
    }
    if(inst.count)inst.instanceMatrix.needsUpdate=true
  }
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
      const edge=(l,r)=>{if(r>l)b.box((l+r-len)/2,-.569,.35,r-l,1.164,1.04,0x817661)};
      const runs=side===3?[[0,len-80]]:side===0?[[30,185],[196,W]]:side===2?[[0,W-200],[W-185,W]]:[[0,len]];
      for(const [a,b] of runs)edge(Math.max(a,step),Math.min(b,step+span));
      for(let i=0;i<span;i+=4){
        const x=step+i-len/2;
        if(!runs.some(([a,b])=>step+i>=a&&step+i+4<=b))continue;
        if(side===1||side===2||side===0&&step>185){
          b.box(x+2,.441,.33,3.98,.907,.572,0x605f5a);
          for(let j=0;j<4;j++)b.box(x+.5+j,.907,.33,.951,.057,.597,j%2?0xe2c78a:0x333d43);
          continue
        }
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
      for(let j=0;j<9;j++)spray11(b,x+(r()-.5)*.603,.769,z+(r()-.5)*.477,.47+r()*.62,.388+r()*.261,seeded(j*127+o.id),[0x447c4c,0x246640,j%3?0x588342:0xcf5734],5);
      const cx=o.r-.7;
      b.box(cx,.58,z,.762,1.102,.751,0x146355);b.box(cx,1.157,z,.835,.198,.812,0x2b493c);
      b.box(cx,.919,z+.381,.516,.117,.046,0xabd88e)
    }
  }
  for(const [x,z] of WORK_LIGHTS){
    const b=deco(x,z);
    b.tube(x,.096,z,.266,.18,0x566068,10)
     .tube(x,.58,z,.218,1.042,0x3b484c,12,.168)
     .tube(x,.774,z,.192,.094,0xd9a339,12,.188)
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
  waterfront(root,atlas);
  const crossing=shoreSpan(root);
  const time=ocean(root);
  const tide12=pilotage12(root,time);
  if(SHOPS[0].venue11===undefined)furnish11({island:new Island(2),pickups:[]});
  
const objects=MAP.filter(o=>o.k!=='inlet'&&o.k!=='chime').map(o=>{
    const prop=group(root,o.x,0,o.z),b=new Body();
    if(o.k==='shop'){
      const outside=group(prop);
      shop(b,o,outside);b.done(outside);
      entranceDetail(prop,o);
      return {o,prop,outside,inside:null}
    }
    if(!streetStock13(prop,o,true)){propFuncs[o.k](b,o,prop);b.done(prop)}
    return {o,prop}
  });
  seaside(root);
  shoreline11(root);
  const updatePosts11=lightPosts11(root);
  const oldClock=wharfClock(root,RIVER_CLOCK.x,RIVER_CLOCK.z,RIVER_CLOCK.scale);
  oldClock.root.rotation.y=PI*.036;
  const incidents=fieldProps(root),papers=paperMaps(root);
  const loot=pickupField(root);
  const flag=new Body(),pad=GOALS[2];
  for(const s of [-1,1]){
    flag.tube(pad.x+s*5.698,1.815,pad.z-6.58,.066,3.63,0x364654);
    for(let i=0;i<4;i++)for(let j=0;j<6;j++){
      flag.box(pad.x+s*(5.698+.15+j*.284),2.629+i*.259,pad.z-6.58+Math.sin(j)*.098,.305,.263,.055,(i+j)%2===0?0xff7528:0xfff1de)
    }
  }
  flag.done(root);
  const craft=coconutCraft(root);craft.root.visible=false;
  const lamp=new Body().tube(0,0,0,1.066,.808,0xffed7e,14).done(root,SHINE,false);lamp.position.set(LIGHTHOUSE.x,7.971,LIGHTHOUSE.z);
  const beacon=group(root,RADIO.x,6.677,RADIO.z);
  new Body().ov(0,0,0,.198,.207,.191,0x62ffb6).done(beacon,SHINE,false);
  function update(g,view,dt,finalT=0){
    time.value=g.time;
    crossing(g,view);
    oldClock.root.visible=view.near(RIVER_CLOCK.x,RIVER_CLOCK.z,15);
    if(oldClock.root.visible)oldClock.set(17*60+g.time);
    // Change the visible shell at the controlled survivor's threshold only.
    // Occlusion, following AI and aiming never alter any prop transform.
    const room=view.room=g.room;
    updatePosts11(view);
    warmShop13(objects,g);
    for(const {o,prop,outside,inside} of objects){
      if(outside){
        outside.visible=room!==o;
      }
      if(inside){
        inside.visible=room===o;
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
    tide12(g,view);
    incidents(g,view);papers(g,view);
    loot(g,view);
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

// Low trays are pickups, disappear on use and share the room cutaway.
function servingTray(parent,meal){
  const tray=group(parent),b=new Body(),rim=0x078f95,china=0xfff5d9;
  b.box(0,.19,0,1.01,.36,.72,0x99542e,0,.052);
  b.box(0,.381,0,1.19,.099,.924,0xf0b571,0,.056);
  b.box(0,.442,0,1.13,.052,.855,0x933926,0,.033);
  b.box(0,.476,0,1.02,.029,.743,0x57281d,0,.015);
  if(meal==='chicken'||meal==='pork'){
    b.ov(-.061,.51,0,.47,.067,.352,china,0,16);
    for(let i=-2;i<=2;i++){
      const x=i*.131-.095,z=.061*Math.sin(i);
      b.box(x,.629,z,.124,.177,.427,0xffefbd,[0,.21,.18],.046);
      b.box(x,.716,z,.129,.061,.424,0xffbf42,[0,.21,.18],.031)
    }
    for(let i=0;i<5;i++)b.rock(Math.sin(i*1.47)*.157-.147,.762,Math.cos(i*2.1)*.125,.071,.042,.055,i%2?0x79b744:0x259351);
    b.tube(.362,.547,-.193,.146,.125,china,13,.177);
    b.tube(.362,.613,-.193,.131,.019,0x8d4214,12);
    for(const p of [-1,1])b.rod([-.475,.509,.311+p*.033],[.497,.509,.311+p*.033],.026,0xf6c463)
  }else{
    const sweet=meal==='cool'||meal==='shrimp';
    b.tube(-.053,.659,0,.394,.33,china,16,.247);
    for(const y of [.59,.811])b.tube(-.053,y,0,y>.6?.406:.321,.039,rim,16);
    b.tube(-.053,.83,0,.353,.037,meal==='cool'?0xfff2c9:sweet?0x8b451b:0xcc4c1f,16);
    const colors=meal==='cool'?[0x7a1e19,0xdbdb98,0x95c251,0xffb936,0x69312b]:sweet?[0xffdeab,china]:[0xffde8c,0x8db927,0x99391e];
    for(let j=0;j<19;j++){
      const r=Math.sqrt(j)*.068;
      b.rock(-.053+Math.sin(2.4*j)*r,.858+Math.sin(j)*.013,Math.cos(2.4*j)*r,.059,.045,.052,colors[j%colors.length])
    }
    b.rod([.095,.842,.019],[.471,1.221,.038],.039,china,.051);
    b.tube(.396,.578,-.24,.095,.18,0x138982,10,.106)
  }
  b.done(tray);return tray
}
function pickupField(root,places=null){
  const trays=new Map();
  const pickups=Array.from({length:8},(_,k)=>{
    const m=equipmentPickup(root,k%4,k>=4);m.visible=false;
    const ins=new T.InstancedMesh(m.geometry,m.material,80);
    ins.count=0;ins.frustumCulled=false;ins.castShadow=true;
    root.add(ins);return ins;
  });
  const dummy=new T.Object3D();
  return (g,view)=>{
    animateTill11(g);
    
for(const p of pickups)p.count=0;
    for(const tray of trays.values())tray.visible=false;
    const serve=(item,s)=>{
      let tray=trays.get(item.key);
      if(!tray){tray=servingTray(root,item.meal);trays.set(item.key,tray)}
      tray.visible=true;
      const pc=s?.item===item?clamp(s.time/s.duration,0,1):0;
      const at=item.surface||item;
      tray.position.set(at.x,cityRise((g.slope10||g.city?.plan),at.x,at.z)+(at.y||.02)+.118*Math.sin(pc*PI),at.z);
      tray.rotation.y=-.193;tray.scale.setScalar(1.15-.35*smooth(.72,1,pc))
    };
    for(const q of g.incidents.objects)if(q.meal&&q.life&&view.near(q.x,q.z,1)&&g.revealed(q))serve(q,g.search);
    const crateAt=(x,z,kind,lift,loose=false)=>{
      const angle=.19+.241*Math.sin(x+z),depth=kind===2?.971:.843;
      const size=loose?.676:1;
      dummy.scale.setScalar(size);dummy.position.set(x,cityRise((g.slope10||g.city?.plan),x,z)+(loose?.18+.052*Math.sin(g.time*3+x):.032),z);
      dummy.rotation.set(0,angle,0,'YXZ');dummy.updateMatrix();
      const base=pickups[kind],lid=pickups[kind+4];
      if(base.count>=80)return;
      base.setMatrixAt(base.count++,dummy.matrix);
      dummy.translateY(.591*size);dummy.translateZ(-depth*.5*size);
      dummy.rotation.x=lift*-1.815;dummy.updateMatrix();lid.setMatrixAt(lid.count++,dummy.matrix)
    };
    for(const x of g.pickups)if(view.near(x.x,x.z,1)&&g.revealed(x)){
      const s=g.search?.item===x?g.search:null;
      if(x.checkout11)continue;
      
if(x.meal){serve(x,s);continue}
      crateAt(x.x,x.z,x.kind,s?smooth(.1,.71,s.time/s.duration):0,x.loose)
    }
    for(const key of g.opened){
      if(g.checkouts11?.has(key))continue;
      
if(MEAL_SLOTS[key])continue;
      const item=places?places.get(key):fixedLoot[key];
      if(!item)continue;const [x,z]=item;
      if(view.near(x,z,1)&&g.revealed({x,z}))crateAt(x,z,3,1)
    }
    for(const p of pickups)p.instanceMatrix.needsUpdate=true;
  }
}

// Street surfaces are baked in each area's own coordinate system. The void
// below a skybridge and the water around a boat are actual openings.
// Rain channels, repairs and paving use the local road axes. This paint
// pass is confined to the world atlas, never the tactical map.
function trafficWear11(c,plan){
 if(!['cliff','cape','ridge','eastbank','oldtown','centre'].includes(plan.id))return;
 const rnd=seeded(Math.round(3751*plan.w+plan.d*211)),tau=Math.PI*2;
 const stroke=(x,z,t,u,h,color)=>{
   c.beginPath();c.moveTo(x,z);c.lineTo(t,u);c.lineWidth=h;c.strokeStyle=color;c.stroke()
 };
 for(const s of plan.streets){
   if(!s.path)continue;
   const H=s.width*.5;
   for(let i=1;i<s.path.length;i++){
     const [x,z]=s.path[i-1],[u,v]=s.path[i],length=hyp(u-x,v-z);
     c.save();c.translate(x,z);c.rotate(Math.atan2(v-z,u-x));
     if(!s.slab)for(const side of [-1,1]){
       const t=H*side;
       const grad=c.createLinearGradient(0,t,0,t-side*.539);
       grad.addColorStop(0,'#10152799');grad.addColorStop(1,'#282b3900');
       c.fillStyle=grad;c.fillRect(0,t,length,-side*.527);
       for(let d=1;d<length-2.3;d+=3.79+rnd()*6){
         const f=t*.458+side*(rnd()-.5)*.52;
         for(const b of [-1,1])for(const q of [0,.12]){
            const r=f+b*(.661+q);
            stroke(d,r,d+2.46+rnd()*1.16,r+side*.051,.108,'#0b112829')
         }
       }
       for(let j=1;j<length-1;j+=7.69){
         const y=side*(H-.307);
         c.fillStyle='#192336';c.fillRect(j,y-.216,.904,.432);
         for(let n=0;n<10;n++)stroke(j+.041+n*.089,y-.164,j+.041+n*.089,y+.164,.044,'#71818c')
       }
     }
     for(let j=2+rnd()*5;j<length-1;j+=8.33+rnd()*7){
       const dz=H*.647*(rnd()*2-1);
       // A branch fracture darkened by the rain, with a bright split edge.
       let a=j,b=dz;
       for(let m=0;m<9;m++){
         const e=a+.168+.296*rnd(),f=b+(rnd()-.47)*.582;
         stroke(a,b+.053,e,f+.053,.041,'#9b9d983d');
         stroke(a,b,e,f,.052,'#192134a3');a=e;b=f;
         if(m===3||m===6)stroke(a,b,a+.36,b+(.47-rnd())*1.64,.036,'#151f349e')
       }
     }
     if(!s.slab&&length>9){
        const x=2.94+(length-6)*rnd(),z=H*.579*(i%2?1:-1);
        for(const [r,col] of [[.56,'#262836a2'],[.489,'#848889'],[.455,'#2d3646'],[.388,'#545864']]){
          c.beginPath();c.arc(x,z,r,0,tau);c.fillStyle=col;c.fill()
        }
        for(let j=-3;j<=3;j++){
          const f=.072*j,t=Math.sqrt(.118-f*f);
          stroke(x-t,z+f,x+t,z+f,.033,'#222f41')
        }
     }
     c.restore()
   }
 }
 // Tile beds along the pier. Each bollard is on the protected side of
 // the curb. Dark runoff streaks terminate at the gutter.
 if(plan.id==='cliff'||plan.id==='eastbank'){
    const walk=plan.id==='cliff'?101.45:89.3;
    for(let x=plan.l+.02;x<plan.r;x+=1.243){
       c.fillStyle='#a1b1ac80';c.fillRect(x,walk,1.177,.081);
       c.fillStyle='#10152675';c.fillRect(x,walk+.099,1.215,.092);
       for(let j=0;j<5;j++){
         const u=x+.04+rnd(),z=walk+(rnd()-.5)*.18;
         stroke(u,z,u+.07*rnd(),z+.387+.756*rnd(),.032+.118*rnd(),'#152c4239')
       }
    }
 }
}
function edgeSteel11(root,plan,lamps){
 const {id}=plan;
 if(!['cliff','ridge','cape','eastbank','oldtown','centre'].includes(id))return;
 const b=new Body(),l=new Body(),iron=0x3a505d,tan=0xc5b68b,chrome=0x96a7a6,ink=0x172433;
 // Removable inspection covers and grates are flush with the stone.
 const utility={
   cliff:[[40.51,95.64],[50.81,93.21],[61.7,98.96],[89.3,99.27],[48.8,87.68],[84.85,87.93]],
   eastbank:[[53.77,96.91],[65.7,90.81],[83.26,92.19],[91.619,88.54],[118.4,87.21],[108.73,65.14]],
   centre:[[37.1,97.23],[50.6,94.82],[157.1,51.36],[167.7,49.78]],
   oldtown:[[40.88,22.85],[52.47,19.36],[63.78,104.3],[109.47,102.1]],
   ridge:[[72.11,75.96],[82.39,80.22],[108.91,71.17],[132.47,81.43]],
   cape:[[48.72,66.83],[58.74,64.33],[98.2,69.05],[112.57,62.22]]
 };
 for(const [x,z] of utility[id]){
   if(tread11(plan,x,z,1.26)||plan.blocks.some(o=>x>=o.l-.7&&x<=o.r+.7&&z>=o.t-.7&&z<=o.b+.7))continue;
   const h=roadLevel(plan,x,z);
   if(Math.abs(roadLevel(plan,x+.516,z+.516)-h)>.012)continue;
   b.coat('bitumen').tube(x,h+.012,z,.569,.026,ink,16)
    .coat('iron').tube(x,h+.027,z,.479,.031,0x69797a,18)
    .coat('alloy').torus(x,h+.038,z,.489,.025,chrome,[Math.PI/2,0,0],18);
   for(let j=-3;j<=3;j++)b.box(x,h+.047,z+j*.096,Math.sqrt(.179-j*j*.009216)*2,.016,.046,iron)
 }
 const mooring=(x,z,amber)=>{
   b.coat('iron').box(x,.086,z,.68,.167,.563,iron,0,.057)
    .coat('iron').tube(x,.417,z,.139,.701,iron,9,.116)
    .coat('paint').tube(x,.493,z,.152,.179,0xe4b446,9)
    .coat('iron').tube(x,.762,z,.206,.086,iron,10);
   for(const s of [-1,1])b.box(x+.228*s,.165,z,.125,.056,.348,chrome);
   if(amber)l.tube(x,.822,z,.116,.054,0xfbc469,8)
 };
 const lantern=(x,z,tone,overhang=0)=>{
   const y=roadLevel(plan,x,z),head=x+overhang;
   b.coat('masonry').box(x,y+.186,z,.501,.379,.478,0x8f8e84)
    .coat('iron').tube(x,y+.649,z,.157,.677,iron,9,.111)
    .coat('iron').tube(x,y+2.711,z,.099,3.61,0x384b52,8,.063);
   for(let i=0;i<3;i++)b.tube(x,y+.885+.119*i,z,.13,.049,i===1?tan:chrome,8);
   if(overhang!==0){
     b.rod([x,y+4.481,z],[head,y+4.472,z],.059,iron,.046,6);
     b.rod([x,y+3.672,z],[head,y+4.472,z],.033,iron,.033,6)
   }
   b.box(head,y+4.461,z,.869,.15,.538,iron,0,.048)
    .box(head,y+4.601,z,.479,.172,.323,chrome,0,.026);
   l.box(head,y+4.373,z,.771,.067,.414,cityLit(tone===2?0x92ddfc:0xfbd588,2));
   lamps.push({x:head,y:4.323,z,k:tone,r:3.672});
 };
 if(id==='cliff'||id==='eastbank'){
   const z=plan.b+.017,stop=id==='cliff'?[49,168]:[61];
   for(let x=plan.l+.62;x<plan.r-.36;x+=1.297){
     b.coat('masonry').box(x,.061,z,1.258,.202,.624,0x817f76)
   }
   for(const mx of stop){
     for(const s of [-1,1]){
        const x=mx+s*6.586;
        lantern(x,z,s>0?2:1,-s*1.363);
        mooring(x+s*1.946,z,true);
        const sections=Math.min(4,Math.floor(((s<0?x-plan.l:plan.r-x)-2.77)/2.011));
        for(let k=0;k<sections;k++){
          const h=x+s*(2.77+k*2.011);
          b.coat('iron').tube(h,.663,z,.052,1.138,iron,7);
          for(const y of [.59,1.195])b.rod([h,y,z],[h+s*2.011,y,z],.036,chrome,.036,6);
          if(k===sections-1)b.tube(h+s*2.011,.663,z,.052,1.138,iron,7);
          if(k===1){
            const u=h+s;
            b.coat('shell').torus(u,.787,z-.168,.385,.094,0xed6b33,0,15);
            for(let m=0;m<4;m++){
               const a=m*1.571+.786;
               b.box(u+.385*Math.cos(a),.787+.385*Math.sin(a),z-.168,.225,.148,.201,0xffefc7,[0,0,a])
            }
          }
        }
     }
   }
 }
 if(id==='ridge')for(const x of [69.15,84.3,112.85,136.7])lantern(x,86.045,x<83?1:2,.636);
 if(id==='cape')for(const z of [59.9,68.28,79.11])lantern(43.038,z,2,1.32);
 b.done(root);if(l.pos.length)l.done(root,SHINE,false)
}

// The five floors share the lift coordinates, but each has its own ground
// construction, service connections, equipment and emergency lighting.
function towerDeck11(c,p,rect,tile,text){
  if(!['garage','atrium','food','sky','studio'].includes(p.id))return;
  const rand=seeded(881+p.level),pi=Math.PI,{x,z,l,t,w,d}=p;
  const rule=(ax,az,bx,bz,n,h)=>{
    c.lineWidth=n;c.strokeStyle=h;c.beginPath();c.moveTo(ax,az);c.lineTo(bx,bz);c.stroke()
  };
  const silk=(x,z,r,color,width)=>{
    c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.arc(x,z,r,0,2*pi);c.stroke()
  };
  const rim=(cx,cz,W,D,n,col)=>{
    c.lineWidth=n;c.strokeStyle=col;c.strokeRect(cx-W/2,cz-D/2,W,D)
  };
  const grate=(a,b,W,D)=>{
    rect(a,b,W,D,'#181e26');rim(a,b,W,D,.053,'#90988f');
    for(let j=.08;j<W;j+=.159)rect(a-W/2+j,b,.042,D-.04,'#4e5a63')
  };
  c.save();c.beginPath();c.rect(l,t,w,d);c.clip();
  if(p.id==='garage'){
    tile(x,z,w,d,5.166,5.166,'#7d807b',.176);
    for(const k of [58,78]){
      rect(x,k,w,8.47,'#4c5559');
      for(let a=84;a<168;a+=3.7)rect(a,k,1.971,.123,'#f1db96');
      for(const j of [-1,1]){
        rect(x,k+j*4.33,w,.138,'#ecd693');rect(x,k+j*4.18,w,.066,'#ddd092')
      }
      for(let a=88;a<169;a+=13.6){
        for(const j of [-1,1]){
          const q=k+j*2.16;
          rect(a,q,2.182,.219,'#e6dfc7');
          for(const s of [-1,1])rule(a+j*.94,q,a+j*.087,q+s*.532,.221,'#e6dfc7')
        }
      }
      for(let i=0;i<17;i++){
        const a=rand()*w+l,q=k-2.88+rand()*5.76;
        c.strokeStyle='#15181e30';c.lineWidth=.098+rand()*.123;
        c.beginPath();c.moveTo(a-4,q);c.quadraticCurveTo(a+1,q,a+5,q+(rand()-.5)*6.3);c.stroke()
      }
    }
    for(const k of [50,68]){
      for(let i=0;i<23;i++){
        const a=85.964+i*3.793;
        rim(a,k,3.794,6.362,.076,'#d5d2b9');rect(a,k-2.517,2.436,.151,'#fff1c1');
        text((k<60?'A':'B')+String(1+i).padStart(2,'0'),a,k+2.296,'#dcddcc',.729,2.49)
      }
    }
    for(const a of [89,127,167])for(const k of [53.34,72.27])grate(a,k,4.38,.39);
    text('B2',90.2,68.6,'#fac461',2.386,4.99)
  }else if(p.id==='atrium'){
    tile(x,z,w,d,1.69,1.69,'#cec3ab',.116);
    for(let i=0;i<626;i++){
      c.lineWidth=.009+rand()*.038;c.strokeStyle='#6d67641f';
      const a=rand()*w+l,q=rand()*d+t;
      c.beginPath();c.moveTo(a,q);c.bezierCurveTo(a+.527,q+.382,a+.847,q-.693,a+2.2,q-.36);c.stroke()
    }
    for(const k of [64.7,82]){
      rect(x,k,w,.528,'#315960');
      rect(x,k-.266,w,.078,'#b38a4c')
    }
    for(let i=0;i<4;i++){
      const a=[96,115,135.5,155.7][i],q=72.19;
      silk(a,q,5.71,'#31505c',.223);silk(a,q,5.406,'#b6823d',.062);
      silk(a,q,3.744,'#85663b',.086);
      for(let k=0;k<12;k++){
        const u=k*pi/6;
        const p=(r,da=0)=>[a+r*Math.cos(u+da),q+r*Math.sin(u+da)];
        c.fillStyle=k%2?'#839c925e':'#37596688';
        c.beginPath();c.moveTo(...p(.76));c.lineTo(...p(3.394,-.12));c.lineTo(...p(5.13));c.lineTo(...p(3.394,.12));c.closePath();c.fill()
      }
      silk(a,q,.758,'#946c37',.158)
    }
    for(const a of [91.04,164.13])rim(a,79.72,5.637,3.582,.12,'#40616a')
  }else if(p.id==='food'){
    tile(x,z,w,d,.884,.884,'#af6a47',.241);
    tile(x,72.11,w,10.51,1.124,1.124,'#ddba7e',.204);
    for(const a of [98,111,130,143,152]){
      rect(a,72,5.072,4.87,'#6c3928');
      rim(a,72,4.71,4.51,.09,'#b28c5c');
      for(let i=0;i<16;i++)rect(a-2.36+.313*i,72,.027,4.346,'#f7d4a22e')
    }
    for(const q of [66.433,77.771]){
      rect(127,q,86,.613,'#713321');for(let i=0;i<86;i+=.777)rect(84+i,q,.278,.278,'#bd9452')
    }
    for(const a of [95,116,138,160])grate(a,64.16,3.21,.224)
  }else if(p.id==='sky'){
    tile(x,z,w,d,2.22,1.229,'#4c7183',.122);
    for(const k of [56.5,71.5]){
      rect(x,k,42.68,.632,'#1d303b');rect(x,k+.093,42.68,.09,'#6bd7de')
    }
    for(const a of [93,158]){
      rect(a,66,11.42,d,'#54758299');rim(a,66,11.42,d,.11,'#82bfc5');
      for(let j=0;j<7;j++)grate(a,t+2+j*6.14,6.616,.229)
    }
    for(let i=0;i<52;i++){
      const a=104.8+i*.811;
      rect(a,64,.065,15.44,i%4===0?'#89d6ea':'#6c8da1')
    }
  }else{
    tile(x,z,w,d,.972,.972,'#414152',.216);
    for(const k of [64.182,80.79]){
      rect(x,k,w,.379,'#23242a');rect(x,k-.07,w,.055,'#ae9868')
    }
    for(const a of [89,101,116,142,156,167]){
      rim(a,73.19,7.94,5.74,.112,'#dfaf5d');
      for(let j=0;j<8;j++)rect(a-3.53+j,70.27,.152,.25,'#e4dfc4')
    }
    for(let j=0;j<8;j++){
      c.strokeStyle=['#201915','#252625','#293248','#8c3026'][j%4];c.lineWidth=j<5?.071:.042;
      c.beginPath();c.moveTo(84,73+j*.095);c.bezierCurveTo(92,70+j*.094,87,79,102,76+j*.076);
      c.bezierCurveTo(109,73+j*.133,122,78+j*.092,129,76);c.stroke()
    }
    for(const a of [87,93,99,117])rect(a,73.39+.633*Math.sin(a),.146,1.264,'#c8bc8b72');
    silk(129,76,2.336,'#ca5044',.081)
  }
  for(const a of [91,164]){
    const c11=p.id==='food'?'#59372a':p.id==='atrium'?'#24585b':'#344756';
    rect(a,82.91,4.788,3.149,c11);rim(a,82.91,4.58,2.94,.083,'#dbbc7e');
    for(let j=-3;j<=3;j++)rect(a,82.91+j*.289,4.386,.035,'#baae924b')
  }
  c.restore()
}
function towerFurniture11(id,put){
  // Only floor-standing furniture adds a collider. Keep the south and
  // centre lanes, lift trigger, switches and through-doors clear.
  const fit=(x,z,w,d,h,detail)=>put('fitting11',x,z,w,d,h,0,{detail});
  if(id==='garage'){
    for(const x of [88,125,162])fit(x,68.41,1.034,1.438,3.54,'service');
    fit(87.49,72.86,1.344,2.423,1.64,'pump')
  }
  if(id==='atrium'){
    for(const x of [89.31,163.11])fit(x,69.18,4.576,2.47,1.01,'flora');
    fit(97.61,72.69,2.67,1.153,2.36,'guide');
    fit(122.98,78.71,6.281,1.527,1.319,'concierge')
  }
  if(id==='food'){
    fit(88.79,71.79,2.034,3.119,2.6,'cart');
    fit(118.611,73.251,3.12,1.98,2.6,'cart');
    fit(159.318,70.597,2.97,1.82,2.61,'cart')
  }
  if(id==='sky'){
    for(const x of [88.641,165.652])for(const z of [47.29,69.41])fit(x,z,2.216,3.477,1.07,'flora');
    fit(98.98,73.415,1.481,2.682,2.291,'guide')
  }
  if(id==='studio'){
    for(const x of [89.097,112.34,151.755])fit(x,72.156,1.727,1.556,2.271,'cam');
    fit(96.512,70.93,1.254,2.527,2.49,'softbox');
    fit(161.872,72.592,2.034,1.631,2.62,'softbox')
  }
}
function towerPiece11(parent,o,lamps){
  const {w,d,h,x,z,detail:k}=o,b=new Body(),l=new Body(),steel=0x738994,iron=0x212f36,cream=0xecd9bb;
  const tag=(t,y,dz,W,H,bg='#142c39',fg='#f8d291')=>enamel(parent,t,0,y,dz,W,H,bg,fg,-.57);
  const bulb=(y,r,kind=2)=>lamps.push({x,y,z:z+d/2+.028,k:kind,r});
  if(k==='service'){
    b.finish('masonry').box(0,1.773,0,w,3.546,d,0xb9bbaa,0,.084)
     .finish('lacquer').box(0,.862,0,w+.045,1.632,d+.045,0x286060,0,.081)
     .box(0,.9,0,w+.086,.416,d+.073,0xd3a13a)
     .box(0,.306,0,w+.128,.423,d+.092,iron);
    b.finish('iron');
    for(const s of [-1,1]){
      b.tube(s*.371,2.392,.789,.046,2.154,steel);
      b.box(s*.481,1.469,s*.601,.13,2.789,.23,0x384249);
      for(let j=0;j<3;j++)b.box(s*.487,.58+.613*j,s*.623,.152,.165,.244,0xf8c241)
    }
    b.box(0,2.391,.763,.944,1.34,.208,0x20373d,0,.077);
    l.box(0,3.431,.76,w+.176,.116,.219,0xd8f4f6);
    tag('B2',2.69,.917,1.023,.661,'#164947','#fff4b3');bulb(3.44,3.2)
  }else if(k==='pump'){
    b.finish('iron').box(0,.84,0,w,1.666,d,0x8c3026,0,.074)
     .box(0,.84,d*.505,w-.21,1.456,.031,0x182537);
    for(const q of [-1,1])b.coat('lacquer').tube(.307*q,.584,d*.51,.18,.918,0xc1412b,12,.158)
      .tube(.307*q,1.161,d*.508,.046,.189,steel);
    for(const t of [-.8,-.43,-.064,.302,.668])b.box(0,1.689,t,1.018,.054,.071,steel);
    tag('消火栓',1.449,d*.541,1.14,.369,'#ac241c','#ffe9b2')
  }else if(k==='flora'){
    planter11(b,o);
    const rng=seeded(814+o.id);
    for(let j=0;j<3;j++){
      const px=(j-1)*(w*.228),q=(j-1)*.192;
      b.coat('timber').rod([px,.654,q],[px+.169,1.435,q],.069,0x79513a,.044);
      spray11(b,px+.169,1.383,q,.834+(.49*rng()),.814,rng,[0x396a48,0x548642,0x738a4f],18)
    }
    l.box(0,.164,d*.52,w-.14,.055,.063,0xffd183);bulb(.168,2.2,1)
  }else if(k==='guide'){
    b.finish('alloy').box(0,.131,0,w-.167,.253,d*.753,0x495c5f,0,.055)
     .box(0,1.219,0,w*.812,2.226,.35,0x3b5860,0,.082)
     .finish('glazing').box(0,1.484,.201,w*.735,1.427,.078,0x152b37);
    for(let j=0;j<5;j++){
      l.box(-.093*w,1.055+.172*j,.251,w*(j%2?.433:.321),.041,.014,[0x65aabb,0xdfbf80,0x82c2d5,0x59d1ba,0xe8785a][j]);
      l.box(.22*w,1.055+.172*j,.249,.138,.064,.011,0xf5d793)
    }
    tag('楼层索引',2.154,.31,w*.849,.412);bulb(2.12,1.76)
  }else if(k==='cart'){
    const u=group(parent);if(d>w)u.rotation.y=PI/2;
    const L=Math.max(w,d),D=Math.min(w,d);
    b.finish('timber').box(0,.651,0,L,.867,D-.113,0x8c3e24,0,.075)
      .finish('iron').box(0,1.127,0,L,.107,D,steel,0,.033);
    for(const s of [-1,1])for(const t of [-1,1]){
      b.coat('tread').tube(s*(L*.5-.401),.233,t*(D*.5-.138),.208,.094,iron,12,.208,[PI/2,0,0]);
      b.tube(s*(L*.5-.104),1.672,t*(D*.5-.144),.027,1.384,0xac7c4c,8)
    }
    for(let i=0;i<9;i++){
      const x=L*((i+.5)/9-.5),c=i%2?0xe5c686:0x963126;
      b.coat('weave').box(x,2.392,0,L/9,.065,D+.07,c,[.116,0,0])
       .coat('weave').box(x,2.175,D*.5,L/9,.239,.044,c);
    }
    for(const x of [-.76,0,.76]){
      b.coat('alloy').tube(x,1.37,.112,.276,.34,0xa6afab,14,.313)
       .coat('alloy').tube(x,1.567,.112,.332,.064,0x8a9798,14,.165)
       .tube(x,1.638,.112,.072,.09,iron,7);
      l.box(x,2.193,.362,.718,.063,.068,0xffab44)
    }
    b.done(u);l.done(u,SHINE,false);enamel(u,'山城  ·  小面',0,.699,D*.5,2.262,.58,'#6d211e','#ffe79f',-.231);bulb(1.962,3.141,1);return
  }else if(k==='concierge'){
    b.coat('tile').box(0,.731,0,w,1.265,d,0xc2b48c,0,.162)
     .coat('timber').box(0,1.278,0,w+.122,.153,d+.088,0x633e2e,0,.062);
    for(const s of [-1,1]){
      b.box(1.72*s,1.568,0,.114,.43,.133,iron)
       .box(1.72*s,1.81,0,1.14,.654,.16,iron,[-.118,0,0],.054);
      l.box(1.72*s,1.807,.092,1.033,.55,.034,0x5e9da8,[-.118,0,0])
    }
    tag('服务中心',.694,.797,3.08,.631)
  }else if(k==='cam'||k==='softbox'){
    const stand=k==='cam';
    b.finish('iron');
    for(let i=0;i<3;i++){
      const a=i*TAU/3+.43,c=Math.sin(a),s=Math.cos(a),q=[.687*c,.084,.687*s];
      b.rod([0,1.212,0],q,.053,steel,.043,7)
       .rod([.361*c,.704,.361*s],[0,.641,0],.023,iron,.025,6)
       .tube(q[0],.087,q[2],.104,.164,iron,8,.067)
    }
    b.tube(0,.967,0,.094,1.424,iron,9);
    if(stand){
      b.box(0,1.75,0,.746,.53,.58,0x1a262e,0,.082)
       .box(.136,2.076,0,.394,.097,.239,0x334048)
       .box(.406,1.916,0,.157,.342,.422,iron,0,.042)
       .box(.339,1.654,.344,.412,.244,.092,iron,[.24,0,.09]);
      b.tube(-.462,1.777,0,.172,.45,0x22282e,14,.206,[0,0,PI/2])
       .coat('glazing').tube(-.703,1.777,0,.16,.021,0x365788,12,.159,[0,0,PI/2]);
      l.box(.365,1.667,.389,.336,.192,.02,0x679ba7,[.24,0,.09]).box(.271,2.168,0,.087,.086,.103,0xff5945);
      bulb(2.19,1.107,0)
    }else{
      b.box(0,2.016,0,1.102,1.231,.348,iron,[.257,0,0],.091);
      l.box(0,1.972,.187,1.028,1.097,.061,0xc1e3f1,[.257,0,0]);bulb(2.03,3.339)
    }
  }
  b.done(parent);if(l.pos.length)l.done(parent,SHINE,false)
}
function towerFrame11(root,p,lamps){
  if(!['garage','atrium','food','sky','studio'].includes(p.id))return;
  const venue=p.id==='food',basement=p.id==='garage',glass=p.id==='sky',studio=p.id==='studio';
  const body=new Body(),lum=new Body(),rand=seeded(777+p.level),steel=0x31495b,dark=0x1b2831,trim=0xb98747;
  const tint=basement?0x485d60:venue?0x642a1b:glass?0x235871:studio?0x272a37:0x9b8a6a;
  for(const side of [-1,1]){
    const x=side<0?83.86:170.14;
    const s=-side;
    body.finish('masonry').box(x,.497,64,.376,.994,44,tint)
        .box(x,.142,64,.43,.187,44,dark)
        .box(x,1.011,64,.41,.084,44,glass?0x849ead:trim);
    body.finish('iron');
    for(let j=0;j<10;j++){
      const z=44.24+j*4.39;
      body.box(x,1.949,z-2.151,.494,3.86,.254,studio?dark:steel);
      if(glass||(!venue&&!studio&&!basement)){
        body.coat('glazing').box(x,2.236,z,.104,2.624,4.247,glass?0x215071:0x556e75);
        body.box(x+s*.164,2.58,z,.045,.062,4.226,steel);
        body.rod([x+s*.155,1.116,z-2.068],[x+s*.155,3.467,z+2.068],.043,0x9ba6aa,.043,6)
      }else{
        body.finish(studio?'weave':'masonry').box(x,2.338,z,.163,2.697,4.282,tint);
        if(studio){
          for(let i=0;i<14;i++)body.box(x+s*.134,2.311,z-2+i*.304,.095,2.583,.191,i%2?0x3b4050:0x171e2b)
        }else if(basement){
          body.coat('lacquer').box(x+s*.114,1.395,z,.059,.397,4.239,0xdf8e2a)
            .box(x+s*.141,1.699,z,.049,.092,4.224,0xeee1be)
        }else{
          for(let i=0;i<6;i++)body.coat('timber').box(x+s*.158,2.071,z-1.855+i*.732,.067,2.165,.06,0x3e2018)
        }
      }
      lum.box(x+s*.124,3.468,z,.082,.073,2.851,venue?0xffb163:0x75c7d5)
    }
    if(basement)for(const j of [0,1]){
      body.coat('lacquer').rod([x+s*.393,2.369+.4*j,42],[x+s*.393,2.369+.4*j,86],.125,j?0xae3b2a:steel);
      for(let i=0;i<11;i++)body.coat('alloy').tube(x+s*.393,2.369+.4*j,44+i*4,.15,.135,0x959997,10,.15,[PI/2,0,0])
    }
  }
  // The lifts run along the near side of each floor. The waist-height edge
  // leaves the survivor visible with the normal campaign camera.
  for(const [a,b] of [[84,88.56],[93.52,161.55],[166.45,170]]){
    const x=(a+b)*.5;
    body.finish('masonry').box(x,.406,86.05,b-a,.812,.26,tint)
        .coat('alloy').box(x,.851,86.028,b-a,.093,.373,0x71848c);
    lum.box(x,.422,85.911,b-a,.081,.052,venue?0xf6b256:0x95cee2)
  }
  if(glass)for(const s of [-1,1]){
    const z=64+s*8.01;
    for(let i=0;i<14;i++){
      const x=106.5+i*3;
      body.finish('glazing').box(x,.623,z,2.948,1.147,.119,0x467689)
        .finish('alloy').box(x-1.483,.68,z,.089,1.36,.179,0xb7ccd1)
        .box(x,1.327,z,3,.082,.196,0x6c929b);
      lum.box(x,.154,z-s*.11,2.909,.039,.052,0x7bdeee)
    }
  }
  if(venue){
    body.finish('timber');
    for(const a of [95,116,138,160]){
      for(const s of [-1,1]){
        const x=a+5.258*s;
        body.box(x,2.941,63.81,.094,.089,.763,0x5d3827)
          .rod([x,2.973,64],[x,2.523,64],.011,dark)
          .box(x,1.497,64,.034,.404,.044,trim);
        body.coat('weave').ov(x,2.147,64,.338,.538,.338,0xb12f16,0,12);
        for(const k of [-1,1])body.coat('brass').tube(x,2.146+k*.462,64,.182,.083,trim,11);
        lum.tube(x,2.158,64,.344,.091,0xff9345,12);
        lamps.push({x,y:2.19,z:64.106,k:1,r:1.765})
      }
    }
  }
  if(studio){
    for(const x of [101,142]){
      body.finish('iron');
      for(const s of [-1,1])body.tube(x+s*3.17,2.009,73.54,.064,3.988,steel);
      for(let j=0;j<3;j++){
        const q=x+(j-1)*2.041;
        body.box(q,2.439,73.614,1.963,1.183,.166,dark,[-.192,0,0],.061);
        lum.box(q,2.457,73.709,1.806,1.037,.034,j===1?0x254469:0x26484a,[-.192,0,0]);
        for(let k=0;k<5;k++)lum.box(q-.577+k*.288,2.31,73.75,.164,.084+rand()*.647,.051,k<3?0x75db9a:0xfbbc5c,[-.192,0,0])
      }
    }
  }
  const m=body.done(root);m.name=p.name+' · 结构与管线';
  lum.done(root,SHINE,false)
}

// Landmark at street scale. In the chapter's compressed street grid the
// monument uses .64 world units per metre throughout, including the plinth.
function plazaPaving12(c){
 c.save()
 c.translate(114,45.2)
 const r=seeded(121083)
 // Radiating granite courses and wet inlaid bronze bands are cut by
 // hand into the shop block. Road arrows never run under the flowerbed.
 c.fillStyle='#353b47';c.beginPath();c.arc(0,0,14.23,0,TAU);c.fill()
 for(let i=0;i<10;i++){
  const a=5.67+.85*i,b=a+.819
  const pieces=i<3?32:i<7?48:64
  for(let j=0;j<pieces;j++){
   const u=(j+.5*(i%2))*TAU/pieces,v=u+TAU/pieces-.0029
   c.beginPath();c.arc(0,0,a,u,v);c.arc(0,0,b,v,u,true);c.closePath()
   const k=67+r()*25+(i===3||i===9?-14:0)
   c.fillStyle='rgb('+k+','+(k+5)+','+(k+8)+')';c.fill()
   c.strokeStyle='#ffddba35';c.lineWidth=.034;c.beginPath();c.arc(0,0,a+.023,u,v);c.stroke()
  }
 }
 for(const a of [6.412,8.232,8.36,13.347,14.25]){
  c.lineWidth=.062;c.strokeStyle='#d7b982';c.beginPath();c.arc(0,0,a,0,TAU);c.stroke()
 }
 for(let j=0;j<8;j++){
  c.rotate(TAU/8);c.fillStyle='#deb579';c.fillRect(-.045,8.31,.09,5.)
  c.fillStyle='#b5a179';c.beginPath();c.moveTo(-.42,12.9);c.lineTo(0,11.11);c.lineTo(.42,12.9);c.lineTo(0,13.22);c.fill()
 }
 const fog=c.createRadialGradient(0,0,5.9,0,0,10.5)
 fog.addColorStop(0,'#100d13cb');fog.addColorStop(.29,'#1d18232e');fog.addColorStop(1,'#19132000')
 c.fillStyle=fog;c.fillRect(-11,-11,22,22);c.restore()
}
function monument12(parent,o,lights){
 const base=group(parent),column=group(base),tower=group(column)
 base.scale.setScalar(.64);base.rotation.y=-.154
 const stone=new Body('masonry'),green=new Body('leaf'),trim=new Body('brass'),b=new Body('masonry'),lit=new Body()
 const white=0xe6d8b7,chalk=0xffedcb,edge=0xd4b890,dark=0x635a54,gold=0xc09d5a,ash=0x817b73
 const rnd=seeded(17489)
 // Stone steps, the eight blue-stone posts and the stepped octagonal socle.
 for(let j=0;j<8;j++){
  const r=10-.466*j
  stone.tube(0,j*.2+.096,0,r,.227,j%2?0x948579:0xa1907d,64,r-.066)
  stone.tube(0,j*.2+.189,0,r+.018,.054,0xd4bf9f,64,r-.053)
 }
 for(const [a,y,r,rt,c,n] of [
    [1.55,1.91,5.68,5.61,ash,32],[1.91,2.24,5.53,5.14,edge,32],
    [2.21,2.53,5.1,5.08,dark,8],[2.53,3.26,4.97,4.37,ash,8],
    [3.26,3.48,4.68,4.58,chalk,8],[3.47,4.98,4.26,4.19,0xb7a689,8],
    [4.94,5.34,4.4,4.16,edge,8],[5.31,5.61,4.47,4.27,white,8]
 ])stone.tube(0,(a+y)*.5,0,r,y-a,c,n,rt,Math.PI/8)
 for(let i=0;i<8;i++){
  const a=i*TAU/8+Math.PI/8,s=Math.sin(a),c=Math.cos(a)
  const bx=5.01*s,bz=5.01*c
  stone.tube(bx,2.06,bz,.594,.95,0xa5a095,8,.573,a)
  stone.tube(bx,3.18,bz,.437,1.427,0x7f827f,8,.406,a)
  stone.tube(bx,3.83,bz,.494,.236,edge,8,.511,a)
  stone.ov(bx,4.1,bz,.332,.323,.332,white,0,9)
  // Curved planting beds interrupted by actual stair runs at the axes.
  for(let k=-3;k<=3;k++){
   const angle=a+k*.073,u=Math.sin(angle),v=Math.cos(angle)
   stone.box(u*8.445,.47,v*8.445,.68,.914,2.984,0x7d6954,angle)
   stone.box(u*8.445,.977,v*8.445,.676,.139,2.99,0xc8b790,angle)
   for(let j=0;j<3;j++){
    const d=7.97+j*.68
    green.ov(u*d,1.134,v*d,.573,.435,.599,j===2?0x345035:0x4b6934,angle,6)
    for(let l=0;l<2;l++){
     const u1=angle+(rnd()-.5)*.06,d1=d+(rnd()-.5)*.549
     green.rock(Math.sin(u1)*d1,1.53+rnd()*.098,Math.cos(u1)*d1,.277,.156,.287,j===1?0xf8b831:rnd()>.5?0xe53f31:0xaf2729,u1)
    }
   }
  }
  // Recessed fixtures throw a warm pool up the stone, leaving the hedge dark.
  const u=Math.sin(i*TAU/8),v=Math.cos(i*TAU/8)
  trim.box(6.14*u,1.697,6.14*v,.817,.286,.43,0x443c34,i*TAU/8)
  lit.box(6.14*u,1.853,6.14*v,.742,.059,.372,0xffc56a,i*TAU/8)
 }
 stone.done(base).name='解放碑 · 青石圆台与护柱';green.done(base);trim.done(base)
 const oct=(a,e,r,t,c)=>b.tube(0,(a+e)*.5,0,r,e-a,c,8,t,Math.PI/8)
 oct(5.46,6.33,4.237,3.675,white);oct(6.29,6.58,3.89,3.78,chalk)
 oct(6.54,18.49,3.538,3.071,white)
 for(const [a,e,r,t,c] of [
  [18.48,18.78,3.296,3.31,chalk],[18.76,19.11,3.313,3.601,edge],
  [19.11,19.34,3.62,3.592,chalk],[19.30,19.53,3.281,3.21,0x867463],
  [19.48,22.95,3.18,3.08,white],[22.91,23.14,3.274,3.34,edge],
  [23.08,23.36,3.551,3.51,chalk],[23.29,23.61,3.019,2.71,0x97836c],
  [23.51,24.81,2.656,2.37,0xdac6a4],[24.79,25.16,2.54,2.4,white],
  [25.1,25.6,2.32,1.85,0x9c866e],[25.54,26.19,1.926,1.473,0x947456],
  [26.08,26.54,1.487,.985,gold],[26.54,26.83,1.04,.32,gold]
 ])oct(a,e,r,t,c)
 b.coat('brass').tube(0,27.064,0,.166,.742,gold,10,.052)
 b.coat('brass').ov(0,27.39,0,.133,.11,.133,0xffd679,0,8)
 for(let i=0;i<8;i++){
  const a=i*TAU/8,s=Math.sin(a),c=Math.cos(a)
  const r1=Math.sin(a+PI/8),r2=Math.cos(a+PI/8)
  b.rod([r1*3.51,6.39,r2*3.51],[r1*3.064,18.54,r2*3.064],.14,chalk,.128,6)
  b.box(s*2.28,24.18,c*2.28,.917,.891,.189,dark,a)
  for(const k of [-1,0,1])b.box(s*2.38+k*.309*c,24.18,c*2.38-k*.309*s,.078,.941,.108,white,a)
  lit.box(s*2.232,25.13,c*2.232,1.802,.076,.182,0xffd894,a)
  if(i%2===1){
   b.box(2.916*s,21.166,2.916*c,.85,2.834,.176,edge,a)
   b.box(3.014*s,21.21,3.014*c,.469,1.908,.092,ash,a)
   for(const k of [-1,1]){
    b.rod([3.29*s+k*c*.645,6.44,3.29*c-k*s*.645],[2.856*s+k*c*.552,18.56,2.856*c-k*s*.552],.087,edge,.077,6)
   }
  }
  lit.box(s*3.462,19.03,c*3.462,2.699,.089,.09,0xffd17c,a)
 }
 // Weathered stone takes the warm floodlight along the ribs. Use a boost
 // in linear vertex colour so the granite can still take a real shadow.
 for(let i=0;i<b.pos.length;i+=3){
  const y=b.pos[i+1],k=1.63+.7*Math.pow(Math.cos((y-6)*.255),2)
  b.col[i]*=k*1.33;b.col[i+1]*=k*1.171;b.col[i+2]*=k*.975
 }
 const flood=b.done(tower,cel(PLAIN.clone()))
 flood.material.emissive.setHex(0xf2be6c)
 flood.name='解放碑 · 八面碑身及钟楼';lit.done(tower,SHINE,false)

 const face=texture(384,384,(c,w,h)=>{
  c.translate(w/2,h/2)
  const dial=c.createRadialGradient(0,0,24,0,0,191)
  dial.addColorStop(0,'#fffbdd');dial.addColorStop(.83,'#fff4c5');dial.addColorStop(1,'#c99c69')
  c.fillStyle=dial;c.fillRect(-192,-192,384,384)
  c.strokeStyle='#716144';c.lineWidth=5;c.beginPath();c.arc(0,0,181,0,TAU);c.stroke()
  for(let i=0;i<60;i++){
   c.fillStyle=i%5===0?'#312c29':'#604835'
   c.fillRect(i%5===0?-5:-2,-176,i%5===0?10:4,i%5===0?21:9);c.rotate(TAU/60)
  }
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#37332c';c.font='bold 43px serif'
  for(let k=1;k<=12;k++)c.fillText(String(k),124*Math.sin(k*TAU/12),-124*Math.cos(k*TAU/12)+1)
 })
 const goldInk=texture(152,1152,(c,w,h)=>{
  const gradient=c.createLinearGradient(0,0,w,0)
  for(const [t,v] of [[0,'#aa864d'],[.055,'#f0cd88'],[.23,'#ffe3ab'],[.7,'#fff2cd'],[1,'#d8b778']])gradient.addColorStop(t,v)
  c.fillStyle=gradient;c.fillRect(0,0,w,h)
  c.strokeStyle='#c0985d';c.lineWidth=3;c.strokeRect(8,7,w-16,h-14)
  c.textAlign='center';c.textBaseline='middle';c.font='900 119px "Kaiti SC","STKaiti","PingFang SC",serif'
  for(const [i,l] of [...'人民解放纪念碑'].entries()){
   const y=89+161*i
   c.fillStyle='#fdf1b7';c.fillText(l,w*.51,y+3,128)
   c.fillStyle='#614722';c.fillText(l,w*.5,y,128)
  }
 })
 const hands=[],dials=[],bands=[],clockMat=new T.MeshBasicMaterial({map:face,color:0x908a78}),plaque=new T.MeshBasicMaterial({map:goldInk,color:0xc6b79a})
 for(let i=0;i<4;i++){
  const pivot=group(tower);pivot.rotation.y=i*PI/2
  const watch=group(pivot,0,21.281,2.983),brass=new Body('brass')
  brass.tube(0,0,0,1.369,.228,0x9b7650,32,1.29,[PI*.5,0,0])
  brass.torus(0,0,.111,1.24,.103,0xd5af61,0,32)
  brass.torus(0,0,.161,1.16,.046,dark,0,32);brass.done(watch)
  const clock=meshAt(watch,primitive('city.dial12',()=>new T.CircleGeometry(1.146,48)),clockMat,0,0,.165)
  clock.name='解放碑 · 第'+(i+1)+'面钟';dials.push(clock)
  const hand=(l,w,z)=>{
   const a=group(watch,0,0,z),u=new Body('iron')
   u.box(0,l*.434,0,w,l+.112,.034,0x201b17)
   u.tube(0,l+.036,0,w*.661,.127,0x241e18,6,.005)
   u.tube(0,0,.03,.092,.061,0x4e3224,12,.086,[PI*.5,0,0])
   u.done(a);return a
  }
  const hour=hand(.559,.096,.202),minute=hand(.884,.067,.251),second=i===0?hand(.969,.035,.293):null
  hands.push({hour,minute,second})
  const bar=new Body('masonry')
  for(const s of [-1,1])bar.rod([s*.896,6.726,3.296],[s*.849,18.28,2.874],.098,chalk,.087,6)
  bar.done(pivot)
  meshAt(pivot,unitPlane,plaque,0,12.54,3.115,[-.036,0,0]).scale.set(1.737,10.819,1)
  const beam=group(pivot)
  const l=new Body()
  l.box(0,6.669,3.323,1.959,.114,.15,0xffe2a1)
  l.box(0,18.244,2.947,1.977,.061,.115,0xffe398)
  l.done(beam,SHINE,false);bands.push(beam)
 }
 const kiosk=group(parent,10.92,0,1.48);kiosk.rotation.y=-.348
 const casing=new Body('iron')
 casing.box(0,1.146,0,.616,2.261,.382,0x3b454b,0,.088)
 casing.box(0,.21,0,1.681,.428,1.03,0x53575d,0,.149)
 casing.box(0,2.778,0,6.79,3.126,.407,0x232c37,0,.105)
 casing.box(0,1.182,0,6.63,.105,.453,0xb7a379)
 casing.done(kiosk)
 const ad=texture(768,352,(c,w,h)=>{
  const grad=c.createLinearGradient(0,0,w,h)
  grad.addColorStop(0,'#721c22');grad.addColorStop(.51,'#bd3525');grad.addColorStop(1,'#811d2a')
  c.fillStyle=grad;c.fillRect(0,0,w,h);c.fillStyle='#f39963';c.fillRect(37,87,690,4)
  c.textBaseline='middle';c.font='bold 44px "PingFang SC",sans-serif';c.fillStyle='#ffde98'
  c.fillText('水面险情　·　紧急通知',38,53);c.textAlign='center'
  c.font='bold 101px "PingFang SC",sans-serif';c.fillStyle='#fff2cd';c.fillText('不 要 靠 岸',w*.5,h*.518,w*.913)
  c.font='700 79px monospace';c.fillStyle='#ffcf84';c.fillText('23:17',w*.5,298)
  for(let y=1;y<h;y+=5){c.fillStyle='#0a10192e';c.fillRect(0,y,w,1.7)}
 })
 const screen=meshAt(kiosk,unitPlane,new T.MeshBasicMaterial({map:ad}),0,2.803,.211)
 screen.scale.set(6.489,2.951,1);screen.name='重播 · 23时17分'
 const pool={x:o.x,y:3.48,z:o.z+3.76,k:1,r:10.2,bounceOnly12:true}
 lights.push(pool,{x:o.x+9.84,y:2.82,z:o.z+2.08,k:1,r:5.39,bounceOnly12:true})
 let onAt=null
 const mast=group(parent)
 for(let j=0;j<8;j++){
  const a=TAU*j/8
  const u=group(mast,6.57*Math.sin(a),.028,6.57*Math.cos(a))
  u.rotation.y=a
  const lamp=new Body('brass')
  lamp.tube(0,.052,0,.141,.105,0x92704b,10,.122)
  lamp.done(u)
  const l=new Body();l.tube(0,.113,0,.114,.027,0xffffbc,10);l.done(u,SHINE,false)
 }
  return (g,v)=>{
  const active=g.city.goal.key!=='ridge'
  if(active&&onAt==null)onAt=g.time
  const t=active?Math.max(0,g.time-onAt):0,pulse=active?smooth(.03,.53,t):0
  const second=active?t+1.14*smooth(0,.84,t):0
  const seconds=17*60+second+60*smooth(.09,1.68,t)
  for(const h of hands){
   h.hour.rotation.z=-(11+seconds/3600)*TAU/12
   h.minute.rotation.z=-seconds*TAU/3600
   if(h.second)h.second.rotation.z=-Math.floor(seconds)*TAU/60
  }
  flood.material.emissiveIntensity=.052+.231*pulse
  clockMat.color.setRGB(.661+.593*pulse,.613+.564*pulse,.522+.458*pulse)
  plaque.color.setRGB(.761+.53*pulse,.691+.43*pulse,.591+.38*pulse)
  for(const b of bands)b.visible=active
  mast.visible=active;pool.r=active?12:7.53
  screen.material.color.setScalar(1.317+.051*Math.sin(g.time*13)+.312*Math.pow(Math.max(0,Math.sin(g.time*2.81)),34))
  // Moving behind the column cuts back only the upper structure. The round
  // flower bed, map position and collision footprint stay where they are.
  const projected=(p,x,z,r,h)=>{
   if(!p)return false
   const u=(p.x-x)*v.ca-(p.z-z)*v.sa,k=(x-p.x)*v.sa+(z-p.z)*v.ca
   return Math.abs(u)<r&&k>0&&k<(h-1.06)*v.cos/v.sin
  }
  const covered=(x,z,r,h)=>projected(g.p,x,z,r,h)||projected(g.mate?.p,x,z,r,h)
  tower.visible=!covered(o.x,o.z,2.84,17.8)
  kiosk.visible=!covered(o.x+10.92,o.z+1.48,3.55,4.51)
  parent.userData.plaza12={active,seconds,visible:tower.visible,clockFaces:dials.length}
 }
}

function cityDeck(plan){
  const {style:s,w,d}=plan;
  const dawn=s==='dawn'||s==='centre',high=s==='roof'||s==='sky',boat=s==='boat',rail=s==='train',indoor=s==='residence';
  const tiled=indoor||['atrium','food','studio','sky'].includes(s);
  const px=Math.min(Math.floor(3490/w),Math.floor(2040/d),boat?58:36);
  const map=texture(Math.round(w*px),Math.round(d*px),(c,width,height)=>{
    const R=seeded(63891+Math.floor(w));
    c.scale(width/w,height/d);c.translate(-plan.l,-plan.t);
    const rect=(x,z,w,d,color)=>{c.fillStyle=color;c.fillRect(x-w*.5,z-d*.5,w,d)};
    const tile=(x,z,a,b,u,v,color,amount=.12)=>{
      c.save();c.beginPath();c.rect(x-a*.5,z-b*.5,a,b);c.clip();
      rect(x,z,a,b,'#34424b');
      for(let j=0;j<=b/v;j++)for(let i=-1;i<=a/u;i++){
        const h=x-a*.5+u*(i+.5+(u!==v&&j%2?.5:0)),k=z-b*.5+v*(j+.5);
        rect(h,k,u-.047,v-.047,color);rect(h,k,u-.044,v-.044,'rgba(10,20,32,'+R()*amount+')');
        if(u>1.1)rect(h,k-v*.5+.079,u-.087,.055,'#ebfcff23')
      }
      c.restore()
    };
    const text=(name,x,z,col,size,max,vert=false)=>{
      c.save();c.translate(x,z);if(vert)c.rotate(-PI*.5);
      c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;
      c.font='900 '+(size*32)+'px "PingFang SC",sans-serif';
      c.scale(.03125,.03125);c.fillText(name,0,0,max*32);c.restore()
    };
    const stripe=(x,z,l,size,vertical=false)=>{
      c.save();c.translate(x,z);if(vertical)c.rotate(PI/2);
      rect(0,0,l,size,'#293748');
      c.beginPath();c.rect(-l*.5,-.5*size,l,size);c.clip();
      for(let a=-l*.5;a<=l*.5;a+=.72)paintCurve(c,'#ffbd52',.25,[[a,-size*.5],[a-.4,size*.5]]);
      c.restore()
    };
    const line=(x,z,xx,zz,col,width)=>paintCurve(c,col,width,[[x,z],[xx,zz]]);
    if(boat||rail){
      tile(plan.x,plan.z,w,d,rail?2:2.75,rail?1:1.23,rail?'#a1b2c3':'#758da4',.19);
      rect(plan.x,plan.z,w-.3,d-.22,rail?'#163e672c':'#193d532b');
      for(const q of [-1,1]){
        const y=plan.z+q*(d*.5-.29);
        stripe(plan.x,y,w,.35);
        rect(plan.x,y-q*.42,w,.083,'#f7eac5');
        for(let i=plan.l+1;i<plan.r;i+=2)rect(i,y-q*.72,.37,.13,q===1?'#67e9ee':'#ff7956')
      }
      if(boat){
        for(const x of [116.2,139]){
          ellipse(c,x,64,1.9,1.9,'#23374b');
          ellipse(c,x,64,1.8,1.8,x<128?'#e4973a':'#49cbcc');
          ellipse(c,x,64,1.63,1.63,'#3c505c')
        }

        text('S  /  07',130,64.3,'#f5efcfb1',1.47,5.29);
        for(let k=0;k<4;k++)paintCurve(c,'#f3c14b',.21,[[121+k*.7,63.35],[121.59+k*.7,64],[121+k*.7,64.65]])
      }else{
        rect(128,64,58,2.91,'#50929f');
        for(const x of [118,137])stripe(x,64,7.68,.53,true);
        for(let j=0;j<3;j++)text('0'+(j+1),109+j*19,64,'#ffffff9c',2.1,3.33)
      }
    }else{
      const square=tiled?1.37:high?2.6:.85;
      tile(plan.x,plan.z,w,d,square,tiled||high?square:.56,indoor?'#c4b595':s==='garage'?'#747e8b':high?'#647590':tiled?'#8f8797':dawn?'#9f9683':'#65697d',.22);
      if(tiled){
        for(const side of [-1,1]){
          rect(plan.x,plan.z+side*(d/2-1.38),w,.27,'#4d5463');
          rect(plan.x,plan.z+side*(d/2-1.74),w,.057,'#ebbc68')
        }
        if(indoor)for(const z of [61.17,64.13]){rect(125,z,26,.166,'#645857');rect(125,z+.132,26,.064,'#f3d8ad')}
      }
      for(const o of plan.streets){
        if(o.path)continue;
        const {name,x,z,w:a,d:b,slab}=o;
        if(slab){
          tile(x,z,a,b,high?2.7:1.87,high?1.45:.902,high?'#427790':dawn?'#888988':'#4d506c',.27);
        }else rect(x,z,a,b,s==='garage'?'#546173':dawn?'#656975':'#45465e');
        const long=Math.max(a,b),short=Math.min(a,b),vertical=b>a;
        c.save();c.translate(x,z);if(vertical)c.rotate(PI/2);
        for(const side of [-1,1]){
          for(let i=-long*.5;i<long*.5-1;i+=1.84)rect(i+.92,side*(short*.5-.176),1.8,.274,slab?'#e7cfa283':(Math.floor(i/1.84)%2?'#ded6caaa':'#b55346b3'));
          rect(0,side*(short*.5-.66),long,.071,slab?'#ebc67c':'#f8f1dfbd')
        }
        if(!slab){
          for(let i=-long*.5+1.5;i<long*.5;i+=4.46)rect(i,0,2.61,.116,'#f9ce75e3');
          for(let j=0;j<2;j++){
            const X=long*(j?.353:-.353);
            for(let i=-3;i<=3;i++)rect(X,i*short/8,2.76,.57,'#fffbdfb1');
            const dx=X+(j?-6:6);rect(dx,2,1.94,.29,'#fff5cfbd');
            paintCurve(c,'#fff5cfbd',.045,[[dx+1.82,2],[dx+.59,1.48],[dx+.59,2.52]],true)
          }
        }
        c.restore();
        if(name&&!high){
          for(let i=-long*.5+12;i<long*.5-3;i+=28){
            const x0=x+(vertical?1.56:i),z0=z+(vertical?i:1.65);
            text(name,x0,z0,'#ffe6baa9',1.29,8,vertical)
          }
        }
      }
      cityRoads(c,plan.streets,text);
      trafficWear11(c,plan);
      if(plan.id==='ridge')plazaPaving12(c);
      if(plan.id==='centre'){
        text('学校    慢行',40.72,105.95,'#f6ebbee9',1.45,8.24);
        rect(53.1,101.66,10.67,.14,'#ffcb6d');
        for(const x of [47.9,58.33])rect(x,99.91,.13,3.52,'#ffcb6d');
        for(let j=0;j<4;j++)rect(38.34+j*1.29,98.41,.81,.27,'#f8d061');
      }
      if(s==='garage'){
        for(let x=89;x<169;x+=4.76){
          for(const z of [49.55,67.74]){
            rect(x,z,.125,6.64,'#ffc04cc9');rect(x+2.31,z-3.24,4.6,.126,'#ffbf5ada');
            text(String(50+Math.round(x*.5)),x+2.32,z-2.22,'#ffdd83b5',.8,2.1)
          }
        }
      }
      if(s==='roof'){
        for(const x of [74,171]){
          for(const r of [7,6.7]){
            c.beginPath();c.arc(x,64,r,0,TAU);c.lineWidth=.12;c.strokeStyle='#ffdf87';c.stroke()
          }
          if(x>100)text('H',x,64,'#fdf4be',6.84,5.4)
        }
      }
      if(plan.level&&!indoor)text(plan.level<0?'B2':plan.level+'F',plan.l+8,plan.b-10.5,'#fffadc82',3.23,8);
      if(plan.id==='oldtown'){
        for(const x of [36,75,107,159,195]){rect(x,102,6,.21,'#f2d281');text('当心落水',x,103.5,'#ffd780cf',1.1,7)}
      }
    }
    towerDeck11(c,plan,rect,tile,text);
    for(const o of plan.blocks){
      if(o.k==='rail'||o.k==='void')continue;
      for(let j=0;j<8;j++)rect(o.x+.13,o.z+.18,o.w+.18*j,o.d+.144*j,j<3?'#02051a21':'#07162c0e')
    }
    for(let j=0;j<w*d*(plan.vehicle?1.6:.39);j++){
      const x=plan.l+R()*w,z=plan.t+R()*d;
      c.save();c.translate(x,z);c.rotate(R()*PI);
      if(R()<.081){
        rect(0,.022,.218,.339,'#11172889');rect(0,0,.194,.308,'#f1e3cd');rect(0,-.073,.137,.079,'#508b91')
      }else rect(0,0,.055+R()*.281,.025+R()*.066,R()>.23?'#21223868':'#ffeaba5d');
      c.restore()
    }
    for(let j=0;j<w*d/24;j++){
      const x=plan.l+R()*w,z=plan.t+R()*d;
      for(const q of [-.32,.32])line(x+q,z,x+.79+q,z+1.483,'#0413231a',.116)
    }
    for(let j=0;j<w*d/57;j++){
      const x=plan.l+R()*w,z=plan.t+R()*d;
      ellipse(c,x,z,.53+R()*1.68,.25+R()*.82,'#13203627',R()*PI);
      if(j%6===0)for(let i=0;i<13;i++)ellipse(c,x+.52*R(),z+R()*.778,.074*R(),.191*R(),'#7c201947',R()*PI)
    }
    if(high||plan.shore)for(const q of plan.blocks)if(q.k==='void')c.clearRect(q.l,q.t,q.w,q.d);
    if(plan.id==='roof')c.clearRect(99,60,44,8);
    if(plan.id==='cape')c.clearRect(155,plan.t,plan.r-155+.02,plan.d);
  });
  map.anisotropy=4;
  return cel(new T.MeshLambertMaterial({map,alphaTest:.67}))
}
function cityIllumination(plan){
  const dawn=plan.style==='dawn'||plan.style==='residence';
  const tex=texture(W*4,D*4,c=>{
    c.scale(4,4);c.fillStyle='#000';c.fillRect(0,0,W,D);c.globalCompositeOperation='lighter';
    function pool(x,z,r,channel,k=.86){
      const v=['#ff0000','#00ff00','#0000ff'][channel],grad=c.createRadialGradient(x,z,0,x,z,r);
      grad.addColorStop(0,v);grad.addColorStop(.41,v+'80');grad.addColorStop(1,v+'00');
      c.globalAlpha=k;c.fillStyle=grad;c.fillRect(x-r,z-r,r*2,r*2)
    }
    for(const b of plan.blocks){
      if(b.k==='shop'){
        const old=plan.id==='cliff'&&['south0','south1','south2','north0'].includes(b.facility)||plan.id==='eastbank'&&['hill1','lower1','lower0','lower2'].includes(b.facility);
        const glass=plan.id==='cape'&&b.facility==='quay1';
        pool(b.x,b.b+.83,7.89,old||dawn?1:glass?2:b.id%3,.94);
        pool(b.x-3,b.t+2,5.6,1,.6);
        pool(b.r-.3,b.z+1,4.6,b.id%2?2:0,.55);
        if(old||glass){
          for(const s of [-1,1]){
            pool(b.x+s*b.w*.363,b.b+1.333,6.51,old?1:2,.835);
            pool(b.x+s*b.w*.344,b.b+4.01,4.172,old?1:2,.463);
            if(old)pool(b.x+s*b.w*.418,b.b+.766,4.872,0,.242)
          }
        }
      }else if(b.k==='van'){pool(b.x+2,b.z,3,0,.81);pool(b.x-3,b.z,5,2,.55)}
    }
    for(const [i,b] of plan.marks.entries())pool(b.x,b.z,4.55,['arch','centenary','porterGate','lamp'].includes(b.k)?1:i%3,.67);
    if(plan.vehicle)for(let i=0;i<8;i++)pool(plan.l+plan.w*(i+.5)/8,i%2?68:60,6.54,i%3===0?1:i%3===1?2:0,.67);
    if(!dawn&&!plan.vehicle)for(let x=plan.l+7;x<plan.r;x+=13)for(let z=plan.t+9;z<plan.b;z+=14)
      pool(x,z,8.77,Math.floor(x+z)%3===0?0:2,.42)
  });
  tex.flipY=false;tex.colorSpace=T.NoColorSpace;return tex
}
const flowSurface11=`
        vec2 p=river+vec2(miles-.37*tick,.07*tick);
        vec3 n=texture2D(tex,p*vec2(.027,.062)+vec2(.001,.015)*tick).rgb;
        vec3 g11=texture2D(tex,p*vec2(.058,.261)-vec2(.006,.032)*tick+.087*n.yz).rgb;
        vec3 h11=texture2D(tex,p*vec2(.096,.137)+vec2(.019,-.011)*tick).rgb;
        // Wind and current cross each other. Normal perturbation stays
        // independent of the boat so even a stopped hull reflects the city.
        vec2 grain13=mat2(.914,-.405,.405,.914)*p;
        vec3 cap13=texture2D(tex,grain13*vec2(.139,.336)+vec2(.012,.019)*tick+.029*g11.xy+.09*h11.yz).rgb;
        float weave13=sin(dot(grain13,vec2(.97,14.37))+tick*1.87+6.85*cap13.r+2.93*h11.g+1.75*n.g);
        float fold13=sin(dot(p,vec2(-2.33,8.67))+4.81*h11.g+2.08*cap13.g-tick*.86+1.26*smoothstep(.31,.57,n.g));
        float s=g11.g;
        float wave11=sin(dot(p,vec2(.679,5.628))+7.8*n.g+3.71*h11.y+1.29*tick);
        float f=clamp(.518+.57*(n.r-.54)+.66*(s-.5)+.088*wave11,.035,.983);
        vec3 surface=normalize(vec3(.199*(h11.r-.5)+.136*(g11.b-.5)+.045*fold13-.023*weave13,1.,.328*(s-.5)+.057*wave11+.109*(n.g-.5)+.041*weave13+.025*fold13));
        vec3 V11=normalize(vec3(-.151,.735,.665));
        vec3 R11=reflect(-V11,surface);
        float fresnel11=.021+.979*pow(1.-max(dot(V11,surface),0.),5.);
        vec3 current=mix(vec3(.009,.042,.078),vec3(.032,.197,.237),home);
        float basin=smoothstep(-.98,1.5,river.y-65.+sin(1.6*n.y+river.x*.22)*1.66+.7*s);
        current=mix(current,mix(vec3(.013,.151,.148),vec3(.163,.081,.042),basin),meeting*.835);
        vec3 color=current*(.566+.694*f);
        float facet13=smoothstep(.66,.992,.52*weave13+.36*fold13+.23*wave11);
        float light13=max(0.,dot(R11,normalize(vec3(.197,.671,-.714))));
        float glitter13=pow(light13,116.)*(.54+facet13)+.31*facet13;
        color+=vec3(.153,.339,.427)*glitter13*mix(.36,.94,cap13.b);
        color+=vec3(.017,.034,.052)*(.20+.80*smoothstep(.18,.86,cap13.g))*(.5+.5*weave13);
        float spec=pow(max(0.,dot(R11,normalize(vec3(.172,.816,-.55)))),158.);
        color+=vec3(.36,.584,.72)*(fresnel11*2.35+spec*.244);
        float x11=p.x+R11.x*5.39+R11.z*1.46+(n.b-.5)*.367;
        vec2 bands=vec2(x11*.053,x11*.109);
        vec3 haze=texture2D(tex,vec2(.0048*x11,.773)).rgb;
        float stripe=pow(max(0.,1.-2.*abs(fract(bands.x)-.5)),4.)+.71*pow(max(0.,1.-2.*abs(fract(bands.y)-.5)),8.);
        float column=pow(clamp(.217+.92*g11.g+.21*wave11,0.,1.),2.);
        vec3 neon=mix(vec3(1.,.197,.075),vec3(.102,.645,.968),smoothstep(.33,.636,haze.g));
        if(haze.r>.572)neon=mix(neon,vec3(.92,.16,.352),.59);
        color+=stripe*mix(neon,vec3(.939,.541,.211),home)*(.087+.803*column)*f;
        vec2 bar=vec2(145.81,64.)-river;
        float flank=abs(bar.y);
        float k=clamp(bar.x/4.25,0.,1.);
        float section=5.745*sqrt(k*(2.-k));
        float div=flank-section-.054*max(bar.x-4.25,0.);
        float surge=smoothstep(-.47,.38,bar.x);
        float foam=1.-smoothstep(.098,1.236,abs(div+1.87*(n.y-.5)+.339*wave11));
        float hairline=1.-smoothstep(.031,.316,abs(div-1.597+.13*bar.x+.273*wave11));
        float churn=smoothstep(28.2,34.,bar.x)*(1.-smoothstep(34.,55.,bar.x))*(1.-smoothstep(3.0,7.2,flank+1.8*(h11.y-.53)));
        float wake=surge*((foam+hairline*k*.354)*(1.-smoothstep(31.2,52.,bar.x))+churn*.49);
        float hullShadow=(1.-smoothstep(.03,1.314,flank-section))*surge*(1.-smoothstep(30.47,32.53,bar.x));
        color*=1.-.49*hullShadow*boat;
        float spray=clamp(wake*(.184+f*.56+.79*pow(g11.b,2.))*(.16+.84*smoothstep(.02,5.5,pace11)),0.,.974);
        float flow13=smoothstep(.11,7.89,pace11);
        float tail13=smoothstep(30.9,32.24,bar.x)*(1.-smoothstep(34.,55.,bar.x));
        float behind13=max(0.,bar.x-31.75);
        float Vbow13=flank-(section+max(0.,bar.x-4.6)*(.044+.036*flow13));
        float spread13=.42+.79*flow13+.042*max(.0,bar.x-5.);
        float band13=1.-smoothstep(.018,spread13,abs(Vbow13-.38*spread13+.46*(s-.54)+.137*fold13));
        float spur13=1.-smoothstep(.26,1.68+.115*behind13,abs(flank-2.29-.08*behind13+1.38*(n.g-.5)+.84*(h11.g-.51)+.16*wave11));
        float curl13=sin(5.74*Vbow13-2.12*tick+2.*s+fold13*.37);
        float resting13=1.-smoothstep(.013,1.29,abs(flank-section-.36));
        float ripple13=resting13*(.34+.24*curl13+.18*fold13)*surge*(1.-smoothstep(30.,32.,bar.x));
        color+=vec3(.032,.107,.137)*ripple13*boat;
        vec2 turn13=(p+vec2(.23*tick,.45*fold13)+1.48*h11.rg)*vec2(.112,.125);
        vec3 froth13=texture2D(tex,turn13).rgb;
        float eddy13=abs(.63*froth13.y+.37*h11.g-.5);
        float bubbles13=smoothstep(.34,.7,.32*g11.b+.24*h11.g+.25*froth13.b+.19*cap13.b+.076*weave13+.08*fold13);
        float jet13=tail13*spur13*(.11+bubbles13*.79+.52*smoothstep(.047,.238,eddy13));
        float breaking13=band13*surge*(1.-smoothstep(31.2,44.,bar.x))*(.29+.87*bubbles13);
        float foam13=clamp((.53*spray+flow13*(breaking13*.85+jet13*.76)),0.,.973);
        color=mix(color,mix(vec3(.313,.636,.758),vec3(.896,.982,1.),bubbles13),foam13*boat);
        // Red and green nav lights break into short glints on both flanks.
        vec2 lamps13=vec2(abs(river.x-141.25),abs(flank-6.012));
        float lamp13=1.-smoothstep(.16,3.88,length(lamps13*vec2(1.72,.82)));
        vec3 hue13=bar.y<0.?vec3(.655,.051,.028):vec3(.009,.471,.264);
        color+=boat*lamp13*lamp13*hue13*(.11+.49*facet13+.27*cap13.b);
`;

// The river moves below a fixed deck. Freeze an emission's world-space
// position at birth and subtract the distance travelled since then. This
// leaves the old foam behind when the engine stalls or restarts.
function bowWash13(root){
 const rnd=seeded(351012),N=728
 const geo=new T.BufferGeometry(),keys=new Float32Array(N*4),start=new Float32Array(N*3)
 for(let i=0;i<N;i++){
  keys.set([rnd(),rnd(),rnd(),rnd()],4*i)
  start.set([i<368?0:i<532?1:i<664?2:3,i%2?1:-1,rnd()],3*i)
 }
 geo.setAttribute('position',new T.BufferAttribute(start,3));geo.setAttribute('seed13',new T.BufferAttribute(keys,4))
 const trace=new Float32Array(16),pace=new Float32Array(16)
 const u={history13:{value:trace},power13:{value:pace},clock13:{value:0},sample13:{value:0},miles13:{value:0},
   ppu13:{value:48},raft13:{value:new T.Vector3()}}
 const mat=new T.ShaderMaterial({depthWrite:false,depthTest:true,transparent:true,uniforms:u,
  vertexShader:`
   uniform float history13[16],power13[16],clock13,sample13,miles13,ppu13;
   uniform vec3 raft13;
   attribute vec4 seed13;
   varying vec4 spray13;
   varying vec2 slant13;
   void main(){
    float family=position.x,side=position.y,r=position.z;
    vec4 a=seed13;
    float duration=family<.5?.79:family<1.5?.98:family<2.5?2.28:.92;
    float k=fract(clock13/duration+a.x),age=k*duration;
    float h=min(14.99,age*6.25);
    h=h<1.+sample13?h/(1.+sample13):h-sample13;
    int n=int(h);
    float trail=miles13-mix(history13[n],history13[n+1],fract(h));
    float v=mix(power13[n],power13[n+1],fract(h));
    float active13=smoothstep(.28,2.04,v);
    float fast=clamp(v*.117,0.,1.);
    float center=64.,x=0.,z=0.,y=-.467,diameter=.1;
    float gravity=4.905,alpha=0.;
    if(family<.5){
     // Emitter follows the rounded bow from the stem down both cheeks.
     float t=.036+pow(r,.73)*1.45;
     x=142.+3.97*cos(t);z=5.76*sin(t)+.21;
     float lift=(1.64+4.13*a.z)*(.64+.41*fast);
     float sec=age;
     float arc=lift*sec-gravity*sec*sec;
     x-=trail*(.23+.39*a.w)-sec*(1.85+1.21*a.z)*cos(t);
     z+=(1.55+3.73*a.y)*sec*(.43+fast*.62);
     y+=max(.0,arc-.053);
     diameter=(.062+.192*a.w)*(.78+fast*.46);
     alpha=(1.-smoothstep(.32,.97,k))*(.59+.41*a.y);
     if(arc<.0){diameter*=1.97;alpha*=.53;}
    }else if(family<1.5){
     x=142.22-27.56*r-trail*.64;
     z=5.79+(.32+1.09*a.z)*k+.47*a.y;
     float arc=age*(.38+1.67*a.w)-gravity*age*age;
     y+=max(.0,arc);
     diameter=.057+.251*a.z;alpha=.54*(1.-smoothstep(.21,.98,k));
    }else if(family<2.5){
     x=113.9-trail-.8*a.w;
     z=.25+4.95*r+age*(.29+.47*a.w);
     y+=.08*sin(a.z*21.+age*5.);
     diameter=.13+.39*a.z;alpha=.57*(1.-smoothstep(.05,1.,k));
    }else{
     x=raft13.x+2.9-5.36*r-trail*.67;center=raft13.y;
     z=1.43+.19*a.w+age*(.47+.41*a.z);
     y+=max(.0,age*(1.84+1.46*a.y)-gravity*age*age);
     diameter=.046+.138*a.w;alpha=raft13.z*.91*(1.-k);
    }
    alpha*=active13*smoothstep(0.,.093,k);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(x,y,center+side*z,1.);
    gl_PointSize=clamp(ppu13*diameter/max(.001,gl_Position.w),1.24,17.);
    spray13=vec4(mix(vec3(.30,.60,.72),vec3(.97,.994,1.),.48+.52*a.z),alpha);
    slant13=vec2(side*(.17+.83*a.w),family<.5?.64:1.);
   }`,
  fragmentShader:`
   varying vec4 spray13;
   varying vec2 slant13;
   void main(){
    vec2 p=gl_PointCoord*2.-1.;
    p.x=(p.x-p.y*slant13.x*.34)/slant13.y;
    float d=dot(p,p);
    float op=1.-smoothstep(.11,1.,d);
    float rim=1.-smoothstep(.04,.23,abs(d-.52));
    gl_FragColor=vec4(spray13.rgb+.087*rim,spray13.a*op);
   }`})
 const mist=new T.Points(geo,mat)
 mist.frustumCulled=false;mist.visible=false;mist.name='迎浪 · 舷边水花';mist.renderOrder=1
 mist.onBeforeRender=(renderer,scene,camera)=>{
  u.ppu13.value=renderer.domElement.height*camera.projectionMatrix.elements[5]*.5
 }
 root.add(mist)
 let stamp=-1,prior=null,oldSpeed=0,oldX=0
 function step(g){
  const b=g.city?.boat
  if(!b){mist.visible=false;return}
  const now=g.time,speed=Math.max(0,b.pace),x=b.miles
  if(b!==prior||now<stamp||now>stamp+3||x<oldX-.015){
   stamp=now;prior=b;oldSpeed=speed;oldX=x
   for(let i=0;i<16;i++){pace[i]=speed;trace[i]=x-speed*.16*i}
  }
  while(stamp+.16<=now){
   const ratio=Math.min(1,.16/Math.max(.001,now-stamp))
   trace.copyWithin(2,1,15);pace.copyWithin(2,1,15)
   trace[1]=oldX;pace[1]=oldSpeed
   stamp+=.16;oldX=lerp(oldX,x,ratio);oldSpeed=lerp(oldSpeed,speed,ratio)
  }
  trace[0]=x;pace[0]=speed
  mist.visible=pace.some(s=>s>.28)
  u.clock13.value=now;u.sample13.value=clamp((now-stamp)*6.25,0,1);u.miles13.value=x
  if(b.rescue&&b.skiff)u.raft13.value.set(b.skiff.x,b.skiff.z,1)
  else u.raft13.value.z=0
 }
 return {mist,step}
}

function riverskin(parent,plan,noise){
  const t={value:0},miles={value:0},dawn=plan.style==='dawn';
  const mat=new T.ShaderMaterial({
    uniforms:{tick:t,miles,pace11:{value:0},meeting:{value:plan.shore||plan.id==='ferryline'?1:0},tex:{value:noise},home:{value:dawn?1:0},boat:{value:plan.style==='boat'?1:0}},
    vertexShader:`varying vec2 river;
      void main(){ vec4 v=modelMatrix*vec4(position,1.);river=v.xz;
        gl_Position=projectionMatrix*viewMatrix*v; }`,
    fragmentShader:`varying vec2 river;
      uniform float tick,miles,home,boat,meeting,pace11;uniform sampler2D tex;
      void main(){
        ${flowSurface11}
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`
  });
  const shore=plan.style==='boat'||plan.shore?64:plan.b;
  const mesh=floorPatch(parent,plan.x,shore,plan.w+100,plan.shore?183:111,-.54,mat);
  const wash13=plan.style==='boat'?bowWash13(parent):null;
  return {mesh,wash13,step(g){wash13?.step(g);t.value=g.time;miles.value=g.city.boat?.miles||0;mat.uniforms.pace11.value=g.city.boat?.pace||0}}
}

function cityRoads(c,streets,text,mini=false){
  // Paint the whole road bed before lane markings. Shared path vertices
  // keep corners and junctions identical on the ground and tactical map.
  const lanes=streets.filter(s=>s.path);
  if(!lanes.length)return;
  c.save();
  for(const o of lanes)paintCurve(c,mini?'#4d6971':'#343d47',o.width+(mini?.7:1.19),o.path);
  if(!mini){
    c.setLineDash([1.76,1.76]);
    for(const o of lanes)paintCurve(c,'#dcd3c0',o.width+.82,o.path);
    c.setLineDash([])
  }
  for(const o of lanes){
    const bed=o.river?o.slab?'#4c4e68':'#424257':o.slab?'#9e8e80':'#616571';
    paintCurve(c,mini?o.slab?'#547178':'#49616a':bed,o.width,o.path)
  }
  if(!mini)for(const o of lanes){
    for(let j=1;j<o.path.length;j++){
      const [x,z]=o.path[j-1],[u,v]=o.path[j],len=Math.hypot(u-x,v-z);
      c.save();c.translate(x,z);c.rotate(Math.atan2(v-z,u-x));
      c.fillStyle=o.river?'#acc5d336':'#ebe1d943';
      for(const s of [-1,1]){
        c.fillRect(.16,s*(o.width*.5-.32),Math.max(0,len-.32),.08)
      }
      if(o.slab){
        const count=Math.ceil(len/.785),step=len/count;
        for(let n=0;n<count;n++){
          const a=n*step,h=o.width/2-.41;
          c.fillStyle='#111a2833';c.fillRect(a,-h,.044,2*h);
          c.fillStyle= o.river?'#cec3e02c':'#f5efdf32';c.fillRect(a+.044,-h,.063,2*h);
          for(let w=-h+.77+.93*(n%2);w<h;w+=1.91)c.fillRect(a,w,step,.048)
        }
      }else if(o.width>8.6){
        c.fillStyle='#e6cf9080';
        for(const s of [-1,1])c.fillRect(.12,s*(o.width*.5-.57),Math.max(0,len-.24),.062);
        if(len>=22&&j%2){
          c.fillStyle='#e4dec48c';
          for(let p=-3;p<=3;p++)c.fillRect(len-.5-2.4,p*o.width*.109-.246,2.4,.51);
          for(const s of [-1,1]){
            c.save();c.translate(len-8-s*1.67,s*o.width*.244);c.scale(s,s);
            c.fillStyle='#ece4d1b3';c.fillRect(-1.5,-.14,2.23,.28);
            paintCurve(c,'#ece4d1b3',.08,[[1.67,0],[.365,-.528],[.365,.528]],true);c.restore()
          }
        }
      }
      c.restore()
    }
    if(!o.slab){
      c.setLineDash([2.47,2.02]);paintCurve(c,'#ffdd8ac6',.134,o.path);c.setLineDash([])
    }
    if(o.tag){
      const [x,z,a]=o.tag;
      c.save();c.translate(x,z);c.rotate(a);text(o.name,0,0,'#ffe6baa4',1.29,8.3);c.restore()
    }
  }
  c.restore()
}


// Cut each incline at its exact endpoints. Local atlas UVs remain continuous
// and every shop is on a landing. No displacement in screen space.
function terraceGround(root,plan){
  const {l,r,t,b,w,d,grade,across}=plan,material=cityDeck(plan);
  if(!grade)return floorPatch(root,plan.x,plan.z,w,d,0,material);
  const marks=gradeMarks(plan);
  const geom=stairsGround11(root,plan,l,r,t,b);
  const skirt=new Body(),lights=new Body();
  for(const s of [-1,1]){
    const cuts=sections12(plan).out.flatMap(row=>[row.lanes[s<0?0:row.lanes.length-1].cut]).filter(Number.isFinite);const curve=[...marks,...cuts].sort((a,b)=>a-b);for(let j=1;j<curve.length;j++){
      const v=curve[j-1],e=curve[j],m=(v+e)/2;
      const x=across?m:s<0?l:r,z=across?(s<0?t:b):m;
      const h=roadLevel(plan,x,z);
      if(h<.01)continue;
      const y=h,y2=h;
      const a=across?[v,y,z]:[x,y,v],c=across?[e,y2,z]:[x,y2,e];
      const u=[a[0],-1,a[2]],k=[c[0],-1,c[2]];
      skirt.tri(a,c,u,0x455266);skirt.tri(c,k,u,0x455266);
      skirt.rod(a,c,.143,0x273648,.143,5);
      lights.rod([a[0],y+.093,a[2]],[c[0],y2+.093,c[2]],.074,s>0?0xffbf7c:0x50d9d8,.074,5)
    }
  }
  skirt.done(root,PLAIN,false);lights.done(root,SHINE,false);
  return meshAt(root,geom,material)
}
function terraceProp(prop,plan,item){
  if(!plan.grade)return;
  const {x,z}=item,d=item.d||1,w=item.w||1;
  prop.position.y+=roadLevel(plan,x,z);
  if(item.k==='van'||item.k==='box'||item.k==='stairRise'||item.k==='stall'){
    if(plan.across){
      const diff=roadLevel(plan,x+w*.5,z)-roadLevel(plan,x-w*.5,z);
      if(Math.abs(diff)<w*.59)prop.rotation.z+=Math.atan2(diff,w)
    }else{
      const diff=roadLevel(plan,x,z-d*.5)-roadLevel(plan,x,z+d*.5);
      if(Math.abs(diff)<d*.59)prop.rotation.x+=Math.atan2(diff,d)
    }
  }
}


// All public facades recede in terraces. Height is fixed for the lifetime
// of a level. The roof is removed only after crossing a real threshold.
function enamel(parent,text,x,y,z,w,h,bg='#793028',fg='#ffebbb',tilt=-.43,vertical=false){
  const tex=texture(vertical?168:512,vertical?512:132,(c,W,H)=>{
    c.fillStyle=bg;c.fillRect(0,0,W,H);
    c.fillStyle='#fff3be26';c.fillRect(0,0,W,H*.42);
    c.strokeStyle=fg;c.lineWidth=3.5;c.strokeRect(6,6,W-12,H-12);
    c.fillStyle=fg;c.font='900 '+(vertical?100:81)+'px "PingFang SC","Microsoft YaHei",sans-serif';
    c.textAlign='center';c.textBaseline='middle';
    if(vertical)for(let i=0;i<text.length;i++)c.fillText(text[i],W/2,(i+.5)*H/text.length,W*.82);
    else c.fillText(text,W*.5,H*.532,W*.886);
    for(let k=0;k<4;k++){
      const a=k%2?W-15:15,b=k>1?H-15:15;
      ellipse(c,a,b,3.2,3.2,fg);
    }
  });tex.anisotropy=3;
  const m=meshAt(parent,unitPlane,new T.MeshBasicMaterial({map:tex}),x,y,z,[tilt,0,0]);
  m.scale.set(w,h,1);return m
}
const cityLit=(c,x=1.5)=>tint(c).clone().multiplyScalar(x);
function streetFront(g,o,plan,lights){
  const b=new Body(),lit=new Body(),{w,d,v,facility:f}=o,hd=d/2,hw=w/2;
  const dawn=plan.style==='dawn',residence=plan.style==='residence',chong=plan.style==='neon'||plan.style==='terrace';
  const high=f==='jinshi',brick=dawn&&!high,night=!dawn&&!residence;
  const jade=0x2c524e,sill=high?0xf2dfcb:brick?0xe4cead:chong?0x985435:0x4f698c;
  const tintWall=high?0xc6a787:brick?[0x995347,0xb67955,0xbc8a6e,0x99513b,0xae9976][v]:residence?0xb4a794:chong?0x783824:0x33506a;
  const roof=brick?0x4b5253:high?0xaa8d72:0x24374b,wood=brick?0x512d28:0x282437;
  const panel=night?[0xf95eaf,0x4ddfed,0x7d87ff,0xff8b4e,0x25ec9c][v]:0xffc677;
  const warm=cityLit(panel,night?1.91:1.16);
  const glaze=brick?0x344947:0x173146;
  const awning=f==='fang'?0xb23922:[0x276e62,0x576990,0x258a95,0x96382d,0x2d686b][v];
  const height=3.55,total=Math.max(1,o.floors||1);
  b.box(0,1.72,0,w,3.44,d,tintWall);
  b.box(0,.29,0,w+.164,.58,d+.14,roof);
  for(const side of [-1,1]){
    b.box(side*(hw-.212),1.92,hd+.061,.452,3.45,.31,sill);
    b.box(side*(DOOR_HALF+.1),1.28,hd+.069,.24,2.56,.258,wood);
    const q=(hw-2.65),cx=side*(2+q/2);
    b.box(cx,1.531,hd+.092,q,1.796,.099,wood);
    b.box(cx,1.53,hd+.154,q-.22,1.48,.05,glaze);
    for(let i=0;i<Math.floor(q);i++){
      const x=cx-q/2+.58+i;
      if((o.id+i+(side===1?2:0))%3===0)lit.box(x,1.583,hd+.194,.87,1.3,.034,warm);
      b.box(x-.52,1.56,hd+.223,.079,1.6,.1,sill)
    }
    b.box(cx,1.794,hd+.24,q,.072,.112,wood);
    b.box(cx,.671,hd+.16,q+.12,.158,.513,sill);
    for(let k=0;k<4;k++)b.box(cx-.93+k*.622,.52,hd+.362,.195,1.02,.087,wood,[0,0,.11]);
    if(brick)b.box(cx,1.48,hd+.474,q*.86,.18,.101,0xc7874a,[0,0,-side*.15]);
    if(chong||f==='fang'){
      const x=side*2.59;
      b.rod([x,3.21,hd+.26],[x,2.34,hd+1.285],.054,wood);
      lit.ov(x,2.16,hd+1.23,.294,.396,.303,cityLit(0xff3f08,2.6));
      for(const h of [1.789,2.5])b.tube(x,h,hd+1.23,.184,.096,0xe9a83f);
      lit.tube(x,1.597,hd+1.23,.044,.31,0xff9d4f);
      lights.push({x:o.x+x,y:2.17,z:o.b+1.37,k:1,r:1.9,room:o})
    }
  }
  b.box(0,1.29,hd+.124,DOOR_HALF*2,2.58,.08,0x0a131b);
  for(const s of [-1,1]){
    b.box(DOOR_HALF*s,1.34,hd+.271,.211,2.71,.252,sill);
    lit.box((DOOR_HALF-.11)*s,1.48,hd+.275,.054,2.46,.082,0xa6ffe3)
  }
  // Projecting strip awnings are separate boards, with real return edges.
  if(brick){
    const n=Math.floor(w/.69),size=(w-.36)/n;
    for(let i=0;i<n;i++){
      const x=size*(i-n/2+.5),c=i%2?0xf2dec1:awning;
      b.box(x,2.898,hd+.731,size+.006,.119,1.363,c,[.35,0,0]);
      b.box(x,2.524,hd+1.344,size,.28,.076,c)
      b.coat("weave").ov(x,2.403,hd+1.34,.49*size,.127,.038,c,0,6);
    }
  }else{
    b.box(0,3.09,hd+.586,w+.26,.298,1.392,roof);
    lit.box(0,3.049,hd+1.292,w-.073,.083,.09,warm);
    if(chong)for(const s of [-1,1]){
      b.rod([s*(hw-.46),3.08,hd+.91],[s*(hw+.48),3.608,hd+.82],.13,roof);
      lit.rod([s*(hw-.46),2.92,hd+1.21],[s*(hw+.48),3.46,hd+1.1],.044,0xffb25c)
    }
  }
  // Set the upper stories into the hillside to keep streets legible.
  // This tower sits against the northern boundary. Keep the 21 storeys
  // fixed in world space and recess the facade slightly above the lobby.
  const setback=high?.24:chong?1.38:.73;
  for(let i=1;i<total;i++){
    const base=height+(i-1)*2.59,deep=Math.max(4,d-setback*i),front=deep-hd,cz=front-deep/2;
    b.box(0,base+1.23,cz,w,2.69,deep,tintWall);
    b.box(0,base+.034,cz,w+.38,.26,deep+.55,sill);
    if(chong){
      b.box(0,base+.268,front+.56,w+.83,.135,2.22,0x263147,[.119,0,0]);
      lit.box(0,base+.142,front+1.69,w+.86,.083,.17,cityLit(0xff952c,2.4));
    }
    const n=Math.max(3,Math.floor(w/2.46));
    for(let k=0;k<n;k++){
      const x=(k+.5-n/2)*(w-1)/n;
      b.box(x,base+1.26,front+.05,1.65,1.79,.182,wood);
      ((i+k+o.id)%3||!night&&!high?b:lit).box(x,base+1.28,front+.156,1.44,1.47,.1,((i+k+o.id)%3||!night&&!high)?glaze:warm);
      b.box(x,base+1.238,front+.216,.083,1.62,.067,sill);
      b.box(x,base+1.587,front+.22,1.453,.07,.068,sill);
      b.box(x,base+.39,front+.157,1.819,.142,.44,sill);
      if(brick&&(i*3+k+o.id)%4===0)sillBox11(b,x,base+.463,front+.382,1.71,o.id*57+k+i,true);
      if(brick){
        for(const s of [-1,1])b.rod([x+s*.87,base+2.045,front+.13],[x,base+2.38,front+.13],.11,sill);
      }else if(k%2===0){
        b.box(x,base+.583,front+.63,2.063,.53,.18,sill);
        b.box(x,base+.818,front+.67,2.143,.123,.26,roof);
        if(high&&i<=6)for(let u=0;u<3;u++)b.ov(x-.47+u*.389,base+.99,front+.497,.278,.184,.199,0x3f7054,0,6)
      }
    }
    for(const s of [-1,1]){
      for(let j=1;j<deep-1;j+=3){
        b.box((hw+.047)*s,base+1.27,-hd+j+1,.127,1.4,1.436,glaze);
        b.box((hw+.049)*s,base+.53,-hd+j+1,.26,.145,1.69,sill)
      }
    }
  }
  const h=height+(total-1)*2.59;
  const depth=Math.max(4,d-setback*(total-1)),back=(-d+depth)/2;
  b.box(0,h,back,w+.52,.256,depth+.75,roof);
  if(brick||chong){
    tileRoof(b,o,h,depth,back,!!chong);
  }else{
    if(high)residentialRoof(b,o,h+.13,back,depth,w);
    else for(let j=0;j<5;j++)b.box(-hw+1.65+2*j,h+.24,back,1.67,.386,1.246,0x6f848f);
  }
  if(chong||high){
    const words=high?'金石华邸':o.name.slice(0,4);
    enamel(g,words,hw-.1,5.53,hd+.724,1.61,5.03,high?'#683324':'#472039',high?'#ffdc83':'#ff83c4',-.327,true)
  }
  o.visualH=h+(high?1.7:1.18);
  const bw=Math.min(w-.9,Math.max(6.1,o.name.length*1.44+1.35));
  const shade=f==='fang'?'#a02113':high?'#5d3020':brick?['#326356','#673830','#34576b','#882c24','#3c615f'][v]:residence?'#714331':['#7d1743','#0c4b5a','#21175c','#551933','#255c55'][v];
  const type=night?['#ffdeb3','#98feff','#efe6ff','#ffc46f','#b3ffdb'][v]:'#ffedc3';
  const y=residence?3.956:3.915;
  b.box(0,y-.17,hd+.65,bw+.28,1.29,.641,0x332525,[-.441,0,0]);
  if(f==='fang')breakfastBoards(g,b,lit,o,bw,y,hd);
  else enamel(g,o.name,0,y,hd+1.189,bw,1.51,shade,type,-.507);
  for(const side of [-1,1])lights.push({x:o.x+side*bw*.47,y:y+.04,z:o.b+1.29,k:night&&v===1?2:1,r:1.28,room:o});
  b.done(g);lit.done(g,SHINE,false);
}

// The roofs stay at a constant size, above the occupied ground storey.
// Ridge, tile seams and shallow battens go into the existing facade batch.
function tileRoof(b,o,y,depth,cz,night){
  const span=depth*.52,angle=Math.atan2(.688,span),pitch=Math.hypot(span,.688),w=o.w;
  const slate=night?0x24303f:[0x485259,0x535353,0x545150,0x5e5150][o.id%4];
  const seam=night?0x344453:0x77706b,lead=night?0x475163:0x8b8176;
  const rows=Math.max(4,Math.round(pitch/1.24));
  for(const s of [-1,1]){
    const z=cz+s*span*.5,rot=[s*angle,0,0];
    b.box(0,y+.551,z,w+.571,.16,pitch+.102,slate,rot);
    for(let j=0;j<=rows;j++){
      const t=j/rows;
      b.box(0,y+.984-.688*t,cz+s*t*span,w+.621,.069,.124,j===rows?lead:seam,rot)
    }
    const n=Math.round(w/.787);
    for(let i=0;i<=n;i++)b.box((i/n-.5)*(w+.362),y+.637,z,i===0||i===n?.178:.045,.052,pitch+.063,i%3===0?seam:0x414449,rot);
    b.box(0,y+.166,cz+s*(span+.069),w+.571,.191,.143,0x38424b);
    if(!night&&s>0){
      // Glazed tile repair patch with a raised border and two panes.
      const x=(o.id%2?.228:-.228)*w;
      b.box(x,y+.732,z,2.347,.124,1.966,seam,rot);
      for(const t of [-1,1])b.box(x+t*.511,y+.806,z+.014,.89,.087,1.689,0x36525b,rot);
      b.box(x,y+.855,z+.013,2.346,.061,.085,lead,rot)
    }
  }
  b.tube(0,y+.978,cz,.143,w+.853,seam,8,.143,[0,0,PI/2])
}


// Hand-modelled details for the two banks. All three layers (opaque,
// lamps and lettering) are owned by the same cutaway as their doorway.
function riverEave(...p){clayEave12(...p)}
function redSilk(b,l,x,y,z,scale=1,orange=false){
  b.tube(x,y+.38*scale,z,.022*scale,.485*scale,0xe0a559,6);
  l.ov(x,y,z,.242*scale,.311*scale,.24*scale,cityLit(orange?0xff640a:0xff2108,2.56),0,7);
  for(const s of [-1,1])b.tube(x,y+s*.282*scale,z,.149*scale,.079*scale,0xf5ad39,6);
  l.tube(x,y-.403*scale,z,.033*scale,.248*scale,0xffac48,5)
}
function hillShop(g,o,plan,lights){
  const {w,d,name,facility}=o,b=new Body(),l=new Body(),hw=w/2,hz=d/2;
  const dark=0x392022,brick=0x79361c,beam=0x995527,iris=0xffcf6a;
  const inn=plan.id==='cliff',promenade=facility==='south1',outer=facility==='south0',post=facility==='lower1';
  const paint=post?0x386c58:inn?0x864323:0xd0b687;
  const roof=post?0x243e36:inn?0x323142:0x35424a;
  const n=promenade?3:outer?2:1;
  b.box(0,1.48,-.22,w,2.96,d-.44,paint);
  b.box(0,.27,-.13,w+.1,.54,d-.26,0x433b38);
  b.box(0,1.37,hz-.021,DOOR_HALF*2,2.74,.157,0x09151d);
  for(const s of [-1,1]){
    b.box(s*(DOOR_HALF+.096),1.48,hz+.065,.197,2.96,.36,dark);
    l.box(s*(DOOR_HALF-.06),1.425,hz+.136,.044,2.64,.054,0xffb04c);
    const width=hw-DOOR_HALF-.49,mid=(hw+DOOR_HALF)/2*s;
    // Street level stalls with lit paper windows, stone feet, crossed braces.
    b.box(mid,1.46,hz-.177,width,1.71,.185,dark);
    for(let j=0;j<4;j++){
      const x=mid+(j-1.5)*(width/4);
      const lit=(j+o.id+Number(s>0))%3>0;
      (lit?l:b).box(x,1.54,hz-.076,width*.208,1.36,.082,lit?cityLit(j%2?0xffbc61:0xf78835,.93):0x214040);
      b.box(x,1.47,hz+.034,.07,1.56,.083,beam)
    }
    b.box(mid,1.87,hz+.077,width,.094,.174,dark);
    b.box(mid,.64,hz+.122,width,.146,.546,brick);
    for(const x of [mid,s*(hw-.34)]){
      b.tube(x,1.61,hz+.28,.131,3.18,dark,7);
      b.box(x,.248,hz+.284,.426,.5,.449,0x887064);
      for(const k of [-1,1])b.rod([x,2.14,hz+.29],[x+k*.741,2.926,hz+.36],.086,beam,.079,5)
    }
    redSilk(b,l,2.55*s,2.19,hz+.815,1.288);
    lights.push({x:o.x+2.55*s,y:2.14,z:o.b+.83,k:1,r:2.41,room:o})
  }
  riverEave(b,l,0,2.89,hz+1.013,w+.73,roof);
  // Each gallery is a real setback, revealing the ridge of the roof below.
  for(let k=0;k<n;k++){
    const base=3.05+2.266*k,front=hz-.538-k*1.35,span=w-.227-k*.37,dep=front+hz;
    b.box(0,base+1.05,front-dep*.5,span,2.309,dep,paint);
    b.box(0,base+.037,front+.369,span+.068,.214,1.012,dark);
    const cells=8,pitch=span/cells;
    for(let j=0;j<cells;j++){
      const x=(j+.5-cells/2)*pitch,bright=(k*7+j+o.id)%5!==1;
      b.box(x,base+1.021,front+.058,pitch-.146,1.637,.114,dark);
      (bright?l:b).box(x,base+1.06,front+.13,pitch-.34,1.39,.065,bright?cityLit(j%4===1?0xffc75b:0xff8922,.91):0x24333d);
      b.box(x,base+1.067,front+.217,.1,1.614,.079,brick);
      b.box(x,base+1.426,front+.231,pitch-.25,.082,.06,dark);
      b.box(x+pitch*.469,base+1.061,front+.47,.142,2.11,.155,brick);
      for(const s of [-1,0,1])b.box(x+s*pitch*.319,base+.411,front+.763,.059,.617,.097,beam);
      if(j===0||j===7)redSilk(b,l,x,base+1.31,front+1.063,.884,j===7)
      riverGallery11(b,x,base,front,pitch,j,k,o.id);
    }
    b.box(0,base+.681,front+.748,span,.092,.133,dark);
    l.box(0,base+.704,front+.82,span,.069,.058,0xff9121);
    for(const h of [-1,1])l.box(span*.446*h,base+1.13,front+.673,.048,1.922,.079,0xff9518)
    l.box(0,base+.078,front+.829,span,.057,.059,iris);
    for(const s of [-1,1]){
      b.box(s*(span/2+.007),base+.184,front-dep/2,.199,.174,dep,brick);
      l.box(s*(span/2+.074),base+1.932,front-dep/2,.074,.067,dep,0xff9019);
      for(let h=1;h<dep-1;h+=2.16){
        b.box(s*(span/2+.126),base+.893,front-h-.22,.064,1.524,1.525,dark);
        if((Math.floor(h)+k)%3!==1)l.box(s*(span/2+.18),base+.856,front-h-.22,.039,1.296,1.128,0xc3682c);
        b.box(s*(span/2+.204),base+.856,front-h-.22,.056,.091,1.226,dark)
      }
    }
    riverEave(b,l,0,base+2,front+1.395,span+1.064,roof)
  }
  const top=3.1+2.266*n,cap=d-.28-n*1.35;
  for(const s of [-1,1]){
    const cornerZ=-hz+cap*.5;
    b.box(0,top+.432,cornerZ+s*cap*.253,w,.18,cap*.523,roof,[s*.132,0,0]);
    for(let j=1;j<=6;j++)b.box(0,top+.984-j*.082,cornerZ+s*cap*j/12,w+.12,.103,.1,0x555463);
    b.rod([s*(hw-.64),top+1.11,cornerZ],[s*(hw+.35),top+1.57,cornerZ],.16,beam,.062,6)
  }
  b.box(0,top+1.087,-hz+cap*.5,w,.19,.29,0x433740);
  const col=post?'#143d30':inn?'#511d12':'#322319',wd=Math.max(name.length*1.22+1.1,5.51);
  b.box(0,3.14,hz+1.009,wd+.194,1.27,.374,dark,[-.52,0,0]);
  enamel(g,name,0,3.201,hz+1.298,wd,1.242,col,'#ffdf8c',-.526);
  // Keep the top row of the gold letters clear of every projecting tile.
  if(promenade||outer){
    const text=promenade?'洪崖洞':'吊脚楼',signZ=hz+.714;
    b.box(0,5.82,signZ,6.38,1.775,.23,0x3b1715,[-.78,0,0]);
    const seal=texture(560,156,(c,W,H)=>{
      c.fillStyle='#300f08';c.fillRect(0,0,W,H);
      for(let i=0;i<7;i++){
        c.fillStyle=i%2?'#ffb33d0e':'#7d391d1a';c.fillRect(0,i*22,W,20)
      }
      c.fillStyle='#ffe292';c.strokeStyle='#cf8641';c.lineWidth=3;
      c.strokeRect(10,10,W-20,H-20);
      for(let j=0;j<4;j++){
        c.save();c.translate(j%2?W-10:10,j>1?H-10:10);c.scale(j%2?-1:1,j>1?-1:1);
        c.beginPath();c.moveTo(0,40);c.lineTo(30,40);c.lineTo(30,14);c.lineTo(14,14);c.lineTo(14,26);c.lineTo(43,26);c.lineTo(43,0);c.stroke();c.restore()
      }
      c.textAlign='center';c.textBaseline='middle';c.shadowColor='#ff7400';c.shadowBlur=12;
      c.font='bold 119px "Kaiti SC","STKaiti","KaiTi",serif';
      for(let j=0;j<3;j++)c.fillText(text[j],W*.5+(j-1)*142,81)
    });
    const plaque=meshAt(g,unitPlane,new T.MeshBasicMaterial({map:seal}),0,5.99,signZ+.247,[-.78,0,0]);plaque.scale.set(6.22,1.732,1);
    for(const s of [-1,1]){
      const x=s*(hw-.49);
      for(let j=0;j<=3;j++){
        const y=3.56+j*1.168;
        redSilk(b,l,x,y,signZ+.364,1.31,j%2===0);
        lights.push({x:o.x+x,y,z:o.z+signZ+.661,k:j%2?0:1,r:1.47,room:o})
      }
    }
  }else if(!inn&&!post)enamel(g,'开 埠  ·  南 岸',0,top+.721,-.22,6.946,1.32,'#403328','#ffe3b5',-1.457);
  o.visualH=top+1.226;
  b.done(g);l.done(g,SHINE,false)
}


// Four sail-shaped piers carry an elliptic, ribbed sky conservatory.
// The foyer and platform still share one physical entrance on the square.
function crystalFront(g,o,lights){
  const b=new Body(),l=new Body(),dark=0x152834,blue=0x265777,ivory=0xf7e7c9;
  const white=cityLit(0xace4ff,1.7),gold=cityLit(0xffbe64,1.48),hd=o.d/2,w=o.w,hw=w*.5;
  b.box(0,1.21,-.08,w,2.42,o.d-.16,0x365266);
  b.box(0,1.24,hd-.04,w,2.22,.088,dark);
  for(const s of [-1,1]){
    const wx=s*(hw+1.82)*.5;
    b.box(wx,1.29,hd+.015,hw-1.82,2.07,.069,blue);
    for(let i=0;i<6;i++){
      const x=s*(1.78+i*(hw-1.893)/5);
      b.box(x,1.238,hd+.087,.13,2.432,.132,0x9eabae);
      if(i!==4)l.box(x-.416*s,.884,hd+.082,.631,1.556,.059,i%3===0?0xa9824d:0x4c7591)
    }
    b.box(s*1.72,1.264,hd+.317,.35,2.58,.66,ivory);
    l.box(s*1.494,1.38,hd+.413,.118,2.27,.102,gold);
    lights.push({x:o.x+s*1.61,y:1.58,z:o.b+.52,k:2,r:2.62,room:o})
  }
  // Streamlined lower decks wrap around the tower bases.
  for(let j=0;j<=2;j++){
    const y=2.407+j*.314,off=hd+.652-j*.273;
    b.box(0,y,-.76-.15*j,w+.25-j*.09,.281,o.d-1.37-.11*j,0x637d90);
    for(let i=0;i<12;i++){
      const x1=-hw+w*i/12,x2=-hw+w*(i+1)/12,m=(x1+x2)/2;
      const z=off-.017*m*m;
      b.box(m,y,z-1.121,w/12+.231,.302,2.427,0x97a5a8,[0,m*.033,0]);
      l.rod([x1,y+.064,off-.017*x1*x1+.122],[x2,y+.064,off-.017*x2*x2+.122],.054,j===0?gold:white,.054,5)
    }
  }
  enamel(g,'重 庆 来 福 士',0,2.845,hd+1.102,7.191,1.17,'#162740','#b4f1ff',-.802);
  for(let i=0;i<4;i++){
    const x=(i-1.5)*4.282,step=Math.abs(x)*.075;
    for(let j=0;j<2;j++){
      const top=j?11.53-(i===1||i===2?0:1.628):7.54;
      const width=3.27,base=3.116,z0=(j?-4.58:3.374)-step;
      const f=h=>z0+(j?-.009:.039)*(h-3)*(h-3);
      for(let k=0;k<6;k++){
        const y=base+(top-base)*k/6,y2=base+(top-base)*(k+1)/6;
        const c=k%2?0x254667:0x265373;
        b.box(x,(y+y2)/2,(f(y)+f(y2))/2-.94,width,y2-y+.076,2.8,c,[Math.atan2(f(y2)-f(y),y2-y),0,0]);
        l.box(x,y2,f(y2)+.484,width,.047,.097,k===5?white:0x568692);
        for(let v=0;v<3;v++)if((v*2+k+j+i)%4<2)l.box(x+.96*(v-1),y+.282,f(y+.282)+.528,.77,.295,.084,v===1?0xf3b158:0x78bdcd)
      }
      for(const s of [-1,1]){
        for(let k=0;k<3;k++){
          const u=base+k*(top-base)/3,v=u+(top-base)/3,a=x+s*(width/2-.063);
          l.rod([a,u,f(u)+.571],[a,v,f(v)+.571],.068,white,.068,5);
          b.rod([a,u,f(u)+.038],[a,v,f(v)+.038],.143,ivory,.143,5)
        }
      }
      b.box(x,top+.087,f(top)-.76,3.45,.295,3.24,0x78979c,[.126,0,0]);
      l.box(x,top+.19,f(top)+.89,3.43,.106,.151,gold)
    }
  }
  // Segmented blue glass with a continuous silver frame, overhanging ends.
  const pt=(x,a)=>[x,7.102+Math.sin(a)*1.238,5.76-.015*x*x+Math.cos(a)*1.354];
  for(let k=0;k<24;k++){
    const x=(k-12)*.8,xx=x+.8;
    for(let m=0;m<10;m++){
      const a=m*Math.PI/5,c=(m+1)*Math.PI/5;
      const u=pt(x,a),v=pt(xx,a),p=pt(x,c),q=pt(xx,c);
      const tint=m===0?0x64a8c4:m<4?0x548ca2:0x285875;
      l.quad(u,v,q,p,k%5===0?0x39719a:tint);
      if(k%2===0)b.rod(u,p,.063,ivory,.063,5);
      if(m===0||m===2||m===5||m===8)l.rod(u,v,.057,m===8?gold:white,.057,5)
    }
  }
  for(const s of [-1,1]){
    const a=9.59*s;
    for(let m=0;m<10;m++){
      const u=pt(a,m*Math.PI/5),v=pt(a,(m+1)*Math.PI/5);
      b.tri([a,7.102,5.76-.015*a*a],u,v,dark);l.rod(u,v,.082,white,.082,5)
    }
  }
  o.visualH=12.3;
  b.done(g);l.done(g,SHINE,false)
}

function danziGate(root,q,lights){
  const g=group(root,q.x,0,q.z),b=new Body(),l=new Body();
  const rock=0xa39176,cap=0xe3c99d,chestnut=0x67361f;
  const old=q.k==='centenary';
  for(const s of [-1,1]){
    for(const i of [0,1]){
      const x=s*(i?4.751:2.668),h=i?3.416:4.55;
      b.box(x,h/2,0,.431,h,.595,old?rock:chestnut);
      for(let j=0;j<3;j++)b.box(x,.12+j*.215,0,.96-.132*j,.26,1.11-.088*j,rock);
      b.box(x,h-.245,0,.728,.142,.851,cap);
      b.box(x,h-.439,0,.6,.224,.632,0x614138)
    }
    b.box(s*3.736,3.146,0,2.421,.432,.536,rock);
    for(const f of [-1,1])b.rod([s*(3.74+f*.969),2.201,0],[s*3.74,3.131,0],.097,cap,.09,5);
    riverEave(b,l,s*3.758,3.478,.621,2.989);
    redSilk(b,l,s*3.722,2.416,.256,1.152);
    b.rod([s*2.628,3.057,.002],[s*1.422,4.236,.001],.113,chestnut);
    lights.push({x:q.x+s*3.76,z:q.z+.351,y:2.521,r:1.746,k:1})
  }
  b.box(0,4.181,0,5.923,.892,.623,cap);
  b.box(0,3.674,0,5.738,.166,.76,chestnut);
  riverEave(b,l,0,4.721,.829,6.733);
  // The plaque is fixed to the outer face of the beam, below the eave.
  enamel(g,q.name,0,4.038,.854,old?3.71:4.78,1.188,old?'#423c2e':'#442311','#ffe49c',-.604);
  b.done(g);l.done(g,SHINE,false);
  return g
}


// A single shuttle-shaped steel tower. The carriageway and rail deck are
// visible over the water at the upstream end of the wharf. The moving
// boat uses a separate bank-side span, with clear space over both sticks.
function bridgeSpan(g,full){
  const b=new Body(),l=new Body(),steel=0xb92f17,verm=cityLit(0xff3b0f,1.56),ash=0x374051,light=0xffb050;
  const lo=full?-4.55:-15.66,hi=full?24:2.29,y=full?3.16:1.12,pier=full?5.4:-1.15;
  const width=full?4.28:3.38,r=width*.5;
  b.box(0,y,(lo+hi)/2,width,.331,hi-lo,ash);
  b.box(0,y-1.346,(lo+hi)/2,width-.531,.257,hi-lo,0x353343);
  for(const s of [-1,1]){
    const x=s*r,fr=full?1:.82;
    b.box(x,y-.116,(lo+hi)/2,.136,.42,hi-lo,steel);
    l.box(x,y+.207,(lo+hi)/2,.14,.085,hi-lo,light);
    l.box(x*.947,y-1.28,(lo+hi)/2,.136,.129,hi-lo,verm);
    const n=Math.ceil((hi-lo)/1.47);
    for(let i=0;i<n;i++){
      const z=lerp(lo,hi,i/n),h=lerp(lo,hi,(i+1)/n);
      b.rod([x,y-.196,z],[x*.939,y-1.256,(z+h)/2],.106,steel,.097,5);
      b.rod([x*.939,y-1.256,(z+h)/2],[x,y-.196,h],.106,steel,.097,5);
      if(i%2===0){
        b.tube(x,y+.431,z,.038,.736,ash,5);
        l.ov(x,y+.829,z,.082,.086,.082,0xffdc79,0,5);
        l.box(x*.141,y+.189,z,.09,.027,.998,0xffb987)
      }
    }
    const ribs=[[.696,-.84],[r+.787,y+.383],[r+.869,y+2.289],[r+.043,y+4.999],[.139,y+9.31]];
    for(let j=1;j<ribs.length;j++){
      const [a,u]=ribs[j-1],[aa,v]=ribs[j];
      const v1=[s*a,fr*u,pier],v2=[s*aa,fr*v,pier];
      b.rod(v1,v2,.426,steel,.372,7);
      l.rod([v1[0],v1[1],pier+.39],[v2[0],v2[1],pier+.352],.092,verm,.092,6);
      l.rod([v1[0]+s*.376,v1[1],pier],[v2[0]+s*.367,v2[1],pier],.086,light,.068,5)
    }
    if(full)for(let j=0;j<5;j++){
      const a=.196+j*.15,y1=y+9.031-j*.453;
      for(const m of [-1,1]){
        const z=m<0?-4.56+1.596*j:23.48-j*3.27;
        l.rod([s*a,y1,pier],[s*.09,y+.267,z],.038,m===1?0xff923c:0xffd286,.03,4)
      }
    }
  }
  b.tube(0,-.52,pier,1.64,1.53,0x3e4852,10);
  b.box(0,y+.037,pier,width+.725,.555,.88,steel);
  l.box(0,y+.131,pier+.462,width+.791,.122,.099,verm);
  l.ov(0,(y+9.403)*(full?1:.82),pier,.133,.179,.144,0xff2222,0,6);
  b.done(g);l.done(g,SHINE,false);
  if(full){
    const foot=new Body(),rim=new Body();
    foot.box(0,1.241,lo+.441,width+.47,3.556,1.31,0x485667);
    foot.box(0,2.806,lo+.409,width+.72,.542,1.774,0x2e3c55);
    for(const s of [-1,1]){
      foot.box(s*(r-.056),1.439,lo+.115,.496,3.786,.838,0x88392d);
      rim.box(s*(r-.057),1.56,lo-.382,.152,3.291,.11,0xff8539)
    }
    foot.done(g);rim.done(g,SHINE,false)
  }
  if(full)enamel(g,'千厮门大桥',0,y+.582,lo+2.94,3.79,1.114,'#104333','#ffecce',-1.53)
}
function qiansimen(root,plan){
  if(plan.id==='cliff'){
    const g=group(root,33.62,0,111.43);g.rotation.y=.244;
    bridgeSpan(g,true);return null
  }
  if(plan.id!=='river'&&plan.id!=='rapids')return null;
  const g=group(root,0,0,54.73);
  g.rotation.y=.243;
  bridgeSpan(g,false);
  // The near portion is cut away over the bridge of the boat. A faint
  // overlay and projected shadow preserve continuity without hiding swimmers.
  const span=new Body();
  span.box(0,3.46,12.7,3.341,.137,16.154,0x08131d);
  for(const s of [-1,1]){
    span.box(s*1.631,3.558,12.703,.105,.092,16.16,0xeb8233);
    for(let i=0;i<10;i++)span.box(s*.29,3.566,5.345+i*1.625,.08,.082,.94,0xffdc79)
  }
  span.done(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,opacity:.118}),false);
  const shadow=meshAt(g,unitPlane,new T.MeshBasicMaterial({color:0x071127,transparent:true,opacity:.235,depthWrite:false}),0,.071,9.6,[-Math.PI/2,0,0]);
  shadow.scale.set(4.446,14.76,1);
  return mission=>{
    const delta=(plan.id==='river'?117:27)-mission.city.boat.miles;
    g.visible=Math.abs(delta)<40;
    if(g.visible)g.position.x=plan.x+delta
  }
}


// One floor of the apartment block. Its front doors and the interior
// walls are made from the same plan as the navigation cells.
function apartmentFront(parent,o,lamps){
  const b=new Body(),l=new Body(),w=o.w,d=o.d/2,home=o.home;
  const ink=0x273038,paint=0xebe3ce,wood=home?0x752e1d:0x543627,edge=0xc09356;
  b.box(0,1.59,0,w,3.18,o.d,paint);
  b.box(0,3.17,0,w,.21,o.d,0x363d47);
  b.box(0,3.24,-.08,w-.28,.1,o.d-.44,0x252834);
  b.box(0,.15,d,w,.3,.08,0x51444a);
  for(const s of [-1,1]){
    b.box(s*(w*.25+.67),1.53,d+.023,w*.5-1.4,2.48,.06,paint);
    b.box(s*1.222,1.35,d+.035,.129,2.73,.29,ink);
    b.box(s*1.165,1.35,d+.124,.069,2.73,.134,edge);
  }
  b.box(0,1.364,d+.082,2.31,2.728,.106,wood);
  b.box(0,2.72,d+.073,2.638,.158,.288,ink);
  b.box(0,2.897,d+.12,1.103,.172,.292,0x533d33);
  l.box(0,2.858,d+.195,.881,.122,.215,home?0xffb967:0x8ebdc9);
  for(const y of [.72,1.97]){
    b.box(0,y,d+.163,1.97,1.09,.068,mix(wood,0xffae55,.172));
    b.box(0,y,d+.209,1.83,.947,.061,wood)
  }
  b.box(-.808,1.31,d+.242,.147,.567,.16,ink);
  b.box(-.672,1.34,d+.34,.34,.085,.103,edge);
  b.box(-1.663,1.463,d+.108,.238,.357,.084,ink);
  l.box(-1.663,1.567,d+.16,.125,.037,.015,0xb4ffc7);
  if(home){
    const fu=enamel(parent,'福',.089,2.017,d+.266,.85,.84,'#ae251c','#ffcb70',-.09);
    fu.rotateZ(.11);
    for(const s of [-1,1]){
      b.box(s*1.261,1.538,d+.23,.206,2.25,.035,0xb1251a);
      for(let j=0;j<6;j++)b.box(s*1.255,.672+j*.336,d+.253,.104,.131,.014,0xf5a44d,.13)
    }
    b.box(1.98,.372,d+.46,1.06,.735,.772,0xae441a,0,.061);
    b.box(1.98,.74,d+.46,1.104,.107,.789,0xffbd3f);
    b.torus(1.98,.779,d+.486,.242,.038,ink);
    b.box(1.952,.471,d+.85,.66,.296,.02,paint,-.12);
  }else{
    b.box(2.03,.37,d+.309,.95,.74,.58,0x956746);
    b.box(2.03,.77,d+.309,1.02,.071,.61,0xe7c292);
    b.box(2.03,.394,d+.612,.86,.043,.024,wood);
    for(const s of [-1,1])b.ov(-1.78+s*.16,.13,d+.324,.143,.129,.328,0x466076,-.13)
  }
  hallHome11(parent,b,l,o,d);
  lamps.push({x:o.x,z:o.b+.5,y:2.78,r:1.25,k:1,room:o});
  b.done(parent);l.done(parent,SHINE,false)
}
function apartmentInterior(o,parent,plan){
  const room=group(parent),b=new Body(),lit=new Body(),unit=o.home,hd=o.d/2;
  const wood=0x523428,light=0xd1ae79,ink=0x262630,cream=0xebe0cd;
  const R=seeded(422);
  const apron=texture(640,568,(c,w,h)=>{
    for(let i=-1;i<18;i++){
      for(let j=-1;j<5;j++){
        let x=j*168+72*(i%2),y=i*34;
        c.fillStyle='#422c21';c.fillRect(x,y,168,34);
        c.fillStyle=['#826249','#936f52','#786052','#8f715b','#6c5143'][Math.floor(R()*5)];
        c.fillRect(x+1,y+1,166,32);
        for(let a=0;a<14;a++){c.fillStyle=R()>.5?'#efc98f25':'#2d121029';c.fillRect(x+R()*71,y+R()*33,R()*83+6,1)}
      }
    }
    const s=c.createRadialGradient(330,229,76,320,299,395);
    s.addColorStop(0,'#ffc4823e');s.addColorStop(1,'#2110269d');c.fillStyle=s;c.fillRect(0,0,w,h)
  });
  floorPatch(room,0,0,o.w,o.d,.016,new T.MeshLambertMaterial({map:apron})).receiveShadow=true;
  const plant=(x,y,z)=>{
    b.tube(x,y+.24,z,.277,.48,0x9bc2ad,12,.362);
    b.tube(x,y+.488,z,.319,.022,wood);
    for(let i=0;i<8;i++){
      const a=i*2.4;
      b.ov(x+.214*Math.cos(a),y+.863+.087*Math.sin(i),z+.214*Math.sin(a),.158,.51,.091,i%2?0x478749:0x315f38,[.39*Math.sin(a),-a,.5*Math.cos(a)],9)
    }
  };
  for(const a of o.parts){
    const x=a.x-o.x,z=a.z-o.z,w=a.w,d=a.d;
    if(['front','side','back','partition'].includes(a.detail)){
      const h=a.detail==='back'?3.24:a.detail==='side'?1.027:a.detail==='front'?.369:.971;
      b.box(x,h*.5,z,w,h,d,cream);b.box(x,h,z,w+.054,.105,d+.054,0x77716b);
      b.box(x,.156,z,w+.048,.312,d+.048,wood);
      b.box(x,.298,z,w+.056,.039,d+.056,light)
    }else if(a.detail==='cupboard'||a.detail==='shoeRack'||a.detail==='screen'||a.detail==='desk'){
      b.box(x,a.h*.5,z,w,a.h,d,wood,0,.048);
      for(let j=0;j<3;j++)b.box(x,a.h*(.28+j*.31),z,w+.046,.038,d+.041,light);
      if(a.detail==='screen'){
        b.box(x,1.652,z,.192,1.31,3.04,ink);
        lit.box(x+.101,1.655,z,.008,1.204,2.859,0x254257);
      }
      if(a.detail==='shoeRack'){
        b.box(x,1.555,z-.54,.59,.45,1.07,0x523c37,0,.086);
        b.box(x,1.836,z-.54,.632,.123,1.11,0xb08a59);
        for(let i=0;i<4;i++)b.box(x,1.377+.06*i,z+.52,.55,.053,.756,i%2?0xddac88:0xf1d9c7,i*.05)
      }
    }else if(a.detail==='bed'){
      b.box(x,.334,z,w,.615,d,wood);
      b.box(x,.724,z,w,.234,d,cream,0,.116);
      b.box(x,.979,z-1.07,w-.2,.242,.68,light,0,.105);
      b.box(x,.892,z+.596,w,.16,d*.53,0x629a99,0,.065)
    }
  }
  // The sofa's floral bolsters, folded plaid throw, scattered cushions
  // and ceramic planter follow the supplied living-room reference.
  if(unit){
    const flower=(x,y,z,side,seed)=>{
      const a=side?-PI/2:0;
      for(let j=0;j<5;j++){
        const t=j*TAU/5+seed,k=.142*Math.cos(t),u=.124*Math.sin(t);
        b.ov(x+(side?0:k),y+u,z+(side?k:0),.068,.139,.023,j%2?0xf7ae3e:0xc97b29,[0,a,t-1.57],6)
      }
      b.ov(x,y,z,.066,.073,.061,0xffc875,0,7)
    };
    b.box(.12,.279,-3.403,6.64,.523,1.48,wood,0,.124);
    b.box(2.886,.29,-1.379,1.367,.543,3.536,wood,0,.094);
    for(let k=0;k<4;k++){
      const x=-2.48+k*1.656;
      b.box(x,.587,-3.242,1.65,.442,1.281,0xb29c8d,0,.124);
      b.box(x,1.065,-3.905,1.652,1.076,.557,0x84461e,[-.136,0,0],.155);
      for(let j=0;j<3;j++)flower(x+(j-1)*.512,1.12+.114*((j+k)%2),-3.594,false,k+.18*j);
    }
    for(let k=0;k<2;k++){
      const z=-2.273+k*1.56;
      b.box(2.91,.59,z,1.388,.433,1.594,0xb7a398,0,.12);
      b.box(3.39,1.09,z,.532,1.109,1.589,0x7b431d,0,.137);
      for(let j=0;j<3;j++)flower(3.096,1.076+.114*(j%2),z+(j-1)*.462,true,k+.27*j)
    }
    for(const [x,z,c,a] of [[-2.54,-3.28,0xdbc196,.1],[-1.56,-3.26,0x272b39,-.1],[.74,-3.21,0xe9bd85,.13]])b.box(x,1.009,z,1.142,.401,.949,c,[.48,a,.225],.139);
    b.box(2.74,.85,-.992,1.457,.19,1.253,0xc6a6aa,.131,.072);
    for(let i=0;i<6;i++){
      b.box(2.223+i*.205,.956,-.97,.073,.026,1.164,i%2?0xd6beb5:0x754955,.065);
      b.box(2.735,.957,-1.48+i*.21,1.312,.026,.065,i%2?0xe7d6c5:0x83575b,.091)
    }
    for(let i=0;i<4;i++)b.ov(2.828+Math.sin(i)*.118,1.032+.115*i,-1.201-.161*i,.713,.16,.451,0xf3aba9,[.063*i,.1,.091*i],12);
    b.box(4.041,.528,-3.39,1.014,1.047,1.32,wood);
    plant(4.01,1.058,-3.474);
    b.box(.27,.285,-.88,2.62,.49,1.144,0x503027,0,.052);
    b.box(.27,.535,-.88,2.737,.087,1.248,0x97674b,0,.025);
    for(let i=0;i<2;i++){
      const x=-.46+i*.615;
      b.tube(x,.716,-.876,.146,.26,cream,13,.249);
      b.tube(x,.856,-.876,.22,.012,i?0x88411c:0xeacc8c);
      for(let j=0;j<2;j++)b.box(x+.015+j*.083,.88,-.834,.028,.027,.687,wood,.42);
    }
    b.box(1.026,.615,-.836,.719,.063,.863,0x31555e,-.135);
    b.box(1.046,.651,-.836,.55,.011,.686,cream,-.135);
    for(let j=0;j<5;j++)b.ov(.854+j*.103,.683,-.856+.01*j,.041,.023,.064,wood,0,6);
    b.box(-.34,2.533,-4.184,3.965,1.122,.124,wood);
    b.box(-.34,2.533,-4.112,3.742,.976,.057,0xe0c693);
    for(let i=0;i<15;i++)b.rock(-1.932+i*.213,2.352,-4.071,.244,.112+.172*R(),.035,i%3===0?0x43746e:0x597f79,i);
    b.tube(2.489,2.034,-4.063,.287,.081,0x5c5b55,14,.29,[PI/2,0,0]);
    lit.rod([2.489,2.033,-4.014],[2.47,2.194,-4.014],.018,0xfbe3ac);
    b.box(-2.02,.541,2.718,1.32,1.026,.67,0x78513d);
  }else plant(3.216,0,2.01);
  b.done(room);if(lit.pos.length)lit.done(room,SHINE,false);return room
}


function landingPieces(root,q){
  const g=group(root,q.x,0,q.z),b=new Body(),l=new Body(),steel=0x767f89,dark=0x293140;
  if(q.k==='mat'){
    b.box(0,.039,0,2.42,.067,.986,0xa43122);
    enamel(g,'出入平安',0,.079,0,2.144,.788,'#a23121','#ffdb8e',-PI/2);
    for(const u of [-1,1]){
      b.ov(-1.83+u*.14,.122,.062,.12,.127,.325,0x325878,-.071);
      b.box(-1.83+u*.14,.179,.17,.18,.163,.241,0x6c9db4,-.071,.04)
    }
  }else if(q.k==='album'){
    b.box(0,.684,0,.914,.076,.622,0x2d596b,-.084);
    for(const s of [-1,1]){
      b.box(s*.204,.735,0,.402,.046,.516,0xfdf2c2,-.084);
      b.box(s*.204,.764,0,.363,.015,.32,0x577f94,-.084)
    }
  }else if(q.k==='panel'){
    b.box(0,.792,0,.408,1.58,1.13,steel);
    b.box(-.081,1.043,.553,.449,.487,.18,dark);
    l.box(-.081,1.145,.656,.31,.054,.048,0xed9771);
    enamel(g,q.name,-.635,1.784,.318,1.734,.666,'#375760','#ffedbe',-.83)
  }else{
    const c=q.v?0x417368:0x778991;
    b.box(0,.456,-.109,4.72,.908,.31,dark);
    for(const s of [-1,1]){
      b.box(s*.939,.51,-.269,1.842,.913,.18,c,0,.063);
      l.box(s*1.939,.524,-.271,.045,.914,.054,q.v?0x82ffb3:0xffbc6e);
      for(let i=0;i<4;i++)b.box(s*1.226,.041,-.84-i*.34,2.402,.036,.152,i%2?0xbda693:steel)
    }
    enamel(g,q.name,0,.987,-.215,3.62,1.133,q.v?'#0f6557':'#162837',q.v?'#baffca':'#ffd570',-1.33)
  }
  b.done(g);if(l.pos.length)l.done(g,SHINE,false);return g
}
// Street elevations use deterministic choices so the same household can
// be recognised on a return trip. All parts are attached to the shop cut.
function sillBox11(b,x,y,z,span,seed,flowers=false){
 const pots=[0x953f2c,0x92684b,0x867965,0x398474],greens=[0x1f583c,0x326840,0x719542,0x638849],r=seeded(seed+8763);
 const n=Math.max(1,Math.floor(span/.417));
 b.coat('iron').box(x,y-.03,z,span,.07,.309,0x3f514b);
 for(let j=0;j<n;j++){
   const u=x+span*((j+.53)/n-.5),h=.18+.15*r();
   b.coat('china').tube(u,y+.11,z,.109,.223,pots[(seed+j)%4],7,.157);
   b.coat('masonry').tube(u,y+.222,z,.134,.02,0x452a28,7);
   spray11(b,u,y+.21,z,h+.146,.247+r()*.172,r,greens,9);
   if(flowers&&j%2===0)for(let k=0;k<4;k++){
     const p=u+.13*Math.cos(k*2.47),t=z+.19*Math.sin(k*2.47),top=y+h+.252+k*.026;
     b.rod([u,y+.201,z],[p,top,t],.011,0x52834e,.008,4)
      .rock(p,top,t,.06,.054,.069,k===0?0xd58b40:0xd45461)
   }
 }
}
function oldStreet11(b,o,face,x,y,w,i){
 const seed=(o.id*11+i*7+o.v*17)>>>0;
 if(seed%3===2){
   sillBox11(b,x,y+.115,face+.407,w+.02,seed,true);
   return
 }
 if(seed%4===1||seed%5===0){
   const n=4+seed%6,len=w+.101;
   for(let k=0;k<n;k++){
     const h=y+1.156-k*.091;
     b.coat('timber').box(x,h,face+.384,len,.08,.042,k%2?0xc8a560:0xab7c45,[.18,0,0])
   }
   const end=y+1.172-n*.091;
   b.coat('timber').rod([x-len*.52,end,face+.411],[x+len*.52,end,face+.411],.053,0x896539,.053,6);
   for(const side of [-1,1])b.rod([x+side*w*.403,end,face+.421],[x+side*w*.403,y+1.186,face+.421],.012,0x664729,.012,5);
   return
 }
 // Twinned elongated brackets and a small wrought-iron balcony.
 const ink=0x2c4d4b,L=w+.112;
 for(const s of [-1,1]){
   const u=x+L*.468*s;
   b.rod([u,y-.248,face+.269],[u,y-.053,face+.635],.034,ink,.021,5)
    .rod([u,y,face+.574],[u,y+.471,face+.574],.029,ink,.029,5);
 }
 for(let j=0;j<4;j++)b.torus(x+L*(j-1.5)*.237,y+.256,face+.577,.147,.018,ink,0,8);
 b.box(x,y-.019,face+.464,L,.074,.37,0xc5976c)
  .box(x,y+.48,face+.579,L,.074,.059,ink);
}
function household11(b,l,o,x,y,z,i,j,n){
 const seed=(o.id*163+i*317+j*71)>>>0,k=seed%9,rail=0x405269;
 const p=seeded(seed),sill=y-.816,edge=z+.83;
 const panes=[0x385d65,0x608796,0x233f53,0x57676e];
 const shades=[0x316b7b,0x557692,0xb7653a,0x456454];
 const glass=panes[seed%4],lit=k===0||k===5;
 const c=shades[(i*7+j*3+o.id)%4];
 for(const s of [-1,1]){
   const u=x+s*.427,bright=lit&&(s===1||k===0);
   (bright?l:b).coat('glazing').box(u,y+.028,z+.178,.775,1.422,.042,bright?k===0?0xffc485:0xf0da9d:glass);
   b.coat('alloy').box(u,y+.388,z+.239,.823,.036,.048,0xbcc9ca)
 }
 if(i===0||i===n-1){
   const side=i===0?-1:1,d=x+side*1.095;
   b.coat('iron').tube(d,y-.043,z+.212,.053,2.568,0x728383,6);
   for(const h of [-.877,.83])b.tube(d,y+h,z+.212,.075,.047,rail,6)
 }
 if(k===1||k===2||k===6){
   // Cantilever brackets, drip edge, angled struts, drain hose and
   // louvres give the whole air-conditioning unit a readable thickness.
   const cx=x-.261;
   for(const s of [-1,1]){
     const u=cx+s*.326;
     b.box(u,sill-.113,z+.498,.065,.058,.683,rail)
      .rod([u,sill-.421,z+.131],[u,sill-.146,z+.708],.028,rail,.027,5)
   }
   b.coat('paint').box(cx,sill+.21,z+.5,.978,.582,.539,0xcad1bf);
   b.coat('iron').tube(cx-.139,sill+.201,z+.784,.219,.022,0x374b50,12,.219,[PI/2,0,0]);
   for(let k=0;k<6;k++)b.box(cx-.139,sill+.026+k*.072,z+.802,.412,.028,.035,0xbac3b6);
   b.box(cx+.307,sill+.33,z+.78,.185,.086,.031,0x4c7b97);
   b.rod([cx-.488,sill+.11,z+.48],[cx-.73,sill+.122,z+.269],.037,0xb3baa8,.037,5)
    .rod([cx-.73,sill+.122,z+.269],[cx-.734,sill+.73,z+.119],.038,0xb3baa8,.038,5);
 }else{
   b.coat('masonry').box(x,sill,z+.477,2.08,.101,.737,0xcaaf91);
   for(const h of [sill+.076,sill+.614])b.box(x,h,edge,2.071,.05,.059,rail);
   for(let k=0;k<8;k++)b.box(x+(k-3.5)*.28,sill+.326,edge,.031,.556,.036,rail);
   if(k===3||k===7||k===5)sillBox11(b,x,sill+.061,z+.54,1.632,seed,k===7);
   if(k===0||k===4){
     const rope=z+.773;
     b.rod([x-1.016,y+.632,rope],[x+1.016,y+.616,rope],.012,rail,.013,4);
     for(let h=0;h<3;h++){
       const t=x+(h-1)*.47,H=.48+.29*p(),tint=[0xc4b172,0x8eb6bf,0xe1e1ce,0xb36851][(seed+h)%4];
       b.coat('weave').box(t,y+.606-H*.5,rope+.043,.42,H,.056,tint,[-.106,.024,.017])
        .coat('weave').box(t,y+.683-H,rope+.069,.403,.04,.062,c);
       for(const side of [-1,1])b.box(t+side*.148,y+.622,rope+.038,.034,.083,.04,0x82523a)
     }
   }
 }
 if(seed%3===1){
   for(const s of [-1,1])b.rod([x+s*.946,y+.506,z+.112],[x+s*.946,y+.748,z+.827],.023,rail,.02,5);
   b.coat('weave').box(x,y+.866,z+.535,2.145,.082,.917,c,[.242,0,0]);
   b.box(x,y+.732,z+.982,2.145,.101,.072,0xe3d2ab)
 }
}
function riverGallery11(b,x,y,z,pitch,j,level,seed){
 const n=(seed*119+j*83+level*41)>>>0;
 if(n%4===1&&pitch>1.24){
   sillBox11(b,x,y+.149,z+.571,pitch*.668,n,true);
 }else if(n%4===0){
   const w=pitch-.324,sh=0x633524;
   for(const k of [-1,1]){
     const u=x+w*.297*k;
     for(const t of [-1,1])b.box(u+.078*t,y+1.031,z+.28,.036,.756,.053,sh);
     b.box(u,y+.788,z+.277,.378,.034,.041,sh)
   }
 }else if(n%4===2){
   for(let k=-2;k<=2;k++)b.coat('timber').box(x,y+1.645-.077*k,z+.327,pitch*.778,.061,.064,k%2?0xa88656:0xcb9963,[.047,0,0]);
 }
}


// New features sit on the closed side of the threshold. The sentry's
// field of fire and the existing playable approach on the ramp stay open.
function schoolLife11(parent,b,l,o,sx,sz){
 const rail=0x274754,metal=0x8c9896,gold=0xc89d4e,board=0x962e26,stone=0x242638;
 for(let n=0;n<4;n++){
   const y=1.895+1.982*n;
   for(let i=0;i<4;i++){
     const x=.63+i*2.044;
     b.box(x,y+.08,.663,.831,1.551,.073,0x2e6059)
      .box(x,y+.34,.705,.603,.611,.047,0x23485b)
      .box(x+.289,y-.011,.762,.127,.047,.065,gold);
     if((n*3+i)%5!==2){
       b.box(x,y+.782,.771,1.115,.053,.198,rail);
       l.box(x,y+.76,.861,.927,.041,.051,(n+i)%3?0xffd695:0xa6e5f7)
     }
     for(const s of [-1,1])b.box(x+s*.517,y-.202,1.086,.034,.287,.033,metal)
   }
   const u=-6.125+1.659*((n*3+2)%4);
   l.box(u,y+.367,.653,1.26,.135,.051,n===0?0xf4e9b0:0x80acbc)
 }
 // A notice case with several pinned notices and a protective eyebrow.
 const x=-2.792,y=2.128,z=1.328;
 b.coat('iron').box(x,y,z,2.433,1.354,.172,rail)
  .box(x,y,z+.098,2.258,1.204,.052,0x29605e)
  .box(x,y+.731,z+.105,2.61,.111,.732,0x316155,[.143,0,0]);
 for(const k of [-1,1])b.tube(x+k,1.161,z,.035,.716,metal,6);
 for(let j=-1;j<=1;j++){
   const u=x+j*.703;
   b.coat('paper').box(u,y-.078,z+.138,.581,.732,.025,j?0xe0e4cf:0xffdf9c,[0,0,j*.049]);
   b.box(u,y+.189,z+.162,.438,.066,.016,board);
   for(let k=0;k<4;k++)b.box(u,y+.038-k*.11,z+.165,k===3?.24:.422,.024,.013,rail)
 }
 enamel(parent,'校务公开',x,y+.459,z+.18,1.453,.225,'#254745','#ffeecf',-.078);
 // Old brass studs and grazing lights on the stone sign. Match its tilt.
 const ay=.534,originY=2.21,originZ=5.444;
 const P=(x,y,z)=>[x,originY+y*Math.cos(ay)+z*Math.sin(ay),originZ-y*Math.sin(ay)+z*Math.cos(ay)];
 b.coat('wetStone').box(...P(4.127,.007,-.107),6.824,2.458,.201,stone,[-ay,0,0],.062);
 b.coat('brass').torus(...P(1.473,.283,.018),.405,.032,gold,[-ay,0,0],18);
 for(const s of [-1,1]){
  b.coat('brass').box(...P(4.127,1.135*s,.018),6.603,.03,.031,gold,[-ay,0,0]);
  for(const k of [-1,1])b.coat('brass').ov(...P(4.127+k*3.201,1.024*s,.036),.04,.04,.04,gold,0,5)
 }
 for(const u of [1.898,4.17,6.2]){
   b.box(u,3.289,4.769,.588,.117,.28,rail,[-.31,0,0]);
   l.box(u,3.253,4.888,.489,.061,.079,0xffcd75,[-.31,0,0])
 }
 // Folded reflective boom behind the concertina gate and a card terminal.
 b.coat('paint').box(-2.991,1.626,4.397,.48,1.392,.507,0xb84d32,0,.033)
  .box(-2.991,2.336,4.392,.525,.086,.532,rail)
  .box(-2.991,2.159,4.671,.324,.24,.083,0x192738);
 b.box(-1.178,2.286,4.395,3.386,.143,.125,0xeae8d7);
 for(let i=0;i<5;i++)b.box(-2.61+i*.703,2.286,4.461,.303,.142,.016,0xc9392c,[0,0,-.104]);
 l.box(-2.991,2.18,4.722,.226,.064,.03,0x82e9a8);
 for(const k of [-1,1])sillBox11(b,4.217+k*1.31,.941,2.709,2.517,920+k,true);
 sillBox11(b,-7.028,2.656,4.491,1.368,862,true);
 // A weatherproof speaker and swivelling camera on the corner post.
 b.coat('alloy').tube(7.593,4.12,4.672,.069,1.074,metal,8)
  .rod([7.593,4.479,4.672],[7.306,4.479,4.946],.033,rail,.033,6)
  .box(7.211,4.391,5.03,.311,.281,.522,0xadbdb3,[.384,-.43,0],.027)
  .box(7.092,4.281,5.242,.225,.201,.059,0x1e3239,[.384,-.43,0]);
 b.tube(7.716,4.099,4.857,.103,.372,metal,8,.261,[1.349,.291,0])
  .tube(7.773,4.14,5.031,.19,.03,rail,8,.183,[1.349,.291,0]);
}
function hallHome11(parent,b,l,o,d){
 const code=String(o.facility||''),flat=code.startsWith('flat'),num=code.slice(-1)|0;
 const blue=0x345562,steel=0xa1abab,paint=0xd7d2bd,umber=0x674433;
 const x=-o.w*.5+.446;
 b.coat('iron').tube(x,1.49,d+.141,.075,2.982,steel,8);
 for(const y of [.426,2.23])b.tube(x,y,d+.142,.096,.053,blue,8);
 b.box(-1.661,1.95,d+.112,.587,.34,.132,blue);
 enamel(parent,flat?'20'+(num+1):o.name,-1.661,1.95,d+.196,.561,.298,'#214458','#fff2bc',-.207);
 b.box(x+.557,1.696,d+.117,.81,1.02,.184,steel)
  .box(x+.557,1.793,d+.224,.611,.381,.023,blue)
  .box(x+.557,1.798,d+.24,.343,.124,.018,paint);
 for(let n=0;n<4;n++)b.box(x+.557,1.574-n*.069,d+.227,.461,.028,.027,0x53626b);
 b.box(1.641,1.73,d+.102,.433,.606,.157,0x972e20)
  .box(1.641,1.843,d+.187,.352,.218,.037,0xf5e6c9)
  .box(1.641,1.62,d+.193,.286,.038,.045,umber);
 const rx=o.w*.5-.597;
 if(flat){
  b.box(rx,.625,d+.138,1.074,1.101,.246,umber)
   .box(rx,1.224,d+.157,1.147,.077,.343,0x986846);
  for(let j=0;j<4;j++){
   b.box(rx,.236+j*.235,d+.28,.877,.171,.062,0xba9473)
    .box(rx,.241+j*.235,d+.329,.183,.035,.057,blue)
  }
  sillBox11(b,rx,1.283,d+.175,.97,701+num,true);
 }else{
  b.coat('paint').box(rx,1.423,d+.12,.791,1.173,.224,0x912b25);
  const u=rx+.106;
  b.box(u,1.411,d+.247,.473,.791,.036,0x29373d);
  b.torus(u,1.434,d+.292,.185,.032,paint,0,11);
  l.box(rx,2.133,d+.151,.539,.094,.144,0x96d7a7)
 }
}
// A recessed double-door threshold, metal canopy and shop display bays.
function mallPorch11(b,l,o,hd){
 const w=o.w*.5,brass=0xb9935d,ink=0x24323f,chrome=0xb5c5c4;
 for(const s of [-1,1]){
  const t=s*1.128;
  b.coat('glazing').box(t,1.421,hd+.226,1.046,2.658,.103,0x234154)
   .coat('alloy').box(s*.602,1.43,hd+.309,.06,2.741,.058,chrome)
   .coat('alloy').box(s*.739,1.221,hd+.381,.046,.721,.055,brass)
   .box(s*1.117,.854,hd+.314,1.043,.083,.027,0xafbaad);
  for(const u of [2.68,4.566,6.407,8.194]){
    if(u>w-.46)continue;
    const x=s*u;
    b.coat('alloy').box(x,1.318,hd+.36,.092,2.662,.171,chrome)
     .coat('alloy').box(x,2.739,hd+.54,.16,.127,.58,chrome)
     .coat('iron').rod([x,2.38,hd+.286],[x,3.04,hd+1.168],.036,ink,.036,6)
   }
   for(let k=0;k<3;k++){
     const x=s*(2.312+k*.926);
     b.tube(x,2.951,hd+.844,.116,.046,ink,10);
     l.tube(x,2.92,hd+.844,.087,.031,cityLit(0xffd99c,1.82),8)
   }
   const step=s*5.699;
   if(w>7.4){
    b.coat('lacquer').box(step,.49,hd+.312,1.788,.343,.299,0x355064);
    sillBox11(b,step,.692,hd+.328,1.679,4553+s,true)
   }

 }
 b.coat('iron').box(0,2.841,hd+.327,3.492,.245,.334,ink);
 l.box(0,2.804,hd+.491,3.302,.042,.056,0xa2e6e0);
 for(let j=-3;j<=3;j++){
  b.box(j*.437,.061,hd+.48,.417,.088,.823,0x384043);
  for(let k=0;k<3;k++)b.box(j*.437,.108,hd+.236+k*.239,.397,.037,.064,0x70736d)
 }
}

function yilingFront(g,o,lamps){
  const {w,d,facility:f}=o,hd=d/2,hw=w/2;
  const glass=f==='cbd'||f==='guomao'||f==='dept',cbd=f==='cbd',gm=f==='guomao';
  const b=new Body(),l=new Body(),ink=0x263141,white=0xe2e0cf,bar=0x344d7e,green=0x356666,amber=0xffcf7f;
  const h=glass?8.53:11.12;o.visualH=h+2;
  b.box(0,1.7,0,w,3.4,d,glass?ink:white);
  for(const s of [-1,1]){
    const width=hw-2.1,cx=s*(2.02+width/2);
    b.box(cx,1.38,hd+.074,width,2.78,.28,ink);
    for(let j=0;j<width-1;j+=1.15){
      const x=cx+j-width/2+.632;
      (j%3<.9?l:b).box(x,1.463,hd+.23,1,2.27,.078,j%3<.9?(glass?amber:0xefc495):0x27515c);
      b.box(x+.5,1.434,hd+.27,.063,2.29,.082,0x526877)
    }
    b.box(cx,.43,hd+.291,width,.125,.124,0x7e8588);
    b.box(s*1.816,1.48,hd+.263,.303,2.96,.56,0x65757b);
    l.box(s*1.651,1.48,hd+.498,.035,2.9,.065,0x93ffcc)
  }
  b.box(0,1.545,hd+.075,3.31,3.09,.158,0x151927);
  if(glass){
    const fade=cbd?0xf79484:0x7badcf;
    b.box(0,5.951,-.81,w,5.5,d-1.62,0x28384d);
    glassPorch12(b,l,hd,w,gm,cbd);
    for(let i=0;i<Math.round(w);i++){
      const x=-hw+.5+i,z=hd-1.47;
      b.box(x-.481,6.05,z,.084,5.1,.24,0x777279);
      if(Math.abs(x)<5){
        for(let j=0;j<3;j++){
          const y=4.301+1.57*j;
          b.box(x,y,z,.92,1.489,.121,0x2f4a5c);
          if((i+2*j)%3===0)l.box(x,y+.548,z+.09,.876,.156,.079,amber);
        }
      }else{
        l.box(x,5.176,z,.921,3.38,.107,mix(fade,ink,.14*(i%4)));
        l.box(x,7.764,z,.942,1.654,.085,[0xfdb154,0x4da9dd,0x369774,0x9a526d][Math.floor(i/3)%4])
      }
    }
    b.box(0,8.711,-.71,w+.52,.28,d-1.17,0x5e6373);
    const strips=w>=26?4:3;
    for(let i=0;i<strips;i++){
      const x=(i-(strips-1)*.5)*(w-5.9)/(strips-1);
      b.box(x,9.13,-hd+.93,5,.67,1.52,0x72818a);
      if(i!==2)enamel(g,['西陵百货','峡州茶','电影城','书店'][i],x,7.852,hd-1.17,4.89,1.242,i%2?'#215481':'#823b45','#f6f1dd',-.327)
    }
    if(gm){
      for(let j=0;j<5;j++){
        const front=hd-6.51-.63*j;
        b.box(1,9.81+j*2.04,front-3.3,18,2.13,6.6,0xb8c0b6);
        for(let k=0;k<11;k++){
          const x=1+(k-5)*1.51;
          (k===j||k===j+4?l:b).box(x,9.77+j*2.04,front+.05,1.154,1.39,.149,k===j||k===j+4?0xfed091:0x234052)
        }
      }
      residentialRoof(b,o,19.04,hd-12.33,6.6,18,1,true);
      o.visualH=20.74
    }
    mallPorch11(b,l,o,hd);
    enamel(g,o.name,0,4.45,hd+1.09,9.065,1.772,gm?'#13304a':'#742438',gm?'#ffc863':'#fff4de',-.549);
    for(const s of [-1,1])lamps.push({x:o.x+s*5,z:o.b+.913,y:3.55,r:2.76,k:s>0?0:1,room:o})
  }else{
    // White ceramic tile, blue string courses, grilles, window awnings and
    // wall-mounted compressors are repeated down the residential street.
    for(let j=0;j<3;j++){
      const y=4.704+j*2.556,z=hd-.946-.608*j;
      b.box(0,y,(z-hd)*.5,w,2.624,z+hd,white);
      b.box(0,y-1.13,(z-hd)*.5,w+.129,.137,z+hd+.134,bar);
      const n=Math.floor(w/2.636);
      for(let i=0;i<n;i++){
        const x=(i+.5-n/2)*(w-1)/n;
        b.box(x,y,z+.043,1.832,1.641,.107,ink);
        b.box(x,y+.012,z+.127,1.65,1.47,.075,(j+i)%4===0?0x5c7e6b:green);
        b.box(x,y,z+.187,.076,1.49,.082,0xa2ab9a);
        household11(b,l,o,x,y,z,i,j,n);
      }
    }
    b.box(0,11.22,-1.071,w+.27,.277,d-1.893,0xc6c6bb);
    residentialRoof(b,o,11.36,-1.071,d-1.893);
    if(f==='market'||f==='oldflat'){
      for(let j=-1;j<=1;j++)b.box(j*.861,11.84,hd-2.19,.407,1.26+(j?0:.815),.35,0xbb3430)
    }
    const colors=['#205550','#2b5476','#782d1b','#991f15','#303940'];
    enamel(g,o.name,0,3.53,hd+.77,Math.min(w-2,Math.max(6.48,o.name.length*1.42)),1.412,colors[o.v],o.v===3?'#ffd476':'#fff4dc',-.53);
    if(w>18)for(const s of [-1,1]){
      enamel(g,(s>0?['花店','配镜','衣铺']:['修鞋','小吃','干洗'])[o.id%3],s*(hw-2.495),3.478,hd+.62,3.41,1.222,colors[(o.v+s+5)%5],'#fff3c4',-.56)
    }
  }
  b.done(g);l.done(g,SHINE,false)
}
function nearSchool(parent,o,lights){
  // The school stands above the street. The closed concertina gate, the
  // sentry room and the raised black stone plaque frame the driveway.
  const b=new Body(),l=new Body(),f=o.d/2,brass=0xd7a449,iron=0x51616a,
    ivory=0xf7ebcd,stone=0x222331,silver=0xc1c8cb,glass=0x45576c;
  const R=seeded(617);
  b.box(0,.412,0,o.w,.824,o.d,0xb5ae99);
  b.box(0,.87,0,o.w,.103,o.d,0xada49b);
  for(let i=-6;i<=7;i++)b.box(i,.932,3.1,.055,.023,2.77,0x8c857d);
  // Stone paving follows the collision-space elevation in both directions.
  const p=(x,z)=>[x,.015+schoolGrade(o.x+x,o.z+z),z],r=[-7.95,-6.6,6.6,7.95];
  for(let i=0;i<3;i++)for(let j=0;j<15;j++){
    const a=r[i],c=r[i+1],s=f+j*4.7/15,t=s+4.7/15;
    b.quad(p(a,s),p(a,t),p(c,t),p(c,s),j%2?0x918a85:0x938f89);
    b.rod(p(a,t),p(c,t),.017,0x676360,.017,5)
  }
  for(const x of [-6.49,6.49]){
    b.rod(p(x,f),p(x,f+4.7),.077,0xd1c7ae,.077,6);
    for(let j=0;j<5;j++){
      const z=f+j*.94;
      b.rod(p(x+.29,z),p(x+.29,z+.52),.047,0xf3d49d)
    }
  }
  b.box(.04,.04,f+4.69,12.94,.057,.266,0x3d4449);
  for(let i=0;i<64;i++)b.box(-6.25+i*.2,.086,f+4.69,.045,.04,.265,iron);
  // Cream classroom windows and open galleries on two wings.
  b.box(.33,4.89,-2.13,15.25,8.06,5.26,ivory);
  for(let row=0;row<4;row++){
    const y=1.895+row*1.982;
    for(let i=0;i<4;i++){
      const x=-6.125+1.659*i;
      b.coat('glazing').box(x,y,.56,1.372,1.31,.147,R()<.14?0xc4ab77:glass);
      for(const m of [-1,0,1])b.box(x+m*.404,y,.664,.045,1.31,.067,ivory);
      b.box(x,y+.277,.658,1.364,.074,.038,ivory);
    }
    b.box(3.68,y+.056,.531,8.16,1.626,.236,0x4b5155);
    b.box(3.68,y-.496,.975,8.26,.638,.224,0xffefda);
    b.box(3.68,y-.069,.982,8.26,.058,.082,silver);
    for(let i=0;i<5;i++)b.box(-.39+i*2.051,y,.978,.145,1.908,.19,ivory);
    b.box(.321,y-.896,.798,15.41,.164,.944,0xc7bfa8)
  }
  b.box(-.863,5.086,.911,1.551,8.862,.811,0xeadabf);
  for(let j=0;j<4;j++)b.box(-.867,1.846+1.984*j,1.334,1.077,1.171,.082,0x475870);
  for(const x of [1.63,5.75]){
    b.box(x,4.978,1.232,.309,7.55,.093,0xb43533);
    for(let j=0;j<15;j++)b.box(x,8.189-j*.458,1.292,.141,.203,.042,0xf4ba83)
  }
  b.box(.311,8.994,-1.907,15.438,.204,6.39,0xdddac6);
  for(let j=0;j<12;j++)b.box(.335+j*.641,9.277,.111,.113,.349,2.21,ivory);
  // Open the front bay of the red-tile booth under the old tree. The
  // shortened eave leaves a view of the sentry's face from above.
  const sx=SCHOOL_POST.x-o.x,sz=SCHOOL_POST.front-o.z;
  b.box(sx,1.018,3.21,2.87,.172,3.74,0x777475);
  b.box(sx,2.238,1.69,2.89,2.563,.228,0xe2c4a0);
  b.box(sx,2.29,3.137,2.89,.109,1.97,0x5e5349);
  b.box(sx,2.23,3.821,2.698,2.236,.156,0x3c4854);
  b.box(sx,3.181,3.924,2.33,.23,.129,0x1e3649);
  l.box(sx,3.178,4.002,2.155,.117,.081,0xffdd96);
  for(const s of [-1,1]){
    const x=sx+s*1.346;
    b.box(x,2.191,2.658,.195,2.569,2.598,0xe4c8a6);
    b.box(x,1.399,4.421,.183,.913,1.35,0xdbc1a0);
    b.box(x,2.51,sz-.065,.133,1.522,.133,0x26394a);
    b.box(x,2.525,3.97,.123,1.562,.123,iron);
    b.box(x,3.296,4.337,.147,.131,1.425,ivory);
    b.box(x,3.071,sz,.144,.263,.155,0x253849);
    l.box(x,3.089,sz+.056,.123,.171,.083,0xffd077);
    b.box(sx,3.613,2.528+s*.687,3.122,.213,1.519,0x8c3631,[s*.34,0,0]);
    for(let j=0;j<15;j++){
      const rx=sx-1.477+j*.211;
      b.rod([rx,3.96,2.528],[rx,3.478,2.528+s*1.42],.087,0xb5503b,.09,7)
    }
  }
  b.box(sx,1.373,sz-.133,2.855,.869,.265,0x284c5b);
  b.box(sx,1.836,sz-.028,2.977,.124,.419,0xd4c5a2);
  b.box(sx,1.07,sz,2.852,.14,.133,silver);
  enamel(parent,'保安亭',sx,1.462,sz+.166,2.658,.773,'#123851','#fff2c3',-.48);
  // Window radio, LED and the paper roll stacked beside the slide.
  b.box(sx-1.056,2.106,sz-.036,.299,.419,.203,0x182936,0,.024);
  b.rod([sx-1.132,2.197,sz-.027],[sx-1.114,2.634,sz-.027],.023,0x182936);
  l.box(sx-1.03,2.191,sz+.081,.152,.06,.026,0x82f4c9);
  b.box(sx+.947,1.95,sz+.025,.488,.117,.255,ivory,[0,.132,0]);
  b.box(sx+.947,2.002,sz+.025,.411,.036,.21,0xb7c7bf,[0,-.1,0]);
  lights.push({x:SCHOOL_POST.x-1.157,y:3.092,z:SCHOOL_POST.front,k:1,r:1.94});
  // The short wall bridges the blind corner behind the stationery store.
  b.box(-7.022,1.731,4.527,1.869,1.652,.549,ivory);
  b.box(-7.022,2.602,4.527,1.888,.152,.609,0x8f4740);
  for(let j=0;j<9;j++){
    const x=-3.281+j*.549;
    b.box(x,1.817,4.721,.092,1.806,.111,iron);
    b.box(x+.025,1.817,4.782,.042,1.78,.065,silver);
    b.ov(x,2.74,4.735,.098,.091,.113,0xe6ca95);
    b.tube(x,1.013,4.809,.106,.119,stone,7,.106,[PI/2,0,0]);
    if(j<8)for(const s of [-1,1])b.rod([x,1.816+.66*s,4.827],[x+.549,1.816-.66*s,4.827],.038,s>0?silver:0x929b9e);
  }
  b.box(7.597,2.233,3.53,.677,3.154,2.89,ivory);
  b.box(4.125,1.958,4.301,6.589,2.303,1.173,stone,0,.042);
  b.box(4.125,.918,4.461,6.692,.191,1.367,0x151627);
  const tex=texture(896,272,(c,w,h)=>{
    const bg=c.createLinearGradient(0,0,w,h);
    bg.addColorStop(0,'#363745');bg.addColorStop(.56,'#171928');bg.addColorStop(1,'#292736');
    c.fillStyle=bg;c.fillRect(0,0,w,h);
    for(let i=0;i<3600;i++){c.fillStyle=R()<.5?'#c2beb319':'#00000026';c.fillRect(R()*w,R()*h,1+R()*2,R()*1.8)}
    for(let i=1;i<5;i++){c.fillStyle='#5e536a';c.fillRect(w*i/5,0,1,h)}
    c.textAlign='center';c.textBaseline='middle';
    c.shadowColor='#100e16';c.shadowBlur=5;c.shadowOffsetY=5;
    const fg=c.createLinearGradient(0,21,0,185);fg.addColorStop(0,'#fff5bb');fg.addColorStop(1,'#dda043');
    c.fillStyle=c.strokeStyle=fg;c.lineWidth=3;
    c.beginPath();c.arc(89,103,52,0,TAU);c.stroke();
    c.font='700 56px serif';c.fillText('六',89,106);
    c.font='bold 128px "Kaiti SC","STKaiti","KaiTi",serif';c.strokeText('江峡市六中',507,98,665);c.fillText('江峡市六中',507,98,665);
    c.font='700 33px sans-serif';c.fillText('NO.6 MIDDLE SCHOOL OF JIANGXIA',469,210,741);
  });
  tex.anisotropy=3;
  const face=meshAt(parent,unitPlane,new T.MeshBasicMaterial({map:tex}),4.127,2.21,5.444,[-.534,0,0]);face.scale.set(6.61,2.299,1);
  schoolLife11(parent,b,l,o,sx,sz);
  // Rounded crowns of the old street trees hang above the watch room.
  for(const [x,y,z,sc] of [[-6.212,5.439,1.416,1.476],[7.11,5.121,1.843,1.41]]){
    b.tube(x,y*.45,z,.181,y*.81,0x543727);
    for(let j=0;j<16;j++){
      const t=j*2.39,a=x+sc*.791*Math.cos(t),c=z+sc*.805*Math.sin(t),h=y+Math.sin(j*.45)*.767;
      b.rod([x,y*.53,z],[a,h,c],.095,0x64412c,.051,6);
      crown11(b,a,h,c,sc*.7,sc*.602,sc*.686,[0x577344,0x324e3f,0x62743b,0x496337][j%4],t,1)
    }
  }
  b.done(parent);l.done(parent,SHINE,false)
}


// Two open thresholds, one onto the cross street and one onto the lane.
// Signs and trim stay outside the cutaway, and have no effect on navigation.
function breakfastBoards(g,b,lit,o,w,y,d){
  const ox=o.sideEntry.x-o.x,oz=o.sideEntry.z-o.z,cream=0xf5d4a2,rust=0x803229;
  const plaque=texture(768,174,(c,W,H)=>{
    const ramp=c.createLinearGradient(0,0,W*.068,H);
    for(const [t,h] of [[0,'#9c2c17'],[.48,'#bc3820'],[.51,'#a32c1a'],[1,'#76201a']])ramp.addColorStop(t,h);
    c.fillStyle=ramp;c.fillRect(0,0,W,H);c.lineWidth=4;c.strokeStyle='#f1bd7d';c.strokeRect(8,7,W-16,H-14);
    c.lineWidth=1.5;c.strokeRect(17,15,W-34,H-30);
    const rnd=seeded(196);for(let i=0;i<342;i++){
      c.fillStyle=rnd()<.6?'#ffd56d26':'#601d1444';
      c.fillRect(rnd()*W,rnd()*H,rnd()*7,rnd()*2+1)
    }
    c.lineWidth=6;c.fillStyle='#ffe8ae';c.strokeStyle='#631c17';c.textAlign='center';c.textBaseline='middle';
    c.font='900 124px "Kaiti SC","STKaiti","KaiTi",serif';
    for(const [i,s] of [...'方妈面馆'].entries()){
      const x=W*.5+(i-1.5)*149;
      c.strokeText(s,x,93,136);c.fillText(s,x,90,136)
    }
  });
  plaque.anisotropy=3;
  const face=meshAt(g,unitPlane,new T.MeshBasicMaterial({map:plaque}),0,y,d+1.212,[-.507,0,0]);
  face.scale.set(w,1.55,1);
  b.box(ox+.044,1.3,oz,.094,2.6,2.78,0x242827);
  b.box(ox+.69,2.98,oz,1.44,.18,3.74,rust,[0,0,-.19]);
  lit.box(ox+1.43,2.75,oz,.073,.087,3.65,0xffdd91);
  for(const s of [-1,1]){
    b.box(ox+.12,1.32,oz+s*1.41,.22,2.64,.16,cream);
    b.box(ox+.128,1.3,oz+s*1.446,.231,2.51,.078,rust);
    b.rod([ox+.26,3.45,oz+s*1.73],[ox+1.39,2.93,oz+s*1.73],.04,cream);
    const x=s*6.59;
    b.box(x,1.612,d+1.369,2.83,1.248,.12,0x5a2820,[-.226,0,0]);
    b.box(x,2.291,d+1.161,2.77,.36,.076,0x6f2820);
    enamel(g,s===1?'打 包':'小 面',x,1.646,d+1.501,2.708,1.185,'#7d2018','#ffe4aa',-.226)
  }
  // The pitched roof otherwise occludes the threshold from this camera.
  // Extend the entrance mat beyond the eaves, keeping it on the pavement.
  b.box(ox+1.52,.043,oz,2.88,.063,2.71,0x203f39);
  for(const s of [-1,1]){
    b.box(ox+1.52,.081,oz+s*1.257,2.88,.028,.053,0xb5b781);
    for(const off of [1.837,2.371]){
      lit.box(ox+off,.087,oz+.31*s,.129,.024,.774,0xaeecd2,s*.565)
    }
  }
  const edge=ox+2.15;
  b.box(ox+1,5.872,oz-1.962,2.41,.132,.142,0x4a3230);
  b.box(ox+1,3.77,oz-1.217,2.29,.113,.121,0x4a3230);
  b.box(edge,4.202,oz-1.36,1.473,4.03,.316,rust,[-.33,0,0]);
  enamel(g,'红油小面',edge,4.266,oz-1.13,1.418,3.933,'#ffe2ab','#991710',-.33,true)
}

// A single batch supplies the dishes, receipts, equipment, benches and
// chili condiments. Only the steam moves. Each adjacent storeroom still
// uses the shared shop furniture.
function breakfastDetail(room,b,lit,a,x,z){
  if(!['range','noodles','bills'].includes(a.detail))return false;
  const jade=0x548e81,tile=0xe0dfc8,red=0xa03319,wood=0x81472d,dark=0x413533,
    steel=0xaab8b2,oil=0xd84b1a,white=0xfff5df;
  const dish=(X,Y,Z,k=1,full=true)=>{
    b.tube(X,Y+.14*k,Z,.157*k,.28*k,white,12,.373*k);
    b.tube(X,Y+.209*k,Z,.311*k,.033*k,0x33618a,12,.341*k);
    b.tube(X,Y+.282*k,Z,.332*k,.018*k,full?oil:tile,14);
    if(!full)return;
    for(let j=0;j<4;j++){
      const angle=1.342*j;
      b.ov(X+.144*k*Math.cos(angle),Y+.309*k,Z+.12*k*Math.sin(angle),.125*k,.038*k,.045*k,0xffcd62,angle,6);
      b.box(X+.11*k*Math.cos(j*2),Y+.358*k,Z+.082*k*Math.sin(j*2),.077*k,.047*k,.064*k,0x72aa43,j)
    }
  };
  const jar=(X,Y,Z,c)=>{
    b.tube(X,Y+.183,Z,.117,.366,c,8,.121);b.tube(X,Y+.39,Z,.084,.068,red);
    b.tube(X,Y+.25,Z,.123,.098,tile)
  };
  if(a.detail==='range'){
    b.box(x,.52,z,a.w-.05,1.033,a.d,jade);
    for(let i=-4;i<=4;i++)b.box(x+1.026,.53,z+i*.568,.044,.85,.53,tile);
    b.box(x,1.096,z,a.w+.06,.131,a.d+.042,steel,0,.06);
    for(const s of [-1,1]){
      const Z=z+s*1.284;
      b.tube(x,1.332,Z,.734,.357,0x7c8f91,18);
      b.torus(x,1.522,Z,.724,.057,steel,[PI*.5,0,0]);
      b.tube(x,1.512,Z,.675,.038,s===1?red:0xebc386,16);
      for(let i=0;i<7;i++){
        b.box(x+.416*Math.cos(i*2.2),1.55,Z+.311*Math.sin(i*2.1),.181,.046,.099,i%2?0x76a542:0xf6ce66,i)
      }
      b.rod([x+.149,1.514,Z+.19],[x+.823,2.31,Z-.151],.044,wood);
      b.ov(x+.156,1.545,Z+.177,.23,.063,.22,steel);
      for(let i=0;i<3;i++){
        const u=meshAt(room,unitPlane,softMat(0xfff4db,.2),x,2,Z,[-.89,0,0]);
        (room.userData.mist??=[]).push({u,x,z:Z,seed:i*.334+.17*s})
      }
    }
    room.userData.simmer=t=>{
      for(const {u,x,z,seed} of room.userData.mist){
        const f=(t*.505+seed+1)%1;
        u.position.set(x+.19*Math.sin(4*f+seed*11),1.494+1.87*f,z+.14*Math.cos(f*7+seed));
        u.scale.set(.749+f*.923,.863+1.496*f,1);
        u.material.opacity=.284*Math.sin(f*PI)
      }
    };
    for(let n=0;n<3;n++)jar(x-.439+.437*n,1.172,z,n?0xbf501b:0x41301f)
  }
  if(a.detail==='bills'){
    b.box(x,.51,z,a.w,1.01,a.d,jade);
    b.box(x,1.076,z,a.w+.074,.166,a.d+.14,tile,0,.056);
    for(const s of [-1,1])b.box(x+s*2.514,1.962,z-.28,.095,1.626,.114,steel);
    b.box(x,2.779,z-.468,a.w+.221,.142,.488,wood);
    lit.box(x,2.69,z-.33,a.w-.232,.062,.125,0xffcc76);
    enamel(room,'红油小面　过早',x,2.538,z+.131,4.922,.982,'#762d20','#ffe1ad',-.619);
    for(let k=-2;k<=2;k++){
      const u=x+k*.456;
      if(k===0)continue;
      b.box(u,1.171,z+.1,.358,.026,.675,tile,k*.034);
      for(let j=0;j<4;j++)b.box(u,1.191,z-.13+.112*j,.23,.017,.028,j?0x423d32:red)
    }
    for(let i=0;i<4;i++)dish(x-1.989,1.16+.118*i,z,.87,false);
    dish(x+1.834,1.16,z);
    enamel(room,'24 份',x,1.305,z+.326,1.48,.689,'#ffeaaa','#7c280c',-1.026);
  }
  if(a.detail==='noodles'){
    for(const s of [-1,1]){
      b.box(x+s*.503,.42,z,.148,.797,.813,wood);
      b.box(x+s*1.034,.479,z,.487,.127,.695,red,0,.043);
      for(const t of [-1,1])b.box(x+s*1.036,.225,z+.243*t,.31,.462,.089,0x782b1b)
    }
    b.box(x,.848,z,1.78,.137,a.d,wood,0,.062);
    b.box(x,.925,z,1.689,.031,a.d-.085,0xd39c67);
    dish(x-.258,.956,z+.065,.975,(x+z)<11);
    for(const s of [0,1])b.rod([x-.627,.979,z+.52+s*.075],[x+.223,.978,z+.43+s*.071],.022,0x513620);
    jar(x+.532,.952,z-.425,0x572616);
    b.tube(x+.51,1.114,z+.093,.142,.327,red);
    for(let j=0;j<5;j++){
      const s=(j-2)*.036;b.rod([x+.51+s,1.221,z+.096],[x+.51+s*1.81,1.581,z+.156*Math.sin(j*1.6)],.021,0xf9da9e)
    }
  }
  return true
}


// Roof of an older white-tile residential block. Keep equipment inside the
// parapet. All parts merge with the static wall batch, including the clothes
// rails, vacuum tubes, drain runs and grilles. No additional render passes.
function residentialRoof(b,o,top,cz,d,w=o.w,cx=0,office=false){
  const ink=0x394553,concrete=office?0xa6aaa3:0xb7b4a4,cap=0xe0dac2,pipe=0x72818a;
  const shade=0x716e65,edgeX=w*.5-.055,edgeZ=d*.5-.055,s=o.id%2?1:-1;
  const length=Math.max(1,Math.round(w/3.12)),width=Math.max(1,Math.round(d/3.12));
  b.box(cx,top+.016,cz,w-.094,.029,d-.094,concrete);
  for(let j=1;j<length;j++)b.box(cx+(j/length-.5)*w,top+.037,cz,.034,.023,d-.245,0x958f82);
  for(let j=1;j<width;j++)b.box(cx,top+.04,cz+(j/width-.5)*d,w-.23,.021,.042,0x949080);
  for(const side of [-1,1]){
    const x=cx+side*edgeX,z=cz+side*edgeZ;
    b.box(x,top+.229,cz,.159,.456,d,concrete);
    b.box(cx,top+.232,z,w,.462,.161,concrete);
    b.box(x,top+.45,cz,.21,.062,d,cap);
    b.box(cx,top+.466,z,w,.063,.216,cap);
    b.box(x-.172*side,top+.048,cz,.233,.034,d-.461,shade)
  }
  const ax=cx+s*(edgeX-2.121),az=cz+Math.min(.034*d,.449);
  b.box(ax,top+.098,az,2.952,.116,2.154,shade);
  b.box(ax,top+.66,az,2.684,1.27,1.875,concrete);
  b.box(ax,top+1.294,az,2.951,.151,2.123,cap);
  b.box(ax,top+1.382,az,2.75,.042,1.92,0x768381);
  for(let j=-1;j<=1;j++)b.box(ax+.672*j,top+.693,az+.963,.527,.63,.081,ink);
  const u=cx-s*(edgeX-1.42),v=cz-(edgeZ-1.37);
  b.box(cx,top+.117,v+.568,w-2.225,.171,.144,pipe);
  b.box(u,top+.114,cz,.147,.174,d-1.527,pipe);
  for(let j=0;j<(office?3:1+o.id%2);j++){
    const x=u+j*1.921*s;
    condense12(b,x,top+.071,v,1.65,.781,1.773);
  }
  if(office||d<7.3)return;
  const x=cx-.066*w,z=cz+edgeZ-2.171;
  if(o.id%3!==0){
    // Domestic solar water heater.
    for(const a of [-1,1]){
      const i=x+a*1.434;
      b.box(i,top+.156,z,.084,.124,2.668,ink);
      b.box(i,top+.645,z-1.062,.094,1.089,.092,ink);
      b.rod([i,top+.168,z+1.19],[i,top+1.19,z-1.071],.043,pipe)
    }
    b.box(x,top+.672,z,2.761,.096,2.397,ink,[.4,0,0]);
    for(let j=-6;j<=6;j++)b.rod([x+j*.201,top+.292,z+1.093],[x+j*.201,top+1.212,z-1.011],.077,j%2?0x3b636e:0x527989,.077,6);
    b.tube(x,top+1.213,z-1.039,.31,3.302,cap,10,.31,[0,0,PI/2]);
    for(const a of [-1,1])b.tube(x+a*1.583,top+1.213,z-1.039,.323,.161,0x9d392a,10,.323,[0,0,PI/2])
  }else{
    for(const a of [-1,1])b.box(x+a*2.702,top+.724,z,.074,1.391,.075,pipe);
    b.box(x,top+1.392,z,5.478,.057,.058,pipe);
    for(let j=0;j<4;j++){
      const h=[.951,.784,.691,.947][j],x0=x-1.839+j*1.134;
      b.box(x0,top+1.36-h*.5,z,.931,h,.067,[0x719fa4,0xcfd7ca,0x61789a,0xa36257][j],[-.19,.018,0]);
      b.box(x0,top+1.316-h,z+.112,.911,.087,.036,0xc2bcb3)
    }
  }
}


function localObstacle(parent,o,lights){
  if(o.k==='fitting11')return towerPiece11(parent,o,lights);
  const b=new Body(),l=new Body(),{w,d,h,k,v}=o;
  const dark=0x253246,post=0x566671,orange=0xff882e,white=0xf2e3ca;
  if(streetStock13(parent,o,false))return;
  if(k==='school')return nearSchool(parent,o,lights);
  if(k==='bus'&&w>d){
    const ride=group(parent);ride.rotation.y=-PI/2;
    localObstacle(ride,{...o,w:d,d:w,b:-100},[]);
    const sign=group(ride,d/2+.047,2.327,.2);sign.rotation.y=PI/2;
    enamel(sign,'接驳车　往江峡东站',0,0,.076,5.439,.916,'#192535','#ffd166',-.47);
    lights.push({x:o.l-.1,y:1,z:o.z,k:1,r:2});return
  }
  if(k==='median'){
    for(let j=0;j<=4;j++){
      const x=(j-2)*w/4;
      b.tube(x,.492,0,.072,.984,dark,8);
      for(let i=0;i<3;i++)b.tube(x,.161+i*.343,0,.08,.091,0xedbf45,8);
      if(j<4){
        const u=x+w/8;
        for(const y of [.197,.893])b.box(u,y,0,w/4,.052,.068,dark);
        for(let i=0;i<5;i++){
          const curve=k=>[x+k*w/20,.281+.39*Math.sin(k/5*PI),0];
          b.rod(curve(i),curve(i+1),.038,dark,.038,5)
        }
      }
    }
  }else if(k==='bus'){
    shuttle13(b,l,w,d)
    enamel(parent,o.name||'二马路',0,2.642,4.949,2.261,.443,'#302d2a','#ffd57c');
    lights.push({x:o.x,y:1.1,z:o.b+.1,k:1,r:2})
  }else if(k==='stall'){
    b.box(0,.497,0,w,.921,d,0x805138);
    for(const s of [-1,1]){
      b.tube(s*w*.44,1.46,0,.071,1.921,0xad956b);
      b.tube(s*w*.368,.319,d*.48,.285,.13,dark,12,.285,[PI/2,0,0])
    }
    for(let i=0;i<7;i++)b.box(w*(i-3)/7,2.35,0,w/7,.14,d+.62,i%2?white:o.id%2?0x247882:0xac413b,[.143,0,0]);
    for(let i=0;i<12;i++)b.ov((i%6-2.5)*.402,1.074,(i%2?1:-1)*.255,.24,.206,.211,[0xd25a2c,0xd09c20,0x58903b][i%3],0,6)
  }else if(k==='fan'){
    chiller12(b,w,d,h)
  }else if(k==='cabin'){
    wheelhouse11(parent,b,l,w,d)
  }else if(k==='seat'||k==='sofa'){
    const c=k==='seat'?0x267d91:0x7b4e44;
    b.box(0,.19,0,w,.38,d,dark);
    b.box(0,.53,0,w,.32,d,c,0,.129);
    b.box(0,.93,v*d*.46,w,.87,.217,c,0,.086);
    for(let x=-w/2;x<=w/2;x+=1.242)b.box(x,.688,0,.07,.272,d,0xd5dce3)
  }else if(k==='table'){
    dining11({name:'九宫格火锅'},b,l,w,d)
  }else if(k==='column'){
    b.box(0,1.62,0,w,3.24,d,0x8b9097);
    for(let j=0;j<3;j++)b.box(0,.713+j*.393,0,w+.016,.31,d+.016,j%2?dark:orange);
    l.box(0,2.875,0,w+.031,.12,d+.031,0x9bcfff)
  }else if(k==='cabinet'){
    b.box(0,h*.5,0,w,h,d,dark);
    for(let i=-2;i<=2;i++){
      const x=i*1.223;
      b.coat('alloy').box(x,h+.048,0,1.149,.149,1.383,0x364958,[.079,0,0]);
      for(let j=0;j<6;j++){
        const k=x+(j-2.5)*.159;
        b.box(k,h+.144,.083,.036,.021,.61,0x101c27,[.079,0,0]);
        const z=.023+.218*Math.sin(j+i*3.535);
        b.box(k,h+.192,z,.103,.06,.122,0xe3dacb);
        l.box(k,h+.234,-.403,.084,.017,.113,j%4?0x43c3a0:0xff6041)
      }
    }
    for(let i=0;i<w;i++)for(let j=0;j<3;j++){
      b.box(i-w*.5+.5,.325+j*.44,0,.9,.395,d+.04,post);
      l.box(i-w*.5+.46,.311+j*.44,d*.5+.05,.342,.075,.085,0x56eebf)
    }
  }else if(k==='wall'&&v===4){
    b.box(0,.483,0,w,.966,d,0xb6aca2);b.box(0,.954,0,w+.066,.114,d+.083,0x5e5756);
    if(w>5)for(let j=-1;j<=1;j++)b.box(j*3.86,.943,-.831,2.597,.136,.832,0x4c5155);
    if(w>5)enamel(parent,o.floor+'F',0,.997,-.776,2.39,.966,'#25303e','#f8d790',-PI/2)
  }else{
    b.box(0,h*.5,0,w,h,d,0xa29685);b.box(0,h,0,w+.03,.1,d+.03,post);
    b.box(0,.63,0,w+.04,.34,d+.04,0x5d656b)
  }
  b.done(parent);if(l.pos.length)l.done(parent,SHINE,false)
}
function cityBike(b,l){
  const steel=0x283041,yellow=0xffb225,ivory=0xffebc3;
  for(const x of [-.94,.91]){
    b.torus(x,.39,0,.31,.103,0x192131);b.tube(x,.39,0,.234,.144,0x738898,12,.234,[PI/2,0,0]);
    b.tube(x,.39,0,.119,.182,steel,12,.119,[PI/2,0,0]);
    b.rod([x,.39,0],[x*.7,1.08,0],.081,steel)
  }
  b.box(0,.531,0,1.68,.169,.539,steel,0,.07);
  b.box(-.48,.77,0,.96,.35,.551,yellow,0,.12);
  b.box(-.32,.991,0,.927,.198,.562,0x212434,0,.086);
  b.box(.704,.9,0,.206,.764,.55,yellow,[0,0,-.22],.096);
  b.rod([.76,1.292,-.468],[.76,1.292,.468],.067,steel);
  b.box(-1.051,1.43,0,.798,.927,.88,yellow,0,.064);
  for(let j=0;j<2;j++)b.box(-1.051,1.231+j*.144,0,.803,.058,.895,ivory);
  b.box(-1.051,1.894,0,.88,.105,.974,0xffc658);
  l.box(.893,1.219,0,.127,.23,.342,0xffedbb);
  l.box(-1.182,.736,0,.085,.081,.393,0xff3621);
  b.rod([.113,.476,0],[.24,.013,.382],.051,steel)
}

// These are landmarks, not floating objectives. They remain in place in
// realistic mode and have no arrows or elevated beacons above them.
function streetDetail(root,q,plan,lights){
  if(plan.id==='eastbank'&&(q.k==='arch'||q.k==='centenary'))return danziGate(root,q,lights);
  const {x,z,name,k,v,type}=q,g=group(root,x,0,z),b=new Body(),l=new Body();
  const navy=0x1a293b,steel=0x647a8c,pale=0xf0e1c0,orange=0xeb722c,sun=0xffb833,
    cyan=cityLit(0x5ce8ec),amber=cityLit(0xffb862),red=cityLit(0xff375b);
  const glow=(y,c,r=1.23)=>lights.push({x,z,y,k:c,r});
  if(k==='arch'){
    for(const s of [-1,1]){
      b.box(s*4.149,2.487,0,.367,4.97,.399,0x4c2c22);
      b.box(s*4.149,.497,0,.835,.994,.698,0x827771);
      l.ov(s*3.674,3.199,0,.307,.462,.309,0xff451a);
      b.rod([s*4.07,3.34,0],[s*2.586,4.757,0],.14,0x4c2c22)
    }
    b.box(0,4.913,0,9.74,.328,.667,navy);
    for(let i=-1;i<=1;i++)b.box(0,5.269-.193*Math.abs(i),i*.456,10.023,.142,.535,steel,[i*.352,0,0]);
    enamel(g,name,0,4.404,.359,5.886,1.329,'#56261a','#ffd789',-.51)
  }else if(k==='square'){
    for(let j=0;j<4;j++){
      b.tube(0,.087+j*.178,0,3.11-j*.213,.18,0x8c9694,26);
      l.torus(0,.16+j*.178,0,3.079-j*.213,.023,amber,[PI/2,0,0],24)
    }
    for(let j=-1;j<=1;j++)b.rod([j*.852,.633,0],[j*1.263+.721,j===0?5.55:4.21,.416],.656,j?0xb64516:0xda6b18,.126,5);
    enamel(g,name,0,.714,2.265,3.708,.935,'#584949','#fde5bb',-.872)
  }else if(type){
    const tall=type==='pylon',num=type==='number',w=tall?4.38:num?2.9:3.12;
    for(const s of [-1,1])b.tube(s*(w*.5-.31),1.57,0,.073,3.12,steel);
    b.box(0,2.819,0,w+.114,1.18,.173,navy);
    enamel(g,name,0,2.86,.224,w,1.016,num?'#8c3928':tall?'#233654':'#236565','#fff5d6',-.26);
    l.box(0,3.417,0,w,.052,.184,tall?amber:cyan)
  }else if(k==='bike'){cityBike(b,l);g.rotation.y=.34}
  else if(k==='lamp'){
    b.tube(0,2.27,0,.102,4.53,navy);
    b.tube(0,.275,0,.184,.55,steel);
    b.rod([0,4.47,0],[1,4.98,0],.094,navy);b.box(1.201,4.964,0,.833,.221,.487,navy,0,.086);
    l.box(1.21,4.843,0,.803,.143,.464,amber);glow(4.82,1,2.86)
  }else if(k==='storeStairs'){
    for(let j=0;j<7;j++){
      const h=.186*(j+1),z0=.959-j*.235;
      b.box(0,h*.5,z0,3.284,h,.245,j%2?0x627481:0x526275);
      b.box(0,h,z0+.106,3.285,.048,.058,j%3===0?sun:0xe4e2c8)
    }
    for(const s of [-1,1]){
      for(const j of [0,3,6])b.box(1.624*s,.67+j*.186,.959-j*.235,.074,1.04,.089,steel);
      b.rod([1.62*s,1.107,1.061],[1.62*s,2.31,-.552],.066,0xe09949,.066,8)
    }
    b.box(0,1.381,-.72,3.76,2.77,.208,navy);
    enamel(g,'↑  '+name,0,2.307,-.565,3.308,.857,'#145b5a','#fff1cf',-.55);
    l.box(0,2.731,-.55,2.7,.064,.125,cyan)
  }else if(k==='storePanel'){
    b.box(0,1.038,0,2.531,2.066,.168,navy);
    enamel(g,name,0,1.718,.13,2.367,.764,v===2?'#643b4e':'#244658','#ffefc8',-.64);
    for(let j=0;j<4;j++)b.box(-.4+j*.12,.38+j*.21,.106,1.118,.08,.082,j===3?orange:pale)
  }else if(k==='ledger'){
    b.box(0,.437,0,2.53,.883,.91,0x644734);
    b.box(0,.87,0,2.658,.095,1.021,0xb17d4c);
    b.box(.36,.941,.014,.99,.062,.734,0x263949,.19);
    for(const s of [-1,1]){
      b.box(.36+s*.222,.986,.012-s*.033,.43,.019,.651,0xfff3d1,.19);
      for(let j=0;j<4;j++)b.box(.36+s*.22,j*.001+1.003,j*.11-.189-s*.04,.331,.006,.023,j?navy:orange,.19)
    }
    b.tube(-.837,1.113,0,.174,.388,0x186453,9);
    for(let j=-1;j<=1;j++)b.rod([-.83,1.121,0],[-.816+j*.142,1.56-j*.052,.04],.034,j?pale:sun);
    enamel(g,name,0,.617,.481,1.96,.565,'#19354b','#fff3c5',-.56)
  }else if(k==='backstreet'){
    b.box(0,.681,0,.133,1.36,.123,steel);
    b.box(0,.092,0,.94,.181,.632,navy);
    enamel(g,name,0,1.446,.041,3.728,.82,'#15403f','#fff5cf',-.81)
  }else if(k==='lift'){
    b.box(0,1.642,-.38,4.4,3.2,.53,0x475460,0,.06);
    for(const s of [-1,1]){
      b.box(s*.804,1.439,-.064,1.578,2.86,.103,0xa3a9a5);
      b.box(s*1.617,1.456,-.031,.131,2.94,.184,navy);
      b.box(s*.295,1.473,.011,.082,.77,.069,steel)
    }
    b.box(1.933,1.47,0,.307,.626,.126,navy);
    for(let j=0;j<2;j++)l.box(1.94,1.323+j*.23,.069,.154,.095,.069,j?cyan:amber);
    enamel(g,name,0,3.21,.201,3.39,.863,'#142a34',v?'#b1ffdb':'#ffcb66',-.63);
    l.box(0,2.914,0,3.27,.084,.09,v?cyan:amber);glow(2.9,v?3:1);
    b.box(0,.033,.586,3.6,.033,1.07,0x475965);
    for(let i=-4;i<=4;i++)b.box(i*.4,.058,.949,.26,.054,.178,i%2?pale:orange)
  }else if(k==='switch'||k==='dispatch'){
    b.box(0,1.042,-.535,2,2.065,.823,steel,0,.069);
    b.box(0,1.21,-.11,1.841,1.393,.057,navy);
    for(let i=-2;i<=2;i++){
      b.box(i*.336,.891,-.031,.226,.157,.203,i%2?orange:pale);
      l.box(i*.336,1.521,-.052,.17,.141,.112,i%2?red:cyan)
    }
    enamel(g,name,0,2.187,-.121,2.63,.694,'#1b384b','#ffecc7',-.66);
    if(k==='dispatch'&&v===1){
      b.box(0,2.893,-.837,4.816,1.136,.315,0x22615d);
      enamel(g,'六中站　｜　临时接驳',0,2.925,-.514,4.72,.999,'#136964','#e0fff8',-.736);
      for(let j=0;j<4;j++)b.box(-.703+j*.381,1.431,-.031,.315,.422,.044,0xecd6a4,-.046*j)
    }
    if(k==='dispatch'&&!v){
      b.box(0,3.34,-1.12,7.244,3.69,.19,navy);
      const label=plan.id==='studio'?['连廊录像','12 F   东侧机位','回放已备份']:['28 F  播控中心','12 F  空中连廊','05 F  美食广场'];
      label.forEach((s,i)=>enamel(g,s,0,4.64-i*.966,-.961,6.7,.91,'#13243b',i?'#8aece8':'#ffc779',0))
    }
  }else if(k==='signal'||k==='lantern'||k==='horn'){
    b.box(0,.73,-.39,1.49,1.46,.883,0x515e57);
    for(let j=0;j<8;j++)b.box(-.453+.14*j,.464,.061,.053,.336,.061,navy);
    l.box(0,1.129,.069,.807,.241,.048,cyan);
    b.tube(-.559,1.99,-.489,.065,3.94,steel,8,.037);
    for(let j=0;j<4;j++)b.rod([-.97,3.333+j*.158,-.486],[-.156,3.333+j*.158,-.486],.024,steel);
    l.ov(-.56,3.971,-.487,.14,.13,.137,red);glow(3.98,0,1.43);
    enamel(g,name,0,1.74,0,2.31,.646,'#3c4848','#fff8cb',-.64)
  }else if(k==='bollard'){
    b.box(0,.064,0,1.16,.122,.88,navy,0,.022);
    for(const s of [-1,1]){
      b.tube(.32*s,.348,0,.192,.59,steel);
      b.tube(.32*s,.68,0,.257,.122,sun);
      b.torus(.32*s,.36,0,.219,.043,0xb0804e,[PI/2,0,0])
    }
    l.box(0,.13,.357,.718,.025,.071,amber)
  }else if(k==='winch'){
    b.box(0,.231,0,2.34,.427,1.47,navy,0,.111);
    for(const s of [-1,1])b.tube(s*.721,.885,0,.657,.214,orange,16,.657,[0,0,PI/2]);
    for(let i=-4;i<=4;i++)b.tube(i*.149,.885,0,.445,.123,0xaa916b,14,.445,[0,0,PI/2]);
    b.tube(0,.88,0,.177,1.89,steel,10,.177,[0,0,PI/2]);
    enamel(g,name,0,.082,1.295,2.35,.817,'#242f3b','#ffc17f',-PI/2)
  }else if(k==='turret'){
    b.tube(0,.113,0,1.19,.226,steel,16);
    b.tube(0,.659,0,.218,1.11,navy);b.tube(0,1.02,0,.388,.173,orange,12);
    const gun=g.userData.gun=group(g,0,1.39,0),part=new Body();
    part.box(.1,0,0,1.294,.42,.439,navy,0,.049);
    part.box(.161,-.033,.306,.53,.577,.37,0x6e6c49);
    part.tube(1.398,0,0,.12,1.796,navy,10,.12,[0,0,PI/2]);
    for(let j=0;j<8;j++)part.tube(.853+j*.077,0,0,.157,.032,steel,10,.157,[0,0,PI/2]);
    part.tube(2.241,0,0,.186,.317,steel,12,.186,[0,0,PI/2]);
    for(const s of [-1,1])part.box(-.546,-.133,s*.255,.14,.532,.142,0x282129);
    part.box(.45,.204,0,.52,.167,.185,0x213749);part.done(gun);
    // Fixed twin spade grips, feed belt and thermal indicator.
    const detail=new Body(),lamp=g.userData.lamp=group(g,0,1.39,0);
    detail.box(-.45,-.031,0,.153,.13,.671,steel,0,.022);
    for(let j=0;j<5;j++)detail.tube(.04+j*.071,.169,.344,.034,.264,0xddae59,6,.025,[PI/2,0,0]);
    for(const s of [-1,1])detail.box(-.529,.106,.255*s,.173,.09,.141,orange,0,.012);
    detail.done(gun);
    const optic=new Body();optic.box(-.193,.238,0,.152,.075,.269,cityLit(0x52ffe1));
    optic.done(lamp,SHINE,false);
    const hot=g.userData.hot=group(lamp),vent=new Body();
    for(const z of [-.14,0,.14])vent.box(.888,.137,z,.62,.046,.069,cityLit(0xff662b));
    vent.done(hot,SHINE,false);
    enamel(g,name,0,.075,1.311,2.29,.802,'#242838','#81fff3',-PI/2)
  }else if(k==='welcome'){
    b.box(0,.045,0,3.93,.078,1.43,0x993b30);
    enamel(g,name,0,.091,0,3.591,1.262,'#8e372d','#ffc991',-PI/2);
    for(let j=0;j<2;j++)b.ov(-2.31-.41*j,.132,0,.183,.13,.363,j?0x3f7fa2:0x447a9d,-.151,8)
  }else if(k==='kettle'){
    b.tube(0,.505,0,.62,1.01,steel,16);
    for(let i=0;i<2;i++)b.tube(0,i?.97:.21,0,.681,.151,navy,16);
    b.tube(0,1.034,0,.566,.023,0xa43717,16);
    for(let j=0;j<17;j++)b.ov(.394*Math.cos(j*1.48),1.064,.351*Math.sin(j*1.84),.064,.05,.086,j%2?0x68a339:pale,0,6);
    b.rod([0,1,0],[.789,1.682,0],.08,steel)
  }else if(k==='ticket'){
    // The paper length follows actual progress and pauses if the player
    // has to step out to fight. The printed order remains after pickup.
    const tape=group(g,.639,1.051,-.25),paper=new Body();
    b.box(0,.453,-.744,2.84,.9,1.117,0x2d655a,0,.05);
    b.box(0,.931,-.744,3,.12,1.29,0xc6b18c,0,.026);
    for(let k=-1;k<=1;k++)b.box(.84*k,.47,-.169,.772,.661,.049,0x547575);
    b.box(-.65,1.052,-.673,.95,.065,.53,0x24313d);
    b.box(-.65,1.34,-.864,.1,.658,.17,steel);
    b.box(-.65,1.44,-.765,1.04,.668,.153,navy,[-.45,0,0]);
    l.box(-.65,1.476,-.676,.915,.54,.04,0x285e5b,[-.45,0,0]);
    for(let j=0;j<3;j++)l.box(-.67,1.629-j*.123,-.721+j*.064,.694-.108*j,.038,.057,pale);
    b.box(.639,1.223,-.539,.713,.464,.636,navy,0,.036);
    l.box(.639,1.325,-.198,.425,.07,.058,cyan);
    paper.box(0,-.38,0,.363,.76,.028,0xfff1d6,[0,0,0]);
    for(let j=0;j<6;j++)paper.box(-.027,-.09-.114*j,.024,j%2?.183:.257,.032,.032,0x6d442f);
    tape.rotation.x=-.297;paper.done(tape,SHINE,false);
    g.userData.step=game=>{
      const key=game.city.goal.key;
      tape.scale.y=key==='delivery'?.1+.9*clamp(game.hold/game.city.goal.hold,0,1):key==='jiefang'?1:.04
    };
    enamel(g,name,0,2.08,-1.32,2.973,.879,'#0b413c','#fff3cc',-.736);
    glow(1.59,2,1.35)
  }else if(k==='tally'||k==='meal'||k==='family'||k==='bench'){
    b.box(0,.614,0,1.77,.168,1.257,0x83432a,0,.047);
    for(const s of [-1,1])b.box(s*.713,.321,0,.14,.62,.954,0x563627);
    if(k==='meal'){
      b.box(0,1.119,0,1.01,.813,.74,sun,0,.077);
      b.box(0,1.412,0,1.03,.118,.751,navy);b.torus(0,1.53,0,.181,.042,navy)
    }else if(k==='family'){
      for(let i=0;i<3;i++)b.box((i-1)*.383,.781+i*.021,0,.664,.042,.88,pale,(i-1)*.32);
      b.box(.055,.87,0,.557,.025,.738,0x5b7e75)
    }else if(k==='tally'){
      for(let j=0;j<4;j++){
        const x=(j-1.5)*.378;
        b.tube(x,.83,-.22,.16,.282,pale,12,.213);b.tube(x,.972,-.22,.203,.043,sun,12)
      }
    }
    enamel(g,name,0,k==='meal'?1.77:1.164,.387,1.746,.666,'#fce7c4','#783518',-1.01)
  }else if(k==='pad'){
    for(const x of [-5.7,5.7])for(const z of [-5.7,5.7]){
      b.tube(x,.226,z,.211,.412,navy);l.tube(x,.513,z,.168,.247,cyan)
    }
  }
  if(b.pos.length)b.done(g);if(l.pos.length)l.done(g,SHINE,false);
  return g
}



// Vehicle coordinates stay local to the deck. Parallax is driven by
// travelled distance, so drifting to a stop also stops the buildings.
function wheelhouse11(parent,b,l,w,d){
  const shell=0xdcd5be,red=0xd74e1d,seal=0x1c2a34,alu=0xadbec0,a=w/2,c=d/2;
  b.finish('lacquer').box(-.032,.593,0,w-.053,1.135,d-.042,shell,0,.114)
    .box(-.018,.396,0,w+.012,.291,d+.029,red)
    .box(-.027,1.127,0,w+.019,.128,d+.066,seal)
    .box(.052,2.235,0,w+.213,.208,d+.036,shell,0,.073)
    .box(.042,2.364,0,w+.258,.116,d+.054,red,0,.042);
  const ring=(s,v,u)=>[-a+.151+.048*u+(w-.312-.082*u)*v,1.142+1.028*u,s*(c-.036-.169*u)];
  for(const s of [-1,1]){
    for(let i=0;i<6;i++){
      const t=i/6,r=(i+1)/6;
      b.finish('glazing').quad(ring(s,t,0),ring(s,r,0),ring(s,r,1),ring(s,t,1),i%3?0x183749:0x203c4e)
       .coat('lacquer').rod(ring(s,t,0),ring(s,t,1),.051,shell,.043,8);
      if(i%3===1)b.coat('alloy').rod(ring(s,t+.069,.028),ring(s,t+.061,.756),.016,alu,.017,5)
    }
    b.finish('alloy').rod(ring(s,1,0),ring(s,1,1),.069,shell,.049)
     .rod(ring(s,0,1),ring(s,1,1),.048,alu)
     .rod([-.31,1.763,s*(c+.058)],[-.314,.409,s*(c+.05)],.026,alu)
     .rod([-a+.11,2.542,s*1.432],[a-.11,2.542,s*1.432],.026,alu);
    for(let j=-2;j<=2;j++)b.tube(j*1.29,2.467,s*1.432,.023,.159,alu,6);
    b.finish('tread').torus(s*1.975,1.012,c+.145,.382,.106,red);
    for(let i=0;i<4;i++){
      const t=i*PI*.5;
      b.coat('weave').box(s*1.975+.379*Math.cos(t),1.012+.379*Math.sin(t),c+.149,.242,.147,.231,0xffe9c6,[0,0,t],.036)
    }
    b.finish('iron').box(s*2.328,2.512,-.682,.534,.216,.741,0x455362,0,.049);
    for(let j=-2;j<=2;j++)b.box(s*2.328,2.627,-.682+j*.131,.472,.029,.051,seal)
  }
  for(const v of [0,1]){
    b.finish('glazing').quad(ring(-1,v,0),ring(1,v,0),ring(1,v,1),ring(-1,v,1),0x1c3948);
    for(const s of [-1,1]){
      const x=v?a-.134:-a+.144;
      b.finish('alloy').rod([x,1.153,s*.48],[x,2.14,s*.48],.032,alu)
    }
  }
  b.finish('iron').box(.017,2.474,-.33,1.9,.116,.43,seal,0,.051);
  for(const s of [-1,1]){
    const x=.512*s;
    b.box(x,2.61,-.33,.825,.239,.438,0x495961,0,.066)
     .rod([s*1.762,2.426,-.931],[s*1.834,3.711,-1.093],.026,alu,.009,6);
    l.box(x,2.679,-.331,.767,.21,.42,cityLit(s>0?0x2fb9fd:0xff4225),0,.062);
    for(const y of [2.348,2.012,1.68,1.348,.965,.605,.243])b.rod([-a+.2,y,.769],[-a-.047,y,.769],.023,alu)
  }
  b.coat('lacquer').tube(-1.736,2.626,-.218,.183,.446,shell,14,.155);
  const radar=group(parent,-1.736,2.991,-.218);
  new Body('shell').box(0,0,0,1.61,.179,.205,shell,0,.051).box(.212,.035,0,.092,.189,.217,red).tube(0,-.129,0,.143,.26,0x7b8e93).done(radar);
  parent.userData.radar11=radar;
  b.finish('alloy').box(2.164,2.536,.428,.81,.193,.937,alu,0,.071)
   .coat('glazing').box(2.16,2.64,.426,.653,.058,.788,0x183a4d,0,.023);
  for(let i=0;i<4;i++)b.box(2.16,2.68,.146+i*.181,.694,.031,.027,alu);
  b.finish();
  enamel(parent,'水上搜救',0,2.44,.654,2.477,.689,'#ea622a','#ffefce',-PI/2)
}
function bow11(g,b,l){
  // Rounded flaring bow. The walking deck and the turret still end at the
  // same rail. The prow extends beyond it as it did on the rescue launch.
  const edge=[[14,5.5],[14.92,4.989],[15.793,4.253],[16.613,3.318],[17.251,2.218],[17.646,1.139],[17.8,.012]];
  const point=(i,s,y,inset=0)=>[edge[i][0],y,(edge[i][1]-Math.min(inset,edge[i][1]*.92))*s];
  for(const s of [-1,1]){
    for(let j=0;j<edge.length-1;j++){
      const a=point(j,s,.051),c=point(j+1,s,.051),d=point(j+1,s,-.947,.468),e=point(j,s,-.947,.468);
      b.finish('paint').tri([14,.051,0],a,c,0x829395);
      b.finish('lacquer').quad(a,c,d,e,0xb5411c);
      b.finish('alloy').rod(a,c,.148,0xd6d4c3,.135,7)
       .rod(point(j,s,.843),point(j+1,s,.843),.053,0xc4cacc,.054,8)
       .rod(point(j,s,.49),point(j+1,s,.49),.029,0x87979f,.031,6)
       .rod(a,point(j,s,.849),.038,0xb7c2c4,.035,8);
      if(j===1||j===4)l.ov(...point(j,s,.884),.081,.059,.071,cityLit(s>0?0xff7951:0x65efad),0,7)
    }
    b.finish('tread').torus(14.833,.17,4.353*s,.466,.071,0x413d33,[PI/2,0,0]);
    b.finish('weave').torus(14.833,.243,4.353*s,.461,.043,0xc7a77c,[PI/2,0,0]);
    for(let j=0;j<3;j++)b.rod([14.1,.168,s*(2.25+j*.124)],[15.427,.164,s*.406],.033,0x88714f);
    for(const j of [-10.653,-5.573,2.03,8.906]){
      b.finish('iron').box(j,.103,5.109*s,.589,.18,.31,0x39464c,0,.035);
      for(const k of [-1,1])b.tube(j+.14*k,.241,5.111*s,.068,.16,0x344452,8,.08)
    }
    for(let i=0;i<12;i++){
      const x=-13.226+2.348*i;
      b.coat('alloy').box(x,.032,s*4.73,.124,.027,.499,0x819195)
    }
  }
  b.finish()
}

function rescueHull(root,plan,lights){
  const g=group(root,128,0,64),b=new Body(),l=new Body(),dark=0x1a2638,
    shell=0xe4dfcd,red=0xe65e23,chrome=0x839ba5,rail=0xbfcacc;
  b.box(0,-.65,0,28.38,1.24,11.28,dark,0,.089);
  b.box(0,-.152,0,28.48,.242,11.43,red);
  for(const s of [-1,1]){
    const z=5.5*s;
    b.box(0,.099,z,28.46,.276,.276,shell);
    b.box(0,.321,z+.068*s,28.44,.136,.14,red);
    b.box(0,.809,z,28.29,.078,.101,rail);
    b.box(0,.505,z,28.29,.049,.06,chrome);
    for(let i=0;i<15;i++){
      const x=i*2-14;
      b.tube(x,.522,z,.052,.606,rail,7);
      if(i%3===0){
        b.torus(x,.105,z+s*.19,.478,.134,dark);
        b.tube(x,.887,z,.096,.144,chrome,8);
        l.ov(x,.992,z,.087,.068,.083,cityLit(s>0?0xff6e32:0x42ffde),0,7);
      }
    }
    for(const x of [-8,4,11.2]){
      const p=z-s*.101;
      b.torus(x,.565,p,.387,.099,red);
      for(let i=0;i<4;i++){
        const a=PI*(.5*i+.25);
        b.box(x+.387*Math.cos(a),.565+.387*Math.sin(a),p,.208,.153,.216,shell,[0,0,a])
      }
    }
    b.rod([-14,.801,z],[-14,.799,0],.071,rail);
    b.rod([-14,.081,z*.5],[-14,.793,z*.5],.062,chrome);
    b.box(-14.57,.092,s*2.641,1.47,1.04,1.785,dark,0,.174);
    b.box(-14.71,.213,s*2.641,1.478,.169,1.786,red);
    for(let i=0;i<5;i++)b.box(-14.64+.153*i,.628,2.641*s,.092,.044,1.068,chrome);
    l.box(-14.33,.53,4.87*s,.122,.225,.34,cityLit(0xff7327))
  }
  bow11(g,b,l);
  b.tube(17.594,.457,0,.132,.794,chrome);
  l.ov(17.591,.954,0,.158,.14,.157,cityLit(0x79fbff));
  b.box(15.599,.196,0,1.019,.28,1.404,dark,0,.053);
  b.tube(15.66,.442,0,.295,.327,chrome);
  b.torus(15.67,.38,0,.445,.099,0xb79b6a,[PI/2,0,0]);
  b.done(g);l.done(g,SHINE,false);
  lights.push({x:126.54,y:2.85,z:60.96,k:0,r:2.07},{x:127.51,y:2.85,z:60.96,k:2,r:2.12});
}
function shoreCraft(root,q){
  const g=group(root,q.x,0,q.z),b=new Body(),l=new Body(),wreck=q.k==='wreck',
    ferry=q.k==='ferry',w=ferry?20:wreck?8.83:11,d=ferry?6.56:4.38,
    navy=0x182840,cream=0xe6e5cc,paint=ferry?0x187075:wreck?0x923427:0xe46322,wood=0x8e6446;
  b.box(0,-.374,0,w+.27,1.21,d+.34,paint,0,.27);b.box(0,.222,0,w,.061,d,wood);
  for(const s of [-1,1]){
    b.box(0,.012,s*d*.5,w,.302,.474,navy);
    b.box(0,.626,s*d*.5,w+.1,.73,.131,cream);
    b.box(0,.921,s*d*.5,w+.14,.148,.162,paint);
    for(let i=-1;i<=1;i++)b.torus(i*w*.37,.338,s*(d*.5+.23),.46,.136,navy);
    if(!(q.k==='passenger'&&s<0)){
      b.box(s*w*.5,.55,0,.171,.765,d,paint);
      b.box(s*w*.5,.923,0,.173,.087,d,cream)
    }
    if(ferry)for(let j=0;j<8;j++)b.box(-8.4+j*2.41,.738,s*1.63,1.73,.97,.642,0x49706a)
  }
  const tx=w*.283,sw=w*.28;
  b.box(tx,1.256,-.39,sw,2.02,d*.551,cream,0,.103);
  b.box(tx,1.673,-.39,sw+.054,.851,d*.561,navy);
  for(let j=0;j<=4;j++)b.box(tx+sw*(j/4-.5),1.651,-.39,.084,.93,d*.591,cream);
  b.box(tx,2.282,-.39,sw+.417,.26,d*.64,paint);
  b.tube(tx,3.129,-.268,.076,1.561,navy);
  l.ov(tx,3.99,-.268,.204,.211,.193,cityLit(wreck?0xff502e:0x93ffea));
  if(ferry){
    for(const s of [-1,1])for(const j of [-8,-4,0])b.tube(j,1.662,s*2.014,.097,2.87,cream);
    for(let j=-5;j<=5;j++)b.box(-4.312+j*.984,3.112,0,.989,.171,5.03,j%2?paint:cream);
    enamel(g,'江峡客渡',-4.21,3.237,0,6.14,1.832,'#275459','#ffefb5',-PI/2);
  }
  b.done(g);l.done(g,SHINE,false);
  g.rotation.set(wreck?.255:0,wreck?-.293:0,wreck?.147:0);return g
}
function metroCars(root){
  const body=new Body(),lit=new Body(),c=0xdddccf,rail=0x303c50,stripe=0xf7902c;
  for(let i=0;i<3;i++){
    const x=108.5+i*19.33;
    const g=group(root,x,0,64);
    body.box(x,-.49,64,19.09,.967,8.32,rail,0,.1);
    for(const s of [-1,1]){
      const z=64+4*s;
      body.box(x,.432,z,19.148,.838,.18,c);
      body.box(x,.473,z,19.17,.277,.221,stripe);
      body.box(x,.94,z,19.17,.153,.235,rail);
      for(let j=-4;j<=4;j++){
        const p=x+j*2.003;
        if(s<0){
          body.box(p,1.891,z,.122,2.51,.213,c);
          if(Math.abs(j)===2)body.box(p,1.921,z,1.99,1.911,.245,0x7a8890);
          if(Math.abs(j)===2)body.box(p,2.148,z,1.488,1.021,.254,rail);
          if(Math.abs(j)===2)body.box(p,1.868,z,.073,1.893,.26,c);
        }
        if(j%3===0)body.tube(p,1.49,64+s*2.1,.042,2.976,0xefe4be)
      }
      body.box(x,s<0?3.357:1.046,z,19.302,s<0?.569:.175,.25,c);
      lit.box(x,s<0?3.058:1.04,z+.114,19.12,.06,.258,cityLit(0x5ce7ef))
    }
    for(let j=-4;j<5;j++){
      body.torus(x+j*1.61,2.541,62.015,.153,.038,0xffb132);
      body.box(x+j*1.61,2.826,62.015,.055,.389,.067,rail)
    }
    body.box(x,3.05,62.015,14,.066,.066,rail);
    enamel(g,'0'+(i+1)+'   跨 江 线',0,3.59,-3.79,5.399,.935,'#112e53','#ffeeab',-.55)
  }
  for(const x of [99,157]){
    body.box(x,1.546,64,.236,3.123,8.282,c);body.box(x,1.346,64,.26,2.687,3.136,rail);
    body.box(x,1.784,64,.277,1.034,2.533,0x2a6580)
  }
  for(const s of [-1,1]){
    body.box(128,-1.149,64+2*s,147,.262,.445,rail);
    body.box(128,-1.64,64+2*s,147,.778,.11,c)
  }
  body.done(root);lit.done(root,SHINE,false)
}


// A strip of terraced roofs or highrises scrolls behind the playable geometry.
// Raised levels look down onto shorter, darker towers below the platform.
function riverScape(root,plan){
  const {l,r,t,b,w,d,style,s}=plan,boat=style==='boat',train=style==='train',
    move=boat||train,home=style==='residence',street=style==='neon'||style==='dawn',upper=style==='roof'||style==='sky',
    amber=0xffaf47,aqua=0x27caff,pink=0xff367b,lights=[amber,aqua,pink,0xf3d079,0x716bff,0x39e8d3],
    depth=boat?-.47:train?-12.51:home?-10.1:street?-.34:-19.1;
  const rand=seeded(337),far=group(root);
  const city=new Body(),dots=new Body(),dark=0x172238;
  const tower=(x,z,y,width,height,face,night=true)=>{
    const top=y+height,tone=lights[Math.floor(rand()*lights.length)],cityColor=[0x263450,0x2a3744,0x324262,0x35314d,0x173141][face%5];
    city.box(x,(top+y)*.5,z,width,height,width*.835,cityColor);
    city.box(x,top+.138,z,width*.91,.272,width*.759,0x49516a);
    city.box(x+width*.23,top+.492,z-.119*width,width*.382,.516,.234*width,dark);
    if(night)dots.box(x,top-.35,z,width+.12,.145,width*.835+.12,tone);
    const rows=Math.min(12,Math.ceil(height/1.47));
    for(let v=0;v<rows;v++){
      const h=top-.831-v*1.31,sign=rand()<.43;
      for(let j=-2;j<3;j++){
        if(rand()>.72)continue;
        dots.box(x+width*j*.181,h,z+width*.42,width*.117,.457,.057,
          tint(sign?tone:0xf3df9e).clone().multiplyScalar(night?.14+.51*rand():.054+.21*rand()))
      }
    }
    if(night){
      dots.box(x+width*.436,top-height*.5,z+width*.422,.127,height,.09,tone);
      city.tube(x-width*.296,top+1.22,z,.088,2.44,0x50566e);
      dots.box(x-width*.296,top+2.538,z,.245,.245,.245,pink)
    }
  };
  const lightsOn=style!=='dawn'&&!home;
  if(move){
    // The repeating strip is longer than both the camera and the vehicle.
    const start=plan.x-55;
    for(let i=0;i<16;i++){
      const x=start+i*7,z=t-(boat?14:5.74)-rand()*1.427;
      if(boat&&i%5<3){
        const levels=2+Math.floor(rand()*3);
        for(let j=0;j<levels;j++){
          const h=j*1.963,k=z-j*.85;
          city.box(x,h+.763,k,6.87,2.1,4.723,0x653329);
          for(let a=-2;a<=2;a++){
            city.box(x+a*1.26,h+.801,k+2.353,.122,1.983,.219,0x321c24);
            dots.box(x+a*1.26+.6,h+.693,k+2.369,.914,.812,.102,a%2?0x9a4c22:0xfda941)
          }
          city.box(x,h+1.724,k+1.77,7,.261,2.633,0x222635,[.247,0,0]);
          dots.box(x,h+1.311,k+3.041,7.01,.113,.175,amber);
          dots.box(x,h+.002,k+2.487,6.95,.124,.099,0xf98627);
          for(const f of [-1,1]){
            city.box(x+f*3.107,h+1.724,k+2.806,.972,.24,.821,0x202336,[.24,0,.35*f]);
            dots.ov(x+f*2.789,h+.89,k+3.075,.218,.315,.223,0xf8482a,0,7)
          }
        }
      }else tower(x,z,depth,6+rand(),boat?rand()*13.3+2:rand()*11.5+11,i);
      if(i%4===1){
        const x2=x+2,z2=t-(boat?12:.4);
        city.box(x2,depth*.5-.5,z2,1.27,Math.abs(depth)+.4,1.31,dark);
        city.box(x2,1.634,z2-2.2,.628,5.86,.624,0x722645);
        dots.box(x2+.204,1.68,z2-1.86,.184,5.82,.108,0xed3456)
      }
    }
  }else{
    const c=plan.x,z=plan.z,full=upper||style==='terrace'||home;
    if(!street||style==='dawn')city.box(c,depth-1.3,z,w+120,1.941,d+100,street?0x46565e:0x101e37);
    const n=Math.floor((w+74)/8);
    for(let i=0;i<n;i++){
      const x=l-30+i*8;
      tower(x,t-5.55-rand()*5.9,depth,7.31,full?5+rand()*18:4+rand()*8,i,lightsOn);
      if(full)tower(x,b+1+rand()*5,depth,7.39,5+rand()*Math.abs(depth)*.54,i,lightsOn)
    }
    if(upper){
      // lit traffic and roof tiles are visible through the two open spans
      for(let j=-5;j<9;j++){
        const x=plan.x-14+j*5.3;
        tower(x,t+1+rand()*9,depth,4.43,3.4+rand()*7,j+5);
        tower(x,b-10+rand()*9,depth,4.43,2.6+rand()*8,j+6);
        for(let i=-5;i<=5;i++)dots.box(x+i*.6,depth+.033,plan.z+Math.sin(j*.43)*2+(i%2),.32,.073,.167,i%2?aqua:amber)
      }
    }
    const flat=style==='garage'||style==='studio'||style==='food'||style==='atrium';
    for(const f of [-1,1]){
      const a=f<0?l:r;
      if(plan.shore&&f>0)continue;
      city.box(a+.29*f,-.92,z,.56,2.97,d+.95,0x4f5c76);
      if(flat)city.box(a+.98*f,.377,z,1.326,3.002,d+.95,0x444f62)
    }
    const edge=(x,z,w,y=0)=>{
      city.box(x,y-.512,z,w,1.269,.289,0x3d5866);
      city.box(x,y+.813,z,w,.112,.18,0xa5b6bd);
      for(let i=-w/2;i<=w/2;i+=2.4)city.box(x+i,y+.512,z,.091,.952,.143,0x485466);
      if(lightsOn)dots.box(x,y+.211,z,w,.081,.21,aqua)
    };
    if(upper){
      const q=plan.blocks.find(q=>q.k==='void');
      for(const a of [t,b]){
        edge((l+q.l)/2,a,q.l-l);edge((r+q.r)/2,a,r-q.r)
      }
      for(const q of plan.blocks.filter(q=>q.k==='void')){
        const z=q.z<plan.z?q.b:q.t;
        edge(q.x,z,q.w);
        for(const x of [q.l,q.r]){
          city.box(x,.032,q.z,.235,.875,q.d,0x304c5f);
          dots.box(x,.557,q.z,.181,.173,q.d,pink)
        }
      }
    }else if(plan.shore){
      for(const z of [t,b])edge((l+111)/2,z,111-l,roadLevel(plan,73,z));
      for(const q of plan.shore){
        const s=q.z<65?-1:1,h=s<0?q.b:q.t;
        const x=(Math.min(q.r,plan.r)+q.l)/2;
        const rise=roadLevel(plan,x,h);
        edge(x,h,Math.min(q.r,plan.r)-q.l,rise);
        city.box(q.l,rise+.009,h+s,.21,.934,2.19,0x415669);
        dots.box(q.l,rise+.472,h+s,.216,.11,2.17,s<0?0x55f7ff:0xffbe75);
        city.tube(q.l,rise+.382,h,.174,1.432,dark);dots.tube(q.l,rise+1.179,h,.168,.197,amber)
      }
      for(let i=-3;i<4;i++){
        city.torus(r+.2,.029,65+i*2.55,.453,.156,dark,[0,PI/2,0],12);
        city.box(r,.071,65+i*2.55,.57,.15,2.56,i%2?0x42525b:0xe6ad48)
      }
    }else{
      edge(c,t,w,roadLevel(plan,c,t));
      if(!street)edge(c,b,w);
      else for(let j=l;j<r;j+=3.64){
        city.tube(j,.422,b+.095,.167,1.85,0x2e4556);
        dots.tube(j,1.28,b+.095,.175,.156,amber);
        city.torus(j,-.13,b+.323,.432,.129,dark)
      }
    }
    if(style==='roof'){
      for(const [x,z] of [[88,42],[184,42]]){
        city.box(x,5.35,z,18.5,7.14,.752,dark);
        for(const n of [-1,1])city.box(x+n*6.5,2.656,z,.442,5.28,.457,0x53606c);
        enamel(far,'天台接应',x,5.83,z+.418,17.58,5.47,'#173553','#75fff3',0);
        dots.box(x,8.971,z,18.639,.192,.865,pink)
      }
    }
    if(style==='neon'&&!plan.shore){
      for(const [x,z] of [[43,23],[180,21],[82,21]]){
        city.box(x,7.637,z,3.092,15.02,1.15,0x18223d);
        enamel(far,'不要靠岸',x,8.64,z+.664,2.85,11.05,'#201536','#ff5e9a',0,true)
      }
    }
  }
  city.done(far,PLAIN,false);dots.done(far,SHINE,false);
  if(!move)return null;
  const twin=far.clone();root.add(twin);
  return g=>{
    const tr=g.city.train?.time||0;
    const m=g.city.boat?.miles??(tr<15?tr*10:150+10*(1-Math.exp(15-tr)));
    const offset=(m*.834+56)%112-56;
    far.position.x=-offset;twin.position.x=112*Math.sign(offset||1)-offset
  }
}


// Story props have a hinge or a moving hull. No geometry is scaled to
// hide a doorway. Their rest position is recovered from the active task.
function riversideProp(root,q){
  const {x,z,k}=q,p=group(root,x,0,z),b=new Body(),l=new Body(),blue=0x1c2e47,
    gray=0x7e94a1,cream=0xf4e6c7,wood=0x976132,warm=0xffb847,red=0xf53138,teal=0x62e9ee;
  const rail=(ax,az,bx,bz,y=0)=>{
    for(const h of [.44,.89])b.rod([ax,h+y,az],[bx,h+y,bz],.041,gray);
    const n=Math.ceil(Math.hypot(ax-bx,az-bz)/1.36);
    for(let i=0;i<=n;i++)b.tube(lerp(ax,bx,i/n),.46+y,lerp(az,bz,i/n),.053,.914,blue)
  };
  if(k==='porterGate'){
    const door=group(p),leaf=new Body();
    for(const s of [-1,1]){
      b.box(2.487*s,1.626,0,.264,3.28,.522,0x583127);
      b.rod([s*2.5,2.29,0],[s*1.72,3.32,0],.101,wood);
      b.box(2.487*s,.318,0,.491,.676,.561,0x857e7c);
      l.ov(s*2.03,2.549,.521,.318,.386,.319,cityLit(0xf4340e,2.76));
      for(const y of [2.163,2.929])b.tube(s*2.03,y,.521,.139,.101,0xe8b356);
      l.tube(s*2.03,1.933,.521,.039,.379,0xff8223)
    }
    for(let i=-3;i<=3;i++)b.box(0,3.62-Math.abs(i)*.136,.292*i,6.14,.137,.352,blue,[Math.sign(i)*.44,0,0]);
    l.box(0,3.147,.996,6.11,.055,.087,warm);
    for(let i=0;i<14;i++)leaf.box(0,-.107-i*.138,0,4.669,.134,.117,i%2?0x546172:0x67727d);
    leaf.box(0,-2,0,4.742,.17,.231,blue);
    leaf.done(door);enamel(p,'下河梯坎',0,3.84,.074,3.968,1.131,'#621d1b','#ffd089',-1.52);
    // The lower shutter rolls up behind the fascia.
    door.position.y=3.01;
    p.userData.step=g=>{door.scale.y=g.city.goal.key==='porter'?1-.84*smooth(0,1.68,g.hold):.15}
  }else if(k==='junction'){
    // Composite stone overlook and a hand-lifted traffic boom.
    for(const s of [-1,1]){
      b.box(s*3.42,1.381,0,.435,2.762,.637,gray);b.box(s*3.42,2.68,0,.594,.189,.695,cream);
      l.box(s*3.42,1.39,.34,.105,2.193,.03,warm)
    }
    b.box(0,1.611,0,6.38,1.85,.49,0x473d42);
    enamel(p,'朝天门广场',0,1.706,.53,6.169,1.413,'#472934','#ffde90',-.35);
    b.box(-4,.631,4.99,.537,1.261,.614,0xe49332);
    const boom=group(p,-4,1.016,4.99),bar=new Body();
    for(let j=0;j<11;j++)bar.box(0,0,.38+.717*j,.177,.201,.72,j%2?red:cream);
    bar.done(boom);p.userData.step=g=>{boom.rotation.x=-1.47*(g.city.goal.key==='muster'?smooth(0,2.62,g.hold):1)}
  }else if(k==='wharf'){
    for(const s of [-1,1]){
      const z=s*3.6+1.32;
      rail(-5,z,5,z);l.box(0,.61,z,10.06,.073,.105,s>0?warm:teal);
      b.tube(-4,1.37,z,.147,2.76,blue);l.ov(-4,2.76,z,.208,.248,.21,cream)
    }
    for(let j=0;j<16;j++)b.box(j*.624-4.68,.022,1.31,.598,.062,6.91,j%2?0x876749:0x7f573a);
    enamel(p,'两江小渡',-2.6,1.61,-2.22,4.69,1.18,'#23434e','#fff6d7',-.46);
    const plank=group(p,5.02,.08,1.32),lid=new Body();
    lid.box(3.14,0,0,6.34,.112,4.28,gray);
    for(let i=0;i<17;i++)lid.box(.23+i*.36,.061,0,.168,.042,4.15,i%2?0x475568:0x67675e);
    for(const s of [-1,1]){
      for(let i=0;i<12;i++)lid.box(.27+i*.52,.13,s*2.08,.52,.173,.22,i%2?0x172230:warm);
      for(let i=0;i<=4;i++)lid.tube(.1+i*1.495,.457,s*2.12,.046,.93,cream,6);
      lid.box(3.09,.932,s*2.12,6.1,.065,.075,warm)
    }
    lid.done(plank);
    p.userData.step=g=>{const t=g.city.goal;
      plank.rotation.z=.023+(g.city.departure?1.3*smooth(.1,1.45,g.hold):t.key==='muster'?1.24:t.key==='landing'?1.24*(1-smooth(0,t.hold,g.hold)):0)}
  }else if(k==='stairRise'){
    const span=Math.hypot(61.56-50.13,4.09),stride=span/26;
    for(const s of [-1,1]){
      rail(s*3.41,-span/2,s*3.41,span/2);
      l.box(s*3.41,.931,0,.13,.081,span,teal)
    }
    enamel(p,'上 街',0,.091,2.47,3.26,1.228,'#422b24','#ffdd9d',-PI/2)
  }else if(k==='plank'){
    const ferry=shoreCraft(p,{x:6.53,z:0,k:'passenger'}),mooring=group(p),strands=new Body();
    enamel(ferry,'两江小渡',3.13,2.433,-.395,3.323,1.137,'#923d2d','#ffefd0',-PI/2);
    sweep(strands,[[-5.28,.72,-2.61],[-3.26,.284,-2.56],[-.07,.534,-2.19],[1.02,1.01,-1.98]],.079,0xe9c686,{rings:9,n:11});
    for(let j=0;j<3;j++)strands.torus(-5.257,.529+.076*j,-2.61,.432,.042,0xe1b975,[PI/2,0,0]);
    strands.done(mooring);
    const dropped=group(p,-3.27,.113,.234);
    porterStick(dropped);dropped.rotation.set(1.6,-.12,.87);
    const grab=group(ferry,-4.56,.934,2.163),rope=new Body();
    for(let j=0;j<4;j++)rope.torus(j*.054,.121,0,.272,.048,red,[0,1.51,0],11);
    rope.rod([.042,.134,.204],[0,-.496,.496],.049,red);rope.done(grab);
    p.userData.step=g=>{
      const d=g.city.departure;
      mooring.visible=!d||d.rope;
      dropped.visible=!!d?.drop;grab.visible=!!d&&!d.rope;
      ferry.position.set(6.53+(d?.drift||0),-.037+.058*Math.sin(g.time*2.25),0);
      ferry.rotation.z=.021*Math.cos(g.time*1.71)
    }
  }
  if(b.pos.length)b.done(p);if(l.pos.length)l.done(p,SHINE,false);
  return p
}

// The tender shares one deck-space origin with the towline hit tests.
// Passengers stay on the tender as the water and the banks stream past.
function rescueTender(root){
  const raft=group(root),craft=shoreCraft(raft,{x:0,z:0,k:'boat'});
  craft.scale.setScalar(.665);
  const people=['tenant','auntie','staff'].map((role,i)=>{
    const rig=new CourierRig(raft,role);
    rig.shadow.visible=false;
    return {rig,person:{x:-2.36+i*1.04,z:i===1?-.41:.407,a:1.23+i*.47,hp:1,free:false,phase:i*1.63,v:0}}
  });
  const tether=group(root,140.317,.71,58.55),rope=new Body(),life=new Body(),spray=group(raft),foam=new Body();
  for(const s of [-1,1]){
    rope.rod([s*.165,0,0],[s*.165,-.33,.53],.053,0xd3913f);
    rope.rod([s*.165,-.33,.53],[s*.27,0,1],.052,0xffce72);
    if(s>0)life.rod([-3,.6,1.32],[-2.93,.606,-1.28],.062,0xafb6a7);
    for(let i=0;i<13;i++){
      const x=2.89-i*.734,z=(1.51+i*i*.00233)*s;
      foam.ov(x,-.153,z,.45,.043,.068,i%3===0?0x9cbdb4:0x568593,.11*s,6);
      foam.ov(x+.415,-.18,z+.244*s,.205,.062,.054,0x44869e,0,6)
    }
  }
  for(let j=0;j<3;j++){
    life.box(-2.34+j*1.04,.36,.07,.52,.471,1.76,0xce6627,0,.064);
    life.torus(-2.46+j*1.19,.472,1.523,.291,.075,0xff6a1e)
  }
  rope.done(tether);life.done(raft);foam.done(spray,SHINE,false);
  const beacon=new Body();beacon.ov(2.07,2.662,-.184,.22,.22,.22,0xff6f2e);
  const bulb=group(raft);beacon.done(bulb,SHINE,false);
  const y=V(0,0,1),to=V();
  return g=>{
    const b=g.city.boat,t=g.time;
    raft.visible=!!b?.rescue;tether.visible=raft.visible&&b.cable>0;
    if(!raft.visible)return;
    const {x,z}=b.skiff;
    raft.position.set(x+.059*Math.sin(3*t),.066*Math.sin(2.6*t)+b.jolt*.102,z);
    raft.rotation.set(.037*Math.sin(2*t)+.124*b.jolt*Math.cos(22*t),.025*Math.sin(2.31*t),-.016*Math.sin(t*3));
    const end=to.set(3.48,.596,1.344).applyQuaternion(raft.quaternion).add(raft.position).sub(tether.position);
    tether.scale.z=end.length();tether.quaternion.setFromUnitVectors(y,end.normalize());
    spray.position.x=-((b.miles*.7)%.734);spray.visible=b.pace>.29;
    bulb.visible=(t*2.7)%1<.38||b.jolt>0;
    for(const [j,{rig,person}] of people.entries()){
      const u=g.city.travellers.find(u=>u.id==='tender'+j);
      rig.root.visible=!!u&&u.hp>0;
      if(!rig.root.visible)continue;
      person.hit=u.hit;rig.pose(person,t+person.phase);
      rig.root.scale.setScalar(.818);rig.root.position.y=.287
    }
  }
}


// Glass and its substructure are separate meshes. The same three slots
// that update the flow field remove polygons here, exposing the river city.
class Skybridge{
  constructor(root,plan,lights){
    const deck=this.deck=group(root);deck.name='玻璃连桥';
    this.lights=[];this.panels=[];
    const girder=new Body(),trim=new Body(),edge=0x25394b,rail=0x68899b,ice=0x8ef3ff;
    // Batch all fixed bays in one transparent pass. Only the nine pieces
    // that can actually break need individual visibility switches.
    const pane=new T.MeshBasicMaterial({transparent:true,opacity:.415,depthWrite:false,vertexColors:true});
    const fixed=new Body();
    const glazing=(parent,l,r,t,b)=>{
      const w=r-l,d=b-t,x=(l+r)/2,z=(b+t)/2;
      const moving=parent!==deck,fill=moving?new Body():fixed,fillet=moving?new Body():girder;
      fill.quad([l,-.035,t],[l,-.035,b],[r,-.035,b],[r,-.035,t],0x549cae);
      for(const i of [-1,1]){
        fillet.box(x+i*w*.5,-.004,z,.072,.071,d,rail);
        fillet.box(x,-.008,z+i*d*.5,w,.068,.068,edge);
        for(const j of [-1,1]){
          fillet.tube(x+i*(w/2-.125),.006,z+j*(d/2-.125),.052,.046,0xdad8b8,6)
        }
      }
      for(const i of [0,.25]){
        const px=x-w*.23+i,half=.046+i*.208,dz=d*.372,dx=dz*.318;
        fill.quad([px+dx-half,.003,z-dz],[px-dx-half,.003,z+dz],
          [px-dx+half,.003,z+dz],[px+dx+half,.003,z-dz],0xb2eff4)
      }
      if(moving){fillet.done(parent,PLAIN,false);fill.done(parent,pane,false)}
    };
    // Static bays use merged support beams. Two possible fracture
    // directions share a centre pane so no overlaid transparent surfaces.
    let start=99;
    const bays=(l,r)=>{
      const n=Math.ceil((r-l)/3.4);
      for(let j=0;j<n;j++){
        const x=l+(r-l)*j/n,end=l+(r-l)*(j+1)/n;
        girder.box(x,-.34,64,.158,.443,8,edge);
        for(const z of [60,64])glazing(deck,x,end,z,z+4)
      }
    };
    for(const [i,x] of GLASS_X.entries()){
      const q=glassPanel(i,1);bays(start,q.l);start=q.r;
      const row={};this.panels.push(row);
      for(const b of [-1,0,1]){
        const part=row[b]=group(deck);
        glazing(part,q.l,q.r,b<0?60:b===0?63.45:64.55,b>0?68:b===0?64.55:63.45)
      }
      for(const side of [-1,1]){
        const a=glassPanel(i,side),shards=group(deck),bits=new Body();
        row['gap'+side]=shards;shards.visible=false;
        const rand=seeded(512+i);
        for(let n=0;n<21;n++){
          const x=lerp(a.l,a.r,n/21),z=side>0?a.t:a.b,cut=.08+.46*rand();
          bits.tri([x,-.02,z],[x+.27,-.02,z],[x+.16,-.03-rand()*.22,z+cut*side],n%3===0?ice:0x7aaad4)
        }
        for(const x of [a.l,a.r])for(let n=0;n<11;n++){
          const z=a.t+n*.406,dx=(x===a.l?1:-1)*(.1+rand()*.28);
          bits.tri([x,0,z],[x,-.04,z+.34],[x+dx,-.21,z+.18],n%3===0?0xe6ffff:0x4fb0cf)
        }
        bits.done(shards,SHINE,false)
      }
      for(const end of [q.l,q.r]){
        girder.box(end,-.248,64,.117,.372,8,rail);
        for(const z of [60.19,67.81])trim.box(end,.042,z,.47,.047,.117,0xffb23a)
      }
    }
    bays(start,143);
    for(const z of [60.24,67.76]){
      girder.box(121,-.33,z,44,.56,.28,edge);trim.box(121,.011,z,44,.066,.062,ice);
      for(let i=0;i<35;i++)trim.box(99.88+i*1.25,.061,z,.64,.036,.165,0x8ae2fc)
    }
    fixed.done(deck,pane,false);girder.done(deck,PLAIN,false);trim.done(deck,SHINE,false);
    this.gate=group(deck,99.5,0,64);
    const door=new Body(),warning=new Body();
    for(const s of [-1,1]){
      door.box(0,1.04,s*3.75,.57,2.13,.48,edge,0,.064);
      warning.box(0,1.994,s*3.75,.63,.167,.51,0xff4734)
    }
    for(let j=0;j<5;j++)door.box(0,.235+j*.295,0,.338,.28,7.46,j%2?0x364b5a:0x142a3e,0,.04);
    for(let j=-7;j<=7;j++)warning.box(0,1.56,j*.48,.38,.13,.33,0xff5949);
    door.done(this.gate,PLAIN,false);warning.done(this.gate,SHINE,false);
    this.gate.visible=false;
    this.createCrawler(deck);
    // Three reusable bursts, not a new mesh or physics body per fragment.
    this.splinters=[];
    const rng=seeded(274);
    for(let j=0;j<3;j++){
      const pieces=new Body();
      for(let i=0;i<9;i++){
        const x=rng()*3.8-1.9,z=rng()*2.7-1.35,len=.13+.38*rng();
        pieces.tri([x,0,z],[x+.11,len*.66,z-.061],[x+len,0,z-.18],i%2?0xdeffff:0x7bceef)
      }
      const bits=pieces.done(deck,SHINE,false);bits.visible=false;this.splinters.push(bits)
    }
    this.beacons(root,plan,lights)
  }
  beacons(root,plan,lights){
    // Four electrical circuits trip one by one during the hunt.
    const box=new Body();
    for(const x of [56,67,78,89,151,162,173,184,195])for(const z of [55.2,73.4]){
      const circuit=(Math.floor((x-56)/11)+(z>64?2:0))%4;
      const lamp=group(root,x,.077,z);
      box.box(x,.027,z,1.47,.058,.31,0x194554);
      const b=new Body();b.box(0,0,0,1.19,.046,.112,0x75f2ff);b.done(lamp,SHINE,false);
      const l={x,y:.08,z,k:3,r:1.97,lamp,circuit};
      lights.push(l);this.lights.push(l)
    }
    for(const o of plan.blocks.filter(f=>f.k==='fan')){
      for(const s of [-1,1]){
        const x=o.x+s*(o.w/2-.118),z=o.z+s*(o.d/2-.105);
        box.box(x,o.h/2,z,.249,o.h+.082,.271,0xf59227);
        for(let j=0;j<4;j++)box.box(x,.24+j*.52,z,.267,.179,.288,0x252537,[.25,0,0]);
        const b=new Body(),lamp=group(root,x,o.h+.24,z);
        b.tube(0,0,0,.122,.215,0xffc756);b.done(lamp,SHINE,false);
        const l={x,y:o.h+.21,z,k:1,r:1.3,lamp,circuit:(o.id+(s>0?2:0))%4};
        lights.push(l);this.lights.push(l)
      }
    }
    box.done(root,PLAIN,false)
  }
  createCrawler(parent){
    // Seen from above through the glass. The torso stays below the deck,
    // then one set of articulated talons reaches up through a broken pane.
    const body=this.body=group(parent),b=new Body(),light=new Body(),skin=0x0c1125,ridge=0x263252;
    b.ov(0,0,0,1.39,.42,.719,skin);
    b.ov(1,.03,0,.54,.52,.533,ridge);
    this.paws=[];
    for(const s of [-1,1]){
      b.ov(.55,-.07,.548*s,.7,.43,.437,skin);
      b.rod([-.81,.03,s*.34],[-1.35,-.07,s*.76],.31,ridge,.206);
      b.rod([-1.35,-.07,s*.76],[-2.021,-.12,s*.57],.193,skin,.108);
      light.box(1.228,.492,.19*s,.394,.121,.152,0xff254f,s*.32);
      const paw=group(body,.637,.033,s*.711),claw=new Body(),nails=new Body();
      claw.rod([0,0,0],[.251,.012,.684*s],.317,ridge,.188);
      claw.rod([.251,.012,.684*s],[1.044,.024,.61*s],.294,skin,.216);
      claw.ov(1.094,.018,.61*s,.384,.216,.32,skin);
      for(const j of [-1,0,1]){
        const dx=1.664-.123*Math.abs(j),z=s*(.61+.22*j);
        nails.rod([1.171,.143,z],[dx,.198,z+.089*j*s],.101,0xeed7a4,.071);
        nails.rod([dx,.198,z+.089*j*s],[dx+.15,.488,z+.077*j*s],.083,0xff7162,.009)
      }
      claw.done(paw,PLAIN,false);nails.done(paw,SHINE,false);this.paws.push({paw,s})
    }
    body.scale.setScalar(1.17);
    b.done(body,PLAIN,false);light.done(body,SHINE,false)
  }
  update(g,v){
    const a=g.anchor?.roof,h=a?.shadow,q=a?.crack;
    const circuit=g.boss?.hunting?clamp(Math.floor((6-g.boss.left)*1.37)+1,0,4):0;
    for(const l of this.lights)l.lamp.visible=l.circuit>=circuit&&v.near(l.x,l.z,4.5);
    const holes=g.island.gaps||[];
    this.deck.visible=v.near(121,64,27);
    this.gate.visible=g.island.shutter;
    if(holes.length!==this.broken){
      this.broken=holes.length;
      for(const [i,row] of this.panels.entries()){
        for(const s of [-1,0,1])row[s].visible=!holes[i]||s===-holes[i].side;
        for(const s of [-1,1])row['gap'+s].visible=holes[i]?.side===s
      }
    }
    if(holes.length&&a?.nextBreak>g.boss?.age&&this.slash?.i!==holes.length-1)this.slash={...holes.at(-1),until:g.time+.69};
    const slash=this.slash?.until>g.time?this.slash:null;
    for(const [i,bits] of this.splinters.entries()){
      bits.visible=!!slash;
      if(!slash)continue;
      const u=1-(slash.until-g.time)/.69;
      bits.rotation.y=(i-1)*u*.54;bits.rotation.x=.175*Math.sin(u*9+i);
      bits.position.set(slash.x+u*(i-1)*.78,.12+u*(3.89+i*1.59)-8.62*u*u,slash.z+u*(1-i)*slash.side);
      bits.scale.setScalar(1-.88*u*u)
    }
    this.body.visible=!!h;
    if(!h)return;
    const t=g.time,force=q?1-clamp((q.end-g.boss.age)/q.span,0,1):0;
    this.body.position.set(slash?slash.x-1.1:h.x-(q?1.77:0),-.754+.088*Math.cos(t*8),slash?slash.z:h.z-.436);
    this.body.rotation.y=q||slash?0:-h.a;
    for(const {s,paw} of this.paws){
      paw.rotation.z=slash?.79:.03+.19*Math.cos(t*8+s*1.53)+force*.21;
      paw.rotation.y=.27*Math.sin(t*8+s*1.53)
    }
  }
}


// A scene has exclusive ownership of its ground atlas, merged prop meshes,
// signs and pickup batches. Releasing only these keeps the squad, controls,
// shadows, shared outline shader and input context alive between floors.
function releaseLocation(map){
  if(!map)return;
  map.releaseWindow?.();
  map.root.removeFromParent();
  const keep=new Set([PLAIN,STEEL,SHINE,shadeMat,...signCache.values()]),keepGeo=new Set([unitPlane,boxForm,...forms.values()]);
  const mats=new Set(),mesh=new Set(),textures=new Set();
  map.root.traverse(o=>{
    if(o.isInstancedMesh)o.dispose();
    if(o.geometry&&!keepGeo.has(o.geometry))mesh.add(o.geometry);
    if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material])if(!keep.has(m))mats.add(m)
  });
  for(const m of mats){
    if(m.map&&m.map!==softTexture)textures.add(m.map);
    m.dispose()
  }
  for(const g of mesh)g.dispose();
  for(const t of textures)t.dispose();
  map.root.clear()
}
// In narrow streets the next roof can cover the active floor. Trim only
// the neighbouring facade where it projects through that floor, using
// parallel camera planes. No building transforms or gameplay rays change.
function roomWindow(scene,view,room){
  if(scene.windowRoom===room)return;
  scene.windowRoom=room;
  if(scene.releaseWindow){scene.releaseWindow();scene.releaseWindow=null}
  if(!room)return;
  const rise=cityRise(scene.plan,room.x,room.z),k=view.cos/view.sin;
  const dx=view.sa*k,dz=view.ca*k;
  const bounds=[room.l-.066,room.r+.47,room.t-1.95,room.b+.08,rise];
  const [l,r,t,b]=bounds;
  const planes=[
    new T.Plane(V(-1,dx,0),l-dx*rise).normalize(),
    new T.Plane(V(1,-dx,0),dx*rise-r).normalize(),
    new T.Plane(V(0,dz,-1),t-dz*rise).normalize(),
    new T.Plane(V(0,-dz,1),dz*rise-b).normalize()
  ];
  const mats=new Map(),restore=[],walls=[];
  const windowMat=m=>{
    if(mats.has(m))return mats.get(m);
    const copy=m.clone();copy.clippingPlanes=planes;copy.clipIntersection=true;
    mats.set(m,copy);return copy
  };
  for(const a of scene.objects){
    const {o,prop,outside}=a;
    if(!outside||room===o||o.upper)continue;
    const h=(o.visualH||o.h)+prop.position.y-rise;
    if(o.l>r+.76||o.r-dx*h<l-.76||o.t-dz*h>b+.76||o.b<t-.76)continue;
    a.window=bounds;walls.push(a);
    outside.traverse(m=>{
      if(!m.material)return;
      restore.push([m,m.material]);
      m.material=Array.isArray(m.material)?m.material.map(windowMat):windowMat(m.material)
    })
  }
  if(!walls.length)return;
  view.r.localClippingEnabled=true;
  scene.releaseWindow=()=>{
    view.r.localClippingEnabled=false;
    for(const a of walls)a.window=null;
    for(const [mesh,mat] of restore)mesh.material=mat;
    for(const mat of mats.values())mat.dispose()
  }
}
// An exterior always keeps its depth. Only crossing the threshold can
// exchange it for the interior. SquadLocator handles actors in blind alleys.
class CityScene{
  constructor(view,g){
    const plan=this.plan=g.city.plan,root=this.root=group(view.scene),lamps=this.lamps=[];
    root.name=plan.name;
    const ground=terraceGround(root,plan);
    towerFrame11(root,plan,lamps);
    edgeSteel11(root,plan,lamps);
    ground.receiveShadow=true;
    if(['dawn','boat','neon'].includes(plan.style))this.river=riverskin(root,plan,view.night.uniforms.squall.value);
    if(plan.id==='roof')this.bridge=new Skybridge(root,plan,lamps);
    this.travel=riverScape(root,plan);this.pylon=qiansimen(root,plan);
    if(plan.style==='boat')rescueHull(root,plan,lamps);
    if(plan.style==='train')metroCars(root);
    this.objects=plan.blocks.filter(o=>o.k!=='rail'&&o.k!=='void').map(o=>{
      const prop=group(root,o.x,0,o.z);
      terraceProp(prop,plan,o);
      if(o.k==='monument'){this.memorial12=monument12(prop,o,lamps);return {o,prop}}
      if(o.k!=='shop'){localObstacle(prop,o,lamps);return {o,prop}}
      const outside=group(prop);
      if(o.upper)return {o,prop,outside,inside:null};
      if(plan.style==='residence')apartmentFront(outside,o,lamps);
      else{
        if(plan.id==='centre')yilingFront(outside,o,lamps);
        else if(plan.id==='cape'&&o.facility==='quay1')crystalFront(outside,o,lamps);
        else if((plan.id==='cliff'&&['south0','south1','south2','north0'].includes(o.facility))||
          (plan.id==='eastbank'&&['hill1','lower0','lower1','lower2'].includes(o.facility)))hillShop(outside,o,plan,lamps);
        else streetFront(outside,o,plan,lamps);
        entranceDetail(prop,o);
        if(o.sideEntry){
          const edge=group(prop,o.sideEntry.x-o.x,0,o.sideEntry.z-o.z);edge.rotation.y=PI/2;
          entranceDetail(edge,{d:0})
        }
      }
      return {o,prop,outside,inside:null}
    });
    this.props=[];
    for(const a of [...plan.details,...plan.marks]){
      const boat=['boat','ferry','wreck'].includes(a.k);
      const riverProp=['porterGate','junction','wharf','plank','stairRise'].includes(a.k);
      const prop=riverProp?riversideProp(root,a):boat?shoreCraft(root,a):['landing','panel','mat','album'].includes(a.k)?landingPieces(root,a):streetDetail(root,a,plan,lamps);
      terraceProp(prop,plan,a);
      this.props.push({a,boat,prop,room:g.island.roomAt(a)});
      if(a.k==='ferry')this.ferry=prop
    }
    const stops=new Map(plan.stock.map(o=>[o.key,[o.x,o.z]]));
    this.loot=pickupField(root,stops);this.papers=paperMaps(root);
    this.craft=plan.id==='roof'?coconutCraft(root):{root:this.ferry||group(root)};
    if(!this.ferry)this.craft.root.visible=false;
  }
  legend(){}
  afterglow(glow,view,g){
    for(const l of this.lamps){
      if(l.bounceOnly12)continue;
      if(l.lamp&&!l.lamp.visible||l.room&&l.room===view.room||!view.near(l.x,l.z,7))continue;
      glow.mark(l.x,l.y,l.z,l.k,l.r,(this.plan.style==='boat'?.64+.24*Math.sin(g.time*6+l.k):.764),1.21,.09,.22,.18)
    }
    if(this.ferry&&g.city.goal.key==='rider'&&!g.room&&view.near(114,112,12)){
      // Two short flashes, one long rest. The source is the actual mast
      // and the reflection stays in the river. No screen-edge waypoint.
      const u=(g.city.pierTime||0)%2.81;
      const flash=Math.max(0,1-5.3*Math.min(Math.abs(u-.17),Math.abs(u-.63)));
      if(flash>0){
        glow.mark(114.04,4.22,113.34,5,5.6,1.15*flash,1.27,.069,.34,.72);
        glow.mark(112.43,.24,109.03,5,2.34,.56*flash,1.76,.059,.44,.31);
        for(let j=0;j<4;j++)glow.mark(113.73+j*.13,.08,115.34+.76*j,5,1.63,.53*(1-j*.165)*flash,2.67,.12,.68,.39)
      }
    }
  }
  update(g,view,dt,end){
    const room=view.room=g.room,plan=this.plan;
    roomWindow(this,view,room);
    if(this.memorial12)this.memorial12(g,view);
    for(const a of this.objects){
      const {o,prop,outside}=a;
      const radius=Math.max(o.w,o.d)*.52+Math.max(5,o.visualH||o.h);
      if(prop.userData.radar11)prop.userData.radar11.rotation.y=g.time*1.414;
      prop.visible=view.near(o.x,o.z,radius);
      if(!prop.visible||!outside)continue;
      outside.visible=room!==o;
      if(room===o&&!a.inside){
        const facility=['drug','clinic2','south4','high2'].includes(o.facility)?'clinic':'';
        a.inside=plan.style==='residence'?apartmentInterior(o,prop,plan):dressRoom({...o,facility},prop);
      }
      if(a.inside){
        a.inside.visible=room===o;
        if(a.inside.visible)a.inside.userData.simmer?.(g.time)
      }
    }
    this.papers(g,view);
    this.river?.step(g);this.travel?.(g);this.pylon?.(g);
    if(g.city.boat?.rescue&&!this.tender)this.tender=rescueTender(this.root);
    this.tender?.(g);
    for(const {a,prop,room:place,boat} of this.props){
      prop.visible=(a.k!=='backstreet'||!g.city.state.streetClosed)&&(!place||place===room)&&view.near(a.x,a.z,boat||a.k==='plank'?18:a.k==='junction'?15:7);
      if(!prop.visible)continue;
      // A sign spans more than a body width in the camera projection.
      // Compare screen positions rather than hiding all signs near a road.
      // Only a sign directly in front of a live character becomes translucent.
      if(a.type==='pylon'||a.type==='road'||a.type==='number'){
        const at=view.proj(a.x,a.z,2.804),scale=view.unit;
        const overlaps=q=>{
          if(!q||Math.abs(q.x-a.x)>4.32||q.z>a.z+.2||a.z-q.z>5.43)return false;
          const p=view.proj(q.x,q.z,1.16);
          return Math.abs(p.x-at.x)<(a.type==='pylon'?2.76:2.061)*scale&&Math.abs(p.y-at.y)<1.51*scale
        };
        const hide=overlaps(g.p)||overlaps(g.mate?.p)||g.enemies.some(e=>e.hp>0&&overlaps(e)&&g.revealed(e));
        if(hide&&!prop.userData.fade){
          const ms=prop.userData.fade=[];
          prop.traverse(o=>{
            if(!o.isMesh||Array.isArray(o.material))return;
            const m=o.material=o.material.clone();m.transparent=true;m.depthWrite=false;
            ms.push(m)
          })
        }
        if(prop.userData.fade)for(const m of prop.userData.fade){
          m.opacity=lerp(m.opacity,hide?.146:1,Math.min(1,dt*17));
          m.depthWrite=m.opacity>.987
        }
      }
      prop.userData.step?.(g);
      if(boat){
        prop.position.y=Math.cos(2*g.time+a.x)*.058;
        if(prop===this.ferry){
          const leave=Math.max(0,end-.96);
          prop.position.set(a.x+leave*3.36,prop.position.y,a.z+leave*1.52)
        }
      }
      if(a.k==='turret'){
        const b=g.city.boat,gun=prop.userData.gun;
        gun.rotation.y=-b.angle;
        gun.position.x=-b.slide*Math.cos(b.angle);gun.position.z=-b.slide*Math.sin(b.angle);
        prop.userData.lamp.visible=!!b.turret;
        if(b.turret){
          prop.userData.lamp.rotation.y=-b.angle;
          prop.userData.hot.visible=!!b.lock||b.heat>.72
        }
      }
    }
    this.loot(g,view);
    if(plan.id==='roof'){
      const craft=this.craft;
      this.bridge.update(g,view);
      craft.root.visible=!!g.flying||!!g.boss?.enraged;
      if(craft.root.visible){
        // One flight path across phase IV and extraction. Keep the craft
        // over the far rim of the pad until the operator can actually board.
        const h=g.time*.67,pad=g.flying?g.city.goal:{x:171,z:64};
        const t=g.flying?smooth(0,4.5,pad.hold-g.hold):1,fly=clamp((end-.93)*.59,0,1);
        const x=pad.x+(6.5+1.81*Math.sin(h))*t+fly*8;
        const z=pad.z-4.2+(5.33+.94*Math.cos(h))*t-fly*6;
        const y=1.29+1.42*t+Math.sin(g.time*3+end*3)*.183+fly*6;
        craft.root.position.set(x,y,z);
        craft.root.rotation.set(.049*t,PI-.245+.33*t*Math.sin(h)+clamp(end*.86,0,1)*2,-.088*t+.044*Math.cos(g.time*4));
        craft.rotor.rotation.y=(g.time+end)*13
      }
    }
  }
}


;
// Transient effects are projected using the camera's current basis. Artwork
// stays registered to the 3D map while the camera leads a moving player.
