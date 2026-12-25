var Ze=[-4.4,-2.2,0,2.2,4.4],rn=4.7,Re=[{n:"\u8349\u8393\u8F66\u95F4",col:16731501,deep:11735615,lite:16753589,who:"duck"},{n:"\u8702\u871C\u8F66\u95F4",col:16755487,deep:12610048,lite:16769162,who:"pig"},{n:"\u8584\u8377\u8F66\u95F4",col:3135157,deep:491631,lite:11599856,who:"frog"},{n:"\u5DE7\u514B\u529B\u8F66\u95F4",col:9063210,deep:4858386,lite:13933162,who:null}],Ji=["\u8349\u8393\u7F50","\u8702\u871C\u7F50","\u8393\u871C","\u8584\u8377\u7F50","\u6C7D\u6C34","\u5DE7\u514B\u529B\u7F50","\u793C\u76D2"],Me=[{raw:0,out:0,price:2},{raw:1,out:2,price:12,a:[0,1],b:[1,1],mn:"\u8C03\u5473\u673A"},{raw:3,out:4,price:75,a:[2,1],b:[3,1],mn:"\u6C7D\u6C34\u673A"},{raw:5,out:6,price:560,a:[4,2],b:[5,1],mn:"\u793C\u76D2\u673A"}].map((i,t)=>({...i,pump:[0,-5.6],po:[0,-3.1],m:t?[0,.4]:null,mo:t?[0,3.2]:null,ap:[-2.2,.4],bp:[2.2,.4],win:[0,6.9],cash:[-3,6.5]})),Kn={p:[3.8,-5.4],m:[3.8,-1.2],c:[3.4,5.2],line:[-3.7,-2.8],crew:[-3.7,3.4],gate:[4.5,2.7]},Mi=[-3.9,-5.6],Tn=[{id:"b0",z:0,f:"r0",t:"w0",n:"\u4F20\u9001\u5E26",p:[[0,-2.3],[0,5.8]]},...[1,2,3].flatMap(i=>[{id:"l"+i,z:i-1,f:i>1?"p"+(i-1):"r0",t:"a"+i,n:"\u8FC7\u9053\u957F\u5E26",p:[[.9,i>1?3.2:-3.1],[5.2,i>1?3.2:-3.1],[5.2,.4],[14-1.7,.4]]},{id:"h"+i,z:i,f:"r"+i,t:"b"+i,n:"\u539F\u6599\u5E26",p:[[.9,-3.1],[2.2,-3.1],[2.2,-.2]]},{id:"b"+i,z:i,f:"p"+i,t:"w"+i,n:i===3?"\u88C5\u8F66\u5E26":"\u51FA\u8D27\u5E26",p:[[0,4],[0,5.8]]}])],Jc=25,ls=[4,8,14,20,25],nd={p:1.25,m:1.25,c:1.5},zc=i=>i>=8?2:i>=4?1:0,Wh=(i,t)=>nd[t]**ls.filter(e=>i>=e).length,oi=i=>i?.85*(1+.17*(i-1))*Wh(i,"p"):0,mo=i=>i?1.21**(i-1)*Wh(i,"c"):1,hr=i=>6+i*3,Ar=i=>5.8+i*.28,Kh=10,Xh=6,Yc=[6,6,7],qh=[12,300,5200,88e3],Zh=1.6,jh={p:1,m:1.25,c:1.1},$h={b0:60,g0:130,o1:3400,m1:400,p1:250,b1:700,h1:900,l1:1400,g1:1100,crew:1600,o2:38e3,p2:4e3,m2:6500,b2:9e3,h2:12e3,l2:19e3,g2:14e3,o3:3e5,p3:65e3,m3:1e5,b3:13e4,h3:18e4,l3:28e4,g3:2e5,mgr:6e5},tA=[70,600,5e3,24e3,12e4,6e5],Vc={cap:[30,2.3],spd:[60,2.6]},ai=[...Tn.map(i=>i.id),"g0","g1","g2","g3","crew","mgr"],wo=[["gold","\u91D1\u7F50\u5934","\u5356\u51FA\u7684\u8D27\u6709 6% \u662F\u91D1\u7684\uFF0C\u503C 5 \u500D",4],["twin","\u53CC\u7BA1\u62BD\u6C34","\u6240\u6709\u62BD\u6C34\u673A\u5FEB 20%",4],["oil","\u673A\u5668\u4E0A\u6CB9","\u6240\u6709\u673A\u5668\u5FEB 20%",4],["meal","\u9E2D\u5B50\u52A0\u9910","\u9E2D\u5B50\u8DD1\u5F97\u66F4\u5FEB\uFF0C\u5E2E\u673A\u5668\u52A0\u901F\u66F4\u591A",3],["tip","\u5C0F\u8D39","\u6240\u6709\u8D27\u6DA8\u4EF7 10%",0],["skate","\u6E9C\u51B0\u978B","\u8DD1\u5F97\u5FEB 15%",2],["bag","\u5927\u7AF9\u7BD3","\u4E00\u6B21\u591A\u80CC 8 \u4EF6",2],["deck","\u53CC\u5C42\u8F66\u53A2","\u5361\u8F66\u591A\u88C5 12 \u7BB1\uFF0C\u56DE\u6765\u66F4\u5FEB",3],["cut","\u780D\u4EF7","\u4E70\u4EC0\u4E48\u90FD\u4FBF\u5B9C 8%",3],["bell","\u5F00\u996D\u94C3","\u5927\u5BA2\u6237\u6EE1\u610F\u540E\uFF0C\u5168\u573A\u53CC\u500D\u6536\u5165 15 \u79D2",3],["moon","\u8EBA\u7740\u4E5F\u8D5A","\u79BB\u7EBF\u6536\u76CA\u591A\u4E09\u6210",3],["duck","\u518D\u6765\u4E00\u53EA\u9E2D","\u591A\u4E00\u53EA\u9E2D\u5B50\u5E72\u6D3B",3]].map(([i,t,e,n],s)=>({id:i,n:t,d:e,max:n,k:s})),hs=[[3,"\u5F69\u65D7"],[6,"\u82B1\u575B"],[10,"\u4E32\u706F"],[15,"\u70ED\u6C14\u7403"],[22,"\u91D1\u6C34\u8C5A\u50CF"]],Bo=["\u6CB3\u9A6C\u53A8\u5E08","\u9CC4\u9C7C\u8239\u957F","\u5927\u8C61\u592B\u4EBA","\u72EE\u5B50\u56E2\u957F"],Wc=[[-1.35,1.35],[1.35,1.35]],Co=()=>({v:5,paid:{},coin:0,open:1,lv:{p0:0,c0:1},own:{},ducks:0,cap:0,spd:0,boss:0,sold:0,earn:0,t:0,dam:[[0,0,0,0,0],[1,0,1,0,1],[0,1,0,1,0],[1,0,0,0,1]],st:Object.fromEntries(["r","p","a","b","w"].flatMap(i=>[0,1,2,3].map(t=>[i+t,0]))),cash:[0,0,0,0],bag:[],perk:{},gift:0,star:0,offer:null,vip:null,vipT:20});var zi=(i,t,e)=>i<t?t:i>e?e:i,Kc=30,xo=160,id=3.8,Mo=Object.fromEntries(Tn.map(i=>[i.id,i.p.slice(1).reduce((t,e,n)=>t+Math.hypot(e[0]-i.p[n][0],e[1]-i.p[n][1]),0)])),Ln=i=>{let t=Me[+i[1]];return i[0]==="r"?t.raw:i[0]==="p"||i[0]==="w"?t.out:t[i[0]][0]},Yi=i=>{let t=Me[+i[1]];return{r:t.po,p:t.mo,w:t.win,a:t.ap,b:t.bp}[i[0]]},Eo=class{constructor(t,e=Math.random){this.s=t,this.rnd=e,this.ev=[],this.x=-2.4,this.z=1.5,this.a=0,this.v=0,this.bag=t.bag,this.panels=0,this.tick=0,this.idle=9,this.rush=0,this.hist=[],this.ht=0,this.last=t.earn,this.perMin=t.pm||0,this.mt=0,this.paid=t.paid,this.on=null,this.stand=0,this.pace=0,this.dryT=0,this.y=t.dam.map((n,s)=>({i:s,crack:-1,crackT:60+e()*30,fix:0,leak:n.map(r=>r?0:1),prod:0,made:0,sell:0,fit:0,fx:0,sr:0,cnt:0})),this.belt=Object.fromEntries(Tn.map(n=>[n.id,{q:[],t:0}])),this.walk=[];for(let n=0;n<t.ducks+this.pk("duck");n++)this.hire();this.truck={st:"here",n:0,t:0}}emit(t,e={}){this.ev.push({k:t,...e})}pk(t){return this.s.perk[t]||0}lv(t){return this.s.lv[t]||0}own(t){return!!this.s.own[t]}cap(){return hr(this.s.cap)+this.pk("bag")*8}hire(){this.walk.push({x:-3+this.walk.length*.8,z:4.4,n:0,it:0,r:null,go:"f",a:0,m:0,t:0,job:null,jt:0,on:!1})}dry(t){return this.s.dam[t].every(e=>e)}hall(t=this.x){return zi(Math.round(t/14),0,3)}near(t,e,n){return Math.hypot(this.x-t*14-e[0],this.z-e[1])<n}live(t){let e=+t[1];return e<this.s.open&&(t[0]==="r"?this.lv("p"+e):e===0?t[0]==="w"&&this.lv("p0"):this.lv("m"+e))>0}room(t){return this.s.st[t]<(t[0]==="w"?50:t[0]==="a"||t[0]==="b"?Kc:xo)}done(){return ai.filter(t=>this.own(t)).length}routes(){return Tn.filter(t=>!this.own(t.id)&&this.live(t.f)&&this.live(t.t))}off(){return .92**this.pk("cut")}ready(t){return["p","c",...t?["m"]:[]].every(e=>this.lv(e+t)>=Yc[t])}builds(){let t=[],e=this.s,n=this.off(),s=(r,o,a,c,l,h)=>t.push({id:r,i:o,n:a,why:c,at:l,auto:!!h,cost:Math.round(($h[r]||0)*n)});for(let r=0;r<e.open;r++){let o=Me[r];if(!this.lv("p"+r)){this.dry(r)&&s("p"+r,r,"\u62BD\u6C34\u673A","\u628A\u7CD6\u6C34\u62BD\u4E0A\u6765\uFF0C\u704C\u6210\u7F50\u5934",o.pump);continue}if(r&&!this.lv("m"+r)){s("m"+r,r,o.mn,`${Ji[o.a[0]]}\u52A0${Ji[o.b[0]]}\uFF0C\u505A\u6210${Ji[o.out]}`,o.m);continue}for(let a of Tn)!this.own(a.id)&&this.live(a.f)&&this.live(a.t)&&+a.t[1]===r&&s(a.id,r,a.n,`${Ji[Ln(a.f)]}\u81EA\u5DF1\u8D70\uFF0C\u4E0D\u7528\u642C`,Kn.line,1);this.own("g"+r)||s("g"+r,r,"\u6536\u94F6\u5458","\u94B1\u81EA\u52A8\u8FDB\u8D26\uFF0C\u4E0D\u7528\u6536",Kn.crew,1),r===1&&!this.own("crew")&&s("crew",r,"\u4FEE\u575D\u961F","\u9752\u86D9\u5B88\u7740\u5927\u575D\uFF0C\u88C2\u4E86\u5C31\u4FEE",Kn.crew,1),r===3&&!this.own("mgr")&&s("mgr",r,"\u5382\u957F","\u66FF\u4F60\u505A\u51B3\u5B9A\uFF0C\u81EA\u52A8\u5347\u7EA7\u8BBE\u5907",Kn.crew,1),r===e.open-1&&r<3&&this.ready(r)&&s("o"+(r+1),r,`\u5F00${Re[r+1].n}`,"\u63A5\u4E0A\u4E00\u9053\u65B0\u5DE5\u5E8F\uFF0C\u8D27\u66F4\u503C\u94B1",Kn.gate)}return this.lv("p0")>=2&&e.ducks<Xh&&e.ducks<1+e.open*1.5&&t.push({id:"duck",i:e.open-1,n:"\u642C\u8FD0\u9E2D",why:"\u6CA1\u8D27\u642C\u65F6\u4F1A\u53BB\u7ED9\u673A\u5668\u52A0\u901F",at:Kn.crew,cost:Math.round(tA[e.ducks]*n)}),t}levels(){let t=[],e=this.s,n=this.off();for(let s=0;s<e.open;s++)for(let r of["p","m","c"]){let o=this.lv(r+s);if(!o||o>=Jc||r==="c"&&!this.lv(s?"m"+s:"p0"))continue;let a=Me[s];t.push({id:r+s,i:s,k:r,l:o,n:r==="p"?"\u62BD\u6C34\u673A":r==="m"?a.mn:s===3?"\u793C\u76D2\u67DC\u53F0":"\u67DC\u53F0",at:Kn[r],cost:Math.max(1,Math.round(qh[s]*jh[r]*Zh**(o-1)*n))})}for(let s of["cap","spd"])this.lv("p0")&&e[s]<Kh&&t.push({id:s,k:s,i:e.open-1,at:Kn.crew,l:e[s],n:s==="cap"?"\u80CC\u7BD3":"\u9774\u5B50",hero:1,cost:Math.round(Vc[s][0]*Vc[s][1]**e[s]*n)});return t}pads(){let t=this.builds(),e=this.levels(),n=e.filter(r=>!r.hero),s=r=>r.sort((o,a)=>o.cost-a.cost)[0];for(let r=0;r<this.s.open;r++){let o=t.filter(l=>l.i===r),a=s(o.filter(l=>this.belt[l.id])),c=s([...o.filter(l=>l.at===Kn.crew),...e.filter(l=>l.hero&&l.i===r&&this.routes().length)]);n.push(...o.filter(l=>/^[pmo]\d/.test(l.id)),...[a,c].filter(Boolean))}return n}find(t){return this.pads().find(e=>e.id===t)}finish(t,e){let n=this.s,s=t.id;if(this.paid[s]=0,t.l!==void 0){t.hero?n[s]++:n.lv[s]++;let r=t.hero?n[s]:n.lv[s];this.emit("level",{o:t,l:r,mark:!t.hero&&ls.includes(r),by:e});return}s==="duck"?(n.ducks++,this.hire()):/^[pm]\d/.test(s)?(n.lv[s]=1,s[0]==="m"&&(n.lv["c"+t.i]=1)):(n.own[s]=1,s[0]==="o"&&(n.open++,this.emit("open",{i:n.open-1})),this.belt[s]&&this.unload(s)),this.emit("buy",{o:t,by:e}),!n.boss&&this.done()===ai.length&&(n.boss=1,this.emit("boss"))}pay(t){let e=this.s,n=this.v>0?null:this.pads().find(a=>this.near(a.i,a.at,1.15))||null,s=n&&n.id;if(s!==this.on&&(this.on=s,this.stand=0,this.pace=0,this.dryT=0),!n||!this.placed&&!(this.goal&&this.goal.shop===s)||(this.stand+=t,this.stand<.8))return;let r=this.paid[s]||0,o=Math.min(n.cost-r,e.coin,Math.max(1,Math.ceil(n.cost*t/Math.max(.28,.6-this.pace*.06))));o>0?(e.coin-=o,this.paid[s]=r+o,this.dryT=0,this.emit("pay",{o:n,n:o})):r<n.cost&&(this.dryT+=t),(this.paid[s]||0)>=n.cost&&(this.pace++,this.finish(n))}unload(t){let e=Tn.find(s=>s.id===t),n=Ln(e.f);if(!this.routes().some(s=>s.f===e.f))for(let s=this.bag.length-1;s>=0;s--)this.bag[s]===n&&(this.bag.splice(s,1),this.s.st[e.f]++)}advise(){let t=this.neck(),e=this.pads().map(o=>[(o.cost-(this.paid[o.id]||0))*(o.l===void 0?o.id[0]==="o"?.25:o.id==="duck"?.8:.3:o.hero?.9:o.id===t?.55:o.k==="c"?.8:o.l<(Yc[o.i]||0)&&o.i===this.s.open-1?.85:1.6),o]).sort((o,a)=>o[0]-a[0]);if(!e.length)return null;let n=e[0][1],s=o=>o.cost-(this.paid[o.id]||0)<=this.s.coin;if(s(n))return n;let r=e.find(([,o])=>s(o)&&o.cost<n.cost*.3);return r?r[1]:n}links(){let t=this.s,e=[],n=t.open-1,s=1;for(;n>0&&!this.lv("m"+n);)n--;for(;n>0;n--)e.push([oi(this.lv("m"+n))/s,"m"+n],[oi(this.lv("p"+n))/s/Me[n].b[1],"p"+n]),s*=Me[n].a[1];return e.push([oi(this.lv("p0"))/s,"p0"]),e}neck(){let t=this.links().filter(e=>this.lv(e[1])<Jc).sort((e,n)=>e[0]-n[0])[0];return t?t[1]:null}step(t,e,n){let s=this.s,r=Math.hypot(e,n);s.t+=t,r>.05?(this.idle=0,this.placed=!0):(this.idle+=t,this.idle>1.2&&!s.boss&&!this.stay(t)&&(this.placed=!1,[e,n]=this.pilot(t)));let o=Math.hypot(e,n),a=Ar(s.spd)*(1+this.pk("skate")*.15)*Math.min(1,o)*(this.sticky()?.6:1);this.v=o>.05?a:0,this.v&&(this.x+=e/o*a*t,this.z+=n/o*a*t,this.a=Math.atan2(e,n)),this.bounds(),this.tick-=t;let c=this.tick<=0;c&&(this.tick=.055),this.rush=Math.max(0,this.rush-t),this.guest(t);for(let l=0;l<s.open;l++)this.run(l,t,c);for(let l of Tn)this.own(l.id)&&this.move(l,t);for(let l of this.walk)this.worker(l,t);if(this.lv("m3")&&this.lorry(t),c&&this.hands(),this.own("mgr")&&(this.mt+=t,this.mt>.7)){this.mt=0;let l=this.advise();l&&l.cost<=s.coin*.7&&(s.coin-=l.cost,this.finish(l,1))}if((!s.boss||r>.05||this.on)&&this.pay(t),this.ht+=t,this.ht>1){this.ht=0;for(let l of this.y)l.sr=l.sr*.96+l.cnt*.04,l.cnt=0;this.hist.push(s.earn-this.last),this.last=s.earn,this.hist.length>(this.lv("m3")?45:20)&&this.hist.shift(),this.hist.length>=12&&(this.perMin=this.hist.reduce((l,h)=>l+h,0)/this.hist.length*60)}}sticky(){let t=this.hall(),e=this.y[t];return t<this.s.open&&Ze.some((n,s)=>e.leak[s]>.15&&Math.hypot(this.x-t*14-n,this.z- -8.6)<1.2+e.leak[s]*3.4)}bounds(){this.z=zi(this.z,-8.6+.8,7.6-1.6),this.x=zi(this.x,-5.7,(this.s.open-1)*14+5.7);let t=this.hall(),e=this.x-t*14;Math.abs(e)>5.7&&Math.abs(this.z-rn)>1.1&&(Math.abs(e)<5.7+.45?this.x=t*14+Math.sign(e)*5.7:this.z=zi(this.z,rn-1.1,rn+1.1));let n=(s,r)=>{let o=this.x-t*14-s[0],a=this.z-s[1],c=Math.hypot(o,a);c<r&&c>.001&&(this.x=t*14+s[0]+o/c*r,this.z=s[1]+a/c*r)};this.lv("p"+t)&&n(Me[t].pump,1.55),this.lv("m"+t)&&n(Me[t].m,1.5)}head(t,e,n){let s=this.hall(t.x),r=e*14+n[0],o=n[1];if(s!==e){let h=s<e?1:-1,u=s*14+h*14/2;Math.abs(t.z-rn)>.7&&Math.abs(t.x-u)>1.6?(r=u-h*1.9,o=rn):(r=u+h*1.9,o=rn)}let a=r-t.x,c=o-t.z,l=Math.hypot(a,c);if(l<.001)return[0,0,0];a/=l,c/=l;for(let h of[this.lv("p"+s)&&Me[s].pump,this.lv("m"+s)&&Me[s].m])if(h){let u=t.x-s*14-h[0],f=t.z-h[1],d=Math.hypot(u,f);if(d<2.3&&d>.01&&l>1.2&&-(a*u+c*f)>0){let m=a*f-c*u>0?-1:1;a+=-f/d*m,c+=u/d*m}}return[a,c,l]}pilot(t){this.pt=(this.pt||0)-t,(this.pt<=0||!this.goal)&&(this.pt=.3,this.goal=this.errand()||this.chore());let e=this.goal;if(!e||!e.p)return[0,0];let[n,s,r]=this.head(this,e.i,e.p);return r<.3&&this.hall()===e.i?[0,0]:[n,s]}stay(t){if(!this.on)return!1;let e=this.find(this.on),n=e&&e.cost-(this.paid[e.id]||0)<=this.s.coin;if(this.placed)return n||this.idle<5;if(!this.goal||this.goal.shop!==this.on||!n)return!1;if((this.st=(this.st||0)-t)>0)return!0;this.st=.25;let s=this.advise();return!!s&&s.id===this.on}errand(){if(this.idle<5||this.panels)return null;let t=this.advise();if(!t||t.cost-(this.paid[t.id]||0)>this.s.coin)return null;let e=this.chore();return e&&e.hot?null:{t:"",i:t.i,p:t.at,shop:t.id}}run(t,e,n){let s=this.s,r=this.y[t],o=s.dam[t],a=s.st,c=Me[t],l=this.lv("p"+t),h=this.lv("m"+t),u=!this.dry(t),f=this.own("crew");if(r.leak=r.leak.map((d,m)=>zi(d+(o[m]?-e*1.1:e*.12),0,1)),u){if(f){if(r.fit+=e,r.fit>.8){r.fit=0;let d=o.indexOf(0);o[d]=1,this.emit("dam",{i:t,slot:d,by:1}),this.dry(t)&&this.emit("dry",{i:t,by:1})}}else if(n&&this.panels<Math.min(5,o.filter(d=>!d).length)&&this.near(t,Mi,1.7)&&(this.panels++,this.emit("panel",{i:t})),this.panels){for(let d=0;d<5;d++)if(!o[d]&&this.near(t,[Ze[d],-8.6+1],1.7)){o[d]=1,this.panels--,this.emit("dam",{i:t,slot:d}),this.dry(t)&&this.emit("dry",{i:t,again:l>0});break}}}else if(l>1)if(r.crackT-=e,r.crack<0)r.crackT<=0&&(r.crack=Math.floor(this.rnd()*5),r.crackT=18,r.fix=0,this.emit("crack",{i:t,slot:r.crack,by:f}));else{let d=f?Math.abs(r.fx-Ze[r.crack])<.3:this.near(t,[Ze[r.crack],-8.6+1],1.9);r.fix=zi(r.fix+(d?e*(f?.4:1.6):-e*.2),0,1),r.fix>=1?(this.emit("fixed",{i:t,slot:r.crack,by:f}),r.crack=-1,r.crackT=f?16+this.rnd()*22:70+this.rnd()*40):r.crackT<=0&&!f&&(o[r.crack]=0,this.emit("burst",{i:t,slot:r.crack}),r.crack=-1,r.crackT=80)}if(f){r.crack<0&&(r.ft=(r.ft||0)-e)<=0&&(r.ft=5+this.rnd()*3,r.fg=Ze[Math.floor(this.rnd()*5)]);let d=(r.crack>=0?Ze[r.crack]:r.fg||0)-r.fx;r.fm=Math.abs(d)>.1?Math.sign(d):0,r.fx+=zi(d,-e*3.4,e*3.4)}if(l&&!u)for(r.prod+=oi(l)*this.boost(t,"p")*(1+this.pk("twin")*.2)*e;r.prod>=1;)r.prod--,a["r"+t]<xo&&(a["r"+t]++,this.emit("pump",{i:t}));if(h){let d="a"+t,m="b"+t,B="p"+t,p=()=>a[d]>=c.a[1]&&a[m]>=c.b[1]&&a[B]<xo;if(r.on=p(),r.why=r.on?"":a[B]>=xo?"\u5806\u6EE1\u4E86":"\u7F3A"+Ji[a[d]<c.a[1]?c.a[0]:c.b[0]],r.idle=r.on?0:(r.idle||0)+e,r.on)for(r.made+=oi(h)*this.boost(t,"m")*(1+this.pk("oil")*.2)*e;r.made>=1&&p();)r.made--,a[d]-=c.a[1],a[m]-=c.b[1],a[B]++,this.emit("make",{i:t})}if(t<3&&(r.sell+=e*(2.5+oi(this.lv("p"+t))*1.8),r.sell>1&&(a["w"+t]>0?(r.sell--,a["w"+t]--,this.sold(t,1),this.emit("sell",{i:t})):r.sell=1)),this.own("g"+t)&&s.cash[t]>0&&n){let d=Math.min(s.cash[t],Math.ceil(s.cash[t]/6));s.cash[t]-=d,s.coin+=d,this.emit("till",{i:t})}}boost(t,e){let n=0;for(let s of this.walk)s.on&&s.job&&s.job.i===t&&s.job.k===e&&n++;return 1+n*(.25+this.pk("meal")*.1)}worth(t){return Me[t].price*mo(this.lv("c"+t))*(1+this.pk("tip")*.1)*(this.rush>0?2:1)}sold(t,e){let n=this.worth(t)*e;if(this.pk("gold"))for(let a=0;a<e;a++)this.rnd()<.06*this.pk("gold")&&(n+=this.worth(t)*4,this.emit("gold",{i:t}));let s=Math.floor(n+this.rnd()),r=this.s,o=r.vip;this.y[t].cnt+=e,r.cash[t]+=s,r.earn+=s,r.sold+=e,o&&o.i===t&&(o.got+=e,o.got>=o.need&&this.served())}guest(t){let e=this.s,n=e.vip;if(n){n.t-=t,n.t<=0&&(this.emit("vipno",{i:n.i,kind:n.kind}),e.vip=null,e.vipT=30+this.rnd()*15);return}if(this.lv("p0")<3||(e.vipT-=t,e.vipT>0))return;let s=this.y.filter(a=>a.i<e.open&&a.sr*45>=4);if(!s.length){e.vipT=5;return}let r=s[Math.floor(this.rnd()*s.length)],o=Math.max(6,Math.round(r.sr*54/5)*5);e.vip={i:r.i,need:o,got:0,t:80,T:80,kind:(e.star+Math.floor(this.rnd()*3))%Bo.length},this.emit("vipin",{i:r.i,kind:e.vip.kind})}served(){let t=this.s,e=t.vip,n=Math.round(e.need*this.worth(e.i)*.5);t.vip=null,t.vipT=35+this.rnd()*20,t.star++,t.gift++,t.coin+=n,t.earn+=n,this.pk("bell")&&(this.rush=this.pk("bell")*15),this.emit("vipok",{i:e.i,kind:e.kind,m:n})}offers(){let t=this.s;if(!t.offer){let e=wo.filter(n=>(!n.max||this.pk(n.id)<n.max)&&(n.id!=="deck"||this.lv("m3"))&&!(t.boss&&(n.id==="skate"||n.id==="bag"))).map(n=>[this.rnd(),n.id]).sort((n,s)=>n[0]-s[0]).map(n=>n[1]);for(;e.length<3;)e.push("tip");t.offer=e.slice(0,3)}return t.offer}choose(t){let e=this.s;!e.gift||!this.offers().includes(t)||(e.gift--,e.offer=null,e.perk[t]=this.pk(t)+1,t==="duck"&&this.hire(),this.emit("perk",{id:t}))}move(t,e){let n=this.s.st,s=this.belt[t.id],r=+t.f[1]+1,o=t.t[0]==="w"&&r<4&&this.live("a"+r)&&this.room("a"+r),a=o?this.own("l"+r)?5:18:0;s.t-=e,s.t<=0&&n[t.f]>a&&n[t.t]+s.q.length<(t.t[0]==="w"?50:Kc+Mo[t.id]*.8)&&(s.t=.095,n[t.f]--,s.q.push(0));for(let c=0;c<s.q.length;c++)s.q[c]+=id*e;for(;s.q.length&&s.q[0]>=Mo[t.id];)s.q.shift(),n[t.t]++}lorry(t){let e=this.truck,n=this.s.st,s=16+this.lv("c3")*3+this.pk("deck")*12;e.t+=t,e.st==="here"?(n.w3>0&&e.n<s&&e.t>.06&&(e.t=0,n.w3--,e.n++,this.emit("load")),(e.n>=s||e.n>=5&&e.t>7)&&(e.st="go",e.t=0,this.emit("truck"))):e.t>6/(1+this.pk("deck")*.15)&&(this.sold(3,e.n),this.emit("paid",{n:e.n}),e.n=0,e.st="here",e.t=0)}step1(t,e,n,s){let[r,o,a]=this.head(t,e,n),c=this.hall(t.x);if(c===e&&a<.22)return t.m=0,!0;let l=Math.hypot(r,o)||1,h=Math.min(c===e?a:9,4.6*(1+this.pk("meal")*.2)*s);return t.x+=r/l*h,t.z+=o/l*h,t.a=Math.atan2(r,o),t.m=1,!1}worker(t,e){let n=this.s.st;if(t.t-=e,t.jt-=e,!t.r){if(t.t<=0){t.t=.5;let a=this.routes().filter(c=>n[c.f]>(t.job?5:0)&&this.room(c.t)).map(c=>[Math.min(n[c.f],20)*(c.t[0]==="w"?1:1.5)*(1+ +c.f[1])/(1+this.walk.filter(l=>l!==t&&l.r===c).length*2),c]).sort((c,l)=>l[0]-c[0]);if(a.length){t.job=null,t.on=!1,t.r=a[0][1],t.go="f",t.it=Ln(t.r.f);return}if(!t.job||t.jt<=0){t.jt=15;let c=this.post(t);c&&(!t.job||c.i!==t.job.i||c.k!==t.job.k)&&(t.job=c,t.on=!1)}}if(t.job){let a=t.job.k==="m"?Me[t.job.i].m:Me[t.job.i].pump,c=Wc[t.job.n];t.on=this.step1(t,t.job.i,[a[0]+c[0],a[1]+c[1]],e),t.on&&(t.a=Math.atan2(-c[0],-c[1]))}else t.m=0;return}let s=t.go==="f"?t.r.f:t.r.t,r=Yi(s),o=+s[1];!this.step1(t,o,[r[0]+(s[0]==="b"?.9:-1),r[1]+(s[0]==="w"?-1.3:.5)],e)||t.t>0||(t.t=.06,t.go==="f"?n[s]>0&&t.n<6+this.s.open*3?(n[s]--,t.n++):t.n?t.go="t":t.r=null:t.n&&this.room(s)?(t.n--,n[s]++):t.n||(t.r=null,t.t=0))}post(t){let e=this.links().map(n=>{let s=+n[1][1],r=n[1][0],o=this.walk.filter(a=>a!==t&&a.job&&a.job.i===s&&a.job.k===r);return{i:s,k:r,h:o,v:n[0]*(1+o.length*.25)}}).filter(n=>n.h.length<Wc.length).sort((n,s)=>n.v-s.v)[0];return e?{i:e.i,k:e.k,n:e.h.some(n=>n.job.n===0)?1:0}:null}takes(t){return["r"+t,"p"+t].filter(e=>this.live(e)&&this.s.st[e]>0&&this.routes().some(n=>n.f===e))}hands(){let t=this.s,e=t.st,n=this.hall();if(!(n>=t.open||t.boss)){for(let s of this.takes(n))!(this.idle>1.2&&(!this.goal||this.goal.take!==s))&&this.bag.length<this.cap()&&this.near(n,Yi(s),1.7)&&(e[s]--,this.bag.push(Ln(s)),this.emit("take",{i:n,key:s}));if(this.bag.length){for(let s of["a"+n,"b"+n,"w"+n])if(this.live(s)&&this.room(s)&&this.near(n,Yi(s),s[0]==="w"?2.3:1.9)){let r=this.bag.lastIndexOf(Ln(s));if(r>=0){this.bag.splice(r,1),e[s]++,this.emit("put",{i:n,key:s});break}}}if(this.bag.length||(this.drop=!1),t.cash[n]>0&&!this.own("g"+n)&&this.near(n,Me[n].cash,1.7)){let s=Math.min(t.cash[n],Math.max(Me[n].price,Math.ceil(t.cash[n]/9)));t.cash[n]-=s,t.coin+=s,this.emit("cash",{i:n})}}}chore(){let t=this.s,e=t.st,n=t.open-1;if(!this.own("crew"))for(let r=0;r<t.open;r++){let o=this.y[r],a=this.lv("p"+r);if(!this.dry(r)&&(a||r===n))return this.panels?{t:a?"\u5FEB\u628A\u7F3A\u53E3\u5835\u4E0A\uFF01":"\u628A\u575D\u677F\u88C5\u5230\u7F3A\u53E3\u4E0A",i:r,p:[Ze[t.dam[r].indexOf(0)],-8.6+1.2],hot:a}:{t:a?"\u575D\u677F\u51B2\u5F00\u4E86\uFF0C\u53BB\u62FF\u575D\u677F\uFF01":"\u7CD6\u6C34\u6F2B\u8FDB\u6765\u4E86\uFF01\u53BB\u62FF\u575D\u677F",i:r,p:Mi,hot:a};if(o.crack>=0)return{t:"\u575D\u677F\u88C2\u4E86\uFF0C\u8FC7\u53BB\u4FEE\uFF01",i:r,p:[Ze[o.crack],-8.6+1.2],hot:1}}let s=null;for(let r=0;r<t.open;r++)!this.own("g"+r)&&t.cash[r]>(s?s.v:0)&&(s={v:t.cash[r],t:"\u53BB\u6536\u94B1",i:r,p:Me[r].cash});if(s&&!this.bag.length&&s.v>Math.max(8,Math.min(t.coin*.25,this.perMin/8)))return s;if(this.bag.length){let r=this.routes().filter(a=>this.room(a.t)).sort((a,c)=>(a.t[0]==="w")-(c.t[0]==="w")),o=null;for(let a=this.bag.length-1;a>=0&&!o;a--)o=r.find(c=>Ln(c.f)===this.bag[a])||null;if(o&&(this.drop||this.bag.length>=this.cap()*.8||!this.takes(this.hall()).length)){this.drop=!0;let a=+o.t[1],c=Yi(o.t);return{t:o.t[0]==="w"?"\u9001\u5230\u67DC\u53F0\u5356\u6389":`\u9001\u8FDB${Me[a].mn}`,i:a,p:o.t[0]==="w"?[c[0],c[1]-1.5]:c}}}if(this.bag.length<this.cap()){let r=a=>{let c=+a.t[1],l=Math.min(e[a.f],this.cap());return a.t[0]==="w"?l*this.worth(c):Math.min(l,Kc-e[a.t])*this.worth(c)*(e[a.t]<4?1.6:.5)},o=this.routes().filter(a=>e[a.f]>0&&this.room(a.t)).sort((a,c)=>r(c)-r(a))[0];if(o)return{t:`\u53BB\u642C${Ji[Ln(o.f)]}`,i:+o.f[1],p:Yi(o.f),take:o.f}}return s}};var TA=0,bl=1,LA=2;var ts=1,PA=2,Ys=3,Li=0,ze=1,yn=2,es=0,Vs=1,Sl=2,_l=3,Dl=4,RA=5;var ns=100,FA=101,UA=102,HA=103,GA=104,OA=200,NA=201,kA=202,JA=203,Ql=204,Tl=205,zA=206,YA=207,VA=208,WA=209,KA=210,XA=211,qA=212,ZA=213,jA=214,ea=0,na=1,ia=2,Ds=3,sa=4,ra=5,oa=6,aa=7,Ll=0,$A=1,tu=2,ei=0,Pl=1,Rl=2,Fl=3,Ul=4,Hl=5,Gl=6,Xr=7;var Ol=300,gi=301,Pi=302,qr=303,Zr=304,Qs=1e3,Zn=1001,ca=1002,ve=1003,Ta=1004;var Nl=1005;var tn=1006,eu=1007;var is=1008;var hn=1009,kl=1010,Jl=1011,Ws=1012,La=1013,Nn=1014,sn=1015,kn=1016,Pa=1017,Ra=1018,ss=1020,zl=35902,Yl=35899,Vl=1021,Wl=1022,Jn=1023,jn=1026,ni=1027,Fa=1028,Ua=1029,Ri=1030,Ha=1031;var Ga=1033,jr=33776,$r=33777,to=33778,eo=33779,Oa=35840,Na=35841,ka=35842,Ja=35843,za=36196,Ya=37492,Va=37496,Wa=37488,Ka=37489,no=37490,Xa=37491,qa=37808,Za=37809,ja=37810,$a=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,oc=37818,ac=37819,cc=37820,lc=37821,hc=36492,Ac=36494,uc=36495,fc=36283,dc=36284,io=36285,pc=36286;var Mr=2300,la=2301,$o=2302,Cl=2303,xl=2400,Ml=2401,El=2402;var nu=3200;var gc=0,iu=1,mi="",ke="srgb",Er="srgb-linear",vr="linear",ae="srgb";var ta=7680;var su=519,ru=512,ou=513,au=514,Kl=515,cu=516,lu=517,Xl=518,ql=519,Zl=35044;var jl="300 es",vn=2e3,Ts=2001;function sd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var rd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rd.Float16Array=Float16Array);function od(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hu(){let i=Ir("canvas");return i.style.display="block",i}var eA={},Ls=null;function yr(...i){let t="THREE."+i.shift();Ls?Ls("log",t,...i):console.log(t,...i)}function Au(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){i=Au(i);let t="THREE."+i.shift();if(Ls)Ls("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=Au(i);let t="THREE."+i.shift();if(Ls)Ls("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function In(...i){let t=i.join(" ");t in eA||(eA[t]=!0,Ft(...i))}function uu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fu={[ea]:ea,[ia]:oa,[sa]:sa,[Ds]:ra,[na]:na,[oa]:ia,[aa]:aa,[ra]:Ds},$n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xc=Math.PI/180,ha=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function ad(i,t){return(i%t+t)%t}function qc(i,t,e){return(1-e)*i+e*t}function mc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function wc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function du(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function pu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ih=class ih{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ih.prototype.isVector2=!0;var bt=ih,on=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],B=r[o+3];if(u!==B||c!==f||l!==d||h!==m){let p=c*f+l*d+h*m+u*B;p<0&&(f=-f,d=-d,m=-m,B=-B,p=-p);let g=1-a;if(p<.9995){let w=Math.acos(p),y=Math.sin(w);g=Math.sin(g*w)/y,a=Math.sin(a*w)/y,c=c*g+f*a,l=l*g+d*a,h=h*g+m*a,u=u*g+B*a}else{c=c*g+f*a,l=l*g+d*a,h=h*g+m*a,u=u*g+B*a;let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sh=class sh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nA.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nA.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zc.copy(this).projectOnVector(t),this.sub(Zc)}reflect(t){return this.sub(Zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sh.prototype.isVector3=!0;var R=sh,Zc=new R,nA=new on,rh=class rh{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],B=s[0],p=s[3],g=s[6],w=s[1],y=s[4],M=s[7],b=s[2],v=s[5],A=s[8];return r[0]=o*B+a*w+c*b,r[3]=o*p+a*y+c*v,r[6]=o*g+a*M+c*A,r[1]=l*B+h*w+u*b,r[4]=l*p+h*y+u*v,r[7]=l*g+h*M+u*A,r[2]=f*B+d*w+m*b,r[5]=f*p+d*y+m*v,r[8]=f*g+d*M+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let B=1/m;return t[0]=u*B,t[1]=(s*l-h*n)*B,t[2]=(a*n-s*o)*B,t[3]=f*B,t[4]=(h*e-s*c)*B,t[5]=(s*r-a*e)*B,t[6]=d*B,t[7]=(n*c-l*e)*B,t[8]=(o*e-n*r)*B,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(t,e)),this}rotate(t){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-t)),this}translate(t,e){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};rh.prototype.isMatrix3=!0;var Ut=rh,jc=new Ut,iA=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sA=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cd(){let i={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Er]:{primaries:t,whitePoint:n,transfer:vr,toXYZ:iA,fromXYZ:sA,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:iA,fromXYZ:sA,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}var te=cd();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,Aa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{As===void 0&&(As=Ir("canvas")),As.width=t.width,As.height=t.height;let s=As.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=As}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ld=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($c(s[o].image)):r.push($c(s[o]))}else r=$c(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var hd=0,tl=new R,en=class i extends $n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=tn,o=is,a=Jn,c=hn,l=i.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=rs(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qs:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qs:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Ol;en.DEFAULT_ANISOTROPY=1;var oh=class oh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],B=c[2],p=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-B)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+B)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,M=(d+1)/2,b=(g+1)/2,v=(h+f)/4,A=(u+B)/4,C=(m+p)/4;return y>M&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=v/n,r=A/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=C/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=A/r,s=C/r),this.set(n,s,r,e),this}let w=Math.sqrt((p-m)*(p-m)+(u-B)*(u-B)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(p-m)/w,this.y=(u-B)/w,this.z=(f-h)/w,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};oh.prototype.isVector4=!0;var fe=oh,ua=class extends $n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},br=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fa=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ve,this.minFilter=ve,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qa=class Qa{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,m,B,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,B,p)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,B,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=B,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,B=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-B*l,e[9]=-a*c,e[2]=B-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,B=l*u;e[0]=f+B*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=B+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,B=l*u;e[0]=f-B*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=B-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,B=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+B,e[1]=c*u,e[5]=B*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,B=a*l;e[0]=c*h,e[4]=B-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-B*u}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,B=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+B,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=B*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ad,t,ud)}lookAt(t,e,n){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),Ei.crossVectors(n,un),Ei.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ei.crossVectors(n,un)),Ei.normalize(),vo.crossVectors(un,Ei),s[0]=Ei.x,s[4]=vo.x,s[8]=un.x,s[1]=Ei.y,s[5]=vo.y,s[9]=un.y,s[2]=Ei.z,s[6]=vo.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],B=n[6],p=n[10],g=n[14],w=n[3],y=n[7],M=n[11],b=n[15],v=s[0],A=s[4],C=s[8],D=s[12],S=s[1],P=s[5],U=s[9],L=s[13],O=s[2],z=s[6],q=s[10],J=s[14],j=s[3],Y=s[7],$=s[11],wt=s[15];return r[0]=o*v+a*S+c*O+l*j,r[4]=o*A+a*P+c*z+l*Y,r[8]=o*C+a*U+c*q+l*$,r[12]=o*D+a*L+c*J+l*wt,r[1]=h*v+u*S+f*O+d*j,r[5]=h*A+u*P+f*z+d*Y,r[9]=h*C+u*U+f*q+d*$,r[13]=h*D+u*L+f*J+d*wt,r[2]=m*v+B*S+p*O+g*j,r[6]=m*A+B*P+p*z+g*Y,r[10]=m*C+B*U+p*q+g*$,r[14]=m*D+B*L+p*J+g*wt,r[3]=w*v+y*S+M*O+b*j,r[7]=w*A+y*P+M*z+b*Y,r[11]=w*C+y*U+M*q+b*$,r[15]=w*D+y*L+M*J+b*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],B=t[7],p=t[11],g=t[15],w=c*d-l*f,y=a*d-l*u,M=a*f-c*u,b=o*d-l*h,v=o*f-c*h,A=o*u-a*h;return e*(B*w-p*y+g*M)-n*(m*w-p*b+g*v)+s*(m*y-B*b+g*A)-r*(m*M-B*v+p*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],B=t[13],p=t[14],g=t[15],w=e*a-n*o,y=e*c-s*o,M=e*l-r*o,b=n*c-s*a,v=n*l-r*a,A=s*l-r*c,C=h*B-u*m,D=h*p-f*m,S=h*g-d*m,P=u*p-f*B,U=u*g-d*B,L=f*g-d*p,O=w*L-y*U+M*P+b*S-v*D+A*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return t[0]=(a*L-c*U+l*P)*z,t[1]=(s*U-n*L-r*P)*z,t[2]=(B*A-p*v+g*b)*z,t[3]=(f*v-u*A-d*b)*z,t[4]=(c*S-o*L-l*D)*z,t[5]=(e*L-s*S+r*D)*z,t[6]=(p*M-m*A-g*y)*z,t[7]=(h*A-f*M+d*y)*z,t[8]=(o*U-a*S+l*C)*z,t[9]=(n*S-e*U-r*C)*z,t[10]=(m*v-B*M+g*w)*z,t[11]=(u*M-h*v-d*w)*z,t[12]=(a*D-o*P-c*C)*z,t[13]=(e*P-n*D+s*C)*z,t[14]=(B*y-m*b-p*w)*z,t[15]=(h*b-u*y+f*w)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,B=o*h,p=o*u,g=a*u,w=c*l,y=c*h,M=c*u,b=n.x,v=n.y,A=n.z;return s[0]=(1-(B+g))*b,s[1]=(d+M)*b,s[2]=(m-y)*b,s[3]=0,s[4]=(d-M)*v,s[5]=(1-(f+g))*v,s[6]=(p+w)*v,s[7]=0,s[8]=(m+y)*A,s[9]=(p-w)*A,s[10]=(1-(f+B))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=us.set(s[0],s[1],s[2]).length(),a=us.set(s[4],s[5],s[6]).length(),c=us.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pn.copy(this);let l=1/o,h=1/a,u=1/c;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=vn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,B;if(c)m=r/(o-r),B=o*r/(o-r);else if(a===vn)m=-(o+r)/(o-r),B=-2*o*r/(o-r);else if(a===Ts)m=-o/(o-r),B=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=B,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,B;if(c)m=1/(o-r),B=o/(o-r);else if(a===vn)m=-2/(o-r),B=-(o+r)/(o-r);else if(a===Ts)m=-1/(o-r),B=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=B,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Qa.prototype.isMatrix4=!0;var ne=Qa,us=new R,Pn=new ne,Ad=new R(0,0,0),ud=new R(1,1,1),Ei=new R,vo=new R,un=new R,rA=new ne,oA=new on,pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rA.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rA,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return oA.setFromEuler(this),this.setFromQuaternion(oA,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fd=0,aA=new R,fs=new on,ci=new ne,Io=new R,fr=new R,dd=new R,pd=new on,cA=new R(1,0,0),lA=new R(0,1,0),hA=new R(0,0,1),AA={type:"added"},gd={type:"removed"},ds={type:"childadded",child:null},el={type:"childremoved",child:null},nl=!0,il=!0,nn=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new pn,n=new on,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Ut}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=nl,this.matrixWorldAutoUpdate=il,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(cA,t)}rotateY(t){return this.rotateOnAxis(lA,t)}rotateZ(t){return this.rotateOnAxis(hA,t)}translateOnAxis(t,e){return aA.copy(t).applyQuaternion(this.quaternion),this.position.add(aA.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cA,t)}translateY(t){return this.translateOnAxis(lA,t)}translateZ(t){return this.translateOnAxis(hA,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Io.copy(t):Io.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(fr,Io,this.up):ci.lookAt(Io,fr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(ci),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(AA),ds.child=t,this.dispatchEvent(ds),ds.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gd),el.child=t,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(AA),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il=t}};nn.DEFAULT_UP=new R(0,1,0);var Se=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},md={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let B of t.hand.values()){let p=e.getJointPose(B,n),g=this._getHandJoint(l,B);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(md)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Vi={h:0,s:0,l:0};function sl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=ad(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sl(o,r,t+1/3),this.g=sl(o,r,t),this.b=sl(o,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return te.workingToColorSpace(Ke.copy(this),t),Math.round(Kt(Ke.r*255,0,255))*65536+Math.round(Kt(Ke.g*255,0,255))*256+Math.round(Kt(Ke.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=ke){te.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(Vi),Rn.s===0&&(Rn.h=Vi.h),Vi.s===0&&(Vi.h=Rn.h);let n=qc(Rn.h,Vi.h,e),s=qc(Rn.s,Vi.s,e),r=qc(Rn.l,Vi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new vt;vt.NAMES=gu;var _r=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fs=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new R,li=new R,rl=new R,hi=new R,ps=new R,gs=new R,uA=new R,ol=new R,al=new R,cl=new R,ll=new fe,hl=new fe,Al=new fe,Us=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),li.subVectors(n,e),rl.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(li),c=Fn.dot(rl),l=li.dot(li),h=li.dot(rl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ll.setScalar(0),hl.setScalar(0),Al.setScalar(0),ll.fromBufferAttribute(t,e),hl.fromBufferAttribute(t,n),Al.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ll,r.x),o.addScaledVector(hl,r.y),o.addScaledVector(Al,r.z),o}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),li.subVectors(t,e),Fn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Fn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ps.subVectors(s,n),gs.subVectors(r,n),ol.subVectors(t,n);let c=ps.dot(ol),l=gs.dot(ol);if(c<=0&&l<=0)return e.copy(n);al.subVectors(t,s);let h=ps.dot(al),u=gs.dot(al);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(ps,o);cl.subVectors(t,r);let d=ps.dot(cl),m=gs.dot(cl);if(m>=0&&d<=m)return e.copy(r);let B=d*l-c*m;if(B<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(gs,a);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return uA.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(uA,a);let g=1/(p+B+f);return o=B*g,a=f*g,e.copy(n).addScaledVector(ps,o).addScaledVector(gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(t.matrixWorld),this.union(yo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(dr),bo.subVectors(this.max,dr),ms.subVectors(t.a,dr),ws.subVectors(t.b,dr),Bs.subVectors(t.c,dr),!ul(wd,ms,ws,Bs,bo)))return!1;vi.subVectors(ws,ms),Ii.subVectors(Bs,ws),Wi.subVectors(ms,Bs);let e=[0,-vi.z,vi.y,0,-Ii.z,Ii.y,0,-Wi.z,Wi.y,vi.z,0,-vi.x,Ii.z,0,-Ii.x,Wi.z,0,-Wi.x,-vi.y,vi.x,0,-Ii.y,Ii.x,0,-Wi.y,Wi.x,0];return ul(e,ms,ws,Bs,bo)?(So.crossVectors(vi,Ii),e=[So.x,So.y,So.z],ul(e,ms,ws,Bs,bo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new R,new R,new R,new R,new R,new R,new R,new R],Un=new R,yo=new ti,ms=new R,ws=new R,Bs=new R,vi=new R,Ii=new R,Wi=new R,dr=new R,bo=new R,So=new R,Ki=new R,wd=[1,0,0,0,1,0,0,0,1];function ul(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),c=t.dot(Ki),l=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Te=new R,_o=new bt,Bd=0,Ee=class extends $n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zl,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=t!==void 0?wc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):du(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pu(t,this.array)}};var Hs=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gs=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cd=new ti,pr=new R,fl=new R,bi=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(fl)),this.expandByPoint(pr.copy(t.center).sub(fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xd=0,En=new ne,dl=new nn,Cs=new R,fn=new ti,gr=new ti,Xn=new R,Do=new R,Qo=new R,_e=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sd(t)?Gs:Hs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return dl.lookAt(t),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Do.addVectors(this.boundingBox.min,fn.min),Qo.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Do),this.boundingBox.expandByPoint(Qo)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Do.addVectors(fn.min,gr.min),Qo.addVectors(fn.max,gr.max),fn.expandByPoint(Do),fn.expandByPoint(Qo)):(fn.expandByPoint(gr.min),fn.expandByPoint(gr.max))}fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xn.fromBufferAttribute(a,l),c&&(Cs.fromBufferAttribute(t,l),Xn.add(Cs)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new R,c[D]=new R;let h=new R,u=new R,f=new R,d=new bt,m=new bt,B=new bt,p=new R,g=new R;function w(D,S,P){l[D]=l[S]=l[P]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,S),B.fromBufferAttribute(r,P),u.sub(h),f.sub(h),m.sub(d),B.sub(d);let U=1/(m.x*B.y-B.x*m.y);isFinite(U)&&(p.copy(u).multiplyScalar(B.y).addScaledVector(f,-m.y).multiplyScalar(U),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-B.x).multiplyScalar(U),a[D].add(p),a[S].add(p),a[P].add(p),c[D].add(g),c[S].add(g),c[P].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,S=y.length;D<S;++D){let P=y[D],U=P.start,L=P.count;for(let O=U,z=Math.min(t.count,U+L);O<z;O+=3)w(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new R,b=new R,v=new R,A=new R;function C(D){v.fromBufferAttribute(s,D),A.copy(v);let S=a[D];M.copy(S),M.sub(v.multiplyScalar(v.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(A.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(A,M).normalize()),b.crossVectors(A,S);let U=b.dot(c[D])<0?-1:1;o.setXYZW(D,M.x,M.y,M.z,U)}for(let D=0,S=n.count;D<S;++D)l[D]&&C(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),B=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,B),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,B),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(B,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xn.fromBufferAttribute(t,e),Xn.normalize(),t.setXYZ(e,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let B=0,p=c.length;B<p;B++){a.isInterleavedBufferAttribute?d=c[B]*a.data.stride+a.offset:d=c[B]*h;for(let g=0;g<h;g++)f[m++]=l[d++]}return new Ee(f,h,u)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zl,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=fA(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=fA(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function fA(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=rs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var je=new R,Os=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?wc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):du(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pu(t,this.data.array)}},pl=new R,Md=new R,Ed=new Ut,Hn=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pl.subVectors(n,e).cross(Md.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(pl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ed.getNormalMatrix(t),s=this.coplanarPoint(pl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vd=0,di=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Vs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=Tl,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ta,this.stencilZFail=ta,this.stencilZPass=ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ns=class extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xs,mr=new R,Ms=new R,Es=new R,vs=new bt,wr=new bt,mu=new ne,To=new R,Br=new R,Lo=new R,dA=new bt,gl=new bt,pA=new bt,Qr=class extends nn{constructor(t=new Ns){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dr(e,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new Os(n,3,0,!1)),xs.setAttribute("uv",new Os(n,2,3,!1))}this.geometry=xs,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),mu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Es.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-Es.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Po(To.set(-.5,-.5,0),Es,o,Ms,s,r),Po(Br.set(.5,-.5,0),Es,o,Ms,s,r),Po(Lo.set(.5,.5,0),Es,o,Ms,s,r),dA.set(0,0),gl.set(1,0),pA.set(1,1);let a=t.ray.intersectTriangle(To,Br,Lo,!1,mr);if(a===null&&(Po(Br.set(-.5,.5,0),Es,o,Ms,s,r),gl.set(0,1),a=t.ray.intersectTriangle(To,Lo,Br,!1,mr),a===null))return;let c=t.ray.origin.distanceTo(mr);c<t.near||c>t.far||e.push({distance:c,point:mr.clone(),uv:Us.getInterpolation(mr,To,Br,Lo,dA,gl,pA,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Po(i,t,e,n,s,r){vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(wr.x=r*vs.x-s*vs.y,wr.y=s*vs.x+r*vs.y):wr.copy(vs),i.copy(t),i.x+=wr.x,i.y+=wr.y,i.applyMatrix4(mu)}var ui=new R,ml=new R,Ro=new R,Fo=new R,da=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ml.copy(t).add(e).multiplyScalar(.5),Ro.copy(e).sub(t).normalize(),Fo.copy(this.origin).sub(ml);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ro),a=Fo.dot(this.direction),c=-Fo.dot(Ro),l=Fo.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let B=1/h;u*=B,f*=B,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ml).addScaledVector(Ro,f),d}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,B=e.y-o.y,p=e.z-o.z,g=n.x-o.x,w=n.y-o.y,y=n.z-o.z,M=Math.abs(c),b=Math.abs(l),v=Math.abs(h),A,C,D,S,P,U,L,O,z,q,J,j;if(M>=b&&M>=v?(D=c,U=u,z=m,j=g,c>=0?(A=l,C=h,S=f,P=d,L=B,O=p,q=w,J=y):(A=h,C=l,S=d,P=f,L=p,O=B,q=y,J=w)):b>=v?(D=l,U=f,z=B,j=w,l>=0?(A=h,C=c,S=d,P=u,L=p,O=m,q=y,J=g):(A=c,C=h,S=u,P=d,L=m,O=p,q=g,J=y)):(D=h,U=d,z=p,j=y,h>=0?(A=c,C=l,S=u,P=f,L=m,O=B,q=g,J=w):(A=l,C=c,S=f,P=u,L=B,O=m,q=w,J=g)),D===0)return null;let Y=A/D,$=C/D,wt=1/D,Bt=S-Y*U,Xt=P-$*U,X=L-Y*z,dt=O-$*z,xt=q-Y*j,Dt=J-$*j,pt=xt*dt-Dt*X,Nt=Bt*Dt-Xt*xt,De=X*Xt-dt*Bt;if(s){if(pt<0||Nt<0||De<0)return null}else if((pt<0||Nt<0||De<0)&&(pt>0||Nt>0||De>0))return null;let Tt=pt+Nt+De;if(Tt===0)return null;let ce=wt*(pt*U+Nt*z+De*j);return(Tt>0?ce<0:ce>0)?null:this.at(ce/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gn=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gA=new ne,Xi=new da,Uo=new bi,mA=new R,Ho=new R,Go=new R,Oo=new R,wA=new R,BA=new R,CA=new R,No=new bt,ko=new bt,Jo=new bt,wl=new fe,zo=new fe,xA=new R,Yo=new R,ie=class extends nn{constructor(t=new _e,e=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){zo.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(wl.fromBufferAttribute(o[l],e),a?zo.addScaledVector(wl,u):zo.addScaledVector(wl.sub(n),u))}n.add(zo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(Uo.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Uo,mA)===null||Xi.origin.distanceToSquared(mA)>(t.far-t.near)**2))&&(gA.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(gA),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,B=f.length;m<B;m++){let p=f[m],g=o[p.materialIndex],w=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=w,b=y;M<b;M+=3){let v=a.getX(M),A=a.getX(M+1),C=a.getX(M+2);s=Vo(this,g,t,n,l,h,u,v,A,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),B=Math.min(a.count,d.start+d.count);for(let p=m,g=B;p<g;p+=3){let w=a.getX(p),y=a.getX(p+1),M=a.getX(p+2);s=Vo(this,o,t,n,l,h,u,w,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,B=f.length;m<B;m++){let p=f[m],g=o[p.materialIndex],w=Math.max(p.start,d.start),y=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let M=w,b=y;M<b;M+=3){let v=M,A=M+1,C=M+2;s=Vo(this,g,t,n,l,h,u,v,A,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),B=Math.min(c.count,d.start+d.count);for(let p=m,g=B;p<g;p+=3){let w=p,y=p+1,M=p+2;s=Vo(this,o,t,n,l,h,u,w,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Id(i,t,e,n,s,r,o,a){let c;if(t.side===ze?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Li,a),c===null)return null;Yo.copy(a),Yo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Yo);return l<e.near||l>e.far?null:{distance:l,point:Yo.clone(),object:i}}function Vo(i,t,e,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Ho),i.getVertexAttribute("position",c,Go),i.getVertexAttribute("position",l,Oo);let h=Id(i,t,e,n,Ho,Go,Oo,xA);if(h){let u=new R;Us.getBarycoord(xA,Ho,Go,Oo,u),s&&(i.getVertexAttribute("uv",a,No),i.getVertexAttribute("uv",c,ko),i.getVertexAttribute("uv",l,Jo),h.uv=new bt().addScaledVector(No,u.x).addScaledVector(ko,u.y).addScaledVector(Jo,u.z)),r&&(i.getVertexAttribute("uv1",a,No),i.getVertexAttribute("uv1",c,ko),i.getVertexAttribute("uv1",l,Jo),h.uv1=new bt().addScaledVector(No,u.x).addScaledVector(ko,u.y).addScaledVector(Jo,u.z)),o&&(i.getVertexAttribute("normal",a,wA),i.getVertexAttribute("normal",c,BA),i.getVertexAttribute("normal",l,CA),h.normal=new R().addScaledVector(wA,u.x).addScaledVector(BA,u.y).addScaledVector(CA,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new R,materialIndex:0};Us.getNormal(Ho,Go,Oo,f.normal),h.face=f,h.barycoord=u}return h}var Tr=class extends en{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ve,h=ve,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ks=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new ne,MA=new ne,Wo=[],EA=new ti,yd=new ne,Cr=new ie,xr=new bi,Si=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),EA.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(EA)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),xr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),t.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),MA.multiplyMatrices(n,Is),Cr.matrixWorld=MA,Cr.raycast(t,Wo);for(let o=0,a=Wo.length;o<a;o++){let c=Wo[o];c.instanceId=r,c.object=this,e.push(c)}Wo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tr(new Float32Array(s*this.count),s,this.count,Fa,sn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qi=new bi,bd=new bt(.5,.5),Ko=new R,_i=class{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],B=r[9],p=r[10],g=r[11],w=r[12],y=r[13],M=r[14],b=r[15];if(s[0].setComponents(l-o,d-h,g-m,b-w).normalize(),s[1].setComponents(l+o,d+h,g+m,b+w).normalize(),s[2].setComponents(l+a,d+u,g+B,b+y).normalize(),s[3].setComponents(l-a,d-u,g-B,b-y).normalize(),n)s[4].setComponents(c,f,p,M).normalize(),s[5].setComponents(l-c,d-f,g-p,b-M).normalize();else if(s[4].setComponents(l-c,d-f,g-p,b-M).normalize(),e===vn)s[5].setComponents(l+c,d+f,g+p,b+M).normalize();else if(e===Ts)s[5].setComponents(c,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);let e=bd.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ko.x=s.normal.x>0?t.max.x:t.min.x,Ko.y=s.normal.y>0?t.max.y:t.min.y,Ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vA=new ne,pa=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vA.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _i),n[s].setFromProjectionMatrix(vA,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _i),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Lr=class extends en{constructor(t=[],e=gi,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zi=class extends en{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends en{constructor(t,e,n=Nn,s,r,o,a=ve,c=ve,l,h=jn,u=1){if(h!==jn&&h!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pr=class extends pi{constructor(t,e=Nn,n=gi,s,r,o=ve,a=ve,c,l=jn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Rr=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},an=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function m(B,p,g,w,y,M,b,v,A,C,D){let S=M/A,P=b/C,U=M/2,L=b/2,O=v/2,z=A+1,q=C+1,J=0,j=0,Y=new R;for(let $=0;$<q;$++){let wt=$*P-L;for(let Bt=0;Bt<z;Bt++){let Xt=Bt*S-U;Y[B]=Xt*w,Y[p]=wt*y,Y[g]=O,l.push(Y.x,Y.y,Y.z),Y[B]=0,Y[p]=0,Y[g]=v>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(Bt/A),u.push(1-$/C),J+=1}}for(let $=0;$<C;$++)for(let wt=0;wt<A;wt++){let Bt=f+wt+z*$,Xt=f+wt+z*($+1),X=f+(wt+1)+z*($+1),dt=f+(wt+1)+z*$;c.push(Bt,Xt,dt),c.push(Xt,X,dt),j+=6}a.addGroup(d,j,D),d+=j,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Fr=class i extends _e{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,m=n*2+r,B=s+1,p=new R,g=new R;for(let w=0;w<=m;w++){let y=0,M=0,b=0,v=0;if(w<=n){let D=w/n,S=D*Math.PI/2;M=-h-t*Math.cos(S),b=t*Math.sin(S),v=-t*Math.cos(S),y=D*u}else if(w<=n+r){let D=(w-n)/r;M=-h+D*e,b=t,v=0,y=u+D*f}else{let D=(w-n-r)/n,S=D*Math.PI/2;M=h+t*Math.sin(S),b=t*Math.cos(S),v=t*Math.sin(S),y=u+f+D*u}let A=Math.max(0,Math.min(1,y/d)),C=0;w===0?C=-.5/s:w===m&&(C=.5/s);for(let D=0;D<=s;D++){let S=D/s,P=S*Math.PI*2,U=Math.sin(P),L=Math.cos(P);g.x=-b*L,g.y=M,g.z=b*U,a.push(g.x,g.y,g.z),p.set(-b*L,v,b*U),p.normalize(),c.push(p.x,p.y,p.z),l.push(S+C,A)}if(w>0){let D=(w-1)*B;for(let S=0;S<s;S++){let P=D+S,U=D+S+1,L=w*B+S,O=w*B+S+1;o.push(P,U,L),o.push(U,O,L)}}}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ur=class i extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new R,h=new bt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Je=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,B=[],p=n/2,g=0;w(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function w(){let M=new R,b=new R,v=0,A=(e-t)/n;for(let C=0;C<=r;C++){let D=[],S=C/r,P=S*(e-t)+t;for(let U=0;U<=s;U++){let L=U/s,O=L*c+a,z=Math.sin(O),q=Math.cos(O);b.x=P*z,b.y=-S*n+p,b.z=P*q,u.push(b.x,b.y,b.z),M.set(z,A,q).normalize(),f.push(M.x,M.y,M.z),d.push(L,1-S),D.push(m++)}B.push(D)}for(let C=0;C<s;C++)for(let D=0;D<r;D++){let S=B[D][C],P=B[D+1][C],U=B[D+1][C+1],L=B[D][C+1];(t>0||D!==0)&&(h.push(S,P,L),v+=3),(e>0||D!==r-1)&&(h.push(P,U,L),v+=3)}l.addGroup(g,v,0),g+=v}function y(M){let b=m,v=new bt,A=new R,C=0,D=M===!0?t:e,S=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,p*S,0),f.push(0,S,0),d.push(.5,.5),m++;let P=m;for(let U=0;U<=s;U++){let O=U/s*c+a,z=Math.cos(O),q=Math.sin(O);A.x=D*q,A.y=p*S,A.z=D*z,u.push(A.x,A.y,A.z),f.push(0,S,0),v.x=z*.5+.5,v.y=q*.5*S+.5,d.push(v.x,v.y),m++}for(let U=0;U<s;U++){let L=b+U,O=P+U;M===!0?h.push(O,O+1,L):h.push(O+1,O,L),C+=3}l.addGroup(g,C,M===!0?1:2),g+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ji=class i extends Je{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hr=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let y=new R,M=new R,b=new R;for(let v=0;v<e.length;v+=3)d(e[v+0],y),d(e[v+1],M),d(e[v+2],b),c(y,M,b,w)}function c(w,y,M,b){let v=b+1,A=[];for(let C=0;C<=v;C++){A[C]=[];let D=w.clone().lerp(M,C/v),S=y.clone().lerp(M,C/v),P=v-C;for(let U=0;U<=P;U++)U===0&&C===v?A[C][U]=D:A[C][U]=D.clone().lerp(S,U/P)}for(let C=0;C<v;C++)for(let D=0;D<2*(v-C)-1;D++){let S=Math.floor(D/2);D%2===0?(f(A[C][S+1]),f(A[C+1][S]),f(A[C][S])):(f(A[C][S+1]),f(A[C+1][S+1]),f(A[C+1][S]))}}function l(w){let y=new R;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(w),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let w=new R;for(let y=0;y<r.length;y+=3){w.x=r[y+0],w.y=r[y+1],w.z=r[y+2];let M=p(w)/2/Math.PI+.5,b=g(w)/Math.PI+.5;o.push(M,1-b)}m(),u()}function u(){for(let w=0;w<o.length;w+=6){let y=o[w+0],M=o[w+2],b=o[w+4],v=Math.max(y,M,b),A=Math.min(y,M,b);v>.9&&A<.1&&(y<.2&&(o[w+0]+=1),M<.2&&(o[w+2]+=1),b<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,y){let M=w*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function m(){let w=new R,y=new R,M=new R,b=new R,v=new bt,A=new bt,C=new bt;for(let D=0,S=0;D<r.length;D+=9,S+=6){w.set(r[D+0],r[D+1],r[D+2]),y.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),v.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),b.copy(w).add(y).add(M).divideScalar(3);let P=p(b);B(v,S+0,w,P),B(A,S+2,y,P),B(C,S+4,M,P)}}function B(w,y,M,b){b<0&&w.x===1&&(o[y]=w.x-1),M.x===0&&M.z===0&&(o[y]=b/2/Math.PI+.5)}function p(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Js=class i extends Hr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Gr=class i extends _e{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new R,f=new bt,d=new R,m=new R,B=new R,p=0,g=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:p=t[w+1].x-t[w].x,g=t[w+1].y-t[w].y,d.x=g*1,d.y=-p,d.z=g*0,B.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:B.normalize(),c.push(B.x,B.y,B.z);break;default:p=t[w+1].x-t[w].x,g=t[w+1].y-t[w].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=B.x,d.y+=B.y,d.z+=B.z,d.normalize(),c.push(d.x,d.y,d.z),B.copy(m)}for(let w=0;w<=e;w++){let y=n+w*h*s,M=Math.sin(y),b=Math.cos(y);for(let v=0;v<=t.length-1;v++){u.x=t[v].x*M,u.y=t[v].y,u.z=t[v].x*b,o.push(u.x,u.y,u.z),f.x=w/e,f.y=v/(t.length-1),a.push(f.x,f.y);let A=c[3*v+0]*M,C=c[3*v+1],D=c[3*v+0]*b;l.push(A,C,D)}}for(let w=0;w<e;w++)for(let y=0;y<t.length-1;y++){let M=y+w*t.length,b=M,v=M+t.length,A=M+t.length+1,C=M+1;r.push(b,v,C),r.push(A,C,v)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var cn=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],B=[],p=[];for(let g=0;g<h;g++){let w=g*f-o;for(let y=0;y<l;y++){let M=y*u-r;m.push(M,-w,0),B.push(0,0,1),p.push(y/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let w=0;w<a;w++){let y=w+l*g,M=w+l*(g+1),b=w+1+l*(g+1),v=w+1+l*g;d.push(y,M,v),d.push(M,b,v)}this.setIndex(d),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(B,3)),this.setAttribute("uv",new qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Or=class i extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new R,m=new bt;for(let B=0;B<=s;B++){for(let p=0;p<=n;p++){let g=r+p/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let B=0;B<s;B++){let p=B*(n+1);for(let g=0;g<n;g++){let w=g+p,y=w,M=w+n+1,b=w+n+2,v=w+1;a.push(y,M,v),a.push(M,b,v)}}this.setIndex(a),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var On=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new R,f=new R,d=[],m=[],B=[],p=[];for(let g=0;g<=n;g++){let w=[],y=g/n,M=o+y*a,b=t*Math.cos(M),v=Math.sqrt(t*t-b*b),A=0;g===0&&o===0?A=.5/e:g===n&&c===Math.PI&&(A=-.5/e);for(let C=0;C<=e;C++){let D=C/e,S=s+D*r;u.x=-v*Math.cos(S),u.y=b,u.z=v*Math.sin(S),m.push(u.x,u.y,u.z),f.copy(u).normalize(),B.push(f.x,f.y,f.z),p.push(D+A,1-y),w.push(l++)}h.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){let y=h[g][w+1],M=h[g][w],b=h[g+1][w],v=h[g+1][w+1];(g!==0||o>0)&&d.push(y,M,v),(g!==n-1||c<Math.PI)&&d.push(M,b,v)}this.setIndex(d),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(B,3)),this.setAttribute("uv",new qt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Nr=class i extends Hr{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},$i=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new R,d=new R,m=new R;for(let B=0;B<=n;B++){let p=o+B/n*a;for(let g=0;g<=s;g++){let w=g/s*r;d.x=(t+e*Math.cos(p))*Math.cos(w),d.y=(t+e*Math.cos(p))*Math.sin(w),d.z=e*Math.sin(p),l.push(d.x,d.y,d.z),f.x=t*Math.cos(w),f.y=t*Math.sin(w),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(B/n)}}for(let B=1;B<=n;B++)for(let p=1;p<=s;p++){let g=(s+1)*B+p-1,w=(s+1)*(B-1)+p-1,y=(s+1)*(B-1)+p,M=(s+1)*B+p;c.push(g,w,M),c.push(w,y,M)}this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(IA(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(IA(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Xe(i){let t={};for(let e=0;e<i.length;e++){let n=os(i[e]);for(let s in n)t[s]=n[s]}return t}function IA(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $l(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var wu={clone:os,merge:Xe},_d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_d,this.fragmentShader=Dd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ga=class extends gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kr=class extends ln{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ma=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wa=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ba=class extends Di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xl,endingEnd:xl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ml:r=t,a=2*e-n;break;case El:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ml:o=t,c=2*n-e;break;case El:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),B=m*m,p=B*m,g=-f*p+2*f*B-f*m,w=(1+f)*p+(-1.5-2*f)*B+(-.5+f)*m+1,y=(-1-d)*p+(1.5+d)*B+.5*m,M=d*p-d*B;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+w*o[l+b]+y*o[c+b]+M*o[u+b];return r}},Ca=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},xa=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ma=class extends Di{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),B=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*B+o[c+p]*m;return r}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let B=o[l+m],p=o[c+m],g=d*f+m*2,w=u[g],y=u[g+1],M=t*f+m*2,b=h[M],v=h[M+1],A=Td(n,e,w,b,s);r[m]=Bu(A,B,y,v,p)}return r}};function Bu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Qd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Td(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Bu(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Qd(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Xo(t.settings)&&(n.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ma(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mr:e=this.InterpolantFactoryMethodDiscrete;break;case la:e=this.InterpolantFactoryMethodLinear;break;case $o:e=this.InterpolantFactoryMethodSmooth;break;case Cl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return $o;case this.InterpolantFactoryMethodBezier:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Xo(this.settings)&&(yA(this.settings.inTangents,t),yA(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Xo(this.settings)&&(bA(this.settings.inTangents,t),bA(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Qt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&od(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$o,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let B=e[u+m];if(B!==e[f+m]||B!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yA(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bA(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=la;var Qi=class extends mn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Mr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};Ea.prototype.ValueTypeName="color";var va=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};va.prototype.ValueTypeName="number";var Ia=class extends Di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)on.slerpFlat(r,0,o,l-a,o,l,c);return r}},Jr=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ia(this.times,this.values,this.getValueSize(),t)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends mn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Mr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};ya.prototype.ValueTypeName="vector";var ba=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cu=new ba,Sa=class{constructor(t){this.manager=t!==void 0?t:Cu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Yr=class extends zr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bl=new ne,SA=new R,_A=new R,_a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;SA.setFromMatrixPosition(t.matrixWorld),e.position.copy(SA),_A.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_A),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Ts||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},qo=new R,Zo=new on,qn=new R,Vr=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qo,Zo,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Zo,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(qo,Zo,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qo,Zo,qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},yi=new R,DA=new bt,QA=new bt,$e=class extends Vr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(Xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,DA,QA),e.subVectors(QA,DA)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wr=class extends Vr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vl=class extends _a{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new vl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var bs=-90,Ss=1,zs=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(bs,Ss,t,e);s.layers=this.layers,this.add(s);let r=new $e(bs,Ss,t,e);r.layers=this.layers,this.add(r);let o=new $e(bs,Ss,t,e);o.layers=this.layers,this.add(o);let a=new $e(bs,Ss,t,e);a.layers=this.layers,this.add(a);let c=new $e(bs,Ss,t,e);c.layers=this.layers,this.add(c);let l=new $e(bs,Ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let B=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=B,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Da=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var th="\\[\\]\\.:\\/",Ld=new RegExp("["+th+"]","g"),eh="[^"+th+"]",Pd="[^"+th.replace("\\.","")+"]",Rd=/((?:WC+[\/:])*)/.source.replace("WC",eh),Fd=/(WCOD+)?/.source.replace("WCOD",Pd),Ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eh),Hd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eh),Gd=new RegExp("^"+Rd+Fd+Ud+Hd+"$"),Od=["material","materials","bones","map"],jo=["__proto__","constructor","prototype"],Il=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ld,"")}static parseTrackName(t){let e=Gd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Od.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(jo.includes(n)||jo.includes(e.objectIndex)||jo.includes(s)||jo.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Il;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jw=new Float32Array(1);var ah=class ah{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ah.prototype.isMatrix2=!0;var yl=ah;function nh(i,t,e,n){let s=Nd(n);switch(e){case Vl:return i*t;case Fa:return i*t/s.components*s.byteLength;case Ua:return i*t/s.components*s.byteLength;case Ri:return i*t*2/s.components*s.byteLength;case Ha:return i*t*2/s.components*s.byteLength;case Wl:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case Ga:return i*t*4/s.components*s.byteLength;case jr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Na:case Ja:return Math.max(i,16)*Math.max(t,8)/4;case Oa:case ka:return Math.max(i,8)*Math.max(t,8)/2;case za:case Ya:case Wa:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Va:case no:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hc:case Ac:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fc:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case io:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nd(i){switch(i){case hn:case kl:return{byteLength:1,components:1};case Ws:case Jl:case kn:return{byteLength:2,components:1};case Pa:case Ra:return{byteLength:2,components:4};case Nn:case La:case sn:return{byteLength:4,components:1};case zl:case Yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ku(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wd(i){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,u),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,l,h){let u=l.array,f=l.updateRanges;if(i.bindBuffer(h,c),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let B=f[d],p=f[m];p.start<=B.start+B.count+1?B.count=Math.max(B.count,p.start+p.count-B.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,B=f.length;m<B;m++){let p=f[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var Kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,np=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,op=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ap=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,cp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ip=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Gp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Yp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Vp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ig=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Tg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,tm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,em=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,nm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,om=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,am=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,cm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,um=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,pm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Mm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Em=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Im=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ym=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,zt={alphahash_fragment:Kd,alphahash_pars_fragment:Xd,alphamap_fragment:qd,alphamap_pars_fragment:Zd,alphatest_fragment:jd,alphatest_pars_fragment:$d,aomap_fragment:tp,aomap_pars_fragment:ep,batching_pars_vertex:np,batching_vertex:ip,begin_vertex:sp,beginnormal_vertex:rp,bsdfs:op,iridescence_fragment:ap,bumpmap_pars_fragment:cp,clipping_planes_fragment:lp,clipping_planes_pars_fragment:hp,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:up,color_fragment:fp,color_pars_fragment:dp,color_pars_vertex:pp,color_vertex:gp,common:mp,defaultnormal_vertex:wp,displacementmap_pars_vertex:Bp,displacementmap_vertex:Cp,emissivemap_fragment:xp,emissivemap_pars_fragment:Mp,colorspace_fragment:Ep,colorspace_pars_fragment:vp,envmap_fragment:Ip,envmap_common_pars_fragment:yp,envmap_pars_fragment:bp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Gp,envmap_vertex:_p,fog_vertex:Dp,fog_pars_vertex:Qp,fog_fragment:Tp,fog_pars_fragment:Lp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Rp,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:Up,lights_pars_begin:Hp,lights_toon_fragment:Op,lights_toon_pars_fragment:Np,lights_phong_fragment:kp,lights_phong_pars_fragment:Jp,lights_physical_fragment:zp,lights_physical_pars_fragment:Yp,lights_fragment_begin:Vp,lights_fragment_maps:Wp,lights_fragment_end:Kp,lightprobes_pars_fragment:Xp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:jp,logdepthbuf_vertex:$p,map_fragment:tg,map_pars_fragment:eg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:og,morphcolor_vertex:ag,morphnormal_vertex:cg,morphtarget_pars_vertex:lg,morphtarget_vertex:hg,normal_fragment_begin:Ag,normal_fragment_maps:ug,normal_pars_fragment:fg,normal_pars_vertex:dg,normal_vertex:pg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:wg,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:Cg,opaque_fragment:xg,packing:Mg,premultiplied_alpha_fragment:Eg,project_vertex:vg,dithering_fragment:Ig,dithering_pars_fragment:yg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:Sg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:Dg,shadowmap_vertex:Qg,shadowmask_pars_fragment:Tg,skinbase_vertex:Lg,skinning_pars_vertex:Pg,skinning_vertex:Rg,skinnormal_vertex:Fg,specularmap_fragment:Ug,specularmap_pars_fragment:Hg,tonemapping_fragment:Gg,tonemapping_pars_fragment:Og,transmission_fragment:Ng,transmission_pars_fragment:kg,uv_pars_fragment:Jg,uv_pars_vertex:zg,uv_vertex:Yg,worldpos_vertex:Vg,background_vert:Wg,background_frag:Kg,backgroundCube_vert:Xg,backgroundCube_frag:qg,cube_vert:Zg,cube_frag:jg,depth_vert:$g,depth_frag:tm,distance_vert:em,distance_frag:nm,equirect_vert:im,equirect_frag:sm,linedashed_vert:rm,linedashed_frag:om,meshbasic_vert:am,meshbasic_frag:cm,meshlambert_vert:lm,meshlambert_frag:hm,meshmatcap_vert:Am,meshmatcap_frag:um,meshnormal_vert:fm,meshnormal_frag:dm,meshphong_vert:pm,meshphong_frag:gm,meshphysical_vert:mm,meshphysical_frag:wm,meshtoon_vert:Bm,meshtoon_frag:Cm,points_vert:xm,points_frag:Mm,shadow_vert:Em,shadow_frag:vm,sprite_vert:Im,sprite_frag:ym},oo=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new an(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:es});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===is&&(e.minFilter=tn),new zs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},xc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new zs(1,10,null),this._boxMesh=new ie(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===gi||t.mapping===Pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mc(i,t,e){return new oo(i,{minFilter:is,generateMipmaps:t,type:kn,colorSpace:Er,depthBuffer:e})}function qs(i,t,e){return new gn({name:i,uniforms:t,vertexShader:zt.cube_vert,fragmentShader:e,side:ze,blending:es,depthTest:!1,depthWrite:!1})}function xu(i){return qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Mu(i){return qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bm=256,Eu=256,Sm=512,hh=class{constructor(t){this._cubeMapGenerator=new xc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(mc(6/r),16),bm),a=Math.min(2*o,Eu),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Mc(o,!1,!1),n.texture.minFilter=tn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=_m());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===gi||t.mapping===Pi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(mc(s),Eu),Sm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function _m(){return qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ft={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},si={basic:{uniforms:Xe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Xe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Xe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Xe([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Xe([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new vt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Xe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Xe([ft.points,ft.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Xe([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Xe([ft.common,ft.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Xe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Xe([ft.sprite,ft.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Xe([ft.common,ft.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Xe([ft.lights,ft.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};si.physical={uniforms:Xe([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var Bc={r:0,b:0,g:0},Dm=new ne,Ju=new Ut;Ju.set(-1,0,0,0,1,0,0,0,1);function Qm(i,t,e,n,s,r){let o=new vt(0),a=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,m=null;function B(b){let v=b.isScene===!0?b.background:null;if(v&&v.isTexture){let A=v.mapping;(A===gi||A===Pi||A===qr||A===Zr)&&b.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(b):v=t.get(v)}return v}function p(b){let v=b.background,A=d.get(b);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},d.set(b,A));let C=b.backgroundBlurriness;if(A.texture!==v||A.version!==v.pmremVersion||A.blurriness!==C){let D=v.image;if(!(D&&(v.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new hh(i)),A.renderTarget=m.fromTexture(v,C,A.renderTarget),A.texture!==v&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),v.addEventListener("dispose",A.onTextureDispose),A.texture=v),A.version=v.pmremVersion,A.blurriness=C}return A.renderTarget.texture}function g(b){let v=!1,A=B(b);A===null?y(o,a):A&&A.isColor&&(y(A,1),v=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(b,v){let A=B(v);A&&A.isCubeTexture?(l===void 0&&(l=new ie(new an(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:os(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,D,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=A,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(v.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ju),l.material.toneMapped=te.getTransfer(A.colorSpace)!==ae,(h!==A||u!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,u=A.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ie(new cn(2,2),new gn({name:"BackgroundMaterial",uniforms:os(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=te.getTransfer(A.colorSpace)!==ae,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||u!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,u=A.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function y(b,v){b.getRGB(Bc,$l(i)),e.buffers.color.setClear(Bc.r,Bc.g,Bc.b,v,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(b,v=1){o.set(b),a=v,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,y(o,a)},render:g,addToRenderList:w,dispose:M}}function Tm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(P,U,L,O,z){let q=!1,J=u(P,O,L,U);r!==J&&(r=J,l(r.object)),q=d(P,O,L,z),q&&m(P,O,L,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,M(P,U,L,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,U,L,O){let z=O.wireframe===!0,q=n[U.id];q===void 0&&(q={},n[U.id]=q);let J=P.isInstancedMesh===!0?P.id:0,j=q[J];j===void 0&&(j={},q[J]=j);let Y=j[L.id];Y===void 0&&(Y={},j[L.id]=Y);let $=Y[z];return $===void 0&&($=f(c()),Y[z]=$),$}function f(P){let U=[],L=[],O=[];for(let z=0;z<e;z++)U[z]=0,L[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:O,object:P,attributes:{},index:null}}function d(P,U,L,O){let z=r.attributes,q=U.attributes,J=0,j=L.getAttributes();for(let Y in j)if(j[Y].location>=0){let wt=z[Y],Bt=q[Y];if(Bt===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(Bt=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(Bt=P.instanceColor)),wt===void 0||wt.attribute!==Bt||Bt&&wt.data!==Bt.data)return!0;J++}return r.attributesNum!==J||r.index!==O}function m(P,U,L,O){let z={},q=U.attributes,J=0,j=L.getAttributes();for(let Y in j)if(j[Y].location>=0){let wt=q[Y];wt===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(wt=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(wt=P.instanceColor));let Bt={};Bt.attribute=wt,wt&&wt.data&&(Bt.data=wt.data),z[Y]=Bt,J++}r.attributes=z,r.attributesNum=J,r.index=O}function B(){let P=r.newAttributes;for(let U=0,L=P.length;U<L;U++)P[U]=0}function p(P){g(P,0)}function g(P,U){let L=r.newAttributes,O=r.enabledAttributes,z=r.attributeDivisors;L[P]=1,O[P]===0&&(i.enableVertexAttribArray(P),O[P]=1),z[P]!==U&&(i.vertexAttribDivisor(P,U),z[P]=U)}function w(){let P=r.newAttributes,U=r.enabledAttributes;for(let L=0,O=U.length;L<O;L++)U[L]!==P[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function y(P,U,L,O,z,q,J){J===!0?i.vertexAttribIPointer(P,U,L,z,q):i.vertexAttribPointer(P,U,L,O,z,q)}function M(P,U,L,O){B();let z=O.attributes,q=L.getAttributes(),J=U.defaultAttributeValues;for(let j in q){let Y=q[j];if(Y.location>=0){let $=z[j];if($===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let wt=$.normalized,Bt=$.itemSize,Xt=t.get($);if(Xt===void 0)continue;let X=Xt.buffer,dt=Xt.type,xt=Xt.bytesPerElement,Dt=dt===i.INT||dt===i.UNSIGNED_INT||$.gpuType===La;if($.isInterleavedBufferAttribute){let pt=$.data,Nt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,De=$.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Tt=0;Tt<Y.locationSize;Tt++)g(Y.location+Tt,pt.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Tt=0;Tt<Y.locationSize;Tt++)p(Y.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Tt=0;Tt<Y.locationSize;Tt++)y(Y.location+Tt,Bt/Y.locationSize,dt,wt,Nt*xt,(De+Bt/Y.locationSize*Tt)*xt,Dt)}else{if($.isInstancedBufferAttribute){for(let pt=0;pt<Y.locationSize;pt++)g(Y.location+pt,$.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let pt=0;pt<Y.locationSize;pt++)p(Y.location+pt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let pt=0;pt<Y.locationSize;pt++)y(Y.location+pt,Bt/Y.locationSize,dt,wt,Bt*xt,Bt/Y.locationSize*pt*xt,Dt)}}else if(J!==void 0){let wt=J[j];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(Y.location,wt);break;case 3:i.vertexAttrib3fv(Y.location,wt);break;case 4:i.vertexAttrib4fv(Y.location,wt);break;default:i.vertexAttrib1fv(Y.location,wt)}}}}w()}function b(){D();for(let P in n){let U=n[P];for(let L in U){let O=U[L];for(let z in O){let q=O[z];for(let J in q)h(q[J].object),delete q[J];delete O[z]}}delete n[P]}}function v(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let L in U){let O=U[L];for(let z in O){let q=O[z];for(let J in q)h(q[J].object),delete q[J];delete O[z]}}delete n[P.id]}function A(P){for(let U in n){let L=n[U];for(let O in L){let z=L[O];if(z[P.id]===void 0)continue;let q=z[P.id];for(let J in q)h(q[J].object),delete q[J];delete z[P.id]}}}function C(P){for(let U in n){let L=n[U],O=P.isInstancedMesh===!0?P.id:0,z=L[O];if(z!==void 0){for(let q in z){let J=z[q];for(let j in J)h(J[j].object),delete J[j];delete z[q]}delete L[O],Object.keys(L).length===0&&delete n[U]}}}function D(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:C,releaseStatesOfProgram:A,initAttributes:B,enableAttribute:p,disableUnusedAttributes:w}}function Lm(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Pm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Jn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==hn&&A!==sn&&!C&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ft("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),B=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:B,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:w,maxVaryings:y,maxFragmentUniforms:M,maxSamples:b,samples:v}}function Rm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Hn,a=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,B=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let w=r?0:n,y=w*4,M=g.clippingState||null;c.value=M,M=h(m,f,y,d);for(let b=0;b!==y;++b)M[b]=e[b];g.clippingState=M,this.numIntersection=B?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let B=u!==null?u.length:0,p=null;if(B!==0){if(p=c.value,m!==!0||p===null){let g=d+B*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,M=d;y!==B;++y,M+=4)o.copy(u[y]).applyMatrix4(w,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=B,t.numIntersection=0,p}}var vu=256,Fm=3,Um=20,zu=256,Yu=16,Hm=3,Gm=new R,Om=new vt,Xs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Gm}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,B=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,B===null&&(t.background=c.getClearColor(Om));let p=new zs(n,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=m,t.background=B,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vu,mc(t))}_fromTexture(t,e){t.mapping===gi||t.mapping===Pi?this._setSize(t.image.length===0?vu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mc(t,!1,!1),n=Math.log2(t)-Fm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Nm(),this._integrationMaterial=km());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Hm)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(zu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Nm(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function km(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jm(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Um}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function zm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===qr||d===Zr)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let B=new oo(m.height);return B.fromEquirectangularTexture(i,f),t.set(f,B),f.addEventListener("dispose",l),a(B.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===qr||d===Zr,B=d===gi||d===Pi;if(m||B){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Xs(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let w=f.image;return m&&w&&w.height>0||B&&w&&c(w)?(n===null&&(n=new Xs(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===qr?f.mapping=gi:d===Zr&&(f.mapping=Pi),f}function c(f){let d=0,m=6;for(let B=0;B<m;B++)f[B]!==void 0&&d++;return d===m}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Ym(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&In("WebGLRenderer: "+n+" extension not supported."),s}}}function Vm(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let B=r.get(m);B&&(t.remove(B),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,B){return s[B.id]!==void 0||(B.addEventListener("dispose",a),s[B.id]=new WeakRef(B),o.register(B,B.id,B),e.memory.geometries++),B}function h(m){let B=m.attributes;for(let p in B)t.update(B[p],i.ARRAY_BUFFER)}function u(m){let B=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let w=B!==null?B.count:p.count-1,y=p.count>=65535?Gs:Hs,M=new y(Math.ceil(w/3)*6,1),b=M.array;if(B!==null){let A=B.array;g=B.version;for(let C=0,D=0;C<w;C+=3){let S=A[C+0],P=A[C+1],U=A[C+2];b[D++]=S,b[D++]=P,b[D++]=P,b[D++]=U,b[D++]=U,b[D++]=S}}else{g=p.version;for(let A=0,C=0;A<w;A+=3){let D=A+0,S=A+1,P=A+2;b[C++]=D,b[C++]=S,b[C++]=S,b[C++]=P,b[C++]=P,b[C++]=D}}M.version=g;let v=r.get(m);v&&t.remove(v),r.set(m,M)}function f(m){let B=r.get(m);if(B){let p=m.index;p!==null&&B.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let B=s[m].deref();B!==void 0&&c(B)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function Wm(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let B=0;for(let p=0;p<d;p++)B+=f[p];e.update(B,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Km(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xm(i,t,e){let n=new WeakMap,s=new fe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let D=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,B=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),B===!0&&(y=3);let M=a.attributes.position.count*y,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let v=new Float32Array(M*b*4*u),A=new br(v,M,b,u);A.type=sn,A.needsUpdate=!0;let C=y*4;for(let S=0;S<u;S++){let P=p[S],U=g[S],L=w[S],O=M*b*4*S;for(let z=0;z<P.count;z++){let q=z*C;d===!0&&(s.fromBufferAttribute(P,z),v[O+q+0]=s.x,v[O+q+1]=s.y,v[O+q+2]=s.z,v[O+q+3]=0),m===!0&&(s.fromBufferAttribute(U,z),v[O+q+4]=s.x,v[O+q+5]=s.y,v[O+q+6]=s.z,v[O+q+7]=0),B===!0&&(s.fromBufferAttribute(L,z),v[O+q+8]=s.x,v[O+q+9]=s.y,v[O+q+10]=s.z,v[O+q+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new bt(M,b)},n.set(a,f),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let B=0;B<l.length;B++)d+=l[B];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function qm(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Zm={[Pl]:"LINEAR_TONE_MAPPING",[Rl]:"REINHARD_TONE_MAPPING",[Fl]:"CINEON_TONE_MAPPING",[Ul]:"ACES_FILMIC_TONE_MAPPING",[Gl]:"AGX_TONE_MAPPING",[Xr]:"NEUTRAL_TONE_MAPPING",[Hl]:"CUSTOM_TONE_MAPPING"};function jm(i,t,e,n,s,r){let o=new dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new _e;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let u=new ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ie(h,u),d=new Wr(-1,1,1,-1,0,1),m=null,B=null,p=!1,g,w=null,y=[],M=!1,b=performance.now();this.setSize=function(v,A){o.setSize(v,A),a!==null&&a.setSize(v,A),c!==null&&c.setSize(v,A);for(let C=0;C<y.length;C++){let D=y[C];D.setSize&&D.setSize(v,A)}},this.setEffects=function(v){y=v,M=y.length>0&&y[0].isRenderPass===!0;let A=o.width,C=o.height;y.length>0&&a===null&&(a=new dn(A,C,{type:kn,depthBuffer:!1,stencilBuffer:!1}),c=new dn(A,C,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&y.some(S=>S.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&l===null&&(l=new pi(A,C),r===!0&&(l.format=ni,l.type=ss)),o.dispose(),o.depthTexture=D?l:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let S=0;S<y.length;S++){let P=y[S];P.setSize&&P.setSize(A,C),D&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(v,A){if(p||v.toneMapping===ei&&y.length===0)return!1;if(w=A,A!==null){let C=A.width,D=A.height;(o.width!==C||o.height!==D)&&this.setSize(C,D)}return M===!1&&v.setRenderTarget(o),g=v.toneMapping,v.toneMapping=ei,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=g,p=!0;let A=performance.now(),C=(A-b)/1e3;b=A;let D=o,S=a;for(let P=0;P<y.length;P++){let U=y[P];U.enabled!==!1&&(U.render(v,S,D,C),U.needsSwap!==!1&&(D=S,S=S===a?c:a))}if(m!==v.outputColorSpace||B!==v.toneMapping){m=v.outputColorSpace,B=v.toneMapping,u.defines={},te.getTransfer(m)===ae&&(u.defines.SRGB_TRANSFER="");let P=Zm[B];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,v.setRenderTarget(w),v.render(f,d),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Vu=new en,Wu=new pi(1,1),Ku=new Pr(1),Xu=new br,qu=new fa,Zu=new Lr,Iu=[],yu=[],bu=new Float32Array(16),Su=new Float32Array(9),_u=new Float32Array(4);function Zs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Iu[s];if(r===void 0&&(r=new Float32Array(s),Iu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vc(i,t){let e=yu[t];e===void 0&&(e=new Int32Array(t),yu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $m(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function t0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function e0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function n0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function i0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Fe(e,n))return;_u.set(n),i.uniformMatrix2fv(this.addr,!1,_u),Ue(e,n)}}function s0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Fe(e,n))return;Su.set(n),i.uniformMatrix3fv(this.addr,!1,Su),Ue(e,n)}}function r0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Fe(e,n))return;bu.set(n),i.uniformMatrix4fv(this.addr,!1,bu),Ue(e,n)}}function o0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function a0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function c0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function l0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function h0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function f0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function Ic(i){return i.version===0&&(i.compareFunction=ql,i.needsUpdate=!0),i}function d0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ic(Wu):r=Vu,e.setTexture2D(t||r,s)}function p0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qu,s)}function g0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ic(Ku):r=Zu,e.setTextureCube(t||r,s)}function m0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xu,s)}function w0(i){switch(i){case 5126:return $m;case 35664:return t0;case 35665:return e0;case 35666:return n0;case 35674:return i0;case 35675:return s0;case 35676:return r0;case 5124:case 35670:return o0;case 35667:case 35671:return a0;case 35668:case 35672:return c0;case 35669:case 35673:return l0;case 5125:return h0;case 36294:return A0;case 36295:return u0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return m0}}function B0(i,t){i.uniform1fv(this.addr,t)}function C0(i,t){let e=Zs(t,this.size,2);i.uniform2fv(this.addr,e)}function x0(i,t){let e=Zs(t,this.size,3);i.uniform3fv(this.addr,e)}function M0(i,t){let e=Zs(t,this.size,4);i.uniform4fv(this.addr,e)}function E0(i,t){let e=Zs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function v0(i,t){let e=Zs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I0(i,t){let e=Zs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function y0(i,t){i.uniform1iv(this.addr,t)}function b0(i,t){i.uniform2iv(this.addr,t)}function S0(i,t){i.uniform3iv(this.addr,t)}function _0(i,t){i.uniform4iv(this.addr,t)}function D0(i,t){i.uniform1uiv(this.addr,t)}function Q0(i,t){i.uniform2uiv(this.addr,t)}function T0(i,t){i.uniform3uiv(this.addr,t)}function L0(i,t){i.uniform4uiv(this.addr,t)}function P0(i,t,e){let n=this.cache,s=t.length,r=vc(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ic(Wu):o=Vu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function R0(i,t,e){let n=this.cache,s=t.length,r=vc(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||qu,r[o])}function F0(i,t,e){let n=this.cache,s=t.length,r=vc(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ic(Ku):o=Zu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function U0(i,t,e){let n=this.cache,s=t.length,r=vc(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xu,r[o])}function H0(i){switch(i){case 5126:return B0;case 35664:return C0;case 35665:return x0;case 35666:return M0;case 35674:return E0;case 35675:return v0;case 35676:return I0;case 5124:case 35670:return y0;case 35667:case 35671:return b0;case 35668:case 35672:return S0;case 35669:case 35673:return _0;case 5125:return D0;case 36294:return Q0;case 36295:return T0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return U0}}var Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w0(e.type)}},uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H0(e.type)}},fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ch=/(\w+)(\])?(\[|\.)?/g;function Du(i,t){i.seq.push(t),i.map[t.id]=t}function G0(i,t,e){let n=i.name,s=n.length;for(ch.lastIndex=0;;){let r=ch.exec(n),o=ch.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Du(e,l===void 0?new Ah(a,i,t):new uh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new fh(a),Du(e,u)),e=u}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);G0(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Qu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var O0=37297,N0=0;function k0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Tu=new Ut;function J0(i){te._getMatrix(Tu,te.workingColorSpace,i);let t=`mat3( ${Tu.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case vr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+k0(i.getShaderSource(t),a)}else return r}function z0(i,t){let e=J0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y0={[Pl]:"Linear",[Rl]:"Reinhard",[Fl]:"Cineon",[Ul]:"ACESFilmic",[Gl]:"AgX",[Xr]:"Neutral",[Hl]:"Custom"};function V0(i,t){let e=Y0[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cc=new R;function W0(){te.getLuminanceCoefficients(Cc);let i=Cc.x.toFixed(4),t=Cc.y.toFixed(4),e=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function X0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function q0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ro(i){return i!==""}function Pu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(i){return i.replace(Z0,j0)}function j0(i,t){let e=zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dh(e)}var $0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(i){return i.replace($0,tw)}function tw(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ew={[ts]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function nw(i){return ew[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iw={[Pi]:"ENVMAP_MODE_REFRACTION"};function sw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":iw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rw={[Ll]:"ENVMAP_BLENDING_MULTIPLY",[$A]:"ENVMAP_BLENDING_MIX",[tu]:"ENVMAP_BLENDING_ADD"};function ow(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":rw[i.combine]||"ENVMAP_BLENDING_NONE"}function aw(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=nw(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sw(e),u=ow(e),f=K0(e),d=X0(r),m=s.createProgram(),B,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(B=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ro).join(`
`),B.length>0&&(B+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ro).join(`
`),p.length>0&&(p+=`
`)):(B=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),p=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?zt.tonemapping_pars_fragment:"",e.toneMapping!==ei?V0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,z0("linearToOutputTexel",e.outputColorSpace),W0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ro).join(`
`)),o=dh(o),o=Pu(o,e),o=Ru(o,e),a=dh(a),a=Pu(a,e),a=Ru(a,e),o=Fu(o),a=Fu(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,B=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+B,p=["#define varying in",e.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=g+B+o,y=g+p+a,M=Qu(s,s.VERTEX_SHADER,w),b=Qu(s,s.FRAGMENT_SHADER,y);s.attachShader(m,M),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(S){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(b)||"",O=P.trim(),z=U.trim(),q=L.trim(),J=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,b);else{let Y=Lu(s,M,"vertex"),$=Lu(s,b,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+O+`
`+Y+`
`+$)}else O!==""?Ft("WebGLProgram: Program Info Log:",O):(z===""||q==="")&&(j=!1);j&&(S.diagnostics={runnable:J,programLog:O,vertexShader:{log:z,prefix:B},fragmentShader:{log:q,prefix:p}})}s.deleteShader(M),s.deleteShader(b),A=new Ks(s,m),C=q0(s,m)}let A;this.getUniforms=function(){return A===void 0&&v(this),A};let C;this.getAttributes=function(){return C===void 0&&v(this),C};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,O0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=N0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}var cw=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gh(t),e.set(t,n)),n}},gh=class{constructor(t){this.id=cw++,this.code=t,this.usedTimes=0}};function lw(i){return i===Ri||i===no||i===io}function hw(i,t,e,n,s,r){let o=new Sr,a=new ph,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(A){return c.add(A),A===0?"uv":`uv${A}`}function m(A,C,D,S,P,U){let L=S.fog,O=P.geometry,z=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?S.environment:null,q=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,J=t.get(A.envMap||z,q),j=f[A.type],Y=n.precision;A.precision!==null&&(Y=n.getMaxPrecision(A.precision),Y!==A.precision&&Ft("WebGLProgram.getParameters:",A.precision,"not supported, using",Y,"instead."));let $=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,wt=$!==void 0?$.length:0,Bt=0;O.morphAttributes.position!==void 0&&(Bt=1),O.morphAttributes.normal!==void 0&&(Bt=2),O.morphAttributes.color!==void 0&&(Bt=3);let Xt,X,dt,xt;if(j){let ut=si[j];Xt=ut.vertexShader,X=ut.fragmentShader}else{Xt=A.vertexShader,X=A.fragmentShader;let ut=a.getVertexShaderStage(A),Jt=a.getFragmentShaderStage(A);a.update(A,ut,Jt),dt=ut.id,xt=Jt.id}let Dt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Nt=P.isInstancedMesh===!0,De=P.isBatchedMesh===!0,Tt=!!A.map,ce=!!A.matcap,we=!!J,Zt=we&&J.isPMREMTexture===!0,Oe=!!A.aoMap,ye=!!A.lightMap,Bn=!!A.bumpMap&&A.wireframe===!1,Be=!!A.normalMap,_n=!!A.displacementMap,Ne=!!A.emissiveMap,An=!!A.metalnessMap,Cn=!!A.roughnessMap,xn=A.anisotropy>0,F=A.clearcoat>0,Mn=A.diffuseRoughness>0,Ce=A.dispersion>0,xe=A.retroreflectivity>0,ot=A.iridescence>0,Le=A.sheen>0,Lt=A.transmission>0,Ht=xn&&!!A.anisotropyMap,_=F&&!!A.clearcoatMap,E=F&&!!A.clearcoatNormalMap,H=F&&!!A.clearcoatRoughnessMap,tt=Mn&&!!A.diffuseRoughnessMap,Z=ot&&!!A.iridescenceMap,st=ot&&!!A.iridescenceThicknessMap,at=Le&&!!A.sheenColorMap,W=Le&&!!A.sheenRoughnessMap,K=!!A.specularMap,rt=!!A.specularColorMap,Ct=!!A.specularIntensityMap,Q=Lt&&!!A.transmissionMap,V=Lt&&!!A.thicknessMap,et=!!A.gradientMap,it=!!A.alphaMap,ht=A.alphaTest>0,At=!!A.alphaHash,Pt=!!A.extensions,nt=ei;A.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let kt=Zt?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,yt={shaderID:j,shaderType:A.type,shaderName:A.name,vertexShader:Xt,fragmentShader:X,defines:A.defines,customVertexShaderID:dt,customFragmentShaderID:xt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:Y,batching:De,batchingColor:De&&P._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&P.instanceColor!==null,instancingMorph:Nt&&P.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:Tt,matcap:ce,envMap:we,envMapMode:we&&J.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?kt.length-1:null,envMapSize:Zt?kt[0].width:null,aoMap:Oe,lightMap:ye,bumpMap:Bn,normalMap:Be,displacementMap:_n,emissiveMap:Ne,normalMapObjectSpace:Be&&A.normalMapType===iu,normalMapTangentSpace:Be&&A.normalMapType===gc,packedNormalMap:Be&&A.normalMapType===gc&&lw(A.normalMap.format),metalnessMap:An,roughnessMap:Cn,anisotropy:xn,anisotropyMap:Ht,clearcoat:F,clearcoatMap:_,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:Mn,diffuseRoughnessMap:tt,dispersion:Ce,retroreflection:xe,iridescence:ot,iridescenceMap:Z,iridescenceThicknessMap:st,sheen:Le,sheenColorMap:at,sheenRoughnessMap:W,specularMap:K,specularColorMap:rt,specularIntensityMap:Ct,transmission:Lt,transmissionMap:Q,thicknessMap:V,gradientMap:et,opaque:A.transparent===!1&&A.blending===Vs&&A.alphaToCoverage===!1,alphaMap:it,alphaTest:ht,alphaHash:At,combine:A.combine,mapUv:Tt&&d(A.map.channel),aoMapUv:Oe&&d(A.aoMap.channel),lightMapUv:ye&&d(A.lightMap.channel),bumpMapUv:Bn&&d(A.bumpMap.channel),normalMapUv:Be&&d(A.normalMap.channel),displacementMapUv:_n&&d(A.displacementMap.channel),emissiveMapUv:Ne&&d(A.emissiveMap.channel),metalnessMapUv:An&&d(A.metalnessMap.channel),roughnessMapUv:Cn&&d(A.roughnessMap.channel),anisotropyMapUv:Ht&&d(A.anisotropyMap.channel),clearcoatMapUv:_&&d(A.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(A.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(A.iridescenceMap.channel),iridescenceThicknessMapUv:st&&d(A.iridescenceThicknessMap.channel),sheenColorMapUv:at&&d(A.sheenColorMap.channel),sheenRoughnessMapUv:W&&d(A.sheenRoughnessMap.channel),specularMapUv:K&&d(A.specularMap.channel),specularColorMapUv:rt&&d(A.specularColorMap.channel),specularIntensityMapUv:Ct&&d(A.specularIntensityMap.channel),transmissionMapUv:Q&&d(A.transmissionMap.channel),thicknessMapUv:V&&d(A.thicknessMap.channel),alphaMapUv:it&&d(A.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Be||xn),vertexNormals:!!O.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(Tt||it),fog:!!L,useFog:A.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||O.attributes.normal===void 0&&Be===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Bt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Tt&&A.map.isVideoTexture===!0&&te.getTransfer(A.map.colorSpace)===ae,decodeVideoTextureEmissive:Ne&&A.emissiveMap.isVideoTexture===!0&&te.getTransfer(A.emissiveMap.colorSpace)===ae,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===yn,flipSided:A.side===ze,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Pt&&A.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&A.extensions.multiDraw===!0||De)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function B(A){let C=[];if(A.shaderID?C.push(A.shaderID):(C.push(A.customVertexShaderID),C.push(A.customFragmentShaderID)),A.defines!==void 0)for(let D in A.defines)C.push(D),C.push(A.defines[D]);return A.isRawShaderMaterial===!1&&(p(C,A),g(C,A)),C.push(A.customProgramCacheKey),C.join()}function p(A,C){A.push(C.precision),A.push(C.outputColorSpace),A.push(C.envMapMode),A.push(C.envMapPMREM),A.push(C.envMapMaxLod),A.push(C.envMapSize),A.push(C.mapUv),A.push(C.alphaMapUv),A.push(C.lightMapUv),A.push(C.aoMapUv),A.push(C.bumpMapUv),A.push(C.normalMapUv),A.push(C.displacementMapUv),A.push(C.emissiveMapUv),A.push(C.metalnessMapUv),A.push(C.roughnessMapUv),A.push(C.anisotropyMapUv),A.push(C.clearcoatMapUv),A.push(C.clearcoatNormalMapUv),A.push(C.clearcoatRoughnessMapUv),A.push(C.diffuseRoughnessMapUv),A.push(C.iridescenceMapUv),A.push(C.iridescenceThicknessMapUv),A.push(C.sheenColorMapUv),A.push(C.sheenRoughnessMapUv),A.push(C.specularMapUv),A.push(C.specularColorMapUv),A.push(C.specularIntensityMapUv),A.push(C.transmissionMapUv),A.push(C.thicknessMapUv),A.push(C.combine),A.push(C.fogExp2),A.push(C.sizeAttenuation),A.push(C.morphTargetsCount),A.push(C.numSunLights),A.push(C.numDirLights),A.push(C.numPointLights),A.push(C.numSpotLights),A.push(C.numSpotLightMaps),A.push(C.numHemiLights),A.push(C.numRectAreaLights),A.push(C.numSunLightShadows),A.push(C.numDirLightShadows),A.push(C.numPointLightShadows),A.push(C.numSpotLightShadows),A.push(C.numSpotLightShadowsWithMaps),A.push(C.numLightProbeGrids),A.push(C.shadowMapType),A.push(C.toneMapping),A.push(C.numClippingPlanes),A.push(C.numClipIntersection),A.push(C.depthPacking)}function g(A,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),A.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),A.push(o.mask)}function w(A){let C=f[A.type],D;if(C){let S=si[C];D=wu.clone(S.uniforms)}else D=A.uniforms;return D}function y(A,C){let D=h.get(C);return D!==void 0?++D.usedTimes:(D=new aw(i,C,A,s),l.push(D),h.set(C,D)),D}function M(A){if(--A.usedTimes===0){let C=l.indexOf(A);l[C]=l[l.length-1],l.pop(),h.delete(A.cacheKey),A.destroy()}}function b(A){a.remove(A)}function v(){a.dispose()}return{getParameters:m,getProgramCacheKey:B,getUniforms:w,acquireProgram:y,releaseProgram:M,releaseShaderCache:b,programs:l,dispose:v}}function Aw(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function uw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,B,p,g){let w=i[t];return w===void 0?(w={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:B,renderOrder:f.renderOrder,z:p,group:g},i[t]=w):(w.id=f.id,w.object=f,w.geometry=d,w.material=m,w.materialVariant=o(f),w.groupOrder=B,w.renderOrder=f.renderOrder,w.z=p,w.group=g),t++,w}function c(f,d,m,B,p,g,w){w.reversedDepth===!0&&(p=-p);let y=a(f,d,m,B,p,g);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):e.push(y)}function l(f,d,m,B,p,g){let w=a(f,d,m,B,p,g);m.transmission>0?n.unshift(w):m.transparent===!0?s.unshift(w):e.unshift(w)}function h(f,d){e.length>1&&e.sort(f||uw),n.length>1&&n.sort(d||Hu),s.length>1&&s.sort(d||Hu)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function fw(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Gu,i.set(n,[o])):s>=r.length?(o=new Gu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function dw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new vt};break;case"SpotLight":e={position:new R,direction:new R,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function pw(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var gw=0;function mw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ww(i){let t=new dw,e=pw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new R,r=new ne,o=new ne;function a(l){let h=0,u=0,f=0,d=0,m=0,B=0,p=0,g=0,w=0,y=0,M=0,b=0,v=0,A=0,C=0,D=0;l.sort(mw);for(let P=0,U=l.length;P<U;P++){let L=l[P],O=L.color,z=L.intensity,q=L.distance,J=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ri?J=L.shadow.map.texture:J=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*z,u+=O.g*z,f+=O.b*z;else if(L.isSunLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,$=e.get(L);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=$,n.sunShadowMap[m]=J;let wt=Y.getViewportCount();for(let Bt=0;Bt<wt;Bt++)n.sunShadowMatrix[B+Bt]=Y.getMatrix(Bt),n.sunShadowCascade[B+Bt]=Y._cascadeData[Bt];B+=wt,m++}n.sun[d]=j,d++}else if(L.isDirectionalLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,$=e.get(L);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=L.shadow.matrix,b++}n.directional[p]=j,p++}else if(L.isSpotLight){let j=t.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(O).multiplyScalar(z),j.distance=q,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,n.spot[w]=j;let Y=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,Y.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[w]=Y.matrix,L.castShadow){let $=e.get(L);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,n.spotShadow[w]=$,n.spotShadowMap[w]=J,A++}w++}else if(L.isRectAreaLight){let j=t.get(L);j.color.copy(O).multiplyScalar(z),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=j,y++}else if(L.isPointLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let Y=L.shadow,$=e.get(L);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,$.shadowCameraNear=Y.camera.near,$.shadowCameraFar=Y.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=L.shadow.matrix,v++}n.point[g]=j,g++}else if(L.isHemisphereLight){let j=t.get(L);j.skyColor.copy(L.color).multiplyScalar(z),j.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[M]=j,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let S=n.hash;(S.sunLength!==d||S.directionalLength!==p||S.pointLength!==g||S.spotLength!==w||S.rectAreaLength!==y||S.hemiLength!==M||S.numSunShadows!==m||S.numDirectionalShadows!==b||S.numPointShadows!==v||S.numSpotShadows!==A||S.numSpotMaps!==C)&&(n.sun.length=d,n.directional.length=p,n.spot.length=w,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=B,n.sunShadowCascade.length=B,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+C-D,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=D,S.sunLength=d,S.directionalLength=p,S.pointLength=g,S.spotLength=w,S.rectAreaLength=y,S.hemiLength=M,S.numSunShadows=m,S.numDirectionalShadows=b,S.numPointShadows=v,S.numSpotShadows=A,S.numSpotMaps=C,n.version=gw++)}function c(l,h){let u=0,f=0,d=0,m=0,B=0,p=0,g=h.matrixWorldInverse;for(let w=0,y=l.length;w<y;w++){let M=l[w];if(M.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(M.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let b=n.rectArea[B];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),B++}else if(M.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:n}}function Ou(i){let t=new ww(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Bw(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ou(i),t.set(s,[a])):r>=o.length?(a=new Ou(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Cw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Mw=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Ew=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Nu=new ne,so=new R,lh=new R;function vw(i,t,e){let n=new _i,s=new bt,r=new bt,o=new fe,a=new ma,c=new wa,l={},h=e.maxTextureSize,u={[Li]:ze,[ze]:Li,[yn]:yn},f=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Cw,fragmentShader:xw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new _e;m.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let B=new ie(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let g=this.type;this.render=function(v,A,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===PA&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ts);let D=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(es),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=g!==this.type;L&&A.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=v.length;O<z;O++){let q=v[O],J=q.shadow;if(J===void 0){Ft("WebGLShadowMap:",q,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let j=J.getFrameExtents();s.multiply(j),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,J.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=Y,J.map===null||L===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Ys){if(q.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new dn(s.x,s.y,{format:Ri,type:kn,minFilter:tn,magFilter:tn,generateMipmaps:!1}),J.map.texture.name=q.name+".shadowMap",J.map.depthTexture=new pi(s.x,s.y,sn),J.map.depthTexture.name=q.name+".shadowMapDepth",J.map.depthTexture.format=jn,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=ve,J.map.depthTexture.magFilter=ve}else q.isPointLight?(J.map=new oo(s.x),J.map.depthTexture=new Pr(s.x,Nn)):(J.map=new dn(s.x,s.y),J.map.depthTexture=new pi(s.x,s.y,Nn)),J.map.depthTexture.name=q.name+".shadowMap",J.map.depthTexture.format=jn,this.type===ts?(J.map.depthTexture.compareFunction=Y?Xl:Kl,J.map.depthTexture.minFilter=tn,J.map.depthTexture.magFilter=tn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=ve,J.map.depthTexture.magFilter=ve);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let $=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();q.isPointLight!==!0&&J.updateMatrices(q,C);let wt=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:C.layers;for(let Bt=0;Bt<$;Bt++){let Xt=J.getCamera(Bt);if(q.isPointLight){let X=J.camera,dt=J.matrix,xt=q.distance||X.far;xt!==X.far&&(X.far=xt,X.updateProjectionMatrix()),so.setFromMatrixPosition(q.matrixWorld),X.position.copy(so),lh.copy(X.position),lh.add(Mw[Bt]),X.up.copy(Ew[Bt]),X.lookAt(lh),X.updateMatrixWorld(),dt.makeTranslation(-so.x,-so.y,-so.z),Nu.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Nu,X.coordinateSystem,X.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,Bt),i.clear();else{Bt===0&&(i.setRenderTarget(J.map),i.clear());let X=J.getViewport(Bt);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),U.viewport(o)}n=J.getFrustum(Bt),M(A,C,Xt,q,wt,this.type)}J.isPointLightShadow!==!0&&this.type===Ys&&w(J,C),J.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(D,S,P)};function w(v,A){let C=t.update(B);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,d.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),v.mapPass===null?v.mapPass=new dn(s.x,s.y,{format:Ri,type:kn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,B,null),d.uniforms.shadow_pass.value=v.mapPass.texture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(A,null,C,d,B,null)}function y(v,A,C,D){let S=null,P=C.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(P!==void 0)S=P;else if(S=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let U=S.uuid,L=A.uuid,O=l[U];O===void 0&&(O={},l[U]=O);let z=O[L];z===void 0&&(z=S.clone(),O[L]=z,A.addEventListener("dispose",b)),S=z}if(S.visible=A.visible,S.wireframe=A.wireframe,D===Ys?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=i.properties.get(S);U.light=C}return S}function M(v,A,C,D,S,P){if(v.visible===!1)return;if(v.layers.test(S)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&P===Ys)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,v.matrixWorld);let O=t.update(v),z=v.material;if(Array.isArray(z)){let q=O.groups;for(let J=0,j=q.length;J<j;J++){let Y=q[J],$=z[Y.materialIndex];if($&&$.visible){let wt=y(v,$,D,P);v.onBeforeShadow(i,v,A,C,O,wt,Y),i.renderBufferDirect(C,null,O,wt,v,Y),v.onAfterShadow(i,v,A,C,O,wt,Y)}}}else if(z.visible){let q=y(v,z,D,P);v.onBeforeShadow(i,v,A,C,O,q,null),i.renderBufferDirect(C,null,O,q,v,null),v.onAfterShadow(i,v,A,C,O,q,null)}}let L=v.children;for(let O=0,z=L.length;O<z;O++)M(L[O],A,C,D,S,P)}function b(v){v.target.removeEventListener("dispose",b);for(let C in l){let D=l[C],S=v.target.uuid;S in D&&(D[S].dispose(),delete D[S])}}}function Iw(i,t){function e(){let Q=!1,V=new fe,et=null,it=new fe(0,0,0,0);return{setMask:function(ht){et!==ht&&!Q&&(i.colorMask(ht,ht,ht,ht),et=ht)},setLocked:function(ht){Q=ht},setClear:function(ht,At,Pt,nt,kt){kt===!0&&(ht*=nt,At*=nt,Pt*=nt),V.set(ht,At,Pt,nt),it.equals(V)===!1&&(i.clearColor(ht,At,Pt,nt),it.copy(V))},reset:function(){Q=!1,et=null,it.set(-1,0,0,0)}}}function n(){let Q=!1,V=!1,et=null,it=null,ht=null;return{setReversed:function(At){if(V!==At){let Pt=t.get("EXT_clip_control");At?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),V=At;let nt=ht;ht=null,this.setClear(nt)}},getReversed:function(){return V},setTest:function(At){At?pt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(At){et!==At&&!Q&&(i.depthMask(At),et=At)},setFunc:function(At){if(V&&(At=fu[At]),it!==At){switch(At){case ea:i.depthFunc(i.NEVER);break;case na:i.depthFunc(i.ALWAYS);break;case ia:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case sa:i.depthFunc(i.EQUAL);break;case ra:i.depthFunc(i.GEQUAL);break;case oa:i.depthFunc(i.GREATER);break;case aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=At}},setLocked:function(At){Q=At},setClear:function(At){ht!==At&&(ht=At,V&&(At=1-At),i.clearDepth(At))},reset:function(){Q=!1,et=null,it=null,ht=null,V=!1}}}function s(){let Q=!1,V=null,et=null,it=null,ht=null,At=null,Pt=null,nt=null,kt=null;return{setTest:function(yt){Q||(yt?pt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(yt){V!==yt&&!Q&&(i.stencilMask(yt),V=yt)},setFunc:function(yt,ut,Jt){(et!==yt||it!==ut||ht!==Jt)&&(i.stencilFunc(yt,ut,Jt),et=yt,it=ut,ht=Jt)},setOp:function(yt,ut,Jt){(At!==yt||Pt!==ut||nt!==Jt)&&(i.stencilOp(yt,ut,Jt),At=yt,Pt=ut,nt=Jt)},setLocked:function(yt){Q=yt},setClear:function(yt){kt!==yt&&(i.clearStencil(yt),kt=yt)},reset:function(){Q=!1,V=null,et=null,it=null,ht=null,At=null,Pt=null,nt=null,kt=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],B=null,p=!1,g=null,w=null,y=null,M=null,b=null,v=null,A=null,C=new vt(0,0,0),D=0,S=!1,P=null,U=null,L=null,O=null,z=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,j=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Y)[1]),J=j>=1):Y.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),J=j>=2);let $=null,wt={},Bt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),X=new fe().fromArray(Bt),dt=new fe().fromArray(Xt);function xt(Q,V,et,it){let ht=new Uint8Array(4),At=i.createTexture();i.bindTexture(Q,At),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<et;Pt++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(V,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(V+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return At}let Dt={};Dt[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(Ds),Be(!1),_n(bl),pt(i.CULL_FACE),ye(es);function pt(Q){h[Q]!==!0&&(i.enable(Q),h[Q]=!0)}function Nt(Q){h[Q]!==!1&&(i.disable(Q),h[Q]=!1)}function De(Q,V){return Q===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===V&&f[i.READ_FRAMEBUFFER]===V?!1:(i.bindFramebuffer(i.FRAMEBUFFER,V),f[i.DRAW_FRAMEBUFFER]=V,f[i.READ_FRAMEBUFFER]=V,!0):f[Q]===V?!1:(i.bindFramebuffer(Q,V),f[Q]=V,!0)}function Tt(Q){return Q===i.FRAMEBUFFER&&(Q=i.DRAW_FRAMEBUFFER),f[Q]||null}function ce(Q,V){let et=m,it=!1;if(Q){et=d.get(V),et===void 0&&(et=[],d.set(V,et));let ht=Q.textures;if(et.length!==ht.length||et[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Pt=ht.length;At<Pt;At++)et[At]=i.COLOR_ATTACHMENT0+At;et.length=ht.length,it=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,it=!0);it&&i.drawBuffers(et)}function we(Q){return B!==Q?(i.useProgram(Q),B=Q,!0):!1}let Zt={[ns]:i.FUNC_ADD,[FA]:i.FUNC_SUBTRACT,[UA]:i.FUNC_REVERSE_SUBTRACT};Zt[HA]=i.MIN,Zt[GA]=i.MAX;let Oe={[OA]:i.ZERO,[NA]:i.ONE,[kA]:i.SRC_COLOR,[Ql]:i.SRC_ALPHA,[KA]:i.SRC_ALPHA_SATURATE,[VA]:i.DST_COLOR,[zA]:i.DST_ALPHA,[JA]:i.ONE_MINUS_SRC_COLOR,[Tl]:i.ONE_MINUS_SRC_ALPHA,[WA]:i.ONE_MINUS_DST_COLOR,[YA]:i.ONE_MINUS_DST_ALPHA,[XA]:i.CONSTANT_COLOR,[qA]:i.ONE_MINUS_CONSTANT_COLOR,[ZA]:i.CONSTANT_ALPHA,[jA]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(Q,V,et,it,ht,At,Pt,nt,kt,yt){if(Q===es){p===!0&&(Nt(i.BLEND),p=!1);return}if(p===!1&&(pt(i.BLEND),p=!0),Q!==RA){if(Q!==g||yt!==S){if((w!==ns||b!==ns)&&(i.blendEquation(i.FUNC_ADD),w=ns,b=ns),yt)switch(Q){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sl:i.blendFunc(i.ONE,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",Q);break}else switch(Q){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _l:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",Q);break}y=null,M=null,v=null,A=null,C.set(0,0,0),D=0,g=Q,S=yt}return}ht=ht||V,At=At||et,Pt=Pt||it,(V!==w||ht!==b)&&(i.blendEquationSeparate(Zt[V],Zt[ht]),w=V,b=ht),(et!==y||it!==M||At!==v||Pt!==A)&&(i.blendFuncSeparate(Oe[et],Oe[it],Oe[At],Oe[Pt]),y=et,M=it,v=At,A=Pt),(nt.equals(C)===!1||kt!==D)&&(i.blendColor(nt.r,nt.g,nt.b,kt),C.copy(nt),D=kt),g=Q,S=!1}function Bn(Q,V){Q.side===yn?Nt(i.CULL_FACE):pt(i.CULL_FACE);let et=Q.side===ze;V&&(et=!et),Be(et),Q.blending===Vs&&Q.transparent===!1?ye(es):ye(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let it=Q.stencilWrite;a.setTest(it),it&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),An(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(Q){P!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),P=Q)}function _n(Q){Q!==TA?(pt(i.CULL_FACE),Q!==U&&(Q===bl?i.cullFace(i.BACK):Q===LA?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),U=Q}function Ne(Q){Q!==L&&(J&&i.lineWidth(Q),L=Q)}function An(Q,V,et){Q?(pt(i.POLYGON_OFFSET_FILL),(O!==V||z!==et)&&(O=V,z=et,o.getReversed()&&(V=-V,et=-et),i.polygonOffset(V,et))):Nt(i.POLYGON_OFFSET_FILL)}function Cn(Q){Q?pt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function xn(Q){Q===void 0&&(Q=i.TEXTURE0+q-1),$!==Q&&(i.activeTexture(Q),$=Q)}function F(Q,V,et){et===void 0&&($===null?et=i.TEXTURE0+q-1:et=$);let it=wt[et];it===void 0&&(it={type:void 0,texture:void 0},wt[et]=it),(it.type!==Q||it.texture!==V)&&($!==et&&(i.activeTexture(et),$=et),i.bindTexture(Q,V||Dt[Q]),it.type=Q,it.texture=V)}function Mn(){let Q=wt[$];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function Ce(){try{i.compressedTexImage2D(...arguments)}catch(Q){Qt("WebGLState:",Q)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch(Q){Qt("WebGLState:",Q)}}function ot(){try{i.texSubImage2D(...arguments)}catch(Q){Qt("WebGLState:",Q)}}function Le(){try{i.texSubImage3D(...arguments)}catch(Q){Qt("WebGLState:",Q)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){Qt("WebGLState:",Q)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){Qt("WebGLState:",Q)}}function _(){try{i.texStorage2D(...arguments)}catch(Q){Qt("WebGLState:",Q)}}function E(){try{i.texStorage3D(...arguments)}catch(Q){Qt("WebGLState:",Q)}}function H(){try{i.texImage2D(...arguments)}catch(Q){Qt("WebGLState:",Q)}}function tt(){try{i.texImage3D(...arguments)}catch(Q){Qt("WebGLState:",Q)}}function Z(Q){return u[Q]!==void 0?u[Q]:i.getParameter(Q)}function st(Q,V){u[Q]!==V&&(i.pixelStorei(Q,V),u[Q]=V)}function at(Q){X.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),X.copy(Q))}function W(Q){dt.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),dt.copy(Q))}function K(Q,V){let et=l.get(V);et===void 0&&(et=new WeakMap,l.set(V,et));let it=et.get(Q);it===void 0&&(it=i.getUniformBlockIndex(V,Q.name),i.uniformBlockBinding(V,it,it),et.set(Q,it))}function rt(Q,V,et){let ht=l.get(V).get(Q);c[ht]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,et),c[ht]=et)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,wt={},f={},c={},d=new WeakMap,m=[],B=null,p=!1,g=null,w=null,y=null,M=null,b=null,v=null,A=null,C=new vt(0,0,0),D=0,S=!1,P=null,U=null,L=null,O=null,z=null,X.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Nt,bindFramebuffer:De,getBoundFramebuffer:Tt,drawBuffers:ce,useProgram:we,setBlending:ye,setMaterial:Bn,setFlipSided:Be,setCullFace:_n,setLineWidth:Ne,setPolygonOffset:An,setScissorTest:Cn,activeTexture:xn,bindTexture:F,unbindTexture:Mn,compressedTexImage2D:Ce,compressedTexImage3D:xe,texImage2D:H,texImage3D:tt,pixelStorei:st,getParameter:Z,updateUBOMapping:K,uniformBlockBinding:rt,texStorage2D:_,texStorage3D:E,texSubImage2D:ot,texSubImage3D:Le,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Ht,scissor:at,viewport:W,reset:Ct}}function yw(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new bt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,B=new FinalizationRegistry(_=>m.delete(_)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(_,E){return p?new OffscreenCanvas(_,E):Ir("canvas")}function w(_,E,H){let tt=1,Z=Ht(_);if((Z.width>H||Z.height>H)&&(tt=H/Math.max(Z.width,Z.height)),tt<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let st=Math.floor(tt*Z.width),at=Math.floor(tt*Z.height);f===void 0&&(f=g(st,at));let W=E?g(st,at):f;return W.width=st,W.height=at,W.getContext("2d").drawImage(_,0,0,st,at),Ft("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+st+"x"+at+")."),W}else return"data"in _&&Ft("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),_;return _}function y(_){return _.type===sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:_.generateMipmaps}function M(_){i.generateMipmap(_)}function b(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(_,E,H,tt,Z,st=!1){if(_!==null){if(i[_]!==void 0)return i[_];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let at;tt&&(at=t.get("EXT_texture_norm16"),at||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=E;if(E===i.RED&&(H===i.FLOAT&&(W=i.R32F),H===i.HALF_FLOAT&&(W=i.R16F),H===i.UNSIGNED_BYTE&&(W=i.R8),H===i.UNSIGNED_SHORT&&at&&(W=at.R16_EXT),H===i.SHORT&&at&&(W=at.R16_SNORM_EXT)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(W=i.R8UI),H===i.UNSIGNED_SHORT&&(W=i.R16UI),H===i.UNSIGNED_INT&&(W=i.R32UI),H===i.BYTE&&(W=i.R8I),H===i.SHORT&&(W=i.R16I),H===i.INT&&(W=i.R32I)),E===i.RG&&(H===i.FLOAT&&(W=i.RG32F),H===i.HALF_FLOAT&&(W=i.RG16F),H===i.UNSIGNED_BYTE&&(W=i.RG8),H===i.UNSIGNED_SHORT&&at&&(W=at.RG16_EXT),H===i.SHORT&&at&&(W=at.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(W=i.RG8UI),H===i.UNSIGNED_SHORT&&(W=i.RG16UI),H===i.UNSIGNED_INT&&(W=i.RG32UI),H===i.BYTE&&(W=i.RG8I),H===i.SHORT&&(W=i.RG16I),H===i.INT&&(W=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(W=i.RGB8UI),H===i.UNSIGNED_SHORT&&(W=i.RGB16UI),H===i.UNSIGNED_INT&&(W=i.RGB32UI),H===i.BYTE&&(W=i.RGB8I),H===i.SHORT&&(W=i.RGB16I),H===i.INT&&(W=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),H===i.UNSIGNED_INT&&(W=i.RGBA32UI),H===i.BYTE&&(W=i.RGBA8I),H===i.SHORT&&(W=i.RGBA16I),H===i.INT&&(W=i.RGBA32I)),E===i.RGB&&(H===i.UNSIGNED_SHORT&&at&&(W=at.RGB16_EXT),H===i.SHORT&&at&&(W=at.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),E===i.RGBA){let K=st?vr:te.getTransfer(Z);H===i.FLOAT&&(W=i.RGBA32F),H===i.HALF_FLOAT&&(W=i.RGBA16F),H===i.UNSIGNED_BYTE&&(W=K===ae?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&at&&(W=at.RGBA16_EXT),H===i.SHORT&&at&&(W=at.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function A(_,E){let H;return _?E===null||E===Nn||E===ss?H=i.DEPTH24_STENCIL8:E===sn?H=i.DEPTH32F_STENCIL8:E===Ws&&(H=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Nn||E===ss?H=i.DEPTH_COMPONENT24:E===sn?H=i.DEPTH_COMPONENT32F:E===Ws&&(H=i.DEPTH_COMPONENT16),H}function C(_,E){return y(_)===!0||_.isFramebufferTexture&&_.minFilter!==ve&&_.minFilter!==tn?Math.log2(Math.max(E.width,E.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?E.mipmaps.length:1}function D(_){let E=new WeakRef(_);n.get(_).__ref=E,m.add(E),B.register(_,E,E)}function S(_){let E=n.get(_).__ref;E!==void 0&&(m.delete(E),B.unregister(E))}function P(_){L(_.target)}function U(_){O(_.target)}function L(_){_.removeEventListener("dispose",P),S(_),q(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&u.delete(_)}function O(_){_.removeEventListener("dispose",U),S(_),j(_)}function z(){for(let _ of m){let E=_.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):L(E))}m.clear(),u.clear()}function q(_){let E=n.get(_);if(E.__webglInit===void 0)return;let H=_.source,tt=d.get(H);if(tt){let Z=tt[E.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&J(_),Object.keys(tt).length===0&&d.delete(H)}n.remove(_)}function J(_){let E=n.get(_);i.deleteTexture(E.__webglTexture);let H=_.source,tt=d.get(H);delete tt[E.__cacheKey],o.memory.textures--}function j(_){let E=n.get(_);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=_.depthTexture;if(H&&H.renderTarget===_&&L(H),_.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let st=0;st<E.__webglFramebuffer[Z].length;st++)i.deleteFramebuffer(E.__webglFramebuffer[Z][st]);else i.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[Z]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let tt=_.textures;for(let Z=0,st=tt.length;Z<st;Z++){let at=n.get(tt[Z]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(tt[Z])}n.remove(_)}let Y=0;function $(){Y=0}function wt(){return Y}function Bt(_){Y=_}function Xt(){let _=Y;return _>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,_}function X(_){let E=[];return E.push(_.wrapS),E.push(_.wrapT),E.push(_.wrapR||0),E.push(_.magFilter),E.push(_.minFilter),E.push(_.anisotropy),E.push(_.internalFormat),E.push(_.format),E.push(_.type),E.push(_.generateMipmaps),E.push(_.mipmapsAutoUpdate),E.push(_.premultiplyAlpha),E.push(_.flipY),E.push(_.unpackAlignment),E.push(_.colorSpace),E.join()}function dt(_,E){let H=n.get(_);if(_.isVideoTexture&&Le(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&H.__version!==_.version){let tt=_.image;if(tt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(H,_,E);return}}else _.isExternalTexture&&(H.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function xt(_,E){let H=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&H.__version!==_.version){ye(H,_,E);return}else _.isExternalTexture&&(H.__webglTexture=_.sourceTexture?_.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function Dt(_,E){let H=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&H.__version!==_.version){ye(H,_,E);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function pt(_,E){let H=n.get(_);if(_.version>0&&H.__version!==_.version){Bn(H,_,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}let Nt={[Qs]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},De={[ve]:i.NEAREST,[Ta]:i.NEAREST_MIPMAP_NEAREST,[Nl]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[eu]:i.LINEAR_MIPMAP_NEAREST,[is]:i.LINEAR_MIPMAP_LINEAR},Tt={[ru]:i.NEVER,[ql]:i.ALWAYS,[ou]:i.LESS,[Kl]:i.LEQUAL,[au]:i.EQUAL,[Xl]:i.GEQUAL,[cu]:i.GREATER,[lu]:i.NOTEQUAL};function ce(_,E){let H=E.magFilter,tt=E.minFilter;if(E.type===sn&&E.format!==jn&&E.format!==ni&&t.has("OES_texture_float_linear")===!1&&((H!==ve||tt!==ve&&tt!==Ta)&&In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=ve,tt=tt!==ve&&tt!==tn&&E.mipmaps.length>0?Ta:ve),i.texParameteri(_,i.TEXTURE_WRAP_S,Nt[E.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,Nt[E.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,Nt[E.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,De[H]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,De[tt]),E.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,Tt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ve||E.minFilter!==Nl&&E.minFilter!==is||E.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(_,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function we(_,E){let H=!1;_.__webglInit===void 0&&(_.__webglInit=!0,E.addEventListener("dispose",P),D(E));let tt=E.source,Z=d.get(tt);Z===void 0&&(Z={},d.set(tt,Z));let st=X(E);if(st!==_.__cacheKey){Z[st]===void 0&&(Z[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Z[st].usedTimes++;let at=Z[_.__cacheKey];at!==void 0&&(Z[_.__cacheKey].usedTimes--,at.usedTimes===0&&J(E)),_.__cacheKey=st,_.__webglTexture=Z[st].texture}return H}function Zt(_,E,H){return Math.floor(Math.floor(_/H)/E)}function Oe(_,E,H,tt){let st=_.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,H,tt,E.data);else{st.sort((Ct,Q)=>Ct.start-Q.start);let at=0;for(let Ct=1;Ct<st.length;Ct++){let Q=st[at],V=st[Ct],et=Q.start+Q.count,it=Zt(V.start,E.width,4),ht=Zt(Q.start,E.width,4);V.start<=et+1&&it===ht&&Zt(V.start+V.count-1,E.width,4)===it?Q.count=Math.max(Q.count,V.start+V.count-Q.start):(++at,st[at]=V)}st.length=at+1;let W=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ct=0,Q=st.length;Ct<Q;Ct++){let V=st[Ct],et=Math.floor(V.start/4),it=Math.ceil(V.count/4),ht=et%E.width,At=Math.floor(et/E.width),Pt=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,ht,At,Pt,nt,H,tt,E.data)}_.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,W),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function ye(_,E,H){let tt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(tt=i.TEXTURE_3D);let Z=we(_,E),st=E.source;e.bindTexture(tt,_.__webglTexture,i.TEXTURE0+H);let at=n.get(st);if(st.version!==at.__version||Z===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let nt=te.getPrimaries(te.workingColorSpace),kt=E.colorSpace===mi?null:te.getPrimaries(E.colorSpace),yt=E.colorSpace===mi||nt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let K=w(E.image,!1,s.maxTextureSize);K=Lt(E,K);let rt=r.convert(E.format,E.colorSpace),Ct=r.convert(E.type),Q=v(E.internalFormat,rt,Ct,E.normalized,E.colorSpace,E.isVideoTexture);ce(tt,E);let V,et=E.mipmaps,it=E.isVideoTexture!==!0,ht=at.__version===void 0||Z===!0,At=st.dataReady,Pt=C(E,K);if(E.isDepthTexture)Q=A(E.format===ni,E.type),ht&&(it?e.texStorage2D(i.TEXTURE_2D,1,Q,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,Q,K.width,K.height,0,rt,Ct,null));else if(E.isDataTexture)if(et.length>0){it&&ht&&e.texStorage2D(i.TEXTURE_2D,Pt,Q,et[0].width,et[0].height);for(let nt=0,kt=et.length;nt<kt;nt++)V=et[nt],it?At&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,V.width,V.height,rt,Ct,V.data):e.texImage2D(i.TEXTURE_2D,nt,Q,V.width,V.height,0,rt,Ct,V.data);E.generateMipmaps=!1}else it?(ht&&e.texStorage2D(i.TEXTURE_2D,Pt,Q,K.width,K.height),At&&Oe(E,K,rt,Ct)):e.texImage2D(i.TEXTURE_2D,0,Q,K.width,K.height,0,rt,Ct,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){it&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,Q,et[0].width,et[0].height,K.depth);for(let nt=0,kt=et.length;nt<kt;nt++)if(V=et[nt],E.format!==Jn)if(rt!==null)if(it){if(At)if(E.layerUpdates.size>0){let yt=nh(V.width,V.height,E.format,E.type);for(let ut of E.layerUpdates){let Jt=V.data.subarray(ut*yt/V.data.BYTES_PER_ELEMENT,(ut+1)*yt/V.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,ut,V.width,V.height,1,rt,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,V.width,V.height,K.depth,rt,V.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,Q,V.width,V.height,K.depth,0,V.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,V.width,V.height,K.depth,rt,Ct,V.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,Q,V.width,V.height,K.depth,0,rt,Ct,V.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{it&&ht&&e.texStorage2D(i.TEXTURE_2D,Pt,Q,et[0].width,et[0].height);for(let nt=0,kt=et.length;nt<kt;nt++)V=et[nt],E.format!==Jn?rt!==null?it?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,V.width,V.height,rt,V.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,Q,V.width,V.height,0,V.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?At&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,V.width,V.height,rt,Ct,V.data):e.texImage2D(i.TEXTURE_2D,nt,Q,V.width,V.height,0,rt,Ct,V.data)}else if(E.isDataArrayTexture)if(it){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,Q,K.width,K.height,K.depth),At)if(E.layerUpdates.size>0){let nt=nh(K.width,K.height,E.format,E.type);for(let kt of E.layerUpdates){let yt=K.data.subarray(kt*nt/K.data.BYTES_PER_ELEMENT,(kt+1)*nt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,kt,K.width,K.height,1,rt,Ct,yt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,rt,Ct,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,rt,Ct,K.data);else if(E.isData3DTexture)it?(ht&&e.texStorage3D(i.TEXTURE_3D,Pt,Q,K.width,K.height,K.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,rt,Ct,K.data)):e.texImage3D(i.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,rt,Ct,K.data);else if(E.isFramebufferTexture){if(ht)if(it)e.texStorage2D(i.TEXTURE_2D,Pt,Q,K.width,K.height);else{let nt=K.width,kt=K.height;for(let yt=0;yt<Pt;yt++)e.texImage2D(i.TEXTURE_2D,yt,Q,nt,kt,0,rt,Ct,null),nt>>=1,kt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==nt){nt.appendChild(K),u.add(E),nt.onpaint=Jt=>{let Qe=Jt.changedElements;for(let Dn of u)Qe.includes(Dn.image)&&(Dn.needsUpdate=!0)},nt.requestPaint();return}let kt;try{kt=nt.getElementImageDefaultSize(K)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;nt.requestPaint();return}let yt=Math.ceil(kt.width),ut=Math.ceil(kt.height);if(yt===0||ut===0)return;(ht||_.__width!==yt||_.__height!==ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,yt,ut,0,i.RGBA,i.UNSIGNED_BYTE,null),_.__width=yt,_.__height=ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:yt,height:ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&ht){let nt=Ht(et[0]);e.texStorage2D(i.TEXTURE_2D,Pt,Q,nt.width,nt.height)}for(let nt=0,kt=et.length;nt<kt;nt++)V=et[nt],it?At&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,rt,Ct,V):e.texImage2D(i.TEXTURE_2D,nt,Q,rt,Ct,V);E.generateMipmaps=!1}else if(it){if(ht){let nt=Ht(K);e.texStorage2D(i.TEXTURE_2D,Pt,Q,nt.width,nt.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,Ct,K)}else e.texImage2D(i.TEXTURE_2D,0,Q,rt,Ct,K);y(E)&&E.mipmapsAutoUpdate===!0&&M(tt),at.__version=st.version,E.onUpdate&&E.onUpdate(E)}_.__version=E.version}function Bn(_,E,H){if(E.image.length!==6)return;let tt=we(_,E),Z=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+H);let st=n.get(Z);if(Z.version!==st.__version||tt===!0){e.activeTexture(i.TEXTURE0+H);let at=te.getPrimaries(te.workingColorSpace),W=E.colorSpace===mi?null:te.getPrimaries(E.colorSpace),K=E.colorSpace===mi||at===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let rt=E.isCompressedTexture||E.image[0].isCompressedTexture,Ct=E.image[0]&&E.image[0].isDataTexture,Q=[];for(let ut=0;ut<6;ut++)!rt&&!Ct?Q[ut]=w(E.image[ut],!0,s.maxCubemapSize):Q[ut]=Ct?E.image[ut].image:E.image[ut],Q[ut]=Lt(E,Q[ut]);let V=Q[0],et=r.convert(E.format,E.colorSpace),it=r.convert(E.type),ht=v(E.internalFormat,et,it,E.normalized,E.colorSpace),At=E.isVideoTexture!==!0,Pt=st.__version===void 0||tt===!0,nt=Z.dataReady,kt=C(E,V);ce(i.TEXTURE_CUBE_MAP,E);let yt;if(E.isDepthTexture){if(ht=A(E.format===ni,E.type),Pt)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,V.width,V.height);else for(let ut=0;ut<6;ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ht,V.width,V.height,0,et,it,null)}else if(rt){At&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,ht,V.width,V.height);for(let ut=0;ut<6;ut++){yt=Q[ut].mipmaps;for(let Jt=0;Jt<yt.length;Jt++){let Qe=yt[Jt];E.format!==Jn?et!==null?At?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Jt,0,0,Qe.width,Qe.height,et,Qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Jt,ht,Qe.width,Qe.height,0,Qe.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Jt,0,0,Qe.width,Qe.height,et,it,Qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Jt,ht,Qe.width,Qe.height,0,et,it,Qe.data)}}}else{if(yt=E.mipmaps,At&&Pt){yt.length>0&&kt++;let ut=Ht(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,ht,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(Ct){At?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Q[ut].width,Q[ut].height,et,it,Q[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ht,Q[ut].width,Q[ut].height,0,et,it,Q[ut].data);for(let Jt=0;Jt<yt.length;Jt++){let Dn=yt[Jt].image[ut].image;At?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Jt+1,0,0,Dn.width,Dn.height,et,it,Dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Jt+1,ht,Dn.width,Dn.height,0,et,it,Dn.data)}}else{At?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,et,it,Q[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ht,et,it,Q[ut]);for(let Jt=0;Jt<yt.length;Jt++){let Qe=yt[Jt];At?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Jt+1,0,0,et,it,Qe.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Jt+1,ht,et,it,Qe.image[ut])}}}y(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),st.__version=Z.version,E.onUpdate&&E.onUpdate(E)}_.__version=E.version}function Be(_,E,H,tt,Z,st){let at=r.convert(H.format,H.colorSpace),W=r.convert(H.type),K=v(H.internalFormat,at,W,H.normalized,H.colorSpace),rt=n.get(E),Ct=n.get(H);if(Ct.__renderTarget=E,!rt.__hasExternalTextures){let Q=Math.max(1,E.width>>st),V=Math.max(1,E.height>>st);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,st,K,Q,V,E.depth,0,at,W,null):e.texImage2D(Z,st,K,Q,V,0,at,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,_),ot(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,Z,Ct.__webglTexture,0,xe(E)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,Z,Ct.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _n(_,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,_),E.depthBuffer){let tt=E.depthTexture,Z=tt&&tt.isDepthTexture?tt.type:null,st=A(E.stencilBuffer,Z),at=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(E),st,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(E),st,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,st,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,_)}else{let tt=E.textures;for(let Z=0;Z<tt.length;Z++){let st=tt[Z],at=r.convert(st.format,st.colorSpace),W=r.convert(st.type),K=v(st.internalFormat,at,W,st.normalized,st.colorSpace);ot(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(E),K,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(_,E,H){let tt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,_),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(E.depthTexture);Z.__renderTarget=E;let st=tt?E.depthTexture.image[0]:E.depthTexture.image;(!Z.__webglTexture||st.width!==E.width||st.height!==E.height)&&(st.width=E.width,st.height=E.height,E.depthTexture.needsUpdate=!0),tt?pt(E.depthTexture,0):dt(E.depthTexture,0);let at=Z.__webglTexture,W=xe(E),K=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,rt=E.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===jn)ot(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,K,at,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,rt,K,at,0);else if(E.depthTexture.format===ni)ot(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,K,at,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,rt,K,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(_){let E=n.get(_),H=_.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==_.depthTexture){let tt=_.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),tt){let Z=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,tt.removeEventListener("dispose",Z)};tt.addEventListener("dispose",Z),E.__depthDisposeCallback=Z}E.__boundDepthTexture=tt}if(_.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let tt=0;tt<6;tt++)Ne(E.__webglFramebuffer[tt],_,tt);else _.texture.mipmaps.length>0?Ne(E.__webglFramebuffer[0],_,0):Ne(E.__webglFramebuffer,_,0);else if(H){E.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[tt]),E.__webglDepthbuffer[tt]===void 0)E.__webglDepthbuffer[tt]=i.createRenderbuffer(),_n(E.__webglDepthbuffer[tt],_,!1);else{let Z=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,st)}}else if(_.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),_n(E.__webglDepthbuffer,_,!1);else{let Z=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Cn(_,E,H){let tt=n.get(_);E!==void 0&&Be(tt.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&An(_)}function xn(_){let E=_.texture,H=n.get(_),tt=n.get(E);_.addEventListener("dispose",U),D(_);let Z=_.textures,st=_.isWebGLCubeRenderTarget===!0,at=Z.length>1;if(at||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=E.version,o.memory.textures++),st){H.__webglFramebuffer=[];for(let W=0;W<6;W++)if(E.mipmaps.length>0){H.__webglFramebuffer[W]=[];for(let K=0;K<E.mipmaps.length;K++)H.__webglFramebuffer[W][K]=i.createFramebuffer()}else H.__webglFramebuffer[W]=i.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let W=0;W<E.mipmaps.length;W++)H.__webglFramebuffer[W]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(at)for(let W=0,K=Z.length;W<K;W++){let rt=n.get(Z[W]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(_.samples>0&&ot(_)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let W=0;W<Z.length;W++){let K=Z[W];H.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[W]);let rt=r.convert(K.format,K.colorSpace),Ct=r.convert(K.type),Q=v(K.internalFormat,rt,Ct,K.normalized,K.colorSpace,_.isXRRenderTarget===!0),V=xe(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,V,Q,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,H.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),_n(H.__webglDepthRenderbuffer,_,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),ce(i.TEXTURE_CUBE_MAP,E);for(let W=0;W<6;W++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)Be(H.__webglFramebuffer[W][K],_,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,K);else Be(H.__webglFramebuffer[W],_,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);y(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(at){for(let W=0,K=Z.length;W<K;W++){let rt=Z[W],Ct=n.get(rt),Q=i.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(Q=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,Ct.__webglTexture),ce(Q,rt),Be(H.__webglFramebuffer,_,rt,i.COLOR_ATTACHMENT0+W,Q,0),y(rt)&&M(Q)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(W=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,tt.__webglTexture),ce(W,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)Be(H.__webglFramebuffer[K],_,E,i.COLOR_ATTACHMENT0,W,K);else Be(H.__webglFramebuffer,_,E,i.COLOR_ATTACHMENT0,W,0);y(E)?M(W):E.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}_.depthBuffer&&An(_)}function F(_){let E=_.textures;for(let H=0,tt=E.length;H<tt;H++){let Z=E[H];if(y(Z)&&Z.mipmapsAutoUpdate===!0){let st=b(_),at=n.get(Z).__webglTexture;e.bindTexture(st,at),M(st),e.unbindTexture()}}}let Mn=[];function Ce(_){if(_.samples>0){if(ot(_)===!1){let E=_.textures,H=_.width,tt=_.height,Z=i.COLOR_BUFFER_BIT,st=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(_),W=E.length>1;if(W)for(let rt=0;rt<E.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let rt=0;rt<E.length;rt++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[rt]);let Ct=n.get(E[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,H,tt,0,0,H,tt,Z,i.NEAREST),c===!0&&(Mn.length=0,Mn.push(i.COLOR_ATTACHMENT0+rt),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Mn.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let rt=0;rt<E.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,at.__webglColorRenderbuffer[rt]);let Ct=n.get(E[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&c){let E=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function xe(_){return Math.min(s.maxSamples,_.samples)}function ot(_){let E=n.get(_);return _.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Le(_){let E=o.render.frame;h.get(_)!==E&&(h.set(_,E),_.update())}function Lt(_,E){let H=_.colorSpace,tt=_.format,Z=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||H!==Er&&H!==mi&&(te.getTransfer(H)===ae?(tt!==Jn||Z!==hn)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",H)),E}function Ht(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(l.width=_.naturalWidth||_.width,l.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(l.width=_.displayWidth,l.height=_.displayHeight):(l.width=_.width,l.height=_.height),l}this.allocateTextureUnit=Xt,this.resetTextureUnits=$,this.getTextureUnits=wt,this.setTextureUnits=Bt,this.setTexture2D=dt,this.setTexture2DArray=xt,this.setTexture3D=Dt,this.setTextureCube=pt,this.rebindTextures=Cn,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=ot,this.dispose=z}function bw(i,t){function e(n,s=mi){let r,o=te.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kl)return i.BYTE;if(n===Jl)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===Vl)return i.ALPHA;if(n===Wl)return i.RGB;if(n===Jn)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===Fa)return i.RED;if(n===Ua)return i.RED_INTEGER;if(n===Ri)return i.RG;if(n===Ha)return i.RG_INTEGER;if(n===Ga)return i.RGBA_INTEGER;if(n===jr||n===$r||n===to||n===eo)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===Na||n===ka||n===Ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===za||n===Ya||n===Va||n===Wa||n===Ka||n===no||n===Xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===za||n===Ya)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wa)return r.COMPRESSED_R11_EAC;if(n===Ka)return r.COMPRESSED_SIGNED_R11_EAC;if(n===no)return r.COMPRESSED_RG11_EAC;if(n===Xa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qa||n===Za||n===ja||n===$a||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Za)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ac)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hc||n===Ac||n===uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hc)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fc||n===dc||n===io||n===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Sw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_w=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Rr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gn({vertexShader:Sw,fragmentShader:_w,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends $n{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,B=typeof XRWebGLBinding<"u",p=new mh,g={},w=e.getContextAttributes(),y=null,M=null,b=[],v=[],A=new bt,C=null,D=null,S=new $e;S.viewport=new fe;let P=new $e;P.viewport=new fe;let U=[S,P],L=new Da,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let dt=b[X];return dt===void 0&&(dt=new Rs,b[X]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(X){let dt=b[X];return dt===void 0&&(dt=new Rs,b[X]=dt),dt.getGripSpace()},this.getHand=function(X){let dt=b[X];return dt===void 0&&(dt=new Rs,b[X]=dt),dt.getHandSpace()};function q(X){let dt=v.indexOf(X.inputSource);if(dt===-1)return;let xt=b[dt];xt!==void 0&&(xt.update(X.inputSource,X.frame,l||o),xt.dispatchEvent({type:X.type,data:X.inputSource}))}function J(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",j);for(let X=0;X<b.length;X++){let dt=v[X];dt!==null&&(v[X]=null,b[X].disconnect(dt))}O=null,z=null,p.reset();for(let X in g)delete g[X];if(t.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),D!==null){let X=D.camera;X.fov=D.fov,X.zoom=D.zoom,X.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&B&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",J),s.addEventListener("inputsourceschange",j),w.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),B&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Dt=null,pt=null;w.depth&&(pt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=w.stencil?ni:jn,Dt=w.stencil?ss:Nn);let Nt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new dn(f.textureWidth,f.textureHeight,{format:Jn,type:hn,depthTexture:new pi(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new dn(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(X){for(let dt=0;dt<X.removed.length;dt++){let xt=X.removed[dt],Dt=v.indexOf(xt);Dt>=0&&(v[Dt]=null,b[Dt].disconnect(xt))}for(let dt=0;dt<X.added.length;dt++){let xt=X.added[dt],Dt=v.indexOf(xt);if(Dt===-1){for(let Nt=0;Nt<b.length;Nt++)if(Nt>=v.length){v.push(xt),Dt=Nt;break}else if(v[Nt]===null){v[Nt]=xt,Dt=Nt;break}if(Dt===-1)break}let pt=b[Dt];pt&&pt.connect(xt)}}function Y(X,dt){dt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(dt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let dt=X.near,xt=X.far;p.texture!==null&&(p.depthNear>0&&(dt=p.depthNear),p.depthFar>0&&(xt=p.depthFar)),L.near=P.near=S.near=dt,L.far=P.far=S.far=xt,(O!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,z=L.far),L.layers.mask=X.layers.mask|6,S.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let Dt=X.parent,pt=L.cameras;Y(L,Dt);for(let Nt=0;Nt<pt.length;Nt++)Y(pt[Nt],Dt);L.projectionMatrix.copy(S.projectionMatrix),L.projectionMatrixInverse.copy(S.projectionMatrixInverse),D===null&&X.isPerspectiveCamera&&(D={camera:X,fov:X.fov,zoom:X.zoom}),$(X,L,Dt)};function $(X,dt,xt){xt===null?X.matrix.copy(dt.matrixWorld):(X.matrix.copy(xt.matrixWorld),X.matrix.invert(),X.matrix.multiply(dt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(dt.projectionMatrix),X.projectionMatrixInverse.copy(dt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ha*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(X){return g[X]};let wt=null;function Bt(X,dt){if(h=dt.getViewerPose(l||o),m=dt,h!==null){let xt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Dt=!1;xt.length!==L.cameras.length&&(L.cameras.length=0,Dt=!0);for(let Tt=0;Tt<xt.length;Tt++){let ce=xt[Tt],we=null;if(d!==null)we=d.getViewport(ce);else{let Oe=u.getViewSubImage(f,ce);we=Oe.viewport,Tt===0&&(t.setRenderTargetTextures(M,Oe.colorTexture,Oe.depthStencilTexture),t.setRenderTarget(M))}let Zt=U[Tt];Zt===void 0&&(Zt=new $e,Zt.layers.enable(Tt),Zt.viewport=new fe,U[Tt]=Zt),Zt.matrix.fromArray(ce.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(ce.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(we.x,we.y,we.width,we.height),Tt===0&&(L.matrix.copy(Zt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Dt===!0&&L.cameras.push(Zt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&B){u=n.getBinding();let Tt=u.getDepthInformation(xt[0]);Tt&&Tt.isValid&&Tt.texture&&p.init(Tt,s.renderState)}if(pt&&pt.includes("camera-access")&&B){t.state.unbindTexture(),u=n.getBinding();for(let Tt=0;Tt<xt.length;Tt++){let ce=xt[Tt].camera;if(ce){let we=g[ce];we||(we=new Rr,g[ce]=we);let Zt=u.getCameraImage(ce);we.sourceTexture=Zt}}}}for(let xt=0;xt<b.length;xt++){let Dt=v[xt],pt=b[xt];Dt!==null&&pt!==void 0&&pt.update(Dt,dt,l||o)}wt&&wt(X,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),m=null}let Xt=new ku;Xt.setAnimationLoop(Bt),this.setAnimationLoop=function(X){wt=X},this.dispose=function(){}}},Dw=new ne,ju=new Ut;ju.set(-1,0,0,0,1,0,0,0,1);function Qw(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,$l(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,w,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),B(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,w,y):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ze&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ze&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let w=t.get(g),y=w.envMap,M=w.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(Dw.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ju),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,w,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*w,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,w){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ze&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function B(p,g){let w=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tw(i,t,e,n){let s={},r={};function o(w,y){let M=y.program;n.uniformBlockBinding(w,M,s[w.id])}function a(w,y){let M=s[w.id];M===void 0&&(m(w),M=c(w),s[w.id]=M,w.addEventListener("dispose",p));let b=y.program;n.updateUBOMapping(w,b);let v=t.render.frame;r[w.id]!==v&&(l(w),r[w.id]=v)}function c(w){let y=i.createBuffer(),M=w.__size,b=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(w){let y=s[w.id],M=w.uniforms,b=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let v=0,A=M.length;v<A;v++){let C=M[v];if(Array.isArray(C))for(let D=0,S=C.length;D<S;D++)h(C[D],v,D,b);else h(C,v,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,y,M,b){if(f(w,y,M,b)===!0){let v=w.__offset,A=w.value;if(Array.isArray(A)){let C=0;for(let D=0;D<A.length;D++){let S=A[D],P=B(S,!0);u(S,w.__data,C),C+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(A,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,w.__data)}}function u(w,y,M){typeof w=="number"||typeof w=="boolean"?y[M]=w:w.isMatrix3?(y[M]=w.elements[0],y[M+1]=w.elements[1],y[M+2]=w.elements[2],y[M+3]=0,y[M+4]=w.elements[3],y[M+5]=w.elements[4],y[M+6]=w.elements[5],y[M+7]=0,y[M+8]=w.elements[6],y[M+9]=w.elements[7],y[M+10]=w.elements[8],y[M+11]=0):ArrayBuffer.isView(w)?y.set(w.subarray(0,y.length-M),M):w.toArray(y,M)}function f(w,y,M,b){let v=w.value,A=y+"_"+M;if(Array.isArray(v)){b[A]===void 0&&(b[A]=[]);let C=b[A],D=!1;for(let S=0;S<v.length;S++)d(v[S],C,S)===!0&&(D=!0);return D}return d(v,b,A)}function d(w,y,M){if(y[M]===void 0)return typeof w=="number"||typeof w=="boolean"?y[M]=w:ArrayBuffer.isView(w)?y[M]=w.slice():y[M]=w.clone(),!0;{let b=y[M];if(typeof w=="number"||typeof w=="boolean"){if(b!==w)return y[M]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(b.equals(w)===!1)return b.copy(w),!0}}return!1}function m(w){let y=w.uniforms,M=0,b=16;for(let A=0,C=y.length;A<C;A++){let D=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,P=D.length;S<P;S++){let U=D[S],L=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(y[A])||Array.isArray(U.value),z=M;for(let J=0,j=L.length;J<j;J++){let Y=L[J],$=B(Y,O),wt=M%b,Bt=wt%$.boundary,Xt=wt+Bt;M+=Bt,Xt!==0&&b-Xt<$.storage&&(M+=b-Xt),J===0&&(z=M),M+=$.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((M-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}let v=M%b;return v>0&&(M+=b-v),w.__size=M,w.__cache={},this}function B(w,y){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=16,M.storage=48):w.isMatrix4?(M.boundary=16,M.storage=64):w.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(M.boundary=16,M.storage=w.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",w),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(w){let y=w.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:g}}var Lw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function Pw(){return ii===null&&(ii=new Tr(Lw,16,16,Ri,kn),ii.name="DFG_LUT",ii.minFilter=tn,ii.magFilter=tn,ii.wrapS=Zn,ii.wrapT=Zn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Ec=class{constructor(t={}){let{canvas:e=hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=hn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let B=d,p=new Set([Ga,Ha,Ua]),g=new Set([hn,Nn,Ws,ss,Pa,Ra]),w=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,v=null,A=[],C=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,P=!1,U=null,L=null,O=null,z=null;this._outputColorSpace=ke;let q=0,J=0,j=null,Y=-1,$=null,wt=new fe,Bt=new fe,Xt=null,X=new vt(0),dt=0,xt=e.width,Dt=e.height,pt=1,Nt=null,De=null,Tt=new fe(0,0,xt,Dt),ce=new fe(0,0,xt,Dt),we=!1,Zt=new _i,Oe=new pa,ye=!1,Bn=!1,Be=new ne,_n=new R,Ne=new fe,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Cn=!1;function xn(){return j===null?pt:1}let F=n;function Mn(I,T){return e.getContext(I,T)}let Ce,xe,ot,Le,Lt,Ht,_,E,H,tt,Z,st,at,W,K,rt,Ct,Q,V,et,it,ht,At;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),F===null){let T="webgl2";if(F=Mn(T,I),F===null)throw Mn(T)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(I){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Qt("WebGLRenderer: "+I.message),I}function Pt(){Ce=new Ym(F),Ce.init(),it=new bw(F,Ce),xe=new Pm(F,Ce,t,it),ot=new Iw(F,Ce),xe.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),L=F.createFramebuffer(),O=F.createFramebuffer(),z=F.createFramebuffer(),Le=new Km(F),Lt=new Aw,Ht=new yw(F,Ce,ot,Lt,xe,it,Le),_=new zm(S),E=new Wd(F),ht=new Tm(F,E),H=new Vm(F,E,Le,ht),tt=new qm(F,H,E,ht,Le),Q=new Xm(F,xe,Ht),K=new Rm(Lt),Z=new hw(S,_,Ce,xe,ht,K),st=new Qw(S,Lt),at=new fw,W=new Bw(Ce),Ct=new Qm(S,_,ot,tt,m,c),rt=new vw(S,tt,xe),At=new Tw(F,Le,xe,ot),V=new Lm(F,Ce,Le),et=new Wm(F,Ce,Le),Le.programs=Z.programs,S.capabilities=xe,S.extensions=Ce,S.properties=Lt,S.renderLists=at,S.shadowMap=rt,S.state=ot,S.info=Le}B!==hn&&(D=new jm(B,e.width,e.height,a,s,r));let nt=new wh(S,F);this.xr=nt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=Ce.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ce.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(I){I===void 0||I===pt||(pt=I,this.setSize(xt,Dt,!1))},this.getSize=function(I){return I.set(xt,Dt)},this.setSize=function(I,T,k=!0){if(nt.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=I,Dt=T,e.width=Math.floor(I*pt),e.height=Math.floor(T*pt),k===!0&&(e.style.width=I+"px",e.style.height=T+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,I,T)},this.getDrawingBufferSize=function(I){return I.set(xt*pt,Dt*pt).floor()},this.setDrawingBufferSize=function(I,T,k){xt=I,Dt=T,pt=k,e.width=Math.floor(I*k),e.height=Math.floor(T*k),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,I,T)},this.setEffects=function(I){if(B===hn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let T=0;T<I.length;T++)if(I[T].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(wt)},this.getViewport=function(I){return I.copy(Tt)},this.setViewport=function(I,T,k,G){I.isVector4?Tt.set(I.x,I.y,I.z,I.w):Tt.set(I,T,k,G),ot.viewport(wt.copy(Tt).multiplyScalar(xn()).round())},this.getScissor=function(I){return I.copy(ce)},this.setScissor=function(I,T,k,G){I.isVector4?ce.set(I.x,I.y,I.z,I.w):ce.set(I,T,k,G),ot.scissor(Bt.copy(ce).multiplyScalar(xn()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(I){ot.setScissorTest(we=I)},this.setOpaqueSort=function(I){Nt=I},this.setTransparentSort=function(I){De=I},this.getClearColor=function(I){return I.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(I=!0,T=!0,k=!0){let G=0;if(I){let N=!1;if(j!==null){let ct=j.texture.format;N=p.has(ct)}if(N){let ct=j.texture.type,Mt=g.has(ct),lt=Ct.getClearColor(),gt=Ct.getClearAlpha(),_t=lt.r,Rt=lt.g,jt=lt.b;Mt?(w[0]=_t,w[1]=Rt,w[2]=jt,w[3]=gt,F.clearBufferuiv(F.COLOR,0,w)):(y[0]=_t,y[1]=Rt,y[2]=jt,y[3]=gt,F.clearBufferiv(F.COLOR,0,y))}else G|=F.COLOR_BUFFER_BIT}T&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),U=I},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),D!==null&&D.dispose(),Ct.dispose(),at.dispose(),W.dispose(),Ht.dispose(),Lt.dispose(),_.dispose(),tt.dispose(),H.dispose(),ht.dispose(),At.dispose(),Z.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Uh),nt.removeEventListener("sessionend",Hh),Oi.stop()};function kt(I){I.preventDefault(),yr("WebGLRenderer: Context Lost."),P=!0}function yt(){yr("WebGLRenderer: Context Restored."),P=!1;let I=Le.autoReset,T=rt.enabled,k=rt.autoUpdate,G=rt.needsUpdate,N=rt.type;Pt(),Le.autoReset=I,rt.enabled=T,rt.autoUpdate=k,rt.needsUpdate=G,rt.type=N}function ut(I){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Jt(I){let T=I.target;T.removeEventListener("dispose",Jt),Qe(T)}function Qe(I){Dn(I),Lt.remove(I)}function Dn(I){let T=Lt.get(I).programs;T!==void 0&&(T.forEach(function(k){Z.releaseProgram(k)}),(I.isShaderMaterial||I.isNodeMaterial)&&Z.releaseShaderCache(I))}this.renderBufferDirect=function(I,T,k,G,N,ct){T===null&&(T=An);let Mt=N.isMesh&&N.matrixWorld.determinantAffine()<0,lt=$f(I,T,k,G,N);ot.setMaterial(G,Mt);let gt=k.index,_t=1;if(G.wireframe===!0){if(gt=H.getWireframeAttribute(k),gt===void 0)return;_t=2}let Rt=k.drawRange,jt=k.attributes.position,It=Rt.start*_t,Wt=(Rt.start+Rt.count)*_t;ct!==null&&(It=Math.max(It,ct.start*_t),Wt=Math.min(Wt,(ct.start+ct.count)*_t)),gt!==null?(It=Math.max(It,0),Wt=Math.min(Wt,gt.count)):jt!=null&&(It=Math.max(It,0),Wt=Math.min(Wt,jt.count));let be=Wt-It;if(be<0||be===1/0)return;ht.setup(N,G,lt,k,gt);let de,ue=V;if(gt!==null&&(de=E.get(gt),ue=et,ue.setIndex(de)),N.isMesh)G.wireframe===!0?(ot.setLineWidth(G.wireframeLinewidth*xn()),ue.setMode(F.LINES)):ue.setMode(F.TRIANGLES);else if(N.isLine){let Ye=G.linewidth;Ye===void 0&&(Ye=1),ot.setLineWidth(Ye*xn()),N.isLineSegments?ue.setMode(F.LINES):N.isLineLoop?ue.setMode(F.LINE_LOOP):ue.setMode(F.LINE_STRIP)}else N.isPoints?ue.setMode(F.POINTS):N.isSprite&&ue.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))ue.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ye=N._multiDrawStarts,Et=N._multiDrawCounts,qe=N._multiDrawCount,oe=gt?E.get(gt).bytesPerElement:1,Ni=Lt.get(G).currentProgram.getUniforms();for(let Ve=0;Ve<qe;Ve++)Ni.setValue(F,"_gl_DrawID",Ve),ue.render(Ye[Ve]/oe,Et[Ve])}else if(N.isInstancedMesh)ue.renderInstances(It,be,N.count);else if(k.isInstancedBufferGeometry){let Ye=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Et=Math.min(k.instanceCount,Ye);ue.renderInstances(It,be,Et)}else ue.render(It,be)};function Fh(I,T,k,G){U!==null&&I.isNodeMaterial&&U.setObject(G,I),ye===!0&&K.setState(I,k,!1),I.transparent===!0&&I.side===yn&&I.forceSinglePass===!1?(I.side=ze,I.needsUpdate=!0,lr(I,T,G),I.side=Li,I.needsUpdate=!0,lr(I,T,G),I.side=yn):lr(I,T,G)}this.compile=function(I,T,k=null){k===null&&(k=I),U!==null&&U.renderStart(I,T,k),v=W.get(k),v.init(T),C.push(v),k.traverseVisible(function(N){N.isLight&&N.layers.test(T.layers)&&(v.pushLight(N),N.castShadow&&v.pushShadow(N))}),I!==k&&I.traverseVisible(function(N){N.isLight&&N.layers.test(T.layers)&&(v.pushLight(N),N.castShadow&&v.pushShadow(N))}),v.setupLights(),U!==null&&U.updateLights(v.state.lightsArray),Bn=this.localClippingEnabled,ye=K.init(this.clippingPlanes,Bn),ye===!0&&K.setGlobalState(this.clippingPlanes,T),U!==null&&rt.render(v.state.shadowsArray,k,T);let G=new Set;return I.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ct=N.material;if(ct)if(Array.isArray(ct))for(let Mt=0;Mt<ct.length;Mt++){let lt=ct[Mt];Fh(lt,k,T,N),G.add(lt)}else Fh(ct,k,T,N),G.add(ct)}),v=C.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(I,T,k=null){let G=this.compile(I,T,k);return new Promise(N=>{function ct(){if(G.forEach(function(Mt){let gt=Lt.get(Mt).currentProgram;(gt===void 0||gt.isReady())&&G.delete(Mt)}),G.size===0){N(I);return}setTimeout(ct,10)}Ce.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Nc=null;function Zf(I){Nc&&Nc(I)}function Uh(){Oi.stop()}function Hh(){Oi.start()}let Oi=new ku;Oi.setAnimationLoop(Zf),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(I){Nc=I,nt.setAnimationLoop(I),I===null?Oi.stop():Oi.start()},nt.addEventListener("sessionstart",Uh),nt.addEventListener("sessionend",Hh),this.render=function(I,T){if(T!==void 0&&T.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(I,T);let k=nt.enabled===!0&&nt.isPresenting===!0,G=D!==null&&(j===null||k)&&D.begin(S,j);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),T.parent===null&&T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(T),T=nt.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,T,j),v=W.get(I,C.length),v.init(T),v.state.textureUnits=Ht.getTextureUnits(),C.push(v),Be.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.isArrayCamera?Oe.setFromArrayCamera(T):Zt.setFromProjectionMatrix(Be,vn,T.reversedDepth),Bn=this.localClippingEnabled,ye=K.init(this.clippingPlanes,Bn),b=at.get(I,A.length),b.init(),A.push(b),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Mt=S.xr.getDepthSensingMesh();Mt!==null&&kc(Mt,T,-1/0,S.sortObjects)}kc(I,T,0,S.sortObjects),b.finish(),U!==null&&U.updateLights(v.state.lightsArray),S.sortObjects===!0&&b.sort(Nt,De),Cn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Cn&&Ct.addToRenderList(b,I),this.info.autoReset===!0&&this.info.reset(),ye===!0&&K.beginShadows();let N=v.state.shadowsArray;if(rt.render(N,I,T),ye===!0&&K.endShadows(),(G&&D.hasRenderPass())===!1){let Mt=b.opaque,lt=b.transmissive;if(v.setupLights(),T.isArrayCamera){let gt=T.cameras;if(lt.length>0)for(let _t=0,Rt=gt.length;_t<Rt;_t++){let jt=gt[_t];Oh(Mt,lt,I,jt)}Cn&&Ct.render(I);for(let _t=0,Rt=gt.length;_t<Rt;_t++){let jt=gt[_t];Gh(b,I,jt,jt.viewport)}}else lt.length>0&&Oh(Mt,lt,I,T),Cn&&Ct.render(I),Gh(b,I,T)}j!==null&&J===0&&(Ht.updateMultisampleRenderTarget(j),Ht.updateRenderTargetMipmap(j)),G&&D.end(S),I.isScene===!0&&I.onAfterRender(S,I,T),ht.resetDefaultState(),Y=-1,$=null,C.pop(),C.length>0?(v=C[C.length-1],Ht.setTextureUnits(v.state.textureUnits),ye===!0&&K.setGlobalState(S.clippingPlanes,v.state.camera)):v=null,A.pop(),A.length>0?b=A[A.length-1]:b=null,U!==null&&U.renderEnd()};function kc(I,T,k,G){if(I.visible===!1)return;if(I.layers.test(T.layers)){if(I.isGroup)k=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(T);else if(I.isLight)v.pushLight(I),I.castShadow&&v.pushShadow(I);else if(I.isSprite){let Mt=T.isArrayCamera?Oe:Zt;if(!I.frustumCulled||I.intersectsFrustum(Mt)){G&&Ne.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Be);let lt=tt.update(I),gt=I.material;gt.visible&&b.push(I,lt,gt,k,Ne.z,null,T)}}else if(I.isMesh||I.isLine||I.isPoints){let Mt=T.isArrayCamera?Oe:Zt;if(!I.frustumCulled||I.intersectsFrustum(Mt)){let lt=tt.update(I),gt=I.material;if(G&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ne.copy(I.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Ne.copy(lt.boundingSphere.center)),Ne.applyMatrix4(I.matrixWorld).applyMatrix4(Be)),Array.isArray(gt)){let _t=lt.groups;for(let Rt=0,jt=_t.length;Rt<jt;Rt++){let It=_t[Rt],Wt=gt[It.materialIndex];Wt&&Wt.visible&&b.push(I,lt,Wt,k,Ne.z,It,T)}}else gt.visible&&b.push(I,lt,gt,k,Ne.z,null,T)}}}let ct=I.children;for(let Mt=0,lt=ct.length;Mt<lt;Mt++)kc(ct[Mt],T,k,G)}function Gh(I,T,k,G){let{opaque:N,transmissive:ct,transparent:Mt}=I;v.setupLightsView(k),ye===!0&&K.setGlobalState(S.clippingPlanes,k),G&&ot.viewport(wt.copy(G)),N.length>0&&po(N,T,k),ct.length>0&&po(ct,T,k),Mt.length>0&&po(Mt,T,k),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Oh(I,T,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[G.id]===void 0){let It=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[G.id]=new dn(1,1,{generateMipmaps:!0,type:It?kn:hn,minFilter:is,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let ct=v.state.transmissionRenderTarget[G.id],Mt=G.viewport||wt;ct.setSize(Mt.z*S.transmissionResolutionScale,Mt.w*S.transmissionResolutionScale);let lt=S.getRenderTarget(),gt=S.getActiveCubeFace(),_t=S.getActiveMipmapLevel();S.setRenderTarget(ct),S.getClearColor(X),dt=S.getClearAlpha(),dt<1&&S.setClearColor(16777215,.5),S.clear(),Cn&&Ct.render(k);let Rt=S.toneMapping;S.toneMapping=ei;let jt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),v.setupLightsView(G),ye===!0&&K.setGlobalState(S.clippingPlanes,G),po(I,k,G),Ht.updateMultisampleRenderTarget(ct),Ht.updateRenderTargetMipmap(ct),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let Wt=0,be=T.length;Wt<be;Wt++){let de=T[Wt],{object:ue,geometry:Ye,material:Et,group:qe}=de;if(Et.side===yn&&ue.layers.test(G.layers)){let oe=Et.side;Et.side=ze,Et.needsUpdate=!0,Nh(ue,k,G,Ye,Et,qe),Et.side=oe,Et.needsUpdate=!0,It=!0}}It===!0&&(Ht.updateMultisampleRenderTarget(ct),Ht.updateRenderTargetMipmap(ct))}S.setRenderTarget(lt,gt,_t),S.setClearColor(X,dt),jt!==void 0&&(G.viewport=jt),S.toneMapping=Rt}function po(I,T,k){let G=T.isScene===!0?T.overrideMaterial:null;for(let N=0,ct=I.length;N<ct;N++){let Mt=I[N],{object:lt,geometry:gt,group:_t}=Mt,Rt=Mt.material;Rt.allowOverride===!0&&G!==null&&(Rt=G),lt.layers.test(k.layers)&&Nh(lt,T,k,gt,Rt,_t)}}function Nh(I,T,k,G,N,ct){U!==null&&N.isNodeMaterial&&U.setObject(I,N),I.onBeforeRender(S,T,k,G,N,ct),I.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),N.onBeforeRender(S,T,k,G,I,ct),N.transparent===!0&&N.side===yn&&N.forceSinglePass===!1?(N.side=ze,N.needsUpdate=!0,S.renderBufferDirect(k,T,G,N,I,ct),N.side=Li,N.needsUpdate=!0,S.renderBufferDirect(k,T,G,N,I,ct),N.side=yn):S.renderBufferDirect(k,T,G,N,I,ct),I.onAfterRender(S,T,k,G,N,ct)}function kh(I){let T=0;for(let k of I)k.texture!==null&&T++;return T}function lr(I,T,k){T.isScene!==!0&&(T=An);let G=Lt.get(I),N=v.state.lights,ct=v.state.shadowsArray,Mt=N.state.version,lt=Z.getParameters(I,N.state,ct,T,k,v.state.lightProbeGridArray),gt=Z.getProgramCacheKey(lt),_t=G.programs;G.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?T.environment:null,G.fog=T.fog;let Rt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;G.envMap=_.get(I.envMap||G.environment,Rt),G.envMapRotation=G.environment!==null&&I.envMap===null?T.environmentRotation:I.envMapRotation,_t===void 0&&(I.addEventListener("dispose",Jt),_t=new Map,G.programs=_t,G.programVariants=new Map);let jt=_t.get(gt);if(jt!==void 0){if(G.currentProgram===jt&&G.lightsStateVersion===Mt)return zh(I,lt),jt}else lt.uniforms=Z.getUniforms(I),U!==null&&I.isNodeMaterial&&U.build(I,k,lt),I.onBeforeCompile(lt,S),jt=Z.acquireProgram(lt,gt),_t.set(gt,jt),G.uniforms=lt.uniforms;let It=G.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(It.clippingPlanes=K.uniform),zh(I,lt),G.needsLights=ed(I),G.lightsStateVersion=Mt,G.needsLights&&(It.ambientLightColor.value=N.state.ambient,It.sunLights.value=N.state.sun,It.sunLightShadows.value=N.state.sunShadow,It.directionalLights.value=N.state.directional,It.directionalLightShadows.value=N.state.directionalShadow,It.spotLights.value=N.state.spot,It.spotLightShadows.value=N.state.spotShadow,It.rectAreaLights.value=N.state.rectArea,It.ltc_1.value=N.state.rectAreaLTC1,It.ltc_2.value=N.state.rectAreaLTC2,It.pointLights.value=N.state.point,It.pointLightShadows.value=N.state.pointShadow,It.hemisphereLights.value=N.state.hemi,It.sunShadowMatrix.value=N.state.sunShadowMatrix,It.sunShadowCascade.value=N.state.sunShadowCascade,It.directionalShadowMatrix.value=N.state.directionalShadowMatrix,It.spotLightMatrix.value=N.state.spotLightMatrix,It.spotLightMap.value=N.state.spotLightMap,It.pointShadowMatrix.value=N.state.pointShadowMatrix),G.numLightProbeGrids=kh(v.state.lightProbeGridArray),G.currentProgram=jt,G.uniformsList=null,jt}function jf(I,T,k,G,N){let ct=Lt.get(I),Mt=ct.currentProgram.id+","+G+","+N,lt=ct.programVariants.get(Mt);return lt===void 0?(lt=lr(I,T,k),ct.programVariants.set(Mt,lt)):(ct.currentProgram=lt,ct.uniformsList=null,ct.outputColorSpace=G,ct.toneMapping=N),lt}function Jh(I){if(I.uniformsList===null){let T=I.currentProgram.getUniforms();I.uniformsList=Ks.seqWithValue(T.seq,I.uniforms)}return I.uniformsList}function zh(I,T){let k=Lt.get(I);k.outputColorSpace=T.outputColorSpace,k.batching=T.batching,k.batchingColor=T.batchingColor,k.instancing=T.instancing,k.instancingColor=T.instancingColor,k.instancingMorph=T.instancingMorph,k.skinning=T.skinning,k.morphTargets=T.morphTargets,k.morphNormals=T.morphNormals,k.morphColors=T.morphColors,k.morphTargetsCount=T.morphTargetsCount,k.numClippingPlanes=T.numClippingPlanes,k.numIntersection=T.numClipIntersection,k.vertexAlphas=T.vertexAlphas,k.vertexTangents=T.vertexTangents,k.toneMapping=T.toneMapping}function $f(I,T,k,G,N){T.isScene!==!0&&(T=An),Ht.resetTextureUnits();let ct=T.fog,Mt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?T.environment:null,lt=j===null?S.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:te.workingColorSpace,gt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,_t=_.get(G.envMap||Mt,gt),Rt=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,jt=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),It=!!k.morphAttributes.position,Wt=!!k.morphAttributes.normal,be=!!k.morphAttributes.color,de=ei;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(de=S.toneMapping);let ue=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ye=ue!==void 0?ue.length:0,Et=Lt.get(G),qe=v.state.lights;if(ye===!0&&(Bn===!0||I!==$)){let pe=I===$&&G.id===Y;K.setState(G,I,pe)}let oe=!1,Ni=!1;G.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==qe.state.version||N.isBatchedMesh&&Et.batching===!1||!N.isBatchedMesh&&Et.batching===!0||N.isBatchedMesh&&Et.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&Et.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&Et.instancing===!1||!N.isInstancedMesh&&Et.instancing===!0||N.isSkinnedMesh&&Et.skinning===!1||!N.isSkinnedMesh&&Et.skinning===!0||N.isInstancedMesh&&Et.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Et.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Et.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Et.instancingMorph===!1&&N.morphTexture!==null||Et.envMap!==_t||G.fog===!0&&Et.fog!==ct||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==K.numPlanes||Et.numIntersection!==K.numIntersection)||Et.vertexAlphas!==Rt||Et.vertexTangents!==jt||Et.morphTargets!==It||Et.morphNormals!==Wt||Et.morphColors!==be||Et.morphTargetsCount!==Ye||Et.numLightProbeGrids!==kh(v.state.lightProbeGridArray)?oe=!0:(Et.outputColorSpace!==lt||Et.toneMapping!==de)&&(Ni=!0):(oe=!0,Et.__version=G.version);let Ve=Et.currentProgram;(oe===!0||Ni===!0)&&(Ve=Ni===!0?jf(G,T,N,lt,de):lr(G,T,N),U&&G.isNodeMaterial&&U.onUpdateProgram(G,Ve,Et));let go=!1,xi=!1,ki=!1,ee=Ve.getUniforms(),Ge=Et.uniforms;if(ot.useProgram(Ve.program)&&(go=!0,xi=!0,ki=!0),G.id!==Y&&(Y=G.id,xi=!0),go||$!==I){ot.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ee.setValue(F,"projectionMatrix",I.projectionMatrix),ee.setValue(F,"viewMatrix",I.matrixWorldInverse);let Pe=ee.map.cameraPosition;Pe!==void 0&&Pe.setValue(F,_n.setFromMatrixPosition(I.matrixWorld)),xe.logarithmicDepthBuffer&&ee.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ee.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),$!==I&&($=I,xi=!0,ki=!0)}if(Et.needsLights&&(qe.state.sunShadowMap.length>0&&ee.setValue(F,"sunShadowMap",qe.state.sunShadowMap,Ht),qe.state.directionalShadowMap.length>0&&ee.setValue(F,"directionalShadowMap",qe.state.directionalShadowMap,Ht),qe.state.spotShadowMap.length>0&&ee.setValue(F,"spotShadowMap",qe.state.spotShadowMap,Ht),qe.state.pointShadowMap.length>0&&ee.setValue(F,"pointShadowMap",qe.state.pointShadowMap,Ht)),N.isSkinnedMesh){ee.setOptional(F,N,"bindMatrix"),ee.setOptional(F,N,"bindMatrixInverse");let pe=N.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),ee.setValue(F,"boneTexture",pe.boneTexture,Ht))}N.isBatchedMesh&&(ee.setOptional(F,N,"batchingTexture"),ee.setValue(F,"batchingTexture",N._matricesTexture,Ht),ee.setOptional(F,N,"batchingIdTexture"),ee.setValue(F,"batchingIdTexture",N._indirectTexture,Ht),ee.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&ee.setValue(F,"batchingColorTexture",N._colorsTexture,Ht));let Qn=k.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&Q.update(N,k,Ve),(xi||Et.receiveShadow!==N.receiveShadow)&&(Et.receiveShadow=N.receiveShadow,ee.setValue(F,"receiveShadow",N.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&T.environment!==null&&(Ge.envMapIntensity.value=T.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=Pw()),xi){if(ee.setValue(F,"toneMappingExposure",S.toneMappingExposure),Et.needsLights&&td(Ge,ki),ct&&G.fog===!0&&st.refreshFogUniforms(Ge,ct),st.refreshMaterialUniforms(Ge,G,pt,Dt,v.state.transmissionRenderTarget[I.id]),Et.needsLights&&Et.numLightProbeGrids>0){let pe=M,Pe=0;for(let Wn of v.state.lightProbeGridArray)Wn.texture!==null&&(pe.textures[Pe]=Wn.texture,pe.min[Pe]=Wn.boundingBox.min,pe.max[Pe]=Wn.boundingBox.max,pe.resolution[Pe]=Wn.resolution,pe.intensity[Pe]=Wn.intensity,Pe++);for(let Wn in pe)pe[Wn].length=Pe;Ge.probesSH.value=pe.textures,Ge.probesMin.value=pe.min,Ge.probesMax.value=pe.max,Ge.probesResolution.value=pe.resolution,Ge.probesIntensity.value=pe.intensity}Ks.upload(F,Jh(Et),Ge,Ht)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ks.upload(F,Jh(Et),Ge,Ht),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ee.setValue(F,"center",N.center),ee.setValue(F,"modelViewMatrix",N.modelViewMatrix),ee.setValue(F,"normalMatrix",N.normalMatrix),ee.setValue(F,"modelMatrix",N.matrixWorld),G.uniformsGroups!==void 0){let pe=G.uniformsGroups;for(let Pe=0,Wn=pe.length;Pe<Wn;Pe++){let Vh=pe[Pe];At.update(Vh,Ve),At.bind(Vh,Ve)}}return Ve}function td(I,T){I.ambientLightColor.needsUpdate=T,I.sunLights.needsUpdate=T,I.sunLightShadows.needsUpdate=T,I.directionalLights.needsUpdate=T,I.directionalLightShadows.needsUpdate=T,I.pointLights.needsUpdate=T,I.pointLightShadows.needsUpdate=T,I.spotLights.needsUpdate=T,I.spotLightShadows.needsUpdate=T,I.rectAreaLights.needsUpdate=T,I.hemisphereLights.needsUpdate=T}function ed(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(I,T,k){let G=Lt.get(I);G.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Lt.get(I.texture).__webglTexture=T,Lt.get(I.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:k,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,T){let k=Lt.get(I);k.__webglFramebuffer=T,k.__useDefaultFramebuffer=T===void 0},this.setRenderTarget=function(I,T=0,k=0){j=I,q=T,J=k;let G=null,N=!1,ct=!1;if(I){let lt=Lt.get(I);if(lt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(F.FRAMEBUFFER,lt.__webglFramebuffer),wt.copy(I.viewport),Bt.copy(I.scissor),Xt=I.scissorTest,ot.viewport(wt),ot.scissor(Bt),ot.setScissorTest(Xt),Y=-1;return}else if(lt.__webglFramebuffer===void 0)Ht.setupRenderTarget(I);else if(lt.__hasExternalTextures)Ht.rebindTextures(I,Lt.get(I.texture).__webglTexture,Lt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Rt=I.depthTexture;if(lt.__boundDepthTexture!==Rt){if(Rt!==null&&Lt.has(Rt)&&(I.width!==Rt.image.width||I.height!==Rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(I)}}let gt=I.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(ct=!0);let _t=Lt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(_t[T])?G=_t[T][k]:G=_t[T],N=!0):I.samples>0&&Ht.useMultisampledRTT(I)===!1?G=Lt.get(I).__webglMultisampledFramebuffer:Array.isArray(_t)?G=_t[k]:G=_t,wt.copy(I.viewport),Bt.copy(I.scissor),Xt=I.scissorTest}else wt.copy(Tt).multiplyScalar(pt).round(),Bt.copy(ce).multiplyScalar(pt).round(),Xt=we;if(k!==0&&(G=L),ot.bindFramebuffer(F.FRAMEBUFFER,G)&&ot.drawBuffers(I,G),ot.viewport(wt),ot.scissor(Bt),ot.setScissorTest(Xt),N){let lt=Lt.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+T,lt.__webglTexture,k)}else if(ct){let lt=T;for(let gt=0;gt<I.textures.length;gt++){let _t=Lt.get(I.textures[gt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+gt,_t.__webglTexture,k,lt)}}else if(I!==null&&k!==0){let lt=Lt.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,lt.__webglTexture,k)}Y=-1};function Yh(I){let T=Lt.get(I);return(T.__readFormat!==I.format||T.__readType!==I.type)&&(T.__readFormat=I.format,T.__readType=I.type,T.__formatReadable=xe.textureFormatReadable(I.format),T.__typeReadable=xe.textureTypeReadable(I.type)),T}this.readRenderTargetPixels=function(I,T,k,G,N,ct,Mt,lt=0){if(!(I&&I.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Lt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Mt!==void 0&&(gt=gt[Mt]),Array.isArray(gt)&&(gt=gt[0]),gt){let _t=ot.getBoundFramebuffer(F.READ_FRAMEBUFFER);ot.bindFramebuffer(F.READ_FRAMEBUFFER,gt);try{let Rt=I.textures[lt],jt=Rt.format,It=Rt.type;I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+lt);let Wt=Yh(Rt);if(Wt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}T>=0&&T<=I.width-G&&k>=0&&k<=I.height-N&&F.readPixels(T,k,G,N,it.convert(jt),it.convert(It),ct)}finally{ot.bindFramebuffer(F.READ_FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(I,T,k,G,N,ct,Mt,lt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Lt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Mt!==void 0&&(gt=gt[Mt]),Array.isArray(gt)&&(gt=gt[0]),gt)if(T>=0&&T<=I.width-G&&k>=0&&k<=I.height-N){let _t=ot.getBoundFramebuffer(F.READ_FRAMEBUFFER);ot.bindFramebuffer(F.READ_FRAMEBUFFER,gt);let Rt=I.textures[lt],jt=Rt.format,It=Rt.type;I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+lt);let Wt=Yh(Rt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,be),F.bufferData(F.PIXEL_PACK_BUFFER,ct.byteLength,F.STREAM_READ),F.readPixels(T,k,G,N,it.convert(jt),it.convert(It),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(F.READ_FRAMEBUFFER,_t);let de=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await uu(F,de,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,be),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ct),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(be),F.deleteSync(de),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,T=null,k=0){let G=Math.pow(2,-k),N=Math.floor(I.image.width*G),ct=Math.floor(I.image.height*G),Mt=T!==null?T.x:0,lt=T!==null?T.y:0;Ht.setTexture2D(I,0),ot.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,k,0,0,Mt,lt,N,ct),ot.unbindTexture()},this.copyTextureToTexture=function(I,T,k=null,G=null,N=0,ct=0){let Mt,lt,gt,_t,Rt,jt,It,Wt,be,de=I.isCompressedTexture?I.mipmaps[ct]:I.image;if(k!==null)Mt=k.max.x-k.min.x,lt=k.max.y-k.min.y,gt=k.isBox3?k.max.z-k.min.z:1,_t=k.min.x,Rt=k.min.y,jt=k.isBox3?k.min.z:0;else{let ee=Math.pow(2,-N);Mt=Math.floor(I.width*ee),lt=Math.floor(I.height*ee),I.isDataArrayTexture?gt=de.depth:I.isData3DTexture?gt=Math.floor(de.depth*ee):gt=1,_t=0,Rt=0,jt=0}G!==null?(It=G.x,Wt=G.y,be=G.z):(It=0,Wt=0,be=0);let ue=it.convert(T.format),Ye=it.convert(T.type),Et;T.isData3DTexture?(Ht.setTexture3D(T,0),Et=F.TEXTURE_3D):T.isDataArrayTexture||T.isCompressedArrayTexture?(Ht.setTexture2DArray(T,0),Et=F.TEXTURE_2D_ARRAY):(Ht.setTexture2D(T,0),Et=F.TEXTURE_2D),ot.activeTexture(F.TEXTURE0),ot.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,T.flipY),ot.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),ot.pixelStorei(F.UNPACK_ALIGNMENT,T.unpackAlignment);let qe=ot.getParameter(F.UNPACK_ROW_LENGTH),oe=ot.getParameter(F.UNPACK_IMAGE_HEIGHT),Ni=ot.getParameter(F.UNPACK_SKIP_PIXELS),Ve=ot.getParameter(F.UNPACK_SKIP_ROWS),go=ot.getParameter(F.UNPACK_SKIP_IMAGES);ot.pixelStorei(F.UNPACK_ROW_LENGTH,de.width),ot.pixelStorei(F.UNPACK_IMAGE_HEIGHT,de.height),ot.pixelStorei(F.UNPACK_SKIP_PIXELS,_t),ot.pixelStorei(F.UNPACK_SKIP_ROWS,Rt),ot.pixelStorei(F.UNPACK_SKIP_IMAGES,jt);let xi=I.isDataArrayTexture||I.isData3DTexture,ki=T.isDataArrayTexture||T.isData3DTexture;if(I.isDepthTexture){let ee=Lt.get(I),Ge=Lt.get(T),Qn=Lt.get(ee.__renderTarget),pe=Lt.get(Ge.__renderTarget);ot.bindFramebuffer(F.READ_FRAMEBUFFER,Qn.__webglFramebuffer),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Pe=0;Pe<gt;Pe++)xi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(I).__webglTexture,N,jt+Pe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(T).__webglTexture,ct,be+Pe)),F.blitFramebuffer(_t,Rt,_t+Mt,Rt+lt,It,Wt,It+Mt,Wt+lt,F.DEPTH_BUFFER_BIT,F.NEAREST);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(N!==0||I.isRenderTargetTexture||Lt.has(I)){let ee=Lt.get(I),Ge=Lt.get(T);ot.bindFramebuffer(F.READ_FRAMEBUFFER,O),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let Qn=0;Qn<gt;Qn++)xi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ee.__webglTexture,N,jt+Qn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ee.__webglTexture,N),ki?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.__webglTexture,ct,be+Qn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ge.__webglTexture,ct),N!==0?F.blitFramebuffer(_t,Rt,_t+Mt,Rt+lt,It,Wt,It+Mt,Wt+lt,F.COLOR_BUFFER_BIT,F.NEAREST):ki?F.copyTexSubImage3D(Et,ct,It,Wt,be+Qn,_t,Rt,Mt,lt):F.copyTexSubImage2D(Et,ct,It,Wt,_t,Rt,Mt,lt);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ki?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(Et,ct,It,Wt,be,Mt,lt,gt,ue,Ye,de.data):T.isCompressedArrayTexture?F.compressedTexSubImage3D(Et,ct,It,Wt,be,de.width,de.height,gt,ue,de.data):F.texSubImage3D(Et,ct,It,Wt,be,Mt,lt,gt,ue,Ye,de):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ct,It,Wt,Mt,lt,ue,Ye,de.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ct,It,Wt,de.width,de.height,ue,de.data):F.texSubImage2D(F.TEXTURE_2D,ct,It,Wt,Mt,lt,ue,Ye,de);ot.pixelStorei(F.UNPACK_ROW_LENGTH,qe),ot.pixelStorei(F.UNPACK_IMAGE_HEIGHT,oe),ot.pixelStorei(F.UNPACK_SKIP_PIXELS,Ni),ot.pixelStorei(F.UNPACK_SKIP_ROWS,Ve),ot.pixelStorei(F.UNPACK_SKIP_IMAGES,go),ct===0&&T.generateMipmaps===!0&&T.mipmapsAutoUpdate===!0&&F.generateMipmap(Et),ot.unbindTexture()},this.initRenderTarget=function(I){Lt.get(I).__webglFramebuffer===void 0&&Ht.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ht.setTextureCube(I,0):I.isData3DTexture?Ht.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ht.setTexture2DArray(I,0):Ht.setTexture2D(I,0),ot.unbindTexture()},this.resetState=function(){q=0,J=0,j=null,ot.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};function Bh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new _e;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=$u(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let B=0;B<o[h].length;++B)d.push(o[h][B][f]);let m=$u(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function $u(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?sn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ee(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){let B=h.getComponent(f,m);a.setComponent(f+u,m,B)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Rw=new Float64Array(1),dM=new Int32Array(Rw.buffer);var ao=new R;function bn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ao.copy(t),ao[n]=0,ao.normalize();let l=.5*o/(o+a),h=1-ao.angleTo(i)/c;return Math.sign(ao[e])===1?h*l:a/(o+a)+l+l*(1-h)}var bc=class i extends an{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new R,l=new R,h=new R(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,B=new R,p=.5/o;for(let g=0,w=0;g<u.length;g+=3,w+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/m)){case 0:B.set(1,0,0),d[w+0]=bn(B,l,"z","y",r,n),d[w+1]=1-bn(B,l,"y","z",r,e);break;case 1:B.set(-1,0,0),d[w+0]=1-bn(B,l,"z","y",r,n),d[w+1]=1-bn(B,l,"y","z",r,e);break;case 2:B.set(0,1,0),d[w+0]=1-bn(B,l,"x","z",r,t),d[w+1]=bn(B,l,"z","x",r,n);break;case 3:B.set(0,-1,0),d[w+0]=1-bn(B,l,"x","z",r,t),d[w+1]=1-bn(B,l,"z","x",r,n);break;case 4:B.set(0,0,1),d[w+0]=1-bn(B,l,"x","y",r,t),d[w+1]=1-bn(B,l,"y","x",r,e);break;case 5:B.set(0,0,-1),d[w+0]=bn(B,l,"x","y",r,t),d[w+1]=1-bn(B,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Sc=new vt,x={s:(i,t=12)=>new On(i,t+(t>7?4:2),t>7?t:t-1),c:(i,t,e,n=14)=>new Je(i,t,e,n),b:(i,t,e,n=.06)=>new bc(i,t,e,1,Math.min(n,i/2.01,t/2.01,e/2.01)),k:(i,t,e=10)=>new Fr(i,t,5,e),n:(i,t,e=10)=>new ji(i,t,e),t:(i,t,e=18)=>new $i(i,t,8,e)};function St(i){return Bh(i.map(([t,e,n=[0,0,0],s=[0,0,0],r=[1,1,1]])=>{let o=t.clone();o.index&&(o=o.toNonIndexed()),o.applyMatrix4(new ne().compose(new R(...n),new on().setFromEuler(new pn(...s)),new R(...r)));for(let l of Object.keys(o.attributes))l!=="position"&&l!=="normal"&&o.deleteAttribute(l);let a=o.attributes.position.count,c=new Float32Array(a*3);Sc.set(e);for(let l=0;l<a;l++)c[l*3]=Sc.r,c[l*3+1]=Sc.g,c[l*3+2]=Sc.b;return o.setAttribute("color",new Ee(c,3)),o}))}function co(i={}){let t=new ln({vertexColors:!0,roughness:.72,metalness:0,...i});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float rim=pow(1.-saturate(dot(normalize(vViewPosition),normal)),2.6);outgoingLight+=diffuseColor.rgb*rim*.55+vec3(.9,.95,1.)*rim*.07;
#include <opaque_fragment>`)},t}var Tc=2299925;var js=(i,t,e,n=.06)=>[-1,1].flatMap(s=>[[new On(n,6,4),Tc,[i*s,t,e]],[new Nr(n*.42),16777215,[i*s+n*.3,t+n*.4,e+n*.8]]]),$s={duck:St([[x.s(.36,6),16766266,[0,.4,0],[0,0,0],[1,.92,1.12]],[x.s(.26,6),16768341,[0,.88,.08]],[x.b(.2,.07,.2,.03),16747039,[0,.84,.36]],[x.n(.12,.26,7),16763167,[0,.56,-.44],[-1,0,0]],[x.n(.05,.14,5),16763167,[0,1.16,.02],[-.3,0,0]],[x.s(.16,6),16763428,[.34,.42,0],[0,0,0],[.5,.8,1.3]],[x.s(.16,6),16763428,[-.34,.42,0],[0,0,0],[.5,.8,1.3]],...js(.13,.94,.29,.045)]),pig:St([[x.k(.31,.24,8),16752562,[0,.5,0]],[x.s(.31,6),16756928,[0,.98,.04]],[x.c(.12,.13,.12,10),16744344,[0,.94,.34],[Math.PI/2,0,0]],[x.n(.11,.18,5),16747170,[.2,1.25,.02],[.2,0,-.35]],[x.n(.11,.18,5),16747170,[-.2,1.25,.02],[.2,0,.35]],[x.b(.52,.3,.5,.12),5080793,[0,.36,0]],...js(.13,1.04,.29,.045)]),frog:St([[x.s(.36,6),7263066,[0,.42,0],[0,0,0],[1,1,.95]],[x.s(.34,6),8314985,[0,.88,.04],[0,0,0],[1.12,.82,1]],[x.s(.25,6),15333304,[0,.4,.16],[0,0,0],[1,1,.85]],...[-1,1].flatMap(i=>[[x.s(.12,6),8314985,[.2*i,1.14,.08]],[x.s(.085,6),16777215,[.2*i,1.17,.14]],[x.s(.045,6),Tc,[.2*i,1.18,.215]]]),[x.b(.34,.03,.04,.01),3112234,[0,.82,.38]]]),bunny:St([[x.s(.34,6),16249322,[0,.4,0],[0,0,0],[1,1,.95]],[x.s(.3,6),16777215,[0,.88,.05]],...[-1,1].flatMap(i=>[[x.k(.075,.32,6),16777215,[.13*i,1.34,-.02],[0,0,-.14*i]],[x.k(.035,.24,5),16757700,[.13*i,1.34,.05],[0,0,-.14*i]]]),[x.s(.045,5),16748453,[0,.86,.35]],[x.b(.5,.28,.48,.12),16751706,[0,.34,.01]],...js(.12,.94,.29,.045)]),penguin:St([[x.k(.33,.3,8),4017274,[0,.56,0]],[x.s(.29,6),16777215,[0,.5,.12],[0,0,0],[.95,1.2,.8]],[x.s(.24,6),16777215,[0,.94,.13],[0,0,0],[1.05,.8,.75]],[x.n(.08,.2,6),16753966,[0,.92,.38],[Math.PI/2,0,0]],[x.t(.28,.07,12),16735610,[0,.75,.02],[Math.PI/2,0,0]],[x.b(.44,.08,.34,.03),16753966,[0,.05,.1]],...js(.12,1.02,.28,.042)]),cat:St([[x.s(.34,6),15770714,[0,.4,0]],[x.s(.31,6),16167531,[0,.9,.04],[0,0,0],[1.1,.92,1]],[x.s(.15,6),16773598,[0,.82,.26],[0,0,0],[1.2,.7,.7]],...[-1,1].map(i=>[x.n(.11,.22,4),15044418,[.2*i,1.2,.02],[0,.7,-.2*i]]),[x.k(.06,.3,6),15044418,[.22,.5,-.36],[-.7,0,-.4]],[x.b(.5,.26,.48,.12),5618058,[0,.34,0]],...js(.13,.96,.28,.045)]),bear:St([[x.k(.34,.26,8),12159578,[0,.52,0]],[x.s(.33,6),13212264,[0,1.02,.02],[0,0,0],[1.06,.95,1]],[x.s(.16,6),15916216,[0,.94,.26],[0,0,0],[1.1,.8,.8]],[x.s(.05,6),Tc,[0,.99,.4]],[x.s(.11,6),11040840,[.24,1.3,0]],[x.s(.11,6),11040840,[-.24,1.3,0]],[x.t(.27,.08,14),15026253,[0,.78,.02],[Math.PI/2,0,0]],...js(.13,1.08,.3,.042)])},tf=St([[x.s(.29,10),16742954,[0,.98,.06],[0,0,0],[1,.72,1]],[x.c(.36,.36,.05,16),16742954,[0,.97,.1]],[x.b(.08,.1,.5,.03),16777215,[0,1.17,.06]]]),_c=i=>St([[x.c(.28,.26,.38,11),i.col,[0,.19,0]],[new Je(.285,.285,.13,11,1,!0),16774884,[0,.19,0]],[x.c(.255,.255,.1,11),16777215,[0,.43,0]],[new Ur(.19,10).rotateX(-Math.PI/2),i.col,[0,.484,0]]]),zn=(i,t,e)=>new an(i,t,e),ef=St([[zn(.5,.07,.28),4177754,[0,.035,0]],[zn(.12,.078,.285),15398876,[0,.036,0]],[zn(.1,.076,.1),2788419,[.16,.037,0]],[zn(.1,.076,.1),2788419,[-.16,.037,0]]]),nf=St([...[-1,0,1].map(i=>[x.b(.84,1.5,.2,.05),[14674677,15660539,13885935][i+1],[i*.86,.75,0]]),[x.b(2.66,.16,.27,.05),14256714,[0,.34,0]],[x.b(2.66,.16,.27,.05),14256714,[0,1.16,0]],...[-1.1,-.35,.35,1.1].flatMap(i=>[.34,1.16].map(t=>[x.s(.05,6),16769192,[i,t,.14]]))]),sf=St([[x.b(.42,1.75,.5,.1),11187396,[0,.87,0]],[x.b(.52,.2,.6,.07),13226718,[0,1.76,0]],[x.b(.54,.22,.62,.07),9411245,[0,.11,0]]]),CM=St([[x.c(.17,.19,1,7),13208142,[0,.5,0]],[x.c(.15,.17,.06,7),15778953,[0,1.02,0]]]),rf=St([[x.c(.14,.2,.6,8),10117688,[0,.3,0]],[x.n(.95,1.05,9),4169562,[0,.98,0]],[x.n(.76,.95,9),5223272,[0,1.52,0]],[x.n(.52,.8,9),6736252,[0,2.04,0]]]),of=St([[x.s(.5,8),5617002,[0,.3,0],[0,0,0],[1,.75,1]],[x.s(.36,8),6867322,[.38,.24,.12]],[x.s(.05,5),16740239,[.1,.66,.2]],[x.s(.05,5),16767050,[-.22,.55,.26]],[x.s(.05,5),16777215,[.42,.56,.3]]]),xM=St([[new Js(.6,0),12042188,[0,.28,0],[.3,.4,0],[1,.7,.9]],[new Js(.34,0),10463416,[.6,.16,.2],[.2,1,.3]]]),af=(i,t)=>St([[x.b(2.6,2.1,2.4,.12),i,[0,1.05,0]],[x.c(.02,1.95,1.5,4),t,[0,2.8,0],[0,Math.PI/4,0]],[x.b(.6,1.1,.1,.05),9067066,[.1,.55,1.2]],[x.b(.55,.55,.1,.05),12577023,[-.75,1.35,1.2]],[x.b(.55,.55,.1,.05),12577023,[.85,1.35,1.2]],[x.b(.36,.9,.36,.05),15259848,[.8,3,-.2]]]),cf=St([[x.b(.95,.8,.95,.06),12155199,[0,.4,0]],[x.b(1,.14,1,.04),14262374,[0,.1,0]],[x.b(1,.14,1,.04),14262374,[0,.72,0]],[x.b(.14,.8,1,.04),14262374,[.42,.4,0]],[x.b(.14,.8,1,.04),14262374,[-.42,.4,0]]]),le=Math.PI,as=(i,t,e)=>Array.from({length:i},(n,s)=>{let r=s/i*le*2;return e(Math.cos(r)*t,Math.sin(r)*t,r,s)}),Fi=(i,t=32)=>new Gr(i.map(([e,n])=>new bt(e,n)),t),Lc=14081770,Fw=14715468,lf=16761911,Uw=[12155199,6256824,16249855],tr=[Fw,Lc,lf],lo=3358815;function Pc(i,t){let e=[],n=[],s=tr[i];i===0?(e.push([Fi([[0,.3],[1.2,.3],[1.24,.27],[1.24,0]]),9067060],...as(18,1.27,(o,a,c,l)=>[x.b(.12,.36,.43,.04),l%2?13208142:12155456,[o,.18,a],[0,-c,0]])),n.push([x.t(1.34,.045,40),s,[0,.27,0],[le/2,0,0]],[x.t(1.34,.045,40),s,[0,.09,0],[le/2,0,0]])):(e.push([Fi([[0,.42],[1.16,.42],[1.22,.36],[1.22,.26],[1.38,.22],[1.44,.16],[1.44,0]]),Uw[i]],[x.c(1.18,1.18,.02,32),t,[0,.43,0]]),n.push([x.t(1.41,.055,44),s,[0,.2,0],[le/2,0,0]],[x.t(1.2,.05,44),s,[0,.42,0],[le/2,0,0]],...as(12,1.3,(o,a)=>[x.s(.05,6),s,[o,.27,a]])));let r=i?.62:.5;return e.push([x.b(.62,.5,.34,.08),i===2?t:i?lo:9067060,[.62,r,1.16],[-.25,.42,0]],[x.b(.34,.24,.05,.03),i?9434111:16180936,[.64,r+.07,1.35],[-.25,.42,0]]),n.push([x.c(.03,.03,.34,8),s,[.98,r+.22,1.05],[0,0,-.5]],[x.s(.075,10),16731486,[1.06,r+.38,1.05]]),i&&e.push([x.s(.04,8),7208847,[.52,r-.1,1.4]],[x.s(.04,8),16767050,[.65,r-.1,1.36]],[x.s(.04,8),16735598,[.78,r-.1,1.29]]),i===2&&e.push(...as(16,1.43,(o,a,c,l)=>[x.s(.06,7),l%2?16774856:16777215,[o,.31,a]])),{a:e,b:n}}var ho=i=>({a:St(i.a),b:St(i.b)}),hf=(i,t)=>{let{a:e,b:n}=Pc(i,t.lite),s=tr[i];return n.push([Fi([[1.12,.44],[1.17,.5],[1.12,.6],[1.02,.62]]),s],[Fi([[0,2.72],[.2,2.7],[.3,2.6],[.34,2.46],[.5,2.4],[.52,2.32],[.36,2.3]]),s]),i||(e.push([x.t(.36,.06,20),13208142,[-1.25,1.35,.3],[0,le/2,0]],...[0,1,2].map(r=>[x.b(.05,.68,.06,.02),13208142,[-1.25,1.35,.3],[r*1.047,0,0]]),[x.s(.14,10),13208142,[0,2.8,0]]),n.push([x.c(.05,.05,.4,8),s,[-1.05,1.35,.3],[0,0,le/2]],...[0,1,2,3].map(r=>[new $i(1.1,.035,6,18,le*.8),s,[0,1.42,0],[0,r*le/2,.3]]))),i&&(n.push(...as(6,0,(r,o,a)=>[new $i(1.13,.05,8,22,le*.62),s,[0,1.38,0],[0,a,-.24]]),[x.t(1.13,.06,40),s,[0,1.42,0],[le/2,0,0]]),e.push([x.k(.3,.72,14),i>1?t.col:8361940,[-1.28,1.02,-.62]],[x.c(.13,.13,.05,16),16777215,[.16,2.22,.5],[1.1,0,0]]),n.push([x.t(.31,.035,20),s,[-1.28,.8,-.62],[le/2,0,0]],[x.t(.31,.035,20),s,[-1.28,1.24,-.62],[le/2,0,0]],[x.k(.07,.7,8),s,[-.85,1.85,-.42],[0,.6,1]],[x.t(.14,.035,16),s,[.16,2.22,.52],[-.45,0,0]],[x.b(.02,.1,.02,.005),16731486,[.18,2.25,.55],[-.45,0,-.6]])),i>1&&(e.push([x.k(.3,.72,14),t.col,[.35,1.02,-1.36]],[x.s(.2,12),t.col,[0,3.02,0]]),n.push([x.t(.31,.035,20),s,[.35,.8,-1.36],[le/2,0,0]],[x.t(.31,.035,20),s,[.35,1.24,-1.36],[le/2,0,0]],[x.k(.07,.7,8),s,[.22,1.85,-.9],[1,0,0]],...as(6,.27,(r,o,a)=>[x.n(.075,.32,6),s,[r,2.86,o],[Math.sin(a)*.3,0,-Math.cos(a)*.3]]),[x.t(.28,.06,22),s,[0,2.72,0],[le/2,0,0]])),ho({a:e,b:n})},Af=(i,t)=>{let{a:e,b:n}=Pc(i,16761994),s=tr[i],r=i===1?14673909:i?16775920:14258e3;return e.push([Fi([[.5,.4],[.42,.62],[.5,.8]]),i?lo:10117688]),(i===1?n:e).push([Fi([[.45,.8],[.74,.88],[1.02,1.15],[1.16,1.55],[1.18,1.82],[1.1,1.84],[1.06,1.6],[.7,1.2]]),r]),n.push([x.t(1.15,.075,40),s,[0,1.84,0],[le/2,0,0]],[x.t(.98,.045,36),s,[0,1.12,0],[le/2,0,0]]),e.push([x.b(.34,1.95,.4,.14),i===2?16751178:i?6256824:10117688,[-1.24,1.35,0]],[x.b(1.62,.36,.46,.16),i===2?16751178:i?6256824:12155456,[-.52,2.44,0]]),n.push([Fi([[0,.3],[.18,.28],[.27,.16],[.27,-.12],[.16,-.2]]).translate(0,2.52,0),s],[x.b(.38,.08,.44,.03),s,[-1.24,.82,0]],[x.b(.38,.08,.44,.03),s,[-1.24,1.9,0]]),i&&(e.push([x.c(.34,.2,.5,16),16777215,[1.02,2.32,-.35],[0,0,-.45]],[x.b(.3,.3,.04,.06),9434111,[-.62,2.46,.24]]),n.push([x.t(.34,.04,20),s,[1.13,2.53,-.35],[le/2,.45,0]],[x.k(.06,.5,8),s,[.62,2.5,-.2],[0,0,1.2]])),i>1&&(e.push([x.s(.26,12),16735610,[0,3.05,0]],[x.k(.04,.16,6),5748842,[.04,3.36,0],[0,0,-.3]],[x.s(.09,8),5748842,[.15,3.38,0],[0,0,0],[1.5,.4,.8]]),n.push([Fi([[.12,2.78],[.32,2.84],[.34,2.9],[.2,2.88]]),s],...as(8,1.17,(o,a)=>[x.s(.07,8),s,[o,1.6,a]]))),{...ho({a:e,b:n}),move:St([[x.c(.07,.07,1.2,10),i?Lc:13208142,[0,1.85,0]],...[0,1,2].map(o=>[x.b(.8,.34,.08,.03),i>1?lf:16777215,[Math.cos(o*2.09)*.44,1.45,-Math.sin(o*2.09)*.44],[.25,o*2.09,0]])])}},uf=(i,t)=>{let{a:e,b:n}=Pc(i,12121576),s=tr[i],r=i>1?16187388:i?4176036:13208142;return e.push([x.b(2.1,.56,1.36,.16),r,[0,.74,0]],[x.b(2.1,.34,1.36,.14),r,[0,2.42,0]],[x.b(1.9,.1,1.2,.04),i?lo:9067060,[0,1.04,0]]),n.push([x.b(2.16,.07,1.42,.03),s,[0,.98,0]],[x.b(2.16,.07,1.42,.03),s,[0,2.24,0]],...[-1,1].flatMap(o=>[-1,1].map(a=>[x.c(.055,.055,1.3,8),s,[o*.95,1.6,a*.58]]))),e.push([x.c(.22,.22,.06,20),16777215,[.62,.76,.69],[le/2,0,0]]),n.push([x.t(.22,.035,20),s,[.62,.76,.71]],[x.b(.03,.17,.03,.01),16731486,[.66,.81,.74],[0,0,-.6]],[x.k(.08,.5,8),s,[-.72,2.85,-.2]],[x.t(.24,.075,14,le),s,[-.48,3.12,-.2]]),i||e.push([x.c(.2,.14,.18,12),16180936,[.5,2.68,-.1]]),i&&(e.push([x.k(.24,.5,12),i>1?3529920:10466536,[.5,2.9,-.15],[0,0,le/2]],[x.b(.7,.22,.05,.05),9434111,[-.42,.78,.69]]),n.push([x.t(.245,.03,16),s,[.32,2.9,-.15],[0,le/2,0]],[x.t(.245,.03,16),s,[.7,2.9,-.15],[0,le/2,0]])),i>1&&(e.push([x.c(.2,.2,.62,16),3529920,[-.1,3.1,.25]],[x.c(.09,.2,.22,16),11075568,[-.1,3.52,.25]],[x.c(.205,.205,.24,16),16748453,[-.1,3.1,.25]]),n.push([x.c(.11,.11,.1,12),s,[-.1,3.67,.25]],...[-.85,-.5,.5,.85].map(o=>[x.s(.07,8),s,[o,2.44,.7]]))),{...ho({a:e,b:n}),move:St([[x.t(.36,.1,22),s,[0,0,0]],[x.c(.1,.1,.16,12),s,[0,0,0],[le/2,0,0]],...[0,1].map(o=>[x.b(.66,.08,.08,.02),s,[0,0,0],[0,0,o*le/2]]),...as(8,.47,(o,a,c)=>[x.b(.15,.15,.15,.03),s,[o,a,0],[0,0,c]])])}},ff=(i,t)=>{let{a:e,b:n}=Pc(i,16762070),s=tr[i],r=i>1?16777215:i?15761316:13208142,o=i>1?16740248:i?14178950:11037242;return e.push([x.b(2.2,.52,1.56,.14),r,[0,.72,0]],[x.b(1.5,.06,1.2,.03),i?lo:9067060,[0,1,0]],[x.b(.36,2.1,.56,.14),o,[-1,1.75,0]],[x.b(.36,2.1,.56,.14),o,[1,1.75,0]],[x.b(2.56,.5,.92,.2),o,[0,2.86,0]]),n.push([x.b(2.26,.07,1.62,.03),s,[0,.94,0]],...[-1,1].map(a=>[x.b(.42,.08,.62,.03),s,[a,2.5,0]]),...[-1,1].map(a=>[x.c(.05,.05,1.5,8),Lc,[a*.72,1.8,.1]]),...[-.9,-.3,.3,.9].map(a=>[x.s(.055,7),s,[a,2.86,.47]])),i&&(e.push([x.b(.9,.24,.05,.05),9434111,[0,2.86,.47]]),n.push([x.c(.13,.13,.5,12),s,[-.8,3.3,-.15]],[x.c(.19,.13,.14,12),s,[-.8,3.6,-.15]])),(i>1||!i)&&e.push([x.t(.33,.12,16),i?16765503:16748453,[.34,3.3,0],[0,0,.5],[1.1,.8,1]],[x.t(.33,.12,16),i?16765503:16748453,[-.34,3.3,0],[0,0,-.5],[1.1,.8,1]],[x.s(.18,10),i?16769658:16740248,[0,3.25,.06]]),i>1&&e.push(...[-.8,-.4,0,.4,.8].map(a=>[x.s(.09,8),16777215,[a,3.12,.4]])),{...ho({a:e,b:n}),move:St([[x.c(.13,.13,1,14),Lc,[0,.75,0]],[x.b(1.4,.3,1.16,.1),i>1?16774096:8031152,[0,.2,0]],[x.b(1.44,.12,.3,.03),s,[0,.2,0]]])}},df=(i,t)=>{let e=[],n=[],s=tr[i],r=[13208142,16249060,16777215][i],o=[2.72,2.9,3][i];e.push([x.b(1.06,.16,2.86,.07),i?16777215:16769460,[0,1.04,0]],[x.b(.84,.96,2.62,.1),r,[0,.5,0]],...[-1,-.5,0,.5,1].map(l=>[x.b(.88,.7,.2,.05),i?t.col:14723176,[.02,.5,l]]),[x.b(.44,.34,.44,.08),lo,[.05,1.28,1.02]],[x.b(.06,.32,.4,.05),10479871,[.2,1.55,1.02],[0,0,-.3]]),n.push(...[-1,1].flatMap(l=>[[x.c(.06,.06,o-1.1,10),i?s:16053492,[-.44,1.1+(o-1.1)/2,l*1.3]],[x.s(.09,8),s,[-.44,1.14,l*1.3]]]),[x.b(1.1,.06,2.92,.03),s,[0,.95,0]]);let a=i?8:6,c=3/a;for(let l=0;l<a;l++){let h=-1.5+c*(l+.5),u=l%2?16777215:t.col;e.push([x.b(1.62,.1,c,.03),u,[.05,o+.06,h],[0,0,.28]],[x.c(c/2,c/2,.06,14),u,[-.74,o-.19,h],[0,0,le/2]])}return n.push([x.c(.05,.05,3.06,10),s,[.83,o+.29,0],[le/2,0,0]]),i&&(e.push([x.b(.12,.62,1.9,.1),t.deep,[.3,o+.72,0],[0,0,.06]],[x.b(.05,.42,1.6,.06),16774880,[.23,o+.72,0],[0,0,.06]],...[-.5,0,.5].map(l=>[x.c(.13,.13,.26,12),t.col,[.18,o+.72,l]]),...[-1,1].map(l=>[x.s(.15,10),16773288,[-.62,o-.52,l*1.2]])),n.push(...[-1,1].map(l=>[x.c(.13,.07,.1,10),s,[-.62,o-.36,l*1.2]]))),i>1&&(e.push([x.c(.5,.47,.82,22),t.col,[.1,o+1.62,0]],[new Je(.51,.51,.28,22,1,!0),16774884,[.1,o+1.62,0]],[x.c(.2,.2,.04,14),t.lite,[.1,o+2.16,0]],...[-1.2,-.7,.7,1.2].map(l=>[x.s(.09,8),16774856,[-.3,o+.42,l]])),n.push([x.c(.46,.46,.12,22),s,[.1,o+2.08,0]],[x.t(.49,.05,24),s,[.1,o+1.24,0],[le/2,0,0]],[x.c(.3,.42,.2,18),s,[.1,o+1.12,0]],[x.b(1.02,.12,.1,.04),s,[0,.12,1.32]],[x.b(1.02,.12,.1,.04),s,[0,.12,-1.32]])),ho({a:e,b:n})};function pf(i){let t=[];for(let e=1;e<i.length;e++){let[n,s]=i[e-1],[r,o]=i[e],a=Math.hypot(r-n,o-s),c=Math.atan2(r-n,o-s),l=(n+r)/2,h=(s+o)/2,u=Math.cos(c),f=-Math.sin(c);t.push([x.b(.98,.12,a+.5,.05),4148073,[l,.07,h],[0,c,0]]);for(let d of[-1,1]){t.push([x.b(.1,.2,Math.max(.2,a-.7),.04),16757560,[l+u*.47*d,.2,h+f*.47*d],[0,c,0]]);for(let m=.9;m<a-.4;m+=1.6)t.push([x.b(.16,.3,.16,.05),6256824,[n+(r-n)*m/a+u*.5*d,.15,s+(o-s)*m/a+f*.5*d]])}}return St(t)}var gf=St([[x.c(.2,.2,2.1,12),7309001,[1.9,.75,0],[0,0,Math.PI/2]],[x.t(.24,.07,14),14256714,[1.3,.75,0],[0,Math.PI/2,0]],[x.c(.2,.2,1.4,12),7309001,[2.9,1.35,0]],[x.s(.24,10),7309001,[2.9,.75,0]],[x.s(.24,10),7309001,[2.9,2.02,0]],[x.c(.2,.2,1.5,12),7309001,[3.6,2.02,0],[0,0,Math.PI/2]],[x.s(.24,10),7309001,[4.35,2.02,0]],[x.c(.2,.26,1.3,12),7309001,[4.35,1.3,0]]]),mf=St([[zn(.7,.1,.24),5595775,[0,.05,0]],[zn(.08,.14,.26),10466525,[.36,.07,0]],[zn(.08,.14,.26),10466525,[-.36,.07,0]]]),wf=(i,t)=>i===0?_c(t[0]):i===1?_c(t[1]):i===3?_c(t[2]):i===5?_c(t[3]):St(i===2?[[x.c(.27,.25,.2,11),t[1].col,[0,.1,0]],[x.c(.28,.27,.2,11),t[0].col,[0,.29,0]],[new Je(.285,.285,.05,11,1,!0),16777215,[0,.2,0]],[x.c(.24,.28,.07,11),16767050,[0,.43,0]],[x.s(.07,6),16731501,[0,.48,0]]]:i===4?[[x.c(.22,.22,.34,10),3529920,[0,.17,0]],[x.c(.09,.22,.12,10),10483174,[0,.4,0]],[new Je(.225,.225,.14,10,1,!0),16748453,[0,.17,0]],[x.c(.1,.1,.07,8),16767050,[0,.47,0]]]:[[zn(.56,.36,.56),16735626,[0,.18,0]],[zn(.6,.1,.6),16746152,[0,.4,0]],[zn(.12,.47,.61),16769658,[0,.235,0]],[zn(.61,.47,.12),16769658,[0,.235,0]],[x.t(.09,.035,8),16767050,[.08,.5,0],[0,0,.5]],[x.t(.09,.035,8),16767050,[-.08,.5,0],[0,0,-.5]]]),Bf=St([[x.b(2.2,1.7,1.9,.3),4165616,[-2.3,1.45,0]],[x.b(.2,.75,1.6,.06),13496319,[-3.36,1.75,0]],[x.b(1,.6,1.96,.05),13496319,[-2.5,1.8,0]],[x.b(4.4,.3,2.1,.08),5991052,[.9,.75,0]],[x.b(4.3,.5,.12,.04),16761466,[.95,1.12,1]],[x.b(4.3,.5,.12,.04),16761466,[.95,1.12,-1]],[x.b(.12,.5,2,.04),16761466,[3.05,1.12,0]],[x.b(.3,.3,1.7,.08),16777215,[-3.35,.75,0]],...[-1,1].flatMap(i=>[-2.3,.2,2.1].map(t=>[x.c(.46,.46,.34,16),2830404,[t,.46,.95*i],[Math.PI/2,0,0]])),...[-1,1].flatMap(i=>[-2.3,.2,2.1].map(t=>[x.c(.2,.2,.38,10),15330805,[t,.46,.95*i],[Math.PI/2,0,0]])),...[-1,1].map(i=>[x.s(.15,8),16769658,[-3.42,1.05,.62*i]])]),Cf=St([[x.t(1.5,.13,26),12155199,[0,0,.32]],[x.t(1.5,.13,26),12155199,[0,0,-.32]],[x.c(.22,.22,.95,12),16764746,[0,0,0],[Math.PI/2,0,0]],...[0,1,2,3,4,5,6,7].flatMap(i=>[[x.b(.5,.1,.8,.03),14723176,[Math.cos(i*.785)*1.55,Math.sin(i*.785)*1.55,0],[0,0,i*.785]],[x.b(1.4,.1,.1,.03),13800789,[Math.cos(i*.785)*.75,Math.sin(i*.785)*.75,.32],[0,0,i*.785]]])]),xf=St([[x.b(.3,1.9,.3,.06),9411245,[0,.95,.62]],[x.b(.3,1.9,.3,.06),9411245,[0,.95,-.62]],[x.b(1.1,.8,1,.12),5210080,[-1.7,.4,0]],[x.b(.9,.3,.1,.04),16769658,[-1.7,.5,.52]],[x.b(.12,.3,.12,.02),16767050,[-1.7,.95,0],[0,0,.5]]]),Mf=St([[x.b(.95,.95,.85,.12),4172386,[0,.5,0]],[x.b(.8,.8,.1,.08),5752443,[0,.5,.41]],[x.t(.17,.045,12),16769658,[0,.52,.48]],[x.b(.5,.06,.1,.02),2055221,[0,.99,0]],[x.b(1.02,.1,.92,.04),3115598,[0,.05,0]]]),Ef=St([[x.b(3.6,.26,2.6,.08),14262374,[0,.13,0]],[x.b(.8,.16,2,.06),16777215,[0,.6,.1]],[x.b(.8,.16,.9,.06),16748453,[0,.92,-.98],[.95,0,0]],[x.b(.82,.06,.3,.02),16748453,[0,.7,.5]],...[[-.34,.9],[.34,.9],[-.34,-.7],[.34,-.7]].map(([i,t])=>[x.b(.09,.4,.09,.02),12155199,[i,.4,t]]),[x.c(.06,.06,3.3,8),16053492,[-1.65,1.8,-1.1]],...[0,1,2,3,4,5,6,7].map(i=>[new ji(1.75,.75,3,1,!0,i*.785,.785),i%2?16777215:16735610,[-1.65,3.5,-1.1]]),[x.s(.12,8),16764746,[-1.65,3.95,-1.1]],[x.c(.3,.24,.5,12),12155199,[1.05,.5,.1]],[x.c(.14,.11,.34,10),16755487,[1.05,.92,.1]],[x.c(.02,.02,.3,6),16731501,[1.1,1.14,.1],[0,0,-.3]]]),MM=St([[x.b(.27,.17,.08,.05),1315872,[.175,.24,.42]],[x.b(.27,.17,.08,.05),1315872,[-.175,.24,.42]],[x.b(.7,.05,.06,.02),1315872,[0,.3,.41]]]),vf=St([[x.b(.1,.62,.1,.03),13621478,[0,.3,0]],[x.t(.13,.055,10),13621478,[0,.68,0]],[x.b(.13,.2,.13,.04),16742954,[0,.06,0]]]),If=St([[x.b(.95,.42,.95,.06),12155199,[0,.21,0]],[x.b(1,.1,1,.03),16765562,[0,.42,0]],[x.n(.24,.5,12),16731501,[.02,1.86,0]],[x.s(.08,6),16769658,[.02,2.12,0]],[new Je(.3,.09,.55,14,1,!0),16765471,[0,1.42,.68],[Math.PI/2,0,0]],[new Je(.29,.08,.54,14,1,!0),16773816,[0,1.42,.67],[Math.PI/2,0,0],[-1,1,1]],[x.t(.3,.035,14),16777215,[0,1.42,.95]]]),Dc=(i,t,e)=>[[x.k(.5,.34,14),i,[0,.72,0]],[x.s(.42,12),e,[0,.66,.2],[0,0,0],[1,1.12,.82]],...[-1,1].flatMap(n=>[[x.k(.15,.3,8),i,[.56*n,.84,.1],[-.5,0,.5*n]],[x.c(.2,.22,.26,12),t,[.24*n,.13,.04]]])],Qc=(i,t,e,n)=>[-1,1].flatMap(s=>[[x.s(n,10),16777215,[i*s,t,e],[0,0,0],[1,1.1,.6]],[x.s(n*.62,8),Tc,[i*s,t,e+n*.42],[0,0,0],[1,1.1,.5]],[x.s(n*.22,6),16777215,[i*s+n*.25,t+n*.3,e+n*.7]]]),yf=[St([...Dc(10326735,8550581,15326709),[x.s(.4,14),10984664,[0,1.42,0]],[x.s(.34,14),12168934,[0,1.26,.3],[0,0,0],[1.2,.8,.85]],[x.s(.045,6),6971292,[.13,1.38,.57]],[x.s(.045,6),6971292,[-.13,1.38,.57]],[x.b(.09,.11,.05,.02),16777215,[.12,1.05,.52]],[x.b(.09,.11,.05,.02),16777215,[-.12,1.05,.52]],[x.s(.1,8),8550581,[.34,1.72,-.04]],[x.s(.1,8),8550581,[-.34,1.72,-.04]],...Qc(.17,1.56,.3,.085),[x.c(.3,.27,.3,18),16777215,[0,1.92,-.06]],...[0,1,2,3,4].map(i=>[x.s(.19,10),16777215,[Math.cos(i*1.257)*.2,2.16,Math.sin(i*1.257)*.2-.06]]),[x.s(.2,10),16777215,[0,2.24,-.06]],[x.b(.62,.6,.1,.05),16777215,[0,.62,.52],[-.06,0,0]],[x.b(.24,.16,.06,.03),16748453,[0,.55,.59]],[x.n(.12,.2,4),16731501,[.12,1,.5],[0,0,1.57]],[x.n(.12,.2,4),16731501,[-.12,1,.5],[0,0,-1.57]]]),St([...Dc(5221986,4035664,15003824),[x.s(.36,14),6077806,[0,1.44,-.02]],[x.b(.5,.2,.72,.09),6077806,[0,1.38,.42]],[x.b(.48,.13,.66,.06),13624992,[0,1.22,.4]],...[-1,1].flatMap(i=>[.2,.38,.56,.7].map(t=>[x.n(.035,.1,5),16777215,[.21*i,1.27,t],[Math.PI,0,0]])),[x.s(.04,6),3111488,[.12,1.49,.74]],[x.s(.04,6),3111488,[-.12,1.49,.74]],...Qc(.17,1.7,.16,.1),...[0,1,2].map(i=>[x.n(.1,.2,4),4035664,[0,1.2-i*.3,-.5],[-1.2,0,0]]),[x.b(.94,.5,.1,.05),14169167,[0,.84,.46],[-.08,0,0]],[x.b(.1,.56,.06,.02),16769658,[0,.82,.54],[-.08,0,0]],[x.c(.36,.3,.16,18),16777215,[0,1.9,-.06]],[x.c(.4,.38,.1,18),14169167,[0,2.02,-.06]],[x.b(.5,.04,.24,.02),2827328,[0,1.84,.24],[.25,0,0]],[x.s(.07,8),16767050,[0,1.93,.27]]]),St([...Dc(9416920,7772356,16751285),[x.s(.42,14),10206178,[0,1.46,0]],...[-1,1].flatMap(i=>[[x.s(.36,12),9416920,[.52*i,1.5,-.06],[0,-.35*i,0],[.85,1.05,.22]],[x.s(.26,12),16760011,[.53*i,1.49,.01],[0,-.35*i,0],[.8,1.05,.18]]]),[x.k(.12,.3,10),10206178,[0,1.2,.46],[-.35,0,0]],[x.k(.1,.22,10),10206178,[0,.93,.62],[-.7,0,0]],[x.s(.11,8),10206178,[0,.86,.76]],...Qc(.18,1.58,.33,.08),...[0,1,2,3,4,5,6].map(i=>[x.s(.06,8),16777215,[Math.sin((i-3)*.4)*.44,1.08-Math.cos((i-3)*.4)*.06,.1+Math.cos((i-3)*.4)*.4]]),[x.c(.5,.5,.06,20),16740248,[0,1.84,-.06],[-.12,0,0]],[x.c(.26,.3,.24,16),16740248,[0,1.96,-.08],[-.12,0,0]],[x.s(.1,8),16769658,[.24,1.94,.16]],[x.s(.08,8),16777215,[.34,1.9,.08]],[x.c(.56,.7,.36,18,1),16746152,[0,.5,0]]]),St([...Dc(15902272,14256683,16769708),...[0,1,2,3,4,5,6,7,8,9,10].map(i=>[x.s(.2,8),i%2?11884074:13198895,[Math.cos(i*.571)*.4,1.44+Math.sin(i*.571)*.38,-.06]]),[x.s(.38,14),16166990,[0,1.44,.06]],[x.s(.2,10),16772556,[0,1.3,.34],[0,0,0],[1.15,.8,.7]],[x.s(.07,8),8010274,[0,1.4,.47],[0,0,0],[1.2,.8,.8]],...Qc(.15,1.54,.35,.08),[x.b(.86,.56,.1,.05),14693450,[0,.82,.46],[-.08,0,0]],...[.98,.82,.66].map(i=>[x.b(.6,.05,.05,.02),16769658,[0,i,.54],[-.08,0,0]]),[x.b(.3,.1,.3,.04),16767050,[.5,1.1,0]],[x.b(.3,.1,.3,.04),16767050,[-.5,1.1,0]],[x.c(.24,.22,.46,16),14693450,[0,2.02,0]],[x.c(.26,.26,.08,16),16767050,[0,1.84,0]],[x.k(.07,.26,8),16777215,[0,2.4,.1]],[x.k(.05,.7,8),15902272,[.5,.5,-.4],[.5,0,-.7]]])],bf=St([[x.c(.07,.09,3.3,8),16777215,[-6.3,1.65,0]],[x.c(.07,.09,3.3,8),16777215,[6.1,1.65,0]],[x.s(.14,8),16764746,[-6.3,3.36,0]],[x.s(.14,8),16764746,[6.1,3.36,0]],...Array.from({length:17},(i,t)=>{let e=(t+.5)/17,n=3.2-Math.sin(e*Math.PI)*.55;return[new ji(.24,.5,3,1),[16735610,16763194,3526068,5941503,16777215][t%5],[-6.3+e*12.4,n-.25,0],[Math.PI,0,0],[1,1,.16]]}),...Array.from({length:12},(i,t)=>{let e=a=>3.2-Math.sin(a*Math.PI)*.55,n=t/12,s=(t+1)/12,r=12.4/12,o=e(s)-e(n);return[new an(Math.hypot(r,o),.035,.035),16777215,[-6.3+(n+s)/2*12.4,(e(n)+e(s))/2,0],[0,0,Math.atan2(o,r)]]})]),EM=St([[x.b(1.7,.36,.66,.08),14256714,[0,.18,0]],[x.b(1.8,.1,.76,.04),16761466,[0,.36,0]],...[-.6,-.2,.2,.6].flatMap((i,t)=>[[x.s(.2,6),5748842,[i,.46,.05]],[x.s(.13,7),[16735610,16767050,16777215,13208319][t],[i,.68,.14]],[x.s(.055,5),16756782,[i,.72,.25]],[x.s(.1,6),[16767050,16777215,16748453,16735610][t],[i+.16,.58,-.14]]])]),Sf=St([[x.c(.16,.22,.24,10),4872838,[0,.12,0]],[x.c(.065,.08,3.1,8),4872838,[0,1.65,0]],[x.c(.3,.12,.16,12),4872838,[0,3.66,0]],[x.c(.12,.16,.1,10),4872838,[0,3.16,0]]]),_f=St([[x.s(2,16),16740235,[0,4.2,0],[0,0,0],[1,1.12,1]],...[0,1,2,3,4,5,6,7].map(i=>[x.s(2.03,14),i%2?16777215:16763194,[Math.sin(i*.785)*.06,4.2,Math.cos(i*.785)*.06],[0,i*.785,0],[.2,1.115,1]]),[x.c(.7,.5,.5,14),16769712,[0,1.95,0]],...[0,1,2,3].map(i=>[x.c(.025,.025,1.3,5),16777215,[Math.cos(i*1.57+.78)*.5,1.35,Math.sin(i*1.57+.78)*.5]]),[x.b(1,.7,1,.12),12155199,[0,.45,0]],[x.b(1.1,.14,1.1,.05),16765562,[0,.8,0]]]),Df=St([[x.b(3,.5,3,.12),9411245,[0,.25,0]],[x.b(2.3,.8,2.3,.12),15659768,[0,.85,0]],[x.b(1.3,.4,.1,.05),16764746,[0,.86,1.17]]]),Qf=St([[x.c(.42,.3,.5,16),16777215,[0,.25,0]],[x.t(.42,.06,20),16769200,[0,.5,0],[Math.PI/2,0,0]],[x.c(.36,.36,.05,16),8016438,[0,.5,0]],[x.c(.06,.07,.5,8),10119748,[0,.75,0]],[x.s(.52,12),6274932,[0,1.25,0]],[x.s(.34,12),7655560,[0,1.85,0]],...[[.36,1.35,.3,16744344],[-.34,1.2,.36,16777215],[.05,1.95,.32,16767050],[-.1,1.5,.47,16744344]].map(([i,t,e,n])=>[x.s(.075,6),n,[i,t,e]])]),Tf=St([[x.b(1.9,.5,.62,.1),16777215,[0,.25,0]],[x.b(2,.1,.72,.04),16769200,[0,.5,0]],...[-.7,-.35,0,.35,.7].flatMap((i,t)=>[[x.s(.25,8),t%2?6274932:7655560,[i,.64,0]],[x.s(.1,7),[16744344,16767050,16777215,16751196,13212415][t],[i+.04,.84,.12]],[x.s(.075,6),[16777215,16744344,16767050,16777215,16744344][t],[i-.12,.78,.17]]])]),Ch=(i,t)=>St([[x.b(i,.78,.36,.08),16774370,[0,.39,0]],[x.b(i,.16,.37,.05),15981760,[0,.1,0]],[x.b(i+.06,.16,.5,.07),t,[0,.82,0]]]),Lf=i=>Bh(i),xh=i=>St([[x.b(.62,1.1,.62,.1),16774370,[0,.55,0]],[x.b(.74,.16,.74,.06),i,[0,1.14,0]],[x.s(.24,12),16766042,[0,1.42,0]]]);var Pf="float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}",er=i=>{let t=new vt(i);return new R(t.r,t.g,t.b)},Rf=`vec3 shade(vec2 p,float T){vec2 q=p*.42+vec2(T*.04,-T*.10);float a=ns(q),b=ns(q*2.3+a*1.6-T*.08),c=ns(q*5.+b*2.+T*.15);float w=a*.55+b*.3+c*.15;vec3 k=mix(deep,mid,smoothstep(.22,.62,w));k=mix(k,lite,smoothstep(.62,.86,w)*.55);
 float e=.12;float dx=ns((p+vec2(e,0.))*1.1+vec2(0.,-T*.25))-ns(p*1.1+vec2(0.,-T*.25)),dz=ns((p+vec2(0.,e))*1.1+vec2(0.,-T*.25))-ns(p*1.1+vec2(0.,-T*.25));vec3 n=normalize(vec3(-dx*3.2,1.,-dz*3.2));float s=pow(max(dot(n,normalize(vec3(-.35,.86,.38))),0.),60.);return k+vec3(1.,.97,.92)*s*.75;}`;function Mh(i){return new gn({uniforms:{T:{value:0},deep:{value:er(i.deep)},mid:{value:er(i.col)},lite:{value:er(i.lite)}},vertexShader:"uniform float T;varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);p.y+=sin(p.x*.8+T*1.3)*.05+sin(p.z*1.1-T*1.6)*.05;w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float T;uniform vec3 deep,mid,lite;varying vec3 w;${Pf}${Rf}void main(){vec3 k=shade(w.xz,T);float f=1.-smoothstep(0.,.5+.25*ns(w.xz*2.+T*.5),${(-8.6-.1).toFixed(2)}-w.z);k=mix(k,mix(lite,vec3(1.),.55),f*.8);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`})}function Ff(i,t){return new gn({transparent:!0,depthWrite:!1,uniforms:{T:{value:0},L:{value:[0,0,0,0,0]},deep:{value:er(i.deep)},mid:{value:er(i.col)},lite:{value:er(i.lite)}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float T;uniform float L[5];uniform vec3 deep,mid,lite;varying vec3 w;${Pf}${Rf}
float gap(float x,float l,vec2 p){if(l<.01)return 9.;vec2 d=(p-vec2(x,${(-8.6-.3).toFixed(2)}))*vec2(1.08,.8);return length(d)-(.7+l*5.6);}
void main(){vec2 p=vec2(w.x-(${t.toFixed(1)}),w.z);vec2 q=p+(vec2(ns(p*1.3+T*.12),ns(p*1.3+7.-T*.1))-.5)*1.5;float d=9.;${Ze.map((e,n)=>`d=min(d,gap(${e.toFixed(1)},L[${n}],q));`).join("")}
if(d>.05)discard;float e=smoothstep(.05,-.10,d);vec3 k=shade(w.xz*1.25+vec2(0.,-T*.7),T*1.5);k=mix(k,lite*1.05,smoothstep(-.34,-.06,d)*.75);gl_FragColor=vec4(k,e);
#include <colorspace_fragment>
}`})}var nr={head:{p:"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",n:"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",i:"AAABAAIAAwAEAAUABQAGAAAAAAAHAAEAAAAGAAcAAQAHAAgABAAJAAUABQAJAAoABQALAAYABQAKAAsABgALAAcABwALAAwACQANAAoACQAOAA0ACgANAAsACwANAA8ACwAPAAwADAAPABAADgARAA0ADgASABEADQARABMADQAUAA8ADQATABQADwAUABUAFAAWABUAEQAXABMAEwAXABQAFAAXABYAGAAZABoAGAAaABsAGwAaABwAGwAcAB0AHQAcAB4AHQAeAB8AHwAeACAAGQAhACIAGQAiABoAGgAiACMAGgAjABwAAAACACMAHAACAB4AHAAjAAIAHgAkACAAHgACACQAIAAkACUAJQAkACYAIQAnACgAIQAoACIAIgAoAAMAAwAFACMAIgADACMAAAAjAAUAAgAIACQAAgABAAgAJAAIACkAJAApACYAJgApACoAJwArACgAJwAsACsAKAArAAQAKAAEAAMACAAHAC0ACAAtACkAKQAtAC4AKQAuACoAKgAuAC8ALAAwADEALAAxACsAKwAxAAQABAAxAAkABwAMAC0ADAAQAC0ALQAyAC4ALQAQADIALgAzAC8ALgAyADMAMAA0ADEAMAA1ADQAMQAOAAkAMQA0AA4AEAA2ADIAMgA3ADMAMgA2ADcANQA4ADQANAA4ADkANAASAA4ANAA5ABIADwAVABAAEAAVADoAEAA6ADYANgA6ADsANgA7ADcAOQA4ADwAOQA8ABIAFQA9ADoAOgA9AD4AOgA+ADsAOAA/ADwAPABAABIAEgBBABEAEgBAAEEAEQBBAEIAEQBCABcAFgBDABUAFQBDAD0APwBEADwAPwBFAEQAPABEAEAAQABEAEEAFwBGABYAFgBGAEMAQwBHAD0APQBHAD4ARABIAEEARABJAEgAQQBKAEIAQQBIAEoAQgBKABcAFwBLAEYAFwBKAEsARgBMAEMARgBLAEwAQwBNAEcAQwBMAE0ASQBOAEgASABPAEoASABOAE8ASgBPAFAASgBRAEsASgBQAFEAUgBTAFQAVABVAFYAVABTAFUAVgBVAFcAWABZABgAWAAYAFIAUgAYABsAUgAbAFMAUwAbAB0AUwAdAFUAVQAdAB8AHwAgAFoAVQAfAFoAVQBaAFsAWwBaAFwAWQBdABkAWQAZABgAIAAlAFoAWgAlAFwAXAAlAF4AXABeAF8AXQBgACEAXQAhABkAJQAmAF4AXgAmAGEAYABiACEAIQBiACcAJgAqAGEAYQAqAGMAYgBkACwAYgAsACcAKgBlAGMAKgAvAGUAZABmADAAZAAwACwALwAzAGUAZQAzAGcAZgBoADAAMABoADUAMwA3AGcAaABpADUANwA7AGoANwBqAGsANwBrAGcAaQBsADUANQBsADgAagBtAGsAaQBuAGwAbAA/ADgAbABuAD8AOwA+AG8AOwBwAGoAOwBvAHAAagBwAG0AbgBxAD8APgBHAG8AbwByAHAAcQBzAD8APwB0AEUAPwBzAHQARABFAEkARQB0AEkARwByAG8ARwBNAHIAcwB1AHQAdAB2AEkAdAB1AHYAUQB3AEsATABLAHcATAB4AE0ATAB3AHgATQB4AHkATQB5AHIAdgB6AEkASQB6AE4ATgB6AE8AUQB7AHcAdwB7AHgAegB8AE8AegB9AHwATwB8AFAAUAB+AFEAUAB8AH4AUQB+AHsAfwCAAFIAfwBUAIEAfwBSAFQAgQBWAIIAgQBUAFYAggBWAFcAggBXAIMAhABYAIAAhACFAFgAUgCAAFgAVwBVAIYAVwCGAIMAVQBbAIYAWwCHAIYAiACGAIcAiQBZAIUAiQCKAFkAWACFAFkAWwBcAIcAhwBfAIsAhwBcAF8AiwBfAIwAjQBdAIoAWQCKAF0AXgCOAF8AXgBhAI4AXwCOAIwAjACOAI8AjQBgAF0AjQCQAGAAjgCRAI8AjgBhAJEAkABiAGAAkACSAGIAYQBjAJEAkQBjAJMAkgCUAGQAkgBkAGIAYwCVAJMAYwBlAJUAlABmAGQAlACWAGYAZQCXAJUAZQBnAJcAlgBoAGYAlgCYAGgAZwCZAJcAmACaAGgAaACaAGkAZwBrAJkAawBtAJkAmQBtAJsAaQCcAG4AbQBwAJ0AbQCdAJsAcgCeAHAAcACeAJ0AnABxAG4AnACfAHEAngByAKAAngCgAJ0AnwChAHEAcQChAHMAcgB5AKIAcgCiAKAAdQCjAHYAcwCjAHUAcwChAKMAeQB4AKQApAClAHkAeQClAKIAowCmAHYAowCnAKYAdgCoAHoAdgCmAKgAegCoAH0AfgCpAHsAewCpAKoAewCrAHgAewCqAKsAeACsAKQAeACrAKwApACsAKUAqACtAH0AfQCuAHwAfgCvAKkAqQCwAKoAfwCxALIAfwCzALEAfwCBALMAgQC0ALMAgQCCALQAggC1ALQAggC2ALUAggCDALYAhAC3ALgAfwC3AIAAfwCyALcAhACAALcAgwCGAIgAgwCIALYAhACJAIUAhAC4AIkAiACHALkAiAC5ALoAhwCLALkAugC5ALsAuwC5AIsAjQCKALwAvQCKAIkAvQC8AIoAjAC+AIsAiwC+AL8AjACPAL4AjwCRAMAAvgDAAMEAvgCPAMAAwgCQALwAvACQAI0AkQDDAMAAwgCSAJAAwgDEAJIAkQCTAMMAwwCTAMUAxACUAJIAxADGAJQAkwDHAMUAkwCVAMcAxgCWAJQAxgDIAJYAlQDJAMcAlQCXAMkAyACYAJYAyADKAJgAlwDLAMkAlwCZAMsAygCaAJgAygDMAJoAmgCcAGkAmQDNAMsAmQCbAM0AzADOAJoAmgDOAJwAnQDPAJsAmwDPAM0AzwCdANAAzgDRAJwAnADRAJ8AoADSAJ0AnQDSANAA0QDTAJ8AnwDTAKEAoACiANIA0wDUAKEAoQDVAKMAogClANYAogDWANIAoQDXANUAowDVAKcApgDYAKgApQCsANkApQDZANoA1QDbAKcArADcANkAsQDdAN4AsQCzAN0AswDfAN0AswC0AN8AtAC1AN8AtQC2AOAAtwDhAOIAsQDhALIAsQDeAOEAtwCyAOEAtgDjAOAAtgCIAOMAiAC6AOMAuADiAOQAtwDiALgAugC7AOUA5gDnAL0AuAC9AIkAuADkAL0A5gC9AOQAiwC/ALsAuwC/AOgAvAC9AOkA5wDpAL0AvwC+AMEAwgC8AOoA6QDqALwAwQDAAOsA6gDsAMIAwADDAO0AwADtAOsA6wDtAO4A7ADEAMIA7ADvAMQAwwDFAO0A7wDGAMQA7wDwAMYAxwDJAPEAxQDHAPEA8ADIAMYA8ADyAMgAyQDzAPEAyQDLAPMA8gDKAMgA8gD0AMoAywD1APMA9AD2AMoAywD3APUA9gDMAMoAywDNAPcAzAD4AM4AzwDQAM0AzQDQAPkA+ADRAM4A+AD6ANEA0ADSAPkA0QD7ANMA0gD8APkA+wDUANMA+wD9ANQA1ADXAKEA0gDWAP4A0gD+APwA1AD/ANcA1wAAAdUApQDaANYA2QABAdoA1gDaAAIB2gADAQIB3QDfAAQB4QAFAQYB4QDeAAUB3gAHAQUB3QAHAd4A3QAEAQcB3wC1AAgBtQDgAAgB4AAJAQgB4ADjAAkB4wAKAQkB4gALAQwB4QALAeIA4QAGAQsB4wC6AAoBugDlAAoB5QANAQoB4gDmAOQA4gAMAeYA5QC7AA4B5QAOAQ0BuwDoAA4B5gAPAecA6QDnABABDwEQAecAvwARAegAvwDBABEB6AARARIB6QAQARMBwQAUAREB6QATAeoAEwEVAeoAwQDrABQBFAHrAO4A6gAVAewAFQEWAewA7gDtABcB7gAXARgBFgHvAOwAFgEZAe8A7QDFABoB7QAaARcBGQHwAO8AGQEbAfAAxQDxABoBGwHyAPAAGwEcAfIA8wD1APEAHAH0APIAHAEdAfQAHQH2APQAzAD2APgAzQAeAfcAzQAfAR4BzQD5AB8B+AAgAfoAHwH5ACEB+gD7ANEA+QD8ACEB+gD9APsA+gAiAf0A/AAjASEB/AD+ACMB/QD/ANQA/QAkAf8A/wAlAdcA/gDWACYBAgEnASYBAgEmAdYABQEHASgBBwEpASgBBwEEASkBBAEqASkBBAHfACoB3wArASoB3wAIASsBCAEsASsBCAEJASwBCwEGAS0BBQEoAQYBCQEuASwBCQEKAS4BCgEvAS4BCwEwAQwBCwEtATABCgENAQ4BCgEOAS8BLwEOATEBDAEyAeYADAEwATIBDwHmADIBDgHoADMB6AA0ATMB6AASATQBMwE0ATUBDwE2ARABDwEyATYBEwEQATYBNwE2ATIBEQEUARIBEwE2ATgBFAE5ARIBEwE4ARUBFAHuABgBFAEYATkBGAEXAToBFgE7ARkBPAE7ARYBFwEaAT0BFwE9AToBGQE+ARsBGQE7AT4BGgHxAD8BGgE/AT0BGwFAARwBGwE+AUAB8QD1AEEB8QBBAT8BHAFAAR0B9QBCAUEB9QD3AEIB9gAdAUMB9wAeAUQB9wBEAUIB9gBDAfgA+ABDAUUBHgEfAUYBRgFHAR4B+ABFASABRQFIASABHwEhAUkBHwFJAUYBRgFKAUcBRgFJAUoBSAFLASABSAFMAUsBIAFLAfoAIQFNAUkBSQFOAUoBSQFNAU4BTAFPAUsBTAFQAU8BSwEiAfoASwFPASIB/gBRASMBIQEjAU0BTQFSAU4BUAFTAU8BUAFUAVMBTwFVASIBTwFTAVUB/QAiASQBIgFVASQBJAFWAf8AJgFXAVEBJgFRAf4AUQFYASMBIwFZAU0BIwFYAVkBTQFaAVIBTQFZAVoBUwFbAVUBUwFcAVsBVQFdASQBUQFeAVgBKQFfAWABKQEqAV8BKgFhAV8BKgErAWEBBgFiAWMBBgEoAWIBKAFkAWIBKQFkASgBKQFgAWQBKwFlAWEBKwEsAWUBLAFmAWUBLAEuAWYBLgFnAWYBBgFoAS0BBgFjAWgBLgExAWcBLgEvATEBZwExAWkBLQFqATABLQFoAWoBawFqAWgBDgE1ATEBDgEzATUBNwEyAWwBMAFsATIBMAFqAWwBNQE0AW0BNwFuATYBNAESAW0BEgE5AW0BNgFuATgBOAFvARUBOQEYAXABOQFwAXEBGAE6AXABFQE8ARYBFQFvATwBOgE9AXIBPQE/AXMBPQFzAXIBcgFzAXQBPwFBAXUBPwF1AXMBQAF2AR0BQQFCAXUBQgF3AXUBHQF4AUMBHQF2AXgBQgFEAXcBQwF4AXkBRAEeAXoBQwF7AUUBQwF5AXsBeQF8AXsBHgFHAXoBegFHAX0BRQF7AUgBfAFIAXsBfAF+AUgBRwFKAX8BRwGAAX0BRwF/AYABfgGBAYIBfgFMAUgBfgGCAUwBSgFOAX8BgAGDAX0BgAF/AYMBgQGEAYIBgQGFAYQBggFQAUwBggGEAVABTgFSAX8BfwFSAYYBfwGHAYMBfwGGAYcBhQGIAYQBhQGJAYgBhAFUAVABhAGIAVQBhwGGAYoBiQGLAYgBiQGMAYsBiAGNAVQBiAGLAY0BUwFUAVwBVAGNAVwBXgGOAVkBWgGPAVIBWgFZAY8BUgGQAYYBUgGPAZABhgGQAYoBjAGRAYsBjAGSAZEBiwGTAY0BiwGRAZMBjQGUAVwBjQGTAZQBXAGVAZYBXAGUAZUBlwGYAY4BjgGZAVkBjgGYAZkBWQGaAY8BWQGZAZoBjwGbAZABjwGaAZsBkQGcAZMBkQGdAZwBkwGeAZQBkwGcAZ4BlAGfAZUBlAGeAZ8BoAGhAZgBmAGiAZkBmAGhAaIBmQGiAZoBZAGjAaQBZAFgAaMBXwGlAWABXwGmAaUBXwFhAaYBYQFlAaYBYwFiAaQBZAGkAWIBZgFnAWkBawFoAacBYwGnAWgBMQGoAWkBaQGoAakBagFrAaoBMQE1AagBNQGrAagBqAGrAawBagGtAWwBagGqAa0BNwFsAa0BrgGtAaoBNQFtAasBNwGtAW4BrwFuAa0BbQE5AbABqwFtAbABbgGxATgBbwE4AbEBsgGxAW4BOQFxAbMBOQGzAbABbwGxAbQBcQFwAbUBcQG1AbMBbwG2ATwBbwG0AbYBcAE6AbcBcAG3AbUBPAG4ATsBPAG2AbgBOgFyAbcBtwFyAXQBOwG5AT4BOwG4AbkBdAFzAboBPgG7AUABPgG5AbsBcwF1AbwBcwG8AboBQAG7AXYBdgG7Ab0BdQF3AbwBdgG+AXgBdgG9Ab4BdwFEAb8BeAHAAXkBeAG+AcABRAF6AcEBRAHBAb8BvwHBAcIBeQHDAXwBeQHAAcMBwAHEAcMBegF9AcUBegHFAcEBwQHFAcIBfAHDAX4BfQHGAcUBfgHHAYEBfgHDAccByAHHAcMByAHJAccBfQGDAcYBxgGDAcoBgQHLAYUBgQHHAcsByQHLAccByQHMAcsBhwHNAYMBgwHNAcoBhQHOAYkBhQHLAc4BzAHOAcsBzAHPAc4BhwGKAdABhwHQAc0BzQHRAdIBzQHQAdEBiQHTAYwBiQHOAdMBzwHTAc4BzwHUAdMBigHVAdABkAHWAdUBkAHVAYoB0AHXAdEB0AHVAdcBjAHYAZIBjAHTAdgB1AHYAdMB1AHZAdgBkgHYAdoBkgHaAZEBkAGbAdsBkAHbAdYBmgHcAdsBmgHbAZsB1gHdAdUB1gHbAd0B2QHeAdgB2QHfAd4BkQHgAZ0BkQHaAeAB2AHgAdoB2AHeAeABnQHgAeEBnQHhAZwBnAHhAeIBnAHiAZ4BngHiAeMBngHjAZ8B5AHlAeYB5AHmAaEBoQHmAecBoQHnAaIBmgGiAegBmgHoAdwBogHnAegB3AHpAdsB3AHoAekB2wHqAd0B2wHpAeoB4AHrAeEB4AHsAesB4QHtAeIB4QHrAe0B4gHuAeMB4gHtAe4B5QHvAeYB5QHwAe8B5gHxAecB5gHvAfEB5wHyAegB5wHxAfIBpAHzAfQBpAGjAfMBowGlAfMBowFgAaUBpgFlAfUBZQH2AfUBZQFmAfYBZgH3AfYBpwFjAfQBYwGkAfQBZgFpAfcBaQGpAfcBawGnAfgBqAGsAakBqgFrAa4B+AGuAWsBrAGrAfkBrwGtAa4BqwH6AfkBqwGwAfoBrwGyAW4BsAH7AfoBsAGzAfsBsgH8AbEBswH9AfsBsQH+AbQBsQH8Af4B/wH+AfwBswG1Af0BtAEAArYBtAH+AQACtQG3AQECtgECArgBtgEAAgICtwF0AQMCtwEDAgECuAEEArkBuAECAgQCdAG6AQMCuQEFArsBuQEEAgUCugG8AQYCuwEHAr0BuwEFAgcCvAF3AQgCvAEIAgYCvQEJAr4BBwIJAr0BdwG/AQoCdwEKAggCvgEJAsABCQILAsABvwHCAQwCvwEMAgoCwAENAsQBwAELAg0CwgHFAQ4CwgEOAgwCxAEPAsMBxAENAg8CyAEPAhACyAHDAQ8CEQIPAg0CEQIQAg8CxQHGARICxQESAg4CDgISAhMCyAEUAskByAEQAhQCxgHKARUCxgEVAhICyQEWAswByQEUAhYCygHNARcCygEXAhUCzQEYAhcCzQHSARgCFQIYAhkCFQIXAhgCzAEaAs8BzAEWAhoCGwIaAhYCGwIcAhoC0gHRAR0C0gEdAhgCzwEeAtQBzwEaAh4CHAIeAhoCHAIfAh4C0QHXASAC0QEgAh0C1QEhAiAC1QEgAtcB1AEiAtkB1AEeAiIC1QHdASMC1QEjAiECIQIkAiACIQIjAiQC2QElAt8B2QEiAiUC3wElAiYC3wEmAt4B3gEmAicC3gEnAuAB6AEoAikC6AEpAukB3QHqASoC3QEqAiMC6QEpAioC6QEqAuoB4AErAuwB4AEnAisCJgIrAicCJgIsAisC7AErAi0C7AEtAusB6wEtAi4C6wEuAu0B7QEuAi8C7QEvAu4B8AEwAjEC8AExAu8B7wExAjIC7wEyAvEB6AHyATMC6AEzAigC8QEyAjMC8QEzAvIBKAI0AikCKAIzAjQCpQE1AjYCpQGmATUC9AE3AjgC9AHzATcC8wE5AjcCpQE2AjkC8wGlATkCpgH1ATUCNQL1AToC9QH2AToC9gE7AjoC9gH3ATsC9wE8AjsCpwH0AT0C9AE4Aj0C9wE+AjwC9wGpAT4C+AE/AkACpwE9Aj8C+AGnAT8CQQI/Aj0CqQGsAT4CrAFCAj4C+AFAAq4BrAH5AUICrwGuAUMCRAKuAUACRAJDAq4B+gFFAvkBrwFGArIBrwFDAkYCRwJGAkMC+gH7AUgC+gFIAkUCsgFJAvwBsgFGAkkC/wH8AUkC+wH9AUoC+wFKAkgC/QG1AUsC/gH/AQACtQEBAkwCtQFMAksCAAJNAgICAQIDAk4CAQJOAkwCAgJPAgQCAgJNAk8CAwK6AVACAwJQAk4CBAJRAgUCBAJPAlECugEGAlICugFSAlACBQJTAgcCBQJRAlMCBgIIAlQCBgJUAlICBwJVAgkCBwJTAlUCCAIKAlYCCAJWAlQCCQJXAgsCCQJVAlcCCgIMAlgCCgJYAlYCCwJZAg0CCwJXAlkCEQINAlkCDAIOAloCDAJaAlgCDgITAloCEQJbAhACEQJZAlwCEQJcAlsCEwISAl0CEwJdAloCEAJeAhQCEAJbAl4CEgIVAl8CEgJfAl0CFQIZAl8CFAJgAhYCFAJeAmACGwJgAmECGwIWAmACGQIYAmICXwIZAmICXwJiAmMCGwJkAhwCGwJhAmQCYQJgAmUCYQJlAmQCGAIdAmYCGAJmAmICYwJiAmYCYwJmAmcCHAJoAh8CHAJkAmgCHwJoAmkCHwJpAh4CZAJlAmkCZAJpAmgCHQIgAmoCHQJqAmYCZwJmAmoCZwJqAmsCHgJsAiICHgJpAmwCIAIkAmoCIwJtAiQCawJqAiQCawIkAm0CIgJuAiUCIgJsAm4CJQJuAm8CJQJvAiYCbAJwAm8CbAJvAm4CIwIqAnECIwJxAm0CKQJyAnECKQJxAioCcwJtAnECcwJxAnICJgJvAiwCLAJ0AisCbwJ1AnQCbwJ0AiwCKwJ0AnYCKwJ2Ai0CdQJ3AnYCdQJ2AnQCLQJ2AngCLQJ4Ai4CLgJ4AnkCLgJ5Ai8CegJ5AngCMAJ7AjECMQJ7AnwCMQJ8AjICMgJ8An0CMgJ9AjMCKQI0An4CKQJ+AnICMwJ9An4CMwJ+AjQCfwJyAn4CfwJ+An0COQI2AoACNgI1AoECNQKCAoECNQI6AoICOgKDAoICOAKEAoUCOAKAAoQCOAI3AoACOQKAAjcCOgI7AoMCOwKGAoMCOwKHAoYCOwI8AocCQQI9AoUCPQI4AoUCPAI+AocCPgKIAocCQAI/AkECPgJCAogCiQJAAkECQgL5AYoCiAJCAooC+QFFAooCRAJHAkMCRQKLAooCRQJIAosCSAKMAosCRgJHAkkC/wFJAo0CjgJJAkcCjgKNAkkCSAJKAowCSgL9AY8CjAJKAo8C/wGNApAC/QFLApEC/QGRAo8C/wGSAgAC/wGQApICSwJMApMCSwKTApECkQKTApQCAAKSAk0CTwJNApUCkgKVAk0CTAJOApYCTAKWApMCTwKVApcCTgJQApYCTwKYAlEClwKYAk8CUQKZAlMCUQKYApkCVAKaAlICUwKbAlUCUwKZApsCVAJWApwCVAKcApoCVQKdAlcCVQKbAp0CVgJYAp4CVgKeApwCVwKfAlkCVwKdAp8CWAJaAqACWAKgAp4CWQKhAlwCWQKfAqECWwKhAqICWwJcAqECWgJdAqMCoAJaAqMCoAKjAqQCWwKlAl4CWwKiAqUCogKhAqYCogKmAqUCXQJfAqcCXQKnAqMCpAKjAqcCpAKnAqgCXgKpAmACXgKlAqkCpQKmAqoCpQKqAqkCXwJjAqsCXwKrAqcCqAKnAqsCqAKrAqwCYAKtAmUCYAKpAq0CqQKqAq4CqQKuAq0CYwJnAq8CYwKvAqsCrAKrAq8CrAKvArACZQKxAmkCZQKtArECrQKuArICrQKyArECZwJrArMCZwKzAq8CsAKvArMCsAKzArQCaQK1AmwCaQKxArUCbAK1ArYCbAK2AnACsQKyArYCsQK2ArUCsgK3ArgCsgK4ArYCawJtArkCawK5ArMCcwK6ArkCcwK5Am0CtAKzArkCtAK5AroCcAK7Am8CcAK2ArsCbwK7ArwCbwK8AnUCtgK4ArwCtgK8ArsCdQK8Ar0CdQK9AncCuAK+Ar0CuAK9ArwCvgK/AsACvgLAAr0CwQLCAsMCwQLDAsQCwgLFAsYCwgLGAsMCcwJyAscCcwLHAroCfwLGAscCfwLHAnICxQK6AscCxQLHAsYCdwLIAnYCdwK9AsgCegJ4AsgCegLIAsACdgLIAngCvQLAAsgCewLJAsoCewLKAnwCxALDAsoCxALKAskCfwJ9AsoCfwLKAsYCfALKAn0CwwLGAsoCgAI2AssCNgLMAssCNgKBAswCgQLNAswCgQKCAs0CggKDAs0ChQKEAs4CgALLAoQChwLPAoYCQQLOAtACQQKFAs4ChwLRAs8ChwKIAtECQQLQAokCiALSAtECiALTAtICiAKKAtMCiQLUAkACRAJAAtQCigLVAtMCRALWAkcCRALUAtYCigKLAtUCiwLXAtUCRwLWAo4CiwKMAtgCiwLYAtcCjAKPAtgCjwLZAtgCjQLaApACjwKRApQCjwKUAtkCkALbApICkALaAtsClAKTAtwCkgLbApUCkwKWAt0CkwLdAtwClgJQAt4ClgLeAt0ClwLfApgCUAJSAuACUALgAt4CmALfApkCUgKaAuACmQLhApsCmQLfAuECmgKcAuICmgLiAuACmwLjAp0CmwLhAuMCnAKeAuQCnALkAuICnQLlAp8CnQLjAuUCngKgAuYCngLmAuQCnwLnAqECnwLlAucC5QLoAucCoAKkAukCoALpAuYCoQLqAqYCoQLnAuoC5wLoAusC5wLrAuoCpAKoAukC7ALpAqgC7AKoAu0CpgLqAqoC6gLrAu4C6gLuAqoC7QKoAqwC7QKsAu8CqgLuAvACqgLwAq4C7wKsArAC7wKwAvECrgLwArcCrgK3ArIC8ALyAvMC8ALzArcC8QK6AvQC8QKwArQC8QK0AroCtwLzAr4CtwK+ArgCvgL1Ar8C8wL2AvUC8wL1Ar4CwQL3AsIC+AL0AsIC+ALCAvcC9AK6AsUC9ALFAsICvwL5AsACywL6AvsCywLMAvoCzAL8AvoCzALNAvwCzQL9AvwCzQKDAv0CgwL+Av0CzgL/AgADzgKEAv8ChAL7Av8ChALLAvsCgwIBA/4CgwKGAgEDhgICAwEDhgLPAgID0AIAAwMD0ALOAgADzwIEAwIDzwLRAgQDiQIDAwUDiQLQAgMD0QLSAgQD0gIGAwQD0gLTAgYDiQIFA9QC0wIHAwYD0wLVAgcD1AIIA9YC1AIFAwgD1QIJAwcD1QLXAgkD1gIKA44C1gIIAwoD1wLYAgsD1wILAwkDjgIMA40CjgIKAwwD2ALZAg0D2AINAwsDjQIOA9oCjQIMAw4D2gIOAw8D2QKUAhAD2QIQAw0D2gIPA9sClALcAhEDlAIRAxAD2wISA5UC2wIPAxID3ALdAhMD3AITAxEDlQIUA5cClQISAxQD3QLeAhUD3QIVAxMDlwIWA98ClwIUAxYD3gLgAhcD3gIXAxUD4AIYAxcD3wIWA+EC4ALiAhgD4QIZA+MC4gLkAhoD4gIaAxgD4wIbA+UC4wIZAxsD5ALmAhwD5AIcAxoD5QIdA+gC5QIbAx0D5gLpAh4D5gIeAxwD7AIeA+kC6AIfA+sC6AIdAx8D7ALtAiAD7AIgAx4D6wIfA+4CHwMhA+4C7QLvAiID7QIiAyADIwMgAyID8ALuAiQD8AIkA/IC7gIhAyQDIQMlAyQD7wLxAiID8QImAyIDIwMiAyYD8gInA/MC8wInAygD8wIoA/YCJAMoAycD8QL0AikD+AIpA/QC+wIqAysD+wL6AioD+gIsAyoD+gL8AiwD/AItAywD/AL9Ai0D/QIuAy0DAAMvAzADAAP/Ai8D/wIrAy8D/wL7AisD/QL+Ai4D/gIxAy4D/gIBAzEDAQMyAzEDAQMCAzIDAwMwAzMDAwMAAzADAgM0AzIDAgMEAzQDBQMzAzUDBQMDAzMDBAM2AzQDBAMGAzYDBQM1AzcDNQMzAzgDBgM5AzYDBgMHAzkDBQM3AwgDCAM3AzoDBwMJAzkDCAM7AwoDCAM6AzsDCQMLAzwDCQM8AzkDCgM9AwwDCgM7Az0DCwMNAz4DCwM+AzwDDAM/Aw4DDAM9Az8DDwMOAz8DDQMQA0ADDQNAAz4DDwM/A0EDEAMRA0IDEANCA0ADDwNDAxIDDwNBA0MDEQMTA0QDEQNEA0IDEgNFAxQDEgNDA0UDEwMVA0YDEwNGA0QDFANHAxYDFANFA0cDFQMXA0gDFQNIA0YDFgNHA0kDGANIAxcDFgNJA+ECGANKA0gD4QJJAxkDGAMaA0sDGANLA0oDGgMcA0sDGwNMAx0DHAMeA00DHQNOAx8DHQNMA04DHgMgA08DHgNPA00DIwNPAyADHwNQAyEDHwNOA1ADIwNRA08DIQNSAyUDIQNQA1IDIwMmA1MDIwNTA1EDVANTAyYDUQNTA1UDKwMqA1YDKgNXA1YDKgNYA1cDKgMsA1gDLANZA1gDLAMtA1kDLQMuA1kDMAMvA1oDLwNbA1oDLwNWA1sDLwMrA1YDLgMxA1wDMQNdA1wDMQMyA10DMwMwA14DMANaA14DMgM0A10DMwNeAzgDNAM2A18DNwM1A2ADNQM4A2ADNgNhA18DXwNhA2IDNgM5A2EDNwNgAzoDOQNjA2EDOgNkAzsDOQM8A2UDOQNlA2MDOwNmAz0DOwNkA2YDPAM+A2cDPANnA2UDZQNnA2gDPQNpAz8DPQNmA2kDPgNAA2oDPgNqA2cDPwNrA0EDPwNpA2sDQANCA2wDagNAA2wDQQNtA0MDQQNrA20DQgNEA24DQgNuA2wDQwNtA0UDRANGA24DRwNFA28DRgNIA3ADRwNxA0kDRwNvA3EDSANyA3ADSANKA3IDSQNzAxkDSQNxA3MDSgNLA3IDGQN0AxsDGQNzA3QDGwN0A0wDHANNA0sDTAN1A04DTAN0A3UDTQNPA3YDUANOA3cDdQN3A04DTwNRA3YDUQN4A3YDUAN5A1IDUAN3A3kDdwN6A3kDUQNVA3gDVwNYA3sDWANZA3sDWgNbA3wDWwN9A3wDWwNWA30DVgN+A30DVgNXA34DLgN/A1kDLgOAA38DLgNcA4ADXAOBA4ADXANdA4EDXgOCA4MDXgNaA4IDWgN8A4IDXQOEA4EDXQM0A4QDOAODA4UDOANeA4MDNANiA4QDNANfA2IDYAOFA4YDYAM4A4UDYgNhA4cDYAOGAzoDYQNjA4cDOgOIA2QDOgOGA4gDYwNlA4kDhwNjA4kDZAOKA2YDZAOIA4oDZgOKA4sDZQNoA4kDZgOMA2kDZgOLA4wDZwNqA40DZwONA2gDaQOOA2sDaQOMA44DagNsA48DagOPA40DawOQA20DawOOA5ADbANuA48DbQORA0UDbQOQA5EDbgNGA5IDRQOTA28DRQORA5MDRgNwA5QDRgOUA5IDbwOVA3EDbwOTA5UDcANyA5YDcAOWA5QDcQOVA5cDcQOXA3MDcgNLA5gDcgOYA5YDcwOXA3QDmANLA5kDTQOaA5kDTQOZA0sDdAObA3UDdQObA3cDTQN2A5oDeAOaA3YDdwObA5wDdwOcA50DfgNXA54DVwN7A54DewNZA58DgwOCA6ADgQOEA6EDhQODA6IDgwOgA6IDhAOjA6EDhANiA6MDhQOiA6QDhgOkA6UDhgOFA6QDYgOmA6MDYgOnA6YDYgOHA6cDhgOlA6gDhwOpA6cDhgOoA4gDhwOJA6kDiQOqA6kDiAOLA4oDiAOrA4sDiQNoA6wDiQOsA6oDiwOtA4wDaAONA64DaAOuA6wDjAOvA44DjAOtA68DjQOPA7ADjQOwA64DjgOxA5ADjgOvA7EDjwNuA7IDjwOyA7ADkAOzA5EDkAOxA7MDbgOSA7QDbgO0A7IDkQO1A5MDkQOzA7UDkgOUA7YDkgO2A7QDkwO1A5UDtQO3A5UDlAOWA7YDlwOVA7cDmAO4A5YDlwO3A7kDlwO5A3QDmAOZA7oDmAO6A7gDuQObA3QDmQO7A7oDmgO7A5kDmgO8A7sDmgO9A7wDmwO+A5wDvgO/A5wDmgN4A70DnAO/A50DvwPAA8EDeAPCA8MDeAPDA70DfQN+A8QDWQN/A8UDfwPGA8UDfwPHA8YDfwOAA8cDoAOCA8gDfAPJA4IDggPJA8gDgAOBA8oDgAPKA8cDgQOhA8oDpQOkA8sDqAOlA8wDpQPLA8wDpwOpA80DqAPOA4gDqwOIA84DqAPMA84DqQPPA80DqQOqA88DqwPQA4sDqwPOA9ADqgOsA9EDzwOqA9EDiwPSA60DiwPQA9IDrAOuA9MDrAPTA9EDrgPUA9MDrQPSA9UDrwOtA9UDrgOwA9QDrwPVA7EDsAOyA9YDsAPWA9QDsQPXA7MDsgO0A9gDsgPYA9YDswPXA7UDtAO2A9kDtAPZA9gDtwO1A9oDtgOWA9sDtgPbA9kDuAPbA5YDtwPaA9wDtwPcA7kDuAO6A9sD3APdA7kDuQPdA5sDugO7A94DmwPdA98DuwO8A94DvAO9A94DmwPfA74DvgPAA78DvgPgA8ADfgOeA8QDewOfA54DWQPFA58DfAN9A+EDfAPhA8kDfQPEA+EDogOgA+IDoAPIA+IDowOmA+MDowPjA+QDpgOnA+MDpwPNA+UDpwPlA+MDzQPmA+UDzAPnA84DzAPoA+cDzQPPA+YDzgPpA9ADzgPnA+kD0APpA9IDzwPRA+oDzwPqA+YD5gPqA+sD0gPpA+wD6gPRA9MD0gPtA9UD0gPsA+0D0wPUA+4D0wPuA+8D1QPwA7ED1QPtA/AD1APWA/ED1APxA+4DsQPyA9cDsQPwA/ID1gPYA/MD1gPzA/ED1wP0A7UD1wPyA/QD2APZA/UD2AP1A/MDtQP0A9oD2QPbA/YD2QP2A/UD3APaA/cDugP4A/YDugP2A9sD3AP3A90D3gP5A/gD3gP4A7oD+gP4A/kD3QP7A98D+wPgA98D3gO9A/wD3gP8A/kD3wPgA74D/AO9A/0D4AP+A8AD4AP/A/4DvQPDA/0DwwMABP0DwAP+AwEE/gP/AwIEwwMDBAAExAOeAwQEngMFBAQEngOfAwUEnwPFAwUEyAPJAwYEyAMGBOIDygOhAwcEoQPkAwcEoQOjA+QDogMIBKQDywOkAwgE5APjA+UDywMIBMwD5QPmAwkECQTmAwoE6QPnAwsE5wPoAwwE5wMMBAsE5gPrAw0E5gMNBAoE6wPqAw0E6QMLBOwD6gPTAw4E6gMOBA0E7AMPBO0D7QMPBPAD7AMQBA8E0wPvAw4E7wPuA/ED8gMRBPQD9AMSBNoD9AMRBBIE9gMTBPUD2gMSBPcD9gP4A/oD9gP6AxME9wP7A90D9wMUBPsDFQT6A/kD+wMWBOAD/QMXBPkD/QP5A/wDFgT/A+ADFgQYBP8D/QMZBBcE/wMaBBsE/QMABBkE/wMbBAIEGwQaBBwEAAQdBBkEHgQZBB0ExAMEBOEDxQMfBAUExQPGAx8ExgPHAyAExwPKAyAEygMHBCAEBwTkAyEE4gMIBKID4gMiBAgEzAMIBOgDCwQjBOwDCwQMBCMEDQQOBCQE7AMjBBAEJAQOBO8DDwQlBPADDwQQBCUE7wPxAyYE8AMnBPID8AMlBCcE8QPzAygE8QMoBCYE8gMnBBEE8wP1AykE8wMpBCgEEQQqBBIE9QMTBCkEEgQrBPcDEgQqBCsEEwT6AywELQQTBCwE9wMrBBQEFQQsBPoDFAQuBPsD+wMuBC8E+wMvBBYEFQT5AxcELwQYBBYEGAQaBP8DMAQZBB4EGgQxBDIEGgQzBDEENAQ1BB4ENgQeBDUEMgQxBDcEOAQ1BDkEyQPhAzoE4QM7BDoE4QMEBDsEBAQ8BD0EBAQFBDwEBQQ+BDwEBQQfBD4EHwTGAz8ExgMgBD8E4gMGBEAEyQNBBAYEBgRBBEAE4gNABCIEIQTkA0IE5APlA0IE6ANDBEQE6AMIBEMECAQiBEUECARFBEME5QMJBEYE5QNGBEIEQgRGBEcE6ANEBEgECQQKBEkECQRJBEYERgRJBEoE6ANIBAwECgQNBEsESQQKBEsEDARMBCMEDQQkBEsEJATvA00E7wMmBE0EJwROBBEEEQROBCoEKQQTBC0EKgRPBCsEKwRPBBQELAQVBFAEFQQXBFAELwRRBBgEFwQZBDAEGARSBDMEGAQzBBoEMAQeBDYEMwRTBFQEMwRUBDEEUwRVBFYEUwRWBFQEVwQ4BFgEVwQ2BDUEVwQ1BDgEWQRYBFoEWAQ4BFsEXARdBF4EQQTJAzoEOwQEBD0EHwQ/BD4EIAQHBCEEIQRCBF8EQgRHBF8EIgRgBEUERwRGBGEESAREBGIEQwRFBEQERgRKBGEESARiBAwEYgREBGMESQRLBEoESgRLBGQEDARiBEwESwQkBGUEIwRmBBAEIwRMBGYEJARNBGcEJARnBGUEEARoBCUEEARmBGgETQQmBGcEJQRpBCcEJQRoBGkEJgQoBGoEJwRpBE4EKAQpBGoEKgROBE8EKQQtBGsEKQRrBGoELQQsBGsEFARPBGwEFARsBC4EFwRtBFAELwQuBFEELgRuBFEEMARvBG0EMARtBBcEGARRBFIEUQRwBFIENgRxBG8ENgRvBDAEMwRSBFMEUwRyBFUENgRXBHEEVQRzBHQEVQR0BFYEdAR1BHYEcwR1BHQEdgR1BHcEdQR4BHcEeQR6BHsEeQR7BHwEfQR7BHoEfgR6BFkEegR/BFkEVwRYBIAEfwSABFgEfwRYBFkEdwR4BIEEeASCBIMEggR8BIQEfAR7BIUEQARBBIYEQQQ6BIYEPAQ+BD0EPwQgBIcEIAQhBIcEIgRABGAEXwRHBIgERwRhBIgERASJBGMEYgRjBIoESgRkBGEEYgSKBEwESwRlBIsESwSLBGQETASMBGYETASKBIwEZQRnBI0EZQSNBIsEZgSOBGgEZgSMBI4EZwQmBI8EZwSPBI0EaASOBGkEJgRqBI8EaQSOBJAEagSRBI8EaQSSBE4EaQSQBJIEagRrBJMEagSTBJEETwROBJQETwSUBGwEkgSUBE4EUARrBCwEbASUBJUEUASWBGsEbASVBC4ELgSVBG4EUARtBJYEbwSXBJYEbwSWBG0EUQRuBHAEbgSYBHAEbwSZBJcEcQSZBG8EUgRwBJoEUgSaBFMEUwSaBHIEVwSbBJwEcQScBJkEVwScBHEEVQRyBHMEcwSdBHUEdQSdBHgEeASdBJ4EeQSfBHoEegSfBH8EoAR/BJ8EVwSABJsEfwSbBIAEeASeBIIEggSeBHkEggR5BHwEhgShBKIEhgQ6BKEEOgSjBKEEOgQ7BKMEOwQ9BKMEPQSkBKMEPQQ+BKQEPgQ/BKQEYASlBKYEYARABKUEQASGBKUEIQSnBIcEIQRfBKcEYASmBKgERQSoBKkERQRgBKgEXwSIBKoEXwSqBKcEiASrBKoERQSsBEQERQSpBKwEiQREBKwEiARhBK0EiAStBKsEiQSsBK4EiQSuBGMEYQRkBK0ErQRkBK8EYwSwBIoEigSwBIwEiwSNBLEEjASyBI4EsQSNBI8EjwSRBLMEkAS0BJIEswSRBJMEkgS1BJQEkgS0BLUElAS1BJUElQS1BLYElQS2BG4EtwRrBJYEtwSWBLgEbgS2BJgEtgS5BJgElgSXBLgEmQS6BJcEcASYBLsEcAS7BJoEmAS8BLsEnAS9BJkEmgS+BHIEuwS+BJoEcgS+BL8EcgS/BHMEcwS/BMAEcwTABJ0EnQTABMEEoATCBH8EfwTCBMMEfwTDBJsEmwTDBJwEwwS9BJwEnQTBBMQEnQTEBJ4EngTEBHkEeQTEBMUEnwTFBMYEeQTFBJ8EogShBMcEoQTIBMcEoQSjBMgEowSkBMgEpAQ/BMkEPwTKBMkEPwSHBMoEogTLBIYEpQSGBMsEogTHBMsEyASkBMwEpATJBMwEhwTNBMoEhwSnBM0EzQSnBKoEqwStBM4EqgSrBM4EqgTOBM8EYwSuBLAErQSvBM4EsASuBNAEZASLBNEEZATRBK8ErwTRBNIEsASyBIwEsATQBLIEiwSxBNEEsgTTBI4EjwSzBLEEjgTTBJAEkATTBLQEswSTBNQEtATVBLUEkwRrBLcEkwS3BNQEtQTWBLYEtQTVBNYEtgTWBLkEuQTXBJgEmATXBLwEugS4BJcEvATYBLsEuwTYBNkEuwTZBL4EvQS6BJkEpQTaBNsEpQTLBNoEywTcBNoEywTHBNwExwTdBNwExwTIBN0EyATMBN0EzATeBN0EzATfBN4EzATJBN8EyQTgBN8EyQTKBOAEygThBOAEygTNBOEEpQTiBKYEpQTbBOIEqATiBOMEqASmBOIE2wTaBOQE2wTkBOIEzQTlBOEE4AThBOUE4ATlBOYEzQTnBOUEzQSqBOcEqAToBKkEqATjBOgErAToBOkErASpBOgE4wTiBOoE4wTqBOgEqgTPBOsEqgTrBOcE5QTnBOsE5QTrBOwEzwTtBOsEzwTOBO0ErATuBK4ErATpBO4E6QToBO8E6QTvBO4EzgSvBPAEzgTwBO0E6wTtBPAE6wTwBPEErgTuBNAErwTSBPIErwTyBPAE0gTRBPIE0QSxBPME0QTzBPIEsQSzBPME8wSzBPQE0wT1BLQE9ASzBNQEtAT2BNUEtAT1BPYE9QT3BPYE1AS3BPgE1QT2BNYE1gT5BLkE9gT5BNYEtwS4BPgE+AS4BPoEuQT5BNcE1wT7BLwE+QT8BPsE+QT7BNcEuAS6BPoEvQT9BLoE/gT6BLoE2gTcBP8E3AQABf8E3ATdBAAF3QQBBQAF3QTeBAEF3gQCBQEF3gTfBAIF3wTgBAIF2gQDBeQE2gT/BAMF4gQDBQQF4gTkBAMF/wQFBQMF/wQABQYF/wQGBQUFAAUBBQYFAQUHBQYFAQUCBQgFAQUIBQcF4ATmBAkF4AQJBQIFAgUJBQgF5gQKBQkF5gTlBAoF4gQLBeoE4gQEBQsF6AQLBQwF6ATqBAsFBAUDBQ0FBAUNBQsF5QTsBA4F5QQOBQoFCQUKBQ4FCQUOBQ8F7AQQBQ4F7ATrBBAF6AQRBe8E6AQMBREF7gQRBRIF7gTvBBEFDAULBRMFDAUTBREF6wTxBBQF6wQUBRAFDgUQBRQFDgUUBRUF8QQWBRQF8QTwBBYF7gQSBdAEEgURBRcF8ATyBBgF8AQYBRYFFAUWBRgF0AQZBbIE0AQSBRkFEgUXBRkF8gTzBBoF8gQaBRgFGAUaBRsFsgQZBdME0wQZBRwF8wT0BBoFGwUaBR0FHQUaBfQE0wQcBfUE9QQeBfcEHAUeBfUE9ATUBB8FHQX0BB8FHQUfBSAF9wQhBfYE9wQeBSEFHgUiBSMFHgUjBSEF1AT4BB8F+AQkBR8FIAUfBSQF9gQlBfkE9gQhBSUF+QQlBSYF+QQmBfwEIQUjBSYFIQUmBSUF+AT6BCQFJwUkBfoEAwUoBSkFAwUFBSgFBQUqBSgFBQUGBSoFBgUrBSoFBgUHBSsFBwUsBSsFBwUIBSwFCAUtBSwFCAUJBS0FAwUuBQ0FAwUpBS4FCwUuBS8FCwUNBS4FKQUoBTAFKQUwBS4FKAUqBTEFKAUxBTAFKgUrBTEFKwUyBTEFKwUsBTMFKwUzBTIFCQUPBTQFCQU0BS0FLAUtBTQFLAU0BTMFDwU1BTQFDwUOBTUFCwU2BRMFCwUvBTYFEQU2BTcFEQUTBTYFLwUuBTgFLwU4BTYFLgUwBTkFLgU5BTgFMwU0BToFMwU6BTsFDgUVBTwFDgU8BTUFNAU1BTwFNAU8BToFFQU9BTwFFQUUBT0FEQU3BRcFNwU2BT4FNwU+BRcFNgU4BT8FNgU/BT4FOgU8BUAFOgVABUEFFAUYBUIFFAVCBT0FPAU9BUIFPAVCBUAFFwVDBRkFFwU+BUQFFwVEBUMFGAUbBUIFQAVCBRsFQAUbBUUFGQVDBUYFQwVEBUcFQwVHBUYFRQUbBUgFGQVGBRwFRgVHBUkFRgVJBUoFHQVLBRsFSAUbBUsFSAVLBUwFHAVNBR4FHAVGBU0FHgVNBU4FHgVOBSIFRgVKBU4FRgVOBU0FHQUgBUsFTAVLBSAFTAUgBU8FIgVQBSMFIAUkBVEFJwVRBSQFTwUgBVEFMAUxBVIFMQVTBVIFMQUyBVMFMgUzBVMFMAVUBTkFMAVSBVQFOAVUBVUFOAU5BVQFUgVWBVQFUgVTBVYFUwVXBVYFMwU7BVgFMwVYBVMFUwVYBVcFOwVZBVgFOwU6BVkFOAVaBT8FOAVVBVoFPgVaBVsFPgU/BVoFVQVUBVwFVQVcBVoFVAVWBV0FVAVdBVwFVgVXBV0FVwVeBV0FVwVYBV8FVwVfBV4FOgVBBWAFOgVgBVkFWAVZBWAFWAVgBV8FQQVhBWAFQQVABWEFPgVbBUQFWwVaBWIFWgVcBWMFWgVjBWIFXAVdBWQFXAVkBWMFXQVlBWQFXQVeBWUFXgVfBWYFXgVmBWUFXwVgBWcFXwVnBWYFQAVFBWgFQAVoBWEFYAVhBWgFYAVoBWcFRAVpBUcFRAVbBWkFRQVIBWoFRQVqBWgFawVsBW0FbgVtBW8FcAVxBXIFbwVzBXQFbwV1BXMFdAV2BXcFdAVzBXYFdwV4BXkFdwV2BXgFeQV6BXsFeQV4BXoFewV8BX0FewV6BXwFfQV+BX8FfQV8BX4FfwWABXEFfwV+BYAFgQWCBYMFhAWFBYYFhAWHBYUFawWIBWwFawWDBYgFggWIBYMFggWJBYgFbAWIBYoFbAWKBW0FbQWKBYsFbQWLBW8FjAVyBY0FjAWNBY4FcQWPBY0FcQWNBXIFjgWQBYcFjgWNBZAFiAWRBYoFiAWSBZEFbwWTBXUFbwWLBZMFigWTBYsFigWRBZMFdQWTBZQFdQWUBXMFcwWUBZUFcwWVBXYFdgWVBZYFdgWWBXgFeAWWBZcFeAWXBXoFegWXBZgFegWYBXwFfAWYBZkFfAWZBX4FcQWABZoFcQWaBY8FfgWZBZoFfgWaBYAFjwWbBY0FjwWaBZsFjQWcBZAFjQWbBZwFkwWdBZQFkwWeBZ0FlAWfBZUFlAWdBZ8FlQWgBZYFlQWfBaAFlgWhBZcFlgWgBaEFlwWiBZgFlwWhBaIFmAWjBZkFmAWiBaMFmQWkBZoFmQWjBaQFpQWmBacFpQWoBaYFhAWpBaoFhAWGBakFqwWqBakFgQWsBYIFgQWmBawFqAWsBaYFqAWtBawFhgWFBa4FhgWuBakFhwWvBa4FhwWuBYUFggWwBYkFggWsBbAFiQWwBbEFiQWxBYgFhwWQBbIFhwWyBa8FrwWzBa4FrwWyBbMFiAW0BZIFiAWxBbQFsAW0BbEFsAW1BbQFkgW0BbYFkgW2BZEFkQW2BbcFkQW3BZMFmgW4BbkFmgW5BZsFkAWcBboFkAW6BbIFmwW5BboFmwW6BZwFtAW7BbYFtAW8BbsFkwW9BZ4FkwW3Bb0FtgW9BbcFtgW7Bb0FngW9Bb4FngW+BZ0FnQW+Bb8FnQW/BZ8FnwW/BcAFnwXABaAFoAXABcEFoAXBBaEFoQXBBcIFoQXCBaIFogXCBcMFogXDBaMFmgWkBcQFmgXEBbgFowXDBcQFowXEBaQFuAXFBbkFuAXEBcUFxgXHBaUFyAXJBcoFpQXLBagFpQXHBcsFzAWpBc0FzAXNBckFqAXOBa0FqAXLBc4FrQXOBc8FrQXPBawFqQWuBdAFqQXQBc0FrAXRBbAFrAXPBdEFzgXRBc8FzgXSBdEFrgWzBdMFrgXTBdAFsgXUBdMFsgXTBbMFsAXVBbUFsAXRBdUFtQXVBdYFtQXWBbQFsgW6BdcFsgXXBdQFuQXYBdcFuQXXBboF1AXZBdMF1AXXBdkFtAXaBbwFtAXWBdoFvAXaBdsFvAXbBbsFuwXbBdwFuwXcBb0FvQXcBd0FvQXdBb4FvgXdBd4FvgXeBb8FvwXeBd8FvwXfBcAFwAXfBeAFwAXgBcEFwQXgBeEFwQXhBcIFwgXhBeIFwgXiBcMFwwXiBeMFwwXjBcQFuQXFBeQFuQXkBdgFxAXjBeQFxAXkBcUF2AXlBdcF2AXkBeUF5gXnBegF6QXqBesF7AXoBe0F7gXvBeoF8AXtBfEF8gXzBe8F9AXxBccF9QXKBfMFxwXxBfYFygXJBfcFygX3BfMFxwX2BcsFyQXNBfcFywX4Bc4FywX2BfgFzQXQBfkFzQX5BfcFzgX6BdIFzgX4BfoF0gX6BfsF0gX7BdEF0AXTBfwF0AX8BfkF0QX9BdUF0QX7Bf0F1QX9Bf4F1QX+BdYF0wXZBf8F0wX/BfwF1wUABv8F1wX/BdkF1gUBBtoF1gX+BQEG2gUBBgIG2gUCBtsF2wUCBgMG2wUDBtwF3AUDBgQG3AUEBt0F3QUEBgUG3QUFBt4F4AUGBgcG4AUHBuEF4QUHBggG4QUIBuIF4gUIBgkG4gUJBuMF4wUJBgoG4wUKBuQF1wXlBQsG1wULBgAG5AUKBgsG5AULBuUFDAYNBg4GDwYQBhEGEgYRBhMGEgYUBhEGFQYWBhcGFQYXBhgGGQYYBhcGGQYXBhoGEgYbBucFEgYTBhsGFgbrBRwGFgYcBhcG5wUdBugF5wUbBh0G6wXqBR4G6wUeBhwG6AUdBu0F6gXvBR4G7QUdBvEF7wXzBR4G8QUdBh8G8wUgBh4G8QUfBvYF8wX3BSAG9gUhBvgF9gUfBiEG9wX5BSIG9wUiBiAG+AUjBvoF+AUhBiMG+gUjBiQG+gUkBvsF+QX8BSUG+QUlBiIG+wUmBv0F+wUkBiYG/QUmBicG/QUnBv4F/AX/BSgG/AUoBiUGAAYpBigGAAYoBv8F/gUqBgEG/gUnBioGAQYqBisGAQYrBgIGAgYrBiwGAgYsBgMGAwYsBi0GAwYtBgQGBAYtBi4GBAYuBgUGBQYuBi8GBQYvBjAGMAYvBjEGMAYxBgYGBgYxBjIGBgYyBgcGBwYyBjMGBwYzBggGCAYzBjQGCAY0BgkGCQY0BjUGCQY1BgoGAAYLBjYGAAY2BikGCgY1BjYGCgY2BgsGNwYpBjYGNwY2BjUGOAY5BjoGOwY8BjkGPQY+BjwGPwZABj4GQQZCBkAGQwZEBkIGRQZGBkQGRwZIBkYGSQZKBkgGEAZLBkwGEAYOBksGOAZNBg0GOAY6Bk0GDgZNBksGDgYNBk0GOgY5Bk4GOgZOBk0GOQY8Bk4GPAY+Bk4GPgZABk4GQAZCBk4GQgZEBk4GRAZGBk8GRAZPBk4GRgZIBk8GUAZRBlIGUAZSBkoGSAZKBlIGSAZSBk8GUQZTBlIGUQYZBlMGEAZUBhEGEAZMBlQGEwZUBlUGEwYRBlQGTAZLBlYGTAZWBlQGGQYaBlcGGQZXBlMGGgZYBlcGGgYXBlgGEwZZBhsGEwZVBlkGVQZUBloGVQZaBlkGFwYcBlsGFwZbBlgGGwZcBh0GGwZZBlwGWQZaBl0GWQZdBlwGHAYeBl4GHAZeBlsGXAZdBl8GHQZcBh8GHgYgBl4GHwZcBmAGXAZfBmAGIAZhBl4GHwZiBiEGHwZgBmIGYAZfBmMGYAZjBmIGIAYiBmQGIAZkBmEGIQZlBiMGIQZiBmUGIwZlBmYGIwZmBiQGYgZjBmYGYgZmBmUGIgYlBmcGIgZnBmQGJAZoBiYGJAZmBmgGJgZoBmkGJgZpBicGZgZqBmkGZgZpBmgGNwZrBmwGNwZsBikGJQYoBm0GJQZtBmcGKQZsBm0GKQZtBigGbgZnBm0GbgZtBmwGJwZvBioGJwZpBm8GKgZvBnAGKgZwBisGaQZxBnAGaQZwBm8GKwZwBnIGKwZyBiwGcQZzBnIGcQZyBnAGLAZyBnQGLAZ0Bi0GLQZ0BnUGLQZ1Bi4GLgZ1BnYGLgZ2Bi8GLwZ2BncGLwZ3BjEGMQZ3BngGMQZ4BjIGMgZ4BnkGMgZ5BjMGMwZ5BnoGMwZ6BjQGewZ6BnkGNwY1BnwGNwZ8BmsGNAZ6BnwGNAZ8BjUGewZrBnwGewZ8BnoGSwZ9Bn4GSwZNBn0GTQZ/Bn0GTQZOBn8GTgaABn8GTgZPBoAGTwaBBoAGTwZSBoEGUgaCBoEGUgZTBoIGSwaDBlYGSwZ+BoMGVAaDBoQGVAZWBoMGfgZ9BoUGfgaFBoMGfQZ/BoYGfQaGBoUGfwaABoYGgAaHBoYGgAaBBogGgAaIBocGUwZXBokGUwaJBoIGgQaCBokGgQaJBogGVwaKBokGVwZYBooGVAaLBloGVAaEBosGhAaDBowGhAaMBosGWAZbBo0GWAaNBooGiQaKBo0GiQaNBo4GWgaPBl0GWgaLBo8GWwZeBpAGWwaQBo0GjgaNBpAGjgaQBpEGXQaPBl8GXwaPBpIGXgZhBpMGXgaTBpAGkQaQBpMGkQaTBpQGXwaVBmMGXwaSBpUGYQZkBpYGYQaWBpMGlAaTBpYGlAaWBpcGYwaYBmYGYwaVBpgGZgaYBpkGZgaZBmoGlQaaBpkGlQaZBpgGZAZnBpsGZAabBpYGbgacBpsGbgabBmcGlwaWBpsGlwabBpwGagadBmkGagaZBp0GaQadBp4GaQaeBnEGmQafBp4GmQaeBp0GcQaeBqAGcQagBnMGewahBqIGewaiBqMGewajBmsGpAalBqMGpAajBqIGbgZsBqYGbgamBpwGawajBqYGawamBmwGpQacBqYGpQamBqMGcgZzBqcGcganBnQGoAaoBqcGoAanBnMGdAanBqkGdAapBnUGqAaqBqkGqAapBqcGdQapBqsGdQarBnYGqgasBqsGqgarBqkGdgarBq0GdgatBncGrAauBq0GrAatBqsGdwatBq8GdwavBngGrgawBq8GrgavBq0GewZ5Bq8GewavBqEGeAavBnkGsAahBq8GgwaxBrIGgwaFBrEGhQazBrEGhQaGBrMGhga0BrMGhgaHBrQGhwa1BrQGhwaIBrUGiAa2BrUGiAaJBrYGgwa3BowGgwayBrcGiwa3BrgGiwaMBrcGsgaxBrkGsga5BrcGsQazBroGsQa6BrkGswa0BroGtAa7BroGtAa1BrwGtAa8BrsGiQaOBr0GiQa9BrYGtQa2Br0GtQa9BrwGiwa+Bo8Giwa4Br4GuAa3Br8GuAa/Br4Gtwa5BsAGtwbABr8GuQa6BsEGuQbBBsAGugbCBsEGuga7BsIGuwa8BsMGuwbDBsIGjgaRBsQGjgbEBr0GvAa9BsQGvAbEBsMGvga/BsUGvwbABsUGwQbCBsYGwgbDBscGwgbHBsgGkQbJBsQGwwbEBskGwwbJBscGjwa+BpIGxQbABsoGwAbBBssGwAbLBsoGwQbGBssGxgbCBswGwgbNBswGwgbIBs0GkQaUBskGkga+Bs4GvgbFBs4GywbGBs8GxgbQBs8GxgbMBtAGzAbRBtAGzAbNBtIGzAbSBtEGkgbTBpUGkgbOBtMGlQbTBtQGlQbUBpoGzgbFBtQGzgbUBtMGxQbKBtUGxQbVBtQGygbLBtYGygbWBtUGywbPBtcGywbXBtYGzwbQBtgGzwbYBtcG0AbZBtgG0AbRBtoG0AbaBtkG0QbSBtsG0QbbBtoG0gbNBtwG0gbcBtsGzQbIBt0GzQbdBtwGyAbHBt4GyAbeBt0GlAaXBt8GlAbfBskGxwbJBt8GxwbfBt4GmgbgBpkGmgbUBuAGmQbgBuEGmQbhBp8G1AbVBuEG1AbhBuAG1QbWBuIG1QbiBuEG1gbXBuMG1gbjBuIG1wbYBuQG1wbkBuMG2AbZBuUG2AblBuQG2QbaBuYG2QbmBuUG2gbbBucG2gbnBuYG2wbcBugG2wboBucG3AbdBukG3AbpBugGpAbpBuoGpAbqBqUG3QbeBuoG3QbqBukGlwacBusGlwbrBt8GpQbqBusGpQbrBpwG3gbfBusG3gbrBuoGnwbsBp4GnwbhBuwGngbsBqAG4QbiBuwGoAbsBu0GoAbtBqgG4gbjBu0G4gbtBuwGqAbtBu4GqAbuBqoG4wbkBu4G4wbuBu0GqgbuBu8GqgbvBqwG5AblBu8G5AbvBu4GrAbvBvAGrAbwBq4G5QbmBvAG5QbwBu8GrgbwBvEGrgbxBrAG5gbnBvEG5gbxBvAGsAbxBvIGsAbyBqEG5wboBvIG5wbyBvEGpAaiBvIGpAbyBukGoQbyBqIG6AbpBvIG8wb0BvUG9gb3BvgG+Qb6BvgG+gb7BvgG+Ab7BvwG/Qb+BvsG+wb+Bv8GAAcBB/8GAAf/Bv4GAgcDB/8GAgf/BgEHBAcFBwYHBQcHBwYHAwcIB/8GAwcJBwgHCgcGBwsHDAcNBwgHDAcIBwkHDgcPBwgHDgcIBw0HEAcRBxIH8wYTBxQH8wYVBxMHFgcXBxgHFwcZBxgH8wYUB/QGFwf2BhkH9AYUBxoH9gb4BvwG9gb8BhkH9AYaBxsHGwcaBwUH+wb/BvwGBQcaBwcHHAcHBxoHBgcHBx0HBwceBx0HBgcdBwsHCwcdBx8HHwcdByAHHwcgByEHHwchByIHIwciByQHIgchByQHEQclBxIHEgclByYHEgcmBw8HCAcPByYHEwcnBygHKQcYByoHFAcoBysHFAcTBygHGAcZByoHFAcrBywHFAcsBxoHGQf8Bi0HGgcsBxwH/AYuBy0H/Ab/Bi4HCAcuB/8GBwccBx4HCAcvBy4HHgcwBx0HHQcwByAHIAcwBzEHIAcxByEHIQcxBzIHIQcyByQHEQczByUHJQczBzQHJQc0ByYHJgc0BzUHCAcmBzUHCAc1By8HJwc2BzcHOAcqBzkHJwc3BygHKAc3BysHOQcqBzoHKgc7BzoHKgcZBzsHGQc8BzsHGQctBzwHLAc9BxwHLAcrBz4HLAc+Bz0HLQc/BzwHQAdBB0IHPQc+B0MHLQcuBz8HHAc9B0QHPQdDB0QHHAdEBx4HHgdEB0UHRAdDB0UHRgcuBy8HRgcvB0cHHgdFBzAHNQdHBy8HRQdIBzAHMAdJBzEHSAdJBzAHSgcyB0kHMQdJBzIHSwdKB0kHTAdNBzMHMwdOBzQHTQdOBzMHNQdOB0cHNAdOBzUHTQdHB04HTwc5B1AHOQc6B1AHUQdQB1IHUAc6B1MHOgc8B1MHOgc7BzwHKwc3B1QHKwdUBz4HNwdVB1QHNwc2B1UHNgdWB1UHUgdQB1cHUAdTB1cHVQdWB0IHWAdZB1YHVgdZB0IHWgdSB1sHWgdbB1wHUgdXB1sHUwc8Bz8HQAdCB1kHXQdcB14HXAdbB14HVwdTB18HUwdgB18HUwc/B2AHPgdUB0MHVQdhB2IHVwdgB2MHRgc/By4HQwdUB0gHVAdiB0gHYgdhB0sHYQdkB0sHZQdjB2YHYwdgB0YHYAc/B0YHQwdIB0UHYgdLB0gHZwdmB2gHZgdjB2gHYwdGB2gHSAdLB0kHTAdpB00HagdoB2kHaAdNB2kHaAdGB00HRwdNB0YHawdsB20HawduB28HawdtB24HcAdxB3IHcgdzB3QHcgdxB3MHdAdzB3UHbQdsB24HcwdxB3UHawd2B3cHawdvB3YHbwd4B3YHeQdwB3IHcgd0B3oHeQdyB3oHdAd7B3oHawd8B2wHawd3B3wHbwd9B3gHbgd9B28HeAd9B34HcAd/B3EHdAd1B3sHfAeAB2wHbAeBB30HbAd9B24HcQd/B4IHcQeCB4MHcQeDB3UHdQeEB3sHdQeDB4QHgAeFB2wHbAeFB4EHgQeGB30HggeHB4MHgweHB4QHdgeIB4kHeQeKB4sHeQd6B4oHdgeJB3cHdweJB4wHdgd4B40HdgeNB4gHeAd+B40HeQeOB3AHeQeLB44Hegd7B4oHdwePB3wHdweMB48HcAeQB38HcAeOB5AHfAeRB4AHfAePB5EHfQeSB34HfweQB5MHfweTB4IHeweEB5QHeweUB5UHgAeWB4UHgAeRB5YHhQeWB5cHhQeXB4YHhQeGB4EHfQeGB5IHggeTB5gHggeYB4cHhAeHB5kHhAeZB5QHhweYB5kHiQeIB4wHjAeIB5oHiAeNB5sHiAebB5oHiwecB44HiwedB5wHiweKB50Higd7B54HjAefB48HjQd+B6AHjQegB5sHmgebB6AHmgegB6EHjgeiB5AHjgecB6IHnAedB6MHnAejB6IHeweVB54HjwekB5EHjwefB6QHnwelB6QHhgemB6AHhgegB5IHfgeSB6AHkAeiB5MHkweiB5gHlQeUB6cHlQenB54HqAeeB6cHqAenB6kHkQekB5YHpAelB5cHpAeXB5YHhgeXB6YHpQemB5cHlAeZB6cHqQenB5kHqQeZB5gHigeeB50HjAeaB6oHnweMB6oHmgehB6oHnQeoB6MHngeoB50HnweqB6UHpQeqB6EHpQehB6YHpgehB6AHogejB5gHmAejB6kHqAepB6MHqwesB60HrgevB7AHqwexB7IHqweyB6wHrwezB7AHrAe0B60Hswe1B7AHsQe2B7IHqwe3B7gHuQe4B7cHqwetB7cHuQe3B7oHrQe7B7cHuge3B7sHrge8B70HrgewB7wHvge8B78Hvge9B7wHsAfAB7wHvwe8B8AHqwe4B8EHrQfCB7sHuwfCB8MHrge9B8QHwwfEB70HsAfFB8AHqwfBB7EHrQfGB8IHwgfHB8MHwgfGB8cHrgfIB68HrgfEB8gHwwfIB8QHwwfHB8gHsAfJB8UHsQfBB8oHrQe0B8YHsAe1B8kHsQfKB8sHywfKB8wHtAfNB8YHxgfNB8cHrwfOB88HrwfIB84HxwfOB8gHygfQB8wHzAfRB80HzAfQB9EHzgfSB9MH0wfSB9QH0wfUB8kHugfVB7kHvge/B9YHuQfXB7gHuQfYB9cHuge7B9kHugfZB9UHuwfaB9kHuwfDB9oHvgfbB70HvgfWB9sHwwfbB9oHwwe9B9sHvwfAB9wHvwfcB90HuAfXB8EHwAfFB9wHxQfJB9wHwQfeB8oHwQfXB94HyQffB9wHzQfgB+EHzQfhB8cHxwfhB+IHxwfiB84HygfeB9AHzQfRB+AH0AfjB9EHzgfiB9IH0gfkB9QHyQfUB98HuQfVB9gHvwfdB9YH2AflB9cH2AfmB+UH2AfVB+YH1QfZB+cH1QfnB+YH2QfaB+cH1gfoB9sH2gfbB+gH1gfpB+gH1gfdB+kH3QfcB+oH3QfqB+kH5gfnB+sH5wfaB+sH2gfoB+wH6AfpB+wH5QfmB+0H1wflB+4H5QftB+4H7QfmB+8H5gfrB+8H2gfsB/AH7AfpB/EH6QfqB/EH1wfuB94H3AffB/IH3AfyB+oH8QfqB/IH6wfaB+EH6wfhB+8H2gfwB+EH8AfsB/EH7QfvB/MH4AfzB+EH7wfhB/MH4QfwB+IH3gf0B9AH3gfuB/QH0Af0B+MH7gftB/QH7QfzB/QH4AfRB+MH4AfjB/MH8wfjB/QH4gf1B9IH4gfwB/UH0gf1B+QH8AfxB+QH8AfkB/UH3wfUB+QH3wfkB/IH8QfyB+QH9gf3B/gH+Af3B/kH+Af5B/oH+gf5B/sH/Af9B/4H/Af+B/8H/wf+BwAI/wcBCAII/wcACAEIAggBCAMI9gcECPcH9gcFCAQI9wcECAYI9wcGCPkH+QcGCPsH/gf9BwAI/QcHCAAIAAgHCAgIAAgICAEI+AcJCAoI+AcLCAkIDAj/Bw0I/wcCCA0I9gf4BwoI+Af6BwsI+gf7Bw4I/AcPCP0H+wcQCA4IAwgBCBEIBAgFCBIIBAgSCAYI+wcGCBMI+wcTCBAIAQgICBQIAQgUCBEIEQgUCBUIEggWCAYIBggWCBMI/QcXCAcI/Af/BwwIDQgCCBgICggZCBoICwj6BxsIAggDCBwIAggcCBgICggaCPYH+gcOCBsI/AcdCA8IAwgRCBwI9gcaCAUIBQgeCBIIDwgXCP0HEggeCB8IEwggCBAIFwghCAcIFggiCBMICQgLCCMIDAgNCCQIDQgYCCQICggJCBkIDAgdCPwHHAgRCCUIGggmCAUIDggQCCcIBQgmCB4IEAggCCcIDwgoCBcIEQgVCCUIFwgoCCkIEwgqCCAIEwgiCCoIKQgrCBcICQgsCC0ICQgjCCwICwguCCMIDAgkCC8IJAgYCDAIGQgtCDEIGQgJCC0ICwgbCC4IDAgvCB0IGQgxCDIIGAgcCDMIGAgzCDAIGQgyCBoIHQg0CA8IHQg1CDQIHAglCDMIGggyCCYIJgg2CB4IDwg0CCgINAg3CCgIJQgVCDgIHgg2CDkIKAg6CCkIOwg8CBUIOAgVCDwIKgg9CCAILwgkCD4IJAgwCD8IHQgvCD4ILggbCEAIHQg+CDUIMAgzCEEIMQhCCDIIGwgOCEAINQhDCDQIMghCCCYIDggnCEAIJQg4CDMIJghCCDYIOQg2CEQIKAg3CEUIKAhFCEYIKAhGCDoIOQhHCEgIOQhECEcIRAhJCEcISghLCDwITAg8CEsITAhLCE0IIwhOCCwIIwguCE4IPggkCD8ILQgsCDEIPgg/CE8IPwgwCEEILghACE4IPghQCDUIMQhRCFIIMQhSCEIINQhQCEMIQAgnCFMIMwg4CFQINAhDCDcIPAhUCDgIRAg2CFUIJwggCFYIPQhXCFYIPQhWCCAIWAhUCDwIWAg8CEwIRAhVCFkIMQgsCFEILAhOCFEIPghPCFAITwhaCFAITwg/CFsIPwhBCFsIQAhTCFwITghACFwIQQgzCFsIQwhQCF0IMwhUCFsIQgheCDYIQghSCF4IVghfCFMIVghTCCcIQwhgCDcIQwhdCGAINgheCFUIVQheCGEIYQheCGIIYwhiCF8IYwhfCFcIVwhfCFYINwhkCEUINwhgCGQIRQhkCEYIRghkCGUIZghUCFgIUQhOCGcITwhbCFoIUQhoCFIIUQhnCGkIUQhpCGgITghcCGcIUAhaCGoIUAhqCF0IXAhTCGsIXAhrCGcIaQhnCGsIaghaCGwIaghsCF0IWghbCGwIWwhUCGwIUghoCF4IaAhtCF4IaAhpCG0IUwhfCGsIXwhtCGsIaQhrCG0IYAhdCGQIXQhsCGQIbAhmCGQIbAhUCGYIXghtCGIIYghtCF8IZAhmCGUIZQhmCFgIbghvCHAIbghxCG8IcghzCHQIcgh1CHMIcQh2CG8IcQh3CHYIbwh4CHkIbwh2CHgIdQh6CHMIdQh7CHoIcwh8CH0Icwh6CHwIbgh+CHEIcAhvCH8IbghwCH8Ibgh/CH4IbwiACH8Ibwh5CIAIcgiBCHUIdAhzCIIIcgh0CIIIcgiCCIEIcwiDCIIIcwh9CIMIcQiECHcIcQh+CIQIdwiECIUIdwiFCHYIeQh4CIYIeQiGCIAIdgiFCIYIdgiGCHgIdQiHCHsIdQiBCIcIewiHCIgIewiICHoIfQh8CIkIfQiJCIMIegiICIkIegiJCHwIfgiKCIsIfgh/CIoIfwiMCIoIfwiACIwIgQiNCI4IgQiCCI0IggiPCI0IggiDCI8IfgiLCIQIhAiLCIUIgAiGCIwIhQiLCIwIhQiMCIYIigiMCIsIgQiOCIcIhwiOCIgIgwiJCI8IiAiOCI8IiAiPCIkIjQiPCI4IkAiRCJIIkQiTCJIIlAiVCJYIlwiRCJAIlwiYCJEIkAiSCJkImQiSCJoImwicCJQImwidCJwIlQiUCJwImwieCJ8ImwiUCJ4IkQiYCJMIkwigCJIInAihCJUIlQiiCJYIlAiWCJ4IkgigCKMIkgijCJoIoQikCJUIlQikCKIIpQiXCJAIkAiZCKYIpgiZCKcImwioCJ0ImwifCKgImAipCJMIogiqCJYIlgiqCJ4IkwipCKAIpAirCKIIkAisCKUIkAimCKwIpginCKwInQioCK0IpQiuCJcIqAifCK8IlwiwCJgIlwiuCLAImQiaCLEImQixCKcInQiyCJwInQizCLIInwieCLQInwi0CK8ImAiwCKkInAiyCKEIqgi0CJ4IqQi1CKAIoAi2CKMIoQirCKQIqwi3CKIIqgiiCLcIpQisCLgIuQidCK0IrQioCLoIuQizCJ0IqAivCLoIugivCLsIrgi8CLAIrwi0CL0IsAi+CKkIsQiaCL8IvQi0CKoIqQi+CLUImgijCL8IvwijCMAIsgjBCKEIoAi1CLYIowi2CMAIoQjBCKsIqwjCCLcIpwjDCMQIuQjFCMYIrQi6CMcIrgilCMgIuQjGCLMIugi7CMcIrgjICLwIpwixCMkIsgizCMoIrwi9CLsIvAi+CLAIsgjKCMEIwQjCCKsIwgjLCLcItwjLCKoIpQjMCMgIpQi4CMwIzQitCMcIwwinCM4IpwjJCM4IxgjPCLMIswjPCNAIyAjRCLwIygizCNII0AjSCLMIuwi9CNMIvAjRCL4IsQi/CMkIvQiqCNMItQjUCLYIqgjLCNUIuAjWCMwI1wjNCNgIzQjHCNgIzAjZCMgIyAjZCNEIxwi7CNoI2AjHCNoI2gi7CNMI0QjbCL4IyQi/CNwI0wiqCNUIvgjdCLUItQjdCNQIvwjACN4ItgjUCN4ItgjeCMAIygjfCMEIwQjfCMII4AjhCOII4wjYCOEIzgjJCOQI4QjYCNoI2QjlCNEI2gjTCOYI0QjlCNsI0wjVCOYIvwjnCNwIygjSCOgIvwjeCOcIygjoCN8I3wjpCOoI3wjqCMIIwgjqCMsI5AjJCOsI0AjsCO0I4QjaCO4IyQjcCOsI0AjtCNII7gjaCOYI0gjtCO8I5gjVCPAI2wjxCL4IvgjxCN0I0gjvCOgIywjwCNUI1AjdCPII1AjyCN4I6AjpCN8IzAjzCNkIzAjWCPMI1gjkCPMI5AjrCPMI7Qj0CPUI7QjsCPQI7AjiCPQI4gjuCPQI4gjhCO4I2Qj2COUI2QjzCPYI9AjuCPcI2wjlCPgI5Qj2CPgI3Aj5COsI7Qj1CO8I9wjuCPAI9wjwCPoI5gjwCO4I2wj4CPEI3AjnCPkI7wj7COgI8QjyCN0I8gj8CN4I/AjnCN4I6Aj7COkI+wj9COkI6Qj9CP4I6Qj+COoIywj+CPAI6gj+CMsI9gjzCPgI8wj/CPgI8wjrCP8I6wj5CP8I9Qj7CO8I9QgACfsI9Qj0CAAJ9Aj6CAAJ9Aj3CPoI8Qj4CPII+Aj/CPII/wj5CPwI/wj8CPII/Aj5COcI/Qj7CP4I+wgACf4I+gjwCP4IAAn6CP4IAQkCCQMJBAkFCQYJBwkGCQUJCAkJCQoJBAkLCQwJBAkGCQsJCQkDCQ0JCQkNCQoJDAkLCQ4JAwkCCQ0JDwkQCQIJDgkRCRIJDwkTCRAJBwkFCRQJFQkKCRYJCgkNCRYJAgkXCQ0JDgkLCREJGAkZCRAJAgkQCRcJEAkZCRcJEgkaCRsJGAkcCRkJHQkeCR8JHgkWCR8JHgkVCRYJBwkgCQYJBgkgCQsJDQkXCRYJEQkaCRIJGwkaCSEJGwkhCSIJIwkkCRwJHAkkCRkJFAklCSYJHwknCSgJBwkmCSkJBwkUCSYJHwkqCScJHwkWCSoJBwkpCSAJIAkRCQsJFgkXCSsJFwkZCSsJIwksCSQJJgklCS0JLgkvCTAJLgkoCS8JKAknCS8JJwkqCTEJKgkWCTEJFgkrCTEJGgkRCTIJGgkyCSEJIQkyCTMJNAk1CTYJNAk2CSwJLAk2CSQJJAkrCRkJJgktCTcJLQk4CTcJLQk5CTgJOgkwCS8JLwknCTEJJgk7CSkJKQk8CSAJKQk7CTwJPQkxCSsJIAk8CREJEQk8CTIJMgk+CTMJPwlACUEJPwlBCTUJNQlBCTYJKwkkCUIJNglCCSQJJgk3CTsJOgkvCUMJPAlECTIJKwlCCT0JRQlGCUcJRQlHCUAJQAlHCUEJQQlCCTYJOAlICTcJSQlDCUoJQwkvCUsJLwkxCUsJMQk9CUsJSwk9CUwJPAlNCUQJPQlCCU4JMwk+CU8JTwlQCVEJUglTCUcJUglHCUYJRwlOCUEJQQlOCUIJNwlUCTsJNwlICVQJVQlKCUwJSglDCVYJQwlLCVYJVQlMCVcJOwlNCTwJPgkyCUQJPglECU8JWAlQCVkJTwlECVAJWglbCVMJOwlUCVwJSAldCVQJTAlKCV4JSglWCV4JXQlfCWAJXQlgCVQJXwlhCWAJXwliCWEJYwlkCWUJYwlXCWQJVwlMCWQJSwlMCVYJZglZCWcJaAlpCVsJWQlQCUQJUwlqCUcJRwlqCU4JPQlOCWoJVAlgCVwJXglWCUwJOwlcCU0JZQlkCWsJYQlsCW0JZQlrCW4JbwlMCT0JbAlnCXAJbAlwCW0JZwlZCU0JZwlNCXAJWQlECU0JaQlxCVsJWwlxCXIJWwlqCVMJWwlyCWoJcgk9CWoJZAlMCW8JXAlgCXMJYAlhCXQJYAl0CXMJXAlzCU0JYQltCXQJZAlvCT0JbglxCWkJcQk9CXIJdAltCU0Jcwl0CU0JZAk9CWsJbQlwCU0JbglrCXEJawk9CXEJdQl2CXcJeAl5CXUJeAl6CXkJdQl5CXYJewl8CX0Jewl4CXwJfgl9CXwJeAl1CXwJfgl8CX8JdQmACXwJfwl8CYAJdQmBCYAJdQl3CYEJfwmACYEJewl9CYIJgwmCCX0JgwmECYIJewmCCYUJewmFCXgJdwmGCYEJdgmHCYYJdgmGCXcJgQmGCYgJeAmFCXoJggl6CYUJdgl5CYcJhwmJCYYJhwl5CYkJhgmJCYgJggmKCXoJggmLCYoJegmKCXkJeQmMCYkJiwmNCYoJigmOCXkJigmNCY4JeQmOCYwJjQmPCY4JfwmQCX4JkQmSCZMJkQmUCZIJgwl+CZIJgwl9CX4JkwmSCX4JfwmBCZAJgQmVCZAJgQmICZUJkAmVCZYJlgmVCZcJlgmXCZgJmAmXCZkJmgmbCZwJmgmdCZsJnAmbCZQJlAmbCZ4JgwmSCYQJlAmECZIJlAmeCYQJlQmICZcJlwmICZ8JlwmgCZkJlwmfCaAJmQmhCaIJmQmgCaEJnQmjCZsJmwmkCZ4JngmkCYQJiQmlCYgJnwmmCaAJoAmmCaEJowmnCZsJowmoCacJmwmnCaQJpAmpCYQJggmpCYsJggmECakJiQmMCaUJpQmqCYgJiAmrCZ8JiAmqCasJnwmsCaYJnwmrCawJiwmpCa0JiwmtCY0JjAmuCaUJjgmvCa4JjgmuCYwJpQmwCaoJpQmuCbAJjQmtCY8JqQmPCa0JqQmxCY8JjwmvCY4JrwmyCa4JjwmzCa8JrwmzCbIJkwl+CbQJfgm1CbQJfgmQCbUJkAmWCbUJmgm2CbcJmgmcCbYJuAm3CbYJkQm2CZQJnAmUCbYJuAm2CZEJmQm5CZgJmQmiCbkJmAm5CboJmgm3CZ0JuwmdCbcJogmhCbwJogm8CbkJuQm9Cb4JuQm8Cb0JnQm/CaMJowm/CagJoQmmCcAJoQnACbwJpgmsCcAJvAnBCb0JvAnACcEJnQnCCb8JvwnDCagJvwnECcMJqAnDCacJpAmnCcUJpAnFCakJrgnGCbAJqwnHCawJqwmqCccJrAnICcAJrAnHCcgJwwnJCacJpwnJCcoJpwnKCcUJqQnFCbEJrgmyCcYJxgnLCbAJsAnLCaoJqgnLCccJsQnFCcwJygnMCcUJsQnMCc0JsQnNCY8JjwnNCbMJsgnOCcYJswnOCbIJxgnOCc8JzAnQCc0JzQnRCbMJswnSCc4JswnRCdIJkQmTCdMJkwm0CdMJtQmWCdQJmAm6CdUJuwm4CdYJuwm3CbgJuQnXCboJuQm+CdcJ1Qm6CdcJuwnYCZ0JuwnWCdgJ2QnYCdYJvgm9CdoJvgnaCdcJ1wnbCdwJ1wnaCdsJnQnYCd0JvQnBCdoJnQndCcIJvwnCCcQJwAnICcEJxAneCcMJyAnHCd8J3gngCcMJwwnhCckJwwngCeEJyQniCcoJyQnhCeIJygniCeMJygnjCcwJxgnPCcsJzgnkCc8JywnPCeUJywnmCccJywnlCeYJxwnmCd8JzAnnCdAJzAnjCecJ4wniCecJ0AnnCegJ0AnoCc0JzQnoCdEJzgnSCekJzgnpCeQJ0QnpCdIJ5wnqCegJ6AnrCdEJ0QnsCekJ0QnrCewJuAmRCe0JlgmYCe4JmAnvCe4JmAnVCe8J8AnxCfIJ8AnzCfEJuAnyCdYJ2QnyCfEJ2QnWCfIJ1QnXCfQJ1Qn0Ce8J1wn1CfQJ1wncCfUJ7wn1CfYJ7wn0CfUJ9gn1CfcJ2Qn4CdgJ2QnxCfgJ8wn4CfEJ3AnbCfUJ9QnbCfcJ2An4Cd0J2gnBCfkJ2gn5CdsJwgn6CcQJwgndCfoJ3Qn7CfoJwQnICfkJxAn6CfwJxAn8Cd4JyAn9CfkJ3wn9CcgJ3gn+CeAJ3gn8Cf4J4An+Cf8J4An/CeEJ4QkACuIJ3wnmCQEK3wkBCv0J/QkBCgIK/wkDCuEJ4QkDCgAK4gkACgQK4gkECucJ6QkFCuQJzwnkCeUJ5QkGCuYJ5gkGCgEK5wkHCuoJ5wkECgcKAAoHCgQK6gkHCggK6gkICugJ6AkICusJ6QnsCQkK6QkJCgUK6wkJCuwJBQoJCgoKBwoLCggKCAoMCusJ6wkNCgkK6wkMCg0K8gm4CQ4KuAkPCg4KuAntCQ8KkQkQCu0JkQnTCRAK0wm0CREKlgnuCdQJ7gnvCRIK9gn3CRMKFAr4CfMJ9wnbCRUK9wkVChMKEwoVChYK+An7Cd0J2wn5CRcK+QkYChkK+QkZChcK+gkaCvwJ+wkaCvoJ+Qn9CRgK/AkaChsK/AkbCv4J/QkCChgK/gkcCv8J/gkbChwK/wkcCh0K/wkdCh4K/wkeCgMKAwoeCgAKBQofCuQJ5AkfCuUJ5QkfCgYKAQoGCiAKAQogCgIKAAohCgcKBQoKCh8KCQoiCgoKHwojCgYKBgojCiAKBwohCgsKCwokCggKCAokCiUKCAolCgwKCQoNCiIKDAolCg0K8AnyCSYK8gkOCicKDwooCg4KDwrtCSkK7gkSCioKEgrvCSsK7wksCisK7wn2CSwK8AkmCvMJFAomCi0KFArzCSYK9gkTCi4K9gkuCiwKEwovCi4KEwoWCi8KLAovCjAKLAouCi8KFAoxCvgJFAotCjEKFgoVCjIKFgoyCi8KFQoXCjIK2wkXChUK+AkzCvsJ+AkxCjMKGAo0ChkKGgo1ChsK+wk1ChoKGAoCCjQKGwo1CjYKGwo2ChwKAgo3CjQKIAo3CgIKHAo4Ch0KHAo2CjgKHQo5Ch4KHgo5CjoKHgo6CgAKAAo6CiEKCgoiCjsKCgo7Ch8KHwo7CjwKHwo8CiMKIAojCj0KIAo9CjcKHQo+CjkKIQo/CgsKIQo6Cj8KCwo/CkAKCwpACiQKIgoNCkEKJQpCCkEKJQpBCg0KIgpBCjsKPApDCiMKPwokCkAKPwpECiQKJApFCkIKJApCCiUKQgpGCkEKJwoOCkcKLAowCkgKJgpJCi0KMQpJCkoKMQotCkkKSwpJCiYKSwpKCkkKMAovCkwKMApMCkgKLwpNCkwKLwoyCk0KSApNCk4KSApMCk0KMgoXCk8KMQpQCjMKMwpRCvsJGQpSChcK+wlRClMKUQpUClMKGQpVClIKNApVChkKUgpVClYK+wlTCjUKNQpTClcKNApYClUKNQpXCjYKNAo3ClgKOwpZCjwKHQpaCj4KOApaCh0KOQo+ClsKOQpbCjoKPgpaClsKOgpcCj8KQQpdCjsKOwpdClkKPApZCkMKIwpDCl4KQwpZCl4KIwpeCj0KPwpfCkQKPwpcCl8KRApfCkUKRApFCiQKRQpgCkIKQQpGCl0KQgpgCkYKRQphCmAKJgpiCksKJgryCWIK8gljCmIK8gknCmMKLApICmQKSApOCmQKSwplCkoKTgpNCmYKSgpnCjEKSgplCmcKaApnCmUKaAppCmcKTQoyCmoKTQpqCmYKZgpqCmsKMQpnClAKMgpPCmoKMwpUClEKMwpQClQKUApsClQKFwpSCk8KUgpWCk8KUwptClcKVwpuCjYKNgpuCjgKWAo3Cm8KWApvCnAKPQpvCjcKOApxCloKOApuCnEKWgpxCnIKWgpyCnMKWgpzClsKWwpzCnQKWwp0CjoKOgp0ClwKXQp1ClkKWQp1CnYKWQp2CncKWQp3Cl4KPQp4Cm8KXgp3CngKXgp4Cj0Kcgp5CnMKXAp6Cl8KdAp6ClwKXwp6CnsKXwp7CkUKXQpGCnwKYAp9CnwKYAp8CkYKXQp8CnUKdgp+CncKRQp7CmEKegphCnsKegp/CmEKYQp9CmAKfQqACnwKSwqBCoIKSwpiCoEKLApkCisKSwqDCmUKSwqCCoMKaAqDCoQKaAplCoMKhQqDCoIKhQqECoMKTgpmCoYKTgqGCmQKZgqHCoYKZgprCocKZAqHCogKZAqGCocKaAqECmkKawpqCocKaQqJCmcKagpPCooKTwpWCosKVAptClMKVAqMCm0KVgpVCo0KWAqNClUKVgqNCosKbQqOClcKVwqOCo8KcAqNClgKVwqPCm4KbgqQCnEKcQqQCnIKcwqRCnQKdQqSCnYKdwqTCngKcgqUCnkKkAqUCnIKcwp5CpUKcwqVCpEKeQqUCpUKdAqRCnoKfAqWCnUKdgqXCn4KdgqSCpcKkgp1CpcKdwp+CpMKfgqXCpMKfwqYCmEKYQqYCpkKYQqZCn0KfAqACpYKfQqZCoAKhQqaCoQKiAqHCpsKhAqcCmkKhwpqCp0KaQqcCokKagqKCp0KZwqeClAKZwqJCp4KigpPCp8KUAqgCmwKUAqeCqAKTwqhCp8KiwqhCk8KbAqMClQKoAqMCmwKjAqOCm0KbgqPCqIKbgqiCpAKcApvCqMKeAqjCm8KlAqkCpUKlQqkCpEKkQqkCqUKkQqlCnoKlwqmCpMKkwqmCngKegqlCn8KfwqlCpgKmAqnCpkKmQqnCqgKlgqACqkKmQqoCqkKmQqpCoAKnwqhCqoKoAqrCowKoQqLCqwKjAqrCq0KjAqtCo4KiwquCqwKjQquCosKjgqtCq8KjgqvCo8KjQqwCq4KjwqvCrEKjQpwCrAKcAqyCrAKjwqxCqIKcAqjCrIKogqzCpAKkAqzCrQKkAq0CpQKlAq0CqQKlgq1CnUKdQq1CpcKlwq1CqYKowp4CrYKpgq2CngKpQq3CqcKpQqnCpgKlgqpCrgKqAq4CqkKlgq4CrkKngq6CqAKugq7CqAKqgqhCrwKoAq7CqsKrwq9CrEKsQq9CqIKsgqjCr4KtAq/CqQKpAq/CsAKpArACsEKpArBCqUKlgq5CrUKtQrCCqYKpgrCCrYKowq2Cr4KpQrBCrcKtwrBCsMKtwrDCqcKqArECrgKpwrECqgKxQrGCscKyArJCsoKywrHCroKzAq8Cs0KzArNCskKvAqhCs4KvArOCs0KoQqsCs4KrAquCs8KrArPCtAKsArPCq4KsgrRCrAKvQrSCqIKogrSCtMKsgq+CtEKogrUCrMKogrTCtQKswrUCtUKswrVCrQKtArVCr8KuQrWCrUKtQrWCsIKwQrXCsMKxArYCrgKwwrZCqcKwwrXCtkKpwrZCsQKxgraCscKxwraCroKyQrNCsoKugraCrsKuwrbCqsKqwrcCq0KqwrbCtwKrArQCs4K3QrOCtAK3QrQCs8KrQrcCq8KrwrcCt4KrwreCr0KzwqwCt8KsArRCt8K0Qq+CuAKvwrhCsAKwArhCuIKwAriCsEKuQrjCtYK1grkCsIKwgrkCuUKwgrlCrYKtgrlCr4KwQriCuYKwQrmCtcK2ArnCrgKuArnCuMKuArjCrkK2ArECugK2QroCsQK6QrqCusK6QrsCuoK7QruCuwK7wrwCvEK8AryCvMK6Qr0CvUK6QrrCvQK8gr2CvcK8gr3CvMK9Qr4CvkK9Qr0CvgK+Qr4CvoK+Qr6CsYK9gr7CvwK9gr8CvcKygr9CvwKygr8CvsKxgr6CtoKygrNCv4Kygr+Cv0KuwraCv8KzQrOCv4KzgrdCv4Kuwr/CtsK2woAC9wK3QrPCgEL3AoAC94KvQreCgILzwrfCgEL0QoDC98KBAsBC98KBAvfCgMLvQoFC9IKvQoCCwUL0goFC9MK0QrgCgML0woFC9QK1QrhCr8K4Aq+CuUK5goGC9cK2AroCgcL2AoHC+cK5woHC+MK1woIC9kK1woGCwgL2QoIC+gK6wrqCgkLCgvxCgsL8QrwCgsL8ArzCgwL6woNC/QK6woJCw0L8wr3Cg4L8woOCwwL9AoPC/gK9AoNCw8L+AoPC/oK9wr8ChAL9woQCw4L/QoQC/wK+gr/CtoK/woRC9sK2woRCwALBQsSC9QK1AoSCxML1AoTC9UK1QoTC+EK4QoUC+IK4woVCxYL4woWC9YK1goWCxcL1goXC+QK5AoXC+UKFAvmCuIK5goICwYL6AoYCwcLFQvjCgcLCAsYC+gK7AoZC+oK7AruChkLCgsLCxoLCQsbCw0LDAsOCxwLDQsbCw8LDwsbCx0LDwsdC/oKDgsQCx4LDgseCxwL/QofCx4L/QoeCxAL+gogC/8K+godCyAL/QohCx8L/Qr+CiEL/wogCxEL/grdCiIL/goiCyEL3QojCyILEQskCwAL3QoBCyUL3QolCyMLAAsmC94KAAskCyYLAQsECyUL3gomCycL3gonCwILBAsDCygLAgsnCwULAwvgCigLBQspCxILEgspCxMLEwsqC+EK4QoqCysL4QorCxQLFQssCxYL4ArlCi0LFwstC+UK5goUCy4L5gouCwgLCAsuCxgLGAsVCwcLCQvqCi8LGQswC+oKMQsaCzILGgsLCzIL8AozCwsL8AoMCzMLCQsvCxsLGwsvCzQLDAscCzMLHgszCxwLGws1Cx0LGws0CzULHgsfCzYLHQs1CyALHwshCzYLIAs3CxELNws4CxELIgsjCzkLEQs4CyQLOAs6CyQLIwslCzkLOQslCzsLJAs6CyYLJQsECzsLOwsECygLJgs6CycLOgs8CycLJws9CwULBQs9CykLKAvgCj4L4Ao/Cz4LKQtACxMLEwtACyoLQQsrCyoLFQtCC0MLFQtDCywLFgssC0QLFgtECxcL4AotCz8LFwtECy0LRAs/Cy0LFAtFCy4LLgtGCxgLFQtHC0ILGAtHCxULLwvqCkgL6gowC0kLSgsyC0sLMgsLC0sLCwszC0wLHgtNC0wLHgtMCzMLNAtOCzULNQtOC08LNAtQC08LNAtPC04LHgs2C1ELHgtRC00LNQtSCyALNQtPC1ILNgshC1MLIAtSCzcLIQsiC1MLNwtUCzgLOAtVCzoLOgtWCzwLOwsoC1cLPAtYCycLJwtYCz0LPQtZCykLWAtZCz0LKQtZC1oLKQtaC0ALQQtbC1wLQQtcCysLRAtdCz8LQAtaC14LQQsqC14LQQteC1sLQAteCyoLWgtbC14LKwtcC18LKwtfCxQLQgtgC0MLYQtgC0ILQwtiCywLRAtiC10LLAtiC0QLQwtdC2ILFAtfC0ULRQtGCy4LXwtjC0YLXwtGC0ULRgtHCxgLLwtIC2QL6gplC0gL6gpJC2ULZgtLC2cLLwtkCzQLTQtoC0wLUAtpC08LTQtRC2gLNgtqC1ELTwtpC1ILNgtTC2oLUgtUCzcLUwsiC2sLVAtVCzgLIgs5C2sLbAs5CzsLbAs7C1cLOgtVC1YLVQttC1YLPAtuC1gLPAtWC24LWAtuC28LVwsoC3ALPgs/C3ALPgtwCygLWAtvC1kLWQtvC3ELWQtxC1oLbwtyC3ELWgtxC3MLWgtzC1sLWwtzC1wLYQt0C2ALYAt0C0MLQwt0C3ULQwt1C10LXQt1Cz8Ldgs/C3ULXAt3C18LXwt3C3gLXwt4C2MLRwt5C2ELRwthC0ILYwt4C0YLRgt4C3kLRgt5C0cLZAtIC3oLSQt7C2ULfAt9C34LfAtnC30LZwtLC30LSwsLC30LCwt/C30LCwtMC38LZAuACzQLNAuAC4ELNAuBC1ALUQuCC2gLaAuCC0wLUAuDC2kLUAuBC4MLgQuEC2kLgQtpC4MLUQtqC4ULaQuGC1ILagtTC4cLiAtqC4cLUguGC1QLVAuGC4kLUwtrC4cLawuKC4cLVAuLC1ULVAuJC4sLaws5C2wLawtsC4oLVQuLC20LjAtsC1cLbQtuC1YLbguNC28LbwuNC3ILdguOCz8LPwuOC3ALcguPC3ELcQuPC5ALcQuQC3MLcguQC48LcwuQC5ELcwuRC1wLXAuRC5ILYQuTC5QLlQuUC5MLYQuUC5YLYQuWC3QLlQuWC5QLdAuWC3YLdAt2C3ULXAuSC3cLdwuXC3gLkguYC5cLkguXC3cLeAuXC3kLYQuZC5MLeQuZC2ELmgubC5wLnQueC5sLnQt+C54Lfgt9C54LfwtMC58LZAt6C4ALgAuEC4ELUQuFC4ILggufC0wLfwufC4ILhAugC2kLhQtqC4gLaQugC6ELaQuhC4YLiAuHC6ILhguhC4kLhwuKC6ILiQujC4sLiwujC20LbAukC4oLjAukC2wLbQujC6ULjAtXC6YLjAumC6QLbQunC24LbQulC6cLVwtwC6YLcAuOC6YLbgunC40LjQuoC3ILpwuoC40LcguoC6kLcgupC5ALkAupC5ELlguqC3YLdguqC44LkQurC5ILkgurC6wLkgusC5gLlQuTC60LmQuuC60LmQutC5MLmAusC5cLlwusC3kLmQt5C64LeQusC64LrwuuC6wLSAtlC3oLewuwC7ELsgueC7MLsgucC54LnAubC54LfQu0C54LfQu1C7QLfQt/C7ULgAu2C4QLhAu2C7cLhQu4C7kLhQu5C4ILhQuIC7gLiAu6C7gLiAuiC7oLuwu6C6ILuwuiC7wLoQujC4kLoQu9C6MLoguKC6QLogukC7wLowu+C6ULowu/C74LpAumC8ALpgvBC8ALpQu+C6cLpwvCC6gLvgvDC8ILvgvCC6cLqAvCC8QLqAvEC6kLqQvEC8ULxgvHC8ULxgvFC8QLlgvIC8kLygvJC8gLlgvJC6oLpguOC8ELywvBC44LywuOC6oLqQvFC5ELkQvFC8wLxQvNC8wLlQvOC8gLzwvIC84LlQvIC5YLkQvMC6sLqwuvC6wLzAuvC6sLrwvQC64LlQutC9ELlQvRC84LrgvQC9ELrgvRC60L0AvOC9ELZQt7C9ILsQvTC9QL1QvWC9cL2AuzC9YLtQt/C9kLegvaC4ALegvbC9oLgAvaC7YLfwuCC9wLfwvcC9kLuQvcC4ILhAvdC6ALhAu3C90LoAvdC94LtwvfC94LtwveC90L3wvgC94L4QviC7sL4Qu7C+MLuAu6C+ILuwviC7oLoAvgC6ELoAveC+ALoQvgC70L4wu7C7wLvQvgC+QLvAvlC+MLvQvmC6MLvQvkC+YLvAukC+ULowvmC78LvwvmC+cLpAvAC+ULwAvoC+ULvwvnC74LvgvnC8ML5wvpC8ML6QvqC8MLxgvqC8cL6gvrC8cLygvsC+0L7gvtC+wL7gvLC+0LwAvBC+gLywvoC8ELwwvvC8ILxgvEC+8LxgvvC+oLwgvvC8QLwwvqC+8LxQvHC/ALxQvwC80LxwvxC/ALzwvyC/MLzwvzC8gL9AvsC/ML9AvzC/ILygvIC/MLygvzC+wLygv1C8kLygvtC/ULywuqC/ULyQv1C6oL7QvLC/ULzQv2C8wLzQvwC/YLzAv2C/cLzAv3C68L8Av3C/YLrwv3C/gLrwv4C9ALzwvOC/kLzwv5C/IL0Av4C/kL0Av5C84L+AvyC/kL1wv6C/sL2wv8C9oL2wt6C/wLewv9C9ILewuxC/0LsQvUC/0L1wvWC/oLswv+C9YLswueC/4Lngu0C/4L2gv8C7YLtgv/C7cL4gsADLgLuAsADLkLtQvZC9wLtQvcC7kL3wsBDOAL4AsBDOQLAQwCDAMMAQwDDOQLBAzjC+ULBAzlCwUM5AsGDOYL5AsDDAYMAwwHDAgMAwwIDAYMCQwKDAsM5QsMDAUMDQwFDAwMDQwMDA4M5gsGDOcL5wsGDOkLBgwIDOkLCAwLDOoLCAzqC+kLCwwKDOsLCwzrC+oLCgwPDOsLEAwRDO4LEQwSDO4LEgwODMsLEgzLC+4L5QvoCwwMywsMDOgLDgwMDMsL6wsPDMcLxwsTDPELDwwTDMcL9AsUDOwLEAzsCxQMEAzuC+wL8QsVDPAL8QsTDBUM8AsVDBYM8AsWDPcLEwwXDBYMEwwWDBUM9wsWDPgLFwz4CxYMFwwYDPgL9AvyCxkM9AsZDBQM+AsZDPILGAwUDBkMGAwZDPgL/AsaDBsM/At6CxoMegscDBoMegtlCxwM1Av7C/0L1AvXC/sLtAu1Cx0M/AseDLYL/AsbDB4MtgseDB8MGwwaDB8MGwwfDB4MtgsfDP8Ltwv/C98L4QsgDOIL4gsgDAAMtQu5CyEMtQshDB0MAAwhDLkLtAsdDCEMtAshDAAM3wsCDAEM3wv/CwIM/wsiDCMM/wsjDAIMJAwEDCUM4QvjCyYM4QsmDCcMBAwmDOMLJAwnDCYMJAwmDAQMAgwjDAMMIwwoDCkMKAwqDCkMKAwrDCoMLAwtDC4MLAwuDC8MLQwlDC4MJQwEDAUMAwwjDAcMIwwpDAcMKQwqDAkMKgwwDAkMKgwxDDAMMgwvDBIMLwwuDBIMLgwlDA0MJQwFDA0MBwwzDAgMCQwLDDMMCQwzDCkMCAwzDAsMBwwpDDMMCQwwDAoMCgwwDA8MEAw0DBEMMgwSDBEMMgwRDDQMEgwuDDUMDQwODDUMEgw1DA4MLgwNDDUMMAw2DDcMMAw3DA8MEAw4DDQMOQw0DDgMOQw4DDoMDww7DBMMEww7DBcMDww3DBcMDwwXDDsMFww6DBgMEAwUDDwMEAw8DDgMGAw8DBQMOgw4DDwMOgw8DBgMGgwcDD0MZQs+DBwMZQvSCz4M1gv+C/oL/gu0Cz8MtAtADD8MGgxBDB8MGgw9DEEMHwxBDEIMHwxCDP8LPQwcDEIMPQxCDEEM/wtCDEMM/wtEDEUM/wtFDCIMJAxGDEcMJAxHDCcMJwxHDOEL4QtHDCAMtAsADEgMtAtIDEAMIAxIDAAMPwxADEgMPwxIDCAMIwwiDCgMRQxJDCIMKAwiDEoMSQxKDCIMKAxKDCsMSQxLDCsMSQwrDEoMSwxMDCsMTQxODC8MTQwvDE8MLwxQDCwMTgxQDC8MLAxQDFEMLAxRDC0MTgxSDFEMTgxRDFAMJAwlDFMMJAxTDEYMLQxRDFMMLQxTDCUMUgxGDFMMUgxTDFEMKgwrDFQMKgxUDDEMKwxMDFQMTAxVDFYMTAxWDFQMVwxPDFgMVwxYDFkMMgxYDC8MTwwvDFgMMQxaDDAMMQxUDFoMVAxWDFsMVAxbDFoMWQxYDDIMMAxaDFwMMAxcDDYMWgxbDFwMWwxZDF0MWwxdDFwMMgw0DDkMWQwyDDkMWQw5DF0MNgxcDDcMOQw6DF0MFww3DDoMXAxdDDoMXAw6DDcMHAxeDF8MHAw+DF4MPgzSC2AM0gv9C2AM/QthDGAM/Qv7C2EM+wv6C2EM+gv+C2IM/gtjDGIM/gtkDGMM/gs/DGQMHAxlDEIMHAxfDGUMQgxlDEMMXwxeDEMMXwxDDGUM/wtDDEQMRQxEDEkMSQxmDEsMSwxmDGcMTQxoDE4MUgxODGkMUgxpDEYMRgxpDEcMPwwgDGoMPwxqDGQMRwxqDCAMYwxkDGoMYwxqDEcMSwxnDEwMTAxrDFUMZwxsDGsMZwxrDEwMbAxtDG4MbAxuDGsMTQxPDFcMTQxXDGgMbQxoDFcMbQxXDG4MVQxrDFYMawxuDFsMawxbDFYMVwxZDG4MbgxZDFsMXgxvDHAMXgw+DG8MYQz6C3EM+gtyDHEM+gtiDHIMYgxzDHIMYgx0DHMMYgxjDHQMXgxwDEMMQwxwDHUMcAxvDHUMQwx1DHYMQwx2DEQMRAx2DGYMRAxmDEkMZwxmDGwMbAxmDG0MbQxmDHcMbQx3DGgMaAx3DE4MTgx3DGkMYwxHDHgMYwx4DHQMRwxpDHgMcwx0DHgMcwx4DGkMbww+DHkMPgx6DHkMPgxgDHoMYAx7DHoMYAx8DHsMYAx9DHwMYAx+DH0MYAxhDH4McQxyDH8McgyADH8McgyBDIAMcgyCDIEMcgyDDIIMcgxzDIMMbwx5DHUMdQx5DHYMdwyEDGkMaQyEDIIMgQyCDIQMcwxpDIMMaQyCDIMMegx7DHYMewx8DHYMfAyFDHYMfAx9DIUMfQyGDIUMfQx+DIYMfgyHDIYMfgxhDIcMYQyIDIcMYQyJDIgMYQxxDIkMcQyKDIkMcQx/DIoMfwyLDIoMfwyADIsMgAyEDIsMgAyBDIQMegx2DHkMdgyGDGYMdgyFDIYMZgyGDIkMZgyJDHcMdwyJDIsMigyLDIkMdwyLDIQMhgyHDIwMhwyNDIwMhwyIDI0MiAyJDI0MhgyMDIkMiQyMDI0M",c:[[1387,14063711],[392,8343096],[120,8343096],[64,2759190],[75,16777215],[120,2759190],[34,16777215],[113,11037760],[116,15765614],[793,16762414]],pivot:[0,1.1,0]},body:{p:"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QCSABSACwNsACiACQCQ5CkwCztoaDCACYCQgC6kBAiXcC0wCYCQfCykDgtqJDiACfiWGDiACAOJBECACgBxAEOD/wB5BECACYxzJACAL/xq5AWAECyNJASALYeVFAmAEMyQxAyALQCQ5CucKYCQfCwIKLyUWDGAEAOJBEGAEQORAEGAEVuQjASALACGgACAL2dv5Ak0LwNuABSAL0toUDCALg9qTDmENW90FAeAIRdwGAqkKwN+gACALAOKgACAL/hq7ASALwB6gACALdOVrAiALu+VoA+AIu+VoA6AGTBo3A+AITBo3A6AGwNsACiALLyUWDOAIfiWMDmENQORAEOAIQORAEKAGgBxAECACgBxAEOAIDt02AU4LXNwkAisMv+WgAyALTRoyAyALwOWABeAIQBqABeAIwOXAByALQBrAByALBiXhC+cKYiQnC4IL6NsxEGANQORAEGAN0RofEOAI0RofECALgBxAEGANQCNAEGANpyTxD2ANwN9LAS8NwN1oAfwMAOJLAS4N5eN0AfIMXxxhAQUNKxvqAXsMwB5LAS8NACFJASsNtiKSAdYM7tzkAooNC9ynA5EMwN82A1QOAOI1A1QOyeQoA20NiOUFBGYMxBoxA+EMUhwmAyEOwB42A1QOACExA1MOSyMoA2sNU92ABfYNwN+ABWAOeuSABcQNaRyABTkOACEACmAOHtwACrgMZd0ACgAOwN8ACmAOAOIACmAObOQACs4NwOUACiALfuUACn8MzxoACggNQBoACiALchwACjwOwB4ACmAOWCMACnMNNtuoC2YNe91JC0sOwN8xC3gOAOIzC3kOTOROCzkOLuYyDCALCuYODEcNNhrEC4AN0hkzDCALfBxGC2kOwB4wC3cOACE5C3sOiSMrC6sNUSVSDGENXuaLDmENoxmRDmENXuaGDiALouXfDyALm+XjD2ANohmIDiAL7RopEGANgN1bDCYP0NvIDDEPwN85DBUPQOR1DDAPuOUADdsOgBxWDCMP1RrCDCcPwB44DBQPQCN5DDIPxCT0DOoOzNuLDjYPgN2FDk4PQOSIDk4PtuWGDtwO0RqKDi0PgByFDk4PQCOIDk4PwiSGDuwONtzKD6kOQOTMD6kOYuWiD4IOORvHD6YOQCPLD6oOaySrD4sO",n:"7tiJ/9mHB8aPD9iIFsCU3dmM7fKD3vKH9vKCEPKDIvKGIdeM3QaG7QeDBweBGAeEIgiGJgOHJvqH9hSD2xSIEBSEJBSI3RyJIRyJGCaJ9iyJByyJ6aap58GV+KSp97uWBqSpFKap1NiQLceYMtiSyfGP0/GKKvKJOvGQxQ+R0waK2QaHKQiIPwaS0xSLJQ6HNh2RyBuSKhyL1CaP3TWSISeMKiePLS2S7jmQDzmPIECXKDmW6UWY/0mYDlKg2aypzr2g0q+pJKupLa+pN76jwdWbQ9acuPGZS+ucrAahTP+auBSZSxSbwiaYQCyb1TiWzDmb2DGS3j+XLEeh10qh4VCi91OgJkuh41+xBma0Glqq26OyK6S0u7azyKyy0qeyNKywScOsO66zsNanUNilV/ClWAakqBqoTiWjsiymwjuiuTyqPUeq2VSpxlOz31eqLlGq1Vuz216z7mq8/2a0FWm8JFaqKVyzuq69s721Srq0ptWyovCtY/exoQasYwawpCCuYCa1UEC2tke1R0m1xlu95Gi9IWe9KWO8OFy93We/4GzF+XXOC3TPIGzFI2vFXcTCTLK+sbW/YtS8l++6oMjDlwa5mBO6bRPBqz24UUnAQF3H1mnH22rFJm3L123N32/L5nLOHnDNJHLW9HnbbtPTXLnMkfHFcO/HcQbGlyLCbiTMoj3DmjvRXEfNtFXIvGDQx2vbN2nSUlbU4XXZHXXZ6HnjCnnbn8DMk9LSjtvWh+7ejQnLdBPRjSfbhxLeby/WoEnYs2HkSmDb23biI3bh4Hfg33jm9HvkEHvkFnrjlMjcjtLge+npctPghgbefP7leRLekznfjDDsXFHhaEbtv2rnQG3xy3LyKnbq4nrr6XvsG3rrIXnri9LtdtXueuDzfwb6hBLsfRHveCProFHuW1fvU2D72Hj5JXjqKXfz23r843z9G3z0InrzJnn1gu76fe4Jet/7gQb6eiP6hiP6k0H7bj77ql37vmwHQG781XcF1Xf8Knj8IXr9Jnn9itL7g+4JgQYJhiMJeiMJk0EJoFMIW1cUcDgXKngG2HkC2Hn/3HoF43wFJnkFet8JfO4TfQYVhBIXeCMYkjsYs2MTv2wSQGwRSmMe1HYPynAa2XgPKXcPInkOJXgSiwYwi+8veQYleO4liBIldxcmjSUnoEgqbiU0ajwmtF4lXFAi03QZ23cYLHIjOGwm3XkO4nkX33gbIHgcjt0sju82cxMybBg/YjU8UlUu0XAkUk072nQi4Xch43geI3YgHncimAZImO9HbQZCbO9BlBM/lyQ+pR5TYStGpjRIq0w4vVs6zmow0m4s2G8u53UpHXUpJXEsLW4tMGoyGnclm99Fne9NZgZLZu9KogZVXAZXWCJVVjtItkVNSFBEzGI+zV1G1mk6MV5GO1881Gsz32437XMzF3UrGHE0K2w0J2k8rvBfrQZgXPBXUBNhsB9eSi1dx1JPyElYN1NPNkpYI11P1F9I62hF83Qy+W8++XQz/28+/3QzBW8+BXQzE2lFEHQywPFsRfFqRQZqwBRswBtqxi9nPyZnwzhgOjtgLlhPJkhhMkBi0FdP61lY0FBW+GROFU9iBmROwAZtxgZxPPJvPAZwyBRwPhxryhxw0ydwyiZsOyZqNBxwMiVv3TlszT9iNzFnHz1r4Eth50Br8URq+FtYDVtY/0ZqN+xxOPtyNPNzx/Fw3fR5ywZz4Qt7IfB6KgZ4Hgd7OAxxzBRy3Bx35Sd2IRx3GCd29CB69zlxByZ5Dzlx5fR74u16HOh5GfB87fJ99gd+B/J+EAd+7hR8/xR93uWJ2fyH4vyF49uK6PyD6duJ7/yC8NuI9vyB9tuH/fyB/duHA/yBA9uHCvyBCtuHEfyCENuIGPyDF9uJHvyFHduKIuWJ0jKVEB2G9j2RE1Oizt2RzfyM1PyJ1dqPK9qPLPyJM/yMyuqPJNuMMhyPMt2RMEqk5k6fEWe4ON2UO/yQQfyTsSCit/yY0EqktOWeTRadTvycsDCqUDCq8XDFCXna0GTCJm/PqTy5XzjBoD/JInfjkPvEivvSmDLKmUfqTWDiaDLKzXT36Xz0hvvecPvEePvX937wi+PZdePZevveCH8Gbj8Mgfv6hSH6f/v6vGv8M3QNIHoQ9H4PiNf6gfsEeNf6f/sEs2IXTWQQiNYDgvsNeNYDfvsNdSAmidcNg/sXd9cNffsX13MjitcWhfsgdtcWe/sgiyAmjNUfiPsodNUfePsojyAxkyA5cSAxZzQ0J2s3tkVNSFs0C3E5ox9R5HEzayA9XR9RQ01MKVlRpdhPuhVotNleW9hPRyBkQNpn5F9Qudpjv9BixsVgyNhrNL1fONhrCF5V0sZn1dxyzc1p2b5l29JxIcBpK9xyIMtvJ75lMthuM81p4vx7Hh543jtr38Bp4Mtv8b1rCb9tENt4D71rAyR6/MiOA9qHA8iO/NqH7NyI3OiJ9OeE/OeDE+eFE9yIHuOI2vKI7PKDBPKCE/KDIvKG5P6EG/mE0/6J7AOD9AOCAwOBC/6CEwOD3h2JKwmJNP6M7yiJ5yiK/TKLECmJ81mm/2y8B2OxEk6d5cmR7MqP9LuWA7qWE8qPEryWG8mQ1cmW3NmN1NmQI9mMKc6SzOePLOeLNNiTNfGOy/mNwf2SywaN1AiJMiSR7UyczCCR1ziV61up92u8+3DDCmi3E12sJj2X5q2j1rue7qWp/KqiA6OpEaWpIK+jxMifL76fO8efwtmYvOeYN+eQROeXuvKXRvmWtf2ZugaWRgKWPSSX1UOdwSCW92/DB3LHJ0mg6KCw2Kur/J6wH6GxKKSyxrunOLios8qrRMmktNiiRdmdp+epU+ejrvmfVfWiVf2isAaeTRedWgKmyTqesAye+HLIAHfTAHfTAHfTNT6f9HDG2VqwAHfTJF2y6Jq59pS9A5S9EJm4F5q52p64yKu0NqO7vrivQbevPqi9TMmrqtisVtirX/WspgKnpgmnngqwsBuhWxWq6Gq+wESqAHfTAHfTAHfTAHfTAHfTAHfTAHfTAHfTFWzBUjWu6ZLFA4vPEJDGHZTE1JbJJJLMOaDDwKq8TLDArLfDVsi1X9i2oNu2YueznfKynP2yYwWx0Vy3sDqwAHfTAHfTAHfTAHfTAHfTAHfT+XXP3GjAAHfTAHfTAHfTJGrD6Y3P9ovRFo3OHYzVL5TQwaLGQZ7Rq7HNosbBWrzFldnImee7aue/l/K5a/K+jvzHbP29lAG9awW8lAq+lRK/YSO1axK+1WXAqT+8AHfTAHfTAHfTAHfTGHLOUUa88YjZA4fZCYfZ5IrZ14zgxZXcPJTkuaLPTqnOmM3NZ8zMjObTj/PHdPzMdvPSdgrR83TOAHfTAHfTAHfTAHfT5IbpG4jhMZDeJ4nosKXavZjlVqrbSpzlorTXm7rhZLnhjdbedefWcNjUifnUiQHTev7fiQrUixrXdRvWo0TKAHfTAHfTAHfTVE7J4nHOAHfTAHfTz43o94Ps/YPrCIPsEYPvlMXgbsXqddXphvPeevPehgHeeRPeiR/fmj3UYkbZy2nQlz3cAHfTAHfTK23P64Ty3obxz4v5IYbxxpDvMYv5OI/wQpXvtZr4S5r4qKbtV6btmrfsZbXsitbrjcz3hOf2fOf2hPPqfPPqg/zqffzqgwTqfQTqhBPqeR/q4HLUFnXTGXXW94ECCIH6E4ICvZQCp6UCmrX3ZbT3c8r3eNcDgvP3fvP3gfz3f/z3gQT2fwT3f/4DfRP2gxP2iSv2ex/2uGPgcDryM27Z93jWAnfUZkv36oMK3oYCIYUCMYsCQ5QCS5oMWKUNmrUCZbMCjMsDc8kDhOcDfOcDgvMDfvMDgfwDf/wDgf4DgQoDfhMDhR8Dex8DlEP7x23iMHHf94IKCIIK04oKx48LtZwWqKcXmrYOZbQOkMYQcs0Wgv4Pfv4PfgQPggoPfRMPjDEPczQLsGL2Vl36KHXk8YMUD4MU5YUSG4caL4wTOZAVSpsWmrgZZbcZk8UabsYajdEbgvwPhP4bfvwPfP4bhAobexMbhRMbiigbdSkbkjsZbjsZtGUI5HjgQmz3FHjc/YQb1oscCYYiKYscxJQesaIhSZ0goLQkuKEqVqwpX7QklsQmacQmY8EwjtgmctcnhPwbh/4nfPwbef4neQUniAondRIvjB8qjRMycR4ylzspaDwq/HfVAHfTSWgGXVUT4Yso64ssFYgjHI0tzpImMJMtOpYoQZ4wpbs2Wro3m8UxlNYzmdY9bdcyh/wniv4wivwvjf41efwndf4xjQU1c/w2cgU3lic5aig6n0Iw1Hf4X0cuAHfTJXny94krFY40zJcww5wyuKY1R6U2UbpEoMY8XctDaONCl+VCjegxcucykvI+bvI+jfw1kf8+b/8+kgo+kxI/aRJFnjY9Xz45sFI3xnAO3Hnz03cEHnruO28QSVQ9LHcE9o42A4033JQ3HZU+y507LJc5OKJAwKY/tLRERK5Fq8pOo9VLXt5Olf1Fkf0+b/0+av1Glf9Fav9GmgpKZgVLoSJNXxxQnypGYSpHpjZIVjNPUkJIxmoou0hO6ZdE25pCCZI/1aJKKqJKyadIPLBPvbRNxrdWSblLtMtXUtNWrdRWoOdPqedZVudanvlRYfJRWPlcYf1SngJRXAVXowpWYBJRnxJQqyNYUixWszFYRkhOSjlWw1JM9nvhxEdXCHvgN2A+KncOO0dX/JpL9ppLCppL4Z9L6aJTG6NSLbBY07BYMbhdQrtUxMhhQc1gu9ljS+BiuOZlqPJbsvlkTvlkrQJgTQJlUgphrgpgVR1aRChjtSBhwj9bwzNjND5i1Exc5XMv33IsLExcJ28xGnQtA6BT6LFg9a5hF7BgCq5h2L9lIbtmzs1pK8hqxd1rNNhsQOdrwfJuQvRsQ/1suABpvQZsQgZssxFkwxFuTBFkPxxqwBxqNCdtNDNozD5iyUJezi9r3EFn1EZgIzxrIFRaGllW5VhX5kRo9Etm9WFRA0xmA2JQE0VpDH4D/Lho8MFtErtp3cpuIspuEslx2tVxI9l01ed1LuVzy/JzPflvyf5zNgBzygZzNQZzyxFyMxBz0x1zLRxz2yhzIyR04zJxLDNsGi5z7DB09DxvEzB0Az1vA8pz7Nl3A9p5C9p55Od5BOl9G+d62/l55Pl8JPl6FvB8LPJ2Gf59LP530wN33AN65wN9IwZ6HAN83Ap53AZ65AZ8LAp35Ap7IxB53BB55BB72x125Bt54yh17Cd3AyZ5AzF1CyZ5HCh1Eyd3/PJ+C/J+9P5+BP5/GAN96wZ99AZ+AwZ/FAd9GAZ99BB97Qp9/BB+AxB+CxB9EA19Axd9MACKagC6agC5pQCn/1Gf9wCBqiutAEeXAACBAEeXKUqiMACKaRm8AHHHAHLHAHHHAEeXAHHHAEeXAHHHAEeXAEeXAEeXAHHHAHLHsb+09oL5oK36AKuiNI35AIH6MrOob8L6Ys3CgQD6pQCoagC6fwD6gQD6pQCnagC5fwD6agC5fwD6gQD6fwD6fwD6lUT523n6eCn6Qmz5AH/6AH/6AH/6AH/6AH/6AH/6AH/6AH/6A3/6/6Zap7UyAJxPAIH6AJxPAJxPKapUa8UhlwBH5QB8dgAvOwBwlwBI1wB4dQAxPwBudQAxPwBulwBI1wB4dQAxPwBulwBI2AB4dQAxPwBunTY661VccyMoMU9XAHwbAHsfAFRfAHsfAFRfAHsfAFRfAHsfAFRfAHsfAFRfAHsfAFRfAHsfAFRfBXwbANN3ANN3ANN3ANN3AAB/AAB/AAB/AQB/AAB/AAB/AAB/AAB/AAB/BQB/AAB/AAB/AAB/AAB/BQB/BQB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/AAB/BQB/ABJ+ABV9ABV9ABV9ABV9ABV9ABV9ARJ+3u6H3fSG5O2G9PSC7OqFA9WIA/SCE/SDG+2FJC2PAH/951moBnzlAIEA5amoAIEAAIEAAIEAAIEAGJ+xyO+QzPSNzO2Ox/SP1dmPKvSJKdSQOfSPM+2N0EahAH8AAH8AAH8AAH8AAn/6LFCoAIEAxOSUAIEAAIEAAIEAAIEAAIEAAIEAAIEAAIEAOdaXvO2WuvWWSPSYRO6Wuiie2GnE/3/+AH8AAH8AAH8AAH8AAH8AAH8AHXPSQzKhAIEA4Y3TAIEAAIEAAIEAAIEAAIEATe2dre+hrfShse2eU/SgV+um3XLTukexAH8AAH8AAH8AAH8AFnrjPVa5AIEAqO2mAIEAAIEAo++ro/SqXPSq63zrtEu6AH8AAH8AAH8AAH8ACn72QVvEAIEAoO2vAIEAAIEAWEG/aO263XfjoTC7AH8AAH8AAH8AAH8AE33xAIEA3ojoAIEAAIEAl+28l/S5avS60XLgAH8AAH8AH3rrAIEAl9fHAIEAXLnNjvTJj+/JbvTCAH8Ap1DVAH8AAH8AAH8ASWLcAIEAjO3QAIEAAIEAAIEAdOzPi/TQefTcAH8AAH8AAIEAjdncAIEAAIEAbcndAH8AA3//AH8AcTHjjNLoWajshPTphO/rfPTmlULt/4EAgu7+AIEAAIEAfu3+fvT+AH8AAH8AAH8AJHr/AIEAAIEAgvT+vm3/AH8AAH8AAH8AAIEAAIEAAIEAAIEArqgqAIEAAIEAN5EdAH8AAH8AAH8AAH8AAH8AAH8AAIEAluxDAIEAautDAIEAlPRCbfVBkPQ77n0MAH8AAH8AAH8AG3sRaSo5n+JMAIEAAIEAW8tIAIEAZu5JmfRJY/RPtFY2/H8DAH8AAH8AAH8AAH8AAH8APWYsr8lRAIEAAIEAAIEASLRIAIEAXe5UovRUWfRa1HAnAH8AAH8AAH8AAH8AAH8AI3Yfs91fAIEAAIEAAIEASMtaAIEAVO5eq/ResPRiT/Rj2XEr/n8CAH8AAH8AAH8AAH8AAH8AH3Yjuuxo35M5AIEAAIEAGYsrAIEARetpSu5mwPRtQ/RrP/FtzFxHAH8AAH8AAH8AAH8AAH8AAH8AAH8AD3wYLGc9zOVxxe5v4KZUAIEAAIEAAIEAAIEAAIEAAIEAAIEAG5tIMt9wOu5vxPRv0fR1MvV0PPRvOy5m5XIyAH8AAH8AAH8AAH8AAH8AAH8AAH8ABn4P3Ox47sBt9Nx5AIEA/4UeAYQcC9l4Eb1rI+x5Ke533PR58Sh4EvV9CfB+I/R6LClw5F9PAH8CAH8CBH4O/EZqDip337ae3+mH9I3LevTeDI3LIemHFp+xhvTeLNyOvvyU3/yFIfyFgQT2PPCR3wuGwQqSPwqS1BmLYhSyIBaHnhSyLBmL7SqKBCOG/COGAIEA84bhAIEAAIEADIbg1NyOm/O1fQAZgwAZZfO1DYbhiv/QfQAZgwAZdv/QfQAZgwAZng2xgwAZYg2xfQAZ1DaW4C2OfgQRggQREyqKIC2OLDaW5EibcyfaHz+WjSfaG06g5U6gAIEAAIEAAIEAfQAZAIEAgwAZAIEAgwDnfQAZgwAZfQDnfQAZgwAZfQAZgwAZgwDngwAZegbchgbcfQAZfQAZgwAZsjGp1UykgxELTjGpfRMFgxMFHlChK0yk5FurbjnkkjnkAIEAAIEAfQDnfQDngwDngwDnfQDnhADnfQAZgwAZfAXjrkC3lizK3l6yfQAZfQAZgwAZgwAZUkC312O8GGa5fREL6Ga5KF20gwDngwDnfQDnfQDngwDnfQAZgwAZjybT4Ge9fQMYgwMYIGe9NmLF5m3EymLFH2vDGm3EfQDnfQDnix/afQAZfQAZgwAZgwAZdR/at1rN4nDNaEj3mEj3HXTVUlbUgwDngwDngwDnfQDnvmfc43TVfQUXgwUXHHbaFHri7HrifQDnfQAZfQAZgwAZgwAZQmfc5HjgcjcLjjcLHHjgJnfogwDngwDngwDnkTbibzbi2nfo33rxCX7wfQcYfQAZgwcYgwAZ937wgwDnfQDnfQDnuGjwG3z85Xz8IXv6VFzqgwDngwDnfQDnfQDniy3peCoB33v6fQAZaUQVgwAZl0QVPG/4gwDngQAAfQDnfwAAiCoB0XYIfQAZeiIAgwAZhiIAIXsCgQAAgQAAfwAAfwAAl0cHaUcH1HYO33kSdjAEijAEL3YIgQAAgQAAfwAAfwAAfwAAXVYNgQAAo1YNIXkSgQAAgQAAnUwU13UdTV8jKXUd3XQlfwAA9XoifwAAgQAA6HobgQAAC3oigQUCfwAAfwUCfwAAxWctI3QlfwoDgQoDgQAAgQAAgQAAfwAAfwAAfwAAmEEhaEEh0Gk2fwAAdioSfwAAgQAAiioSgQAAO2ctgQAAgQAAgQAAfwAAfwAAfwAAgxANfRANs1Q5fwAAfwAAfwAAgQAAgQAAgQAATVQ52Wc+CXE693E6Jms4gQAAgQAAgQAAfwAAfwAAfwAAgQAAgw0RfwAAfQ0RsEZFfwAAfwAAfwAAgQAAgQAAgQAAUEZF7F5TRVU/u1U/KV9JOFpGgQAAgQAAfwAAfwAAgwYTfQYTlh1Aah1ArTZPxDFlyT5gfwAAfwAAfwAAgQAAgQAAgQAAUzZPRiVjLj5l5UtjRklNuklNG0tjFF5TAIEB3pc/06JInO5MgQAAzsdmAIEBfwAAZO5MLaJIIpc/POhtlwdGw/tva/1FPftvwwtvYhBPMRZzuiVjfwAAfwAAfwAAgQAAgQAAgQAAMR9x4yl10CxtfgcRggcRMCxtIkFn3kFn6JQ9/4ECAYECMsdmKLBbzuhyd/crGJQ9Muhyifcrzvt1gQAAlw5GMvt1fwAAzxZzaQ5GAiN6/iN6HSl1EtiJ+PiCIviGzfiM3xmIGfiECyKG2BKJApLB4rqbAtWIILqbPZ3N9pLBu9qdNZ7ERcanstikTsmsU/ehTfebmRa6PjKdlBfBzUekIEuexkWnM0ekxpzLvp7Rnr7RasPeT5z8ivbTeOMdcfbGbRfEbi7TWk7SqU/PAnHFw2renE/89nHGLm7Ty24k34X8JYf8GIP8vZ0qnbD8ZLL8nb0qbMIcit8igxj8fvX8iSv8cDv8by8oOnH8wmwcWlr8L28oAn/89X78Ao45x504O5449o85N5s3r9haUMdRj/Y5b/c8R8NWrRVecBg3VRVctUNOW08pmzc3AW899288w0dW46ZVFaZX2LlhCM91+MFuxvdxK+l1udhh+Ph+NfdzphVX0xh0OBVwM0paNBNyAjZzIE1f9zVzAvh/8bqX4umHAOqDAOqDGLuYJeqJALqWA+CFALqW7umEAACB0gCJLQCJ3wCFAACBAACBNfyNAACBLQCJ3wCFAACBMQCL0wCJAACBPQCRAMKR/6ilAMKRAKamAMKR/7uWAMGSAKanvcuiAAqBsw6cAAqBAAqBAAyCAAqBAAuCaAu5ZuG8AHPK5XPRAHPKAHTNAHTMAHPKQ2XbAJHCxaDFAJHCNKC/AJHC25u9A5m2qOeol7rxh+niaOC+uemZobDkJb+aXd2xR6HSiQDTsgCcbgDBpgCmcADF1JfIr54AWKjkbsAAgQsAfwoA2HkAAH8AAH8AAH8AAH8ASGkAwpEAAIEAAIEAR5YA2YcAAIEAAIEAT5wAg+oAcMQAfeoAfwAAgQAAfwAAlrsAccUAXqsAccYAgQsAfwoAAH8AAH8AAH8A2IgAn64ATpwAcMQAfekAfwAAccYAaroAAH8AAH8ARpYAAIEAheADgQAAl7kAgg0BwpEAlroAAIEAAIEAn64AAIEAc8oAfvIAfvIAg+oAg+oAgQAAaroAfgwBAH8AAH8AAH8AAH8AtpkDmr8lf/sAg+oAfwAAgQAAfwAAgQAAX6wAbsIH4HsBAH8B0nYA0nYAAH8BAH8BRmoBAJxP0qFHAJxONKNF16BIprUyAJxPAJxOQKdAsd1djfw1AOp9AOp9WOhYdgAvlulC1eh1AOp9AOl9WOhYwQBuAAB/SwBm2QB5AAB/kAA8xABwAAB/AAB/SQBofwAAdAAzmABIgQAA2gB5AAB/WgBZsZwB47ViANN3ANJ2HKlYdtAAaLcAqKQGitEA6sNtANN3ANB2LJc5c8oBfgsBgg0BfwoATWUAS2cBgQsA2XkBAMx02ul3AMVwANN3U/hgAMpz0+d0AMRwANR3TfRk2Qt4AAp/AAt/Ugpg0gt2AAp/AAp/TQpl9WBTAGBTPFVJ7V9SAGBTNlhL",i:"AAABAAIAAgABAAMAAgADAAQABQAGAAAABQAHAAYAAAAIAAEAAAAGAAgAAQAJAAMAAQAIAAkAAwAJAAoAAwAKAAsABwAMAAYABgAMAA0ABgANAAgACAANAA4ACAAOAAkACQAOAA8ACQAPAAoACgAPABAACgARABIACgAQABEADAATAA0ADAAUABMADQATAA4ADgATABUADgAVAA8ADwAWABAADwAVABYAFAAXABMAFQAYABYAFQAZABgAFwAaABMAEwAbABUAEwAaABsAFQAbABkAHAAdAB4AAAAfAB0AHgAdAB8AAAACAB8AHgAfACAAIAAfAAIAIAAEACEAIAACAAQAIgAFAB0AAAAdAAUABAADAAsABAALACMAIwALACQAIgAlACYAIgAHAAUAIgAmAAcACwAKACcACwAoACQACwAnACgAJQApACoAJQAqACYABwArAAwAJgAqACsAJwAsACgAKAAsAC0AKgApAC4AEAAWAC8ALAAwAC0AKQAxAC4AFgAYADIALAAyADAAMQAzAC4AFwA0ABoAGQA1ABgAGAA1ADYAMgA3ADAAMgA2ADcANAA4ABoAGgA4ABsAGwA5ABkAGQA6ADUAGQA5ADoANQA6ADsANAA8ADgAOAA8AD0AOAA9ABsAGwA+ADkAGwA9AD4AOQA+ADoAIgA/AEAAQQBAAD8AHAA/AB0AIgAdAD8AIQAEAEIABAAjAEIAQgAjAEMAQwAjAEQAIgBAAEUAIwAkAEQARAAkAEYAIgBFACUARQBHACUAJABIAEYAJAAoAEgAJQBHACkARwBJACkAKABKAEgAKAAtAEoASQBLACkALQBMAEoALQAwAEwASwAxACkAMQBNADMAMAA3AE4AMABOAEwATQBPADMATQBQAE8AUQBSADQANwA7AFMANwBTAE4AUABUAE8ANABSADwAUgBVADwAPABWAD0APQBWAD4AOgA+AFcAVQBYADwAPABYAFYAVgBZAD4APgBZAFoAPgBaAFcAQQA/AFsAQgBDAFwAQABBAF0AXgBBAF8AXgBdAEEAQwBEAGAARABGAGEAYABhAGIAYABEAGEAQABdAEUAXQBjAEUAYQBGAGQARQBjAEcASABKAGUARgBlAGQARgBIAGUAZQBKAGYASgBMAGYASQBnAEsASwBNADEATABoAGYAZwBpAEsASwBpAE0ATABOAGgATQBqAFAAaQBqAE0AaQBrAGoATgBsAGgAUABtAFQAagBtAFAAagBuAG0AVABvAFUAVwBwAFMAUwBsAE4AUwBwAGwAbQBxAHIAVQBvAFgAbQBYAG8AWABzAFYAVgBzAHQAVgB0AFkAWQB1AFoAVwBaAHYAdgB3AHAAeAB5AF0AYQB6AGIAXQB7AGMAXQB5AHsAYQBkAHoAYwB8AEcAYwB7AHwAZQB9AGQARwB+AEkARwB8AH4AZQBmAH0AfQBmAH8AfgBnAEkAfgCAAGcAaACBAGYAZwCAAGkAgABrAGkAbACCAGgAaACCAIEAagBrAG4AawCDAG4AbgBxAG0AbABwAIQAbACEAIIAbgCFAHEAcgCGAFgAWACGAHMAWgB1AIcAWgCHAHYAcAB3AIgAcACIAIkAcACJAIQAigCLAIYAhgCLAHMAcwCMAHQAdACMAI0AdACNAFkAWQCNAHUAdQCOAIcAhwCOAI8AegCQAJEAeQCSAHsAegBkAJMAegCTAJAAewCUAHwAlQCUAHsAZAB9AJMAfACWAH4AfACUAJYAfgCWAJcAZgCYAH8AfgCXAIAAZgCBAJgAgACZAGsAawCZAIMAgwCFAG4AggCEAJoAhACbAJoAhQCcAHEAcQCcAJ0AcQCdAIoAiACeAIkAhACJAJsAhQCfAJwAnACfAKAAiwCgAKEAiwChAHMAcwChAIwAdQCNAKIAdQCiAI4AngCjAIkAoQCkAIwAkgCVAHsAkACTAKUAkAClAKYAlQCnAJQAkwB9AKgAkwCoAKUAlACnAJYAfQB/AKkAfQCpAKgAfwCYAKkAlwCqAIAAmACBAKsAgACsAJkAgACqAKwAqgCtAKwAgQCCAK4AgQCuAKsAmQCvAIMArACvAJkAgwCvAIUAggCaAK4AhQCvALAAhQCwALEAiQCyAJsAmgCbALMAhQCxAJ8AoAC0AKEAjQC1AKIAogC1AKMAiQCjALIAtACkAKEAtAC2AKQAjACkALcAjAC3AI0AjQC3ALUAuAC5AJUAlQC5AKcAugCnALkAugC7AKcApwC7ALwApwC8AJYAlgC8AJcAqQCYAL0AlwC+AKoAlwC8AL4AvwC+ALwAmACrAL0AqwDAAL0AqgC+AK0AqwCuAMAArADBAK8ArACtAMEArwDBALAArgCaALMAwQDCALAAswCbAMMAsgDDAJsAnwCxAMQAowDFALIAtADGALYAxADHAMYAtgDIAKQAtwDJAMoAtwDKALUAtQDKAMUAugC5AMsAugDMALsApQCoAM0ApQDNAM4AuwDPALwAqACpANAAqADQAM0AvADPAL8AqQC9ANEAqQDRANAAvQDAANEAvgDSAK0AvgDTANIArQDSAMEAwACuANQAwADUANUAswDUAK4AwgDWALAAsADWALEAsgDXAMMAswDDANQAsQDWANgAsQDYAMQAxQDZALIAsgDZANcAxwDaAMYAxgDaANsAxgDbALYAygDcAMUAxQDcAN0AzADeALsAzgDNAN8A3wDNAOAA0ADhAM0AzwDiAL8A0ADRAOMA0ADjAOEA0QDkAOMAvwDTAL4AvwDiANMA0QDAAOQAwADVAOQA0gDlAMEA0gDTAOUAwQDlAMIA1QDUAOYA1ADDANcA1ADnAOYA1ADXAOcA2ADoAMQA6QDqANkA2QDqANcAxwDrAOwAxwDsANoA3ADtAO4A3ADuAN0A6QDvAOoA3gDwALsA4ADNAPEA4ADxAPIAuwDzAM8AuwDwAPMAzQDhAPEAzwDzAOIA4wD0AOEA4gDzAPUA4wDkAPQA4gD1ANMA0wD1APYA5ADVAPcA5AD3APQA0wD2AOUA5QD4AMIA1QDmAPcAwgD4APkAwgD5ANYA1wD6AOcA1gD5APsA1gD7ANgA2AD7APwA2AD8AOgA6gD9APoA6gD6ANcA/ADrAOgA7QD+AO4A6gD/AP0AAAEBAfAA8AACAfMA8AABAQIB8wADAfUA8wACAQMBBAHhAPQA9QAFAfYA9QADAQUB9AD3AAQB9gAGAeUA9gAFAQYB5QAGAfgA5gAHAfcACAH3AAcB+AAGAfkA5gDnAAcB/QAJAfoA/AAKAQsB/AD7AAoB6wAMAQ0B/QAOAQkBDwHxABAB8QDhABEB8QARARABBAERAeEAAgESAQMBBAETAREBBQEDARQBBAH3AAgBBAEIARMBBQEUAQYBBgEVAfkA+QAVARYB+gAXAecAGAEHAecAGAHnABcB+QAWARkB+QAZAfsAFgEaARkB+wAZARsBCQEcARcBCQEXAfoA/gAdAQ4BHgEOAR0BAQEfAQIBAQEgAR8BEAERASEBEAEhASIBAgEjARIBAgEfASMBEQEkASEBEQETASQBEgElAQMBEgEjASUBAwElARQBFAElASYBJwETAQgBJwEIASgBFAEmAQYBBgEmASkBBgEpARUBCAEHASoBCAEqASgBGAEqAQcBFQEpARYBGQEaASsBGQErASwBHAEtARcBLgEYARcBLgEXAS0BGwEsAS8BLwEsATABLAExATABHgEdATIBMwE0ASABIAE0AR8BIQEkATUBHwElASMBJAETAScBJAEnATUBNgE1AScBJwEoATcBKAEqATcBGAE4ASoBNwEqATgBFgEpATkBFgE5ARoBOgE4ARgBOgEYAS4BGgE5ASsBKwE5ATsBLAE7ATwBLAE8ATEBMQE8AT0BHgEyAT4BPwE+ATIBNAFAAR8BNAFBAUABIgEhAUIBIgFCAUMBHwFAAUQBIQE1ATYBIQE2AUIBHwFEASUBJQFEAUUBRAFGAUUBNgEnAUcBJQFFASYBJgFFAUgBJwE3AUcBJgFJASkBJgFIAUkBNwE4AToBKQFJAUoBKQFKATkBOQFKAUsBOQFLAUwBSwFNAUwBOwFNAU4BOwFOATwBPwFPAVABPwFQAT4BPgFQAVEBLQFRAS4BUgEuAVEBPwFTAU8BVAFVAUEBQQFVAUABQwFCAVYBQwFWAVcBQAFYAUQBQgE2AVYBRAFYAUYBWQFWAVoBNgFHAVYBWgFWAUcBRQFGAUgBRwE3AVsBSAFKAUkBSAFcAUoBNwE6AVsBWwE6AV0BSgFeAUsBSgFfAV4BSwFeAWABUgFhAWIBOgEuAWIBOgFiAV0BUgFiAS4BTQFjAWQBTQFkAU4BYAFkAWMBTgFkAWUBZgFnAU8BTwFnAWgBTwFoAVABaQFoAWcBVQFYAUABVQFqAWsBVQFrAVgBVwFWAVkBVwFZAWwBWAFrAUYBbQFZAVoBWwFaAUcBRgFcAUgBRgFuAVwBWwFvAVoBSgFcAXABSgFwAV8BXAFxAXABYgFyAV0BcwFvAV0BcwFdAXIBWwFdAW8BaQF0AWEBYgFhAXIBYAF1AWQBdQF2AWQBZQFkAXYBZQF2AXcBdwF2AXgBeQF4AXoBewF6AXwBfQF8AX4BfQF+AX8BfwF+AWcBfgF0AWcBaQFnAXQBagGAAWsBgQFsAVkBgQFZAYIBggFZAW0BawFuAUYBawGDAW4BbgGEAYUBhgFtAW8BbQFaAW8BbgGHAVwBXAGHAXEBbgGFAYcBcwGIAW8BhgFvAYgBiQGKAXMBiwFzAYoBdQGMAY0BdQGNAXYBjgGNAYwBdgGNAY8BkAGKAXQBkAF0AX4BiQFhAXQBiQF0AYoBdgGPAXgBeAGPAXoBegGPAZEBegGRAXwBfAGRAX4BgAGSAWsBgAGTAZIBlAGBAYIBlAGCAZUBawGSAYMBkgGWAYMBbgGDAYQBhgGXAYIBhgGCAW0BlQGCAZcBmAGZAZoBhgGbAZcBnAGbAZ0BmgGZAZ4BmgGeAZ8BnQGgAaEBnwGiAY4BnwGeAaIBjgGiAY0BngGjAaIBowGkAaIBoQGKAZABiwGKAaABoQGgAYoBogGkAY0BjwGNAaUBpAGlAY0BjwGlAZEBkQGlAaYBpwGmAaUBkQGmAX4BpwGQAaYBkAF+AaYBqAGpAaoBqwGsAa0BrAGuAa0BrwGwAbEBrwGqAbABsgGwAakBqgGpAbABkwGtAbMBrQGuAbMBlgGzAZgBmAGzAZkBswGuAbQBswG0AZkBrgG1AbQBsQG2AbcBsQGwAbYBsAGyAZwBsAGcAbYBtAG1AZkBtgGdAbcBtgGcAZ0BngGZAaMBmQG1AaMBtQG4AaMBuAG5AaMBuAG6AbkBugG7AbkBugG3AbsBtwGhAbsBtwGdAaEBowG5AaQBpQGkAacBuQGnAaQBuQG7AacBpwG7AZABoQGQAbsBrAG8Aa4BrAG9AbwBvgGvAb8BvAHAAcEBvAHBAa4BwAHCAcEBwgHDAcEBwgG/AcMBvwGvAbEBvwGxAcMBrgHBAcQBwQHFAcQBwQHDAcUBrgHEAbUBtQHEAbgBxAHFAbgBxQHDAboBwwG3AboBwwGxAbcBuAHFAboBxgHHAcgByQHIAcoBywHKAcwBzQHMAc4BzwHOAdAB0QHQAdIB0wHSAdQB1QHUAdYB1wHWAdgB2QHYAdoB2wHaAdwBxwHdAcgByAHdAcoBygHdAcwBzgHeAdABzgHMAd4B0AHeAdIB0gHeAdQB1AHeAdYB1gHeAdgB2AHeAdoB3QHfAcwBzAHfAd4B3gHfAeAB3gHgAdoB4QHiAeMB5AHjAccB5QHmAecB6AHdAeIB4gHdAeMB4wHdAccB3AHaAekB6QHaAeYB5gHqAecB5gHaAeoB5wHqAesB2gHsAeoB3QHtAd8B3wHuAeAB2gHgAewB3wHtAe4B7wHwAfEB6AHyAd0B8wHyAegB6wHqAfAB8AHqAfEB8gH0Ad0B3QH0Ae0B4AHuAewB9QHyAfMB8QH2AfcB8QHqAfYB8gH4AfQB6gH5AfYB6gHsAfkB9AH6Ae0B7QH6Ae4B7gH6AfsB9AH4AfwB9AH8AfoB7gH9AewB+AH+AfwB+QHsAf8B7AH9Af8B7gH7Af0BAAL8Af4B+wEBAv0BAgIDAgQCBAIFAgAC/wEGAgcCAAIIAvwB/wH9AQYC/AEIAgkC/AEJAvoB+gEJAvsBAwIKAgQCCwIHAgwCBAIKAgUCAAIFAggC/QEBAgYCCQINAvsBDgIKAgMCDwIMAhACDAIHAhACDQIRAvsB+wERAgECBwIGAhICCgITAhQCEAIHAhUCCgIUAgUCBwISAhUCBQIWAggCAQIXAgYCAQIYAhcCCQIZAg0CAQIRAhgCDQIZAhECGgIbAhMCHAIVAh0CEwIbAhQCFAIeAgUCBQIeAhYCBgIXAh8CBgIfAhICIAIhAhsCIgIdAiMCGwIhAhQCHQIVAiQCHQIkAiMCFQISAiQCJQImAiECJwIjAigCIwIkAigCFgIpAggCCAIpAgkCCQIpAhkCKgIrAiYCLAIoAi0CJgIuAiECJgIrAi4CKAIkAi0CIQIuAhQCFAIuAh4CEgIfAiQCFgIeAikCLwIwAisCMQItAjICKwIwAi4CLQIkAjICLgIzAjQCNQIkAjYCLgI0Ah4CJAIfAjYCNwIXAhgCNAI4Ah4CNgIfAjkCHgI4AikCFwI3Ah8COQIfAjcCEQIZAjoCEQI6AhgCNAI7AjgCKQI8AhkCOgI3AhgCPQI2Aj4CPgI2Aj8CNgI5Aj8CKQI4AjwCOQI3Aj8CPAI6AhkCOgJAAjcCQQJCAjsCQQJDAkICRAI+AkUCRgJEAkUCOwJCAjgCRwI8AjgCQAI/AjcCQwJIAkICPgI/AkACPgJAAkUCSAJJAkICSgJLAkkCTAJGAk0CSQJLAkICRgJFAk0COAJCAkcCOgI8Ak4CQAI6Ak4CTwJQAlECUgJTAlACVAJVAlYCVwJYAlUCWQJNAlgCSwJRAloCSwJaAkICUQJQAloCVQJYAk0CVQJNAlsCTQJFAlsCRwJCAlwCQgJaAlwCWwJFAkACWwJAAk4CPAJHAk4CXQJeAlMCXgJfAlMCYAJhAl8CYgJWAmECUAJTAloCUwJfAloCYQJWAlsCVgJVAlsCWgJjAlwCXAJOAkcCXAJjAk4CYwJbAk4CWgJfAmMCYQJbAmMCXwJhAmMCZAJlAmYCZAJnAmUCaAJpAmoCaAJqAmcCZwJqAmsCZwJrAmUCZQJrAmwCZQJsAm0CbQJsAm4CaQJvAnACaQJwAmoCagJxAmsCagJwAnECawJyAmwCawJxAnICbAJzAm4CbAJyAnMCbwJ0AnACcgJ1AnMCbwJ2AnQCdAJ3AnACcAJ3AngCcAJ4AnECcQJ4AnkCcQJ6AnICcQJ5AnoCcgJ6AnsCcgJ7AnUCdgJ8AnQCdQJ9An4CdAJ8AncCegJ5AnsCewJ9AnUCfAJ/AncCfAKAAn8CdwJ/AngCeAJ/AoECeAKBAnkCeQKBAoICeQKCAnsCewKCAn0CgAKDAn8CfwKEAoECfwKDAoQCgQKFAoICgQKEAoUCggKFAoYCggKGAn0ChwKIAokCiQJkAooCiQKIAmQCigJkAmYCigKLAowCigJmAosCjAKLAo0CjgKPAocCjgKQAo8ChwJoAogChwKPAmgCZAJoAmcCZAKIAmgCZgJlAm0CZgJtAosCiwKRAo0CiwJtApECjQKRApICkAJpAo8CkAKTAmkCaAKPAmkCbQJuApECkQJuApQCkQKUApUCkwJvAmkCbgKWApQCbgJzApYCkwKXAm8CcwJ1ApYClwJ2Am8CdQJ+ApYCmAKZApcClwKZAnYCmQKaAnYCfAJ2ApoCfgJ9ApsCfAKcAoACnQKeApkCmQKfApoCmQKeAp8CmgKgAnwCmgKfAqACgAKhAoMCgAKcAqECfAKhApwCfAKgAqECgwKhAoQChQKEAqIChQKiAoYCfQKGAqICfQKiAqMCfQKjAqQCfQKkApsChwKlAqYChwKJAqUCpwKJAqgCpwKlAokCqAKKAqkCqAKJAooCqQKMAqoCqQKKAowCqgKMAqsCjQKrAowCpgKsAo4ChwKmAo4CjQKSAqsCqwKSAq0CrQKSAq4CrAKvApACrAKQAo4CkQKVApICkgKVAq4CrwKTApACrwKwApMClQKUArEClQKxArIClwKTArMCsAKzApMClAKWArECsQKWArIClgK0ArIClwKzApgCtQKYArMClgJ+ArQCtQK2ApgCfgK3ArQCmQKYAp0CtgKdApgCfgKbArcCtwKbArgCtgK5Ap0CtgK6ArkCnQK5ArsCnQK7Ap4CngK7Ap8CnwK7AqACoAK7AqECogK8AqMCowK8AqQCpAK8Ar0CpAK9ApsCmwK9ArgCvgK/AqUCvgKlAqcCqQKnAqgCqQLAAqcCqgKrAsECqwLCAsECvwLDAqYCpQK/AqYCqwKtAsICwgKtAsQCwwLFAqwCpgLDAqwCrQKuAsQCxAKuAsYCxwKvAsUCxQKvAqwCrgKVAsgClQKyAsgCrgLIAsYCxwKwAq8CxwLJArACyAKyAsoCyQKzArACyQLLArMCsgLMAsoCywK1ArMCsgK0AswCtALNAswCywLOArUCtAK3As0CtgK1As4CtwLPAs0CzQLPAtACtwK4As8CtgLRAroCtgLOAtECzgLSAtECugLRAtMCugLTArkCuQLTArsCuwLUAqECoQLUAoQChALUAtUC1QLWAoQChALWAqICogLWArwCvQK8AtcCvQLXArgCuALXAs8C0gLYAtEC0gLZAtgC0QLYAtMCuwLaAtQC1wLbAs8C1wK8AtsCvgKnAtwCpwLdAtwCpwLAAt0CwALeAt0CwAKpAt4CqQLfAt4CqQKqAt8CqgLgAt8CqgLBAuACwQLCAuACvwLhAuICvgLhAr8CvgLcAuECxALjAsICwwLiAuQCvwLiAsMCxALGAuUC4wLlAuYC4wLEAuUCwwLkAsUCxgLIAucC5QLGAucC6ALHAsUCyALpAucC6ALJAscCyALKAukCzALNAuoCywLrAs4CzQLQAuoCzgLrAtIC0gLrAuwC7QLsAusC0gLsAu4CzwLvAtAC0gLwAtkC0gLuAvAC7ALwAu4C7ALxAvAC2QLwAtgC2ALyAtMC0wLyAvMC0wLzArsCuwLzAvQCuwL0AtoC2gL1AtQC1QL2AtYC1gL3AvgC1gL4AvkC1gL5ArwCzwLbAvoCvAL6AtsCzwL6AvsCzwL7Au8C3ALdAvwC3QLeAv0C3gL+Av0C3gLfAv4C3wL/Av4C3wLgAv8C3AL8AuECAAPhAvwC4AIBA/8C4ALCAgEDwgLjAgED4QIAA+ICAgPjAuYC4gIDA+QC5QIEA+YCBQPFAuQC5QLnAgYD5QIGAwQD5wLpAgYD6QIHAwYD6AIIA8kC6QLKAgkD6QIJAwcDyQIKA8sCyQIIAwoDygLMAuoCygLqAgkD6wLLAgoD6wIKAwsD6wILA+0C0AIMA+oC0ALvAgwD7AINA/EC7ALtAg0D7QIOAw0D8QINAw8D8QIPA/AC8AIPAxAD8AIQA9gC2AIQAxED2AIRA/IC8gIRAxID8gITA/MC+AIUA/kCvAL5AvoCDgMVAw0DDgMWAxUDDQMVAw8DEAMXAxED+QIYAxkD+QIZA/oC+gIaA/sCAAP8AhsD/AIcAxsD/ALdAhwD/QIcA90C/gIdA/0C/gL/Ah0D/wIeAx0D/wIBAx4D4wIfAwED4wICAx8DAAMgA+ICAwPiAiAD5gIEAwIDAgMEAyEDAwMFA+QCAwMgAwUDIgMFAyADBQMjA8UCIgMjAwUDBAMGAyQDBgMHAyQDxQIIA+gCxQIjAwgDJQMmAwgDBwMJAycDCAMoAwoDCAMmAygDCQPqAikDCQMpAycDCgMoAwsDKgMLAygD6gIrAykDKgMsAwsDCwMsA+0C6gIMAy0D6gItAysD7QIsAy4DDAPvAi0D7QIvAw4D7QIuAy8D7wL7AjAD7wIwAy0DLQMwAzEDDgMyAxYDDgMvAzIDLwMzAzIDFgMyAxUDFQM0Aw8DDwM0AzUDDwM1AxADGQM2AzcDGQM3A/oC+gI3AzgD+wIaAzAD+gI4AxoDMAM5AzEDMAMaAzkDGwMcAzoDHAM7AzoDHAP9AjsD/QI8AzsD/QIdAzwDHQMeAzwDAAM9Az4DAAMbAz0DGwM6Az0DAQMfAx4DAAM/AyADAAM+Az8DHwMCAyEDHwMhA0ADIgMgA0EDIAM/A0EDIQMEA0IDBAMkA0IDIgNDAyMDIwMlAwgDIwNDAyUDJAMHA0QDBwMnA0QDJQNFAyYDJgNGAygDJgNFA0YDKANGAyoDKQNHA0gDKQMrA0cDKwMtA0cDLQNJA0cDLgMsAy8DLQMxA0kDMwNKAzIDMgNKA0sDMgNLAxUDFQNLA0wDFQNMAzQDNwNNA04DNwNOAzgDGgM4AzkDPQNPAz4DPQM6A08DPAMeA1ADHgNRA1ADHgMfA1EDUANRA1IDHwNAA1EDPwNTA0EDIgNBA1MDVANTAz8DQgNVAyEDIQNVA1YDUwNXAyIDQgMkA1UDIgNXA0MDWANDA1cDJANEA1UDVQNEA1kDQwNaAyUDJQNaA0UDRAMnA1sDRANbA1wDRQNdA0YDJwMpA0gDJwNIA1sDRgNdAyoDXQNeAyoDRwNfA0gDKgNeAywDLANeA2ADRwNJA18DLANgAy8DLwNgA2EDSQMxA2IDLwNjAzMDLwNhA2MDMwNjA2QDMwNkA0oDSgNkA2UDSgNlA0sDSwNlA2YDMQM5A2cDMQNnA2IDOANnAzkDYwNoA2QDZANpA2UDTgNqAzgDPgNPA2sDTwM6A2wDOgNtA2wDOgM7A20DOwNuA20DOwM8A24DPANvA24DPANQA28DPwM+A2sDPwNrA1QDIQNWA0ADUwNYA1cDWANwA0MDWQNEA3EDQwNwA1oDRANcA3IDRANyA3EDXANbA3IDRQNzA10DWwNIA3QDSANfA3QDXQN1A14DXQNzA3UDXgN1A2ADSQN2A18DSQNiA3YDYQN3A3gDYQN4A2MDZwN5A2IDYwN6A2gDYwN4A3oDdwN6A3gDdwN7A3oDaAN6A3wDaAN8A2QDZAN8A2kDagN9AzgDZwM4A34DZwN+A3kDOAN9A34DbANtA38DawOAA4EDawNPA4ADTwN/A4ADTwNsA38DbwNQA4IDUANSA4IDawOBA4MDUgNRA4QDggNSA4QDUQOFA4QDUQNAA4UDQAOGA4UDawODA1QDgwOHA1QDQAOIA4YDQANWA4gDVAOJA1MDVAOHA4kDVgNVA4gDVQOKA4gDUwOLA1gDUwOJA4sDVQNZA4wDVQOMA4oDWAOLA3ADWQNxA4wDcAONA1oDjgONA3ADWgOPA0UDWgONA48DcgNbA5ADRQORA3MDRQOPA5EDWwN0A5IDWwOSA5ADcwORA5MDdANfA5QDdAOUA5IDcwOTA3UDdQOTA5UDXwOWA5QDdQOVA2ADYAOVA5cDXwN2A5YDYAOXA2EDdgOYA5YDYQOXA3cDdgNiA5gDewOZA3oDegOZA3wDfQOaA34DYgN5A5gDfgOaA3kDfQObA5oDfwNtA5wDbQOdA5wDbQNuA50DbgNvA50DbwOeA50DbwOCA54DgwOBA58DhQOGA4QDgwOfA4cDiQOHA6ADiQOhA4sDiQOgA6EDigOMA6IDiwOOA3ADiwOhA44DjANxA6MDjAOjA6IDcQNyA6MDcgOkA6MDjQOOA48DcgOQA6QDjwOlA5EDkAOSA6YDkQOnA5MDkQOlA6cDkgOUA6gDkgOoA6YDkwOpA5UDkwOnA6kDlAOWA6oDlAOqA6gDqAOqA6sDlQOpA5cDlgOsA6oDlwOpA60DlgOYA6wDlwOuA3cDlwOtA64DmAOvA6wDdwOuA3sDewOuA7ADewOwA5kDmAN5A7EDmAOxA68DmgOyA7EDmgOxA3kDmQOzA3wDmgObA7IDfQO0A5sDsgO1A7EDsgObA7UDfwOcA7YDgQOAA7cDgAN/A7cDfwO2A7cDngOCA7gDggO5A7gDggOEA7kDhAO6A7kDhAOGA7oDhgO7A7oDhgOIA7sDiAO8A7sDiAOKA7wDoAO9A6EDigOiA74DigO+A7wDoQO/A44DoQO9A78DogOjA8ADogPAA74DowOkA8ADjgPBA48DjgO/A8EDpAOQA8IDjwPDA6UDjwPBA8MDkAOmA8QDkAPEA8IDpQPFA6cDpQPDA8UDpgOoA8YDpgPGA8QDpwPHA6kDqQPHA8gDqgOsA8kDqQPIA60DrQPKA64DrQPIA8oDrAOvA8sDrAPLA8kDrgPKA8wDrgPMA7ADrwOxA8sDsAPNA5kDsAPMA80DmQPNA7MDtAPOA5sDmwPOA7UDtgOcA88DnAPQA88DnAOdA9ADnQOeA9ADgQO3A9EDnwOBA9IDgQPRA9IDhwOfA9MDoAPTA9QDoAOHA9MDoAPVA70DoAPUA9UDvAO+A9YDvQPXA78DvQPVA9cDvgPAA9YDwAPYA9YDxQPZA8cDxgOrA9oDqwPbA9oDxwPcA8gDxwPZA9wDqwOqA9sDqgPJA9sDyQPdA9sDyAPcA8oDyQPLA90DygPeA8wDywOxA98DzAPgA80DzAPeA+ADzQPgA7MDtAPhA84DsQO1A98DzgPhA98DzgPfA7UDtAPiA+EDtgPPA+MD0AOeA+QDtwPlA9EDtwO2A+UDtgPjA+UDngPmA+QDngO4A+YDuAPnA+YDuAO5A+cDuQPoA+cDuQO6A+gDnwPSA9MDugPpA+gDugO7A+kDuwO8A+kD1APqA9UDvAPWA+sD1QPsA9cD1QPqA+wD1gPtA+sD1gPYA+0D1wPsA+4D7wPwA9kD8QPaA/ID2gPbA/ID2QPzA9wD2QPwA/MD2wP0A/ID3APzA/UD2wPdA/QD3AP2A8oD3AP1A/YD3QPLA/QDygP2A94DywPfA/cDywP3A/QD3gP4A+AD3gP2A/gD3wPhA/kD3wP5A/cD4AP4A/oD4AP6A/sD4AP7A7MD4QPiA/wD4QP8A/kDtAP9A/wDtAP8A+IDzwP+A+MDzwPQA/4D0APkA/4D0QPlA/8D/gPkAwAE5gPnAwEE0gP/AwIE0gPRA/8D5wPoAwEE0wMCBAME0gMCBNMD6APpAwQE1AMDBAUE1APTAwMEAwQCBAYE6QMHBAQE6QO8AwcE1AMFBOoDvAPrAwgEvAMIBAcE6gMJBOwD6gMFBAkE6wPtAwoE6wMKBAgECAQKBAsE7AMJBAwE7QMNBAoEDgQPBPADEATyAxEE8gMSBBEE8AMTBPMD8AMPBBME8gP0AxIE8wMTBPUD9AMUBBIE9QMVBPYD9QMWBBUE9AMXBBQE9AP3AxcE9gMYBPgD9wP5AxkE+AMYBPoD+wP6AxoEGwQcBP0D+QP8Ax0E+QMdBBkE/QMcBB0E/QMdBPwDGQQdBBwE/wPlAx4E5QMfBB4E5QPjAx8E4wP+Ax8EAATkAyAE5APmAyAE5gMhBCAE5gMBBCEEAgT/AyIE/wMeBCIEAQQjBCEEAQToAyMEAgQiBAYE6AMkBCME6AMlBCQE6AMEBCUEBQQDBAYEJQQEBAcEBQQGBCYEBwQIBCcEBQQmBCgECQQFBCgECAQLBCcECQQoBCkEKAQqBCkECgQrBAsELAQtBA8ELgQvBC0EMAQRBDEELQQvBDIEEQQSBDEEMwQxBDQEDwQyBBMEDwQtBDIEEgQ0BDEEMgQWBBME9QMTBBYEEgQUBDQEFQQ1BPYDFwT3AzYE9gM1BBgE9wMZBDYEGAQ3BPoD+gM3BDgE+gM4BBoEGQQcBDkEOgQ7BDkEOgQ5BBwEHwT+AzwE/gMABDwEAAQgBD0EIAQhBD0EIgQeBD4EBgQiBD8EIgQ+BD8EJAQlBCMEBgQ/BEAEJQQHBEEEBgRABCYEBwQnBEIEBwRCBEEEJgRDBCgEJwQLBEQEQgQnBEQEKARDBCoECwQrBEUERAQLBEUEKQRGBEcEKQQqBEYEKwRIBEUERwRGBEkESARKBEUESwRMBC8ELwRMBDIEMwQ0BE0EMgRMBE4EMgROBBYEFgROBE8ENAQUBFAEFgQ1BBUEFgRPBDUEFAQXBDYEFAQ2BFAENQRRBBgENgQZBFIEGARRBDcENwRTBDgEUQRTBDcEGQQ5BFIEOwRSBDkEOARUBFUEOARTBFQEVQRUBFYEUwRWBFQEOwRXBFgEOwRYBFIEWQRSBFgEWQRYBFoEHwQ8BFsEPARcBFsEPAQABFwEAAQ9BFwEPgQeBF0EHgQfBF0EPQQhBF4EIQQjBF4EPwQ+BF8EPgRdBF8EXgQjBGAEYAQjBGEEIwQlBGEEQARiBGMEQAQ/BGIEPwRfBGIEJQRBBGEEQQRkBGEEJgRABGMEQQRCBGQEJgRjBGUEQwQmBGUEQwRmBCoEQwRlBGYERARFBGcEKgRmBEYESQRoBGkEagRrBEoEaQRsBEwEagRNBG0ETARsBE4EbARuBE4ETQQ0BG8ETQRvBG0ETgRuBE8ENARQBG8ETwRwBDUENgRxBFAENQRwBHIENgRzBHEENQRyBFEEUQRyBHQENgRSBHMEUgR1BHMEUQR0BFMEUgR2BHUEWQR2BFIEUwR3BFYEUwR4BHcEXQR5BHoEXQQfBHkEHwRbBHkEWwRcBHsEXAQ9BHsEPQReBHsEXwRdBHwEXQR6BHwEYARhBH0EYgRfBH4EXwR8BH4EfQRhBH8EYQRkBH8EYgSABGMEYgR+BIEEYgSBBIAEZARCBIIEZASCBH8EYwSABIMEYwSDBGUEQgREBIQEggRCBIQEZQSFBGYEZgSFBIYERARnBIQEZgSGBEYEhgSFBIcEhARnBIgERgSJBEkERgSGBIkEhgSHBIkERQRKBIoERQSKBGcEiARnBIoEiASKBIsESQSJBGgESgRrBIoEawRtBIwEawSMBIoEiwSKBIwEaASNBGwEaASJBI0EbQRvBI4EbQSOBIwEbASNBG4EjQSPBG4EbwSQBI4EbgSRBE8EbgSPBJEEbwRQBJAETwSRBHAEUARxBJAEcASSBHIEcwSTBHEEcgSSBHQEkgSUBHQEcwR1BJMEdAR4BFMEdASUBHgEdgSVBHUElgR1BJUEdwR4BJcEdwSXBJgEeASZBJcEmgSbBJUEmgSVBJwEnQSWBJUEnQSVBJsEdgRZBJUEnASVBFkEWwSeBJ8EWwR7BJ4EewSgBJ4EegShBHwEegSiBKEEegR5BKIEWwSfBHkEeQSfBKIEewReBKAEXgSjBKAEXgR9BKMEXgRgBH0EowR9BKQEfQR/BKQEfgR8BKUEfgSlBIEEpAR/BKYEfwSCBKcEgASBBKgEgASoBIMEfwSnBKkEggSEBKcEpwSEBKkEZQSDBIUEgwSqBIUEqQSEBKsEhwSFBKwEhQSqBKwEqwSEBIgEhwStBIkEhwSsBK4EhwSuBK0EiASLBK8EiQStBLAErQSuBLAEiQSwBI0ErwSLBLEEjASOBIsEsQSLBI4EjQSwBI8EsQSOBLIEsASzBI8EjgSQBLIEjwSzBJEEkQSSBHAEkQSzBJIEkARxBLQEkAS0BLIEtQS0BJMEcQSTBLQEkgS2BJQEkwR1BJYEtQSTBJYElAS3BHgEeAS3BJkElAS4BLcEnQS5BJYEugS7BLwEvQS+BL8EnwSeBKIEngSgBMAEoASjBMAEfATBBKUEfAShBMEEogTBBKEEogSeBMIEogTCBMEEngTABMIEwASjBMMEwATDBMQEowSkBMMEgQSlBKgEpQTBBMUEwwSkBMYEpASmBMYEgwSoBKoEqASlBMcEpQTFBMcExgSmBMgEfwSpBKYEpgSpBMgEqgSoBMkEqATHBMkEyASpBMoEqQSrBMoEqgTJBKwEygSrBMsErATMBK4ErATJBMwEiASvBKsEywSrBK8EywSvBM0EzQSvBM4ErgTPBLAEzgSvBLEEsATPBNAEsATQBLME0QSxBLIEswTQBNIE0ATTBNIE0QSyBNQE0QTUBNUEswTSBJIEkgTSBLYE0gTTBNYE0gTWBLYEsgS0BNQEtQTVBNQEtQTUBLQEtgTWBLgE1QS1BNcEtgS4BJQElgTYBLUE1wS1BNgEuATZBLcEtwTZBNoEuATbBNkE2wTcBNkElgS5BNgE2QTcBN0EugTdBNwE3gTfBOAEvQTfBLkE3gS5BN8EugThBLsEugTcBOEE3ATiBOEE4gTjBOQE4gTkBOEE4wTlBOYE4wTmBOQE5QTnBOAE5QTgBOYEvQS/BN8E6ATgBN8EwgTABMQEwQTCBOkEwQTpBOoEwgTEBOkExATrBOkExATDBOsEwwTGBOsExQTsBMcExQTBBOwEwQTqBOwE6wTGBO0E6wTtBO4ExgTIBO0ExwTvBMkExwTsBO8E7QTIBMoE7QTKBPAEyQTvBPEEygTLBPIEyQTzBMwEyQTxBPME8gTLBPQEywTNBPQErgTMBM8EzATzBPUE9ATNBM4EzwTMBPUE9ATOBPYEzwT1BNAEsQTRBM4E9gTOBNEE0AT1BNME9QT3BNME9gTRBPgE0wT3BPkE+gT4BNUE+ATRBNUE0wT5BPsE0wT7BNYE+gTVBPwE1gTbBLgE1gT7BNsE+wT9BNsE/ATXBP4E/ATVBNcE/QT/BNsE/gQABQEF1wTYBAAF/gTXBAAF2wT/BNwE/wTiBNwE/wQCBQMF/wQDBeIEBAUBBecEAQUABd4EAQXeBOcE2AS5BN4E2ATeBAAFAwXjBOIEAwUFBeMEBQXlBOMEBQXnBOUE3gTgBOcE6gTpBAYF6QTrBO4E6QTuBAYF7AQHBe8E7ATqBAcF6gQGBQgF6gQIBQcFBgXuBAkFBgUJBQgF7gTtBPAE7gTwBAkF7wQKBfEE7wQHBQoFBwUIBQsFCAUJBQsFCQUMBQsFCQXwBAwFygTyBPAE8ATyBAwF8QQKBQ0F8QQNBfMECgUOBQ0FDAUPBRAFDAXyBBEFDAURBQ8F8gT0BBEFEAUPBRIF8wQNBfUEDwURBRMF9AT2BBMF9AQTBREF9QQNBRQFDQUVBRQFDQUOBRYFDQUWBRUFEgUPBRcFEgUXBRgFDwUTBRcF9QQUBfcE9gT4BBMFFAUZBfcEFAUVBRoFFAUaBRkFFQUbBRoFFwUTBRwFEwX4BBwF+QT3BBkFGgUdBRkFFwUcBR4F+AT6BBwFGQUfBfkEGQUgBR8FHgUcBfoE+wT5BCEF+QQfBSEFHwUiBSEFHgX6BPwE+wQhBf0E/QQjBf8EIQUjBf0EHgX8BP4E/wQjBQIFIwUkBQIFJAUlBSYFJAUmBQIFJQUnBSYFJwUEBSYF/gQBBSgFKQUBBQQFAgUmBQUFAgUFBQMFBAXnBAUFBAUFBSYFCgUHBSoFBwULBSoFCgUqBQ4FDAUQBQsFCwUQBSsFDgUqBSwFKgULBS0FCwUrBS0FKwUQBRIFLAUqBS0FKwUSBS0FDgUsBRYFLQUSBS4FFgUsBS8FLAUwBS8FLAUtBTAFLQUxBTAFLQUuBTEFGAUuBRIFMQUuBTIFLgUzBTIFLwUwBTQFLwU0BTUFMAU2BTQFMAUxBTcFMAU3BTYFMQU4BTcFMQUyBTkFMQU5BTgFNgU3BToFOwU8BT0FPgU/BUAFPgVBBT8FQAU/BUIFQwVEBUUFRgVHBTwFRgVFBUcFPwVIBUIFPwVJBUgFQgVKBUsFQgVIBUoFSwVMBU0FSwVKBUwFTQVMBU4FTwVOBVAFUAVOBVEFUQVSBUQFUQVOBVIFRAVTBUUFRAVSBVMFVAVVBVYFVwVYBVkFWgVbBVgFWgVcBVsFVAVdBV4FVAVWBV0FXAVfBWAFXAVgBVsFXgVhBWIFXgVdBWEFXwVjBWQFXwVkBWAFYwVlBWYFYwVmBWQFYgVnBT4FYgVhBWcFZQU9BWgFZQVoBWYFPQU8BWkFPQVpBWgFPgVqBUEFPgVnBWoFQQVqBWsFQQVrBT8FPAVHBWwFPAVsBWkFRQVtBWwFRQVsBUcFPwVuBUkFPwVrBW4FSQVuBW8FSQVvBUgFSAVvBXAFSAVwBUoFSgVwBXEFSgVxBUwFTAVxBXIFTAVyBU4FTgVyBXMFTgVzBXQFTgV0BXUFTgV1BVIFRQVTBXYFRQV2BW0FUgV1BXYFUgV2BVMFVgV3BXgFVgVVBXcFVQV5BXcFVQV6BXkFegV7BXkFegV8BXsFegVZBXwFWQV9BXwFWQVYBX0FWAV+BX0FWAVbBX4FVgV/BV0FVgV4BX8FeAV3BYAFeAWABX8FWwVgBYEFWwWBBX4FfQV+BYEFfQWBBYIFXQWDBWEFXQV/BYMFfwWABYQFfwWEBYMFYAVkBYUFYAWFBYEFggWBBYUFggWFBYYFZAVmBYcFZAWHBYUFhgWFBYcFhgWHBYgFYQWJBWcFYQWDBYkFgwWEBYoFgwWKBYkFZgVoBYsFZgWLBYcFiAWHBYsFiAWLBYwFZwWJBY0FiQWKBY4FiQWOBY0FaAVpBY8FaAWPBYsFjAWLBY8FjAWPBZAFZwWRBWoFZwWNBZEFagWRBZIFagWSBWsFjQWOBZIFjQWSBZEFaQVsBZMFaQWTBY8FbQWUBZMFbQWTBWwFkAWPBZMFkAWTBZQFawWVBW4FawWSBZUFbgWVBZYFbgWWBW8FkgWXBZYFkgWWBZUFbwWWBZgFbwWYBXAFlwWZBZgFlwWYBZYFcAWYBZoFcAWaBXEFmQWbBZoFmQWaBZgFcQWaBZwFcQWcBXIFmwWdBZwFmwWcBZoFcgWcBZ4FcgWeBXMFnQWfBZ4FnQWeBZwFcwWeBaAFcwWgBXQFnwWhBaAFnwWgBZ4FdAWgBaIFdAWiBXUFoQWjBaIFoQWiBaAFbQV2BaQFbQWkBZQFdQWiBaQFdQWkBXYFowWUBaQFowWkBaIFdwWlBaYFdwV5BaUFeQV7BaUFewWnBaUFewV8BacFfAWoBacFfAV9BagFdwWpBYAFdwWmBakFpgWlBakFpQWqBakFpQWnBasFpQWrBaoFpwWsBasFpwWoBawFfQWCBawFfQWsBagFgAWtBYQFgAWpBa0FqQWuBa0FqQWqBa8FqQWvBa4FqgWwBa8FqgWrBbEFqgWxBbAFqwWsBbEFggWGBbIFggWyBawFrAWyBbEFrQWuBbMFrgWvBbMFrwWwBbQFsAWxBbUFsAW1BbQFsQW2BbUFsQW3BbYFhgWIBbgFhgW4BbIFsQWyBbgFsQW4BbcFhAW5BYoFhAWtBbkFrQWzBboFrQW6BbkFrwW0BbMFtAW1BbsFtAW7BbMFtgW3BbUFiAWMBbcFiAW3BbgFigW8BY4FigW5BbwFuQW6Bb0FuQW9BbwFswW+BboFswW7Bb8FswW/Bb4FuwW1BcAFuwXABb8FtQXBBcAFtQW3BcIFtQXCBcEFjAWQBcMFjAXDBbcFtwXDBcIFjgXEBZIFjgW8BcQFkgXEBcUFkgXFBZcFvAW9BcUFvAXFBcQFlwXFBZkFvQW6BcUFmQXFBcYFmQXGBZsFugW+BcYFugXGBcUFmwXGBccFmwXHBZ0FvgW/BccFvgXHBcYFnQXHBcgFnQXIBZ8FvwXABcgFvwXIBccFnwXIBckFnwXJBaEFwAXBBckFwAXJBcgFoQXJBcoFoQXKBaMFwQXCBcoFwQXKBckFkAWUBcsFkAXLBcMFowXKBcsFowXLBZQFwgXDBcsFwgXLBcoFzAXNBc4FzgXPBdAFzgXNBc8F0AXPBdEF0QXPBdIF0QXTBdQF0QXSBdMF1AXTBdUFzQXWBc8FzQXXBdYFzwXWBdIF0gXWBdgF0gXYBdMF0wXYBdUFzAXZBdoFzAXOBdkFzgXbBdkFzgXQBdsF0AXcBdsF0AXRBdwF0QXdBdwF0QXeBd0F0QXUBd4F1AXfBd4F4AXhBeIF4AXjBeEF4gXhBeQFzAXaBc0F5AXNBdoF5AXhBc0F1AXVBeUF1AXlBd8F3wXlBeYF5gXnBegF5gXlBecF4wXpBeEF4QXpBeoFzQXqBdcF4QXqBc0F1wXqBesF1wXrBdYF1gXrBewF1gXsBdgF2AXsBe0F2AXtBe4F2AXuBdUF1QXuBeUF5QXuBecF5wXuBe8F4AXwBfEF4AXiBfAF4gXyBfAF4gXkBfIF5AXaBfIF2gXzBfIF2gXZBfMF2QXbBfQF2wXcBfUF3QXeBfYF3gXfBfcF3wX4BfcF3wXmBfgF5gX5BfgF5gXoBfkF6AX6BfkF4AXxBeMF+wXjBfEF+wX8BeMF6AXnBfoF+gX9Bf4F+gXnBf0F/wUABvwF4wUBBukF/AUBBuMF/AUABgEG6QUBBgIG6QUCBuoF6gUCBgMG6gUDBusF7AUEBu0F7QUFBu4F7gUFBgYG5wXvBQcG7gUGBgcG7gUHBu8F5wUIBv0F5wUHBggG/QUIBgkG+wUKBgsG+wXxBQoG8QUMBgoG8QXwBQwG8AXyBQ0G+AX5BQ4G+QUPBg4G+QX6BQ8G+gUQBg8G+gX+BRAG/gURBhAG/gX9BREGEgYTBhQG+wULBvwF/wX8BRMGFAb8BQsGFAYTBvwFEQYVBhYGEQb9BRUG/wUTBhcGEwYYBhcG/wUXBhkG/wUZBgAGAAYZBgEGAQYZBhoGAQYaBgIGBgYbBhwGBgYcBgcG/QUJBh0GCAYHBh0GCAYdBgkG/QUeBhUG/QUdBh4GEgYfBiAGEgYUBh8GFAYhBh8GFAYLBiEGCwYiBiEGCwYKBiIGEQYWBhAGEgYgBhMGIwYTBiAGIwYkBhMGFgYVBiUGEwYmBhgGJAYmBhMGJAYnBiYGGAYmBigGGAYoBhcGFwYoBikGFwYpBhkGHAYqBgcGBwYqBisGBwYrBh0GFQYeBiwGHQYrBiwGHQYsBh4GFQYtBiUGFQYsBi0GIwYuBi8GIwYgBi4GIAYwBi4GIAYfBjAGHwYhBjEGIwYvBiQGFgYyBjMGFgYlBjIGJAY0BicGNQY0BiQGJwY0BjYGJwY2BiYGJgY2BjcGJgY3BigGKwY4BjkGKwY5BiwGJQYtBjoGLAY5BjoGLAY6Bi0GJQY6BjIGLwY7BjwGLwYuBjsGDwYQBj0GEAY+Bj0GEAYWBj4GFgYzBj4GLwY/BiQGLwY8Bj8GNQY/BkAGNQYkBj8GMwYyBkEGNQZABkIGNQZCBkMGNQZDBjQGNAZDBkQGNAZEBjYGMgZFBkEGOgY5BkUGOgZFBjIGPwZGBkcGPwY8BkYGPAZIBkYGPAY7BkgGPgZJBj0GPgYzBkkGPwZKBkAGPwZHBkoGSwZKBkcGMwZBBkwGMwZMBkkGQAZNBkIGQAZKBk0GSgZOBk0GQgZNBkMGTwZQBjkGQQZFBlEGQQZRBkwGOQZQBlEGOQZRBkUGTAZRBlIGSwZTBlQGSwZHBlMGRwZVBlMGRwZGBlUGPQZWBlcGPQZJBlYGSQZYBlYGSQZMBlgGSwZZBkoGSwZUBlkGTAZaBlgGSgZZBk4GTgZbBk0GTQZbBlwGTQZcBkMGTAZSBloGUQZQBlIGVAZdBl4GVAZTBl0GUwZfBl0GVwZWBmAGVgZhBmAGVgZYBmEGVAZeBlkGWAZaBmEGWQZiBk4GTgZiBlsGWgZSBmMGUAZkBmMGUAZjBlIGWgZjBmUGXgZdBmYGYAZhBmcGXgZoBlkGXgZmBmgGaQZoBmYGYQZaBmoGYQZqBmcGWgZlBmoGWQZoBmIGaAZrBmIGaQZsBm0GaQZmBmwGZgZuBmwGZgZdBm4GYAZnBm8GZwZwBm8GZwZqBnAGaQZtBmgGagZxBnAGawZyBmIGYgZyBnMGYgZzBlsGZAZ0BmMGagZlBnUGagZ1BnEGYwZ0BnUGYwZ1BmUGbQZsBnYGbAZuBnYGYAZvBncGbQZ4BmgGaAZ5BmsGaAZ4BnkGawZ5BnIGcgZ5BnoGewZ8BnQGdAZ8BnUGfQZ+Bn8GfwaABoEGfwZ+BoAGggaDBoQGhQaGBocGiAaJBooGgQaLBowGgQaABosGgAaNBosGggaOBo8GggaEBo4GgQaMBpAGhAaRBo4GkgaQBpMGhgaTBpQGhgaUBocGlQaWBpcGlQaXBokGkQaYBpcGjAaLBpkGiwaaBpkGiwaNBpoGmwacBp0GmwaPBpwGjwaeBpwGjwaOBp4GjAafBpAGjAaZBp8GjgaRBqAGjgagBp4GnAaeBqAGkAahBpMGkAafBqEGkwahBqIGkwaiBpQGnwaiBqEGlAaiBqMGlAajBqQGpQamBqcGpQanBpYGkQaXBqgGkQaoBqAGlganBqgGlgaoBpcGoAaoBqcGmQaaBqkGmgaqBqkGmgarBqoGrAatBq4GrAadBq0GnQavBq0GnQacBq8GmQawBp8GmQapBrAGnAagBq8GrQavBqAGrQagBrEGnwayBqIGnwawBrIGogayBrMGogazBqMGsAazBrIGowazBrQGtQa2BrcGtQa3BqYGoAanBrgGpga3BrgGpga4BqcGsQagBrgGsQa4BrcGqQaqBrkGqga6BrkGqga7BroGvAa9Br4GvAauBr0Grga/Br0GrgatBr8GqQbABrAGqQa5BsAGuQbBBsAGrQaxBr8GvQa/BrEGvQaxBsIGsAbDBrMGsAbABsMGswbDBsQGswbEBrQGwAbBBsQGwAbEBsMGtAbEBsUGtAbFBsYGxwbIBskGxwbJBrYGsQa3BsoGtgbJBsoGtgbKBrcGwgaxBsoGwgbKBskGuQa6BssGugbMBssGuga7BswGuwbNBswGzgbPBtAGzgbRBs8Gzga+BtEGvgbSBtEGvga9BtIGuQbLBsEGywbTBsEGywbMBtMGzwbRBtQGzwbUBtUGvQbCBtIG0QbSBsIG0QbCBtQGwQbWBsQGxAbWBsUGwQbTBtYGxQbWBtcGxQbXBtgG0wbXBtYG2AbXBtkG2gbbBtwG3QbcBt4G3QbeBsgGwgbJBt8GyAbeBt8GyAbfBskG1AbCBt8G1AbfBt4GzAbgBuEGzAbNBuAGzQbiBuAGzQbjBuIGzQbkBuMG5AblBuMG5gbnBugG6QbqBucG6QbrBuoG6QbQBusG0AbsBusG0AbPBuwGzAbtBtMGzAbhBu0G4QbgBu4G4QbuBu0G4AbiBu4G6gbrBu8GzwbVBvAGzwbwBuwG6wbsBvAG6wbwBu8G1QbxBvAG1QbUBvEG0wbyBtcG0wbtBvIG1wbyBvMG1wbzBtkG7QbuBvMG7QbzBvIG2QbzBvQG9AbzBvUG9gb3BvgG+Qb4BvoG+Qb6BtsG2wb6BvEG2wbxBtwG7wbwBvEG7wbxBvoG1AbeBvEG3AbxBt4G4gbjBvsG4wb8BvsG4wblBvwG5Qb9BvwG5Qb+Bv0G/gb/Bv0G/gYAB/8G/gYBBwAH/gboBgEH6AYCBwEH6AYDBwIH6AbnBgMH5wYEBwMH5wbqBgQH4gb7Bu4G+wYFB+4G+wb8BgUH/AYGBwUH/Ab9BgYHAQcCBwcHAQcHBwgHAgcDBwkHAgcJBwcH6gbvBgoH6gYKBwQHAwcEBwoHAwcKBwkH7gYLB/MG8wYLB/UG7gYFBwsH9QYLBwwHBQcMBwsHBQcGBwwH9QYMBw0H9QYNB/cG9wYNBw4HBwcOBw0HBwcJBw4H9wYOBwoH9wYKB/gGCQcKBw4H7wb6BgoH+AYKB/oG/wYIB/0G/wYABwgHAAcBBwgH/QYPBwYH/QYIBw8HCAcHBxAHDAcGBw8HDAcPBw0HDQcPBxAHDwcIBxAHBwcNBxAHEQcSBxMHEwcSBxQHFQcWBxcHFQcYBxYHFwcWBxkHEgcaBxsHEgcbBxQHGAccBxYHGAcdBxwHFgceBxkHFgccBx4HGgcfBxsHGgcgBx8HGwcfBxQHHAchBx4HIAciBx8HHwcjBxQHHQckBxwHHQclByQHHAcmByEHHAckByYHIgcnBx8HHwcoByMHHwcnBygHJQcpByQHJAcpByYHEQcqBysHEQcTByoHEwcsByoHFQcXBy0HFwcuBy0HEQcvBxIHEQcrBy8HGgcvBzAHGgcSBy8HKwcwBy8HEwcUBzEHEwcxBywHFQcyBxgHFQctBzIHFwcZBy4HGQceBzMHLgczBzQHLgcZBzMHGgcwBzUHFAc2BzEHGAc3Bx0HGAcyBzcHHgc4BzMHGgc1ByAHFAc5BzYHHQc3BzoHHgchBzgHIAc1BzsHIAc7ByIHFAcjBzkHHQc8ByUHHQc6BzwHIQcmBz0HIQc9BzgHIwcoBz4HIwc+BzkHJQc8BykHOwc/ByIHIgdABycHIgc/B0AHKAcnB0EHKAdBBz4HJwdAB0EHKQdCB0MHKQc8B0IHKQdDB0QHQwdCB0QHKQdFByYHKQdEB0UHJgdFBz0HPwdGB0AHQAdHB0EHQAdGB0cHQgdIB0QHQgdJB0gHRAdIB0UHRgdKB0cHSQdLB0gHKwdMB00HKwdOB0wHKwcqB04HKgdPB04HKgcsB08HLQdQB1EHLQdSB1AHLQcuB1IHLgc0B1IHKwdTBzAHKwdNB1MHLAcxB1QHLAdUB08HLQdVBzIHLQdRB1UHNAczB1YHMAdTBzUHMQc2B1cHMgdYBzcHMwc4B1YHNgc5B1kHNwdaBzoHNQdbBzsHNQdTB1sHOgdcBzwHOAc9B10HOAddB1YHOwdbB14HOQc+B18HOQdfB2AHOwdeBz8HPgdBB18HPAdhB0IHPAdcB2EHPQdFB10HPwdeB2IHPwdiB2MHPwdjB0YHQgdkB0kHQgdhB2QHRQdlB10HRQdIB2UHRwdKB2YHRwdmB0EHRgdmB0oHSQdnB0sHSQdkB2cHSAdLB2gHSwdnB2gHSAdoB2kHSAdpB2UHYwdqB0YHRgdrB2YHRgdqB2sHZwdsB2gHTQdMB20HUgc0B24HNAdWB24HVgddB28HbwddB3AHWwdxB14HcgdxB1sHXQdzB3AHXgdxB3QHXgd0B2IHXwdBB3UHYQd2B2QHXQdlB3cHXQd3B3MHYgd4B2MHYgd0B3gHdAd5B3gHYwd4B3oHQQdmB3sHQQd7B3UHfAd1B3sHdgd9B34Hdgd+B2QHZQdpB38HZQd/B3cHYwd6B2oHeAeAB3oHagd6B4EHZgdrB4IHZgeCB3sHageBB4IHageCB2sHeweCB4EHZwdkB2wHbAdkB4MHbAeDB2gHZAd+B4MHaQdoB4QHaAeDB4QHaQeEB38HcQeFB3QHdAeFB4YHcwd3B4cHcweHB4gHdAeJB3kHdAeGB4kHfAd7B4oHfQeLB34HeAd5B4AHiQeAB3kHiQeMB4AHgAeNB3oHeweBB44HeweOB4oHegeNB44HegeOB4EHfgePB4MHfgeLB48HgwePB5AHgweQB4QHfweEB5EHhAeQB5EHgAeSB40HgAeTB5IHjQeSB44HjweUB5AHjweVB5QHkAeUB5EHhwd3B5YHhweWB5cHiQeYB4wHiQeGB5gHjAeYB5MHjAeTB4AHigeOB5kHigeZB5oHiwebB48HiwecB5sHdwd/B50HdwedB5YHkQedB38HmAeeB5MHkwefB5IHjgeSB6AHjgegB5kHkgefB6AHjwehB5UHjwebB6EHlQehB6IHlQeiB5QHlAeiB5EHkQejB50HpAelB4YHhgemB5gHhgelB6YHlgedB6cHmAeoB54HmAemB6gHngeoB5MHkweoB6kHkwepB58HmQegB6oHnwepB6oHnweqB6AHmwerB6EHoQerB6IHogesB5EHnQejB6cHkQesB6MHqQetB6oHqwesB6IHqweuB6wHlgenB68HmQeqB7AHmQewB7EHmweyB6sHmwezB7IHpwejB7QHrAe0B6MHqQeoB7UHqgetB7YHqge2B7AHqQe1B7YHqQe2B60Hqwe3B64HqweyB7cHrge3B7gHrge4B6wHrAe5B7QHpQe6B6YHuwe8B6YHpge9B6gHvAe9B6YHpwe0B74HqAe9B78HvwfAB6gHqAfAB8EHqAfBB7UHsAe2B8IHsAfCB8MHtQfBB8IHtQfCB7YHwwfCB8EHsgfEB7cHsgfFB8QHtwfEB8YHtwfGB7gHxQfGB8QHuAfGB7kHuAe5B6wHtAe5B74HuwfHB7wHyAenB8kHvAfKB70Hpwe+B8kHvQfKB78HwwfBB8sHwAfLB8EHxQfMB8YHxgfMB80HxgfNB7kHvge5B84HzwfQB8cH0QfJB9IHxwfTB7wHxwfQB9MHvAfTB8oHyQe+B9QHyQfUB9IHzgfUB74HvwfKB9UHvwfVB8AH1gfLB9cHwAfVB9cHwAfXB8sH2AfZB8wHzAfZB80Hzge5B9oHzQfaB7kHzgfaB9QH2wfcB9AH3QfSB94H0AffB9MH0AfcB98H0gfUB94H0wfgB8oH0wffB+AHygfgB9UH4QfXB+IH1QfiB9cH4wfkB9kH2QfkB+UH2QflB80HzQflB9oH5gfnB9wH6AfeB+kH3AfqB98H3AfnB+oH3gfUB+sH3gfrB+kH3wfqB+AH6gfsB+AH4AfsB+0H4AftB9UH1QftB+4H1QfuB+IH5AfvB+UH5QfwB9oH1AfaB/AH1AfwB+sH8QfyB+cH8wfpB/QH5wfyB+oH6QfrB/QH9QfuB/YH7Qf2B+4H9wf4B+8H7wf4B/kH7wf5B+UH5Qf5B/AH+gf7B/IH8gf8B+oH6gf8B/0H6gf9B+wH9AfrB/4H8Af/B/4H8Af+B+sH7Af9B+0H/QcACO0HAQj2BwIIAQgCCAMI7QcCCPYHBAgFCPgHBAgGCAUI+AcFCAcI+AcHCPkH+QcHCP8H+Qf/B/AH+wcICPIHCQj0BwoICQgKCAsI8gcMCPwH8gcICAwI/AcMCP0H/QcMCAAIBwgNCP8H9Af+BwoIAAgCCO0HAwgCCA4IAAgOCAIIBggHCAUIBggPCAcIDwgNCAcIEAgRCPsHEAgSCBEIEwgLCBQIEwgUCBUI+wcWCAgI+wcRCBYICwgKCBcICwgXCBQICAgWCAwIFggYCAwIDAgYCAAIGQgOCBoIGQgaCBsIAAgaCA4IHAgdCA8IHAgeCB0IDwgdCA0IDQgfCP8HCgj+Bx8ICggfCBcI/wcfCP4HIAghCBIIIAgiCCEIIwgVCCQIIwgkCCUIEggmCBEIEgghCCYIFQgUCCcIFQgnCCQIEQgoCBYIEQgmCCgIFggoCBgIKQgbCCoIKQgqCCsILAgtCB4ILAguCC0IFAgXCC8IFAgvCCcIHwgvCBcIGAgwCAAIGwgaCDEIGwgxCCoIAAgwCDEIAAgxCBoIMAgqCDEIHggyCB0IHggtCDIIHQgyCDMIHQgzCA0ILQgzCDIIHwgzCC8IDQgzCB8INAg1CDYINwg4CDkIOgg7CCIIOgg2CDsIPAglCD0IPAg9CDgIIgg7CCEIJQgkCD0IIQg+CCYIIQg7CD4IPwgrCEAIPwhACEEIQghDCC4IQghECEMIJAgnCEUIJAhFCD0IJgg+CCgIGAgoCEYIGAhGCDAIPghGCCgIKwgqCEcIKwhHCEAIMAhGCEcIMAhHCCoILghICC0ILghDCEgILQhICEkILQhJCDMIMwhJCEoIMwhKCC8IJwgvCEoIJwhKCEUISwhMCDUITQg5CE4INQhPCDYINQhMCE8IOQg4CFAIOQhQCE4INghRCDsINghPCFEIOAg9CFIIOAhSCFAIOwhRCFMIUQhUCFUIUQhVCFMIVghBCFcIVghXCFgIWQhaCEQIWQhbCFoIPQhcCFIIXQhSCFwIXQhcCF4IOwhTCD4IPghTCF8IVQhfCFMIQQhACGAIQQhgCFcIRAhhCEMIRAhaCGEISghiCEUIXghFCGIIPQhFCFwIXghcCEUIPghfCEYIQAhHCEYIQAhGCGAIXwhgCEYIQwhjCEgIQwhhCGMISghJCGMISghjCGIISAhjCEkIYQhiCGMIZAhlCGYIZAhnCGgIZAhmCGcIZghlCGkIZghpCGcIaghrCGwIaghsCG0IbghtCGwIbghsCG8IaAhwCEwIaAhnCHAIZwhpCHEIZwhxCHAIawhOCHIIawhyCGwIbwhsCHIIbwhyCHMIcAhxCHQITAhwCE8ITghQCHUITgh1CHIIcwhyCHUIcwh1CHYITwhwCHcIcAh0CHcIeAhYCHkIeAh5CHoIewh8CH0IUAhdCHUIdgh1CF0IdghdCH4ITwh3CFEIUQh3CFQIdwh/CIAIdwiACFQIWAiBCHkIewiCCFsIewh9CIIIfghdCIMIUAhSCF0IVQhUCF8IVAiACF8IWAhXCIQIWAiECIEIgAiBCIQIgAiECF8IWwiFCFoIWwiCCIUIggiDCF4IggheCIUIgwhdCF4IVwhgCF8IVwhfCIQIWghiCGEIWgiFCGIIhQheCGIIZQiGCGkIZQiHCIYIiAiJCIoIiAhuCIkIaQiGCIsIhgiMCIsIjQiKCI4IjQiOCI8IbghvCIkIigiJCG8IighvCI4IaQiLCJAIaQiQCHEIiwiMCJAIkQiPCJIIjwiOCJMIjwiTCJIIjghvCHMIjghzCJMIcQiQCHQIlAh6CIwIkQiSCHwIdAiQCJUIegiWCIwIkAiMCJYIkAiWCJUIkgiTCHYIkwhzCHYIdAiVCHcIdwiVCH8Iegh5CJcIegiXCJYIlQiWCJcIlQiXCH8IfAiYCH0IfAiSCJgIkgh2CH4Ikgh+CJgIeQiBCH8IeQh/CJcIgAh/CIEIfQiZCIIIfQiYCJkIfgiDCJkIggiZCIMImAh+CJkImgibCJwInQieCJ8ImwigCJwImwihCKAIogijCKQIogilCKYIogikCKUIpwioCJoIpwiaCKkIqQiaCKoIowirCKQIpAifCKUIpQifCKwIqAibCJoIpAidCJ8IqwidCKQInwitCKwInAiuCJoImgiuCKoInQivCJ4IrQifCLAIqAixCKEIqAihCJsIrwiyCJ4IngizCJ8InwizCLAIsQi0CKEIoAi1CJwInAi1CK4IngiyCLMIoQi0CKAIqwijCLYIogi2CKMIpQisCKYIpwi3CKgIqAi3CLgIqgi5CKkIqQi5CLoIqwi7CJ0IrAitCLwIqAi4CLEIqgiuCL0Iqgi9CLkInQi7CK8IrQiwCL4IrQi+CLwIrgi/CL0IsAjACL4Irgi1CL8IsgivCMEIsgjBCMIIsgjCCLMIswjCCMAIswjACLAItAixCMMIsQjECMMItAjDCMUItAjFCKAIoAjFCMYIoAjGCLUIwQjHCMIItgiiCMgIogjJCMgIogimCMkItwjKCMsItwinCMoIpwipCMoIqQi6CMoItgjICMwIqwi2CMwIpgjNCMkIpgisCM0ItwjOCLgItwjLCM4Iugi5CM8IqwjMCNAIuwirCNAIrAi8CM0IuAjRCLEIuAjOCNEIuQi9CNIIuQjSCM8IuwjTCK8IuwjQCNMIvgjUCLwIvQi/CNIIvgjACNQIvwjVCNIIrwjTCMEIwAjWCNQIsQjRCMQIxAjXCMMIvwi1CNgIvwjYCNUIxgjZCNgIxgjYCLUIxwjaCMIIwgjaCNYIwAjCCNYIwwjXCNsIwwjbCMUIxQjbCMYIxgjbCNkIyAjcCN0IyAjeCNwIyAjJCN4IywjKCN8IygjgCN8Iygi6COAIyAjdCMwIzAjdCOEIyQjNCN4IzQjiCN4I4Ai6CM8IzAjhCNAIzQi8COIIzgjjCNEIzwjSCOQI5QjPCOQI0AjmCNMI1AjnCLwI6Ai8COcI0gjVCOQI0wjmCOkI1AjqCOcI0QjjCOsI0wjHCMEI0wjpCMcI1gjqCNQI0QjrCMQI6wjXCMQI2gjHCOwI2gjsCNYI1gjsCOoI1wjtCNsI7gjtCNcI2wjtCNkI3QjcCO8I3AjeCO8IywjwCPEIywjfCPAI3wjgCPAI4QjdCO8I7wjeCPIIzgjLCPEI8QjwCPMI4AjlCPAI8AjlCPMI4AjPCOUI4QjvCPQI7wjyCPQI3gjiCPUI3gj1CPIIzgjxCPYI8Qj3CPYI8QjzCPcI8wjlCPgIvAjoCOII9QjiCOgIzgj5COMIzgj2CPkI5QjkCPgI0AjhCOYI4Qj0COYI+Qj2CPoI1Qj4COQI5gj0COkI5wjqCOgI6gj7COgI4wj5COsI6wj5CO4I+Qj6CO4I1Qj8CPgI/Qj4CPwIxwjpCP4I7Aj+CP8I6gj/CPsI7Aj/COoI/gj7CP8I6wjuCNcI7ggACe0I+ggACe4I2QgACfwIAAn9CPwI1QjYCPwI2Qj8CNgIxwj+COwI2QjtCAAJ9AjyCAEJ8gj1CAEJ8wj4CPcI6Aj7CPUIAQn1CPsI9gj3CPoI9wj4CP0I9Aj+COkI9AgBCf4IAQn7CP4I+gj3CAAJ9wj9CAAJAgkDCQQJAgkFCQYJAgkECQUJBgkFCQcJCAkJCQoJCAkLCQkJAwkMCQQJAwkNCQwJBAkMCQUJBQkOCQcJCwkPCRAJCwkRCQkJCwkQCREJCQkRCRIJDAkTCQUJBQkUCQ4JBQkTCRQJDwkVCRAJDAkWCRMJEwkWCRcJFQkYCRAJEAkZCREJEQkaCRIJEQkZCRoJDQkbCQwJDQkcCRsJDAkdCRYJDAkbCR0JFgkdCR4JGAkfCRAJGAkgCR8JEAkhCRkJEAkfCSEJGQkiCRoJGQkhCSIJIwkkCRwJIwklCSQJHAkmCRsJHAkkCSYJGwknCR0JGwkmCScJHQknCSgJIAkpCR8JHwkpCSEJIQkqCSIJIQkpCSoJIgkrCSwJIgkqCSsJJQktCSQJJQkuCS0JJAktCSYJJgkvCScJJgktCS8JJwkvCTAJKQkxCSoJKQkyCTEJKgkzCSsJKgkxCTMJAgk0CTUJAgk2CTQJAgkGCTYJBgk3CTYJCAk4CTkJCAk6CTgJCAkKCToJAgk7CQMJAgk1CTsJPAk7CTUJPAk9CTsJBgkHCT4JBgk+CTcJCAk/CQsJCAk5CT8JQAk/CTkJCgkJCUEJCglBCToJCQlCCUEJCQkSCUIJOglCCUMJOglBCUIJAwk7CQ0JPQlECTsJCwlFCQ8JCwk/CUUJEglGCUIJDQk7CUcJRAlHCTsJEgkaCUgJEglICUYJDQlJCRwJDQlHCUkJIwlJCUoJIwkcCUkJRAlJCUcJRAlKCUkJGgkiCUsJGglLCUgJIglMCUsJIgksCUwJIwlNCSUJIwlKCU0JLAkrCU4JLAlOCUwJJQlPCS4JJQlNCU8JLglPCVAJLglQCS0JLQlQCVEJLQlRCS8JMglSCVMJMglTCTEJKwkzCVQJKwlUCU4JMQlTCVQJMQlUCTMJPAk1CVUJNQlWCVUJNQk0CVYJNAlXCVYJNAk2CVcJNglYCVcJNgk3CVgJQAk5CVkJOQlaCVkJOQk4CVoJOAlbCVoJOAk6CVsJOglcCVsJOglDCVwJPAldCT0JNwk+CV4JNwleCVgJQwlCCV8JQwlfCVwJPQldCUQJQglGCWAJQglgCV8JRAldCWEJRglICWIJRgliCWAJRAljCUoJRAlhCWMJSAlLCWQJSAlkCWIJSwllCWQJSwlMCWUJYgllCWYJYglkCWUJSglnCU0JSgljCWcJTAlOCWgJTAloCWUJTQlnCU8JUQlQCWkJaglrCVIJUglrCVMJTglUCWgJQAlsCW0JQAlZCWwJWQlaCWwJWwlcCW4JWAleCW8JXAlfCXAJXAlwCW4JXwlgCXAJYAliCXEJYglyCXEJYglmCXIJZgllCXMJZglzCXIJZQloCXMJUAl0CWkJaQl0CXUJVwlYCXYJWglbCXcJWwluCXcJPAl4CV0JWAlvCXYJXQl4CXkJXQl5CWEJYAlxCXAJYQl6CWMJYwl7CWcJYwl6CXsJZwl7CU8JPAl8CX0JPAlVCXwJVQl+CXwJVQlWCX4JVgl/CX4JVglXCX8JVwl2CX8JbQlsCYAJbAlaCYEJWgl3CYEJPAl9CXgJdglvCYIJbwmDCYIJbwmECYMJbQmFCYYJbQmACYUJeQmHCWEJYQmHCXoJcglzCYgJcwloCYkJcwmJCYgJdAmKCYsJjAmNCWsJaAlUCYkJfQl8CY4JfAl+CY4JfQmOCY8JfQmPCXgJggmDCZAJgAmRCYUJgwmSCZAJhQmRCZMJkgmUCZAJkwmRCZUJcgmICZYJcQlyCZYJcQmWCZcJiAmJCZYJewmYCU8JTwmYCVAJUAmYCXQJdAmYCZkJdAmZCYoJmgmbCZwJmgmcCY0JjQmcCWsJawmcCZ0JawmdCVMJiQlUCZ4JUwmdCZ4JUwmeCVQJjgmfCaAJjgl+CZ8JfgmhCZ8Jfgl/CaEJfwmiCaEJfwl2CaIJgAmjCaQJgAlsCaMJbAmlCaMJbAmBCaUJgQmmCaUJgQl3CaYJdwmnCaYJdwluCacJjgmoCY8JjgmgCagJeAmoCakJeAmPCagJoAmfCaoJoAmqCagJnwmhCasJnwmrCaoJdgmCCawJdgmsCaIJoQmiCawJoQmsCasJggmtCawJggmQCa0JgAmuCZEJgAmkCa4JpAmjCa8JpAmvCa4JowmlCbAJowmwCa8JpQmmCbEJpQmxCbAJbglwCbIJbgmyCacJpgmnCbIJpgmyCbEJeAmpCXkJqQmoCbMJqAmqCbQJqAm0CbMJqgmrCbQJqwmsCbUJrAmtCbUJrgmvCbYJrwmwCbYJeQmpCYcJkAmUCa0JkQmuCZUJsAmxCbcJsQmyCbcJhwmpCbgJqQmzCbkJqQm5CbgJswm0CboJswm6CbkJtAmrCbsJtAm7CboJqwm1CbwJqwm8CbsJlAm9Cb4JlAm+Ca0JtQmtCb4JtQm+CbwJlQm/CcAJlQmuCb8Jrgm2CcEJrgnBCb8JtgmwCcIJtgnCCcEJsAm3CcIJcAlxCcMJcAnDCbIJtwmyCcMJhwnECXoJhwm4CcQJuAm5CcUJuAnFCcQJuQm6CcYJuQnGCcUJugm7CccJugnHCcYJuwm8CcgJuwnICccJvQnJCcoJvQnKCb4JvAm+CcoJvAnKCcgJwAnLCcwJwAm/CcsJvwnBCc0JvwnNCcsJwQnCCc4JwQnOCc0Jwgm3Cc8JwgnPCc4JcQmXCdAJcQnQCcMJtwnDCdAJtwnQCc8JlwnRCdAJlwmWCdEJegnECXsJyQnSCcoJzAnLCdMJlgmJCdEJ1AnVCdYJ1AnWCdIJigmZCdYJignWCdUJ1wnYCZsJ1wnTCdgJmwnYCZwJxAnZCdoJxAnFCdkJxQnbCdkJxQnGCdsJxgnHCdsJxwncCdsJxwnICdwJyAndCdwJyAnKCd0JywneCd8JywnNCd4JzQngCd4JzQnOCeAJzgnPCeAJzwnhCeAJzwnQCeEJ0AniCeEJ0AnRCeIJxAnjCXsJxAnaCeMJ2gnZCeQJ2gnkCeMJ2QnbCeQJ2wncCeUJ2wnlCeQJygnSCeYJygnmCd0J3AndCeYJ3AnmCeUJywnnCdMJywnfCecJ3wneCegJ3wnoCecJ3gngCegJ4AnhCekJ4AnpCegJ0QmJCeoJ0QnqCeIJ4QniCeoJ4QnqCekJewnrCZgJewnjCesJ4wnkCesJmAnrCZkJmQnrCewJ5AnlCewJ5AnsCesJ0gnWCe0J0gntCeYJmQnsCe0JmQntCdYJ5QnmCe0J5QntCewJ0wnuCdgJ0wnnCe4J2AnuCZwJ5wnoCe4JnAnuCe8JnAnvCZ0J6AnvCe4J6AnpCe8JiQmeCfAJiQnwCeoJnQnvCfAJnQnwCZ4J6QnqCfAJ6QnwCe8J",c:[[454,16773334],[158,14063711],[727,3115676],[145,4826549],[325,4826549],[393,3115676],[104,16757279],[239,16762414]],pivot:[0,.36,0]},arm:{p:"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",n:"3MOXy+SQ/OWECM2MFQCDFdmJOPGP5f+EPRaT/hqEzBmP3j+X/kSVFzeQ9cORKNqOtMyow6+zVgmjPe+SpP2pphiqRzWltTKm0U6o/1+sLGG80WC89ZW92LGlFq6hFpi6RL6suKrEU+2iYAitae26o7fSjeXSiv3SaSrGWza5t067o0rSRlC6vGHT2Jy9vJvcQqLKZdDEZLvcjc/rbhvHjyrZYk7qRWLV2nTe/3jWFnfZ5Ybr9YjZFIjdV6vcegzeg/zqcDjqgxgDtWTqKHfrtZr8fej6Z7b6oLAZfRb6jM0DizIDa0UDolAbyHIDMnIbVF8D/38D2IoXrKYec9AZe+4YfA8Yi/0yjeItbzgbjykrzHEbTVgz1Jg6rLU7ra80ZO9MZ9A4pMlFaSo5ZTc1uUxJz19ELmBF/3I5FnYq9Z1O07BY9bpqE6xdw7dUMrFWUNFWJr9mXMZCRu9pZA1Nu8pcs+Rhp/1aQAxtsxhivDReRTNd8VtXFmNM0ctpE+988956Rg1pJPZ50+R00P521Bl0LjRq5jpu/jF1Fjxu++h9Fhp6/vWBMP2KG/KFIAaFDwaCLRiMIBiICOmDHPOF6t2I2NaPTRiePQSQQyebMSiS+d6GHvCGMu+MzNGWx9CZtMqptcqpVhOlXSGw29KPD8SRUQKeqca4rMizrcmxTzetW0HE56+hC6SpvcalOsGiTd6hpse7ZR25bTDV35+1x62y+ZyyMKuvVLq/X96zYfCwYRWxlsXaayPGoMbFmMXWbybQYUnbyp3F5pi8tq3DYb3QbxvIcQLFcTftY03sw5vSt5zimrrict7UdSfij8f4dCzkdS/yZkz+wpXibcfievDidTH+jswRazsiY00Rk78Het4Hc8r2fvAHfRUHeScHYkogtJoHraMZjswSktIsWTxEl8cre/AZcdIlktIsdicZmNk+mNg9YCdKtpwZsKcrat49cRQ3biswm9tDpeJTWjNKUDpQUjFUtaw6rrdAa8wrq+Zas+xjTydcOypoSS9dSi9cQy1jtLxMr8pRYsw9Yd5LpOJSZAJPxvZwyvlyv/JsMCdvIiF2Fh16NShsLSZxNShsttBbv95oVMxQUN5dQsxfQt1nyN5tUvBfPvBuPRVtHBN63gN67Ap97wt92wJ5Cxh8ARR98w1+w8xiy9Rr5spwMctoONZqMd1w6PB81fB2+cxzHstvFfh9+RB+8Q1+3amq3cKX/cKRv+CX2uCL/eCFH+CJHcGVQuOXNsya2v2Hu/2V/f2BH/2FQf2TUf2f2huKvhqX/RuEHxuIQhmX0EOf/UuZIDqUODGZ50mb/aKqHqipt8Kswa62RMCqO620oOC0W+OtWMm3nf2xnxqzXBistjqrqkTAWDe321erIViqQk612ZDTuKTNxJLs/YzMII/RRKPKOZDsncLNoa7sULa/Y8PNj+HPbeHHcdLdh/3Zdv3SiBLadRrVnDnLaDbPLGS/OGnUWEzN2Ynr/YPrIIfrXKvsitjmeuHtfv3texrtkDbobj3tn0/sX1LsPm3s2YgMw5EM/YIMIIYMOpAMoK0MXaoMidP7e+ELg+v4fv0Lgw3xfBoLbj4MjzbtpljtX1MMP20M0Zc2/YktII4uNpIjsKsyWK8rnrMaaMUqk8gib9szeP0qdRgqajYrrF7vmUsEz3UFWk4rOGksIHoMIHIt/ZJA2qNNwqtHIqJOQqxFtak1O8hhWcNDYuFKRN5mh+UdVv1ehAkZZhhHjjQXWTVJs2Ecn0Yr6ncnPlRJPzVg/Xct/WtEIGlB/a5h1bFa3rxm/dl5I79nu7xSmOJC59h2H+B3wuBqQf1tF/19lQhEuwlqQRtqIBx4VBpcmCY+wTVgCBh9Hzlt0VlNAF1XAjpxH0xg9ud83e554Ap65SB4",i:"AAABAAIAAAACAAMAAwACAAQAAwAEAAUABQAEAAYAAQAHAAIAAgAHAAQABAAIAAYAAQAJAAcAAQAKAAkABwAJAAQABAAJAAgACgALAAkACQALAAwACQAMAA0ACQANAAgADgAFAA8AAAADAA4ADgADAAUAEAAAABEABQAGAA8ADwASABMADwAGABIAEAABAAAAAQAQABQABgAIABIAAQAUAAoAFAAVAAoACAAWABIAFQAXAAoACgAXAAsACAANABYAFwAYAAsADAALABkADAAZAA0ADQAaABYAGAAbAAsACwAbABkAGQAaAA0AHAAdAA4AHAAeAB8AHAAOAB4ADgAdAAAADgAPAB4AHgAPACAAEQAAACEADwAiACAADwATACIAEwAjACIAIgAjACQAJQAQABEAEwASACMAEAAmABQAJgAnABQAEgAoACMAJwAVABQAEgAWACgAFgApACgAFwAqABgAFwArACoAGAAqABsAGgAsABYAFgAsACkAKgAtABsAHAAuAB0AHQAuACEALwAhAC4AHgAgAB8AIAAwAB8AHQAhAAAAIAAxADAAMAAxADIAEQAhACUAIAAiADEAMQAiACQAEAAlACYAMwAmACUAIwAoADQAJwA1ABUAFQA1ABcAFwA1ACsAKwAtACoAKQA2ACgALAA3ADYALAA2ACkALQA4ABsAGwA4ADkAGwA5ABkAGQA5ADoAGQA6ABoALAAaADcAGgA6ADcALwAuADsALgA8ADsALgAcADwAHAA9ADwAHAAfAD0AMAAyAD4AJQAhAC8AMQAkAD8AMQA/ADIAJAAjAD8AIwA0AD8AMwBAACYAJgBAACcANABBAD8AJwBCADUAJwBAAEIANAAoAEEAKAA2AEEAKwBDAC0ALQBDADgAOgBEADcAOQBEADoALwA7AEUAMgBGAEcAJQBFAEgAJQAvAEUAMgA/AEYAPwBJAEYAJQBKADMAJQBIAEoAMwBKAEAAPwBBAEkAQgBLADUAQQBMAEkANQBNACsANQBLAE0ANgBMAEEAKwBNAEMAQwBNAE4AQwBOADgARABPAFAARABQADcANgA3AFAANgBQAEwAOABOAFEAOABRADkAOQBRAEQARABRAE8ARQBSAFMARQA7AFIARwBGAFQARQBTAEgARgBVAFQARgBJAFYARgBWAFUASgBXAEAASgBYAFcASQBZAFYAQABXAEIAQgBaAEsASQBMAFkASwBaAE0ATgBNAFsATABQAFkAXABZAFAAXABQAE8ATgBbAFEAUwBSAF0AUwBdAF4AUwBeAEgASABeAF8AVABVAGAAVABgAGEAVQBWAGAASABiAEoASABfAGIASgBiAFgAVgBZAGMAWQBkAGMAVwBaAEIAWgBlAE0AWQBcAGQATQBlAGYATQBmAFsATwBnAFwAWwBoAFEAZgBoAFsAUQBoAGkATwBpAGcAUQBpAE8AXQBqAGsAXgBdAGsAawBqAGwAagBtAGwAXgBrAG4AbwBwAHEAcgBgAHAAcgBhAGAAXgBuAF8AcABgAHMAYABWAHQAcwBgAHQAYgBfAHUAVgBjAHQAYgB2AFgAYgB1AHYAWAB3AFcAWAB2AHcAeAB0AGMAVwB5AFoAVwB3AHkAWgB5AHoAWgB6AGUAewBkAFwAZgB8AGgAaAB9AGkAaQB9AGcAawBsAH4AbABtAH8AbQBxAH8AcQBwAHMAbgBrAH4AfgBsAIAAbAB/AIAAfwBxAHMAXwBuAHUAfwBzAIEAcwB0AIEAbgB+AHUAgAB/AIIAfwCBAIIAeACBAHQAdQCDAHYAggCBAHgAdgCDAIQAdgCEAHcAdwCEAIUAdwCFAHkAYwB7AHgAeQCFAHoAeAB7AIYAYwBkAHsAZQB6AGYAZgB6AIcAZgCHAHwAhwCIAHwAiACJAHwAZwCJAIYAewBcAIYAZwCGAFwAZwB9AIkAaAB8AH0AfACJAH0AdQB+AIMAfgCAAIoAgACCAIoAgwB+AIoAgwCKAIQAigCCAIsAhACKAIUAigCIAIUAigCLAIgAeACLAIIAegCFAIcAhQCIAIcAiACLAIkAeACGAIsAiwCGAIkAjACNAI4AjACPAI0AjACQAI8AjwCRAI0AjwCSAJEAkwCOAJQAlACOAI0AjACOAJUAlQCOAJMAjACVAJYAjQCXAJgAjQCRAJcAkQCZAJcAkQCaAJkAmwCTAJwAlQCTAJsAkwCUAJwAnACYAJ0AlACYAJwAlQCeAJYAnwCWAJ4AlACNAJgAoAChAJ8AmACXAKIAlwCjAKIAlwCZAKMApACbAKUApQCbAJ0AmwCcAJ0AlQCbAKQAlQCkAJ4AnQCYAKYAnwCnAKAAqACgAKcAoACoAKkAmQCqAKMAowCqAKsArAClAK0ArgCkAKwArACkAKUApQCdAK8ArwCdALAAngCkAK4AsACdAKYAngCuAJ8ApwCfAK4ApgCYAKIAqACnALEAogCjALIAowCzALIAowCrALMArAC0ALUAtACsALYAtgCsAK0ArQClALcArAC1AK4ApQCvALcArwCwALgAsACmALkAuQCmALoApgC7ALoApgCiALsApwC8ALEAogC9ALsAvgC8AL8AvgCxALwAogCyAMAAogDAAL0AsgCzAMAAswCrAMEAtQC0AMIAwgC0AMMArgC1AMQAxAC1AMIAtwCvALgArgDEAKcAuACwALkAuAC5AMUAugC7AMYAugDGAMcAuwC9AMYAswDIAMAAwQDIALMAwQDJAMgAxADCAMoAywDEAMoApwDEAMwApwDMALwAuQDNAMUAuQC6AM0AugDHAM0AxgC9AM4AvADPAL8AvQDAANAAwADRANAAwADIANEAyADJANIAywDKANMAzADEAMsAxQDNANQAzQDVANQAzQDHANUAxwDGAM4AxwDOANUAvQDWAM4AvADXAM8AvQDQANYA0ADRANYA0QDIANgAyADSANkAyADZANgAzADaALwA1ADVANsA1ADbANwAvADaANcA1QDdANsA1QDOAN4A1QDeAN0AzgDfAN4AzgDWAN8A0QDYANYA2ADZAOAAzADhAOIAzADLAOEAzADiANoA2gDjANcA1wDjAOQA1gDYAN8A5QDYAOAA4gDmANoA2gDmAOMA3ADbAOcA3ADnAOgA2wDdAOcA4wDmAOkA3QDeAOoA3QDqAOcA3gDfAOoA4wDrAOQA4wDpAOsA3wDYAOoA5ADrAOwA7QDYAOUA7gDvAOIA4gDvAOYA5wDwAOgA5wDqAPEA6gDyAPEA6QDzAOsA6gDYAPIA2ADtAPIA6wD0AOwA5QD1AO0A9QD2APcA7wD4APkA7wD5AOYA+gDoAPAA8ADnAPEA5gDzAOkA6wDzAPsA6wD7APQA+wD8APQA/QD1APcA/gD3AP8AAAH/APcA/gD/AAEB+QACAQMB5gD5AAMB5gADAfMABAHwAAUB8wADAQYB8AAHAQUB8ADxAAcB8wAGAfsA8QDtAAcB8QDyAO0A/QDtAPUA+wAIAfwA/AAJAQoB/AAIAQkB/QD3AAsBDAELAf4ACwH3AP4ADQEMAQ4BDQEOAQ8BDAH+AA4BEAEOAf4AAwERAQYBEQESAQYBEwEFARQBFQEUARYBBgESARcBBQEHARgBBQEYARQBFgEUARgBFgEYARkBGQEYARoBBgEXAfsABwHtAP0ABwH9ABgBGgEYAf0A+wAXAQgBGwELAQwBCAEcAR0BHAEeAR0BCAEfAQkBCAEdAR8BHQEeASABHQEgASEBIAEMAQ0BHQEhASIBIQEgAQ0BIwEXARIBJAElARcBJgEnASgBJwEWASgBFwElASkBFwEpASoBJQErASkBKwEsAS0BKwEtASkBLAEoAS0BKAEZAS0BKAEWARkBLQEZARsBGQEaARsBKgEpAS4BFwEqAQgBKgEuAS8BGwEaAQsBCwEaAf0ACAEqARwBKgEvARwBHAEvAR4BLwEuAR4BIAEbAQwBLgEbASABIAEeAS4BKQEtAS4BLgEtARsBMAExATIBMwE0ATEBMQE1ATIBMQE0ATUBMgE2ATcBMgE1ATYBNwE4ATkBNwE2ATgBMwE6ATQBMwE7AToBNAE8ATUBNAE6ATwBNQE9ATYBNQE8AT0BNgE+ATgBNgE9AT4BOAE+AT8BOwFAAToBOwFBAUABOgFCATwBOgFAAUIBPAFDAT0BPAFCAUMBPQFEAT4BPQFDAUQBPgFEAT8BQQFFAUABQAFGAUIBQAFFAUYBQgFHAUMBQgFGAUcBQwFIAUQBQwFHAUgBRQFJAUYBMAEyAUoBMgFLAUoBMwExAUwBTQExATABTQFMATEBMgE3AUsBNwE5AU4BSwFOAU8BSwE3AU4BUAEzAUwBOQE4AU4BOAE/AVEBTgFRAVIBTgE4AVEBUAE7ATMBUAFTATsBUwFBATsBUwFUAUEBPwFEAVUBVAFWAUEBVAFXAVYBQQFWAUUBRAFIAVUBVQFIAVgBRQFZAUkBRgFaAUcBRwFbAUgBRwFaAVsBSAFbAVgBTQFcAV0BTQEwAVwBXgFdAVwBMAFfAVwBMAFKAV8BSgFgAV8BSgFLAWABSwFhAWABSwFPAWEBYAFhAWIBTQFjAUwBTQFdAWMBUAFMAWMBZAFjAV0BTwFOAWUBTwFlAWEBTgFmAWUBTgFSAWYBYQFlAWYBUAFjAWcBUgFRAWgBUgFoAWYBZgFoAWkBUAFqAVMBUAFnAWoBUQE/AWsBUQFrAWgBUwFsAVQBUwFqAWwBPwFVAW0BPwFtAWsBVAFuAVcBVAFsAW4BVQFYAW8BVQFvAW0BWgFwAXEBWgFxAVsBWAFyAW8BWwFxAXIBWwFyAVgBXgFcAXMBXAF0AXMBXAFfAXQBXwF1AXQBXwFgAXUBYAFiAXUBZAFdAV4BYQF2AWIBYQFmAXYBZAF3AWMBZgFpAXYBYwF3AWcBaQFoAXgBZwF3AWoBaAFrAXkBaAF5AXgBawFtAXoBawF6AXkBbAF7AW4BbQF8AXoBbwF8AW0BbgF7AX0BbwFyAX4BbwF+AXwBcQF/AX4BcQF+AXIBXgGAAYEBXgFzAYABcwGCAYABcwF0AYIBdAGDAYIBdAF1AYMBdQGEAYMBdQFiAYQBZAGBAYUBZAFeAYEBYgGGAYQBYgF2AYYBZAGFAXcBhwF3AYUBdgFpAYYBaQGIAYYBaQF4AYgBdwGJAWoBdwGHAYkBeAF5AYoBeAGKAYgBagGLAWwBagGJAYsBeQF6AYwBeQGMAYoBbAGLAXsBegF8AY0BegGNAYwBewGOAY8BfAF+AZABfAGQAY0BfwGRAZABfwGQAX4BgQGAAZIBgAGTAZIBgAGCAZMBggGUAZMBggGDAZQBgwGVAZQBgwGEAZUBhQGBAZYBgQGSAZYBhAGXAZUBhAGGAZcBhQGWAZgBhwGFAZgBhgGZAZcBhgGIAZkBhwGYAZoBmQGIAZsBhwGaAYkBiAGKAZwBiAGcAZsBigGMAZ0BigGdAZwBiwGOAXsBjAGNAZ4BjAGeAZ0BjgGfAY8BjgGgAZ8BjwGfAaEBjQGQAaIBjQGiAZ4BkQGjAaIBkQGiAZABpAGlAaMBpAGjAZEBkgGTAaYBkwGUAaYBkgGmAacBlgGnAagBlgGSAacBpgGUAakBlAGqAakBlAGVAaoBlQGXAaoBmAGoAasBmAGWAagBqQGqAawBlwGZAa0BqgGXAa0BqgGtAawBmAGrAZoBmQGbAa4BmQGuAa0BrAGtAa4BrAGuAa8BmwGcAa4BmgGwAYkBrgGcAbEBiQGyAYsBiQGwAbIBnAGdAbMBsQGcAbMBiwG0AY4BiwGyAbQBnQGeAbUBnQG1AbMBjgG0AaABoAG2AZ8BtAG3AbYBtAG2AaABnwG2AbgBnwG4AaEBngGiAbUBowG5AaIBugG1AaIBugGiAbkBuwG8Ab0BuwG9AaUBpQG9AaMBvQG5AaMBpwGmAb4BpgGpAb4BqwGoAb8BpwHAAagBpwG+AcABqAHAAb8BvgHBAcABqQGsAcIBvgGpAcIBvgHCAcEBqwHDAZoBqwG/AcMBmgHDAcQBvwHFAcMBvwHAAcUBwAHBAcUBwQHCAcYBwgGsAa8BwgGvAcYBmgHEAbABxAHDAccBwwHFAccBxgGvAcgBxgHIAckBrgGxAa8BrwGxAcgBsAHKAbIBsAHEAcoBxAHHAcsBxAHLAcoByQHIAcwByQHMAc0BsQGzAc4ByAGxAc4ByAHOAcwBsgHPAbQBsgHKAc8BtAHPAdABtAHQAbcBygHLAdABygHQAc8B0QHNAdIBzQHMAboBzQG6AdIBswG1Ac4BugHOAbUBzAHOAboBtwHTAbYBtwHQAdMBtgHTAdQBtgHUAbgB0AHVAdQB0AHUAdMBuAHUAbwB1QHSAdQBvAHUAdYBvAHWAb0B0gHWAdQBugG5AdYBvQHWAbkB0gG6AdYBxQHBAdcBxwHXAdgBxwHFAdcB1wHBAckBwQHGAckBxwHZAcsBxwHYAdkB2AHXAdkB1wHJAdEB1wHRAdkByQHNAdEBywHaAdABywHZAdoB0AHaAdUB1QHaAdEB1QHRAdIB2QHRAdoB",c:[[140,16773334],[164,14063711],[171,8343096]],pivot:[.4,1,0]},leg:{p:"5/ttAB70sfqSAp70MQCTApXzMQBtAI3zJgRuAGH0xAMmBIz0Dv4JBpL0tAH7BZz0nfws8Kz2VQKI8bT1MACI70/2Cv6I8cH1VAK572n2igSE8Vz2RQXQ8PP24fmY8Y339fdtADb24/ua8Wv2iQaD8W/33weSAqX2Uvi1BIP2AQZaBn/23/m7BmP26vnlCPj3MQDaCBf25vvQ7X/4vvh98P74Kv4d7Tb4MAA57dr3PwIX7S74egS97W74uAdd8Oj4BAiK8Z/4/QhuAL738/VtADT4Qfa2BJH4lAqTAgL6sQh7BPX3wPeoBgD4DghbCAX66ft5CnX4tQQoCbn3MQDlC3j5VgKsCjn45Pu77JH5Afp17UD6cwZh7Sr6Rwiq7SX8IAqu85v6OQlt8Qz6Ygpu8QP8S/eU8R/6UfRuAN/6WfSSAuj69gkaBsr6H/a9Bh36t/fnCCf62PmWChf6FgZzCnf6MPh8Cin8rfxDDOj6VAJSDNX6aPYl8Nb8tAmu8D/7JfaV8R/8gguTAij8V/NtAE3+ovQmBan7fAfhCWv7+QkmCE7+TPnbC03+nwSbDEn+Df6GDU3+MQCgDU3+5Phd7MD97/cb7WL+RQpP72b+yQg77VH+3gk+7nAAawuI8XAA0wuu83AAdfWI8Ur+DQyTArv+SvQYBk7+zvXkCHEAHwh3CnEAVQJ1DXEABvZ673AAivc57W8ANfWI8XAAPfNtAHEARPOSAnEAVPQJBhIC2QrdBnEAawu3BJUCuffgCnEAQfqADHEAogU8DHAADf5fDZUCMQB4DZUCH/an75QC4/cT7Y4CTwpD74kC1AlJ7sgBYfWI8ZUCogqI8bsEEgut87oEBQwwAtMB7gdKCpQCVwgECZgEifpYDJQCgQSGDHICIfiv7boED/Z18dUEsQmB7jUDDAoK8LgErfa48JYFFvRuAIIESAqTAoEGQ/Q9BBcEBgq1BB8GvfUIB+MEcPcxCQQFK/p6CmAG2AVDChgG+v2gDOQENwKIDMEEyPl775QInfhN8AQI2gct8BoIH/d08dEG/gmL8RQGPAqu83YGVvaSAjAIqfeWBPwIrwi1BsAGG/voCcQHVAJPCjMIMQB+CmcIT/iK8VQIxflf8YoJuPtH77cJ8PqX8PoJegaR7+wIhgV58AQKR/qu824Kewit870IOgau84EKRAaTAowKNgi3BHcI5AW1BEkKxPlqCFwIe/oqBj8KWwQFCZwI5AEhCDQKuPtf8a8KVPzv71oKFv5H75AKMACI8bsLMABi794KVQKI8YwLVgJA75cKewSI8esKeAQC8FEKMACb8yEMJQLX8wEM6/y4AS4MrwKTAhAMwvmTAu0Kyf7LAzQMDv40CEIKMQDdBigLbP1n8Ij0ov088enz6gK98B30CQPO8RT0NflY8b31Awlz8fv2YgUw8Jv1w/rS8RD1YAB+8pf0Lwfz8er1XPiL8Nv2YALm7qD4y/bU8Qn4YARZ86H3YPs786H3YAGO86H34QnE8B/4YP6F86H3YP+P86H3YACR86D3cfzW7rX5YPZu76D9YP/C7jP5cQjW74/41vS28A77FfZM8Zv4fQo/8oj5YPxc86H3XwZN86H4YfpS86H4YPt586H4YPyW86D4YAV086H40vy+7hj6YAb07qD6XAXR7qf6WAbR7qT70gsn8Z76YfhT86H6Yfla86H5YPqH86D5YAaC86H5XwdU86H5XwhM86H6XvvP7qP6Yfc986D7YPmH86D6XweB86D61vm+7g79XwkS76AA5wzI8Qn+Yfh686D7YAj47qD9RwfZ7rn8zfPX8dz9t/OU8KD/8wwq8aL9Yfde86D8YPiY86D8Xwhz86D7XwlW86D8YfZF86D+NfnM7qD9YfeI86D+XwmA86D+XwpH86D/6/jB7qD/YAjf7qD/YfZQ86D/YPeS86D/4vjA7qAAIA0q8boCovM78XgDfAwl8pcDYfZU86AAYPeV86AAXwmK86D/XwpL86AAYfgI76AE6/jB7qABB/nF7qACYAjc7qAAXwkW76ABXwkg76ACPfQ18rIDYfZF86ACYfZQ86ABYPeS86ABXwmO86AAXwpH86ABXwo886ACYAjf7qABYAls76AFYfeI86ACXwmK86ABNfnM7qADYAjp7qACXwkx76ADXwmA86ACXwlW86AEdPnV7pEEYAj47qADXwgP76AE5AvL8B8GYfd386AD1vS28DIG1va38CsJYfhT858GYfh686AFYAiR86AEXwhM858GYflG758HYPn17qAFXQog8dUI6QnK8SoJF/iw8uoIXwgt76AFcQiQ768HFfZM8aUIYfla858HYPmH86AGXweB86AGXwdU858HXwdM758HJwiq72cIYPtl76AJYfpS858IYPqH86AHYAaC858HXwZN858IIAea8EsLYPt5858IYPxc858JYAST86AIYARZ858JYAU2858JYAV0858INflY8YMLBwa27zgKAwlz8UUK8gXM8SoMYP9M858KYP6F858JYP+P858JYABP858KYACR86AJYAFL858KYAGO858JYAI/858KYAKD858JYP2t70wLswTG7w0LzP268CUNYADM7/4LYALW7+ULCQPO8SwNrf3R8S4NYAHO7/cL8f4c66r1H/6K7M/19/+K7HT1FAPB7Kv1ZANQ67v1owGA7af1Cf6C6Ev31fsi6i/3LQDP6fP1VAJQ6Br3VgLm6fr1swX56Lz3QAYe6lD3pvrn6qz3kfpS7Jb3lwZU7BT3vvqL7cP3Bvxn7l73A/6K7pL29/9h7hL2oQS07vb2LwYS7l/3DP7K75T3LwAD8Fn3UwL672P3DP7D5qb5+Pv25+n4LgA05074CgTJ5rD5U/qj6HX5dgge6iH58gfR6Kr5BPgg6u76dPhS7K/5twhU7Nz4oPiP7dz5nAR08K/4PwiF7lr5DfwX8Or4kPrB77L5L/798A75LgAb8cL4ewIy8Qb5nQYA8GP5UQI65g37Df5X5gv7Lgaz5m77Wfqy5iv9cfjK6Kv7Mwoh6oD70wkK6QP8VQtT7CH9Mvhn7hr7KQr77Yf7yfkj8CH7pPid7/X7Mgj97wX7igYS8Rb77PtG5i39vwh15/n87PYf6iD99gog6iL9VPZS7MH9gfaR7QH+iQqk7hD9twip8EP9kAYB5pADkgYh5k//7Ah35kgBmff652H/cfjB5m4BtgkD538A8Ar353MB3PUm6mwBlvVT7GwBHAxS7OX/4fb+7kv/v/dz8G0BOQr870z/yflA5m4BcAQA5pAD6And5ugBLAws6pwBnQxT7I4DB/Zi7pADjwvR7mwBdQo28G0B7QgV8Uv/NviX5rAF8PsA5pADI/eI540DQPaa6LAFSwu1568FmvUn6rEFjwwo6q8FtvZY77EFNQzu7Y8DmwsE77EFkApM8I8DLglF8W4BughY5vMJGAq35tEHqPVV7NUHu/dx8LMFiQpC8LIFRglX8ZADyPlJ5vMJD/4q5jMOL/cM6BMKd/bp6GYJ8gsI6SAJv/Un6tQHOQws6ucJjgxW7NQHavay7XgJSwtj7vEJNQlO8bEF9ggq8dQHrvjw5iQLkgYk5hIMwwn95gcLy/YK6hwMaPbS610LnAtU7AgMmfik70QL5PkS8ekJXPlN8dMHuQgM8PMLqQem8fEIcwTw8tMHcwR78vQJ3gfI8dIHcArr5+kLhAoS6m0OBQzt6jsLWPje7bUNGwrN7agNN/uG8ZEKhwYu8QcM2wig7lgO6vsA8uYJrf2F8cUMLwDR8vQJdwJJ8REOdATf8DkOh/zG5pUPG/sQ5wkPcgQs5jMOogaG5kUOkPnD53YOyPhL6TAP6QjJ520OXgcT5wEPKQqm6MENhPi46oAP+fdo7GUOO/r77eMP2ghs7HYQ4vss8EoO2wWw74APLwAz8U4OQwCQ5oUQ8gXI5pMPUvyg6NURCv4m5xARPgK851ES0QbH54kQVgh16PsPmPnw6YYQqPsA6joS5wj46YQQkgdD6VkR9wnG6nsPo/l07HkQdfzD7boRwgZs7CoSDP727+IPLwBl7zURUQJk7zQRQQC851ESLQah6NURmfqt6qMRB/4b6l4TLQBV6YcTUwJV6YcTeQQb6l4T2AYB6joS5gev6qMRvftu7CkSzP6N664TeQRY7EMTLQBk7lgSLQD57G8TVAL57G8TeAQi7hYSKwBo6uMTtQPY6rUTVALg69sT",n:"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",i:"AAABAAIAAAACAAMAAwACAAQABAACAAUAAQAGAAIAAgAHAAUABgAHAAIACAAJAAoACAALAAkACgAJAAwADAANAA4ADAAJAA0ADwAQABEAEQAAAAsACwADAAkACwAAAAMACQADAAQACQAEAA0AEAAAABEADQAEABIABAATABIAAAAQAAEABAAFABMAEAAUAAEAAQAUAAYABQAVABMAFAAWAAYABwAVAAUAFgAXAAYABgAXABgABgAYAAcABwAYABUAGQAaAAgAGQAIABsAGwAKABwAGwAIAAoAHAAMAB0AHAAKAAwAHQAOAB4AHQAMAA4AHgAOAB8AGgARAAgAGgAPABEADgASAB8AHwASACAAEgATACAAEwAhACAAIgAQAA8AIgAjABAAIQATACQAIwAUABAAFQAlABMAEwAlACQAIwAmABQAFAAmABYAFQAnACUAJgAXABYAFwAoABgAGAApABUAFQApACcAKAAqABgAGAAqACsAGAArACkAGQAsAC0AGQAtABoAHgAfAC4ALgAfAC8AIAAwADEAMQAwADIADwAzACIAMwA0ACIAIAAhADAAMAAhACQAIgA1ACMAIgA0ADUAJQA2ACQAIwA3ACYAJQAnADYAJgA3ADgAJgA4ADkAJgA5ABcAKQA6ACcAFwA5ACgAOAA7ADkAKAA5ADwAKAA8ACoAKgA9ACsAKwA9ADoAKwA6ACkALQA+ABoALwAfAD8AGgA+ADMAPgBAADMAHwAxAD8AMwBAADQAJABBADAANABCADUANQBDACMAJAA2AEEAIwBDADcANwBDADgANgAnAEQAOgBEACcANgBEAEUAOwBGADkAOQBGADwAOgBHAEQAPABIACoAKgBIAEkAKgBJAD0AOgA9AEcALQBKAEsALQBLAD4ALwA/AEwALwBMAE0ATQBMAE4APwAyAE8APwBPAEwAMgAwAFAAMgBQAE8AQABRADQAQgA0AFEAMABBAFAAUABBAFIANQBTAEMANQBCAFMAQQA2AEUAQQBFAFIAQwBUADgAQwBTAFQAOABUADsARABVAEUAOwBUAEYARABHAFUARgBIADwASQBWAD0APQBWAEcASwBXAD4ASwBYAFcAPgBZAFEAPgBXAFkATABPAE4AUQBaAEIAUQBZAFoAQgBaAFsAQgBbAFMAUwBbAFwAUgBFAF0AUgBdAF4AUwBcAFQAVQBdAEUAVABfAEYARgBfAGAARwBhAFUARgBgAEgASABgAGIASABiAGMASABjAEkASQBjAFYAVgBhAEcAWABkAFcAWABlAGQATgBmAGcAVwBoAFkAVwBkAGgATgBPAGkATgBpAGYATwBQAGoATwBqAGkAUABrAGoAWQBoAFoAUABSAGsAXgBrAFIAVQBsAF0AbQBeAF0AbQBdAGwAXwBuAGAAYQBsAFUAYABuAGIAVgBvAGEAbwBsAGEAZQBwAGQAZABwAHEAcgBmAHMAZABxAGgAcQBwAHQAZgBpAHMAaABxAHUAaAB1AFoAagBrAHYAWgB3AFsAWgB1AHcAWwB3AFwAawBeAHgAawB4AHYAXAB3AHkAbQB4AF4AXAB5AFQAVAB5AHoAVAB6AF8AXwB6AHsAXwB7AG4AbwB8AGwAfABtAGwAewB9AG4AbgB9AGIAYgB9AH4AYgB+AGMAYwB+AFYAVgB+AG8AcAB/AIAAcgBzAIEAcACCAHQAcACAAIIAgQBzAIMAaQBqAIQAaQCEAIMAcQCCAHUAagB2AIQAdQCCAIUAdQCFAHcAdwCFAIYAdwCGAHkAbQCHAHgAhwBtAHwAewCIAH0AfgCJAHwAfgB8AG8AfQCKAH4AigCJAH4AgACLAIIAgAB/AIwAfwCNAI4AfwCOAIwAjwCBAJAAiwCMAJEAiwCRAIIAgwCEAJIAgwCSAIEAkACBAJIAkACSAJMAggCRAIUAhAB2AJIAkwCSAJQAdgCUAJIAdgB4AJUAdgCVAJQAlACVAJYAhgCXAHkAhgCYAJcAeACHAJUAhwCWAJUAeQCXAHoAegCXAHsAewCXAIgAmACIAJcAhwB8AJkAhwCZAJYAiACKAH0AmgCJAIoAfACJAJkAmgCZAIkAjQCbAI4AjQCcAJsAnACdAJ4AnACeAJsAnwCgAJ4AoQCiAKAAowCQAKIAjACbAJEAmwCeAKQAmwCkAJEAngCgAKUAngClAKQAoACiAJMAoACTAKUAogCQAJMAkQCkAKYApQCTAKcAkwCUAKcAhQCRAKgAkQCmAKgAhQCoAIYAhgCoAJgAqACmAJgApgCpAJgApwCUAJYAmACpAKoAqQCrAKoAqwCnAJoAmQCaAJYApwCWAJoAmACqAIgAiACqAIoAigCqAJoAqgCrAJoApAClAKkApACpAKYAqQClAKcAqwCpAKcArACtAK4ArQCvAK4AsACtAKwArgCxALIAsACzAK0ArQC0AK8ArgC1ALEArgCvALUAsACsALYArACuALcArgCyALcAsAC4ALMArQCzALQAtAC5AK8ArwC5ALUAswC6ALQAtAC7ALkAsgCxALwAuAC6ALMAugC9ALQAtAC9AL4AtAC+AL8AtAC/ALsArADAAMEArADCAMAArAC3AMIAtwCyAMMAxACwALYAxADFALAAxQC4ALAAtQDGALEAugDHAL0AuQDIALUAtQDIAMYAwQC2AKwAsgC8AMMAuADJALoAugDJAMoAugDLAMcAuQDMAMgAwADCAM0AtwDOAM8AtwDDAM4AwwDQAM4AxAC2AMEAvADRAMMAvACxAMYAvADGANEAuADSANMAuADTAMkAyQDTANQAyADVANYAyADWANcAyADXAMYAwQDAANgAuADZANIA0gDaANMA1gDbANcAwQDYANwAwwDRAN0AxQDZALgAxgDeANEA2QDfANIAxgDXAN4A0ADgAOEA0ADDAOAAxADiAMUAxADjAOIAxQDiANkA0QDeAOQA2QDlAOYA5wDoANcA1wDoAN4AwwDdAOAA3QDRAOQA2QDpAOUAwQDcAOoAwQDjAMQA2QDiAOkA6QDrAOUA6ADsAO0A6ADtAN4AwQDqAO4A7wDgAN0A6QDwAPEAwQDuAPIA3QDkAPMA4wD0AOIA7QD1AN4A5ADeAPMA6QD2APAA8AD2APcA+AD5AO0A4wDBAPoAwQD7APwAwQDyAPsA/QDdAP4A3QD/AP4A4wD6APQA9AAAAeIA4gAAAekA6QAAAQEB6QABAQIB6QACAfYA9gACAQMBBAEFAfkA7QAGAfUA+QAFAQYB+QAGAe0AwQD8APoABwH+AP8A3QDzAAgB9QDzAN4AAgEBAQkBCgEGAQUB/AALAfoADAH/AA0B/wAIAQ0B/wDdAAgBDgEPAQYBCwEQAfoAEQENARIBDQEIARIBCAHzABMBAQEAARQBBgEPAfUA9AD6ABUB+gAWARUB9AAVAQAB8wD1ABMBFAEXARgBGQEaAQ8BFgH6ABsB+gAcARsBCAETAR0B9QAeARMBAAEfARQBFAEfARcBHgH1AA8BHgEPARoBIAEIASEBCAEdASEBFQEWASIBFQEiAQABEwEeAR0BFwEjASQBJQEmARoBGgEmAR4BJwEhASgBGwEpARYBIQEdASgBAAEiAR8BFwEfASoBFwEqASMBIwEqASsBLAEtASYBKAEdAS4BLwEqATABMQEyATMBNAEzAS0BLQEzAR4BLQEeASYBFgEpATUBNgEoAS4BFgE1ASIBLgEdATcBIgE1AR8BHgEzATgBHgE4ATcBHQEeATcBKgEfATABMAE5AToBOwE5ATwBPQE8AT4BPwE+AUABQQFAATIBMgFAATMBKQFCATUBQwE2AS4BLgE3ATgBHwE1ATABPAE5AT4BPgE5AUABQgFEATUBQgFFAUQBQwEuAUYBRgEuATgBRgE4AUcBMAE1AUgBMAFIATkBQAE5AUcBQAFHATMBMwFHATgBRQFJAUQBSQFGAUQBRAFGAUcBNQFEAUgBOQFIAUcBRAFHAUgBSgFLAUwBSgFNAU4BSgFMAU0BTAFPAU0BUAFRAUoBUAFSAVMBUAFKAVIBSgFUAVIBSgFOAVQBUwFSAVQBUwFOAVUBUwFUAU4BVQFOAVYBVwFYAVEBUQFLAUoBUQFYAUsBTgFZAVYBTgFNAVkBWAFaAVsBWAFcAUsBWAFbAVwBTAFdAU8BTAFLAV0BSwFcAV0BTQFPAV4BTQFfAVkBTQFeAV8BWwFgAVwBXAFhAV0BXAFgAWEBXQFiAU8BXQFhAWIBTwFiAV4BUAFjAWQBUAFlAWMBUAFTAWUBYwFlAWYBUwFmAWUBUwFVAWYBUAFkAVEBZwFRAWQBZwFXAVEBVQFWAWgBVQFoAWkBagFYAVcBagFrAVgBVgFZAWgBaAFZAWwBawFaAVgBawFtAVoBXgFuAV8BWQFvAWwBWQFfAW8BWwFwAWABWgFwAVsBWgFxAXABYAFwAXIBYAFzAWEBYQF0AWIBYgFuAV4BbgF1AV8BXwF1AW8BYwF2AXcBYwFmAXYBZgF4AXYBYwF3AWQBeQFkAXcBeQFnAWQBZgFVAXgBVQFpAXgBZwFqAVcBegFqAWcBaQFoAXsBaQF7AXwBaAFsAXsBewFsAX0BawF+AW0BbQF+AVoBbAFvAX8BbAF/AX0BWgGAAXEBWgF+AYABfgGBAYABbwF1AYIBbwGCAX8BdQGDAYIBeQF3AYQBdwF2AYQBegFnAXkBeAFpAYUBaQF8AYUBegGGAWoBfAF7AYcBagGIAWsBagGGAYgBewF9AYcBawGIAX4BiAGJAX4BfQF/AYoBfwGCAYsBfwGLAYoBdgGMAYQBdgGNAYwBdgF4AY0BeAGOAY0BeAGFAY4BegF5AY8BkAGPAXkBhQGRAY4BhQGSAZEBhQF8AZIBegGPAYYBkwGGAY8BfAGHAZIBhgGUAYgBhgGTAZQBhwF9AZUBiAGUAYkBiQGWAX4BfQGKAZUBfgGXAYEBfgGWAZcBiwGYAYoBkAF5AZkBeQGEAZkBhAGaAZkBhAGMAZoBjgGSAZsBjgGRAZIBkgGHAZwBhwGVAZwBlQGdAZwBlAGeAYkBiQGeAZYBigGfAZUBigGYAaABigGgAZ8BoQGgAZgBkAGZAaIBmQGaAaMBjQGOAYwBkAGkAY8BkAGiAaQBkwGkAaUBkwGPAaQBmwGSAaYBkgGcAaYBkwGlAacBkwGnAZQBnAGdAagBngGpAZYBnQGVAaoBnwGrAaoBnwGqAZUBlgGpAZcBnwGgAawBnwGsAasBrQGsAaABjAGOAa4BjgGvAa4BjgGbAa8BmwGmAa8BpgGcAagBpwGwAZQBlAGwAZ4BqQGxAZcBqwGsAbIBswGyAawBogGZAbQBmQG1AbQBmQGjAbUBowGaAbUBogG2AaQBpQG2AbcBpQGkAbYBpgGoAbgBpQG5AacBpQG3AbkBqAG6AbgBpwG5AbABqAGdAbsBqAG7AboBsAG8AZ4BngG8AakBnQGqAbsBqwG9AbsBqwG7AaoBqwGyAb0BvgG/AbIBogG0AcABmgHBAbUBmgGMAcEBjAGuAcEBrgGvAcIBogHAAbYBrwGmAbgBrwG4AcIBtwG2AcMBtwHDAbkBuQHEAbABsAHEAbwBxQG7Ab0BqQHGAbEBqQG8AcYBsQHGAccBsQHHAcgBvQGyAckBvwHKAckBvwHJAbIBywHMAc0BtAG1AcABwQGuAcIBwgG4Ac4BuAG6Ac8BuAHPAc4BugHQAc8BuQHDAcQBugG7AdABxQHQAbsBzwHQAcUBxAHRAbwBxQG9AdIBvAHRAcYBxwHGAdMBygHUAckBvQHJAdIB1QHSAckB1gHXAdgB0wHXAdYB2AHZAcwB2QHaAcwBygHNAdQBzAHUAc0B2gHUAcwBwAHbAdwBwAG1AdsBtQHBAd0BwQHeAd0BwQHCAd4BwAHcAd8BtgHfAeABtgHAAd8BwgHOAeEBwgHhAd4B3gHhAeIBzgHjAeEBtgHkAcMBtgHgAeQBzgHPAeMB4QHjAc8BwwHlAcQBwwHkAeUBxAHlAdEB0QHmAcYB5QHmAdEB5wHFAdIB5wHSAdUBxgHoAdMB5gHoAcYB0wHoAdcB2gHpAdQB1AHpAckB6QHVAckB1wHqAdgB2AHqAdkBtQHrAdsBtQHdAesB3QHsAesB3QHeAewB2wHtAdwB3wHcAe0B2wHuAe0B2wHrAe4B6wHsAe8B3gHiAfAB3gHwAewB4gHxAfAB4gHhAfEB3wHyAeAB5AHgAfIB3wHtAfMB3wHzAfIB4QHPAfQB4QH0AfEB8AHxAfQB8AH0AfUBzwH2AfQB5QHkAfcB5AHyAfcBzwHFAfYB5wH2AcUB9AH2AecB5QH3AeYB5gH4AegB9wH4AeYB+QHnAdUB+QHVAekB6AH6AdcB+AH6AegB1wH6AfsB1wH7AeoB6gH7AfwB6gH8AdkB2QH8AekB2QHpAdoB7gH9Ae0B7gHrAf0B6wHvAf0B7wHsAf4B7AHwAf4B8gHzAf8B7QEAAvMB7QH9AQEC7QEBAgAC/QHvAQIC/QECAgEC7wH+AQMC7wEDAgIC8AH1AQQC8AEEAv4B/gEEAgMC9QEFAgQC9QH0AQUC8gH/AfcB9wH/AQYC/wHzAQYC8wEAAgcC8wEHAgYCAwIEAvkBAwL5AQgC9AHnAQUC+QEFAucBBAIFAvkB9wEGAvgBBgIHAvgB+gH4AQkC+gEJAvsBBwIKAgkCBwIJAvgB+wEJAvwBCgILAgkC/AEJAgwC/AEMAukBCwIIAgwCCwIMAgkC+QHpAQwCCAL5AQwCAAINAgcCAAIBAg0CAQIOAg0CAQICAg4CAgIDAg4CCgIHAg8CCgIPAgsCDQIOAg8CDQIPAgcCAwIIAg4CCwIPAg4CCwIOAggC",c:[[172,3115676],[158,4826549],[198,7028784]],pivot:[.22,.42,0]}};var Eh=(i,t)=>{let e=atob(i),n=new Uint8Array(e.length);for(let s=0;s<e.length;s++)n[s]=e.charCodeAt(s);return new t(n.buffer)},Rc=new vt;function Gw(i,t){let e=nr[i],n=Eh(e.p,Int16Array),s=Eh(e.n,Int8Array),r=Eh(e.i,Uint16Array),o=new Float32Array(n.length),a=new Float32Array(n.length),c=new Float32Array(n.length),l=t?-1:1;for(let f=0;f<n.length;f++){let d=f%3?1:l;o[f]=n[f]/16e3*d,a[f]=s[f]/127*d}let h=0;for(let[f,d]of e.c){Rc.set(d);for(let m=0;m<f;m++)c[h++]=Rc.r,c[h++]=Rc.g,c[h++]=Rc.b}if(t)for(let f=0;f<r.length;f+=3){let d=r[f];r[f]=r[f+1],r[f+1]=d}let u=new _e;return u.setAttribute("position",new Ee(o,3)),u.setAttribute("normal",new Ee(a,3)),u.setAttribute("color",new Ee(c,3)),u.setIndex(new Ee(r,1)),u}function vh(i){let t=new Se,e=new Se,n=new Se,s=(l,h,u)=>{let f=new ie(Gw(l,u),i);return f.castShadow=!0,f.receiveShadow=!0,h.add(f),f},r=nr.body.pivot,o=(l,h,u)=>(l.position.set(h[0]-u[0],h[1]-u[1],h[2]-u[2]),l);e.position.set(...r),t.add(e),s("body",e),e.add(o(n,nr.head.pivot,r)),s("head",n);let a=l=>{let h=new Se,u=nr.arm.pivot;return e.add(o(h,[u[0]*l,u[1],u[2]],r)),s("arm",h,l<0),h},c=l=>{let h=new Se,u=nr.leg.pivot;return h.position.set(u[0]*l,u[1],u[2]),s("leg",h,l<0),t.add(h),h};return{g:t,body:e,head:n,base:r[1],al:a(1),ar:a(-1),ll:c(1),lr:c(-1)}}var Uf=St([[x.b(.25,.15,.07,.05),1447455,[.3,.47,.4],[-.1,.55,0]],[x.b(.25,.15,.07,.05),1447455,[-.3,.47,.4],[-.1,-.55,0]],[x.b(.4,.05,.05,.02),1447455,[0,.52,.52]],[x.b(.05,.04,.5,.02),1447455,[.47,.5,.1],[0,-.12,0]],[x.b(.05,.04,.5,.02),1447455,[-.47,.5,.1],[0,.12,0]]]);var Gt=(i,t)=>i+Math.random()*(t-i),Ow=(i,t,e)=>i<t?t:i>e?e:i,ir=new R,Ih=new on,yh=new R,sr=new ne,Gf=new pn,me=Math.PI,Ao='"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif',wi=i=>i>=1e8?(i/1e8).toFixed(i>=1e9?1:2)+"\u4EBF":i>=1e4?(i/1e4).toFixed(i>=1e6?0:1).replace(/\.0$/,"")+"\u4E07":String(Math.floor(i)),Nw=Object.fromEntries(Tn.map(i=>[i.id,i])),Hf=(i,t)=>{let e=Nw[i].p;for(let n=1;n<e.length;n++){let s=e[n-1],r=e[n],o=Math.hypot(r[0]-s[0],r[1]-s[1]);if(t<=o||n===e.length-1){let a=Math.min(1,t/o);return[s[0]+(r[0]-s[0])*a,s[1]+(r[1]-s[1])*a,Math.atan2(r[0]-s[0],r[1]-s[1])]}t-=o}},bh=class{constructor(t,e,n,s,r=!0){this.m=new Si(e,n,s),this.m.castShadow=r,this.m.receiveShadow=!0,this.m.frustumCulled=!1,this.m.count=0,this.n=0,this.c=null,this.max=s,t.add(this.m)}put(t,e,n,s=0,r=1,o=0,a=0){this.n>=this.max||(sr.compose(ir.set(t,e,n),Ih.setFromEuler(Gf.set(o,s,a)),yh.setScalar(r)),this.m.setMatrixAt(this.n++,sr))}tint(t){if(!this.c){this.c=new vt(1,1,1);for(let e=0;e<this.max;e++)this.m.setColorAt(e,this.c)}this.m.setColorAt(this.n-1,t)}flush(){this.m.count=this.n,this.c&&(this.m.instanceColor.needsUpdate=!0),this.m.instanceMatrix.needsUpdate=!0,this.n=0}},Fc=class{constructor(t,e){let n=this.r=new Ec({canvas:t,antialias:!e,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=ts,n.toneMapping=Xr,n.toneMappingExposure=1.02;let s=this.sc=new Fs;s.background=new vt(10476718),s.fog=new _r(11133626,62,110),this.cam=new $e(30,1,1,200),this.look=new R(0,0,0),this.hall=0,this.zoom=1,this.t=0,this.fly=[],this.fx=[],this.ups=[],this.shake=0,this.low=e,this.base=this.level=e?1:0,this.warm=this.slow=this.fine=this.fail=0,this.sky(),s.add(new Yr(15004927,13213808,.95));let r=this.sun=new Kr(16770746,3.1);r.castShadow=!0,r.shadow.mapSize.set(e?1024:2048,e?1024:2048);let o=r.shadow.camera;o.left=o.bottom=-17,o.right=o.top=17,o.near=5,o.far=90,r.shadow.bias=-6e-4,r.shadow.normalBias=.035,s.add(r,r.target),this.mat=co(),this.shiny=co({roughness:.24}),this.metal=co({roughness:.24,metalness:.62}),this.world(),this.hero=vh(co({roughness:.55})),this.hero.g.scale.setScalar(1.28),s.add(this.hero.g),this.shades=new ie(Uf,this.shiny),this.shades.visible=!1,this.hero.head.add(this.shades);let a=(l,h,u=this.mat,f=!0)=>new bh(s,l,u,h,f);this.jars=[500,400,400,400,400,400,400].map((l,h)=>a(wf(h,Re),l,this.shiny)),this.bills=a(ef,360),this.panels=a(nf,40),this.slats=a(mf,520,this.mat,!1),this.ducks=a($s.duck,14),this.hats=a(tf,20),this.tools=a(vf,20,this.shiny),this.callers=a(If,4),this.frogs=a($s.frog,4),this.pigs=a($s.pig,4),this.bears=a($s.bear,2),this.folk=Object.fromEntries(["duck","pig","frog","bunny","penguin","cat"].map(l=>[l,a($s[l],60)]));let c=[["duck","duck","bunny","penguin"],["pig","pig","cat","bunny"],["frog","frog","penguin","cat"],[]];this.line=Re.map((l,h)=>({mix:c[h],q:h<3?Array.from({length:10},(u,f)=>this.person(c[h],f)):[],out:[],t:0})),this.dots=new Si(new On(1,7,6),new ln({roughness:.4}),260),this.dots.frustumCulled=!1,this.dots.setColorAt(0,new vt(1,1,1)),s.add(this.dots),this.vips=yf.map(l=>{let h=new ie(l,this.mat);return h.castShadow=h.receiveShadow=!0,h.visible=!1,h.scale.setScalar(1.9),s.add(h),h}),this.vb=this.card(256,190,3.3),this.vg=null,this.decor(),this.pills=new Map,this.boosts=Array.from({length:9},()=>this.badge("\u52A0\u901F")),this.warn=this.sprite(this.tex(128,128,l=>{l.fillStyle="#ff4a3a",l.strokeStyle="#fff",l.lineWidth=9,l.beginPath(),l.arc(64,64,52,0,7),l.fill(),l.stroke(),l.fillStyle="#fff",l.font="900 84px sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText("!",64,68)}),1.5,1.5),this.tags=Re.map(()=>this.card(320,96,3.2)),this.ring=new ie(new Or(.9,1,48).rotateX(-me/2),new Gn({color:16769354,transparent:!0,depthWrite:!1})),this.ring.visible=!1,s.add(this.ring)}person(t,e){return{k:t[Math.random()*t.length|0],x:-1.3-e*1.02,s:Gt(.92,1.14),p:Gt(0,6),c:new vt().setHSL(Gt(0,1),.5,Gt(.86,1)).lerp(new vt(1,1,1),.35)}}tex(t,e,n){let s=document.createElement("canvas");s.width=t,s.height=e,n(s.getContext("2d"),t,e);let r=new Zi(s);return r.colorSpace=ke,r.anisotropy=4,r}sprite(t,e,n){let s=new Qr(new Ns({map:t,depthTest:!1,depthWrite:!1,toneMapped:!1}));return s.scale.set(e,n,1),s.renderOrder=8,s.visible=!1,this.sc.add(s),s}card(t,e,n){let s=document.createElement("canvas");s.width=t,s.height=e;let r=new Zi(s);return r.colorSpace=ke,{c:s,t:r,m:this.sprite(r,n,n*e/t),s:""}}badge(t){return this.bt=this.bt||this.tex(160,64,e=>{e.fillStyle="#ff8a1f",e.strokeStyle="#fff",e.lineWidth=6,e.beginPath(),e.roundRect(5,5,150,54,22),e.fill(),e.stroke(),e.fillStyle="#fff",e.font=`900 34px ${Ao}`,e.textAlign="center",e.textBaseline="middle",e.fillText("\u25B2 "+t,80,34)}),this.sprite(this.bt,1.5,.6)}mesh(t,e,n,s,r=this.mat,o=!0,a=this.sc){let c=new ie(t,r);return c.position.set(e,n,s),c.castShadow=o,c.receiveShadow=!0,a.add(c),c}many(t,e,n=!0){let s=new Si(t,this.mat,e.length);return e.forEach(([r,o,a=1,c=0,l=0],h)=>s.setMatrixAt(h,sr.compose(ir.set(r,l,o),Ih.setFromEuler(Gf.set(0,c,0)),yh.setScalar(a)))),s.castShadow=n,s.receiveShadow=!0,s.computeBoundingSphere(),this.sc.add(s),s}plane(t,e,n,s,r,o,a,c){a&&(n.wrapS=n.wrapT=Qs,n.repeat.set(a,c));let l=new ie(new cn(t,e).rotateX(-me/2),new ln({map:n,roughness:.95}));return l.position.set(s,r,o),l.receiveShadow=!0,this.sc.add(l),l}sky(){let t=new Fs,e=new On(20,24,16),n=e.attributes.position,s=new Float32Array(n.count*3),r=new vt(12575999),o=new vt(16774106),a=new vt(12163698),c=new vt;for(let h=0;h<n.count;h++){let u=n.getY(h)/20;c.copy(o).lerp(u>0?r:a,Math.min(1,Math.abs(u)*1.6)),s.set([c.r,c.g,c.b],h*3)}e.setAttribute("color",new Ee(s,3)),t.add(new ie(e,new Gn({vertexColors:!0,side:ze})));for(let[h,u,f,d,m,B]of[[-9,12,8,7,5,7],[10,9,6,3,6,4],[0,10,-12,9,2,3]]){let p=new ie(new cn(d,m),new Gn({color:new vt(B,B*.97,B*.9),side:yn}));p.position.set(h,u,f),p.lookAt(0,0,0),t.add(p)}let l=new Xs(this.r);this.sc.environment=l.fromScene(t,.03).texture,this.sc.environmentIntensity=.42,l.dispose()}floor(t,[e,n,s]){let o=Math.round(840*(7.6- -8.6)/14),a=840/14,c=h=>(h+14/2)*a,l=h=>(h- -8.6)*a;return this.tex(840,o,h=>{let u=a*1.4;for(let m=0;m*u<o;m++)for(let B=0;B*u<840;B++)h.fillStyle=(B+m)%2?e:n,h.fillRect(B*u,m*u,u+1,u+1);h.strokeStyle=s,h.lineWidth=a*.16,h.beginPath(),h.roundRect(a*.75,a*.75,840-a*1.5,o-a*1.5,a*.9),h.stroke(),h.globalAlpha=.45,h.lineWidth=a*.06,h.beginPath(),h.roundRect(a,a,840-a*2,o-a*2,a*.7),h.stroke(),h.globalAlpha=1;let f=(m,B,p)=>{h.fillStyle="rgba(255,255,255,.55)",h.beginPath(),h.arc(c(m),l(B),p*a,0,7),h.fill(),h.strokeStyle=s,h.lineWidth=a*.09,h.setLineDash([a*.32,a*.22]),h.beginPath(),h.arc(c(m),l(B),(p-.16)*a,0,7),h.stroke(),h.setLineDash([])},d=Me[t];f(...d.pump,2.05),t&&f(...d.m,2.05);for(let[m,B,p,g,w,y,M,b]of[[0,0,0,a*1.3,0,0,840,a*1.3],[0,0,a*1.1,0,0,0,a*1.1,o],[840,0,840-a*1.1,0,840-a*1.1,0,a*1.1,o],[0,o,0,o-a*.9,0,o-a*.9,840,a*.9]]){let v=h.createLinearGradient(m,B,p,g);v.addColorStop(0,"rgba(120,70,40,.3)"),v.addColorStop(1,"rgba(120,70,40,0)"),h.fillStyle=v,h.fillRect(w,y,M,b)}})}blob(t,e,n,s){this.soft=this.soft||this.tex(128,128,o=>{let a=o.createRadialGradient(64,64,20,64,64,64);a.addColorStop(0,"rgba(70,35,20,1)"),a.addColorStop(1,"rgba(70,35,20,0)"),o.fillStyle=a,o.fillRect(0,0,128,128)});let r=new ie(new cn(n*2,n*2).rotateX(-me/2),new Gn({map:this.soft,transparent:!0,opacity:.38,depthWrite:!1}));return r.position.set(t,.02,e),s.add(r),r}device(t,e){let n=new Se,s=new ie(void 0,this.mat),r=new ie(void 0,this.metal),o=new ie(void 0,this.metal),a=[];for(let c of[s,r,o])c.castShadow=c.receiveShadow=!0;return n.add(s,r),n.move=o,n.tier=-1,n.set=c=>{if(n.tier===c)return!1;let l=n.tier;n.tier=c;let h=a[c]=a[c]||t(c);return s.geometry=h.a,r.geometry=h.b,h.move&&(o.geometry=h.move),l>=0},n.set(0),e.add(n),n}world(){let t=1.5*14,e=56,n=7.6- -8.6,s=(7.6+-8.6)/2,r=(p,g,w,y)=>(M,b,v)=>{M.fillStyle=p,M.fillRect(0,0,b,v);for(let A=0;A<w;A++){M.fillStyle=g[A%g.length];let C=Gt(0,b),D=Gt(0,v),S=Gt(y*.4,y);M.beginPath();for(let P of[-b,0,b])for(let U of[-v,0,v])M.moveTo(C+P+S,D+U),M.arc(C+P,D+U,S,0,7);M.fill()}};this.plane(160,110,this.tex(256,256,r("#7fcb71",["#88d37a","#76c26a","#90da82"],60,26)),t,-.12,0,14,10),[["#fbeadc","#f5dccb","#eda9a4"],["#fdf2d0","#f8e6b4","#eebb55"],["#e2f5ee","#cfece2","#74cdb8"],["#f1e4da","#e6d3c5","#c08f72"]].forEach((p,g)=>this.plane(14,n,this.floor(g,p),g*14,0,s)),this.plane(e+40,3.6,this.tex(256,256,(p,g,w)=>{r("#d9d0e2",["#e0d8e8","#d1c7da"],30,24)(p,g,w),p.strokeStyle="rgba(140,125,160,.35)",p.lineWidth=4;for(let y=0;y<4;y++)for(let M=-1;M<3;M++)p.strokeRect(M*128+y%2*64,y*64,128,64)}),t,.01,7.6+1.8,30,1.4),this.mesh(new an(e+40,.16,.3),t,.06,7.6+3.7,new ln({color:16118008}),!1),this.plane(e+40,4.6,this.tex(256,128,(p,g,w)=>{p.fillStyle="#a6a2bd",p.fillRect(0,0,g,w),p.fillStyle="#fff6da",p.beginPath(),p.roundRect(64,w/2-6,128,12,6),p.fill()}),t,.005,7.6+6.1,26,1),this.lakes=[],this.spills=[];let o=[];Re.forEach((p,g)=>{let w=Mh(p),y=new ie(new cn(14-.5,11,24,20).rotateX(-me/2),w);y.position.set(g*14,.95,-8.6-5.6),this.sc.add(y),this.lakes.push(w),this.mesh(new an(14-.5,1,.2),g*14,.42,-8.6-.22,new ln({color:p.col,roughness:.3}),!1);let M=Ff(p,g*14),b=new ie(new cn(13,n-.4).rotateX(-me/2),M);b.position.set(g*14,.035,s),b.renderOrder=1,this.sc.add(b),this.spills.push(M);for(let v=0;v<=5;v++)o.push([g*14-5.5+v*2.2,-8.6]);for(let v of[-1,1])for(let A=0;A<3;A++)o.push([g*14+v*(5.9+A*.4),-8.6])}),this.many(sf,o),this.mesh(St(Array.from({length:5},(p,g)=>[x.b(.7,1.9,11.4,.15),12759446,[g*14-14/2,.6,-8.6-5.7]])),0,0,0);let a=[16748448,16760909,6279354,12157540],c=(p,g,w)=>{for(let[y,M]of w?[[-8.6+.3,-.35],[1.15,rn-1.45],[rn+1.45,7.6]]:[[-8.6+.3,7.6]])l.push([Ch(M-y,a[g]),p,(y+M)/2,me/2]);for(let y of w?[-.35,1.15,rn-1.45,rn+1.45,7.6]:[7.6])l.push([xh(a[g]),p,y,0])},l=[];for(let p=0;p<5;p++)c(p*14-14/2,Math.min(p,3),p>0&&p<4);Re.forEach((p,g)=>{for(let w of[-1,1])l.push([Ch(4.4,a[g]),g*14+w*4.7,7.6,0],[xh(a[g]),g*14+w*2.35,7.6,0])}),this.mesh(Lf(l.map(([p,g,w,y])=>p.rotateY(y).translate(g,0,w))),0,0,0),this.gates=[0,1,2].map(p=>{let g=new Se;g.position.set(p*14+14/2,0,rn);let w=this.mesh(St([[x.b(2.4,.95,.22,.08),16777215,[0,.56,0]],...[-.8,-.27,.27,.8].map(y=>[x.b(.3,.78,.27,.05),a[p+1],[y,.56,0]]),[x.b(2.4,.14,.3,.05),16766042,[0,1.05,0]],[x.s(.16,10),16766042,[.95,.6,.2]]]),0,0,0,this.mat,!0,g);return w.rotation.y=me/2,this.sc.add(g),g});let h=-8.6-13;this.mesh(St([[x.b(e+26,6,2.4,.4),12897755,[t,2.4,h]],[x.b(e+27,.8,3.2,.3),14936561,[t,5.6,h]],...Array.from({length:10},(p,g)=>[x.b(1.5,7.2,3.2,.3),11122120,[t-31.5+g*7,3,h]])]),0,0,0),this.falls=Re.map((p,g)=>{let w=Mh(p),y=new ie(new cn(4.4,5.4,6,10),w);return y.position.set(g*14,2.8,h+1.3),this.sc.add(y),this.lakes.push(w),y});let u=[],f=[];for(let p=0;p<150;p++){let g=Math.random(),w=g<.5,y=w?Math.random()<.5?Gt(-24,-8.4):Gt(3.6*14,66):Gt(-20,62),M=w?Gt(-8.6-8,7.6-.5):Gt(7.6+9.4,7.6+20);(Math.random()<.7?u:f).push([y,M,Gt(.85,1.4),Gt(0,6)])}for(let p=0;p<70;p++)u.push([Gt(-22,64),Gt(h-12,h-2.4),Gt(1,1.7),Gt(0,6)]);this.many(rf,u),this.many(of,f),[[16773596,15033679],[14676223,5211097],[16638954,11561680],[15333340,5222010]].forEach(([p,g],w)=>this.many(af(p,g),[0,1,2].map(y=>[-12+(y*4+w)*6.4,7.6+11.5,1.15,me]))),this.many(Qf,Re.flatMap((p,g)=>[[-5.9,-7.5],[5.9,-7.5],[-5.9,6.6],[5.9,6.6]].map(([w,y])=>[g*14+w,y,.82]))),this.many(cf,Re.flatMap((p,g)=>[[-5.7,-.95,.8,.1],[-5.7,1.75,.8,-.12],[-5.72,1.75,.66,.3,.66]].slice(g?0:1).map(([w,y,M,b,v])=>[w+g*14,y,M,b,v])));let d=p=>new ln({color:p,roughness:.18,emissive:p,emissiveIntensity:.22}),m=new kr({color:14677247,transparent:!0,opacity:.3,roughness:.06,clearcoat:1,depthWrite:!1}),B=this.tex(128,128,(p,g)=>{p.fillStyle="#8f9bb5",p.beginPath(),p.roundRect(2,2,g-4,g-4,16),p.fill(),p.strokeStyle="#fff",p.lineWidth=6,p.setLineDash([16,10]),p.beginPath(),p.roundRect(10,10,g-20,g-20,12),p.stroke()});this.kit=Re.map((p,g)=>{let w=Me[g],y=new Se,M={g:y,pop:{},pump:new Se,mach:new Se,rail:{},pads:[w.po,w.mo].filter(Boolean).map(A=>{let C=new ie(new cn(2,2).rotateX(-me/2),new ln({map:B,transparent:!0,roughness:.9}));return C.position.set(A[0],.03,A[1]),C.receiveShadow=!0,y.add(C),C})};y.position.x=g*14,this.sc.add(y),y.add(M.pump,M.mach);let b=g===1?{col:16747066,deep:12144666,lite:16765088}:g===3?{col:16735626,deep:11020885,lite:16762070}:p;M.win=this.device(A=>df(A,b),y),M.win.position.set(w.win[0],0,w.win[1]),M.win.rotation.y=me/2,M.safe=this.mesh(Mf,w.cash[0],0,w.cash[1],this.mat,!0,y),M.shade=[this.blob(...w.pump,2.3,y),w.m&&this.blob(...w.m,2.3,y)],M.liq=this.mesh(new Je(.92,.92,1.5,26),0,1,0,d(p.col),!0,M.pump);let v=this.mesh(new On(1.08,26,18),0,1.4,0,m,!1,M.pump);if(v.scale.y=1.05,M.pd=this.device(A=>hf(A,p),M.pump),this.mesh(gf,0,0,0,this.mat,!0,M.pump).rotation.y=me/2,M.pump.position.set(w.pump[0],0,w.pump[1]),g){let A=[0,Af,uf,ff][g];M.mach.position.set(w.m[0],0,w.m[1]),M.md=this.device(C=>A(C,p),M.mach),M.move=M.md.move,M.mach.add(M.move),g===1&&this.mesh(new Je(1,.8,.5,24),0,1.44,0,d(16742970),!1,M.mach),g===2&&(M.move.position.set(0,2.4,.72),M.tubes=[-.62,0,.62].map((C,D)=>(this.mesh(new Je(.27,.27,1.44,14),C,1.6,0,m,!1,M.mach),this.mesh(new Je(.21,.21,1.3,14),C,1.6,0,d([16748453,3529920,16763194][D]),!0,M.mach)))),g===3&&(M.move.position.y=1.3)}return M}),this.wheel=new Se,this.wheel.position.set(28-3.6,.35,-8.6-1.7),this.mesh(xf,0,0,0,this.mat,!0,this.wheel),this.spin=this.mesh(Cf,0,1.85,0,this.mat,!0,this.wheel),this.sc.add(this.wheel),this.lorry=this.mesh(Bf,42,0,7.6+2.6),this.deck=this.mesh(Ef,42-3.6,0,3.4)}decor(){let t=this.dec=hs.map(()=>{let c=new Se;return c.visible=!1,this.sc.add(c),c}),e=(c,l,h,u,f,d=1,m=this.mat)=>{let B=this.mesh(l,h,u,f,m,!0,c);return B.scale.setScalar(d),B};for(let c=0;c<4;c++){e(t[0],bf,c*14,0,-8.6+.5);for(let l of[-5.6,-3.5,3.5,5.6])e(t[1],Tf,c*14+l,0,7.6+.62)}let n=new Gn({color:new vt(1.25,1.08,.7)}),s=[];for(let c=0;c<5;c++){let l=c*14-14/2;if(e(t[2],Sf,l,0,7.6+.5),e(t[2],x.s(.3,12),l,3.4,7.6+.5,1,n).castShadow=!1,c<4)for(let h=1;h<20;h++)s.push([l+h/20*14,3.3-Math.sin(h/20*me)*.8,7.6+.5])}let r=new Si(new On(.1,7,6),n,s.length);s.forEach((c,l)=>r.setMatrixAt(l,sr.makeTranslation(...c))),r.frustumCulled=!1,t[2].add(r),this.ship=e(t[3],_f,0,5,-8.6-7,.8);let o=new ln({color:16762163,metalness:.85,roughness:.26}),a=vh(o).g;a.position.set(-14/2-2.4,1.25,7.6+2),a.scale.setScalar(1.5),t[4].add(a),e(t[4],Df,-14/2-2.4,0,7.6+2,1)}watch(t){if(this.warm+=t,!(this.warm<3e3||t>200)){if(t=Math.min(t,34),this.slow=this.slow?this.slow*.97+t*.03:t,this.slow>21.5&&this.level<3)return this.up&&this.fail++,this.up=0,this.set(this.level+1);this.fine=this.slow<17.8?this.fine+t:0,this.level>this.base&&this.fine>9e3&&this.fail<2&&(this.up=1,this.set(this.level-1))}}set(t){this.level=t,this.warm=this.slow=this.fine=0,this.ease()}ease(){let t=this.level;this.r.setPixelRatio(Math.min(this.dpr,[9,1.5,1.2,1][t])),this.r.setSize(this.w,this.h,!1);for(let s of Object.values(this.folk))s.m.castShadow=t<1;let e=this.sun.shadow,n=t>1||this.low?1024:2048;e.mapSize.x!==n&&(e.mapSize.set(n,n),e.map&&(e.map.dispose(),e.map=null))}resize(t,e,n){this.dpr=n,this.w=t,this.h=e,this.fail=0,this.set(this.base);let s=t/e,r=Math.tan(me/12);this.cam.aspect=s,this.cam.updateProjectionMatrix(),this.tall=s<.8,this.dist=Math.max(6.25/(r*s),(this.tall?21.5:25)*.83/2/r),this.lz=this.tall?-.7:1,this.off=[0,Math.sin(.98),Math.cos(.98)]}screen(t,e,n){return ir.set(t,e,n).project(this.cam),[(ir.x+1)/2*this.w,(1-ir.y)/2*this.h]}toss(t,e,n,s={}){this.fly.length<130&&this.fly.push({type:t,a:e,b:n,t:-(s.wait||0),d:s.d||.34,h:s.h??1.6,sp:Gt(-6,6),done:s.done})}puff(t,e,n,s,r,o={}){for(let a=0;a<s&&this.fx.length<250;a++){let c=Gt(0,6.28),l=Gt(.3,1)*(o.v||3);this.fx.push({x:t,y:e,z:n,vx:Math.cos(c)*l+(o.x||0),vy:Gt(.4,1)*(o.up??4),vz:Math.sin(c)*l+(o.z||0),g:o.g??11,t:0,life:Gt(.4,.9)*(o.life||1),s:Gt(.05,.13)*(o.s||1),c:new vt(r)})}}sees(t){return Math.abs(t*14-this.look.x)<14*1.15}event(t,e){let n=t.i??(t.o&&t.o.i)??0,s=Me[n],r=n*14,o=e.s.st,a=this.sees(n),c=this.kit[n],l=(u,f)=>{let d=Yi(u);return[r+d[0],f,d[1]]},h=()=>[e.x-Math.sin(e.a)*.7,1.5+Math.min(4,e.bag.length*.13),e.z-Math.cos(e.a)*.7];if(t.k==="boss"&&(this.party=12),t.k==="perk"&&this.puff(e.x,1.4,e.z,36,16767050,{v:4,up:7,s:1.4}),!!a){if(t.k==="take"&&this.toss(Ln(t.key),l(t.key,.8),h,{d:.2,h:.9}),t.k==="put"&&this.toss(Ln(t.key),h(),l(t.key,t.key[0]==="w"?1.4:1.9),{d:.22,h:1.1}),t.k==="pump"&&(c.puls=1,this.toss(s.raw,[r+s.pump[0],1,s.pump[1]+1.2],l("r"+n,.6+Math.min(6,o["r"+n]/9*.5)),{d:.3,h:1.1})),t.k==="make"&&(c.beat=1,this.toss(s.out,[r+s.m[0],1.2,s.m[1]+1.1],l("p"+n,.6+Math.min(6,o["p"+n]/9*.5)),{d:.32,h:1.3})),t.k==="sell"){let u=this.vg&&!this.vg.out&&this.vg.i===n?this.vg:null,f=[r+s.cash[0]+Gt(-.4,.4),.5,s.cash[1]+Gt(-.3,.3)],d=this.line[n];if(u)this.toss(s.out,[r,1.4,s.win[1]],[u.x,2.4,7.6+3.5],{d:.4,h:2,done:()=>this.toss("b",[u.x,2,7.6+3.5],f,{d:.4,h:2.2})});else if(d.t<=0&&d.q.length){d.t=.2;let m=d.q.shift();m.got=s.out,m.hop=1,d.out.push(m),d.q.push({...this.person(d.mix,0),x:-14/2-.4}),this.toss(s.out,[r,1.4,s.win[1]],[r+m.x,1.2,7.6+1.5],{d:.22,h:1}),this.toss("b",[r+m.x,1.2,7.6+1.5],f,{d:.45,h:2.2})}else this.toss("b",[r-1,1.2,7.6+1.4],f,{d:.45,h:2.2})}if(t.k==="load"&&this.toss(6,l("w3",1.4),[this.lorry.position.x+Gt(-.4,2),1.5,7.6+2.6],{d:.35,h:1.8}),t.k==="paid")for(let u=0;u<14;u++)this.toss("b",[r-4,1.5,7.6+2],[r+s.cash[0]+Gt(-.6,.6),.3,s.cash[1]+Gt(-.5,.5)],{d:.5,h:3,wait:u*.04});if(t.k==="cash"&&this.toss("b",[r+s.cash[0]+Gt(-.5,.5),.4,s.cash[1]],()=>[e.x,1.3,e.z],{d:.24,h:1.3}),t.k==="till"&&Math.random()<.2&&this.puff(r+s.cash[0],1.1,s.cash[1],2,8257456,{v:.6,up:3.4,g:4}),t.k==="gold"&&this.puff(r,1.8,s.win[1]+.6,5,16767050,{v:1.6,up:5,s:1.3}),t.k==="pay"&&Math.random()<.55&&this.toss("b",[e.x,1.7,e.z],[r+t.o.at[0]+Gt(-.4,.4),.1,t.o.at[1]+Gt(-.4,.4)],{d:.24,h:1.2}),t.k==="level"){let u={p:s.pump,m:s.m,c:s.win}[t.o.k],f=u||t.o.at,d=t.mark;c.pop[t.o.k]=1,this.puff(r+f[0],1.2,f[1],d?60:9,d?16769658:16773296,{v:d?6:3,up:d?9:5,s:d?1.7:1}),d&&(this.puff(r+f[0],.4,f[1],20,16777215,{v:5,up:3,s:2.2,g:3}),this.shake=.15)}if(t.k==="buy"&&t.o.at){let u=t.o.at;this.puff(r+u[0],.5,u[1],36,t.o.auto?5945599:16767050,{v:5,up:7,s:1.3}),this.puff(r+u[0],.3,u[1],14,16777215,{v:4,up:3,s:2,g:3}),c.pop[t.o.id[0]]=1,this.shake=.1}t.k==="panel"&&this.toss("p",[r+Mi[0],.6,Mi[1]],h,{d:.25}),t.k==="fixed"&&this.puff(r+Ze[t.slot],1,-8.6+.4,16,8257456,{v:3,up:5}),t.k==="open"&&(this.puff(r-14/2,.8,rn,50,16767050,{v:6,up:8,s:1.4}),this.shake=.2),t.k==="vipok"&&this.vg&&(this.vg.hop=1.7,this.puff(this.vg.x,4,7.6+3.5,40,[16735610,16767050,5951999][t.kind%3],{v:5,up:7,s:1.6}))}}draw(t,e,n){let s=this.t+=e,r=t.s,o=this.hero,a=r.boss&&this.rest;this.shake=Math.max(0,this.shake-e),a?this.tour=(this.tour||0)+e:this.tour=0;let c=(r.open-1)*14,l=n?.44:a&&this.tour<6?.62:a?1.12:1,h=n?t.x+.1:a?this.tour<6?39:c/2+Math.cos((this.tour-6)*.14)*c/2:this.hall*14,u=n?t.z-.9:a&&this.tour<6?2.6:this.lz,f=Math.min(1,e*(a?1.5:5));this.zoom+=(l-this.zoom)*Math.min(1,e*2.6),this.look.x+=(h-this.look.x)*f,this.look.z+=(u-this.look.z)*f;let d=this.shake*.7,m=this.dist*this.zoom;this.cam.position.set(this.look.x+Gt(-d,d),this.off[1]*m+Gt(-d,d),this.look.z+this.off[2]*m),this.cam.lookAt(this.look.x,0,this.look.z),this.sun.position.set(this.look.x-13,34,this.look.z+12),this.sun.target.position.set(this.look.x,0,this.look.z);for(let B of this.lakes)B.uniforms.T.value=s;this.captain(t,s,e,n,a);for(let B of this.boosts)B.visible=!1;this.warn.visible=!1;for(let B=0;B<4;B++){let p=this.sees(B);this.kit[B].g.visible=p,p?this.yard(t,B,s,e):(this.tags[B].m.visible=!1,this.spills[B].uniforms.L.value=t.y[B].leak)}this.wheel.visible=t.lv("p2")>=ls[0],this.spin.rotation.z-=e*1.4,this.deck.visible=!!r.boss,this.crew(t,s),this.guest(t,s,e),this.spots(t,s,e,n||a),hs.forEach(([B],p)=>{this.dec[p].visible=r.star>=B}),this.dec[3].visible&&(this.ship.position.set(this.look.x+Math.sin(s*.11)*5,3.4+Math.sin(s*.7)*.4,-8.6-6.5),this.ship.rotation.y=s*.12),this.flyers(e),this.dust(e),this.party>0&&(this.party-=e,Math.random()<e*9&&this.puff(this.look.x+Gt(-6,6),Gt(4,8),Gt(-6,6),22,[16731501,16767050,5093631,8257434,13208319][Math.random()*5|0],{v:5,up:4,g:5,s:1.5,life:1.7}));for(let B of this.falls)B.visible=!r.boss;for(let B of[...this.jars,this.bills,this.panels,this.slats,this.ducks,this.hats,this.tools,this.callers,this.frogs,this.pigs,this.bears,...Object.values(this.folk)])B.flush();this.r.render(this.sc,this.cam)}captain(t,e,n,s,r){let o=this.hero,a=t.x,c=t.z;s&&(t.a=-.25);let l=t.v>.1&&!s,h=e*11,u=l?Math.sin(h):0,f=t.bag.length+t.panels>0,d=t.a-o.g.rotation.y;if(d=Math.atan2(Math.sin(d),Math.cos(d)),o.g.rotation.y+=d*Math.min(1,n*14),o.g.position.set(a,0,c),o.ll.rotation.x=u*.85,o.lr.rotation.x=-u*.85,o.al.rotation.x=f?.75:-u*.75,o.ar.rotation.x=f?.75:u*.75,o.body.position.y=o.base+(l?Math.abs(Math.cos(h))*.09:Math.sin(e*2.4)*.012),o.head.rotation.x=-.2,o.body.rotation.x=l?.12:0,o.body.rotation.z=u*.05,o.head.rotation.z=Math.sin(e*1.7)*.03,this.shades.visible=!!t.s.boss,o.al.rotation.z=.12,o.ar.rotation.z=-.12,r){o.g.position.set(this.deck.position.x,.3,this.deck.position.z+.3),o.g.rotation.y=0,o.body.rotation.x=-.95,o.body.position.y=o.base+.06,o.ll.rotation.x=o.lr.rotation.x=-1.35,o.al.rotation.x=o.ar.rotation.x=-.5,o.al.rotation.z=.5,o.ar.rotation.z=-.5,o.head.rotation.x=.1,o.head.rotation.z=Math.sin(e*.8)*.06;return}this.sway=(this.sway||0)+(t.v*.035-(this.sway||0))*Math.min(1,n*6);let m=o.g.rotation.y,B=Math.sin(m),p=Math.cos(m),g=this.fly.reduce((w,y)=>w+(typeof y.b=="function"&&y.type!=="b"?1:0),0);for(let w=0;w<Math.max(0,t.bag.length-Math.min(g,3));w++){let y=w%2,M=w>>1,b=.86+this.sway*(1+M*M*.03);this.jars[t.bag[w]].put(a-B*b+p*(y-.5)*.56,1+o.body.position.y-o.base+M*.47,c-p*b-B*(y-.5)*.56,m)}for(let w=0;w<t.panels;w++)this.panels.put(a-B*(.62+w*.16),.75,c-p*(.62+w*.16),m,.42);l&&Math.random()<n*9&&this.puff(a,.08,c,1,16180936,{v:.8,up:1.2,g:1,s:1.4}),l&&t.sticky()&&Math.random()<n*24&&this.puff(a,.1,c,1,Re[t.hall()].col,{v:2,up:3.4})}heap(t,e,n,s,r=3,o=.58){let a=this.jars[t],c=r*r;s=Math.min(s,c*(r>2?4:5));for(let l=0;l<s;l++){let h=Math.floor(l/c),u=l%c;a.put(e+(u%r-(r-1)/2)*o,h*.5,n+(Math.floor(u/r)-(r-1)/2)*o)}}yard(t,e,n,s){let r=t.s,o=t.y[e],a=this.kit[e],c=e*14,l=Me[e],h=r.st,u=r.dam[e],f=e<r.open,d=t.lv("p"+e),m=t.lv("m"+e),B=t.lv("c"+e);if(this.spills[e].uniforms.T.value=n,this.spills[e].uniforms.L.value=o.leak,e<3){let A=this.gates[e],C=r.open>e+1?1:0;A.k=(A.k??C)+(C-(A.k??C))*Math.min(1,s*2.5),A.position.y=-A.k*1.5,A.visible=A.k<.98}let p=(A,C,D,S=1)=>{a.pop[C]=Math.max(0,(a.pop[C]||0)-s*3);let P=a.pop[C],U=S*(1+Math.sin(P*9)*P*.16);A.visible=D,A.scale.set(U,S*(1-Math.sin(P*9)*P*.15),U)},g=(A,C,D)=>{A.set(zc(C))&&this.ready&&this.ups.push([D,zc(C)])};if(g(a.pd,d,"\u62BD\u6C34\u673A"),g(a.win,B,e===3?"\u793C\u76D2\u67DC\u53F0":"\u67DC\u53F0"),e&&g(a.md,m,l.mn),a.puls=Math.max(0,(a.puls||0)-s*5),a.beat=Math.max(0,(a.beat||0)-s*5),p(a.pump,"p",d>0,.98),p(a.win,"c",f&&(e===0||m>0)),p(a.safe,"g",t.own("g"+e)),a.liq.scale.y=.86+Math.sin(n*3)*.05+a.puls*.1,a.liq.position.y=.55+.75*a.liq.scale.y,a.pads[0].visible=a.shade[0].visible=d>0,e&&(a.pads[1].visible=a.shade[1].visible=m>0,p(a.mach,"m",m>0,1+a.beat*.03),o.on&&(a.sp=(a.sp||0)+s*(2.4+m*.12)),e===1&&(a.move.rotation.y=a.sp||0),e===2&&(a.move.rotation.z=a.sp||0,a.tubes.forEach((A,C)=>{A.scale.y=.72+Math.sin((a.sp||0)*1.6+C*2)*.24,A.position.y=.95+.65*A.scale.y})),e===3&&(a.move.position.y=1.02+Math.abs(Math.sin((a.sp||0)*.8))*.5),o.on&&Math.random()<s*4&&this.puff(c+Gt(-.4,.4),2.8,l.m[1],1,e===2?12582898:16777215,{v:.4,up:2,g:-1,s:1.8})),Math.random()<s*5){let A=[[d,l.pump],[m,l.m],[B,l.win]].filter(([C,D])=>C>=14&&D);if(A.length){let[,C]=A[Math.random()*A.length|0],D=Gt(0,6.28);this.puff(c+C[0]+Math.cos(D)*1.3,Gt(.6,2.6),C[1]+Math.sin(D)*1.3,1,16770442,{v:.3,up:1.6,g:-.6,s:1.3,life:1.6})}}o.pan=o.pan||u.slice(),o.th=o.th||u.slice();for(let A=0;A<5;A++){let C=c+Ze[A];if(o.pan[A]=u[A]?Math.min(1,o.pan[A]+s*3.4):0,!o.pan[A]){o.th[A]=0,o.leak[A]>.3&&Math.random()<s*5&&this.puff(C+Gt(-1,1),.3,-8.6+Gt(0,2),1,Re[e].lite,{v:1,z:2,up:2.4});continue}let D=o.pan[A],S=o.crack===A;D>=1&&!o.th[A]&&(o.th[A]=1,this.puff(C,.2,-8.6+.4,16,15917764,{v:4,up:3,g:5,s:1.8}),this.puff(C,1.2,-8.6-.5,14,Re[e].col,{v:3,up:6}),this.shake=Math.max(this.shake,.12)),this.panels.put(C+(S?Math.sin(n*42)*.035:0),D<1?(1-D)**2*4:0,-8.6,0,.82,S?.07:0),S&&Math.random()<s*40&&this.puff(C+Gt(-.6,.6),Gt(.4,1.2),-8.6+.2,1,Re[e].col,{v:.8,z:3.4,up:2,s:1.3})}o.crack>=0&&!t.own("crew")&&(this.warn.visible=!0,this.warn.position.set(c+Ze[o.crack],3+Math.sin(n*8)*.12,-8.6+.3));let w=u.filter(A=>!A).length-t.panels;if(w>0&&f&&!t.own("crew"))for(let A=0;A<Math.min(5,w);A++)this.panels.put(c+Mi[0],.1+A*.24,Mi[1],.3+A%2*.12,.74,me/2);this.heap(l.raw,c+l.po[0],l.po[1],h["r"+e]),m&&(this.heap(l.out,c+l.mo[0],l.mo[1],h["p"+e]),this.heap(l.a[0],c+l.ap[0]+.1,l.ap[1]+.1,h["a"+e],2,.54),this.heap(l.b[0],c+l.bp[0]-.1,l.bp[1]+.1,h["b"+e],2,.54));for(let A=0;A<Math.min(h["w"+e],30);A++)this.jars[l.out].put(c-1.1+A%5*.55,1.12+Math.floor(A/10)*.5,l.win[1]-.22+Math.floor(A/5)%2*.5,0,.92);let y=this.tags[e],M=m&&o.idle>3.5&&!this.rest?o.why:"";if(y.m.visible=!!M,M&&(y.m.position.set(c,2.1+Math.sin(n*3)*.06,l.m[1]+1.4),y.s!==M)){y.s=M;let A=y.c.getContext("2d");A.clearRect(0,0,320,96),A.fillStyle=M==="\u5806\u6EE1\u4E86"?"#e5402f":"#2b6fd6",A.strokeStyle="#fff",A.lineWidth=7,A.beginPath(),A.roundRect(6,10,308,74,26),A.fill(),A.stroke(),A.fillStyle="#fff",A.font=`900 44px ${Ao}`,A.textAlign="center",A.textBaseline="middle",A.fillText(M,160,49),y.t.needsUpdate=!0}for(let A of Tn)if(A.z===e&&t.own(A.id)){a.rail[A.id]||(a.rail[A.id]=this.mesh(pf(A.p),0,0,0,this.mat,!0,a.g));let C=Mo[A.id],D=this.jars[Ln(A.f)];for(let S=n*3.8%.3;S<C;S+=.3){let[P,U,L]=Hf(A.id,S);this.slats.put(c+P,.16,U,L,1.05)}for(let S of t.belt[A.id].q){let[P,U,L]=Hf(A.id,S);D.put(c+P,.28,U,L,.95)}}if(!t.own("g"+e)){let A=Math.min(100,Math.ceil(r.cash[e]/t.worth(e)));for(let C=0;C<A;C++)this.bills.put(c+l.cash[0]+(C%3-1)*.54,Math.floor(C/6)*.085,l.cash[1]+((C%6/3|0)-.5)*.34,(C*7%5-2)*.05)}let b=this.line[e];b.t-=s;let v=(A,C,D,S,P)=>{let U=this.folk[A.k];U.put(c+C,P,D,S,A.s*1.12,0,Math.sin(n*2+A.p)*.05),U.tint(A.c)};b.q.forEach((A,C)=>{let D=-1.3-C*1.02,S=7.6+1.5+C%2*.55,P=A.x<D-.05;P&&(A.x=Math.min(D,A.x+s*6.5)),v(A,A.x,S,me/2-.5+(P?.4:0),P?Math.abs(Math.sin(n*12+A.p))*.14:Math.max(0,Math.sin(n*2.6+A.p))*.06)});for(let A of b.out){A.hop=Math.max(0,A.hop-s*2.5),A.hop||(A.x+=s*6);let C=7.6+1.5+Math.min(1.5,Math.max(0,A.x+1.3)*.8),D=A.hop?Math.sin(A.hop*me)*.6:Math.abs(Math.sin(n*13+A.p))*.13;v(A,A.x,C,me/2-.3,D),this.jars[A.got].put(c+A.x,1.42+D,C+.1,0,.9)}if(b.out=b.out.filter(A=>A.x<14/2+.5),e<3&&B>=ls[0]){let A=Math.abs(Math.sin(n*4.4+e))*.16,C=-.4+Math.sin(n*1.3+e)*.5;this.callers.put(c-4.55,0,7.6-.85,C,.95),this.pigs.put(c-4.55,.44+A*.5,7.6-.85,C,1,-.06+A*.4)}if(e===3){let A=t.truck,C=this.lorry;C.visible=m>0;let D=A.st==="go"?A.t<2.2?(A.t/2.2)**2:A.t>4?Math.max(0,1-(A.t-4)/2)**2:1:0;if(C.position.set(c+(A.t>4&&A.st==="go"?D*16:-D*16),A.st==="go"?Math.abs(Math.sin(n*16))*.03:0,7.6+2.6),!(A.st==="go"&&A.t>2.2))for(let S=0;S<Math.min(A.n,45);S++)this.jars[6].put(C.position.x-.7+S%5*.68,.92+Math.floor(S/15)*.5,C.position.z-.62+Math.floor(S/5)%3*.62,0,1.02);t.own("mgr")&&this.bears.put(c-3.6+Math.sin(n*.5)*1.3,Math.abs(Math.sin(n*7))*.05,-2.4,Math.cos(n*.5)>0?me/2:-me/2,1.2)}}crew(t,e){let n=0;for(let s of t.walk){if(s.on||(s.on0=void 0),!this.sees(Math.round(s.x/14)))continue;s.ra=s.ra??s.a;let r=s.a-s.ra;r=Math.atan2(Math.sin(r),Math.cos(r)),s.ra+=r*.16;let o=e*11+s.x,a=s.on&&!s.r,c=a?Math.sin(e*9+t.walk.indexOf(s)*1.7):0,l=s.m?Math.abs(Math.sin(o))*.12:a?Math.max(0,c)*.1:0,h=s.m?Math.sin(o)*.1:0,u=a?.12+c*.2:0;this.ducks.put(s.x,l,s.z,s.ra,1.14,u,h),this.hats.put(s.x,l,s.z,s.ra,1.14,u,h);for(let f=0;f<s.n;f++)this.jars[s.it].put(s.x+Math.sin(s.ra)*.62,.32+l+f*.46,s.z+Math.cos(s.ra)*.62,s.ra,.92);if(a){this.tools.put(s.x+Math.sin(s.ra+.5)*.5,.55+l,s.z+Math.cos(s.ra+.5)*.5,s.ra,1.15,.5+c*.8);let f=this.boosts[n++];f&&(s.on0??(s.on0=e),f.visible=!this.rest&&e-s.on0<4,f.position.set(s.x,.1,s.z+1.1)),c>.96&&Math.random()<.5&&this.puff(s.x+Math.sin(s.ra)*.75,.9,s.z+Math.cos(s.ra)*.75,2,16767050,{v:1.6,up:2.6,s:.8})}}if(t.own("crew")){for(let s=0;s<t.s.open;s++)if(this.sees(s)){let r=t.y[s],o=s*14+r.fx,a=-8.6+1.1,c=r.crack>=0&&!r.fm,l=Math.sin(e*13),h=r.fm?r.fm*me/2:c?me:Math.sin(e*.7+s)*.7,u=r.fm?Math.abs(Math.sin(e*8+s))*.3:0,f=c?.15+l*.22:0;this.frogs.put(o,u,a,h,1.2,f),this.hats.put(o,u+.1,a,h,1.25,f),this.tools.put(o+Math.sin(h+.5)*.5,.55+u,a+Math.cos(h+.5)*.5,h,1.1,c?.5+l*.8:.2),c&&l>.9&&this.puff(o,1,-8.6+.4,2,16769658,{v:2,up:3,s:.9})}}}guest(t,e,n){let s=t.s.vip,r=this.vg;if(s&&(!r||r.out)&&(r=this.vg={kind:s.kind,i:s.i,x:s.i*14+8,out:0,hop:0}),!s&&r&&!r.out&&(r.out=1),this.vips.forEach((B,p)=>{B.visible=!!r&&r.kind===p&&this.sees(r.i)}),this.vb.m.visible=!!s&&this.sees(s.i)&&!this.rest,!r)return;let o=r.i*14+(r.i===3?3.9:3.3),a=7.6+3.5;if(r.hop=Math.max(0,r.hop-n),r.out&&r.hop<=0){if(r.x+=n*6,r.x>r.i*14+8.5){this.vg=null,this.vips[r.kind].visible=!1;return}}else r.out||(r.x=Math.max(o,r.x-n*5));let c=r.x>o+.05,l=this.vips[r.kind];if(l.position.set(r.x,c?Math.abs(Math.sin(e*9))*.2:r.hop>0?Math.abs(Math.sin(e*8))*.7:0,a),l.rotation.y=c?r.out?me/2-.3:-me/2+.3:-.35,l.rotation.z=c?Math.sin(e*9)*.07:Math.sin(e*1.6)*.03,!s)return;let h=this.vb,u=s.got+"/"+s.need+"/"+Math.ceil(s.t),f=s.t<15;if(h.m.position.set(r.x,5+Math.sin(e*2)*.08,a),h.s===u)return;h.s=u;let d=h.c.getContext("2d"),m=()=>{d.beginPath(),d.roundRect(8,8,240,138,34)};d.clearRect(0,0,256,190),d.fillStyle="#fff",d.strokeStyle=f?"#ff5a4a":"#ffb52e",d.lineWidth=8,d.beginPath(),d.moveTo(108,140),d.lineTo(128,182),d.lineTo(148,140),d.fill(),m(),d.fill(),d.stroke(),d.textAlign="center",d.textBaseline="middle",d.fillStyle="#5a3a2a",d.font=`900 38px ${Ao}`,d.fillText(["\u8349\u8393\u7F50","\u8393\u871C","\u6C7D\u6C34","\u793C\u76D2"][s.i],128,42),d.font=`900 46px ${Ao}`,d.fillStyle="#e23a5c",d.fillText(`${Math.min(s.got,s.need)}/${s.need}`,128,88),d.fillStyle="#eadfd0",d.beginPath(),d.roundRect(32,118,192,14,7),d.fill(),d.fillStyle=f?"#ff5a4a":"#35b56a",d.beginPath(),d.roundRect(32,118,Math.max(14,192*s.t/s.T),14,7),d.fill(),h.t.needsUpdate=!0}gain(t){if(t.l===void 0)return t.why;if(t.k==="cap")return`\u4E00\u6B21\u80CC ${hr(t.l)} \u2192 ${hr(t.l+1)} \u4EF6`;if(t.k==="spd")return`\u8DD1\u5F97\u66F4\u5FEB +${Math.round((Ar(t.l+1)/Ar(t.l)-1)*100)}%`;let e=t.k==="c"?mo:oi;return`${t.k==="c"?"\u552E\u4EF7":"\u4EA7\u91CF"} +${Math.round((e(t.l+1)/e(t.l)-1)*100)}%`}spots(t,e,n,s){let r=t.s,o=new Set,a=h=>h.l===void 0?h.id[0]==="o"?["#b98aff","#8a55e6"]:h.auto||h.id==="duck"?["#5cb4ff","#2a7fe6"]:["#ff93a6","#ea4a6b"]:["#ffb84d","#f2871b"],c=!s&&t.on,l=s?null:t.advise();this.sign=this.sign||this.card(400,250,5),this.sign.m.visible=!1,this.ring.visible=!1;for(let h of s?[]:t.pads()){if(!this.sees(h.i))continue;o.add(h.id);let u=this.pills.get(h.id),f=h.i*14+h.at[0],d=h.at[1],m=t.paid[h.id]||0,B=h.cost-m,p=B<=r.coin,g=c===h.id;if(!u){let v=document.createElement("canvas");v.width=v.height=256;let A=new Zi(v);A.colorSpace=ke,A.anisotropy=8;let C=new ie(this.flat=this.flat||new cn(2.3,2.3).rotateX(-me/2),new Gn({map:A,transparent:!0,depthWrite:!1,toneMapped:!1}));C.renderOrder=2,this.sc.add(C),u={c:v,t:A,m:C,s:"",k:0},this.pills.set(h.id,u)}u.k+=(1-u.k)*Math.min(1,n*9);let w=u.k*(g?1.1:p?1+Math.sin(e*5)*.02:1);u.m.position.set(f,.05,d),u.m.scale.set(w,1,w);let[y,M]=a(h),b=[h.l,p,Math.round(m/h.cost*40),h.n].join();if(u.s!==b&&(u.s=b,this.plate(u.c.getContext("2d"),h,y,M,p,m/h.cost,B),u.t.needsUpdate=!0),l&&l.id===h.id&&p&&!g){this.ring.visible=!0;let v=1.25+e*.9%1*.45;this.ring.position.set(f,.07,d),this.ring.scale.setScalar(v),this.ring.material.opacity=.9*(1-e*.9%1)}if(g&&Math.abs(t.x-this.look.x)<6.5){let v=this.sign,A=Math.min(1,t.stand/.8),C=[b,Math.round(A*20)].join();v.m.visible=!0,v.m.renderOrder=14,v.m.position.set(Ow(t.x,this.look.x-3,this.look.x+3),4.2+Math.min(1.6,t.bag.length*.06),t.z),v.s!==C&&(v.s=C,this.board(v.c.getContext("2d"),h,y,M,p,m/h.cost,B,A),v.t.needsUpdate=!0)}}for(let[h,u]of this.pills)o.has(h)||(this.sc.remove(u.m),u.t.dispose(),u.m.material.dispose(),this.pills.delete(h));this.ready=!0}text(t,e,n,s,r,o,a){t.font=`900 ${r}px ${Ao}`,t.fillStyle=o,t.fillText(e,n,s,a)}plate(t,e,n,s,r,o,a){let c=(u,f)=>{t.beginPath(),t.roundRect(u,u,256-u*2,256-u*2,f)};t.clearRect(0,0,256,256),t.textAlign="center",t.textBaseline="middle",t.globalAlpha=1,t.fillStyle="#fff",c(4,46),t.fill(),t.save(),c(15,38),t.clip();let l=t.createLinearGradient(0,0,0,256);l.addColorStop(0,n),l.addColorStop(1,s),t.fillStyle=r?l:"#efe3d2",t.fillRect(0,0,256,256),o&&(t.fillStyle=r?"rgba(255,240,140,.6)":"#ffd874",t.fillRect(0,256-256*o,256,256)),t.restore();let h=r?"#fff":"#7a5a44";this.text(t,e.n,128,e.l===void 0?92:76,e.n.length>4?44:56,h,214),e.l!==void 0&&this.text(t,`${e.hero?e.l+1:e.l} \u7EA7`,128,126,34,r?"rgba(255,255,255,.92)":"#a98a70"),t.fillStyle=r?"#fff":"rgba(255,255,255,.75)",t.beginPath(),t.roundRect(36,158,184,60,30),t.fill(),this.text(t,e.cost?wi(a):"\u514D\u8D39",128,190,46,r?"#2a9a4d":"#7a5a44",168)}board(t,e,n,s,r,o,a,c){t.clearRect(0,0,400,250),t.textAlign="center",t.textBaseline="middle",t.fillStyle="rgba(70,35,20,.28)",t.beginPath(),t.roundRect(10,14,380,204,38),t.fill(),t.fillStyle="#fffaf0",t.beginPath(),t.moveTo(178,208),t.lineTo(200,246),t.lineTo(222,208),t.fill(),t.beginPath(),t.roundRect(6,6,388,204,38),t.fill(),t.save(),t.clip();let l=t.createLinearGradient(0,6,0,84);l.addColorStop(0,n),l.addColorStop(1,s),t.fillStyle=l,t.fillRect(6,6,388,78),t.restore(),t.strokeStyle="#fff",t.lineWidth=7,t.beginPath(),t.roundRect(6,6,388,204,38),t.stroke(),this.text(t,e.l===void 0?e.n:e.hero?`${e.n}  ${e.l+1} \u2192 ${e.l+2} \u7EA7`:`${e.n}  ${e.l} \u2192 ${e.l+1} \u7EA7`,200,47,42,"#fff",350),this.text(t,this.gain(e),200,112,30,"#7a5238",356),t.fillStyle="#eadcc6",t.beginPath(),t.roundRect(40,142,320,50,25),t.fill();let h=Math.max(c<1?c:o,0);h>.02&&(t.save(),t.beginPath(),t.roundRect(40,142,320,50,25),t.clip(),t.fillStyle=c<1?"#9fdcff":"#4fce78",t.fillRect(40,142,320*h,50),t.restore()),this.text(t,c<1?"\u7AD9\u7A33\u2026":r||o?wi(a):`\u8FD8\u5DEE ${wi(a)}`,200,168,35,"#4a3528",300)}flyers(t){for(let e of this.fly){if(e.t+=t,e.t<0)continue;let n=Math.min(1,e.t/e.d),s=typeof e.b=="function"?e.b():e.b,r=e.a[0]+(s[0]-e.a[0])*n,o=e.a[2]+(s[2]-e.a[2])*n,a=e.a[1]+(s[1]-e.a[1])*n+Math.sin(n*me)*e.h;e.type==="b"?this.bills.put(r,a,o,e.sp*n,1,e.sp*n*.4):e.type==="p"?this.panels.put(r,a,o,0,.5):this.jars[e.type].put(r,a,o,e.sp*n,1,0,e.sp*n*.3),n>=1&&(e.end=1,e.done&&e.done())}this.fly=this.fly.filter(e=>!e.end)}dust(t){let e=this.dots,n=0;for(let s of this.fx){s.t+=t,s.vy-=s.g*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.y<.05&&(s.y=.05,s.vy*=-.3,s.vx*=.6,s.vz*=.6);let r=s.s*Math.min(1,(1-s.t/s.life)*2);r<=0||(sr.compose(ir.set(s.x,s.y,s.z),Ih.identity(),yh.setScalar(r)),e.setMatrixAt(n,sr),e.setColorAt(n++,s.c))}this.fx=this.fx.filter(s=>s.t<s.life),e.count=n,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}};var re=i=>document.getElementById(i),Yf=(i,t,e)=>i<t?t:i>e?e:i,Qh=window.SYR,ri=window.PPWallet,Vf=ri&&ri.beta?"syrup_beta_v5":"syrup_v5",Ot=Co(),Hi=0,cs=0;try{let i=JSON.parse(localStorage.getItem(Vf));i&&i.v===5&&(Ot={...Co(),...i},Hi=Yf((i.away||0)+(Date.now()-(i.at||Date.now()))/1e3,0,14400))}catch{}var wn=()=>{let i=Date.now();cs&&(Hi+=(i-cs)/1e3,cs=i),Ot.at=i,Ot.away=Hi;try{localStorage.setItem(Vf,JSON.stringify(Ot))}catch{}},he=null,Gi=null,Th=null,Ci=Ot.mute,Of={};function Gc(){try{if(!he){he=new(window.AudioContext||window.webkitAudioContext),Gi=he.createGain(),Gi.gain.value=Ci?0:1;let i=he.createDynamicsCompressor();Gi.connect(i),i.connect(he.destination),Th=he.createBuffer(1,he.sampleRate,he.sampleRate);let t=Th.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;kw()}he.state!=="running"&&he.resume()}catch{}}async function kw(){if(Qh.music)try{let i=await(await fetch(Qh.music)).arrayBuffer(),t=await new Promise((s,r)=>he.decodeAudioData(i,s,r)),e=he.createBufferSource(),n=he.createGain();n.gain.value=.26,e.buffer=t,e.loop=!0,e.connect(n),n.connect(Gi),e.start()}catch{}}function He(i,t,e="sine",n=.06,s,r=0){if(!he||Ci)return;let o=he.currentTime+r,a=he.createOscillator(),c=he.createGain();a.type=e,a.frequency.setValueAtTime(i,o),s&&a.frequency.exponentialRampToValueAtTime(s,o+t),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(n,o+.006),c.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(c),c.connect(Gi),a.start(o),a.stop(o+t+.02)}function uo(i,t,e,n=.1,s=1){if(!he||Ci)return;let r=he.currentTime,o=he.createBufferSource(),a=he.createBiquadFilter(),c=he.createGain();o.buffer=Th,a.type="bandpass",a.Q.value=s,a.frequency.setValueAtTime(t,r),a.frequency.exponentialRampToValueAtTime(e,r+i),c.gain.setValueAtTime(n,r),c.gain.exponentialRampToValueAtTime(1e-4,r+i),o.connect(a),a.connect(c),c.connect(Gi),o.start(r,Math.random()*.5),o.stop(r+i)}var Yn=(i,t)=>{let e=performance.now();return Of[i]>e?!1:(Of[i]=e+t,!0)},rr=i=>{try{!Ci&&navigator.vibrate&&navigator.vibrate(i)}catch{}},Bi=(i,t=.2,e=.07)=>i.forEach((n,s)=>He(n,t,"triangle",.07,0,s*e)),Nf={take:()=>Yn("t",30)&&He(420+Vt.bag.length*16,.07,"triangle",.06),put:()=>Yn("p",30)&&He(760-Vt.bag.length*8,.07,"triangle",.05),cash:()=>Yn("c",45)&&He(1150+Math.random()*300,.07,"square",.02,1700),sell:i=>Ui(i.i)&&Yn("s",110)&&He(880,.06,"sine",.03,1320),pump:i=>Ui(i.i)&&Yn("m",190)&&He(210,.1,"sine",.045,420),make:i=>Ui(i.i)&&Yn("k",170)&&He([0,330,494,392][i.i],.12,"triangle",.045,[0,494,740,587][i.i]),load:()=>Ui(3)&&Yn("l",80)&&He(300,.06,"square",.018,220),truck:()=>Ui(3)&&(He(98,.5,"sawtooth",.045,130),He(392,.16,"square",.035),He(392,.16,"square",.035,392,.22)),paid:()=>Ui(3)&&Bi([784,1047,1319],.15,.05),panel:()=>He(300,.1,"square",.04,200),dam:i=>{i.by||!Ui(i.i)||(He(95,.25,"sine",.3,45),uo(.3,900,250,.22),rr(35))},dry:i=>!i.by&&Bi([523,659,784,1047]),pay:()=>Yn("py",45)&&He(560+Math.min(12,Vt.pace)*36+Math.random()*60,.05,"square",.02,900),level:i=>{i.by&&!Ui(i.o.i)||(i.mark?(Bi([523,784,1047,1568],.3,.06),uo(.4,600,3600,.1),rr([15,30,40])):Yn("lv",50)&&(He(500+i.l%15*45,.09,"triangle",.07,700+i.l%15*60),rr(8)))},buy:i=>{i.by||(Bi(i.o.auto?[659,880,1175,1568,1760]:[523,784,1047,1319],.22,.06),uo(.3,600,3200,.1),rr([15,30,25]))},crack:i=>{i.by||(He(740,.16,"square",.06,520),He(740,.16,"square",.06,520,.22),uo(.5,2600,700,.16),rr([30,40,30]))},fixed:i=>!i.by&&Bi([659,880,1175],.14,.05),burst:()=>{uo(.9,1200,200,.35,.6),He(80,.5,"sine",.3,35),rr(80)},open:()=>Bi([392,523,659,784,1047],.35,.09),vipok:()=>Bi([784,988,1175,1568],.3,.07),boss:()=>Bi([523,659,784,1047,1319,1568],.5,.12)},se,Vt,Ae="home",or=0,Uc=0,Sh=0,_h=0,Dh=0,Lh=null,kf=0,Ui=i=>se.sees(i)&&Math.abs(i-se.hall)<.5,Jf=/[?&]low/.test(location.search)||(navigator.hardwareConcurrency||8)<=4,ar=i=>{for(let t of["home","end","pause","perk"])re(t).classList.toggle("on",t===i);document.body.classList.toggle("play",!i)};function Vn(i,t=""){let e=re("msg");if(e.textContent=i,t){let n=document.createElement("small");n.textContent=t,e.append(n)}e.classList.remove("on"),e.offsetWidth,e.classList.add("on")}var Ph=i=>{se.rest=i,re("up").classList.toggle("on",i),re("boss").style.display=i?"block":"none"};function Jw(){Ae="home",ar("home");let i=Vt.lv("p0");re("sub").textContent=Ot.boss?"\u5DE5\u5382\u5168\u81EA\u52A8\uFF0C\u4F60\u662F\u8001\u677F":i?`${Re[Ot.open-1].n} \xB7 \u81EA\u52A8\u5316 ${Vt.done()}/${ai.length}`:"\u4ECE\u5835\u4E00\u4E2A\u7F3A\u53E3\uFF0C\u5230\u8EBA\u7740\u5F53\u8001\u677F",re("go").textContent=i?"\u63A5\u7740\u5E72":"\u5F00\u5DE5\uFF01",re("again").style.display=i?"":"none"}function Rh(){Gc(),Ae="play",ar(null),se.hall=Ot.boss?3:Vt.hall(),!Wf()&&!Vt.lv("p0")&&Vn("\u7CD6\u6C34\u51B3\u5824\u4E86\uFF01","\u62D6\u52A8\u5C4F\u5E55\u8DD1\u8D77\u6765\uFF0C\u53BB\u62FF\u575D\u677F"),Ot.boss&&Ph(!0)}function Wf(){let i=Hi>60&&Ot.pm?Math.round(Ot.pm/60*Math.min(Hi,14400)*.5*(1+.3*Vt.pk("moon"))*Vt.done()/ai.length):0;return Hi=0,i<=20?!1:(Ot.coin+=i,Vn(`\u4F60\u4E0D\u5728\u7684\u65F6\u5019\uFF0C\u5DE5\u5382\u8D5A\u4E86 ${wi(i)}`,Vt.done()<ai.length?"\u81EA\u52A8\u5316\u8D8A\u9AD8\uFF0C\u79BB\u7EBF\u8D5A\u5F97\u8D8A\u591A":""),wn(),!0)}var zw=["\u6728\u5934","\u7CBE\u94A2","\u9576\u91D1"],Yw=["\u8349\u8393\u7F50","\u8393\u871C","\u6C7D\u6C34","\u793C\u76D2"];function Vw(i){Nf[i.k]&&Nf[i.k](i),se.event(i,Vt);let t=!se.rest;if(i.k==="buy"&&(i.o.auto&&!i.by?Vn(`${i.o.n}\u5230\u4F4D\uFF01`,`\u81EA\u52A8\u5316 ${Vt.done()}/${ai.length}`):(i.o.id==="m1"||i.o.id==="m2"||i.o.id==="m3")&&Vn(`${i.o.n}\u5F00\u52A8\uFF01`,i.o.why),wn()),i.k==="open"&&(se.hall=i.i,Vn(Re[i.i].n,["","\u8349\u8393\u7F50\u9001\u8FC7\u6765\uFF0C\u548C\u8702\u871C\u8C03\u6210\u8393\u871C","\u8393\u871C\u52A0\u8584\u8377\uFF0C\u505A\u6210\u6C7D\u6C34","\u88C5\u6210\u793C\u76D2\uFF0C\u5361\u8F66\u62C9\u8D70"][i.i]),ri&&ri.add(80,"\u7CD6\u6C34\u51B3\u5824")),i.k==="dry"&&!i.by&&!i.again&&Vn("\u5168\u90E8\u5835\u4F4F\u4E86\uFF01","\u7AD9\u5230\u300C\u62BD\u6C34\u673A\u300D\u4E0A\uFF0C\u5F00\u59CB\u62BD\u7CD6\u6C34"),i.k==="burst"&&Vn("\u51B2\u5F00\u4E86\uFF01","\u5FEB\u53BB\u62FF\u575D\u677F\u5835\u4E0A"),i.k==="vipin"&&t&&Vn(`${Bo[i.kind]}\u6765\u4E86\uFF01`,`\u9650\u65F6\u8981 ${Ot.vip?Ot.vip.need:""} \u4EF6${Yw[i.i]}`),i.k==="vipok"){let e=hs.find(n=>n[0]===Ot.star);e?Vn(`\u5DE5\u5382\u591A\u4E86${e[1]}\uFF01`,`\u5DF2\u7ECF\u62DB\u5F85\u4E86 ${Ot.star} \u4F4D\u5927\u5BA2\u6237`):t&&Vn("\u5927\u5BA2\u6237\u5F88\u6EE1\u610F\uFF01","\u9001\u6765\u4E00\u4EFD\u8C22\u793C"),ri&&ri.add(20,"\u7CD6\u6C34\u51B3\u5824"),wn()}i.k==="boss"&&(wn(),ri&&ri.add(300,"\u7CD6\u6C34\u51B3\u5824"),Oc(),Ph(!0),se.hall=3,setTimeout(()=>{Ae="end",ar("end"),re("eB").textContent=`\u7528\u4E86 ${Math.round(Ot.t/60)} \u5206\u949F\uFF0C\u628A ${ai.length} \u6837\u6D3B\u5168\u4EA4\u4E86\u51FA\u53BB\u3002\u73B0\u5728\u5DE5\u5382\u6BCF\u5206\u949F\u81EA\u5DF1\u8D5A ${wi(Vt.perMin)}\u3002`},5200))}function Ww(){let i=re("coin");if(Ot.coin!==Dh){let c=Ot.coin>Dh;Dh=Ot.coin,i.querySelector("span").textContent=wi(Ot.coin),c&&Yn("cu",200)&&(i.classList.remove("up"),i.offsetWidth,i.classList.add("up"))}if(Yn("pm",500)&&(Ot.pm=Vt.perMin,re("pm").textContent=Vt.perMin?`\u6BCF\u5206\u949F ${wi(Vt.perMin)}${Vt.rush>0?` \xB7 \u53CC\u500D ${Math.ceil(Vt.rush)} \u79D2`:""}`:""),se.rest){let c=re("boss"),l=`\u6BCF\u5206\u949F\u8FDB\u8D26 ${wi(Vt.perMin)}`;c.lastChild.textContent!==l&&(c.lastChild.textContent=l)}let t=re("tabs");t.style.display=Ae==="play"&&Ot.open>1&&!se.rest?"flex":"none",[...t.children].forEach((c,l)=>{c.style.display=l<Ot.open?"":"none",c.classList.toggle("on",se.hall===l),c.classList.toggle("vip",!!Ot.vip&&Ot.vip.i===l)});let e=re("gift");e.style.display=Ae==="play"&&Ot.gift?"grid":"none",e.lastChild.textContent=Ot.gift;let n=Ae==="play"&&!se.rest?Vt.chore():null,s=re("goal"),r=Ae==="play"&&!se.rest&&!(n&&n.hot)?Vt.advise():null,o=r&&r.cost-(Vt.paid[r.id]||0)<=Ot.coin,a=n&&n.hot?n.t:Vt.on||Ot.t>420?"":o?`\u94B1\u591F\u4E86\uFF0C\u7AD9\u5230\u300C${r.n}\u300D\u4E0A`:Ot.t<150&&n?n.t:"";for(s.style.display=a?"block":"none",a&&s.textContent!==a&&(s.textContent=a),s.classList.toggle("hot",!!(n&&n.hot));se.ups.length;){let[c,l]=se.ups.shift();Ae==="play"&&!se.rest&&Vn(`${c}\u6362\u6210${zw[l]}\u7684\u4E86\uFF01`,c.includes("\u67DC\u53F0")?"\u552E\u4EF7 \xD71.5":"\u4EA7\u91CF \xD71.25")}}function Kf(){if(Ae!=="play"||!Ot.gift)return;Oc(),Ae="perk",ar("perk");let i=hs.find(e=>e[0]>Ot.star),t=re("cards");re("pt").textContent=i?`\u6311\u4E00\u6837\u3002\u518D\u62DB\u5F85 ${i[0]-Ot.star} \u4F4D\u5927\u5BA2\u6237\uFF0C\u5DE5\u5382\u6DFB${i[1]}`:"\u6311\u4E00\u6837\uFF0C\u9A6C\u4E0A\u751F\u6548",t.innerHTML="";for(let[e,n]of Vt.offers().entries()){let s=wo.find(a=>a.id===n),r=document.createElement("button"),o=Vt.pk(n);r.className="pk",r.style.animationDelay=e*.07+"s",r.innerHTML=`<i style="background-image:url(${Qh.icons});background-position:${s.k%4/3*100}% ${(s.k>>2)/2*100}%"></i><div><strong>${s.n}<small>${o?`${o} \u2192 ${o+1} \u7EA7`:"\u65B0"}</small></strong><span>${s.d}</span></div>`,r.onclick=()=>{Ae==="perk"&&(Vt.choose(n),Bi([659,880,1319,1760],.25,.05),cr(),wn(),Ot.gift&&setTimeout(Kf,250))},t.append(r)}}var cr=()=>{Ae="play",ar(null),or=0,Wf()},Ie=null,Sn={},Hc=re("cv"),fo=re("joy"),Oc=()=>{Ie=null,fo.style.display="none"};Hc.addEventListener("pointerdown",i=>{if(Gc(),!(Ae!=="play"||Ie||se.rest)){Ie={id:i.pointerId,bx:i.clientX,by:i.clientY,x:0,y:0,run:!1};try{Hc.setPointerCapture(i.pointerId)}catch{}}});addEventListener("pointermove",i=>{if(!Ie||i.pointerId!==Ie.id)return;let t=i.clientX-Ie.bx,e=i.clientY-Ie.by,n=Math.hypot(t,e);if(!Ie.run){if(n<6)return;Ie.run=!0,se.hall=Vt.hall(),fo.style.cssText=`display:block;left:${Ie.bx}px;top:${Ie.by}px`}n>58&&(Ie.bx+=t/n*(n-58),Ie.by+=e/n*(n-58),t*=58/n,e*=58/n,fo.style.left=Ie.bx+"px",fo.style.top=Ie.by+"px",n=58);let s=Math.min(1,n/34)/Math.max(1,n);Ie.x=t*s,Ie.y=e*s,fo.firstChild.style.transform=`translate(${t*.8}px,${e*.8}px)`});for(let i of["pointerup","pointercancel"])addEventListener(i,t=>{!Ie||t.pointerId!==Ie.id||Oc()});addEventListener("keydown",i=>{Sn[i.key.toLowerCase()]=1,(i.key===" "||i.key==="Enter")&&!i.repeat&&(Ae==="home"?Rh():Ae==="pause"&&cr(),i.preventDefault()),i.key==="Escape"&&Xf(),i.key.startsWith("Arrow")&&i.preventDefault(),Ae==="play"&&+i.key>=1&&+i.key<=Ot.open&&(se.hall=+i.key-1)});addEventListener("keyup",i=>{Sn[i.key.toLowerCase()]=0});addEventListener("blur",()=>{for(let i in Sn)Sn[i]=0});var Xf=()=>{Ae==="play"&&(Ae="pause",ar("pause"),Oc(),wn(),he&&he.suspend())};document.addEventListener("visibilitychange",()=>{if(document.hidden){cs=Date.now(),wn(),Xf(),he&&he.suspend();return}cs&&(Hi+=(Date.now()-cs)/1e3,cs=0),Ae==="pause"&&se.rest&&cr(),he&&Ae!=="pause"&&he.resume()});addEventListener("pagehide",wn);re("go").onclick=Rh;re("pG").onclick=()=>{Gc(),cr()};re("gift").onclick=Kf;re("later").onclick=cr;re("eG").onclick=cr;re("up").onclick=()=>{Ph(!1),Vt.x=39,Vt.z=5.2,se.hall=3};[...re("tabs").children].forEach((i,t)=>{i.onclick=()=>{se.hall=t,He(520+t*90,.06,"triangle",.05)}});var zf=0;re("again").onclick=()=>{if(Date.now()-zf>3e3){zf=Date.now(),re("again").textContent="\u518D\u70B9\u4E00\u6B21\uFF0C\u6E05\u7A7A\u8FDB\u5EA6\u91CD\u6765";return}let i=Ot.mute;Ot=Co(),Hi=0,Ot.mute=i,wn(),location.reload()};re("mute").onclick=()=>{Ci=Ot.mute=!Ci,Gc(),Gi&&(Gi.gain.value=Ci?0:1),re("mute").classList.toggle("m",Ci),wn()};re("mute").classList.toggle("m",!!Ci);function qf(i){requestAnimationFrame(qf),or&&!document.hidden&&se.watch(i-or);let t=or?Yf((i-or)/1e3,0,.05):.016;if(or=i,Ae==="play"||Ae==="end"){let e=(Sn.arrowright||Sn.d?1:0)-(Sn.arrowleft||Sn.a?1:0),n=(Sn.arrowdown||Sn.s?1:0)-(Sn.arrowup||Sn.w?1:0);for(Ie&&Ie.run&&(e=Ie.x,n=Ie.y),(Ae==="end"||se.rest)&&(e=n=0),(e||n)&&(se.hall=Vt.hall()),Lh&&Ae==="play"&&Lh(Vt,t),Uc=Math.min(Uc+t,.1);Uc>=1/60;)Uc-=1/60,Vt.step(1/60,e,n);let s=Vt.ev;Vt.ev=[];for(let r of s)Vw(r);Sh+=t,_h+=t,Sh>4&&(Sh=0,wn()),_h>30&&(ri&&Ot.sold>kf&&!se.rest&&ri.add(40,"\u7CD6\u6C34\u51B3\u5824"),kf=Ot.sold,_h=0)}se.draw(Vt,Ae==="pause"||Ae==="perk"?0:t,Ae==="home"),Ww()}function Kw(){se=new Fc(Hc,Jf),Vt=new Eo(Ot);let i=()=>se.resize(innerWidth,innerHeight,Math.min(Jf?1.5:2,devicePixelRatio||1));i(),addEventListener("resize",i),Hc.addEventListener("webglcontextlost",t=>{t.preventDefault(),wn(),location.reload()}),se.hall=Vt.hall(),se.draw(Vt,.016,!0),re("load").remove(),Jw(),requestAnimationFrame(qf)}setTimeout(()=>{try{Kw()}catch(i){throw re("lt").textContent="\u6253\u4E0D\u5F00\uFF1A"+i.message,i}},30);window.__syr={get g(){return Vt},get S(){return Ot},get view(){return se},get state(){return Ae},begin:Rh,save:wn,set bot(i){Lh=i}};
