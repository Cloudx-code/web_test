var je=[-4.4,-2.2,0,2.2,4.4],bn=4.7,ke=[{n:"\u8349\u8393\u8F66\u95F4",col:16731501,deep:11735615,lite:16753589,who:"duck"},{n:"\u8702\u871C\u8F66\u95F4",col:16755487,deep:12610048,lite:16769162,who:"pig"},{n:"\u8584\u8377\u8F66\u95F4",col:3135157,deep:491631,lite:11599856,who:"frog"},{n:"\u5DE7\u514B\u529B\u8F66\u95F4",col:9063210,deep:4858386,lite:13933162,who:null}],Wi=["\u8349\u8393\u7F50","\u8702\u871C\u7F50","\u8393\u871C","\u8584\u8377\u7F50","\u6C7D\u6C34","\u5DE7\u514B\u529B\u7F50","\u793C\u76D2"],be=[{raw:0,out:0,price:2,pump:[0,-5.2],po:[0,-2.2]},{raw:1,out:2,price:12,a:[0,1],b:[1,1],mn:"\u8C03\u5473\u673A",pump:[2.9,-5.3],po:[2.9,-2.6]},{raw:3,out:4,price:75,a:[2,1],b:[3,1],mn:"\u6C7D\u6C34\u673A",pump:[2.9,-5.3],po:[2.9,-2.6]},{raw:5,out:6,price:560,a:[4,2],b:[5,1],mn:"\u793C\u76D2\u673A",pump:[2.9,-5.3],po:[2.9,-2.6]}].map((i,t)=>({...i,m:t?[0,.2]:null,mo:t?[0,3]:null,ap:[-2.2,.2],bp:[2.2,.2],win:[0,6.9],cash:[3.1,6.6]})),Si=[-3.9,-5.6],Dn=[{id:"b0",z:0,f:"r0",t:"w0",n:"\u4F20\u9001\u5E26",p:[[0,-1.4],[0,5.8]]},...[1,2,3].flatMap(i=>[{id:"l"+i,z:i-1,f:i>1?"p"+(i-1):"r0",t:"a"+i,n:"\u8FC7\u9053\u957F\u5E26",p:[[.9,i>1?3:-2.2],[5,i>1?3:-2.2],[5,.2],[14-1.7,.2]]},{id:"h"+i,z:i,f:"r"+i,t:"b"+i,n:"\u539F\u6599\u5E26",p:[[2.9,-1.8],[2.9,.2],[1.7,.2]]},{id:"b"+i,z:i,f:"p"+i,t:"w"+i,n:i===3?"\u88C5\u8F66\u5E26":"\u51FA\u8D27\u5E26",p:[[0,3.7],[0,5.8]]}])],pr=100,Nn=[10,25,50,75,100],Yl={p:1.25,m:1.25,c:1.5},$l=i=>i>=25?2:i>=10?1:0,eu=(i,t)=>Yl[t]**Nn.filter(e=>i>=e).length,oi=i=>i?.85*(1+.042*(i-1))*eu(i,"p"):0,_a=i=>i?1.05**(i-1)*eu(i,"c"):1,mr=i=>6+i*3,gr=i=>5.8+i*.28,nu=10,iu=6,Zl=[15,20,25],su=[5,80,1300,21e3],ru=1.125,au={p:1,m:1.25,c:1.1},ou={b0:60,g0:130,o1:3400,m1:400,p1:250,b1:700,h1:900,l1:1400,g1:1100,crew:1600,o2:38e3,p2:4e3,m2:6500,b2:9e3,h2:12e3,l2:19e3,g2:14e3,o3:3e5,p3:65e3,m3:1e5,b3:13e4,h3:18e4,l3:28e4,g3:2e5,mgr:11e5},lu=[70,600,5e3,24e3,12e4,6e5],Jl={cap:[30,2.3],spd:[60,2.6]},li=[...Dn.map(i=>i.id),"g0","g1","g2","g3","crew","mgr"],va=[["gold","\u91D1\u7F50\u5934","\u5356\u51FA\u7684\u8D27\u6709 6% \u662F\u91D1\u7684\uFF0C\u503C 5 \u500D",4],["twin","\u53CC\u7BA1\u62BD\u6C34","\u6240\u6709\u62BD\u6C34\u673A\u5FEB 20%",4],["oil","\u673A\u5668\u4E0A\u6CB9","\u6240\u6709\u673A\u5668\u5FEB 20%",4],["meal","\u9E2D\u5B50\u52A0\u9910","\u9E2D\u5B50\u8DD1\u5F97\u66F4\u5FEB\uFF0C\u5E2E\u673A\u5668\u52A0\u901F\u66F4\u591A",3],["tip","\u5C0F\u8D39","\u6240\u6709\u8D27\u6DA8\u4EF7 10%",0],["skate","\u6E9C\u51B0\u978B","\u8239\u957F\u8DD1\u5F97\u5FEB 15%",2],["bag","\u5927\u7AF9\u7BD3","\u8239\u957F\u591A\u80CC 8 \u4EF6",2],["deck","\u53CC\u5C42\u8F66\u53A2","\u5361\u8F66\u591A\u88C5 12 \u7BB1\uFF0C\u56DE\u6765\u66F4\u5FEB",3],["cut","\u780D\u4EF7","\u4E70\u4EC0\u4E48\u90FD\u4FBF\u5B9C 8%",3],["bell","\u5F00\u996D\u94C3","\u5927\u5BA2\u6237\u6EE1\u610F\u540E\uFF0C\u5168\u573A\u53CC\u500D\u6536\u5165 15 \u79D2",3],["moon","\u8EBA\u7740\u4E5F\u8D5A","\u79BB\u7EBF\u6536\u76CA\u591A\u4E09\u6210",3],["duck","\u518D\u6765\u4E00\u53EA\u9E2D","\u591A\u4E00\u53EA\u9E2D\u5B50\u5E72\u6D3B",3]].map(([i,t,e,n],s)=>({id:i,n:t,d:e,max:n,k:s})),us=[[3,"\u5F69\u65D7"],[6,"\u82B1\u575B"],[10,"\u4E32\u706F"],[15,"\u70ED\u6C14\u7403"],[22,"\u91D1\u8239\u957F\u50CF"]],ya=["\u6CB3\u9A6C\u53A8\u5E08","\u9CC4\u9C7C\u8239\u957F","\u5927\u8C61\u592B\u4EBA","\u72EE\u5B50\u56E2\u957F"],Kl=[[-1.35,1.35],[1.35,1.35]],Ma=()=>({v:4,coin:0,open:1,lv:{p0:0,c0:1},own:{},ducks:0,cap:0,spd:0,boss:0,sold:0,earn:0,t:0,dam:[[0,0,0,0,0],[1,0,1,0,1],[0,1,0,1,0],[1,0,0,0,1]],st:Object.fromEntries(["r","p","a","b","w"].flatMap(i=>[0,1,2,3].map(t=>[i+t,0]))),cash:[0,0,0,0],bag:[],perk:{},gift:0,star:0,offer:null,vip:null,vipT:20});var Xi=(i,t,e)=>i<t?t:i>e?e:i,jl=30,Sa=160,hp=3.8,ba=Object.fromEntries(Dn.map(i=>[i.id,i.p.slice(1).reduce((t,e,n)=>t+Math.hypot(e[0]-i.p[n][0],e[1]-i.p[n][1]),0)])),Un=i=>{let t=be[+i[1]];return i[0]==="r"?t.raw:i[0]==="p"||i[0]==="w"?t.out:t[i[0]][0]},qi=i=>{let t=be[+i[1]];return{r:t.po,p:t.mo,w:t.win,a:t.ap,b:t.bp}[i[0]]},Ta=class{constructor(t,e=Math.random){this.s=t,this.rnd=e,this.ev=[],this.x=-2.4,this.z=1.5,this.a=0,this.v=0,this.bag=t.bag,this.panels=0,this.tick=0,this.idle=9,this.rush=0,this.hist=[],this.ht=0,this.last=t.earn,this.perMin=t.pm||0,this.mt=0,this.y=t.dam.map((n,s)=>({i:s,crack:-1,crackT:60+e()*30,fix:0,leak:n.map(r=>r?0:1),prod:0,made:0,sell:0,fit:0,fx:0,sr:0,cnt:0})),this.belt=Object.fromEntries(Dn.map(n=>[n.id,{q:[],t:0}])),this.walk=[];for(let n=0;n<t.ducks+this.pk("duck");n++)this.hire();this.truck={st:"here",n:0,t:0}}emit(t,e={}){this.ev.push({k:t,...e})}pk(t){return this.s.perk[t]||0}lv(t){return this.s.lv[t]||0}own(t){return!!this.s.own[t]}cap(){return mr(this.s.cap)+this.pk("bag")*8}hire(){this.walk.push({x:-3+this.walk.length*.8,z:4.4,n:0,it:0,r:null,go:"f",a:0,m:0,t:0,job:null,jt:0,on:!1})}dry(t){return this.s.dam[t].every(e=>e)}hall(t=this.x){return Xi(Math.round(t/14),0,3)}near(t,e,n){return Math.hypot(this.x-t*14-e[0],this.z-e[1])<n}live(t){let e=+t[1];return e<this.s.open&&(t[0]==="r"?this.lv("p"+e):e===0?t[0]==="w"&&this.lv("p0"):this.lv("m"+e))>0}room(t){return this.s.st[t]<(t[0]==="w"?50:t[0]==="a"||t[0]==="b"?jl:Sa)}done(){return li.filter(t=>this.own(t)).length}routes(){return Dn.filter(t=>!this.own(t.id)&&this.live(t.f)&&this.live(t.t))}off(){return .92**this.pk("cut")}ready(t){return["p","c",...t?["m"]:[]].every(e=>this.lv(e+t)>=Zl[t])}builds(){let t=[],e=this.s,n=this.off(),s=(r,a,o,l,c,h)=>t.push({id:r,i:a,n:o,why:l,at:c,auto:!!h,cost:Math.round((ou[r]||0)*n)});for(let r=0;r<e.open;r++){let a=be[r];if(!this.lv("p"+r)){this.dry(r)&&s("p"+r,r,"\u62BD\u6C34\u673A","\u628A\u7CD6\u6C34\u62BD\u4E0A\u6765\uFF0C\u704C\u6210\u7F50\u5934",a.pump);continue}if(r&&!this.lv("m"+r)){s("m"+r,r,a.mn,`${Wi[a.a[0]]}\u52A0${Wi[a.b[0]]}\uFF0C\u505A\u6210${Wi[a.out]}`,a.m);continue}for(let o of Dn)!this.own(o.id)&&this.live(o.f)&&this.live(o.t)&&+o.t[1]===r&&s(o.id,r,o.n,`${Wi[Un(o.f)]}\u81EA\u5DF1\u8D70\uFF0C\u4E0D\u7528\u642C`,o.id[0]==="l"?[-4,.2]:o.id[0]==="h"?[2.9,-.8]:[0,r?4.7:2],1);this.own("g"+r)||s("g"+r,r,"\u6536\u94F6\u5458","\u94B1\u81EA\u52A8\u8FDB\u8D26\uFF0C\u4E0D\u7528\u6536",a.cash,1),r===1&&!this.own("crew")&&s("crew",r,"\u4FEE\u575D\u961F","\u9752\u86D9\u5B88\u7740\u5927\u575D\uFF0C\u88C2\u4E86\u5C31\u4FEE",[-3.6,-5.6],1),r===3&&!this.own("mgr")&&s("mgr",r,"\u5382\u957F","\u66FF\u4F60\u505A\u51B3\u5B9A\uFF0C\u81EA\u52A8\u5347\u7EA7\u8BBE\u5907",[-3.6,3.4],1),r===e.open-1&&r<3&&this.ready(r)&&s("o"+(r+1),r,`\u5F00${ke[r+1].n}`,"\u63A5\u4E0A\u4E00\u9053\u65B0\u5DE5\u5E8F\uFF0C\u8D27\u66F4\u503C\u94B1",[5.7+.6,bn])}return this.lv("p0")>=3&&e.ducks<iu&&e.ducks<1+e.open*1.5&&t.push({id:"duck",i:Math.min(e.open-1,0),n:"\u642C\u8FD0\u9E2D",why:"\u6CA1\u8D27\u642C\u65F6\u4F1A\u53BB\u7ED9\u673A\u5668\u52A0\u901F",at:[-3.6,4.4],cost:Math.round(lu[e.ducks]*n)}),t}levels(){let t=[],e=this.s,n=this.off();for(let s=0;s<e.open;s++)for(let r of["p","m","c"]){let a=this.lv(r+s);if(!a||a>=pr||r==="c"&&!this.lv(s?"m"+s:"p0"))continue;let o=be[s];t.push({id:r+s,i:s,k:r,l:a,n:r==="p"?"\u62BD\u6C34\u673A":r==="m"?o.mn:s===3?"\u793C\u76D2\u67DC\u53F0":"\u67DC\u53F0",at:r==="p"?o.pump:r==="m"?o.m:o.win,cost:Math.max(1,Math.round(su[s]*au[r]*ru**(a-1)*n))})}for(let s of["cap","spd"])this.lv("p0")&&e[s]<nu&&t.push({id:s,k:s,l:e[s],n:s==="cap"?"\u80CC\u7BD3":"\u9774\u5B50",hero:1,cost:Math.round(Jl[s][0]*Jl[s][1]**e[s]*n)});return t}buy(t,e){let n=this.s,s=this.builds().find(o=>o.id===t),r=s?null:this.levels().find(o=>o.id===t),a=s||r;if(!a||a.cost>n.coin)return!1;if(n.coin-=a.cost,r)if(r.hero)n[t]++;else return n.lv[t]++,this.emit("level",{o:a,l:n.lv[t],mark:Nn.includes(n.lv[t]),by:e}),!0;else t==="duck"?(n.ducks++,this.hire()):/^[pm]\d/.test(t)?(n.lv[t]=1,t[0]==="m"&&(n.lv["c"+a.i]=1)):(n.own[t]=1,t[0]==="o"&&(n.open++,this.emit("open",{i:n.open-1})),this.belt[t]&&this.unload(t));return this.emit("buy",{o:a,by:e}),!n.boss&&this.done()===li.length&&(n.boss=1,this.emit("boss")),!0}unload(t){let e=Dn.find(s=>s.id===t),n=Un(e.f);if(!this.routes().some(s=>s.f===e.f))for(let s=this.bag.length-1;s>=0;s--)this.bag[s]===n&&(this.bag.splice(s,1),this.s.st[e.f]++)}advise(){let t=this.neck(),e=[...this.builds().map(r=>[r.cost*(r.id[0]==="o"?.25:r.id==="duck"?.8:.3),r]),...this.levels().map(r=>[r.cost*(r.hero?this.routes().length?.9:9:r.id===t?.55:r.k==="c"?.8:r.l<(Zl[r.i]||0)&&r.i===this.s.open-1?.85:1.6),r])].sort((r,a)=>r[0]-a[0]);if(!e.length)return null;let n=e[0][1];if(n.cost<=this.s.coin)return n;let s=e.find(([,r])=>r.cost<=this.s.coin&&r.cost<n.cost*.3);return s?s[1]:n}links(){let t=this.s,e=[],n=t.open-1,s=1;for(;n>0&&!this.lv("m"+n);)n--;for(;n>0;n--)e.push([oi(this.lv("m"+n))/s,"m"+n],[oi(this.lv("p"+n))/s/be[n].b[1],"p"+n]),s*=be[n].a[1];return e.push([oi(this.lv("p0"))/s,"p0"]),e}neck(){let t=this.links().filter(e=>this.lv(e[1])<pr).sort((e,n)=>e[0]-n[0])[0];return t?t[1]:null}step(t,e,n){let s=this.s,r=Math.hypot(e,n);s.t+=t,r>.05?this.idle=0:(this.idle+=t,this.idle>1.2&&!s.boss&&([e,n]=this.pilot(t)));let a=Math.hypot(e,n),o=gr(s.spd)*(1+this.pk("skate")*.15)*Math.min(1,a)*(this.sticky()?.6:1);this.v=a>.05?o:0,this.v&&(this.x+=e/a*o*t,this.z+=n/a*o*t,this.a=Math.atan2(e,n)),this.bounds(),this.tick-=t;let l=this.tick<=0;l&&(this.tick=.055),this.rush=Math.max(0,this.rush-t),this.guest(t);for(let c=0;c<s.open;c++)this.run(c,t,l);for(let c of Dn)this.own(c.id)&&this.move(c,t);for(let c of this.walk)this.worker(c,t);if(this.lv("m3")&&this.lorry(t),l&&this.hands(),this.own("mgr")&&(this.mt+=t,this.mt>.7)){this.mt=0;let c=this.advise();c&&c.cost<=s.coin*.7&&this.buy(c.id,1)}if(this.ht+=t,this.ht>1){this.ht=0;for(let c of this.y)c.sr=c.sr*.96+c.cnt*.04,c.cnt=0;this.hist.push(s.earn-this.last),this.last=s.earn,this.hist.length>(this.lv("m3")?45:20)&&this.hist.shift(),this.hist.length>=12&&(this.perMin=this.hist.reduce((c,h)=>c+h,0)/this.hist.length*60)}}sticky(){let t=this.hall(),e=this.y[t];return t<this.s.open&&je.some((n,s)=>e.leak[s]>.15&&Math.hypot(this.x-t*14-n,this.z- -8.6)<1.2+e.leak[s]*3.4)}bounds(){this.z=Xi(this.z,-8.6+.8,7.6-1.6),this.x=Xi(this.x,-5.7,(this.s.open-1)*14+5.7);let t=this.hall(),e=this.x-t*14;Math.abs(e)>5.7&&Math.abs(this.z-bn)>1.1&&(Math.abs(e)<5.7+.45?this.x=t*14+Math.sign(e)*5.7:this.z=Xi(this.z,bn-1.1,bn+1.1));let n=(s,r)=>{let a=this.x-t*14-s[0],o=this.z-s[1],l=Math.hypot(a,o);l<r&&l>.001&&(this.x=t*14+s[0]+a/l*r,this.z=s[1]+o/l*r)};this.lv("p"+t)&&n(be[t].pump,1.55),this.lv("m"+t)&&n(be[t].m,1.5)}head(t,e,n){let s=this.hall(t.x),r=e*14+n[0],a=n[1];if(s!==e){let h=s<e?1:-1,m=s*14+h*14/2;Math.abs(t.z-bn)>.7&&Math.abs(t.x-m)>1.6?(r=m-h*1.9,a=bn):(r=m+h*1.9,a=bn)}let o=r-t.x,l=a-t.z,c=Math.hypot(o,l);if(c<.001)return[0,0,0];o/=c,l/=c;for(let h of[this.lv("p"+s)&&be[s].pump,this.lv("m"+s)&&be[s].m])if(h){let m=t.x-s*14-h[0],p=t.z-h[1],f=Math.hypot(m,p);if(f<2.3&&f>.01&&c>1.2&&-(o*m+l*p)>0){let x=o*p-l*m>0?-1:1;o+=-p/f*x,l+=m/f*x}}return[o,l,c]}pilot(t){this.pt=(this.pt||0)-t,(this.pt<=0||!this.goal)&&(this.pt=.3,this.goal=this.chore());let e=this.goal;if(!e||!e.p)return[0,0];let[n,s,r]=this.head(this,e.i,e.p);return r<.3&&this.hall()===e.i?[0,0]:[n,s]}run(t,e,n){let s=this.s,r=this.y[t],a=s.dam[t],o=s.st,l=be[t],c=this.lv("p"+t),h=this.lv("m"+t),m=!this.dry(t),p=this.own("crew");if(r.leak=r.leak.map((f,x)=>Xi(f+(a[x]?-e*1.1:e*.12),0,1)),m){if(p){if(r.fit+=e,r.fit>.8){r.fit=0;let f=a.indexOf(0);a[f]=1,this.emit("dam",{i:t,slot:f,by:1}),this.dry(t)&&this.emit("dry",{i:t,by:1})}}else if(n&&this.panels<Math.min(5,a.filter(f=>!f).length)&&this.near(t,Si,1.7)&&(this.panels++,this.emit("panel",{i:t})),this.panels){for(let f=0;f<5;f++)if(!a[f]&&this.near(t,[je[f],-8.6+1],1.7)){a[f]=1,this.panels--,this.emit("dam",{i:t,slot:f}),this.dry(t)&&this.emit("dry",{i:t,again:c>0});break}}}else if(c>3)if(r.crackT-=e,r.crack<0)r.crackT<=0&&(r.crack=Math.floor(this.rnd()*5),r.crackT=18,r.fix=0,this.emit("crack",{i:t,slot:r.crack,by:p}));else{let f=p?Math.abs(r.fx-je[r.crack])<.3:this.near(t,[je[r.crack],-8.6+1],1.9);r.fix=Xi(r.fix+(f?e*(p?.4:1.6):-e*.2),0,1),r.fix>=1?(this.emit("fixed",{i:t,slot:r.crack,by:p}),r.crack=-1,r.crackT=p?16+this.rnd()*22:70+this.rnd()*40):r.crackT<=0&&!p&&(a[r.crack]=0,this.emit("burst",{i:t,slot:r.crack}),r.crack=-1,r.crackT=80)}if(p){r.crack<0&&(r.ft=(r.ft||0)-e)<=0&&(r.ft=5+this.rnd()*3,r.fg=je[Math.floor(this.rnd()*5)]);let f=(r.crack>=0?je[r.crack]:r.fg||0)-r.fx;r.fm=Math.abs(f)>.1?Math.sign(f):0,r.fx+=Xi(f,-e*3.4,e*3.4)}if(c&&!m)for(r.prod+=oi(c)*this.boost(t,"p")*(1+this.pk("twin")*.2)*e;r.prod>=1;)r.prod--,o["r"+t]<Sa&&(o["r"+t]++,this.emit("pump",{i:t}));if(h){let f="a"+t,x="b"+t,v="p"+t,d=()=>o[f]>=l.a[1]&&o[x]>=l.b[1]&&o[v]<Sa;if(r.on=d(),r.why=r.on?"":o[v]>=Sa?"\u5806\u6EE1\u4E86":"\u7F3A"+Wi[o[f]<l.a[1]?l.a[0]:l.b[0]],r.idle=r.on?0:(r.idle||0)+e,r.on)for(r.made+=oi(h)*this.boost(t,"m")*(1+this.pk("oil")*.2)*e;r.made>=1&&d();)r.made--,o[f]-=l.a[1],o[x]-=l.b[1],o[v]++,this.emit("make",{i:t})}if(t<3&&(r.sell+=e*(2.5+oi(this.lv("p"+t))*1.8),r.sell>1&&(o["w"+t]>0?(r.sell--,o["w"+t]--,this.sold(t,1),this.emit("sell",{i:t})):r.sell=1)),this.own("g"+t)&&s.cash[t]>0&&n){let f=Math.min(s.cash[t],Math.ceil(s.cash[t]/6));s.cash[t]-=f,s.coin+=f,this.emit("till",{i:t})}}boost(t,e){let n=0;for(let s of this.walk)s.on&&s.job&&s.job.i===t&&s.job.k===e&&n++;return 1+n*(.25+this.pk("meal")*.1)}worth(t){return be[t].price*_a(this.lv("c"+t))*(1+this.pk("tip")*.1)*(this.rush>0?2:1)}sold(t,e){let n=this.worth(t)*e;if(this.pk("gold"))for(let o=0;o<e;o++)this.rnd()<.06*this.pk("gold")&&(n+=this.worth(t)*4,this.emit("gold",{i:t}));let s=Math.floor(n+this.rnd()),r=this.s,a=r.vip;this.y[t].cnt+=e,r.cash[t]+=s,r.earn+=s,r.sold+=e,a&&a.i===t&&(a.got+=e,a.got>=a.need&&this.served())}guest(t){let e=this.s,n=e.vip;if(n){n.t-=t,n.t<=0&&(this.emit("vipno",{i:n.i,kind:n.kind}),e.vip=null,e.vipT=30+this.rnd()*15);return}if(this.lv("p0")<5||(e.vipT-=t,e.vipT>0))return;let s=this.y.filter(o=>o.i<e.open&&o.sr*45>=4);if(!s.length){e.vipT=5;return}let r=s[Math.floor(this.rnd()*s.length)],a=Math.max(6,Math.round(r.sr*54/5)*5);e.vip={i:r.i,need:a,got:0,t:80,T:80,kind:(e.star+Math.floor(this.rnd()*3))%ya.length},this.emit("vipin",{i:r.i,kind:e.vip.kind})}served(){let t=this.s,e=t.vip,n=Math.round(e.need*this.worth(e.i)*.5);t.vip=null,t.vipT=35+this.rnd()*20,t.star++,t.gift++,t.coin+=n,t.earn+=n,this.pk("bell")&&(this.rush=this.pk("bell")*15),this.emit("vipok",{i:e.i,kind:e.kind,m:n})}offers(){let t=this.s;if(!t.offer){let e=va.filter(n=>(!n.max||this.pk(n.id)<n.max)&&(n.id!=="deck"||this.lv("m3"))&&!(t.boss&&(n.id==="skate"||n.id==="bag"))).map(n=>[this.rnd(),n.id]).sort((n,s)=>n[0]-s[0]).map(n=>n[1]);for(;e.length<3;)e.push("tip");t.offer=e.slice(0,3)}return t.offer}choose(t){let e=this.s;!e.gift||!this.offers().includes(t)||(e.gift--,e.offer=null,e.perk[t]=this.pk(t)+1,t==="duck"&&this.hire(),this.emit("perk",{id:t}))}move(t,e){let n=this.s.st,s=this.belt[t.id],r=+t.f[1]+1,a=t.t[0]==="w"&&r<4&&this.live("a"+r)&&this.room("a"+r),o=a?this.own("l"+r)?5:18:0;s.t-=e,s.t<=0&&n[t.f]>o&&n[t.t]+s.q.length<(t.t[0]==="w"?50:jl+ba[t.id]*.8)&&(s.t=.095,n[t.f]--,s.q.push(0));for(let l=0;l<s.q.length;l++)s.q[l]+=hp*e;for(;s.q.length&&s.q[0]>=ba[t.id];)s.q.shift(),n[t.t]++}lorry(t){let e=this.truck,n=this.s.st,s=16+this.lv("c3")+this.pk("deck")*12;e.t+=t,e.st==="here"?(n.w3>0&&e.n<s&&e.t>.06&&(e.t=0,n.w3--,e.n++,this.emit("load")),(e.n>=s||e.n>=5&&e.t>7)&&(e.st="go",e.t=0,this.emit("truck"))):e.t>6/(1+this.pk("deck")*.15)&&(this.sold(3,e.n),this.emit("paid",{n:e.n}),e.n=0,e.st="here",e.t=0)}step1(t,e,n,s){let[r,a,o]=this.head(t,e,n),l=this.hall(t.x);if(l===e&&o<.22)return t.m=0,!0;let c=Math.hypot(r,a)||1,h=Math.min(l===e?o:9,4.6*(1+this.pk("meal")*.2)*s);return t.x+=r/c*h,t.z+=a/c*h,t.a=Math.atan2(r,a),t.m=1,!1}worker(t,e){let n=this.s.st;if(t.t-=e,t.jt-=e,!t.r){if(t.t<=0){t.t=.5;let o=this.routes().filter(l=>n[l.f]>(t.job?5:0)&&this.room(l.t)).map(l=>[Math.min(n[l.f],20)*(l.t[0]==="w"?1:1.5)*(1+ +l.f[1])/(1+this.walk.filter(c=>c!==t&&c.r===l).length*2),l]).sort((l,c)=>c[0]-l[0]);if(o.length){t.job=null,t.on=!1,t.r=o[0][1],t.go="f",t.it=Un(t.r.f);return}if(!t.job||t.jt<=0){t.jt=15;let l=this.post(t);l&&(!t.job||l.i!==t.job.i||l.k!==t.job.k)&&(t.job=l,t.on=!1)}}if(t.job){let o=t.job.k==="m"?be[t.job.i].m:be[t.job.i].pump,l=Kl[t.job.n];t.on=this.step1(t,t.job.i,[o[0]+l[0],o[1]+l[1]],e),t.on&&(t.a=Math.atan2(-l[0],-l[1]))}else t.m=0;return}let s=t.go==="f"?t.r.f:t.r.t,r=qi(s),a=+s[1];!this.step1(t,a,[r[0]+(s[0]==="b"?.9:-1),r[1]+(s[0]==="w"?-1.3:.5)],e)||t.t>0||(t.t=.06,t.go==="f"?n[s]>0&&t.n<6+this.s.open*3?(n[s]--,t.n++):t.n?t.go="t":t.r=null:t.n&&this.room(s)?(t.n--,n[s]++):t.n||(t.r=null,t.t=0))}post(t){let e=this.links().map(n=>{let s=+n[1][1],r=n[1][0],a=this.walk.filter(o=>o!==t&&o.job&&o.job.i===s&&o.job.k===r);return{i:s,k:r,h:a,v:n[0]*(1+a.length*.25)}}).filter(n=>n.h.length<Kl.length).sort((n,s)=>n.v-s.v)[0];return e?{i:e.i,k:e.k,n:e.h.some(n=>n.job.n===0)?1:0}:null}takes(t){return["r"+t,"p"+t].filter(e=>this.live(e)&&this.s.st[e]>0&&this.routes().some(n=>n.f===e))}hands(){let t=this.s,e=t.st,n=this.hall();if(!(n>=t.open||t.boss)){for(let s of this.takes(n))!(this.drop&&this.idle>1.2)&&this.bag.length<this.cap()&&this.near(n,qi(s),1.7)&&(e[s]--,this.bag.push(Un(s)),this.emit("take",{i:n,key:s}));if(this.bag.length){for(let s of["a"+n,"b"+n,"w"+n])if(this.live(s)&&this.room(s)&&this.near(n,qi(s),s[0]==="w"?2.3:1.9)){let r=this.bag.lastIndexOf(Un(s));if(r>=0){this.bag.splice(r,1),e[s]++,this.emit("put",{i:n,key:s});break}}}if(this.bag.length||(this.drop=!1),t.cash[n]>0&&!this.own("g"+n)&&this.near(n,be[n].cash,1.7)){let s=Math.min(t.cash[n],Math.max(be[n].price,Math.ceil(t.cash[n]/9)));t.cash[n]-=s,t.coin+=s,this.emit("cash",{i:n})}}}chore(){let t=this.s,e=t.st,n=t.open-1;if(!this.own("crew"))for(let r=0;r<t.open;r++){let a=this.y[r],o=this.lv("p"+r);if(!this.dry(r)&&(o||r===n))return this.panels?{t:o?"\u5FEB\u628A\u7F3A\u53E3\u5835\u4E0A\uFF01":"\u628A\u575D\u677F\u88C5\u5230\u7F3A\u53E3\u4E0A",i:r,p:[je[t.dam[r].indexOf(0)],-8.6+1.2],hot:o}:{t:o?"\u575D\u677F\u51B2\u5F00\u4E86\uFF0C\u53BB\u62FF\u575D\u677F\uFF01":"\u7CD6\u6C34\u6F2B\u8FDB\u6765\u4E86\uFF01\u53BB\u62FF\u575D\u677F",i:r,p:Si,hot:o};if(a.crack>=0)return{t:"\u575D\u677F\u88C2\u4E86\uFF0C\u8FC7\u53BB\u4FEE\uFF01",i:r,p:[je[a.crack],-8.6+1.2],hot:1}}let s=null;for(let r=0;r<t.open;r++)!this.own("g"+r)&&t.cash[r]>(s?s.v:0)&&(s={v:t.cash[r],t:"\u53BB\u6536\u94B1",i:r,p:be[r].cash});if(s&&!this.bag.length&&s.v>Math.max(8,Math.min(t.coin*.25,this.perMin/8)))return s;if(this.bag.length){let r=this.bag[this.bag.length-1],a=this.routes().filter(o=>Un(o.f)===r&&this.room(o.t)).sort((o,l)=>(o.t[0]==="w")-(l.t[0]==="w"))[0];if(a&&(this.drop||this.bag.length>=this.cap()*.8||!this.takes(this.hall()).length)){this.drop=!0;let o=+a.t[1],l=qi(a.t);return{t:a.t[0]==="w"?"\u9001\u5230\u67DC\u53F0\u5356\u6389":`\u9001\u8FDB${be[o].mn}`,i:o,p:a.t[0]==="w"?[l[0],l[1]-1.5]:l}}}if(this.bag.length<this.cap()){let r=o=>{let l=+o.t[1],c=Math.min(e[o.f],this.cap());return o.t[0]==="w"?c*this.worth(l):Math.min(c,jl-e[o.t])*this.worth(l)*(e[o.t]<4?1.6:.5)},a=this.routes().filter(o=>e[o.f]>0&&this.room(o.t)).sort((o,l)=>r(l)-r(o))[0];if(a)return{t:`\u53BB\u642C${Wi[Un(a.f)]}`,i:+a.f[1],p:qi(a.f)}}return s}};var zu=0,Pc=1,Gu=2;var ts=1,Vu=2,$s=3,Di=0,We=1,En=2,es=0,Zs=1,Lc=2,Dc=3,Nc=4,Hu=5;var ns=100,Wu=101,Xu=102,qu=103,Yu=104,$u=200,Zu=201,Ju=202,Ku=203,Uc=204,Fc=205,ju=206,Qu=207,tf=208,ef=209,nf=210,sf=211,rf=212,af=213,of=214,no=0,io=1,so=2,Ls=3,ro=4,ao=5,oo=6,lo=7,Oc=0,lf=1,cf=2,ei=0,Bc=1,kc=2,zc=3,Gc=4,Vc=5,Hc=6,Qr=7;var Wc=300,xi=301,Ni=302,ta=303,ea=304,Ds=1e3,Kn=1001,co=1002,Te=1003,No=1004;var Xc=1005;var en=1006,hf=1007;var is=1008;var hn=1009,qc=1010,Yc=1011,Js=1012,Uo=1013,Hn=1014,rn=1015,Wn=1016,Fo=1017,Oo=1018,ss=1020,$c=35902,Zc=35899,Jc=1021,Kc=1022,Xn=1023,jn=1026,ni=1027,Bo=1028,ko=1029,Ui=1030,zo=1031;var Go=1033,na=33776,ia=33777,sa=33778,ra=33779,Vo=35840,Ho=35841,Wo=35842,Xo=35843,qo=36196,Yo=37492,$o=37496,Zo=37488,Jo=37489,aa=37490,Ko=37491,jo=37808,Qo=37809,tl=37810,el=37811,nl=37812,il=37813,sl=37814,rl=37815,al=37816,ol=37817,ll=37818,cl=37819,hl=37820,ul=37821,fl=36492,dl=36494,pl=36495,ml=36283,gl=36284,oa=36285,xl=36286;var Ar=2300,ho=2301,to=2302,Tc=2303,wc=2400,Ac=2401,Ec=2402;var uf=3200;var _l=0,ff=1,_i="",Ze="srgb",Er="srgb-linear",Rr="linear",oe="srgb";var eo=7680;var df=519,pf=512,mf=513,gf=514,jc=515,xf=516,_f=517,Qc=518,th=519,eh=35044;var nh="300 es",wn=2e3,Ns=2001;function up(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var fp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fp.Float16Array=Float16Array);function dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vf(){let i=Cr("canvas");return i.style.display="block",i}var cu={},Us=null;function Ir(...i){let t="THREE."+i.shift();Us?Us("log",t,...i):console.log(t,...i)}function yf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){i=yf(i);let t="THREE."+i.shift();if(Us)Us("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Pt(...i){i=yf(i);let t="THREE."+i.shift();if(Us)Us("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function An(...i){let t=i.join(" ");t in cu||(cu[t]=!0,Ft(...i))}function Mf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Sf={[no]:no,[so]:oo,[ro]:ro,[Ls]:ao,[io]:io,[oo]:so,[lo]:lo,[ao]:Ls},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ql=Math.PI/180,uo=180/Math.PI;function rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function pp(i,t){return(i%t+t)%t}function tc(i,t,e){return(1-e)*i+e*t}function vl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Tf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var oh=class oh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};oh.prototype.isVector2=!0;var Et=oh,an=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],p=r[a+0],f=r[a+1],x=r[a+2],v=r[a+3];if(m!==v||l!==p||c!==f||h!==x){let d=l*p+c*f+h*x+m*v;d<0&&(p=-p,f=-f,x=-x,v=-v,d=-d);let g=1-o;if(d<.9995){let _=Math.acos(d),w=Math.sin(_);g=Math.sin(g*_)/w,o=Math.sin(o*_)/w,l=l*g+p*o,c=c*g+f*o,h=h*g+x*o,m=m*g+v*o}else{l=l*g+p*o,c=c*g+f*o,h=h*g+x*o,m=m*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=_,c*=_,h*=_,m*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[a],p=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*m+l*f-c*p,t[e+1]=l*x+h*p+c*m-o*f,t[e+2]=c*x+h*f+o*p-l*m,t[e+3]=h*x-o*m-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),m=o(r/2),p=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=p*h*m+c*f*x,this._y=c*f*m-p*h*x,this._z=c*h*x+p*f*m,this._w=c*h*m-p*f*x;break;case"YXZ":this._x=p*h*m+c*f*x,this._y=c*f*m-p*h*x,this._z=c*h*x-p*f*m,this._w=c*h*m+p*f*x;break;case"ZXY":this._x=p*h*m-c*f*x,this._y=c*f*m+p*h*x,this._z=c*h*x+p*f*m,this._w=c*h*m-p*f*x;break;case"ZYX":this._x=p*h*m-c*f*x,this._y=c*f*m+p*h*x,this._z=c*h*x-p*f*m,this._w=c*h*m+p*f*x;break;case"YZX":this._x=p*h*m+c*f*x,this._y=c*f*m+p*h*x,this._z=c*h*x-p*f*m,this._w=c*h*m-p*f*x;break;case"XZY":this._x=p*h*m-c*f*x,this._y=c*f*m-p*h*x,this._z=c*h*x+p*f*m,this._w=c*h*m+p*f*x;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],m=e[10],p=n+o+m;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lh=class lh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*h,this.y=n+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lh.prototype.isVector3=!0;var U=lh,ec=new U,hu=new an,ch=class ch{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],p=n[2],f=n[5],x=n[8],v=s[0],d=s[3],g=s[6],_=s[1],w=s[4],S=s[7],E=s[2],A=s[5],u=s[8];return r[0]=a*v+o*_+l*E,r[3]=a*d+o*w+l*A,r[6]=a*g+o*S+l*u,r[1]=c*v+h*_+m*E,r[4]=c*d+h*w+m*A,r[7]=c*g+h*S+m*u,r[2]=p*v+f*_+x*E,r[5]=p*d+f*w+x*A,r[8]=p*g+f*S+x*u,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=h*a-o*c,p=o*l-h*r,f=c*r-a*l,x=e*m+n*p+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=m*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=p*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return An("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nc.makeScale(t,e)),this}rotate(t){return An("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return An("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ch.prototype.isMatrix3=!0;var Bt=ch,nc=new Bt,uu=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){let i={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Er]:{primaries:t,whitePoint:n,transfer:Rr,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:uu,fromXYZ:fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}var Qt=mp();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ds,fo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ds===void 0&&(ds=Cr("canvas")),ds.width=t.width,ds.height=t.height;let s=ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gp=0,Fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ic(s[a].image)):r.push(ic(s[a]))}else r=ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var xp=0,sc=new U,nn=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=en,a=is,o=Xn,l=hn,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=rs(),this.name="",this.source=new Fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ds:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ds:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Wc;nn.DEFAULT_ANISOTROPY=1;var hh=class hh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],m=l[8],p=l[1],f=l[5],x=l[9],v=l[2],d=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(m-v)<.01&&Math.abs(x-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(m+v)<.1&&Math.abs(x+d)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(f+1)/2,E=(g+1)/2,A=(h+p)/4,u=(m+v)/4,y=(x+d)/4;return w>S&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=A/n,r=u/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=A/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=u/r,s=y/r),this.set(n,s,r,e),this}let _=Math.sqrt((d-x)*(d-x)+(m-v)*(m-v)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(d-x)/_,this.y=(m-v)/_,this.z=(p-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hh.prototype.isVector4=!0;var de=hh,po=class extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends po{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pr=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mo=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Do=class Do{constructor(t,e,n,s,r,a,o,l,c,h,m,p,f,x,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,m,p,f,x,v,d)}set(t,e,n,s,r,a,o,l,c,h,m,p,f,x,v,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=m,g[14]=p,g[3]=f,g[7]=x,g[11]=v,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Do().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),a=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let p=a*h,f=a*m,x=o*h,v=o*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=f+x*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*m,x=c*h,v=c*m;e[0]=p+v*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*m,x=c*h,v=c*m;e[0]=p-v*o,e[4]=-a*m,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*m,x=o*h,v=o*m;e[0]=l*h,e[4]=x*c-f,e[8]=p*c+v,e[1]=l*m,e[5]=v*c+p,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=v-p*m,e[8]=x*m+f,e[1]=m,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*m+x,e[10]=p-v*m}else if(t.order==="XZY"){let p=a*l,f=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=p*m+v,e[5]=a*h,e[9]=f*m-x,e[2]=x*m-f,e[6]=o*h,e[10]=v*m+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_p,t,vp)}lookAt(t,e,n){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),bi.crossVectors(n,fn),bi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),bi.crossVectors(n,fn)),bi.normalize(),wa.crossVectors(fn,bi),s[0]=bi.x,s[4]=wa.x,s[8]=fn.x,s[1]=bi.y,s[5]=wa.y,s[9]=fn.y,s[2]=bi.z,s[6]=wa.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],p=n[9],f=n[13],x=n[2],v=n[6],d=n[10],g=n[14],_=n[3],w=n[7],S=n[11],E=n[15],A=s[0],u=s[4],y=s[8],I=s[12],R=s[1],N=s[5],O=s[9],D=s[13],z=s[2],W=s[6],J=s[10],H=s[14],j=s[3],X=s[7],Q=s[11],_t=s[15];return r[0]=a*A+o*R+l*z+c*j,r[4]=a*u+o*N+l*W+c*X,r[8]=a*y+o*O+l*J+c*Q,r[12]=a*I+o*D+l*H+c*_t,r[1]=h*A+m*R+p*z+f*j,r[5]=h*u+m*N+p*W+f*X,r[9]=h*y+m*O+p*J+f*Q,r[13]=h*I+m*D+p*H+f*_t,r[2]=x*A+v*R+d*z+g*j,r[6]=x*u+v*N+d*W+g*X,r[10]=x*y+v*O+d*J+g*Q,r[14]=x*I+v*D+d*H+g*_t,r[3]=_*A+w*R+S*z+E*j,r[7]=_*u+w*N+S*W+E*X,r[11]=_*y+w*O+S*J+E*Q,r[15]=_*I+w*D+S*H+E*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],m=t[6],p=t[10],f=t[14],x=t[3],v=t[7],d=t[11],g=t[15],_=l*f-c*p,w=o*f-c*m,S=o*p-l*m,E=a*f-c*h,A=a*p-l*h,u=a*m-o*h;return e*(v*_-d*w+g*S)-n*(x*_-d*E+g*A)+s*(x*w-v*E+g*u)-r*(x*S-v*A+d*u)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=t[9],p=t[10],f=t[11],x=t[12],v=t[13],d=t[14],g=t[15],_=e*o-n*a,w=e*l-s*a,S=e*c-r*a,E=n*l-s*o,A=n*c-r*o,u=s*c-r*l,y=h*v-m*x,I=h*d-p*x,R=h*g-f*x,N=m*d-p*v,O=m*g-f*v,D=p*g-f*d,z=_*D-w*O+S*N+E*R-A*I+u*y;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/z;return t[0]=(o*D-l*O+c*N)*W,t[1]=(s*O-n*D-r*N)*W,t[2]=(v*u-d*A+g*E)*W,t[3]=(p*A-m*u-f*E)*W,t[4]=(l*R-a*D-c*I)*W,t[5]=(e*D-s*R+r*I)*W,t[6]=(d*S-x*u-g*w)*W,t[7]=(h*u-p*S+f*w)*W,t[8]=(a*O-o*R+c*y)*W,t[9]=(n*R-e*O-r*y)*W,t[10]=(x*A-v*S+g*_)*W,t[11]=(m*S-h*A-f*_)*W,t[12]=(o*I-a*N-l*y)*W,t[13]=(e*N-n*I+s*y)*W,t[14]=(v*w-x*E-d*_)*W,t[15]=(h*E-m*w+p*_)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,m=o+o,p=r*c,f=r*h,x=r*m,v=a*h,d=a*m,g=o*m,_=l*c,w=l*h,S=l*m,E=n.x,A=n.y,u=n.z;return s[0]=(1-(v+g))*E,s[1]=(f+S)*E,s[2]=(x-w)*E,s[3]=0,s[4]=(f-S)*A,s[5]=(1-(p+g))*A,s[6]=(d+_)*A,s[7]=0,s[8]=(x+w)*u,s[9]=(d-_)*u,s[10]=(1-(p+v))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ps.set(s[0],s[1],s[2]).length(),o=ps.set(s[4],s[5],s[6]).length(),l=ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let c=1/a,h=1/o,m=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=m,Fn.elements[9]*=m,Fn.elements[10]*=m,e.setFromRotationMatrix(Fn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),x,v;if(l)x=r/(a-r),v=a*r/(a-r);else if(o===wn)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ns)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=m,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),x,v;if(l)x=1/(a-r),v=a/(a-r);else if(o===wn)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ns)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=m,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Do.prototype.isMatrix4=!0;var se=Do,ps=new U,Fn=new se,_p=new U(0,0,0),vp=new U(1,1,1),bi=new U,wa=new U,fn=new U,du=new se,pu=new an,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return du.makeRotationFromQuaternion(t),this.setFromRotationMatrix(du,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pu.setFromEuler(this),this.setFromQuaternion(pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yp=0,mu=new U,ms=new an,ci=new se,Aa=new U,xr=new U,Mp=new U,Sp=new an,gu=new U(1,0,0),xu=new U(0,1,0),_u=new U(0,0,1),vu={type:"added"},bp={type:"removed"},gs={type:"childadded",child:null},rc={type:"childremoved",child:null},ac=!0,oc=!0,sn=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new mn,n=new an,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Bt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=ac,this.matrixWorldAutoUpdate=oc,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(gu,t)}rotateY(t){return this.rotateOnAxis(xu,t)}rotateZ(t){return this.rotateOnAxis(_u,t)}translateOnAxis(t,e){return mu.copy(t).applyQuaternion(this.quaternion),this.position.add(mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gu,t)}translateY(t){return this.translateOnAxis(xu,t)}translateZ(t){return this.translateOnAxis(_u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Aa.copy(t):Aa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(xr,Aa,this.up):ci.lookAt(Aa,xr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(ci),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vu),gs.child=t,this.dispatchEvent(gs),gs.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bp),rc.child=t,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vu),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,Mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),p=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac}static set DEFAULT_MATRIX_AUTO_UPDATE(t){An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oc=t}};sn.DEFAULT_UP=new U(0,1,0);var Ee=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tp={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,n),g=this._getHandJoint(c,v);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],p=h.position.distanceTo(m.position),f=.02,x=.005;c.inputState.pinching&&p>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Yi={h:0,s:0,l:0};function lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=pp(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=lc(a,r,t+1/3),this.g=lc(a,r,t),this.b=lc(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=wf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Qt.workingToColorSpace($e.copy(this),t),Math.round($t($e.r*255,0,255))*65536+Math.round($t($e.g*255,0,255))*256+Math.round($t($e.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace($e.copy(this),e);let n=$e.r,s=$e.g,r=$e.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Ze){Qt.workingToColorSpace($e.copy(this),t);let e=$e.r,n=$e.g,s=$e.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(Yi),On.s===0&&(On.h=Yi.h),Yi.s===0&&(Yi.h=On.h);let n=tc(On.h,Yi.h,e),s=tc(On.s,Yi.s,e),r=tc(On.l,Yi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new At;At.NAMES=wf;var Dr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new At(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bs=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new U,hi=new U,cc=new U,ui=new U,xs=new U,_s=new U,yu=new U,hc=new U,uc=new U,fc=new U,dc=new de,pc=new de,mc=new de,ks=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),hi.subVectors(n,e),cc.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(hi),l=Bn.dot(cc),c=hi.dot(hi),h=hi.dot(cc),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let p=1/m,f=(c*l-o*h)*p,x=(a*h-o*l)*p;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return dc.setScalar(0),pc.setScalar(0),mc.setScalar(0),dc.fromBufferAttribute(t,e),pc.fromBufferAttribute(t,n),mc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(dc,r.x),a.addScaledVector(pc,r.y),a.addScaledVector(mc,r.z),a}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),hi.subVectors(t,e),Bn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Bn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;xs.subVectors(s,n),_s.subVectors(r,n),hc.subVectors(t,n);let l=xs.dot(hc),c=_s.dot(hc);if(l<=0&&c<=0)return e.copy(n);uc.subVectors(t,s);let h=xs.dot(uc),m=_s.dot(uc);if(h>=0&&m<=h)return e.copy(s);let p=l*m-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(xs,a);fc.subVectors(t,r);let f=xs.dot(fc),x=_s.dot(fc);if(x>=0&&f<=x)return e.copy(r);let v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(_s,o);let d=h*x-f*m;if(d<=0&&m-h>=0&&f-x>=0)return yu.subVectors(r,s),o=(m-h)/(m-h+(f-x)),e.copy(s).addScaledVector(yu,o);let g=1/(d+v+p);return a=v*g,o=p*g,e.copy(n).addScaledVector(xs,a).addScaledVector(_s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(t.matrixWorld),this.union(Ea)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_r),Ra.subVectors(this.max,_r),vs.subVectors(t.a,_r),ys.subVectors(t.b,_r),Ms.subVectors(t.c,_r),!gc(wp,vs,ys,Ms,Ra)))return!1;Ti.subVectors(ys,vs),wi.subVectors(Ms,ys),$i.subVectors(vs,Ms);let e=[0,-Ti.z,Ti.y,0,-wi.z,wi.y,0,-$i.z,$i.y,Ti.z,0,-Ti.x,wi.z,0,-wi.x,$i.z,0,-$i.x,-Ti.y,Ti.x,0,-wi.y,wi.x,0,-$i.y,$i.x,0];return gc(e,vs,ys,Ms,Ra)?(Ca.crossVectors(Ti,wi),e=[Ca.x,Ca.y,Ca.z],gc(e,vs,ys,Ms,Ra)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new U,new U,new U,new U,new U,new U,new U,new U],kn=new U,Ea=new ti,vs=new U,ys=new U,Ms=new U,Ti=new U,wi=new U,$i=new U,_r=new U,Ra=new U,Ca=new U,Zi=new U,wp=[1,0,0,0,1,0,0,0,1];function gc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pe=new U,Ia=new Et,Ap=0,ze=class extends Qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ap++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=t!==void 0?yl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Tf(t,this.array)}};var zs=class extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gs=class extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ep=new ti,vr=new U,xc=new U,Ei=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ep.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(xc)),this.expandByPoint(vr.copy(t.center).sub(xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rp=0,Tn=new se,_c=new sn,Ss=new U,dn=new ti,yr=new ti,Zn=new U,Pa=new U,La=new U,Ue=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(up(t)?Gs:zs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,n){return Tn.makeTranslation(t,e,n),this.applyMatrix4(Tn),this}scale(t,e,n){return Tn.makeScale(t,e,n),this.applyMatrix4(Tn),this}lookAt(t){return _c.lookAt(t),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pa.addVectors(this.boundingBox.min,dn.min),La.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Pa),this.boundingBox.expandByPoint(La)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Pa.addVectors(dn.min,yr.min),La.addVectors(dn.max,yr.max),dn.expandByPoint(Pa),dn.expandByPoint(La)):(dn.expandByPoint(yr.min),dn.expandByPoint(yr.max))}dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Zn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Zn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zn.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(t,c),Zn.add(Ss)),s=Math.max(s,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new U,l[I]=new U;let h=new U,m=new U,p=new U,f=new Et,x=new Et,v=new Et,d=new U,g=new U;function _(I,R,N){c[I]=c[R]=c[N]=1,h.fromBufferAttribute(n,I),m.fromBufferAttribute(n,R),p.fromBufferAttribute(n,N),f.fromBufferAttribute(r,I),x.fromBufferAttribute(r,R),v.fromBufferAttribute(r,N),m.sub(h),p.sub(h),x.sub(f),v.sub(f);let O=1/(x.x*v.y-v.x*x.y);isFinite(O)&&(d.copy(m).multiplyScalar(v.y).addScaledVector(p,-x.y).multiplyScalar(O),g.copy(p).multiplyScalar(x.x).addScaledVector(m,-v.x).multiplyScalar(O),o[I].add(d),o[R].add(d),o[N].add(d),l[I].add(g),l[R].add(g),l[N].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,R=w.length;I<R;++I){let N=w[I],O=N.start,D=N.count;for(let z=O,W=Math.min(t.count,O+D);z<W;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let S=new U,E=new U,A=new U,u=new U;function y(I){A.fromBufferAttribute(s,I),u.copy(A);let R=o[I];S.copy(R),S.sub(A.multiplyScalar(A.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(u.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(u,S).normalize()),E.crossVectors(u,R);let O=E.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,O)}for(let I=0,R=n.count;I<R;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,m=new U;if(t)for(let p=0,f=t.count;p<f;p+=3){let x=t.getX(p+0),v=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zn.fromBufferAttribute(t,e),Zn.normalize(),t.setXYZ(e,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,m=o.normalized,p=new c.constructor(l.length*h),f=0,x=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)p[x++]=c[f++]}return new ze(p,h,m)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,p=c.length;m<p;m++){let f=c[m];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let p=0,f=m.length;p<f;p++)h.push(m[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=eh,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Mu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=rs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Qe=new U,Vs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?yl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ir("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ir("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Tf(t,this.data.array)}},vc=new U,Cp=new U,Ip=new Bt,zn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vc.subVectors(n,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ip.getNormalMatrix(t),s=this.coplanarPoint(vc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pp=0,mi=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Zs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Fc,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new At().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hs=class extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bs,Mr=new U,Ts=new U,ws=new U,As=new Et,Sr=new Et,Af=new se,Da=new U,br=new U,Na=new U,Su=new Et,yc=new Et,bu=new Et,Ur=class extends sn{constructor(t=new Hs){if(super(),this.isSprite=!0,this.type="Sprite",bs===void 0){bs=new Ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Nr(e,5);bs.setIndex([0,1,2,0,2,3]),bs.setAttribute("position",new Vs(n,3,0,!1)),bs.setAttribute("uv",new Vs(n,2,3,!1))}this.geometry=bs,this.material=t,this.center=new Et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),Af.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-ws.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ua(Da.set(-.5,-.5,0),ws,a,Ts,s,r),Ua(br.set(.5,-.5,0),ws,a,Ts,s,r),Ua(Na.set(.5,.5,0),ws,a,Ts,s,r),Su.set(0,0),yc.set(1,0),bu.set(1,1);let o=t.ray.intersectTriangle(Da,br,Na,!1,Mr);if(o===null&&(Ua(br.set(-.5,.5,0),ws,a,Ts,s,r),yc.set(0,1),o=t.ray.intersectTriangle(Da,Na,br,!1,Mr),o===null))return;let l=t.ray.origin.distanceTo(Mr);l<t.near||l>t.far||e.push({distance:l,point:Mr.clone(),uv:ks.getInterpolation(Mr,Da,br,Na,Su,yc,bu,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ua(i,t,e,n,s,r){As.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Sr.x=r*As.x-s*As.y,Sr.y=s*As.x+r*As.y):Sr.copy(As),i.copy(t),i.x+=Sr.x,i.y+=Sr.y,i.applyMatrix4(Af)}var di=new U,Mc=new U,Fa=new U,Oa=new U,go=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mc.copy(t).add(e).multiplyScalar(.5),Fa.copy(e).sub(t).normalize(),Oa.copy(this.origin).sub(Mc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fa),o=Oa.dot(this.direction),l=-Oa.dot(Fa),c=Oa.lengthSq(),h=Math.abs(1-a*a),m,p,f,x;if(h>0)if(m=a*l-o,p=a*o-l,x=r*h,m>=0)if(p>=-x)if(p<=x){let v=1/h;m*=v,p*=v,f=m*(m+a*p+2*o)+p*(a*m+p+2*l)+c}else p=r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+c;else p=-r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+c;else p<=-x?(m=Math.max(0,-(-a*r+o)),p=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+p*(p+2*l)+c):p<=x?(m=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(m=Math.max(0,-(a*r+o)),p=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+p*(p+2*l)+c);else p=a>0?-r:r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Mc).addScaledVector(Fa,p),f}intersectSphere(t,e){if(t.radius<0)return null;di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-p.z)*m,l=(t.max.z-p.z)*m):(o=(t.max.z-p.z)*m,l=(t.min.z-p.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=t.x-a.x,p=t.y-a.y,f=t.z-a.z,x=e.x-a.x,v=e.y-a.y,d=e.z-a.z,g=n.x-a.x,_=n.y-a.y,w=n.z-a.z,S=Math.abs(l),E=Math.abs(c),A=Math.abs(h),u,y,I,R,N,O,D,z,W,J,H,j;if(S>=E&&S>=A?(I=l,O=m,W=x,j=g,l>=0?(u=c,y=h,R=p,N=f,D=v,z=d,J=_,H=w):(u=h,y=c,R=f,N=p,D=d,z=v,J=w,H=_)):E>=A?(I=c,O=p,W=v,j=_,c>=0?(u=h,y=l,R=f,N=m,D=d,z=x,J=w,H=g):(u=l,y=h,R=m,N=f,D=x,z=d,J=g,H=w)):(I=h,O=f,W=d,j=w,h>=0?(u=l,y=c,R=m,N=p,D=x,z=v,J=g,H=_):(u=c,y=l,R=p,N=m,D=v,z=x,J=_,H=g)),I===0)return null;let X=u/I,Q=y/I,_t=1/I,vt=R-X*O,Zt=N-Q*O,Z=D-X*W,pt=z-Q*W,Mt=J-X*j,Ct=H-Q*j,mt=Mt*pt-Ct*Z,Vt=vt*Ct-Zt*Mt,Ce=Z*Zt-pt*vt;if(s){if(mt<0||Vt<0||Ce<0)return null}else if((mt<0||Vt<0||Ce<0)&&(mt>0||Vt>0||Ce>0))return null;let Lt=mt+Vt+Ce;if(Lt===0)return null;let le=_t*(mt*O+Vt*W+Ce*j);return(Lt>0?le<0:le>0)?null:this.at(le/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gn=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tu=new se,Ji=new go,Ba=new Ei,wu=new U,ka=new U,za=new U,Ga=new U,Au=new U,Eu=new U,Ru=new U,Va=new Et,Ha=new Et,Wa=new Et,Sc=new de,Xa=new de,Cu=new U,qa=new U,ae=class extends sn{constructor(t=new Ue,e=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Xa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let m=l[c];m!==0&&(Sc.fromBufferAttribute(a[c],e),o?Xa.addScaledVector(Sc,m):Xa.addScaledVector(Sc.sub(n),m))}n.add(Xa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(Ba.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Ba,wu)===null||Ji.origin.distanceToSquared(wu)>(t.far-t.near)**2))&&(Tu.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(Tu),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=p.length;x<v;x++){let d=p[x],g=a[d.materialIndex],_=Math.max(d.start,f.start),w=Math.min(o.count,Math.min(d.start+d.count,f.start+f.count));for(let S=_,E=w;S<E;S+=3){let A=o.getX(S),u=o.getX(S+1),y=o.getX(S+2);s=Ya(this,g,t,n,c,h,m,A,u,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let d=x,g=v;d<g;d+=3){let _=o.getX(d),w=o.getX(d+1),S=o.getX(d+2);s=Ya(this,a,t,n,c,h,m,_,w,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=p.length;x<v;x++){let d=p[x],g=a[d.materialIndex],_=Math.max(d.start,f.start),w=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let S=_,E=w;S<E;S+=3){let A=S,u=S+1,y=S+2;s=Ya(this,g,t,n,c,h,m,A,u,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let d=x,g=v;d<g;d+=3){let _=d,w=d+1,S=d+2;s=Ya(this,a,t,n,c,h,m,_,w,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Lp(i,t,e,n,s,r,a,o){let l;if(t.side===We?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Di,o),l===null)return null;qa.copy(o),qa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(qa);return c<e.near||c>e.far?null:{distance:c,point:qa.clone(),object:i}}function Ya(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ka),i.getVertexAttribute("position",l,za),i.getVertexAttribute("position",c,Ga);let h=Lp(i,t,e,n,ka,za,Ga,Cu);if(h){let m=new U;ks.getBarycoord(Cu,ka,za,Ga,m),s&&(i.getVertexAttribute("uv",o,Va),i.getVertexAttribute("uv",l,Ha),i.getVertexAttribute("uv",c,Wa),h.uv=new Et().addScaledVector(Va,m.x).addScaledVector(Ha,m.y).addScaledVector(Wa,m.z)),r&&(i.getVertexAttribute("uv1",o,Va),i.getVertexAttribute("uv1",l,Ha),i.getVertexAttribute("uv1",c,Wa),h.uv1=new Et().addScaledVector(Va,m.x).addScaledVector(Ha,m.y).addScaledVector(Wa,m.z)),a&&(i.getVertexAttribute("normal",o,Au),i.getVertexAttribute("normal",l,Eu),i.getVertexAttribute("normal",c,Ru),h.normal=new U().addScaledVector(Au,m.x).addScaledVector(Eu,m.y).addScaledVector(Ru,m.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new U,materialIndex:0};ks.getNormal(ka,za,Ga,p.normal),h.face=p,h.barycoord=m}return h}var Fr=class extends nn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Te,h=Te,m,p){super(null,a,o,l,c,h,s,r,m,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ws=class extends ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Es=new se,Iu=new se,$a=[],Pu=new ti,Dp=new se,Tr=new ae,wr=new Ei,Ri=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),Pu.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(Pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),wr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),Iu.multiplyMatrices(n,Es),Tr.matrixWorld=Iu,Tr.raycast(t,$a);for(let a=0,o=$a.length;a<o;a++){let l=$a[a];l.instanceId=r,l.object=this,e.push(l)}$a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,Bo,rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ki=new Ei,Np=new Et(.5,.5),Za=new U,Ci=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,a=new zn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],p=r[6],f=r[7],x=r[8],v=r[9],d=r[10],g=r[11],_=r[12],w=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,g-x,E-_).normalize(),s[1].setComponents(c+a,f+h,g+x,E+_).normalize(),s[2].setComponents(c+o,f+m,g+v,E+w).normalize(),s[3].setComponents(c-o,f-m,g-v,E-w).normalize(),n)s[4].setComponents(l,p,d,S).normalize(),s[5].setComponents(c-l,f-p,g-d,E-S).normalize();else if(s[4].setComponents(c-l,f-p,g-d,E-S).normalize(),e===wn)s[5].setComponents(c+l,f+p,g+d,E+S).normalize();else if(e===Ns)s[5].setComponents(l,p,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);let e=Np.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Za.x=s.normal.x>0?t.max.x:t.min.x,Za.y=s.normal.y>0?t.max.y:t.min.y,Za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lu=new se,xo=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(Lu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ci),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Or=class extends nn{constructor(t=[],e=xi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xs=class extends nn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gi=class extends nn{constructor(t,e,n=Hn,s,r,a,o=Te,l=Te,c,h=jn,m=1){if(h!==jn&&h!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:m};super(p,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Br=class extends gi{constructor(t,e=Hn,n=xi,s,r,a=Te,o=Te,l,c=jn){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},kr=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},on=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],p=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(m,2));function x(v,d,g,_,w,S,E,A,u,y,I){let R=S/u,N=E/y,O=S/2,D=E/2,z=A/2,W=u+1,J=y+1,H=0,j=0,X=new U;for(let Q=0;Q<J;Q++){let _t=Q*N-D;for(let vt=0;vt<W;vt++){let Zt=vt*R-O;X[v]=Zt*_,X[d]=_t*w,X[g]=z,c.push(X.x,X.y,X.z),X[v]=0,X[d]=0,X[g]=A>0?1:-1,h.push(X.x,X.y,X.z),m.push(vt/u),m.push(1-Q/y),H+=1}}for(let Q=0;Q<y;Q++)for(let _t=0;_t<u;_t++){let vt=p+_t+W*Q,Zt=p+_t+W*(Q+1),Z=p+(_t+1)+W*(Q+1),pt=p+(_t+1)+W*Q;l.push(vt,Zt,pt),l.push(Zt,Z,pt),j+=6}o.addGroup(f,j,I),f+=j,p+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},zr=class i extends Ue{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,m=Math.PI/2*t,p=e,f=2*m+p,x=n*2+r,v=s+1,d=new U,g=new U;for(let _=0;_<=x;_++){let w=0,S=0,E=0,A=0;if(_<=n){let I=_/n,R=I*Math.PI/2;S=-h-t*Math.cos(R),E=t*Math.sin(R),A=-t*Math.cos(R),w=I*m}else if(_<=n+r){let I=(_-n)/r;S=-h+I*e,E=t,A=0,w=m+I*p}else{let I=(_-n-r)/n,R=I*Math.PI/2;S=h+t*Math.sin(R),E=t*Math.cos(R),A=t*Math.sin(R),w=m+p+I*m}let u=Math.max(0,Math.min(1,w/f)),y=0;_===0?y=-.5/s:_===x&&(y=.5/s);for(let I=0;I<=s;I++){let R=I/s,N=R*Math.PI*2,O=Math.sin(N),D=Math.cos(N);g.x=-E*D,g.y=S,g.z=E*O,o.push(g.x,g.y,g.z),d.set(-E*D,A,E*O),d.normalize(),l.push(d.x,d.y,d.z),c.push(R+y,u)}if(_>0){let I=(_-1)*v;for(let R=0;R<s;R++){let N=I+R,O=I+R+1,D=_*v+R,z=_*v+R+1;a.push(N,O,D),a.push(O,z,D)}}}this.setIndex(a),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Gr=class i extends Ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new Et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,p=3;m<=e;m++,p+=3){let f=n+m/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},He=class i extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],p=[],f=[],x=0,v=[],d=n/2,g=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(p,3)),this.setAttribute("uv",new Jt(f,2));function _(){let S=new U,E=new U,A=0,u=(e-t)/n;for(let y=0;y<=r;y++){let I=[],R=y/r,N=R*(e-t)+t;for(let O=0;O<=s;O++){let D=O/s,z=D*l+o,W=Math.sin(z),J=Math.cos(z);E.x=N*W,E.y=-R*n+d,E.z=N*J,m.push(E.x,E.y,E.z),S.set(W,u,J).normalize(),p.push(S.x,S.y,S.z),f.push(D,1-R),I.push(x++)}v.push(I)}for(let y=0;y<s;y++)for(let I=0;I<r;I++){let R=v[I][y],N=v[I+1][y],O=v[I+1][y+1],D=v[I][y+1];(t>0||I!==0)&&(h.push(R,N,D),A+=3),(e>0||I!==r-1)&&(h.push(N,O,D),A+=3)}c.addGroup(g,A,0),g+=A}function w(S){let E=x,A=new Et,u=new U,y=0,I=S===!0?t:e,R=S===!0?1:-1;for(let O=1;O<=s;O++)m.push(0,d*R,0),p.push(0,R,0),f.push(.5,.5),x++;let N=x;for(let O=0;O<=s;O++){let z=O/s*l+o,W=Math.cos(z),J=Math.sin(z);u.x=I*J,u.y=d*R,u.z=I*W,m.push(u.x,u.y,u.z),p.push(0,R,0),A.x=W*.5+.5,A.y=J*.5*R+.5,f.push(A.x,A.y),x++}for(let O=0;O<s;O++){let D=E+O,z=N+O;S===!0?h.push(z,z+1,D):h.push(z+1,z,D),y+=3}c.addGroup(g,y,S===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ji=class i extends He{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vr=class i extends Ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new U,S=new U,E=new U;for(let A=0;A<e.length;A+=3)f(e[A+0],w),f(e[A+1],S),f(e[A+2],E),l(w,S,E,_)}function l(_,w,S,E){let A=E+1,u=[];for(let y=0;y<=A;y++){u[y]=[];let I=_.clone().lerp(S,y/A),R=w.clone().lerp(S,y/A),N=A-y;for(let O=0;O<=N;O++)O===0&&y===A?u[y][O]=I:u[y][O]=I.clone().lerp(R,O/N)}for(let y=0;y<A;y++)for(let I=0;I<2*(A-y)-1;I++){let R=Math.floor(I/2);I%2===0?(p(u[y][R+1]),p(u[y+1][R]),p(u[y][R])):(p(u[y][R+1]),p(u[y+1][R+1]),p(u[y+1][R]))}}function c(_){let w=new U;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(_),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function h(){let _=new U;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let S=d(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;a.push(S,1-E)}x(),m()}function m(){for(let _=0;_<a.length;_+=6){let w=a[_+0],S=a[_+2],E=a[_+4],A=Math.max(w,S,E),u=Math.min(w,S,E);A>.9&&u<.1&&(w<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function f(_,w){let S=_*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function x(){let _=new U,w=new U,S=new U,E=new U,A=new Et,u=new Et,y=new Et;for(let I=0,R=0;I<r.length;I+=9,R+=6){_.set(r[I+0],r[I+1],r[I+2]),w.set(r[I+3],r[I+4],r[I+5]),S.set(r[I+6],r[I+7],r[I+8]),A.set(a[R+0],a[R+1]),u.set(a[R+2],a[R+3]),y.set(a[R+4],a[R+5]),E.copy(_).add(w).add(S).divideScalar(3);let N=d(E);v(A,R+0,_,N),v(u,R+2,w,N),v(y,R+4,S,N)}}function v(_,w,S,E){E<0&&_.x===1&&(a[w]=_.x-1),S.x===0&&S.z===0&&(a[w]=E/2/Math.PI+.5)}function d(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var qs=class i extends Vr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Hr=class i extends Ue{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=$t(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,m=new U,p=new Et,f=new U,x=new U,v=new U,d=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:d=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-d,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:d=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-d,f.z=g*0,x.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(x)}for(let _=0;_<=e;_++){let w=n+_*h*s,S=Math.sin(w),E=Math.cos(w);for(let A=0;A<=t.length-1;A++){m.x=t[A].x*S,m.y=t[A].y,m.z=t[A].x*E,a.push(m.x,m.y,m.z),p.x=_/e,p.y=A/(t.length-1),o.push(p.x,p.y);let u=l[3*A+0]*S,y=l[3*A+1],I=l[3*A+0]*E;c.push(u,y,I)}}for(let _=0;_<e;_++)for(let w=0;w<t.length-1;w++){let S=w+_*t.length,E=S,A=S+t.length,u=S+t.length+1,y=S+1;r.push(E,A,y),r.push(u,y,A)}this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("uv",new Jt(o,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ln=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,m=t/o,p=e/l,f=[],x=[],v=[],d=[];for(let g=0;g<h;g++){let _=g*p-a;for(let w=0;w<c;w++){let S=w*m-r;x.push(S,-_,0),v.push(0,0,1),d.push(w/o),d.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let w=_+c*g,S=_+c*(g+1),E=_+1+c*(g+1),A=_+1+c*g;f.push(w,S,A),f.push(S,E,A)}this.setIndex(f),this.setAttribute("position",new Jt(x,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Wr=class i extends Ue{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],m=t,p=(e-t)/s,f=new U,x=new Et;for(let v=0;v<=s;v++){for(let d=0;d<=n;d++){let g=r+d/n*a;f.x=m*Math.cos(g),f.y=m*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}m+=p}for(let v=0;v<s;v++){let d=v*(n+1);for(let g=0;g<n;g++){let _=g+d,w=_,S=_+n+1,E=_+n+2,A=_+1;o.push(w,S,A),o.push(S,E,A)}}this.setIndex(o),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Vn=class i extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],m=new U,p=new U,f=[],x=[],v=[],d=[];for(let g=0;g<=n;g++){let _=[],w=g/n,S=a+w*o,E=t*Math.cos(S),A=Math.sqrt(t*t-E*E),u=0;g===0&&a===0?u=.5/e:g===n&&l===Math.PI&&(u=-.5/e);for(let y=0;y<=e;y++){let I=y/e,R=s+I*r;m.x=-A*Math.cos(R),m.y=E,m.z=A*Math.sin(R),x.push(m.x,m.y,m.z),p.copy(m).normalize(),v.push(p.x,p.y,p.z),d.push(I+u,1-w),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let w=h[g][_+1],S=h[g][_],E=h[g+1][_],A=h[g+1][_+1];(g!==0||a>0)&&f.push(w,S,A),(g!==n-1||l<Math.PI)&&f.push(S,E,A)}this.setIndex(f),this.setAttribute("position",new Jt(x,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Xr=class i extends Vr{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Qi=class i extends Ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],m=[],p=new U,f=new U,x=new U;for(let v=0;v<=n;v++){let d=a+v/n*o;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(t+e*Math.cos(d))*Math.cos(_),f.y=(t+e*Math.cos(d))*Math.sin(_),f.z=e*Math.sin(d),c.push(f.x,f.y,f.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),x.subVectors(f,p).normalize(),h.push(x.x,x.y,x.z),m.push(g/s),m.push(v/n)}}for(let v=1;v<=n;v++)for(let d=1;d<=s;d++){let g=(s+1)*v+d-1,_=(s+1)*(v-1)+d-1,w=(s+1)*(v-1)+d,S=(s+1)*v+d;l.push(g,_,S),l.push(_,w,S)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function as(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Du(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Du(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=as(i[e]);for(let s in n)t[s]=n[s]}return t}function Du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Up(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ih(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Ef={clone:as,merge:Je},Fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fp,this.fragmentShader=Op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=Up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new At().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new de().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_o=class extends gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cn=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},qr=class extends cn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new At(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new At(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new At(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return An('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){An('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var vo=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yo=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Rs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ja(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mo=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ac:r=t,o=2*e-n;break;case Ec:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ac:a=t,l=2*n-e;break;case Ec:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),v=x*x,d=v*x,g=-p*d+2*p*v-p*x,_=(1+p)*d+(-1.5-2*p)*v+(-.5+p)*x+1,w=(-1-f)*d+(1.5+f)*v+.5*x,S=f*d-f*v;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+_*a[c+E]+w*a[l+E]+S*a[m+E];return r}},So=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),m=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*m+a[l+p]*h;return r}},bo=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},To=class extends Ii{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let x=(n-e)/(s-e),v=1-x;for(let d=0;d!==o;++d)r[d]=a[c+d]*v+a[l+d]*x;return r}let p=o*2,f=t-1;for(let x=0;x!==o;++x){let v=a[c+x],d=a[l+x],g=f*p+x*2,_=m[g],w=m[g+1],S=t*p+x*2,E=h[S],A=h[S+1],u=kp(n,e,_,E,s);r[x]=Rf(u,v,w,A,d)}return r}};function Rf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Bp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function kp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Rf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Bp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rs(e,this.TimeBufferType),this.values=Rs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rs(t.times,Array),values:Rs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ja(t.settings)&&(n.settings={inTangents:Rs(t.settings.inTangents,Array),outTangents:Rs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new So(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new To(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ar:e=this.InterpolantFactoryMethodDiscrete;break;case ho:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break;case Tc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ja(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ja(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Pt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Pt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&dp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Pt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===to,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*n,p=m-n,f=m+n;for(let x=0;x!==n;++x){let v=e[m+x];if(v!==e[p+x]||v!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,p=a*n;for(let f=0;f!==n;++f)e[p+f]=e[m+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=ho;var Pi=class extends xn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Ar;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};wo.prototype.ValueTypeName="color";var Ao=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Ao.prototype.ValueTypeName="number";var Eo=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},Yr=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends xn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Ar;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Ro.prototype.ValueTypeName="vector";var Co=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,p=c.length;m<p;m+=2){let f=c[m],x=c[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cf=new Co,Io=class{constructor(t){this.manager=t!==void 0?t:Cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Io.DEFAULT_MATERIAL_NAME="__DEFAULT";var $r=class extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Zr=class extends $r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bc=new se,Fu=new U,Ou=new U,Po=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ns||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ka=new U,ja=new an,Jn=new U,Jr=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ka,ja,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,ja,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ka,ja,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,ja,Jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ai=new U,Bu=new Et,ku=new Et,tn=class extends Jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ql*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(Ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Bu,ku),e.subVectors(ku,Bu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ql*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kr=class extends Jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rc=class extends Po{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends $r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Rc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Cs=-90,Is=1,Ys=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Cs,Is,t,e);s.layers=this.layers,this.add(s);let r=new tn(Cs,Is,t,e);r.layers=this.layers,this.add(r);let a=new tn(Cs,Is,t,e);a.layers=this.layers,this.add(a);let o=new tn(Cs,Is,t,e);o.layers=this.layers,this.add(o);let l=new tn(Cs,Is,t,e);l.layers=this.layers,this.add(l);let c=new tn(Cs,Is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,p,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Lo=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var sh="\\[\\]\\.:\\/",zp=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",Gp="[^"+sh.replace("\\.","")+"]",Vp=/((?:WC+[\/:])*)/.source.replace("WC",rh),Hp=/(WCOD+)?/.source.replace("WCOD",Gp),Wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),Xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),qp=new RegExp("^"+Vp+Hp+Wp+Xp+"$"),Yp=["material","materials","bones","map"],Qa=["__proto__","constructor","prototype"],Cc=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(t){let e=qp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qa.includes(n)||Qa.includes(e.objectIndex)||Qa.includes(s)||Qa.includes(r)){Pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Pt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Cc;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var av=new Float32Array(1);var uh=class uh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};uh.prototype.isMatrix2=!0;var Ic=uh;function ah(i,t,e,n){let s=$p(n);switch(e){case Jc:return i*t;case Bo:return i*t/s.components*s.byteLength;case ko:return i*t/s.components*s.byteLength;case Ui:return i*t*2/s.components*s.byteLength;case zo:return i*t*2/s.components*s.byteLength;case Kc:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case Go:return i*t*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:case Xo:return Math.max(i,16)*Math.max(t,8)/4;case Vo:case Wo:return Math.max(i,8)*Math.max(t,8)/2;case qo:case Yo:case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $o:case aa:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fl:case dl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oa:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $p(i){switch(i){case hn:case qc:return{byteLength:1,components:1};case Js:case Yc:case Wn:return{byteLength:2,components:1};case Fo:case Oo:return{byteLength:2,components:4};case Hn:case Uo:case rn:return{byteLength:4,components:1};case $c:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Kf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tm(i){let t=new WeakMap;function e(l,c){let h=l.array,m=l.usage,p=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,m),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let m=c.array,p=c.updateRanges;if(i.bindBuffer(h,l),p.length===0)i.bufferSubData(h,0,m);else{p.sort(s);let f=0;for(let x=1;x<p.length;x++){let v=p[f],d=p[x];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++f,p[f]=d)}p.length=f+1;for(let x=0,v=p.length;x<v;x++){let d=p[x];i.bufferSubData(h,d.start*m.BYTES_PER_ELEMENT,m,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cm=`#ifdef USE_BATCHING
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
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Im="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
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
}`,Vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qm=`#ifdef USE_ANISOTROPY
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
#endif`,Ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Km=`PhysicalMaterial material;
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
#endif`,jm=`uniform sampler2D dfgLUT;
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
}`,Qm=`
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h0=`#if defined( USE_POINTS_UV )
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
#endif`,u0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p0=`#if defined( USE_MORPHCOLORS )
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
#endif`,m0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`#ifdef USE_MORPHTARGETS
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
#endif`,x0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k0=`float getShadowMask() {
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
}`,z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,V0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,W0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eg=`uniform sampler2D t2D;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform float backgroundBlurriness;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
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
}`,og=`#if DEPTH_PACKING == 3200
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
}`,lg=`#define DISTANCE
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
}`,cg=`#define DISTANCE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`uniform float scale;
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
}`,dg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#define LAMBERT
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
}`,xg=`#define LAMBERT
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
}`,_g=`#define MATCAP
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
}`,vg=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,Sg=`#define PHONG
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
}`,bg=`#define PHONG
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
}`,Tg=`#define STANDARD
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
}`,wg=`#define STANDARD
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
}`,Ag=`#define TOON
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
}`,Eg=`#define TOON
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
}`,Rg=`uniform float size;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Pg=`uniform vec3 color;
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
}`,Lg=`uniform float rotation;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:em,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:sm,alphatest_fragment:rm,alphatest_pars_fragment:am,aomap_fragment:om,aomap_pars_fragment:lm,batching_pars_vertex:cm,batching_vertex:hm,begin_vertex:um,beginnormal_vertex:fm,bsdfs:dm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:vm,color_fragment:ym,color_pars_fragment:Mm,color_pars_vertex:Sm,color_vertex:bm,common:Tm,defaultnormal_vertex:wm,displacementmap_pars_vertex:Am,displacementmap_vertex:Em,emissivemap_fragment:Rm,emissivemap_pars_fragment:Cm,colorspace_fragment:Im,colorspace_pars_fragment:Pm,envmap_fragment:Lm,envmap_common_pars_fragment:Dm,envmap_pars_fragment:Nm,envmap_pars_vertex:Um,envmap_physical_pars_fragment:qm,envmap_vertex:Fm,fog_vertex:Om,fog_pars_vertex:Bm,fog_fragment:km,fog_pars_fragment:zm,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:Vm,lights_lambert_fragment:Hm,lights_lambert_pars_fragment:Wm,lights_pars_begin:Xm,lights_toon_fragment:Ym,lights_toon_pars_fragment:$m,lights_phong_fragment:Zm,lights_phong_pars_fragment:Jm,lights_physical_fragment:Km,lights_physical_pars_fragment:jm,lights_fragment_begin:Qm,lights_fragment_maps:t0,lights_fragment_end:e0,lightprobes_pars_fragment:n0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:r0,logdepthbuf_vertex:a0,map_fragment:o0,map_pars_fragment:l0,map_particle_fragment:c0,map_particle_pars_fragment:h0,metalnessmap_fragment:u0,metalnessmap_pars_fragment:f0,morphinstance_vertex:d0,morphcolor_vertex:p0,morphnormal_vertex:m0,morphtarget_pars_vertex:g0,morphtarget_vertex:x0,normal_fragment_begin:_0,normal_fragment_maps:v0,normal_pars_fragment:y0,normal_pars_vertex:M0,normal_vertex:S0,normalmap_pars_fragment:b0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:E0,opaque_fragment:R0,packing:C0,premultiplied_alpha_fragment:I0,project_vertex:P0,dithering_fragment:L0,dithering_pars_fragment:D0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:U0,shadowmap_pars_fragment:F0,shadowmap_pars_vertex:O0,shadowmap_vertex:B0,shadowmask_pars_fragment:k0,skinbase_vertex:z0,skinning_pars_vertex:G0,skinning_vertex:V0,skinnormal_vertex:H0,specularmap_fragment:W0,specularmap_pars_fragment:X0,tonemapping_fragment:q0,tonemapping_pars_fragment:Y0,transmission_fragment:$0,transmission_pars_fragment:Z0,uv_pars_fragment:J0,uv_pars_vertex:K0,uv_vertex:j0,worldpos_vertex:Q0,background_vert:tg,background_frag:eg,backgroundCube_vert:ng,backgroundCube_frag:ig,cube_vert:sg,cube_frag:rg,depth_vert:ag,depth_frag:og,distance_vert:lg,distance_frag:cg,equirect_vert:hg,equirect_frag:ug,linedashed_vert:fg,linedashed_frag:dg,meshbasic_vert:pg,meshbasic_frag:mg,meshlambert_vert:gg,meshlambert_frag:xg,meshmatcap_vert:_g,meshmatcap_frag:vg,meshnormal_vert:yg,meshnormal_frag:Mg,meshphong_vert:Sg,meshphong_frag:bg,meshphysical_vert:Tg,meshphysical_frag:wg,meshtoon_vert:Ag,meshtoon_frag:Eg,points_vert:Rg,points_frag:Cg,shadow_vert:Ig,shadow_frag:Pg,sprite_vert:Lg,sprite_frag:Dg},ha=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:es});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===is&&(e.minFilter=en),new Ys(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},bl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new ae(new on(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xi||t.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=If(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tl(i,t,e){return new ha(i,{minFilter:is,generateMipmaps:t,type:Wn,colorSpace:Er,depthBuffer:e})}function Qs(i,t,e){return new gn({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:We,blending:es,depthTest:!1,depthWrite:!1})}function If(i){return Qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pf(i){return Qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ng=256,Lf=256,Ug=512,ph=class{constructor(t){this._cubeMapGenerator=new bl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(vl(6/r),16),Ng),o=Math.min(2*a,Lf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Tl(a,!1,!1),n.texture.minFilter=en);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Fg());let p=this._blurMaterial.uniforms;return p.envMap.value=m.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(m.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xi||t.mapping===Ni?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(vl(s),Lf),Ug);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Fg(){return Qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var dt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},si={basic:{uniforms:Je([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Je([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new At(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Je([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Je([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Je([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new At(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Je([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Je([dt.points,dt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Je([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Je([dt.common,dt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Je([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Je([dt.sprite,dt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:Je([dt.common,dt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:Je([dt.lights,dt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};si.physical={uniforms:Je([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Ml={r:0,b:0,g:0},Og=new se,jf=new Bt;jf.set(-1,0,0,0,1,0,0,0,1);function Bg(i,t,e,n,s,r){let a=new At(0),o=s===!0?0:1,l,c,h=null,m=0,p=null,f=new WeakMap,x=null;function v(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){let u=A.mapping;(u===xi||u===Ni||u===ta||u===ea)&&E.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=d(E):A=t.get(A)}return A}function d(E){let A=E.background,u=f.get(E);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},f.set(E,u));let y=E.backgroundBlurriness;if(u.texture!==A||u.version!==A.pmremVersion||u.blurriness!==y){let I=A.image;if(!(I&&(A.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new ph(i)),u.renderTarget=x.fromTexture(A,y,u.renderTarget),u.texture!==A&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),A.addEventListener("dispose",u.onTextureDispose),u.texture=A),u.version=A.pmremVersion,u.blurriness=y}return u.renderTarget.texture}function g(E){let A=!1,u=v(E);u===null?w(a,o):u&&u.isColor&&(w(u,1),A=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,A){let u=v(A);u&&u.isCubeTexture?(c===void 0&&(c=new ae(new on(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:as(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(A.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jf),c.material.toneMapped=Qt.getTransfer(u.colorSpace)!==oe,(h!==u||m!==u.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=u,m=u.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new ae(new ln(2,2),new gn({name:"BackgroundMaterial",uniforms:as(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(u.colorSpace)!==oe,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||m!==u.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=u,m=u.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,A){E.getRGB(Ml,ih(i)),e.buffers.color.setClear(Ml.r,Ml.g,Ml.b,A,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(E,A=1){a.set(E),o=A,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,w(a,o)},render:g,addToRenderList:_,dispose:S}}function kg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(N,O,D,z,W){let J=!1,H=m(N,z,D,O);r!==H&&(r=H,c(r.object)),J=f(N,z,D,W),J&&x(N,z,D,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,S(N,O,D,z),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function m(N,O,D,z){let W=z.wireframe===!0,J=n[O.id];J===void 0&&(J={},n[O.id]=J);let H=N.isInstancedMesh===!0?N.id:0,j=J[H];j===void 0&&(j={},J[H]=j);let X=j[D.id];X===void 0&&(X={},j[D.id]=X);let Q=X[W];return Q===void 0&&(Q=p(l()),X[W]=Q),Q}function p(N){let O=[],D=[],z=[];for(let W=0;W<e;W++)O[W]=0,D[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:D,attributeDivisors:z,object:N,attributes:{},index:null}}function f(N,O,D,z){let W=r.attributes,J=O.attributes,H=0,j=D.getAttributes();for(let X in j)if(j[X].location>=0){let _t=W[X],vt=J[X];if(vt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(vt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(vt=N.instanceColor)),_t===void 0||_t.attribute!==vt||vt&&_t.data!==vt.data)return!0;H++}return r.attributesNum!==H||r.index!==z}function x(N,O,D,z){let W={},J=O.attributes,H=0,j=D.getAttributes();for(let X in j)if(j[X].location>=0){let _t=J[X];_t===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(_t=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(_t=N.instanceColor));let vt={};vt.attribute=_t,_t&&_t.data&&(vt.data=_t.data),W[X]=vt,H++}r.attributes=W,r.attributesNum=H,r.index=z}function v(){let N=r.newAttributes;for(let O=0,D=N.length;O<D;O++)N[O]=0}function d(N){g(N,0)}function g(N,O){let D=r.newAttributes,z=r.enabledAttributes,W=r.attributeDivisors;D[N]=1,z[N]===0&&(i.enableVertexAttribArray(N),z[N]=1),W[N]!==O&&(i.vertexAttribDivisor(N,O),W[N]=O)}function _(){let N=r.newAttributes,O=r.enabledAttributes;for(let D=0,z=O.length;D<z;D++)O[D]!==N[D]&&(i.disableVertexAttribArray(D),O[D]=0)}function w(N,O,D,z,W,J,H){H===!0?i.vertexAttribIPointer(N,O,D,W,J):i.vertexAttribPointer(N,O,D,z,W,J)}function S(N,O,D,z){v();let W=z.attributes,J=D.getAttributes(),H=O.defaultAttributeValues;for(let j in J){let X=J[j];if(X.location>=0){let Q=W[j];if(Q===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let _t=Q.normalized,vt=Q.itemSize,Zt=t.get(Q);if(Zt===void 0)continue;let Z=Zt.buffer,pt=Zt.type,Mt=Zt.bytesPerElement,Ct=pt===i.INT||pt===i.UNSIGNED_INT||Q.gpuType===Uo;if(Q.isInterleavedBufferAttribute){let mt=Q.data,Vt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Ce=Q.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Lt=0;Lt<X.locationSize;Lt++)g(X.location+Lt,mt.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Lt=0;Lt<X.locationSize;Lt++)d(X.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Lt=0;Lt<X.locationSize;Lt++)w(X.location+Lt,vt/X.locationSize,pt,_t,Vt*Mt,(Ce+vt/X.locationSize*Lt)*Mt,Ct)}else{if(Q.isInstancedBufferAttribute){for(let mt=0;mt<X.locationSize;mt++)g(X.location+mt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<X.locationSize;mt++)d(X.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let mt=0;mt<X.locationSize;mt++)w(X.location+mt,vt/X.locationSize,pt,_t,vt*Mt,vt/X.locationSize*mt*Mt,Ct)}}else if(H!==void 0){let _t=H[j];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(X.location,_t);break;case 3:i.vertexAttrib3fv(X.location,_t);break;case 4:i.vertexAttrib4fv(X.location,_t);break;default:i.vertexAttrib1fv(X.location,_t)}}}}_()}function E(){I();for(let N in n){let O=n[N];for(let D in O){let z=O[D];for(let W in z){let J=z[W];for(let H in J)h(J[H].object),delete J[H];delete z[W]}}delete n[N]}}function A(N){if(n[N.id]===void 0)return;let O=n[N.id];for(let D in O){let z=O[D];for(let W in z){let J=z[W];for(let H in J)h(J[H].object),delete J[H];delete z[W]}}delete n[N.id]}function u(N){for(let O in n){let D=n[O];for(let z in D){let W=D[z];if(W[N.id]===void 0)continue;let J=W[N.id];for(let H in J)h(J[H].object),delete J[H];delete W[N.id]}}}function y(N){for(let O in n){let D=n[O],z=N.isInstancedMesh===!0?N.id:0,W=D[z];if(W!==void 0){for(let J in W){let H=W[J];for(let j in H)h(H[j].object),delete H[j];delete W[J]}delete D[z],Object.keys(D).length===0&&delete n[O]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:u,initAttributes:v,enableAttribute:d,disableUnusedAttributes:_}}function zg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Gg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==Xn&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let y=u===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==hn&&u!==rn&&!y&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:S,maxSamples:E,samples:A}}function Vg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new zn,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let f=m.length!==0||p||n!==0||s;return s=p,n=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){e=h(m,p,0)},this.setState=function(m,p,f){let x=m.clippingPlanes,v=m.clipIntersection,d=m.clipShadows,g=i.get(m);if(!s||x===null||x.length===0||r&&!d)r?h(null):c();else{let _=r?0:n,w=_*4,S=g.clippingState||null;l.value=S,S=h(x,p,w,f);for(let E=0;E!==w;++E)S[E]=e[E];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,p,f,x){let v=m!==null?m.length:0,d=null;if(v!==0){if(d=l.value,x!==!0||d===null){let g=f+v*4,_=p.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<g)&&(d=new Float32Array(g));for(let w=0,S=f;w!==v;++w,S+=4)a.copy(m[w]).applyMatrix4(_,o),a.normal.toArray(d,S),d[S+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}var Df=256,Hg=3,Wg=20,Qf=256,td=16,Xg=3,qg=new U,Yg=new At,js=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=qg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Yg));let d=new Ys(n,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=m,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=x,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Df,vl(t))}_fromTexture(t,e){t.mapping===xi||t.mapping===Ni?this._setSize(t.image.length===0?Df:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Tl(t,!1,!1),n=Math.log2(t)-Hg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$g(),this._integrationMaterial=Zg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/td);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Xg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Qf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function $g(){return Qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qf}u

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
	`)}function Zg(){return Qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:td}},`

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
	`)}function Jg(){return Qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wg}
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
	`)}function Kg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?a(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===ta||f===ea)if(t.has(p)){let x=t.get(p).texture;return o(x,p.mapping)}else{let x=p.image;if(x&&x.height>0){let v=new ha(x.height);return v.fromEquirectangularTexture(i,p),t.set(p,v),p.addEventListener("dispose",c),o(v.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,x=f===ta||f===ea,v=f===xi||f===Ni;if(x||v){let d=e.get(p),g=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return n===null&&(n=new js(i)),d=x?n.fromEquirectangular(p,d):n.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),d.texture;if(d!==void 0)return d.texture;{let _=p.image;return x&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new js(i)),d=x?n.fromEquirectangular(p):n.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),p.addEventListener("dispose",h),d.texture):null}}}return p}function o(p,f){return f===ta?p.mapping=xi:f===ea&&(p.mapping=Ni),p}function l(p){let f=0,x=6;for(let v=0;v<x;v++)p[v]!==void 0&&f++;return f===x}function c(p){let f=p.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function jg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&An("WebGLRenderer: "+n+" extension not supported."),s}}}function Qg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let d in x.attributes)t.remove(x.attributes[d]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let v=r.get(x);v&&(t.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(x){let v=x.attributes;for(let d in v)t.update(v[d],i.ARRAY_BUFFER)}function m(x){let v=x.index,d=x.attributes.position,g=0;if(d===void 0)return;let _=v!==null?v.count:d.count-1,w=d.count>=65535?Gs:zs,S=new w(Math.ceil(_/3)*6,1),E=S.array;if(v!==null){let u=v.array;g=v.version;for(let y=0,I=0;y<_;y+=3){let R=u[y+0],N=u[y+1],O=u[y+2];E[I++]=R,E[I++]=N,E[I++]=N,E[I++]=O,E[I++]=O,E[I++]=R}}else{g=d.version;for(let u=0,y=0;u<_;u+=3){let I=u+0,R=u+1,N=u+2;E[y++]=I,E[y++]=R,E[y++]=R,E[y++]=N,E[y++]=N,E[y++]=I}}S.version=g;let A=r.get(x);A&&t.remove(A),r.set(x,S)}function p(x){let v=r.get(x);if(v){let d=x.index;d!==null&&v.version<d.version&&m(x)}else m(x);return r.get(x)}function f(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function tx(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,p){i.drawElements(n,p,r,m*a),e.update(p,n,1)}function c(m,p,f){f!==0&&(i.drawElementsInstanced(n,p,r,m*a,f),e.update(p,n,f))}function h(m,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,m,0,f);let v=0;for(let d=0;d<f;d++)v+=p[d];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ex(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function nx(i,t,e){let n=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==m){let I=function(){u.dispose(),n.delete(o),o.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;f===!0&&(w=1),x===!0&&(w=2),v===!0&&(w=3);let S=o.attributes.position.count*w,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let A=new Float32Array(S*E*4*m),u=new Pr(A,S,E,m);u.type=rn,u.needsUpdate=!0;let y=w*4;for(let R=0;R<m;R++){let N=d[R],O=g[R],D=_[R],z=S*E*4*R;for(let W=0;W<N.count;W++){let J=W*y;f===!0&&(s.fromBufferAttribute(N,W),A[z+J+0]=s.x,A[z+J+1]=s.y,A[z+J+2]=s.z,A[z+J+3]=0),x===!0&&(s.fromBufferAttribute(O,W),A[z+J+4]=s.x,A[z+J+5]=s.y,A[z+J+6]=s.z,A[z+J+7]=0),v===!0&&(s.fromBufferAttribute(D,W),A[z+J+8]=s.x,A[z+J+9]=s.y,A[z+J+10]=s.z,A[z+J+11]=D.itemSize===4?s.w:1)}}p={count:m,texture:u,size:new Et(S,E)},n.set(o,p),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function ix(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,p=t.get(c,m);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var sx={[Bc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[Gc]:"ACES_FILMIC_TONE_MAPPING",[Hc]:"AGX_TONE_MAPPING",[Qr]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function rx(i,t,e,n,s,r){let a=new pn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ue;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let m=new _o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ae(h,m),f=new Kr(-1,1,1,-1,0,1),x=null,v=null,d=!1,g,_=null,w=[],S=!1,E=performance.now();this.setSize=function(A,u){a.setSize(A,u),o!==null&&o.setSize(A,u),l!==null&&l.setSize(A,u);for(let y=0;y<w.length;y++){let I=w[y];I.setSize&&I.setSize(A,u)}},this.setEffects=function(A){w=A,S=w.length>0&&w[0].isRenderPass===!0;let u=a.width,y=a.height;w.length>0&&o===null&&(o=new pn(u,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new pn(u,y,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new gi(u,y),r===!0&&(c.format=ni,c.type=ss)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<w.length;R++){let N=w[R];N.setSize&&N.setSize(u,y),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(A,u){if(d||A.toneMapping===ei&&w.length===0)return!1;if(_=u,u!==null){let y=u.width,I=u.height;(a.width!==y||a.height!==I)&&this.setSize(y,I)}return S===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=ei,!0},this.hasRenderPass=function(){return S},this.end=function(A){A.toneMapping=g,d=!0;let u=performance.now(),y=(u-E)/1e3;E=u;let I=a,R=o;for(let N=0;N<w.length;N++){let O=w[N];O.enabled!==!1&&(O.render(A,R,I,y),O.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(x!==A.outputColorSpace||v!==A.toneMapping){x=A.outputColorSpace,v=A.toneMapping,m.defines={},Qt.getTransfer(x)===oe&&(m.defines.SRGB_TRANSFER="");let N=sx[v];N&&(m.defines[N]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=I.texture,A.setRenderTarget(_),A.render(p,f),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var ed=new nn,nd=new gi(1,1),id=new Br(1),sd=new Pr,rd=new mo,ad=new Or,Nf=[],Uf=[],Ff=new Float32Array(16),Of=new Float32Array(9),Bf=new Float32Array(4);function tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nf[s];if(r===void 0&&(r=new Float32Array(s),Nf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Al(i,t){let e=Uf[t];e===void 0&&(e=new Int32Array(t),Uf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ax(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Bf.set(n),i.uniformMatrix2fv(this.addr,!1,Bf),Oe(e,n)}}function ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Of.set(n),i.uniformMatrix3fv(this.addr,!1,Of),Oe(e,n)}}function fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Ff.set(n),i.uniformMatrix4fv(this.addr,!1,Ff),Oe(e,n)}}function dx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function El(i){return i.version===0&&(i.compareFunction=th,i.needsUpdate=!0),i}function Mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=El(nd):r=ed,e.setTexture2D(t||r,s)}function Sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rd,s)}function bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=El(id):r=ad,e.setTextureCube(t||r,s)}function Tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sd,s)}function wx(i){switch(i){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return fx;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return _x;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Tx}}function Ax(i,t){i.uniform1fv(this.addr,t)}function Ex(i,t){let e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function Rx(i,t){let e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function Cx(i,t){let e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ix(i,t){let e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Px(i,t){let e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Lx(i,t){let e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dx(i,t){i.uniform1iv(this.addr,t)}function Nx(i,t){i.uniform2iv(this.addr,t)}function Ux(i,t){i.uniform3iv(this.addr,t)}function Fx(i,t){i.uniform4iv(this.addr,t)}function Ox(i,t){i.uniform1uiv(this.addr,t)}function Bx(i,t){i.uniform2uiv(this.addr,t)}function kx(i,t){i.uniform3uiv(this.addr,t)}function zx(i,t){i.uniform4uiv(this.addr,t)}function Gx(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=El(nd):a=ed;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Vx(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||rd,r[a])}function Hx(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=El(id):a=ad;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Wx(i,t,e){let n=this.cache,s=t.length,r=Al(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||sd,r[a])}function Xx(i){switch(i){case 5126:return Ax;case 35664:return Ex;case 35665:return Rx;case 35666:return Cx;case 35674:return Ix;case 35675:return Px;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return kx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Wx}}var mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wx(e.type)}},gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xx(e.type)}},xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},fh=/(\w+)(\])?(\[|\.)?/g;function kf(i,t){i.seq.push(t),i.map[t.id]=t}function qx(i,t,e){let n=i.name,s=n.length;for(fh.lastIndex=0;;){let r=fh.exec(n),a=fh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){kf(e,c===void 0?new mh(o,i,t):new gh(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new xh(o),kf(e,m)),e=m}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);qx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Yx=37297,$x=0;function Zx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Gf=new Bt;function Jx(i){Qt._getMatrix(Gf,Qt.workingColorSpace,i);let t=`mat3( ${Gf.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case Rr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Zx(i.getShaderSource(t),o)}else return r}function Kx(i,t){let e=Jx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jx={[Bc]:"Linear",[kc]:"Reinhard",[zc]:"Cineon",[Gc]:"ACESFilmic",[Hc]:"AgX",[Qr]:"Neutral",[Vc]:"Custom"};function Qx(i,t){let e=jx[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sl=new U;function t_(){Qt.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),t=Sl.y.toFixed(4),e=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function n_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function i_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ca(i){return i!==""}function Hf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Wf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(i){return i.replace(s_,r_)}function r_(i,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _h(e)}var a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xf(i){return i.replace(a_,o_)}function o_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var l_={[ts]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function c_(i){return l_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h_={[Ni]:"ENVMAP_MODE_REFRACTION"};function u_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":h_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f_={[Oc]:"ENVMAP_BLENDING_MULTIPLY",[lf]:"ENVMAP_BLENDING_MIX",[cf]:"ENVMAP_BLENDING_ADD"};function d_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":f_[i.combine]||"ENVMAP_BLENDING_NONE"}function p_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=c_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=u_(e),m=d_(e),p=e_(e),f=n_(r),x=s.createProgram(),v,d,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ca).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ca).join(`
`),d.length>0&&(d+=`
`)):(v=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),d=[qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ei?"#define TONE_MAPPING":"",e.toneMapping!==ei?Xt.tonemapping_pars_fragment:"",e.toneMapping!==ei?Qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Kx("linearToOutputTexel",e.outputColorSpace),t_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),a=_h(a),a=Hf(a,e),a=Wf(a,e),o=_h(o),o=Hf(o,e),o=Wf(o,e),a=Xf(a),o=Xf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=g+v+a,w=g+d+o,S=zf(s,s.VERTEX_SHADER,_),E=zf(s,s.FRAGMENT_SHADER,w);s.attachShader(x,S),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(E)||"",z=N.trim(),W=O.trim(),J=D.trim(),H=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,E);else{let X=Vf(s,S,"vertex"),Q=Vf(s,E,"fragment");Pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+X+`
`+Q)}else z!==""?Ft("WebGLProgram: Program Info Log:",z):(W===""||J==="")&&(j=!1);j&&(R.diagnostics={runnable:H,programLog:z,vertexShader:{log:W,prefix:v},fragmentShader:{log:J,prefix:d}})}s.deleteShader(S),s.deleteShader(E),u=new Ks(s,x),y=i_(s,x)}let u;this.getUniforms=function(){return u===void 0&&A(this),u};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,Yx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$x++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=E,this}var m_=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yh(t),e.set(t,n)),n}},yh=class{constructor(t){this.id=m_++,this.code=t,this.usedTimes=0}};function g_(i){return i===Ui||i===aa||i===oa}function x_(i,t,e,n,s,r){let a=new Lr,o=new vh,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(u){return l.add(u),u===0?"uv":`uv${u}`}function x(u,y,I,R,N,O){let D=R.fog,z=N.geometry,W=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?R.environment:null,J=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,H=t.get(u.envMap||W,J),j=p[u.type],X=n.precision;u.precision!==null&&(X=n.getMaxPrecision(u.precision),X!==u.precision&&Ft("WebGLProgram.getParameters:",u.precision,"not supported, using",X,"instead."));let Q=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,_t=Q!==void 0?Q.length:0,vt=0;z.morphAttributes.position!==void 0&&(vt=1),z.morphAttributes.normal!==void 0&&(vt=2),z.morphAttributes.color!==void 0&&(vt=3);let Zt,Z,pt,Mt;if(j){let ft=si[j];Zt=ft.vertexShader,Z=ft.fragmentShader}else{Zt=u.vertexShader,Z=u.fragmentShader;let ft=o.getVertexShaderStage(u),Wt=o.getFragmentShaderStage(u);o.update(u,ft,Wt),pt=ft.id,Mt=Wt.id}let Ct=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Vt=N.isInstancedMesh===!0,Ce=N.isBatchedMesh===!0,Lt=!!u.map,le=!!u.matcap,xe=!!H,Kt=xe&&H.isPMREMTexture===!0,Ge=!!u.aoMap,we=!!u.lightMap,vn=!!u.bumpMap&&u.wireframe===!1,_e=!!u.normalMap,In=!!u.displacementMap,Ve=!!u.emissiveMap,un=!!u.metalnessMap,yn=!!u.roughnessMap,Mn=u.anisotropy>0,F=u.clearcoat>0,Sn=u.diffuseRoughness>0,ve=u.dispersion>0,ye=u.retroreflectivity>0,at=u.iridescence>0,De=u.sheen>0,Dt=u.transmission>0,kt=Mn&&!!u.anisotropyMap,C=F&&!!u.clearcoatMap,b=F&&!!u.clearcoatNormalMap,B=F&&!!u.clearcoatRoughnessMap,tt=Sn&&!!u.diffuseRoughnessMap,K=at&&!!u.iridescenceMap,st=at&&!!u.iridescenceThicknessMap,ot=De&&!!u.sheenColorMap,Y=De&&!!u.sheenRoughnessMap,$=!!u.specularMap,rt=!!u.specularColorMap,yt=!!u.specularIntensityMap,P=Dt&&!!u.transmissionMap,q=Dt&&!!u.thicknessMap,et=!!u.gradientMap,it=!!u.alphaMap,ht=u.alphaTest>0,ut=!!u.alphaHash,Nt=!!u.extensions,nt=ei;u.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Ht=Kt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,wt={shaderID:j,shaderType:u.type,shaderName:u.name,vertexShader:Zt,fragmentShader:Z,defines:u.defines,customVertexShaderID:pt,customFragmentShaderID:Mt,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:X,batching:Ce,batchingColor:Ce&&N._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&N.instanceColor!==null,instancingMorph:Vt&&N.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Lt,matcap:le,envMap:xe,envMapMode:xe&&H.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?Ht.length-1:null,envMapSize:Kt?Ht[0].width:null,aoMap:Ge,lightMap:we,bumpMap:vn,normalMap:_e,displacementMap:In,emissiveMap:Ve,normalMapObjectSpace:_e&&u.normalMapType===ff,normalMapTangentSpace:_e&&u.normalMapType===_l,packedNormalMap:_e&&u.normalMapType===_l&&g_(u.normalMap.format),metalnessMap:un,roughnessMap:yn,anisotropy:Mn,anisotropyMap:kt,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:Sn,diffuseRoughnessMap:tt,dispersion:ve,retroreflection:ye,iridescence:at,iridescenceMap:K,iridescenceThicknessMap:st,sheen:De,sheenColorMap:ot,sheenRoughnessMap:Y,specularMap:$,specularColorMap:rt,specularIntensityMap:yt,transmission:Dt,transmissionMap:P,thicknessMap:q,gradientMap:et,opaque:u.transparent===!1&&u.blending===Zs&&u.alphaToCoverage===!1,alphaMap:it,alphaTest:ht,alphaHash:ut,combine:u.combine,mapUv:Lt&&f(u.map.channel),aoMapUv:Ge&&f(u.aoMap.channel),lightMapUv:we&&f(u.lightMap.channel),bumpMapUv:vn&&f(u.bumpMap.channel),normalMapUv:_e&&f(u.normalMap.channel),displacementMapUv:In&&f(u.displacementMap.channel),emissiveMapUv:Ve&&f(u.emissiveMap.channel),metalnessMapUv:un&&f(u.metalnessMap.channel),roughnessMapUv:yn&&f(u.roughnessMap.channel),anisotropyMapUv:kt&&f(u.anisotropyMap.channel),clearcoatMapUv:C&&f(u.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&f(u.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(u.iridescenceMap.channel),iridescenceThicknessMapUv:st&&f(u.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&f(u.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(u.sheenRoughnessMap.channel),specularMapUv:$&&f(u.specularMap.channel),specularColorMapUv:rt&&f(u.specularColorMap.channel),specularIntensityMapUv:yt&&f(u.specularIntensityMap.channel),transmissionMapUv:P&&f(u.transmissionMap.channel),thicknessMapUv:q&&f(u.thicknessMap.channel),alphaMapUv:it&&f(u.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(_e||Mn),vertexNormals:!!z.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Lt||it),fog:!!D,useFog:u.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||z.attributes.normal===void 0&&_e===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:mt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:vt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Lt&&u.map.isVideoTexture===!0&&Qt.getTransfer(u.map.colorSpace)===oe,decodeVideoTextureEmissive:Ve&&u.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(u.emissiveMap.colorSpace)===oe,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===En,flipSided:u.side===We,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Nt&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&u.extensions.multiDraw===!0||Ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function v(u){let y=[];if(u.shaderID?y.push(u.shaderID):(y.push(u.customVertexShaderID),y.push(u.customFragmentShaderID)),u.defines!==void 0)for(let I in u.defines)y.push(I),y.push(u.defines[I]);return u.isRawShaderMaterial===!1&&(d(y,u),g(y,u)),y.push(u.customProgramCacheKey),y.join()}function d(u,y){u.push(y.precision),u.push(y.outputColorSpace),u.push(y.envMapMode),u.push(y.envMapPMREM),u.push(y.envMapMaxLod),u.push(y.envMapSize),u.push(y.mapUv),u.push(y.alphaMapUv),u.push(y.lightMapUv),u.push(y.aoMapUv),u.push(y.bumpMapUv),u.push(y.normalMapUv),u.push(y.displacementMapUv),u.push(y.emissiveMapUv),u.push(y.metalnessMapUv),u.push(y.roughnessMapUv),u.push(y.anisotropyMapUv),u.push(y.clearcoatMapUv),u.push(y.clearcoatNormalMapUv),u.push(y.clearcoatRoughnessMapUv),u.push(y.diffuseRoughnessMapUv),u.push(y.iridescenceMapUv),u.push(y.iridescenceThicknessMapUv),u.push(y.sheenColorMapUv),u.push(y.sheenRoughnessMapUv),u.push(y.specularMapUv),u.push(y.specularColorMapUv),u.push(y.specularIntensityMapUv),u.push(y.transmissionMapUv),u.push(y.thicknessMapUv),u.push(y.combine),u.push(y.fogExp2),u.push(y.sizeAttenuation),u.push(y.morphTargetsCount),u.push(y.numSunLights),u.push(y.numDirLights),u.push(y.numPointLights),u.push(y.numSpotLights),u.push(y.numSpotLightMaps),u.push(y.numHemiLights),u.push(y.numRectAreaLights),u.push(y.numSunLightShadows),u.push(y.numDirLightShadows),u.push(y.numPointLightShadows),u.push(y.numSpotLightShadows),u.push(y.numSpotLightShadowsWithMaps),u.push(y.numLightProbeGrids),u.push(y.shadowMapType),u.push(y.toneMapping),u.push(y.numClippingPlanes),u.push(y.numClipIntersection),u.push(y.depthPacking)}function g(u,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function _(u){let y=p[u.type],I;if(y){let R=si[y];I=Ef.clone(R.uniforms)}else I=u.uniforms;return I}function w(u,y){let I=h.get(y);return I!==void 0?++I.usedTimes:(I=new p_(i,y,u,s),c.push(I),h.set(y,I)),I}function S(u){if(--u.usedTimes===0){let y=c.indexOf(u);c[y]=c[c.length-1],c.pop(),h.delete(u.cacheKey),u.destroy()}}function E(u){o.remove(u)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:A}}function __(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function v_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Yf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $f(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function o(p,f,x,v,d,g){let _=i[t];return _===void 0?(_={id:p.id,object:p,geometry:f,material:x,materialVariant:a(p),groupOrder:v,renderOrder:p.renderOrder,z:d,group:g},i[t]=_):(_.id=p.id,_.object=p,_.geometry=f,_.material=x,_.materialVariant=a(p),_.groupOrder=v,_.renderOrder=p.renderOrder,_.z=d,_.group=g),t++,_}function l(p,f,x,v,d,g,_){_.reversedDepth===!0&&(d=-d);let w=o(p,f,x,v,d,g);x.transmission>0?n.push(w):x.transparent===!0?s.push(w):e.push(w)}function c(p,f,x,v,d,g){let _=o(p,f,x,v,d,g);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):e.unshift(_)}function h(p,f){e.length>1&&e.sort(p||v_),n.length>1&&n.sort(f||Yf),s.length>1&&s.sort(f||Yf)}function m(){for(let p=t,f=i.length;p<f;p++){let x=i[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function y_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new $f,i.set(n,[a])):s>=r.length?(a=new $f,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function M_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new At};break;case"SpotLight":e={position:new U,direction:new U,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function S_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var b_=0;function T_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w_(i){let t=new M_,e=S_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new se,a=new se;function o(c){let h=0,m=0,p=0,f=0,x=0,v=0,d=0,g=0,_=0,w=0,S=0,E=0,A=0,u=0,y=0,I=0;c.sort(T_);for(let N=0,O=c.length;N<O;N++){let D=c[N],z=D.color,W=D.intensity,J=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ui?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*W,m+=z.g*W,p+=z.b*W;else if(D.isSunLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,Q=e.get(D);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[x]=Q,n.sunShadowMap[x]=H;let _t=X.getViewportCount();for(let vt=0;vt<_t;vt++)n.sunShadowMatrix[v+vt]=X.getMatrix(vt),n.sunShadowCascade[v+vt]=X._cascadeData[vt];v+=_t,x++}n.sun[f]=j,f++}else if(D.isDirectionalLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,Q=e.get(D);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.directionalShadow[d]=Q,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=D.shadow.matrix,E++}n.directional[d]=j,d++}else if(D.isSpotLight){let j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(z).multiplyScalar(W),j.distance=J,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[_]=j;let X=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,X.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[_]=X.matrix,D.castShadow){let Q=e.get(D);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=H,u++}_++}else if(D.isRectAreaLight){let j=t.get(D);j.color.copy(z).multiplyScalar(W),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=j,w++}else if(D.isPointLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let X=D.shadow,Q=e.get(D);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=D.shadow.matrix,A++}n.point[g]=j,g++}else if(D.isHemisphereLight){let j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(W),j.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[S]=j,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=p;let R=n.hash;(R.sunLength!==f||R.directionalLength!==d||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==w||R.hemiLength!==S||R.numSunShadows!==x||R.numDirectionalShadows!==E||R.numPointShadows!==A||R.numSpotShadows!==u||R.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=d,n.spot.length=_,n.rectArea.length=w,n.point.length=g,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+y-I,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=d,R.pointLength=g,R.spotLength=_,R.rectAreaLength=w,R.hemiLength=S,R.numSunShadows=x,R.numDirectionalShadows=E,R.numPointShadows=A,R.numSpotShadows=u,R.numSpotMaps=y,n.version=b_++)}function l(c,h){let m=0,p=0,f=0,x=0,v=0,d=0,g=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let S=c[_];if(S.isSunLight){let E=n.sun[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),m++}else if(S.isDirectionalLight){let E=n.directional[p];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(S.isSpotLight){let E=n.spot[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),x++}else if(S.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let E=n.hemi[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),d++}}}return{setup:o,setupView:l,state:n}}function Zf(i){let t=new w_(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,p)=>m.priority-p.priority||m.id-p.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function A_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Zf(i),t.set(s,[o])):r>=a.length?(o=new Zf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var E_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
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
}`,C_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],I_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Jf=new se,la=new U,dh=new U;function P_(i,t,e){let n=new Ci,s=new Et,r=new Et,a=new de,o=new vo,l=new yo,c={},h=e.maxTextureSize,m={[Di]:We,[We]:Di,[En]:En},p=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:E_,fragmentShader:R_}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ue;x.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ae(x,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let g=this.type;this.render=function(A,u,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;this.type===Vu&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ts);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(es),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let D=g!==this.type;D&&u.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(W=>W.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,W=A.length;z<W;z++){let J=A[z],H=J.shadow;if(H===void 0){Ft("WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let j=H.getFrameExtents();s.multiply(j),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,H.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===$s){if(J.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new pn(s.x,s.y,{format:Ui,type:Wn,minFilter:en,magFilter:en,generateMipmaps:!1}),H.map.texture.name=J.name+".shadowMap",H.map.depthTexture=new gi(s.x,s.y,rn),H.map.depthTexture.name=J.name+".shadowMapDepth",H.map.depthTexture.format=jn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Te,H.map.depthTexture.magFilter=Te}else J.isPointLight?(H.map=new ha(s.x),H.map.depthTexture=new Br(s.x,Hn)):(H.map=new pn(s.x,s.y),H.map.depthTexture=new gi(s.x,s.y,Hn)),H.map.depthTexture.name=J.name+".shadowMap",H.map.depthTexture.format=jn,this.type===ts?(H.map.depthTexture.compareFunction=X?Qc:jc,H.map.depthTexture.minFilter=en,H.map.depthTexture.magFilter=en):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Te,H.map.depthTexture.magFilter=Te);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();J.isPointLight!==!0&&H.updateMatrices(J,y);let _t=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let vt=0;vt<Q;vt++){let Zt=H.getCamera(vt);if(J.isPointLight){let Z=H.camera,pt=H.matrix,Mt=J.distance||Z.far;Mt!==Z.far&&(Z.far=Mt,Z.updateProjectionMatrix()),la.setFromMatrixPosition(J.matrixWorld),Z.position.copy(la),dh.copy(Z.position),dh.add(C_[vt]),Z.up.copy(I_[vt]),Z.lookAt(dh),Z.updateMatrixWorld(),pt.makeTranslation(-la.x,-la.y,-la.z),Jf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Jf,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(H.map),i.clear());let Z=H.getViewport(vt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(a)}n=H.getFrustum(vt),S(u,y,Zt,J,_t,this.type)}H.isPointLightShadow!==!0&&this.type===$s&&_(H,y),H.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(I,R,N)};function _(A,u){let y=t.update(v);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new pn(s.x,s.y,{format:Ui,type:Wn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),p.uniforms.shadow_pass.value=A.map.depthTexture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(u,null,y,p,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(u,null,y,f,v,null)}function w(A,u,y,I){let R=null,N=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)R=N;else if(R=y.isPointLight===!0?l:o,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let O=R.uuid,D=u.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let W=z[D];W===void 0&&(W=R.clone(),z[D]=W,u.addEventListener("dispose",E)),R=W}if(R.visible=u.visible,R.wireframe=u.wireframe,I===$s?R.side=u.shadowSide!==null?u.shadowSide:u.side:R.side=u.shadowSide!==null?u.shadowSide:m[u.side],R.alphaMap=u.alphaMap,R.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,R.map=u.map,R.clipShadows=u.clipShadows,R.clippingPlanes=u.clippingPlanes,R.clipIntersection=u.clipIntersection,R.displacementMap=u.displacementMap,R.displacementScale=u.displacementScale,R.displacementBias=u.displacementBias,R.wireframeLinewidth=u.wireframeLinewidth,R.linewidth=u.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=y}return R}function S(A,u,y,I,R,N){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===$s)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let z=t.update(A),W=A.material;if(Array.isArray(W)){let J=z.groups;for(let H=0,j=J.length;H<j;H++){let X=J[H],Q=W[X.materialIndex];if(Q&&Q.visible){let _t=w(A,Q,I,N);A.onBeforeShadow(i,A,u,y,z,_t,X),i.renderBufferDirect(y,null,z,_t,A,X),A.onAfterShadow(i,A,u,y,z,_t,X)}}}else if(W.visible){let J=w(A,W,I,N);A.onBeforeShadow(i,A,u,y,z,J,null),i.renderBufferDirect(y,null,z,J,A,null),A.onAfterShadow(i,A,u,y,z,J,null)}}let D=A.children;for(let z=0,W=D.length;z<W;z++)S(D[z],u,y,I,R,N)}function E(A){A.target.removeEventListener("dispose",E);for(let y in c){let I=c[y],R=A.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function L_(i,t){function e(){let P=!1,q=new de,et=null,it=new de(0,0,0,0);return{setMask:function(ht){et!==ht&&!P&&(i.colorMask(ht,ht,ht,ht),et=ht)},setLocked:function(ht){P=ht},setClear:function(ht,ut,Nt,nt,Ht){Ht===!0&&(ht*=nt,ut*=nt,Nt*=nt),q.set(ht,ut,Nt,nt),it.equals(q)===!1&&(i.clearColor(ht,ut,Nt,nt),it.copy(q))},reset:function(){P=!1,et=null,it.set(-1,0,0,0)}}}function n(){let P=!1,q=!1,et=null,it=null,ht=null;return{setReversed:function(ut){if(q!==ut){let Nt=t.get("EXT_clip_control");ut?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),q=ut;let nt=ht;ht=null,this.setClear(nt)}},getReversed:function(){return q},setTest:function(ut){ut?mt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(ut){et!==ut&&!P&&(i.depthMask(ut),et=ut)},setFunc:function(ut){if(q&&(ut=Sf[ut]),it!==ut){switch(ut){case no:i.depthFunc(i.NEVER);break;case io:i.depthFunc(i.ALWAYS);break;case so:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case ro:i.depthFunc(i.EQUAL);break;case ao:i.depthFunc(i.GEQUAL);break;case oo:i.depthFunc(i.GREATER);break;case lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=ut}},setLocked:function(ut){P=ut},setClear:function(ut){ht!==ut&&(ht=ut,q&&(ut=1-ut),i.clearDepth(ut))},reset:function(){P=!1,et=null,it=null,ht=null,q=!1}}}function s(){let P=!1,q=null,et=null,it=null,ht=null,ut=null,Nt=null,nt=null,Ht=null;return{setTest:function(wt){P||(wt?mt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(wt){q!==wt&&!P&&(i.stencilMask(wt),q=wt)},setFunc:function(wt,ft,Wt){(et!==wt||it!==ft||ht!==Wt)&&(i.stencilFunc(wt,ft,Wt),et=wt,it=ft,ht=Wt)},setOp:function(wt,ft,Wt){(ut!==wt||Nt!==ft||nt!==Wt)&&(i.stencilOp(wt,ft,Wt),ut=wt,Nt=ft,nt=Wt)},setLocked:function(wt){P=wt},setClear:function(wt){Ht!==wt&&(i.clearStencil(wt),Ht=wt)},reset:function(){P=!1,q=null,et=null,it=null,ht=null,ut=null,Nt=null,nt=null,Ht=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},m={},p={},f=new WeakMap,x=[],v=null,d=!1,g=null,_=null,w=null,S=null,E=null,A=null,u=null,y=new At(0,0,0),I=0,R=!1,N=null,O=null,D=null,z=null,W=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=j>=2);let Q=null,_t={},vt=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),Z=new de().fromArray(vt),pt=new de().fromArray(Zt);function Mt(P,q,et,it){let ht=new Uint8Array(4),ut=i.createTexture();i.bindTexture(P,ut),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<et;Nt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(q+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ut}let Ct={};Ct[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(Ls),_e(!1),In(Pc),mt(i.CULL_FACE),we(es);function mt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Vt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ce(P,q){return P===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===q&&p[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),p[i.DRAW_FRAMEBUFFER]=q,p[i.READ_FRAMEBUFFER]=q,!0):p[P]===q?!1:(i.bindFramebuffer(P,q),p[P]=q,!0)}function Lt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),p[P]||null}function le(P,q){let et=x,it=!1;if(P){et=f.get(q),et===void 0&&(et=[],f.set(q,et));let ht=P.textures;if(et.length!==ht.length||et[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Nt=ht.length;ut<Nt;ut++)et[ut]=i.COLOR_ATTACHMENT0+ut;et.length=ht.length,it=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,it=!0);it&&i.drawBuffers(et)}function xe(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let Kt={[ns]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};Kt[qu]=i.MIN,Kt[Yu]=i.MAX;let Ge={[$u]:i.ZERO,[Zu]:i.ONE,[Ju]:i.SRC_COLOR,[Uc]:i.SRC_ALPHA,[nf]:i.SRC_ALPHA_SATURATE,[tf]:i.DST_COLOR,[ju]:i.DST_ALPHA,[Ku]:i.ONE_MINUS_SRC_COLOR,[Fc]:i.ONE_MINUS_SRC_ALPHA,[ef]:i.ONE_MINUS_DST_COLOR,[Qu]:i.ONE_MINUS_DST_ALPHA,[sf]:i.CONSTANT_COLOR,[rf]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[of]:i.ONE_MINUS_CONSTANT_ALPHA};function we(P,q,et,it,ht,ut,Nt,nt,Ht,wt){if(P===es){d===!0&&(Vt(i.BLEND),d=!1);return}if(d===!1&&(mt(i.BLEND),d=!0),P!==Hu){if(P!==g||wt!==R){if((_!==ns||E!==ns)&&(i.blendEquation(i.FUNC_ADD),_=ns,E=ns),wt)switch(P){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFunc(i.ONE,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pt("WebGLState: Invalid blending: ",P);break}else switch(P){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dc:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",P);break}w=null,S=null,A=null,u=null,y.set(0,0,0),I=0,g=P,R=wt}return}ht=ht||q,ut=ut||et,Nt=Nt||it,(q!==_||ht!==E)&&(i.blendEquationSeparate(Kt[q],Kt[ht]),_=q,E=ht),(et!==w||it!==S||ut!==A||Nt!==u)&&(i.blendFuncSeparate(Ge[et],Ge[it],Ge[ut],Ge[Nt]),w=et,S=it,A=ut,u=Nt),(nt.equals(y)===!1||Ht!==I)&&(i.blendColor(nt.r,nt.g,nt.b,Ht),y.copy(nt),I=Ht),g=P,R=!1}function vn(P,q){P.side===En?Vt(i.CULL_FACE):mt(i.CULL_FACE);let et=P.side===We;q&&(et=!et),_e(et),P.blending===Zs&&P.transparent===!1?we(es):we(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let it=P.stencilWrite;o.setTest(it),it&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),un(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(P){N!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),N=P)}function In(P){P!==zu?(mt(i.CULL_FACE),P!==O&&(P===Pc?i.cullFace(i.BACK):P===Gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),O=P}function Ve(P){P!==D&&(H&&i.lineWidth(P),D=P)}function un(P,q,et){P?(mt(i.POLYGON_OFFSET_FILL),(z!==q||W!==et)&&(z=q,W=et,a.getReversed()&&(q=-q,et=-et),i.polygonOffset(q,et))):Vt(i.POLYGON_OFFSET_FILL)}function yn(P){P?mt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function Mn(P){P===void 0&&(P=i.TEXTURE0+J-1),Q!==P&&(i.activeTexture(P),Q=P)}function F(P,q,et){et===void 0&&(Q===null?et=i.TEXTURE0+J-1:et=Q);let it=_t[et];it===void 0&&(it={type:void 0,texture:void 0},_t[et]=it),(it.type!==P||it.texture!==q)&&(Q!==et&&(i.activeTexture(et),Q=et),i.bindTexture(P,q||Ct[P]),it.type=P,it.texture=q)}function Sn(){let P=_t[Q];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function at(){try{i.texSubImage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function De(){try{i.texSubImage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function C(){try{i.texStorage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function b(){try{i.texStorage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function B(){try{i.texImage2D(...arguments)}catch(P){Pt("WebGLState:",P)}}function tt(){try{i.texImage3D(...arguments)}catch(P){Pt("WebGLState:",P)}}function K(P){return m[P]!==void 0?m[P]:i.getParameter(P)}function st(P,q){m[P]!==q&&(i.pixelStorei(P,q),m[P]=q)}function ot(P){Z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function Y(P){pt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),pt.copy(P))}function $(P,q){let et=c.get(q);et===void 0&&(et=new WeakMap,c.set(q,et));let it=et.get(P);it===void 0&&(it=i.getUniformBlockIndex(q,P.name),i.uniformBlockBinding(q,it,it),et.set(P,it))}function rt(P,q,et){let ht=c.get(q).get(P);l[ht]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,et),l[ht]=et)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},Q=null,_t={},p={},l={},f=new WeakMap,x=[],v=null,d=!1,g=null,_=null,w=null,S=null,E=null,A=null,u=null,y=new At(0,0,0),I=0,R=!1,N=null,O=null,D=null,z=null,W=null,Z.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Vt,bindFramebuffer:Ce,getBoundFramebuffer:Lt,drawBuffers:le,useProgram:xe,setBlending:we,setMaterial:vn,setFlipSided:_e,setCullFace:In,setLineWidth:Ve,setPolygonOffset:un,setScissorTest:yn,activeTexture:Mn,bindTexture:F,unbindTexture:Sn,compressedTexImage2D:ve,compressedTexImage3D:ye,texImage2D:B,texImage3D:tt,pixelStorei:st,getParameter:K,updateUBOMapping:$,uniformBlockBinding:rt,texStorage2D:C,texStorage3D:b,texSubImage2D:at,texSubImage3D:De,compressedTexSubImage2D:Dt,compressedTexSubImage3D:kt,scissor:ot,viewport:Y,reset:yt}}function D_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,m=new Set,p,f=new WeakMap,x=new Set,v=new FinalizationRegistry(C=>x.delete(C)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return d?new OffscreenCanvas(C,b):Cr("canvas")}function _(C,b,B){let tt=1,K=kt(C);if((K.width>B||K.height>B)&&(tt=B/Math.max(K.width,K.height)),tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let st=Math.floor(tt*K.width),ot=Math.floor(tt*K.height);p===void 0&&(p=g(st,ot));let Y=b?g(st,ot):p;return Y.width=st,Y.height=ot,Y.getContext("2d").drawImage(C,0,0,st,ot),Ft("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+st+"x"+ot+")."),Y}else return"data"in C&&Ft("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function w(C){return C.type===rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,b,B,tt,K,st=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ot;tt&&(ot=t.get("EXT_texture_norm16"),ot||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=b;if(b===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8),B===i.UNSIGNED_SHORT&&ot&&(Y=ot.R16_EXT),B===i.SHORT&&ot&&(Y=ot.R16_SNORM_EXT)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),b===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8),B===i.UNSIGNED_SHORT&&ot&&(Y=ot.RG16_EXT),B===i.SHORT&&ot&&(Y=ot.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),b===i.RGB&&(B===i.UNSIGNED_SHORT&&ot&&(Y=ot.RGB16_EXT),B===i.SHORT&&ot&&(Y=ot.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),b===i.RGBA){let $=st?Rr:Qt.getTransfer(K);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=$===oe?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ot&&(Y=ot.RGBA16_EXT),B===i.SHORT&&ot&&(Y=ot.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function u(C,b){let B;return C?b===null||b===Hn||b===ss?B=i.DEPTH24_STENCIL8:b===rn?B=i.DEPTH32F_STENCIL8:b===Js&&(B=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Hn||b===ss?B=i.DEPTH_COMPONENT24:b===rn?B=i.DEPTH_COMPONENT32F:b===Js&&(B=i.DEPTH_COMPONENT16),B}function y(C,b){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==Te&&C.minFilter!==en?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function I(C){let b=new WeakRef(C);n.get(C).__ref=b,x.add(b),v.register(C,b,b)}function R(C){let b=n.get(C).__ref;b!==void 0&&(x.delete(b),v.unregister(b))}function N(C){D(C.target)}function O(C){z(C.target)}function D(C){C.removeEventListener("dispose",N),R(C),J(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&m.delete(C)}function z(C){C.removeEventListener("dispose",O),R(C),j(C)}function W(){for(let C of x){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):D(b))}x.clear(),m.clear()}function J(C){let b=n.get(C);if(b.__webglInit===void 0)return;let B=C.source,tt=f.get(B);if(tt){let K=tt[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(C),Object.keys(tt).length===0&&f.delete(B)}n.remove(C)}function H(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let B=C.source,tt=f.get(B);delete tt[b.__cacheKey],a.memory.textures--}function j(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&D(B),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let st=0;st<b.__webglFramebuffer[K].length;st++)i.deleteFramebuffer(b.__webglFramebuffer[K][st]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let tt=C.textures;for(let K=0,st=tt.length;K<st;K++){let ot=n.get(tt[K]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(tt[K])}n.remove(C)}let X=0;function Q(){X=0}function _t(){return X}function vt(C){X=C}function Zt(){let C=X;return C>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function Z(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function pt(C,b){let B=n.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let tt=C.image;if(tt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{we(B,C,b);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function Mt(C,b){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){we(B,C,b);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function Ct(C,b){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){we(B,C,b);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function mt(C,b){let B=n.get(C);if(C.version>0&&B.__version!==C.version){vn(B,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}let Vt={[Ds]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},Ce={[Te]:i.NEAREST,[No]:i.NEAREST_MIPMAP_NEAREST,[Xc]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[hf]:i.LINEAR_MIPMAP_NEAREST,[is]:i.LINEAR_MIPMAP_LINEAR},Lt={[pf]:i.NEVER,[th]:i.ALWAYS,[mf]:i.LESS,[jc]:i.LEQUAL,[gf]:i.EQUAL,[Qc]:i.GEQUAL,[xf]:i.GREATER,[_f]:i.NOTEQUAL};function le(C,b){let B=b.magFilter,tt=b.minFilter;if(b.type===rn&&b.format!==jn&&b.format!==ni&&t.has("OES_texture_float_linear")===!1&&((B!==Te||tt!==Te&&tt!==No)&&An("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Te,tt=tt!==Te&&tt!==en&&b.mipmaps.length>0?No:Te),i.texParameteri(C,i.TEXTURE_WRAP_S,Vt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Vt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Vt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ce[B]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ce[tt]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Lt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Te||b.minFilter!==Xc&&b.minFilter!==is||b.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function xe(C,b){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",N),I(b));let tt=b.source,K=f.get(tt);K===void 0&&(K={},f.set(tt,K));let st=Z(b);if(st!==C.__cacheKey){K[st]===void 0&&(K[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[st].usedTimes++;let ot=K[C.__cacheKey];ot!==void 0&&(K[C.__cacheKey].usedTimes--,ot.usedTimes===0&&H(b)),C.__cacheKey=st,C.__webglTexture=K[st].texture}return B}function Kt(C,b,B){return Math.floor(Math.floor(C/B)/b)}function Ge(C,b,B,tt){let st=C.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,B,tt,b.data);else{st.sort((yt,P)=>yt.start-P.start);let ot=0;for(let yt=1;yt<st.length;yt++){let P=st[ot],q=st[yt],et=P.start+P.count,it=Kt(q.start,b.width,4),ht=Kt(P.start,b.width,4);q.start<=et+1&&it===ht&&Kt(q.start+q.count-1,b.width,4)===it?P.count=Math.max(P.count,q.start+q.count-P.start):(++ot,st[ot]=q)}st.length=ot+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let yt=0,P=st.length;yt<P;yt++){let q=st[yt],et=Math.floor(q.start/4),it=Math.ceil(q.count/4),ht=et%b.width,ut=Math.floor(et/b.width),Nt=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut),e.texSubImage2D(i.TEXTURE_2D,0,ht,ut,Nt,nt,B,tt,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt)}}function we(C,b,B){let tt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=i.TEXTURE_3D);let K=xe(C,b),st=b.source;e.bindTexture(tt,C.__webglTexture,i.TEXTURE0+B);let ot=n.get(st);if(st.version!==ot.__version||K===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let nt=Qt.getPrimaries(Qt.workingColorSpace),Ht=b.colorSpace===_i?null:Qt.getPrimaries(b.colorSpace),wt=b.colorSpace===_i||nt===Ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let $=_(b.image,!1,s.maxTextureSize);$=Dt(b,$);let rt=r.convert(b.format,b.colorSpace),yt=r.convert(b.type),P=A(b.internalFormat,rt,yt,b.normalized,b.colorSpace,b.isVideoTexture);le(tt,b);let q,et=b.mipmaps,it=b.isVideoTexture!==!0,ht=ot.__version===void 0||K===!0,ut=st.dataReady,Nt=y(b,$);if(b.isDepthTexture)P=u(b.format===ni,b.type),ht&&(it?e.texStorage2D(i.TEXTURE_2D,1,P,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,P,$.width,$.height,0,rt,yt,null));else if(b.isDataTexture)if(et.length>0){it&&ht&&e.texStorage2D(i.TEXTURE_2D,Nt,P,et[0].width,et[0].height);for(let nt=0,Ht=et.length;nt<Ht;nt++)q=et[nt],it?ut&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,rt,yt,q.data):e.texImage2D(i.TEXTURE_2D,nt,P,q.width,q.height,0,rt,yt,q.data);b.generateMipmaps=!1}else it?(ht&&e.texStorage2D(i.TEXTURE_2D,Nt,P,$.width,$.height),ut&&Ge(b,$,rt,yt)):e.texImage2D(i.TEXTURE_2D,0,P,$.width,$.height,0,rt,yt,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){it&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,P,et[0].width,et[0].height,$.depth);for(let nt=0,Ht=et.length;nt<Ht;nt++)if(q=et[nt],b.format!==Xn)if(rt!==null)if(it){if(ut)if(b.layerUpdates.size>0){let wt=ah(q.width,q.height,b.format,b.type);for(let ft of b.layerUpdates){let Wt=q.data.subarray(ft*wt/q.data.BYTES_PER_ELEMENT,(ft+1)*wt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,ft,q.width,q.height,1,rt,Wt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,$.depth,rt,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,P,q.width,q.height,$.depth,0,q.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,$.depth,rt,yt,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,P,q.width,q.height,$.depth,0,rt,yt,q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{it&&ht&&e.texStorage2D(i.TEXTURE_2D,Nt,P,et[0].width,et[0].height);for(let nt=0,Ht=et.length;nt<Ht;nt++)q=et[nt],b.format!==Xn?rt!==null?it?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,rt,q.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,P,q.width,q.height,0,q.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?ut&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,rt,yt,q.data):e.texImage2D(i.TEXTURE_2D,nt,P,q.width,q.height,0,rt,yt,q.data)}else if(b.isDataArrayTexture)if(it){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,P,$.width,$.height,$.depth),ut)if(b.layerUpdates.size>0){let nt=ah($.width,$.height,b.format,b.type);for(let Ht of b.layerUpdates){let wt=$.data.subarray(Ht*nt/$.data.BYTES_PER_ELEMENT,(Ht+1)*nt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ht,$.width,$.height,1,rt,yt,wt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,rt,yt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,$.width,$.height,$.depth,0,rt,yt,$.data);else if(b.isData3DTexture)it?(ht&&e.texStorage3D(i.TEXTURE_3D,Nt,P,$.width,$.height,$.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,rt,yt,$.data)):e.texImage3D(i.TEXTURE_3D,0,P,$.width,$.height,$.depth,0,rt,yt,$.data);else if(b.isFramebufferTexture){if(ht)if(it)e.texStorage2D(i.TEXTURE_2D,Nt,P,$.width,$.height);else{let nt=$.width,Ht=$.height;for(let wt=0;wt<Nt;wt++)e.texImage2D(i.TEXTURE_2D,wt,P,nt,Ht,0,rt,yt,null),nt>>=1,Ht>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==nt){nt.appendChild($),m.add(b),nt.onpaint=Wt=>{let Ie=Wt.changedElements;for(let Pn of m)Ie.includes(Pn.image)&&(Pn.needsUpdate=!0)},nt.requestPaint();return}let Ht;try{Ht=nt.getElementImageDefaultSize($)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;nt.requestPaint();return}let wt=Math.ceil(Ht.width),ft=Math.ceil(Ht.height);if(wt===0||ft===0)return;(ht||C.__width!==wt||C.__height!==ft)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,wt,ft,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=wt,C.__height=ft),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:wt,height:ft}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&ht){let nt=kt(et[0]);e.texStorage2D(i.TEXTURE_2D,Nt,P,nt.width,nt.height)}for(let nt=0,Ht=et.length;nt<Ht;nt++)q=et[nt],it?ut&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,rt,yt,q):e.texImage2D(i.TEXTURE_2D,nt,P,rt,yt,q);b.generateMipmaps=!1}else if(it){if(ht){let nt=kt($);e.texStorage2D(i.TEXTURE_2D,Nt,P,nt.width,nt.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,yt,$)}else e.texImage2D(i.TEXTURE_2D,0,P,rt,yt,$);w(b)&&b.mipmapsAutoUpdate===!0&&S(tt),ot.__version=st.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function vn(C,b,B){if(b.image.length!==6)return;let tt=xe(C,b),K=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);let st=n.get(K);if(K.version!==st.__version||tt===!0){e.activeTexture(i.TEXTURE0+B);let ot=Qt.getPrimaries(Qt.workingColorSpace),Y=b.colorSpace===_i?null:Qt.getPrimaries(b.colorSpace),$=b.colorSpace===_i||ot===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let rt=b.isCompressedTexture||b.image[0].isCompressedTexture,yt=b.image[0]&&b.image[0].isDataTexture,P=[];for(let ft=0;ft<6;ft++)!rt&&!yt?P[ft]=_(b.image[ft],!0,s.maxCubemapSize):P[ft]=yt?b.image[ft].image:b.image[ft],P[ft]=Dt(b,P[ft]);let q=P[0],et=r.convert(b.format,b.colorSpace),it=r.convert(b.type),ht=A(b.internalFormat,et,it,b.normalized,b.colorSpace),ut=b.isVideoTexture!==!0,Nt=st.__version===void 0||tt===!0,nt=K.dataReady,Ht=y(b,q);le(i.TEXTURE_CUBE_MAP,b);let wt;if(b.isDepthTexture){if(ht=u(b.format===ni,b.type),Nt)if(ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,q.width,q.height);else for(let ft=0;ft<6;ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ht,q.width,q.height,0,et,it,null)}else if(rt){ut&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,ht,q.width,q.height);for(let ft=0;ft<6;ft++){wt=P[ft].mipmaps;for(let Wt=0;Wt<wt.length;Wt++){let Ie=wt[Wt];b.format!==Xn?et!==null?ut?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt,0,0,Ie.width,Ie.height,et,Ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt,ht,Ie.width,Ie.height,0,Ie.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt,0,0,Ie.width,Ie.height,et,it,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt,ht,Ie.width,Ie.height,0,et,it,Ie.data)}}}else{if(wt=b.mipmaps,ut&&Nt){wt.length>0&&Ht++;let ft=kt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ht,ht,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(yt){ut?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,P[ft].width,P[ft].height,et,it,P[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ht,P[ft].width,P[ft].height,0,et,it,P[ft].data);for(let Wt=0;Wt<wt.length;Wt++){let Pn=wt[Wt].image[ft].image;ut?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt+1,0,0,Pn.width,Pn.height,et,it,Pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt+1,ht,Pn.width,Pn.height,0,et,it,Pn.data)}}else{ut?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,et,it,P[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ht,et,it,P[ft]);for(let Wt=0;Wt<wt.length;Wt++){let Ie=wt[Wt];ut?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt+1,0,0,et,it,Ie.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Wt+1,ht,et,it,Ie.image[ft])}}}w(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),st.__version=K.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function _e(C,b,B,tt,K,st){let ot=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),$=A(B.internalFormat,ot,Y,B.normalized,B.colorSpace),rt=n.get(b),yt=n.get(B);if(yt.__renderTarget=b,!rt.__hasExternalTextures){let P=Math.max(1,b.width>>st),q=Math.max(1,b.height>>st);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,st,$,P,q,b.depth,0,ot,Y,null):e.texImage2D(K,st,$,P,q,0,ot,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),at(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,K,yt.__webglTexture,0,ye(b)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,K,yt.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function In(C,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let tt=b.depthTexture,K=tt&&tt.isDepthTexture?tt.type:null,st=u(b.stencilBuffer,K),ot=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(b),st,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(b),st,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,st,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,C)}else{let tt=b.textures;for(let K=0;K<tt.length;K++){let st=tt[K],ot=r.convert(st.format,st.colorSpace),Y=r.convert(st.type),$=A(st.internalFormat,ot,Y,st.normalized,st.colorSpace);at(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(b),$,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(b),$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(C,b,B){let tt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(b.depthTexture);K.__renderTarget=b;let st=tt?b.depthTexture.image[0]:b.depthTexture.image;(!K.__webglTexture||st.width!==b.width||st.height!==b.height)&&(st.width=b.width,st.height=b.height,b.depthTexture.needsUpdate=!0),tt?mt(b.depthTexture,0):pt(b.depthTexture,0);let ot=K.__webglTexture,Y=ye(b),$=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,rt=b.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===jn)at(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,$,ot,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,rt,$,ot,0);else if(b.depthTexture.format===ni)at(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,$,ot,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,rt,$,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(C){let b=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let tt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){let K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",K)};tt.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=tt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let tt=0;tt<6;tt++)Ve(b.__webglFramebuffer[tt],C,tt);else C.texture.mipmaps.length>0?Ve(b.__webglFramebuffer[0],C,0):Ve(b.__webglFramebuffer,C,0);else if(B){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=i.createRenderbuffer(),In(b.__webglDepthbuffer[tt],C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,st)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),In(b.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function yn(C,b,B){let tt=n.get(C);b!==void 0&&_e(tt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&un(C)}function Mn(C){let b=C.texture,B=n.get(C),tt=n.get(b);C.addEventListener("dispose",O),I(C);let K=C.textures,st=C.isWebGLCubeRenderTarget===!0,ot=K.length>1;if(ot||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=b.version,a.memory.textures++),st){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let $=0;$<b.mipmaps.length;$++)B.__webglFramebuffer[Y][$]=i.createFramebuffer()}else B.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<b.mipmaps.length;Y++)B.__webglFramebuffer[Y]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ot)for(let Y=0,$=K.length;Y<$;Y++){let rt=n.get(K[Y]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&at(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<K.length;Y++){let $=K[Y];B.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let rt=r.convert($.format,$.colorSpace),yt=r.convert($.type),P=A($.internalFormat,rt,yt,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),q=ye(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,P,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),In(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),le(i.TEXTURE_CUBE_MAP,b);for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)_e(B.__webglFramebuffer[Y][$],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$);else _e(B.__webglFramebuffer[Y],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let Y=0,$=K.length;Y<$;Y++){let rt=K[Y],yt=n.get(rt),P=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,yt.__webglTexture),le(P,rt),_e(B.__webglFramebuffer,C,rt,i.COLOR_ATTACHMENT0+Y,P,0),w(rt)&&S(P)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,tt.__webglTexture),le(Y,b),b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)_e(B.__webglFramebuffer[$],C,b,i.COLOR_ATTACHMENT0,Y,$);else _e(B.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,Y,0);w(b)?S(Y):b.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&un(C)}function F(C){let b=C.textures;for(let B=0,tt=b.length;B<tt;B++){let K=b[B];if(w(K)&&K.mipmapsAutoUpdate===!0){let st=E(C),ot=n.get(K).__webglTexture;e.bindTexture(st,ot),S(st),e.unbindTexture()}}}let Sn=[];function ve(C){if(C.samples>0){if(at(C)===!1){let b=C.textures,B=C.width,tt=C.height,K=i.COLOR_BUFFER_BIT,st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(C),Y=b.length>1;if(Y)for(let rt=0;rt<b.length;rt++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let rt=0;rt<b.length;rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);let yt=n.get(b[rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,B,tt,0,0,B,tt,K,i.NEAREST),l===!0&&(Sn.length=0,Sn.push(i.COLOR_ATTACHMENT0+rt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Sn.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Sn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let rt=0;rt<b.length;rt++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[rt]);let yt=n.get(b[rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ye(C){return Math.min(s.maxSamples,C.samples)}function at(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function De(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Dt(C,b){let B=C.colorSpace,tt=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Er&&B!==_i&&(Qt.getTransfer(B)===oe?(tt!==Xn||K!==hn)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",B)),b}function kt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=Q,this.getTextureUnits=_t,this.setTextureUnits=vt,this.setTexture2D=pt,this.setTexture2DArray=Mt,this.setTexture3D=Ct,this.setTextureCube=mt,this.rebindTextures=yn,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=at,this.dispose=W}function N_(i,t){function e(n,s=_i){let r,a=Qt.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Fo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qc)return i.BYTE;if(n===Yc)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===Uo)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===Jc)return i.ALPHA;if(n===Kc)return i.RGB;if(n===Xn)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===Bo)return i.RED;if(n===ko)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===zo)return i.RG_INTEGER;if(n===Go)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Ho||n===Wo||n===Xo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qo||n===Yo||n===$o||n===Zo||n===Jo||n===aa||n===Ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qo||n===Yo)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zo)return r.COMPRESSED_R11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===aa)return r.COMPRESSED_RG11_EAC;if(n===Ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fl||n===dl||n===pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fl)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===gl||n===oa||n===xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var U_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F_=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gn({vertexShader:U_,fragmentShader:F_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sh=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,p=null,f=null,x=null,v=typeof XRWebGLBinding<"u",d=new Mh,g={},_=e.getContextAttributes(),w=null,S=null,E=[],A=[],u=new Et,y=null,I=null,R=new tn;R.viewport=new de;let N=new tn;N.viewport=new de;let O=[R,N],D=new Lo,z=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pt=E[Z];return pt===void 0&&(pt=new Os,E[Z]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(Z){let pt=E[Z];return pt===void 0&&(pt=new Os,E[Z]=pt),pt.getGripSpace()},this.getHand=function(Z){let pt=E[Z];return pt===void 0&&(pt=new Os,E[Z]=pt),pt.getHandSpace()};function J(Z){let pt=A.indexOf(Z.inputSource);if(pt===-1)return;let Mt=E[pt];Mt!==void 0&&(Mt.update(Z.inputSource,Z.frame,c||a),Mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<E.length;Z++){let pt=A[Z];pt!==null&&(A[Z]=null,E[Z].disconnect(pt))}z=null,W=null,d.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(w),f=null,p=null,m=null,s=null,S=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(u.width,u.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return m===null&&v&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(u),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Ct=null,mt=null;_.depth&&(mt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?ni:jn,Ct=_.stencil?ss:Hn);let Vt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};m=this.getBinding(),p=m.createProjectionLayer(Vt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new pn(p.textureWidth,p.textureHeight,{format:Xn,type:hn,depthTexture:new gi(p.textureWidth,p.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new pn(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:hn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function j(Z){for(let pt=0;pt<Z.removed.length;pt++){let Mt=Z.removed[pt],Ct=A.indexOf(Mt);Ct>=0&&(A[Ct]=null,E[Ct].disconnect(Mt))}for(let pt=0;pt<Z.added.length;pt++){let Mt=Z.added[pt],Ct=A.indexOf(Mt);if(Ct===-1){for(let Vt=0;Vt<E.length;Vt++)if(Vt>=A.length){A.push(Mt),Ct=Vt;break}else if(A[Vt]===null){A[Vt]=Mt,Ct=Vt;break}if(Ct===-1)break}let mt=E[Ct];mt&&mt.connect(Mt)}}function X(Z,pt){pt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let pt=Z.near,Mt=Z.far;d.texture!==null&&(d.depthNear>0&&(pt=d.depthNear),d.depthFar>0&&(Mt=d.depthFar)),D.near=N.near=R.near=pt,D.far=N.far=R.far=Mt,(z!==D.near||W!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,W=D.far),D.layers.mask=Z.layers.mask|6,R.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let Ct=Z.parent,mt=D.cameras;X(D,Ct);for(let Vt=0;Vt<mt.length;Vt++)X(mt[Vt],Ct);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,D,Ct)};function Q(Z,pt,Mt){Mt===null?Z.matrix.copy(pt.matrixWorld):(Z.matrix.copy(Mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pt.projectionMatrix),Z.projectionMatrixInverse.copy(pt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=uo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(D)},this.getCameraTexture=function(Z){return g[Z]};let _t=null;function vt(Z,pt){if(h=pt.getViewerPose(c||a),x=pt,h!==null){let Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Ct=!1;Mt.length!==D.cameras.length&&(D.cameras.length=0,Ct=!0);for(let Lt=0;Lt<Mt.length;Lt++){let le=Mt[Lt],xe=null;if(f!==null)xe=f.getViewport(le);else{let Ge=m.getViewSubImage(p,le);xe=Ge.viewport,Lt===0&&(t.setRenderTargetTextures(S,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(S))}let Kt=O[Lt];Kt===void 0&&(Kt=new tn,Kt.layers.enable(Lt),Kt.viewport=new de,O[Lt]=Kt),Kt.matrix.fromArray(le.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(le.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(xe.x,xe.y,xe.width,xe.height),Lt===0&&(D.matrix.copy(Kt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ct===!0&&D.cameras.push(Kt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){m=n.getBinding();let Lt=m.getDepthInformation(Mt[0]);Lt&&Lt.isValid&&Lt.texture&&d.init(Lt,s.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),m=n.getBinding();for(let Lt=0;Lt<Mt.length;Lt++){let le=Mt[Lt].camera;if(le){let xe=g[le];xe||(xe=new kr,g[le]=xe);let Kt=m.getCameraImage(le);xe.sourceTexture=Kt}}}}for(let Mt=0;Mt<E.length;Mt++){let Ct=A[Mt],mt=E[Mt];Ct!==null&&mt!==void 0&&mt.update(Ct,pt,c||a)}_t&&_t(Z,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),x=null}let Zt=new Kf;Zt.setAnimationLoop(vt),this.setAnimationLoop=function(Z){_t=Z},this.dispose=function(){}}},O_=new se,od=new Bt;od.set(-1,0,0,0,1,0,0,0,1);function B_(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,ih(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,_,w,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(d,g):g.isMeshLambertMaterial?(r(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(d,g),m(d,g)):g.isMeshPhongMaterial?(r(d,g),h(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(d,g),p(d,g),g.isMeshPhysicalMaterial&&f(d,g,S)):g.isMeshMatcapMaterial?(r(d,g),x(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),v(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(a(d,g),g.isLineDashedMaterial&&o(d,g)):g.isPointsMaterial?l(d,g,_,w):g.isSpriteMaterial?c(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===We&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===We&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let _=t.get(g),w=_.envMap,S=_.envMapRotation;w&&(d.envMap.value=w,d.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(od),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function a(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function o(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function l(d,g,_,w){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*_,d.scale.value=w*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function c(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function h(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function m(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function p(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function f(d,g,_){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===We&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,g){g.matcap&&(d.matcap.value=g.matcap)}function v(d,g){let _=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k_(i,t,e,n){let s={},r={};function a(_,w){let S=w.program;n.uniformBlockBinding(_,S,s[_.id])}function o(_,w){let S=s[_.id];S===void 0&&(x(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",d));let E=w.program;n.updateUBOMapping(_,E);let A=t.render.frame;r[_.id]!==A&&(c(_),r[_.id]=A)}function l(_){let w=i.createBuffer(),S=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],S=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,u=S.length;A<u;A++){let y=S[A];if(Array.isArray(y))for(let I=0,R=y.length;I<R;I++)h(y[I],A,I,E);else h(y,A,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,S,E){if(p(_,w,S,E)===!0){let A=_.__offset,u=_.value;if(Array.isArray(u)){let y=0;for(let I=0;I<u.length;I++){let R=u[I],N=v(R,!0);m(R,_.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else m(u,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,_.__data)}}function m(_,w,S){typeof _=="number"||typeof _=="boolean"?w[S]=_:_.isMatrix3?(w[S]=_.elements[0],w[S+1]=_.elements[1],w[S+2]=_.elements[2],w[S+3]=0,w[S+4]=_.elements[3],w[S+5]=_.elements[4],w[S+6]=_.elements[5],w[S+7]=0,w[S+8]=_.elements[6],w[S+9]=_.elements[7],w[S+10]=_.elements[8],w[S+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-S),S):_.toArray(w,S)}function p(_,w,S,E){let A=_.value,u=w+"_"+S;if(Array.isArray(A)){E[u]===void 0&&(E[u]=[]);let y=E[u],I=!1;for(let R=0;R<A.length;R++)f(A[R],y,R)===!0&&(I=!0);return I}return f(A,E,u)}function f(_,w,S){if(w[S]===void 0)return typeof _=="number"||typeof _=="boolean"?w[S]=_:ArrayBuffer.isView(_)?w[S]=_.slice():w[S]=_.clone(),!0;{let E=w[S];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return w[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function x(_){let w=_.uniforms,S=0,E=16;for(let u=0,y=w.length;u<y;u++){let I=Array.isArray(w[u])?w[u]:[w[u]];for(let R=0,N=I.length;R<N;R++){let O=I[R],D=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(w[u])||Array.isArray(O.value),W=S;for(let H=0,j=D.length;H<j;H++){let X=D[H],Q=v(X,z),_t=S%E,vt=_t%Q.boundary,Zt=_t+vt;S+=vt,Zt!==0&&E-Zt<Q.storage&&(S+=E-Zt),H===0&&(W=S),S+=Q.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((S-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let A=S%E;return A>0&&(S+=E-A),_.__size=S,_.__cache={},this}function v(_,w){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(_){let w=_.target;w.removeEventListener("dispose",d),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var z_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function G_(){return ii===null&&(ii=new Fr(z_,16,16,Ui,Wn),ii.name="DFG_LUT",ii.minFilter=en,ii.magFilter=en,ii.wrapS=Kn,ii.wrapT=Kn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var wl=class{constructor(t={}){let{canvas:e=vf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:f=hn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=f,d=new Set([Go,zo,ko]),g=new Set([hn,Hn,Js,ss,Fo,Oo]),_=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,A=null,u=[],y=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,O=null,D=null,z=null,W=null;this._outputColorSpace=Ze;let J=0,H=0,j=null,X=-1,Q=null,_t=new de,vt=new de,Zt=null,Z=new At(0),pt=0,Mt=e.width,Ct=e.height,mt=1,Vt=null,Ce=null,Lt=new de(0,0,Mt,Ct),le=new de(0,0,Mt,Ct),xe=!1,Kt=new Ci,Ge=new xo,we=!1,vn=!1,_e=new se,In=new U,Ve=new de,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yn=!1;function Mn(){return j===null?mt:1}let F=n;function Sn(T,L){return e.getContext(T,L)}let ve,ye,at,De,Dt,kt,C,b,B,tt,K,st,ot,Y,$,rt,yt,P,q,et,it,ht,ut;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),F===null){let L="webgl2";if(F=Sn(L,T),F===null)throw Sn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(T){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Pt("WebGLRenderer: "+T.message),T}function Nt(){ve=new jg(F),ve.init(),it=new N_(F,ve),ye=new Gg(F,ve,t,it),at=new L_(F,ve),ye.reversedDepthBuffer&&p&&at.buffers.depth.setReversed(!0),D=F.createFramebuffer(),z=F.createFramebuffer(),W=F.createFramebuffer(),De=new ex(F),Dt=new __,kt=new D_(F,ve,at,Dt,ye,it,De),C=new Kg(R),b=new tm(F),ht=new kg(F,b),B=new Qg(F,b,De,ht),tt=new ix(F,B,b,ht,De),P=new nx(F,ye,kt),$=new Vg(Dt),K=new x_(R,C,ve,ye,ht,$),st=new B_(R,Dt),ot=new y_,Y=new A_(ve),yt=new Bg(R,C,at,tt,x,l),rt=new P_(R,tt,ye),ut=new k_(F,De,ye,at),q=new zg(F,ve,De),et=new tx(F,ve,De),De.programs=K.programs,R.capabilities=ye,R.extensions=ve,R.properties=Dt,R.renderLists=ot,R.shadowMap=rt,R.state=at,R.info=De}v!==hn&&(I=new rx(v,e.width,e.height,o,s,r));let nt=new Sh(R,F);this.xr=nt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=ve.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ve.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(T){T===void 0||T===mt||(mt=T,this.setSize(Mt,Ct,!1))},this.getSize=function(T){return T.set(Mt,Ct)},this.setSize=function(T,L,V=!0){if(nt.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=T,Ct=L,e.width=Math.floor(T*mt),e.height=Math.floor(L*mt),V===!0&&(e.style.width=T+"px",e.style.height=L+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,L)},this.getDrawingBufferSize=function(T){return T.set(Mt*mt,Ct*mt).floor()},this.setDrawingBufferSize=function(T,L,V){Mt=T,Ct=L,mt=V,e.width=Math.floor(T*V),e.height=Math.floor(L*V),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,L)},this.setEffects=function(T){if(v===hn){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let L=0;L<T.length;L++)if(T[L].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(_t)},this.getViewport=function(T){return T.copy(Lt)},this.setViewport=function(T,L,V,k){T.isVector4?Lt.set(T.x,T.y,T.z,T.w):Lt.set(T,L,V,k),at.viewport(_t.copy(Lt).multiplyScalar(Mn()).round())},this.getScissor=function(T){return T.copy(le)},this.setScissor=function(T,L,V,k){T.isVector4?le.set(T.x,T.y,T.z,T.w):le.set(T,L,V,k),at.scissor(vt.copy(le).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(T){at.setScissorTest(xe=T)},this.setOpaqueSort=function(T){Vt=T},this.setTransparentSort=function(T){Ce=T},this.getClearColor=function(T){return T.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(T=!0,L=!0,V=!0){let k=0;if(T){let G=!1;if(j!==null){let lt=j.texture.format;G=d.has(lt)}if(G){let lt=j.texture.type,St=g.has(lt),ct=yt.getClearColor(),gt=yt.getClearAlpha(),Rt=ct.r,Ut=ct.g,jt=ct.b;St?(_[0]=Rt,_[1]=Ut,_[2]=jt,_[3]=gt,F.clearBufferuiv(F.COLOR,0,_)):(w[0]=Rt,w[1]=Ut,w[2]=jt,w[3]=gt,F.clearBufferiv(F.COLOR,0,w))}else k|=F.COLOR_BUFFER_BIT}L&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),I!==null&&I.dispose(),yt.dispose(),ot.dispose(),Y.dispose(),kt.dispose(),Dt.dispose(),C.dispose(),tt.dispose(),B.dispose(),ht.dispose(),ut.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Xh),nt.removeEventListener("sessionend",qh),Gi.stop()};function Ht(T){T.preventDefault(),Ir("WebGLRenderer: Context Lost."),N=!0}function wt(){Ir("WebGLRenderer: Context Restored."),N=!1;let T=De.autoReset,L=rt.enabled,V=rt.autoUpdate,k=rt.needsUpdate,G=rt.type;Nt(),De.autoReset=T,rt.enabled=L,rt.autoUpdate=V,rt.needsUpdate=k,rt.type=G}function ft(T){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Wt(T){let L=T.target;L.removeEventListener("dispose",Wt),Ie(L)}function Ie(T){Pn(T),Dt.remove(T)}function Pn(T){let L=Dt.get(T).programs;L!==void 0&&(L.forEach(function(V){K.releaseProgram(V)}),(T.isShaderMaterial||T.isNodeMaterial)&&K.releaseShaderCache(T))}this.renderBufferDirect=function(T,L,V,k,G,lt){L===null&&(L=un);let St=G.isMesh&&G.matrixWorld.determinantAffine()<0,ct=op(T,L,V,k,G);at.setMaterial(k,St);let gt=V.index,Rt=1;if(k.wireframe===!0){if(gt=B.getWireframeAttribute(V),gt===void 0)return;Rt=2}let Ut=V.drawRange,jt=V.attributes.position,Tt=Ut.start*Rt,Yt=(Ut.start+Ut.count)*Rt;lt!==null&&(Tt=Math.max(Tt,lt.start*Rt),Yt=Math.min(Yt,(lt.start+lt.count)*Rt)),gt!==null?(Tt=Math.max(Tt,0),Yt=Math.min(Yt,gt.count)):jt!=null&&(Tt=Math.max(Tt,0),Yt=Math.min(Yt,jt.count));let Ae=Yt-Tt;if(Ae<0||Ae===1/0)return;ht.setup(G,k,ct,V,gt);let pe,fe=q;if(gt!==null&&(pe=b.get(gt),fe=et,fe.setIndex(pe)),G.isMesh)k.wireframe===!0?(at.setLineWidth(k.wireframeLinewidth*Mn()),fe.setMode(F.LINES)):fe.setMode(F.TRIANGLES);else if(G.isLine){let Xe=k.linewidth;Xe===void 0&&(Xe=1),at.setLineWidth(Xe*Mn()),G.isLineSegments?fe.setMode(F.LINES):G.isLineLoop?fe.setMode(F.LINE_LOOP):fe.setMode(F.LINE_STRIP)}else G.isPoints?fe.setMode(F.POINTS):G.isSprite&&fe.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))fe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Xe=G._multiDrawStarts,bt=G._multiDrawCounts,Ke=G._multiDrawCount,re=gt?b.get(gt).bytesPerElement:1,Vi=Dt.get(k).currentProgram.getUniforms();for(let qe=0;qe<Ke;qe++)Vi.setValue(F,"_gl_DrawID",qe),fe.render(Xe[qe]/re,bt[qe])}else if(G.isInstancedMesh)fe.renderInstances(Tt,Ae,G.count);else if(V.isInstancedBufferGeometry){let Xe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,bt=Math.min(V.instanceCount,Xe);fe.renderInstances(Tt,Ae,bt)}else fe.render(Tt,Ae)};function Wh(T,L,V,k){O!==null&&T.isNodeMaterial&&O.setObject(k,T),we===!0&&$.setState(T,V,!1),T.transparent===!0&&T.side===En&&T.forceSinglePass===!1?(T.side=We,T.needsUpdate=!0,dr(T,L,k),T.side=Di,T.needsUpdate=!0,dr(T,L,k),T.side=En):dr(T,L,k)}this.compile=function(T,L,V=null){V===null&&(V=T),O!==null&&O.renderStart(T,L,V),A=Y.get(V),A.init(L),y.push(A),V.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),T!==V&&T.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),vn=this.localClippingEnabled,we=$.init(this.clippingPlanes,vn),we===!0&&$.setGlobalState(this.clippingPlanes,L),O!==null&&rt.render(A.state.shadowsArray,V,L);let k=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let lt=G.material;if(lt)if(Array.isArray(lt))for(let St=0;St<lt.length;St++){let ct=lt[St];Wh(ct,V,L,G),k.add(ct)}else Wh(lt,V,L,G),k.add(lt)}),A=y.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(T,L,V=null){let k=this.compile(T,L,V);return new Promise(G=>{function lt(){if(k.forEach(function(St){let gt=Dt.get(St).currentProgram;(gt===void 0||gt.isReady())&&k.delete(St)}),k.size===0){G(T);return}setTimeout(lt,10)}ve.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Xl=null;function rp(T){Xl&&Xl(T)}function Xh(){Gi.stop()}function qh(){Gi.start()}let Gi=new Kf;Gi.setAnimationLoop(rp),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(T){Xl=T,nt.setAnimationLoop(T),T===null?Gi.stop():Gi.start()},nt.addEventListener("sessionstart",Xh),nt.addEventListener("sessionend",qh),this.render=function(T,L){if(L!==void 0&&L.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(T,L);let V=nt.enabled===!0&&nt.isPresenting===!0,k=I!==null&&(j===null||V)&&I.begin(R,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(L),L=nt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,L,j),A=Y.get(T,y.length),A.init(L),A.state.textureUnits=kt.getTextureUnits(),y.push(A),_e.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Ge.setFromArrayCamera(L):Kt.setFromProjectionMatrix(_e,wn,L.reversedDepth),vn=this.localClippingEnabled,we=$.init(this.clippingPlanes,vn),E=ot.get(T,u.length),E.init(),u.push(E),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let St=R.xr.getDepthSensingMesh();St!==null&&ql(St,L,-1/0,R.sortObjects)}ql(T,L,0,R.sortObjects),E.finish(),O!==null&&O.updateLights(A.state.lightsArray),R.sortObjects===!0&&E.sort(Vt,Ce),yn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,yn&&yt.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),we===!0&&$.beginShadows();let G=A.state.shadowsArray;if(rt.render(G,T,L),we===!0&&$.endShadows(),(k&&I.hasRenderPass())===!1){let St=E.opaque,ct=E.transmissive;if(A.setupLights(),L.isArrayCamera){let gt=L.cameras;if(ct.length>0)for(let Rt=0,Ut=gt.length;Rt<Ut;Rt++){let jt=gt[Rt];$h(St,ct,T,jt)}yn&&yt.render(T);for(let Rt=0,Ut=gt.length;Rt<Ut;Rt++){let jt=gt[Rt];Yh(E,T,jt,jt.viewport)}}else ct.length>0&&$h(St,ct,T,L),yn&&yt.render(T),Yh(E,T,L)}j!==null&&H===0&&(kt.updateMultisampleRenderTarget(j),kt.updateRenderTargetMipmap(j)),k&&I.end(R),T.isScene===!0&&T.onAfterRender(R,T,L),ht.resetDefaultState(),X=-1,Q=null,y.pop(),y.length>0?(A=y[y.length-1],kt.setTextureUnits(A.state.textureUnits),we===!0&&$.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,u.pop(),u.length>0?E=u[u.length-1]:E=null,O!==null&&O.renderEnd()};function ql(T,L,V,k){if(T.visible===!1)return;if(T.layers.test(L.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(L);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let St=L.isArrayCamera?Ge:Kt;if(!T.frustumCulled||T.intersectsFrustum(St)){k&&Ve.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_e);let ct=tt.update(T),gt=T.material;gt.visible&&E.push(T,ct,gt,V,Ve.z,null,L)}}else if(T.isMesh||T.isLine||T.isPoints){let St=L.isArrayCamera?Ge:Kt;if(!T.frustumCulled||T.intersectsFrustum(St)){let ct=tt.update(T),gt=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ve.copy(T.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Ve.copy(ct.boundingSphere.center)),Ve.applyMatrix4(T.matrixWorld).applyMatrix4(_e)),Array.isArray(gt)){let Rt=ct.groups;for(let Ut=0,jt=Rt.length;Ut<jt;Ut++){let Tt=Rt[Ut],Yt=gt[Tt.materialIndex];Yt&&Yt.visible&&E.push(T,ct,Yt,V,Ve.z,Tt,L)}}else gt.visible&&E.push(T,ct,gt,V,Ve.z,null,L)}}}let lt=T.children;for(let St=0,ct=lt.length;St<ct;St++)ql(lt[St],L,V,k)}function Yh(T,L,V,k){let{opaque:G,transmissive:lt,transparent:St}=T;A.setupLightsView(V),we===!0&&$.setGlobalState(R.clippingPlanes,V),k&&at.viewport(_t.copy(k)),G.length>0&&ga(G,L,V),lt.length>0&&ga(lt,L,V),St.length>0&&ga(St,L,V),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function $h(T,L,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[k.id]===void 0){let Tt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[k.id]=new pn(1,1,{generateMipmaps:!0,type:Tt?Wn:hn,minFilter:is,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let lt=A.state.transmissionRenderTarget[k.id],St=k.viewport||_t;lt.setSize(St.z*R.transmissionResolutionScale,St.w*R.transmissionResolutionScale);let ct=R.getRenderTarget(),gt=R.getActiveCubeFace(),Rt=R.getActiveMipmapLevel();R.setRenderTarget(lt),R.getClearColor(Z),pt=R.getClearAlpha(),pt<1&&R.setClearColor(16777215,.5),R.clear(),yn&&yt.render(V);let Ut=R.toneMapping;R.toneMapping=ei;let jt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),A.setupLightsView(k),we===!0&&$.setGlobalState(R.clippingPlanes,k),ga(T,V,k),kt.updateMultisampleRenderTarget(lt),kt.updateRenderTargetMipmap(lt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Yt=0,Ae=L.length;Yt<Ae;Yt++){let pe=L[Yt],{object:fe,geometry:Xe,material:bt,group:Ke}=pe;if(bt.side===En&&fe.layers.test(k.layers)){let re=bt.side;bt.side=We,bt.needsUpdate=!0,Zh(fe,V,k,Xe,bt,Ke),bt.side=re,bt.needsUpdate=!0,Tt=!0}}Tt===!0&&(kt.updateMultisampleRenderTarget(lt),kt.updateRenderTargetMipmap(lt))}R.setRenderTarget(ct,gt,Rt),R.setClearColor(Z,pt),jt!==void 0&&(k.viewport=jt),R.toneMapping=Ut}function ga(T,L,V){let k=L.isScene===!0?L.overrideMaterial:null;for(let G=0,lt=T.length;G<lt;G++){let St=T[G],{object:ct,geometry:gt,group:Rt}=St,Ut=St.material;Ut.allowOverride===!0&&k!==null&&(Ut=k),ct.layers.test(V.layers)&&Zh(ct,L,V,gt,Ut,Rt)}}function Zh(T,L,V,k,G,lt){O!==null&&G.isNodeMaterial&&O.setObject(T,G),T.onBeforeRender(R,L,V,k,G,lt),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(R,L,V,k,T,lt),G.transparent===!0&&G.side===En&&G.forceSinglePass===!1?(G.side=We,G.needsUpdate=!0,R.renderBufferDirect(V,L,k,G,T,lt),G.side=Di,G.needsUpdate=!0,R.renderBufferDirect(V,L,k,G,T,lt),G.side=En):R.renderBufferDirect(V,L,k,G,T,lt),T.onAfterRender(R,L,V,k,G,lt)}function Jh(T){let L=0;for(let V of T)V.texture!==null&&L++;return L}function dr(T,L,V){L.isScene!==!0&&(L=un);let k=Dt.get(T),G=A.state.lights,lt=A.state.shadowsArray,St=G.state.version,ct=K.getParameters(T,G.state,lt,L,V,A.state.lightProbeGridArray),gt=K.getProgramCacheKey(ct),Rt=k.programs;k.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?L.environment:null,k.fog=L.fog;let Ut=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;k.envMap=C.get(T.envMap||k.environment,Ut),k.envMapRotation=k.environment!==null&&T.envMap===null?L.environmentRotation:T.envMapRotation,Rt===void 0&&(T.addEventListener("dispose",Wt),Rt=new Map,k.programs=Rt,k.programVariants=new Map);let jt=Rt.get(gt);if(jt!==void 0){if(k.currentProgram===jt&&k.lightsStateVersion===St)return jh(T,ct),jt}else ct.uniforms=K.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,V,ct),T.onBeforeCompile(ct,R),jt=K.acquireProgram(ct,gt),Rt.set(gt,jt),k.uniforms=ct.uniforms;let Tt=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Tt.clippingPlanes=$.uniform),jh(T,ct),k.needsLights=cp(T),k.lightsStateVersion=St,k.needsLights&&(Tt.ambientLightColor.value=G.state.ambient,Tt.sunLights.value=G.state.sun,Tt.sunLightShadows.value=G.state.sunShadow,Tt.directionalLights.value=G.state.directional,Tt.directionalLightShadows.value=G.state.directionalShadow,Tt.spotLights.value=G.state.spot,Tt.spotLightShadows.value=G.state.spotShadow,Tt.rectAreaLights.value=G.state.rectArea,Tt.ltc_1.value=G.state.rectAreaLTC1,Tt.ltc_2.value=G.state.rectAreaLTC2,Tt.pointLights.value=G.state.point,Tt.pointLightShadows.value=G.state.pointShadow,Tt.hemisphereLights.value=G.state.hemi,Tt.sunShadowMatrix.value=G.state.sunShadowMatrix,Tt.sunShadowCascade.value=G.state.sunShadowCascade,Tt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Tt.spotLightMatrix.value=G.state.spotLightMatrix,Tt.spotLightMap.value=G.state.spotLightMap,Tt.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=Jh(A.state.lightProbeGridArray),k.currentProgram=jt,k.uniformsList=null,jt}function ap(T,L,V,k,G){let lt=Dt.get(T),St=lt.currentProgram.id+","+k+","+G,ct=lt.programVariants.get(St);return ct===void 0?(ct=dr(T,L,V),lt.programVariants.set(St,ct)):(lt.currentProgram=ct,lt.uniformsList=null,lt.outputColorSpace=k,lt.toneMapping=G),ct}function Kh(T){if(T.uniformsList===null){let L=T.currentProgram.getUniforms();T.uniformsList=Ks.seqWithValue(L.seq,T.uniforms)}return T.uniformsList}function jh(T,L){let V=Dt.get(T);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function op(T,L,V,k,G){L.isScene!==!0&&(L=un),kt.resetTextureUnits();let lt=L.fog,St=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?L.environment:null,ct=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Qt.workingColorSpace,gt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Rt=C.get(k.envMap||St,gt),Ut=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,jt=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Tt=!!V.morphAttributes.position,Yt=!!V.morphAttributes.normal,Ae=!!V.morphAttributes.color,pe=ei;k.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(pe=R.toneMapping);let fe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Xe=fe!==void 0?fe.length:0,bt=Dt.get(k),Ke=A.state.lights;if(we===!0&&(vn===!0||T!==Q)){let me=T===Q&&k.id===X;$.setState(k,T,me)}let re=!1,Vi=!1;k.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==Ke.state.version||G.isBatchedMesh&&bt.batching===!1||!G.isBatchedMesh&&bt.batching===!0||G.isBatchedMesh&&bt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&bt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&bt.instancing===!1||!G.isInstancedMesh&&bt.instancing===!0||G.isSkinnedMesh&&bt.skinning===!1||!G.isSkinnedMesh&&bt.skinning===!0||G.isInstancedMesh&&bt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&bt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&bt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&bt.instancingMorph===!1&&G.morphTexture!==null||bt.envMap!==Rt||k.fog===!0&&bt.fog!==lt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==$.numPlanes||bt.numIntersection!==$.numIntersection)||bt.vertexAlphas!==Ut||bt.vertexTangents!==jt||bt.morphTargets!==Tt||bt.morphNormals!==Yt||bt.morphColors!==Ae||bt.morphTargetsCount!==Xe||bt.numLightProbeGrids!==Jh(A.state.lightProbeGridArray)?re=!0:(bt.outputColorSpace!==ct||bt.toneMapping!==pe)&&(Vi=!0):(re=!0,bt.__version=k.version);let qe=bt.currentProgram;(re===!0||Vi===!0)&&(qe=Vi===!0?ap(k,L,G,ct,pe):dr(k,L,G),O&&k.isNodeMaterial&&O.onUpdateProgram(k,qe,bt));let xa=!1,Mi=!1,Hi=!1,te=qe.getUniforms(),Be=bt.uniforms;if(at.useProgram(qe.program)&&(xa=!0,Mi=!0,Hi=!0),k.id!==X&&(X=k.id,Mi=!0),xa||Q!==T){at.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),te.setValue(F,"projectionMatrix",T.projectionMatrix),te.setValue(F,"viewMatrix",T.matrixWorldInverse);let Ne=te.map.cameraPosition;Ne!==void 0&&Ne.setValue(F,In.setFromMatrixPosition(T.matrixWorld)),ye.logarithmicDepthBuffer&&te.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&te.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Mi=!0,Hi=!0)}if(bt.needsLights&&(Ke.state.sunShadowMap.length>0&&te.setValue(F,"sunShadowMap",Ke.state.sunShadowMap,kt),Ke.state.directionalShadowMap.length>0&&te.setValue(F,"directionalShadowMap",Ke.state.directionalShadowMap,kt),Ke.state.spotShadowMap.length>0&&te.setValue(F,"spotShadowMap",Ke.state.spotShadowMap,kt),Ke.state.pointShadowMap.length>0&&te.setValue(F,"pointShadowMap",Ke.state.pointShadowMap,kt)),G.isSkinnedMesh){te.setOptional(F,G,"bindMatrix"),te.setOptional(F,G,"bindMatrixInverse");let me=G.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),te.setValue(F,"boneTexture",me.boneTexture,kt))}G.isBatchedMesh&&(te.setOptional(F,G,"batchingTexture"),te.setValue(F,"batchingTexture",G._matricesTexture,kt),te.setOptional(F,G,"batchingIdTexture"),te.setValue(F,"batchingIdTexture",G._indirectTexture,kt),te.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&te.setValue(F,"batchingColorTexture",G._colorsTexture,kt));let Ln=V.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&P.update(G,V,qe),(Mi||bt.receiveShadow!==G.receiveShadow)&&(bt.receiveShadow=G.receiveShadow,te.setValue(F,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&L.environment!==null&&(Be.envMapIntensity.value=L.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=G_()),Mi){if(te.setValue(F,"toneMappingExposure",R.toneMappingExposure),bt.needsLights&&lp(Be,Hi),lt&&k.fog===!0&&st.refreshFogUniforms(Be,lt),st.refreshMaterialUniforms(Be,k,mt,Ct,A.state.transmissionRenderTarget[T.id]),bt.needsLights&&bt.numLightProbeGrids>0){let me=S,Ne=0;for(let $n of A.state.lightProbeGridArray)$n.texture!==null&&(me.textures[Ne]=$n.texture,me.min[Ne]=$n.boundingBox.min,me.max[Ne]=$n.boundingBox.max,me.resolution[Ne]=$n.resolution,me.intensity[Ne]=$n.intensity,Ne++);for(let $n in me)me[$n].length=Ne;Be.probesSH.value=me.textures,Be.probesMin.value=me.min,Be.probesMax.value=me.max,Be.probesResolution.value=me.resolution,Be.probesIntensity.value=me.intensity}Ks.upload(F,Kh(bt),Be,kt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ks.upload(F,Kh(bt),Be,kt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&te.setValue(F,"center",G.center),te.setValue(F,"modelViewMatrix",G.modelViewMatrix),te.setValue(F,"normalMatrix",G.normalMatrix),te.setValue(F,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let me=k.uniformsGroups;for(let Ne=0,$n=me.length;Ne<$n;Ne++){let tu=me[Ne];ut.update(tu,qe),ut.bind(tu,qe)}}return qe}function lp(T,L){T.ambientLightColor.needsUpdate=L,T.sunLights.needsUpdate=L,T.sunLightShadows.needsUpdate=L,T.directionalLights.needsUpdate=L,T.directionalLightShadows.needsUpdate=L,T.pointLights.needsUpdate=L,T.pointLightShadows.needsUpdate=L,T.spotLights.needsUpdate=L,T.spotLightShadows.needsUpdate=L,T.rectAreaLights.needsUpdate=L,T.hemisphereLights.needsUpdate=L}function cp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,L,V){let k=Dt.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Dt.get(T.texture).__webglTexture=L,Dt.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,L){let V=Dt.get(T);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(T,L=0,V=0){j=T,J=L,H=V;let k=null,G=!1,lt=!1;if(T){let ct=Dt.get(T);if(ct.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(F.FRAMEBUFFER,ct.__webglFramebuffer),_t.copy(T.viewport),vt.copy(T.scissor),Zt=T.scissorTest,at.viewport(_t),at.scissor(vt),at.setScissorTest(Zt),X=-1;return}else if(ct.__webglFramebuffer===void 0)kt.setupRenderTarget(T);else if(ct.__hasExternalTextures)kt.rebindTextures(T,Dt.get(T.texture).__webglTexture,Dt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ut=T.depthTexture;if(ct.__boundDepthTexture!==Ut){if(Ut!==null&&Dt.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(T)}}let gt=T.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(lt=!0);let Rt=Dt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Rt[L])?k=Rt[L][V]:k=Rt[L],G=!0):T.samples>0&&kt.useMultisampledRTT(T)===!1?k=Dt.get(T).__webglMultisampledFramebuffer:Array.isArray(Rt)?k=Rt[V]:k=Rt,_t.copy(T.viewport),vt.copy(T.scissor),Zt=T.scissorTest}else _t.copy(Lt).multiplyScalar(mt).round(),vt.copy(le).multiplyScalar(mt).round(),Zt=xe;if(V!==0&&(k=D),at.bindFramebuffer(F.FRAMEBUFFER,k)&&at.drawBuffers(T,k),at.viewport(_t),at.scissor(vt),at.setScissorTest(Zt),G){let ct=Dt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+L,ct.__webglTexture,V)}else if(lt){let ct=L;for(let gt=0;gt<T.textures.length;gt++){let Rt=Dt.get(T.textures[gt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+gt,Rt.__webglTexture,V,ct)}}else if(T!==null&&V!==0){let ct=Dt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ct.__webglTexture,V)}X=-1};function Qh(T){let L=Dt.get(T);return(L.__readFormat!==T.format||L.__readType!==T.type)&&(L.__readFormat=T.format,L.__readType=T.type,L.__formatReadable=ye.textureFormatReadable(T.format),L.__typeReadable=ye.textureTypeReadable(T.type)),L}this.readRenderTargetPixels=function(T,L,V,k,G,lt,St,ct=0){if(!(T&&T.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(gt=gt[St]),Array.isArray(gt)&&(gt=gt[0]),gt){let Rt=at.getBoundFramebuffer(F.READ_FRAMEBUFFER);at.bindFramebuffer(F.READ_FRAMEBUFFER,gt);try{let Ut=T.textures[ct],jt=Ut.format,Tt=Ut.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ct);let Yt=Qh(Ut);if(Yt.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=T.width-k&&V>=0&&V<=T.height-G&&F.readPixels(L,V,k,G,it.convert(jt),it.convert(Tt),lt)}finally{at.bindFramebuffer(F.READ_FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(T,L,V,k,G,lt,St,ct=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&St!==void 0&&(gt=gt[St]),Array.isArray(gt)&&(gt=gt[0]),gt)if(L>=0&&L<=T.width-k&&V>=0&&V<=T.height-G){let Rt=at.getBoundFramebuffer(F.READ_FRAMEBUFFER);at.bindFramebuffer(F.READ_FRAMEBUFFER,gt);let Ut=T.textures[ct],jt=Ut.format,Tt=Ut.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ct);let Yt=Qh(Ut);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.bufferData(F.PIXEL_PACK_BUFFER,lt.byteLength,F.STREAM_READ),F.readPixels(L,V,k,G,it.convert(jt),it.convert(Tt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(F.READ_FRAMEBUFFER,Rt);let pe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Mf(F,pe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,lt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ae),F.deleteSync(pe),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,L=null,V=0){let k=Math.pow(2,-V),G=Math.floor(T.image.width*k),lt=Math.floor(T.image.height*k),St=L!==null?L.x:0,ct=L!==null?L.y:0;kt.setTexture2D(T,0),at.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,St,ct,G,lt),at.unbindTexture()},this.copyTextureToTexture=function(T,L,V=null,k=null,G=0,lt=0){let St,ct,gt,Rt,Ut,jt,Tt,Yt,Ae,pe=T.isCompressedTexture?T.mipmaps[lt]:T.image;if(V!==null)St=V.max.x-V.min.x,ct=V.max.y-V.min.y,gt=V.isBox3?V.max.z-V.min.z:1,Rt=V.min.x,Ut=V.min.y,jt=V.isBox3?V.min.z:0;else{let te=Math.pow(2,-G);St=Math.floor(T.width*te),ct=Math.floor(T.height*te),T.isDataArrayTexture?gt=pe.depth:T.isData3DTexture?gt=Math.floor(pe.depth*te):gt=1,Rt=0,Ut=0,jt=0}k!==null?(Tt=k.x,Yt=k.y,Ae=k.z):(Tt=0,Yt=0,Ae=0);let fe=it.convert(L.format),Xe=it.convert(L.type),bt;L.isData3DTexture?(kt.setTexture3D(L,0),bt=F.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(kt.setTexture2DArray(L,0),bt=F.TEXTURE_2D_ARRAY):(kt.setTexture2D(L,0),bt=F.TEXTURE_2D),at.activeTexture(F.TEXTURE0),at.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,L.flipY),at.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),at.pixelStorei(F.UNPACK_ALIGNMENT,L.unpackAlignment);let Ke=at.getParameter(F.UNPACK_ROW_LENGTH),re=at.getParameter(F.UNPACK_IMAGE_HEIGHT),Vi=at.getParameter(F.UNPACK_SKIP_PIXELS),qe=at.getParameter(F.UNPACK_SKIP_ROWS),xa=at.getParameter(F.UNPACK_SKIP_IMAGES);at.pixelStorei(F.UNPACK_ROW_LENGTH,pe.width),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pe.height),at.pixelStorei(F.UNPACK_SKIP_PIXELS,Rt),at.pixelStorei(F.UNPACK_SKIP_ROWS,Ut),at.pixelStorei(F.UNPACK_SKIP_IMAGES,jt);let Mi=T.isDataArrayTexture||T.isData3DTexture,Hi=L.isDataArrayTexture||L.isData3DTexture;if(T.isDepthTexture){let te=Dt.get(T),Be=Dt.get(L),Ln=Dt.get(te.__renderTarget),me=Dt.get(Be.__renderTarget);at.bindFramebuffer(F.READ_FRAMEBUFFER,Ln.__webglFramebuffer),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ne=0;Ne<gt;Ne++)Mi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(T).__webglTexture,G,jt+Ne),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(L).__webglTexture,lt,Ae+Ne)),F.blitFramebuffer(Rt,Ut,Rt+St,Ut+ct,Tt,Yt,Tt+St,Yt+ct,F.DEPTH_BUFFER_BIT,F.NEAREST);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Dt.has(T)){let te=Dt.get(T),Be=Dt.get(L);at.bindFramebuffer(F.READ_FRAMEBUFFER,z),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let Ln=0;Ln<gt;Ln++)Mi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,te.__webglTexture,G,jt+Ln):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,te.__webglTexture,G),Hi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Be.__webglTexture,lt,Ae+Ln):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Be.__webglTexture,lt),G!==0?F.blitFramebuffer(Rt,Ut,Rt+St,Ut+ct,Tt,Yt,Tt+St,Yt+ct,F.COLOR_BUFFER_BIT,F.NEAREST):Hi?F.copyTexSubImage3D(bt,lt,Tt,Yt,Ae+Ln,Rt,Ut,St,ct):F.copyTexSubImage2D(bt,lt,Tt,Yt,Rt,Ut,St,ct);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Hi?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(bt,lt,Tt,Yt,Ae,St,ct,gt,fe,Xe,pe.data):L.isCompressedArrayTexture?F.compressedTexSubImage3D(bt,lt,Tt,Yt,Ae,pe.width,pe.height,gt,fe,pe.data):F.texSubImage3D(bt,lt,Tt,Yt,Ae,St,ct,gt,fe,Xe,pe):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,lt,Tt,Yt,St,ct,fe,Xe,pe.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,lt,Tt,Yt,pe.width,pe.height,fe,pe.data):F.texSubImage2D(F.TEXTURE_2D,lt,Tt,Yt,St,ct,fe,Xe,pe);at.pixelStorei(F.UNPACK_ROW_LENGTH,Ke),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,re),at.pixelStorei(F.UNPACK_SKIP_PIXELS,Vi),at.pixelStorei(F.UNPACK_SKIP_ROWS,qe),at.pixelStorei(F.UNPACK_SKIP_IMAGES,xa),lt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&F.generateMipmap(bt),at.unbindTexture()},this.initRenderTarget=function(T){Dt.get(T).__webglFramebuffer===void 0&&kt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?kt.setTextureCube(T,0):T.isData3DTexture?kt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?kt.setTexture2DArray(T,0):kt.setTexture2D(T,0),at.unbindTexture()},this.resetState=function(){J=0,H=0,j=null,at.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};function cd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ue;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let m=i[h],p=0,f=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in m.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(m.attributes[x]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in m.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(m.morphAttributes[x]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=m.index.count;else if(m.attributes.position!==void 0)x=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,h),c+=x}}if(e){let h=0,m=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let x=0;x<f.count;++x)m.push(f.getX(x)+h);h+=i[p].attributes.position.count}l.setIndex(m)}for(let h in r){let m=ld(r[h]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,m)}for(let h in a){let m=a[h][0].length;if(m!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<m;++p){let f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][p]);let x=ld(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}}return l}function ld(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let m=h.isInterleavedBufferAttribute?rn:h.gpuType;if(s===-1&&(s=m),s!==m)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ze(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let m=l/e;for(let p=0,f=h.count;p<f;p++)for(let x=0;x<e;x++){let v=h.getComponent(p,x);o.setComponent(p+m,x,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var V_=new Float64Array(1),SM=new Int32Array(V_.buffer);var ua=new U;function Rn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ua.copy(t),ua[n]=0,ua.normalize();let c=.5*a/(a+o),h=1-ua.angleTo(i)/l;return Math.sign(ua[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Rl=class i extends on{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),m=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,x=m.length/6,v=new U,d=.5/a;for(let g=0,_=0;g<m.length;g+=3,_+=2)switch(l.fromArray(m,g),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),m[g+0]=h.x*Math.sign(l.x)+c.x*r,m[g+1]=h.y*Math.sign(l.y)+c.y*r,m[g+2]=h.z*Math.sign(l.z)+c.z*r,p[g+0]=c.x,p[g+1]=c.y,p[g+2]=c.z,Math.floor(g/x)){case 0:v.set(1,0,0),f[_+0]=Rn(v,c,"z","y",r,n),f[_+1]=1-Rn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),f[_+0]=1-Rn(v,c,"z","y",r,n),f[_+1]=1-Rn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),f[_+0]=1-Rn(v,c,"x","z",r,t),f[_+1]=Rn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[_+0]=1-Rn(v,c,"x","z",r,t),f[_+1]=1-Rn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[_+0]=1-Rn(v,c,"x","y",r,t),f[_+1]=1-Rn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),f[_+0]=Rn(v,c,"x","y",r,t),f[_+1]=1-Rn(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Cl=new At,M={s:(i,t=12)=>new Vn(i,t+(t>7?4:2),t>7?t:t-1),c:(i,t,e,n=14)=>new He(i,t,e,n),b:(i,t,e,n=.06)=>new Rl(i,t,e,1,Math.min(n,i/2.01,t/2.01,e/2.01)),k:(i,t,e=10)=>new zr(i,t,5,e),n:(i,t,e=10)=>new ji(i,t,e),t:(i,t,e=18)=>new Qi(i,t,8,e)};function It(i){return cd(i.map(([t,e,n=[0,0,0],s=[0,0,0],r=[1,1,1]])=>{let a=t.clone();a.index&&(a=a.toNonIndexed()),a.applyMatrix4(new se().compose(new U(...n),new an().setFromEuler(new mn(...s)),new U(...r)));for(let c of Object.keys(a.attributes))c!=="position"&&c!=="normal"&&a.deleteAttribute(c);let o=a.attributes.position.count,l=new Float32Array(o*3);Cl.set(e);for(let c=0;c<o;c++)l[c*3]=Cl.r,l[c*3+1]=Cl.g,l[c*3+2]=Cl.b;return a.setAttribute("color",new ze(l,3)),a}))}function Ol(i={}){let t=new cn({vertexColors:!0,roughness:.72,metalness:0,...i});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float rim=pow(1.-saturate(dot(normalize(vViewPosition),normal)),2.6);outgoingLight+=diffuseColor.rgb*rim*.55+vec3(.9,.95,1.)*rim*.07;
#include <opaque_fragment>`)},t}var Il=8014384,Th=6240035,Pl=16179133,wh=15903778,Ah=13732368,Eh=2504043,H_=1779538,Ll=16764746,nr=2299925;function Rh(i){let t=c=>{let h=new ae(It(c),i);return h.castShadow=!0,h},e=new Ee,n=new Ee,s=new Ee;e.add(n),n.add(t([[M.k(.4,.34,16),wh,[0,.78,0],[0,0,0],[1.06,1,.96]],[M.c(.46,.6,.34,18),wh,[0,.52,0]],[M.t(.58,.045,22),Ah,[0,.37,0],[Math.PI/2,0,0]],[M.b(.4,.62,.12,.06),Eh,[0,.8,.37],[-.08,0,0]],[M.b(.09,.74,.06,.03),Ah,[.23,.74,.43],[-.06,0,-.06]],[M.b(.09,.74,.06,.03),Ah,[-.23,.74,.43],[-.06,0,.06]],[M.t(.3,.1,18),Eh,[0,1.17,.02],[Math.PI/2,0,0]],[M.t(.47,.05,22),7027230,[0,.62,0],[Math.PI/2,0,0]],[M.b(.16,.14,.05,.03),Ll,[0,.62,.5]],...[.95,.76].map(c=>[M.s(.035,6),Ll,[.23,c,.47]])])),s.position.set(0,1.3,.03),n.add(s),s.add(t([[M.s(.42,16),Il,[0,.2,0],[0,0,0],[1.08,.94,1]],[M.s(.33,14),Pl,[0,.08,.17],[0,0,0],[1.12,.78,.85]],[M.s(.17,12),Pl,[.13,.05,.36],[0,0,0],[1,.82,.8]],[M.s(.17,12),Pl,[-.13,.05,.36],[0,0,0],[1,.82,.8]],[M.s(.085,10),nr,[0,.15,.49],[0,0,0],[1.25,.85,.8]],[M.s(.075,8),16744334,[.07,-.06,.43],[0,0,0],[1.1,.7,.6]],...[-1,1].flatMap(c=>[[M.s(.082,10),16777215,[.165*c,.24,.35],[0,0,0],[1,1.1,.6]],[M.s(.056,10),nr,[.165*c+.012,.235,.395],[0,0,0],[1,1.12,.6]],[M.s(.02,6),16777215,[.165*c+.035,.265,.43]],[M.b(.17,.05,.06,.02),15981755,[.17*c,.345,.37],[0,0,.28*c]],[M.s(.13,8),Th,[.42*c,.36,.02]],[M.s(.075,6),15247754,[.46*c,.38,.07]],...[0,1].map(h=>[M.c(.006,.006,.3,4),16777215,[.36*c,.05-h*.06,.36],[0,.3*c,Math.PI/2+(.12-h*.24)*c]])]),[M.s(.36,14),Eh,[0,.42,-.12],[-.3,0,0],[1.02,.72,1]],[M.t(.335,.08,20),H_,[0,.4,-.09],[Math.PI/2-.3,0,0]],[M.s(.13,10),16053492,[0,.7,-.24]],[M.t(.055,.018,12),Ll,[0,.52,.25],[-.5,0,0]],[M.b(.03,.15,.03,.01),Ll,[0,.54,.25],[-.5,0,0]]]));let r=(c,h,m)=>{let p=new Ee;return p.position.set(c,h,0),p.add(t(m)),n.add(p),p},a=c=>r(.44*c,1.02,[[M.k(.13,.3,10),wh,[.03*c,-.22,.02],[0,0,.16*c]],[M.c(.15,.15,.1,12),Pl,[.07*c,-.4,.02],[0,0,.16*c]],[M.s(.13,10),Il,[.09*c,-.52,.03]]]),o=c=>{let h=new Ee;return h.position.set(.21*c,.42,0),h.add(t([[M.c(.17,.18,.3,12),Il,[0,-.16,0]],[M.b(.3,.15,.46,.07),Th,[0,-.34,.09]]])),e.add(h),h},l=new Ee;return l.position.set(0,.48,-.4),l.add(t([[M.s(.22,12),Il,[0,.02,-.24],[.3,0,0],[.8,.62,1.9]],[M.s(.14,10),Th,[0,.12,-.6],[.5,0,0],[.8,.6,1.5]]])),n.add(l),{g:e,body:n,head:s,tail:l,al:a(1),ar:a(-1),ll:o(1),lr:o(-1)}}var er=(i,t,e,n=.06)=>[-1,1].flatMap(s=>[[new Vn(n,6,4),nr,[i*s,t,e]],[new Xr(n*.42),16777215,[i*s+n*.3,t+n*.4,e+n*.8]]]),ir={duck:It([[M.s(.36,6),16766266,[0,.4,0],[0,0,0],[1,.92,1.12]],[M.s(.26,6),16768341,[0,.88,.08]],[M.b(.2,.07,.2,.03),16747039,[0,.84,.36]],[M.n(.12,.26,7),16763167,[0,.56,-.44],[-1,0,0]],[M.n(.05,.14,5),16763167,[0,1.16,.02],[-.3,0,0]],[M.s(.16,6),16763428,[.34,.42,0],[0,0,0],[.5,.8,1.3]],[M.s(.16,6),16763428,[-.34,.42,0],[0,0,0],[.5,.8,1.3]],...er(.13,.94,.29,.045)]),pig:It([[M.k(.31,.24,8),16752562,[0,.5,0]],[M.s(.31,6),16756928,[0,.98,.04]],[M.c(.12,.13,.12,10),16744344,[0,.94,.34],[Math.PI/2,0,0]],[M.n(.11,.18,5),16747170,[.2,1.25,.02],[.2,0,-.35]],[M.n(.11,.18,5),16747170,[-.2,1.25,.02],[.2,0,.35]],[M.b(.52,.3,.5,.12),5080793,[0,.36,0]],...er(.13,1.04,.29,.045)]),frog:It([[M.s(.36,6),7263066,[0,.42,0],[0,0,0],[1,1,.95]],[M.s(.34,6),8314985,[0,.88,.04],[0,0,0],[1.12,.82,1]],[M.s(.25,6),15333304,[0,.4,.16],[0,0,0],[1,1,.85]],...[-1,1].flatMap(i=>[[M.s(.12,6),8314985,[.2*i,1.14,.08]],[M.s(.085,6),16777215,[.2*i,1.17,.14]],[M.s(.045,6),nr,[.2*i,1.18,.215]]]),[M.b(.34,.03,.04,.01),3112234,[0,.82,.38]]]),bunny:It([[M.s(.34,6),16249322,[0,.4,0],[0,0,0],[1,1,.95]],[M.s(.3,6),16777215,[0,.88,.05]],...[-1,1].flatMap(i=>[[M.k(.075,.32,6),16777215,[.13*i,1.34,-.02],[0,0,-.14*i]],[M.k(.035,.24,5),16757700,[.13*i,1.34,.05],[0,0,-.14*i]]]),[M.s(.045,5),16748453,[0,.86,.35]],[M.b(.5,.28,.48,.12),16751706,[0,.34,.01]],...er(.12,.94,.29,.045)]),penguin:It([[M.k(.33,.3,8),4017274,[0,.56,0]],[M.s(.29,6),16777215,[0,.5,.12],[0,0,0],[.95,1.2,.8]],[M.s(.24,6),16777215,[0,.94,.13],[0,0,0],[1.05,.8,.75]],[M.n(.08,.2,6),16753966,[0,.92,.38],[Math.PI/2,0,0]],[M.t(.28,.07,12),16735610,[0,.75,.02],[Math.PI/2,0,0]],[M.b(.44,.08,.34,.03),16753966,[0,.05,.1]],...er(.12,1.02,.28,.042)]),cat:It([[M.s(.34,6),15770714,[0,.4,0]],[M.s(.31,6),16167531,[0,.9,.04],[0,0,0],[1.1,.92,1]],[M.s(.15,6),16773598,[0,.82,.26],[0,0,0],[1.2,.7,.7]],...[-1,1].map(i=>[M.n(.11,.22,4),15044418,[.2*i,1.2,.02],[0,.7,-.2*i]]),[M.k(.06,.3,6),15044418,[.22,.5,-.36],[-.7,0,-.4]],[M.b(.5,.26,.48,.12),5618058,[0,.34,0]],...er(.13,.96,.28,.045)]),bear:It([[M.k(.34,.26,8),12159578,[0,.52,0]],[M.s(.33,6),13212264,[0,1.02,.02],[0,0,0],[1.06,.95,1]],[M.s(.16,6),15916216,[0,.94,.26],[0,0,0],[1.1,.8,.8]],[M.s(.05,6),nr,[0,.99,.4]],[M.s(.11,6),11040840,[.24,1.3,0]],[M.s(.11,6),11040840,[-.24,1.3,0]],[M.t(.27,.08,14),15026253,[0,.78,.02],[Math.PI/2,0,0]],...er(.13,1.08,.3,.042)])},hd=It([[M.s(.29,10),16742954,[0,.98,.06],[0,0,0],[1,.72,1]],[M.c(.36,.36,.05,16),16742954,[0,.97,.1]],[M.b(.08,.1,.5,.03),16777215,[0,1.17,.06]]]),Dl=i=>It([[M.c(.28,.26,.38,11),i.col,[0,.19,0]],[new He(.285,.285,.13,11,1,!0),16774884,[0,.19,0]],[M.c(.255,.255,.1,11),16777215,[0,.43,0]],[new Gr(.19,10).rotateX(-Math.PI/2),i.col,[0,.484,0]]]),qn=(i,t,e)=>new on(i,t,e),ud=It([[qn(.5,.07,.28),4177754,[0,.035,0]],[qn(.12,.078,.285),15398876,[0,.036,0]],[qn(.1,.076,.1),2788419,[.16,.037,0]],[qn(.1,.076,.1),2788419,[-.16,.037,0]]]),fd=It([...[-1,0,1].map(i=>[M.b(.84,1.5,.2,.05),[14674677,15660539,13885935][i+1],[i*.86,.75,0]]),[M.b(2.66,.16,.27,.05),14256714,[0,.34,0]],[M.b(2.66,.16,.27,.05),14256714,[0,1.16,0]],...[-1.1,-.35,.35,1.1].flatMap(i=>[.34,1.16].map(t=>[M.s(.05,6),16769192,[i,t,.14]]))]),dd=It([[M.b(.42,1.75,.5,.1),11187396,[0,.87,0]],[M.b(.52,.2,.6,.07),13226718,[0,1.76,0]],[M.b(.54,.22,.62,.07),9411245,[0,.11,0]]]),pd=It([[M.c(.17,.19,1,7),13208142,[0,.5,0]],[M.c(.15,.17,.06,7),15778953,[0,1.02,0]]]),md=It([[M.c(.14,.2,.6,8),10117688,[0,.3,0]],[M.n(.95,1.05,9),4169562,[0,.98,0]],[M.n(.76,.95,9),5223272,[0,1.52,0]],[M.n(.52,.8,9),6736252,[0,2.04,0]]]),gd=It([[M.s(.5,8),5617002,[0,.3,0],[0,0,0],[1,.75,1]],[M.s(.36,8),6867322,[.38,.24,.12]],[M.s(.05,5),16740239,[.1,.66,.2]],[M.s(.05,5),16767050,[-.22,.55,.26]],[M.s(.05,5),16777215,[.42,.56,.3]]]),RM=It([[new qs(.6,0),12042188,[0,.28,0],[.3,.4,0],[1,.7,.9]],[new qs(.34,0),10463416,[.6,.16,.2],[.2,1,.3]]]),xd=(i,t)=>It([[M.b(2.6,2.1,2.4,.12),i,[0,1.05,0]],[M.c(.02,1.95,1.5,4),t,[0,2.8,0],[0,Math.PI/4,0]],[M.b(.6,1.1,.1,.05),9067066,[.1,.55,1.2]],[M.b(.55,.55,.1,.05),12577023,[-.75,1.35,1.2]],[M.b(.55,.55,.1,.05),12577023,[.85,1.35,1.2]],[M.b(.36,.9,.36,.05),15259848,[.8,3,-.2]]]),_d=It([[M.b(.95,.8,.95,.06),12155199,[0,.4,0]],[M.b(1,.14,1,.04),14262374,[0,.1,0]],[M.b(1,.14,1,.04),14262374,[0,.72,0]],[M.b(.14,.8,1,.04),14262374,[.42,.4,0]],[M.b(.14,.8,1,.04),14262374,[-.42,.4,0]]]),ce=Math.PI,os=(i,t,e)=>Array.from({length:i},(n,s)=>{let r=s/i*ce*2;return e(Math.cos(r)*t,Math.sin(r)*t,r,s)}),Fi=(i,t=32)=>new Hr(i.map(([e,n])=>new Et(e,n)),t),Fl=14081770,W_=14715468,vd=16761911,X_=[12155199,6256824,16249855],sr=[W_,Fl,vd],fa=3358815;function Bl(i,t){let e=[],n=[],s=sr[i];i===0?(e.push([Fi([[0,.3],[1.2,.3],[1.24,.27],[1.24,0]]),9067060],...os(18,1.27,(a,o,l,c)=>[M.b(.12,.36,.43,.04),c%2?13208142:12155456,[a,.18,o],[0,-l,0]])),n.push([M.t(1.34,.045,40),s,[0,.27,0],[ce/2,0,0]],[M.t(1.34,.045,40),s,[0,.09,0],[ce/2,0,0]])):(e.push([Fi([[0,.42],[1.16,.42],[1.22,.36],[1.22,.26],[1.38,.22],[1.44,.16],[1.44,0]]),X_[i]],[M.c(1.18,1.18,.02,32),t,[0,.43,0]]),n.push([M.t(1.41,.055,44),s,[0,.2,0],[ce/2,0,0]],[M.t(1.2,.05,44),s,[0,.42,0],[ce/2,0,0]],...os(12,1.3,(a,o)=>[M.s(.05,6),s,[a,.27,o]])));let r=i?.62:.5;return e.push([M.b(.62,.5,.34,.08),i===2?t:i?fa:9067060,[.62,r,1.16],[-.25,.42,0]],[M.b(.34,.24,.05,.03),i?9434111:16180936,[.64,r+.07,1.35],[-.25,.42,0]]),n.push([M.c(.03,.03,.34,8),s,[.98,r+.22,1.05],[0,0,-.5]],[M.s(.075,10),16731486,[1.06,r+.38,1.05]]),i&&e.push([M.s(.04,8),7208847,[.52,r-.1,1.4]],[M.s(.04,8),16767050,[.65,r-.1,1.36]],[M.s(.04,8),16735598,[.78,r-.1,1.29]]),i===2&&e.push(...os(16,1.43,(a,o,l,c)=>[M.s(.06,7),c%2?16774856:16777215,[a,.31,o]])),{a:e,b:n}}var da=i=>({a:It(i.a),b:It(i.b)}),yd=(i,t)=>{let{a:e,b:n}=Bl(i,t.lite),s=sr[i];return n.push([Fi([[1.12,.44],[1.17,.5],[1.12,.6],[1.02,.62]]),s],[Fi([[0,2.72],[.2,2.7],[.3,2.6],[.34,2.46],[.5,2.4],[.52,2.32],[.36,2.3]]),s]),i||(e.push([M.t(.36,.06,20),13208142,[-1.25,1.35,.3],[0,ce/2,0]],...[0,1,2].map(r=>[M.b(.05,.68,.06,.02),13208142,[-1.25,1.35,.3],[r*1.047,0,0]]),[M.s(.14,10),13208142,[0,2.8,0]]),n.push([M.c(.05,.05,.4,8),s,[-1.05,1.35,.3],[0,0,ce/2]],...[0,1,2,3].map(r=>[new Qi(1.1,.035,6,18,ce*.8),s,[0,1.42,0],[0,r*ce/2,.3]]))),i&&(n.push(...os(6,0,(r,a,o)=>[new Qi(1.13,.05,8,22,ce*.62),s,[0,1.38,0],[0,o,-.24]]),[M.t(1.13,.06,40),s,[0,1.42,0],[ce/2,0,0]]),e.push([M.k(.3,.72,14),i>1?t.col:8361940,[-1.28,1.02,-.62]],[M.c(.13,.13,.05,16),16777215,[.16,2.22,.5],[1.1,0,0]]),n.push([M.t(.31,.035,20),s,[-1.28,.8,-.62],[ce/2,0,0]],[M.t(.31,.035,20),s,[-1.28,1.24,-.62],[ce/2,0,0]],[M.k(.07,.7,8),s,[-.85,1.85,-.42],[0,.6,1]],[M.t(.14,.035,16),s,[.16,2.22,.52],[-.45,0,0]],[M.b(.02,.1,.02,.005),16731486,[.18,2.25,.55],[-.45,0,-.6]])),i>1&&(e.push([M.k(.3,.72,14),t.col,[.35,1.02,-1.36]],[M.s(.2,12),t.col,[0,3.02,0]]),n.push([M.t(.31,.035,20),s,[.35,.8,-1.36],[ce/2,0,0]],[M.t(.31,.035,20),s,[.35,1.24,-1.36],[ce/2,0,0]],[M.k(.07,.7,8),s,[.22,1.85,-.9],[1,0,0]],...os(6,.27,(r,a,o)=>[M.n(.075,.32,6),s,[r,2.86,a],[Math.sin(o)*.3,0,-Math.cos(o)*.3]]),[M.t(.28,.06,22),s,[0,2.72,0],[ce/2,0,0]])),da({a:e,b:n})},Md=(i,t)=>{let{a:e,b:n}=Bl(i,16761994),s=sr[i],r=i===1?14673909:i?16775920:14258e3;return e.push([Fi([[.5,.4],[.42,.62],[.5,.8]]),i?fa:10117688]),(i===1?n:e).push([Fi([[.45,.8],[.74,.88],[1.02,1.15],[1.16,1.55],[1.18,1.82],[1.1,1.84],[1.06,1.6],[.7,1.2]]),r]),n.push([M.t(1.15,.075,40),s,[0,1.84,0],[ce/2,0,0]],[M.t(.98,.045,36),s,[0,1.12,0],[ce/2,0,0]]),e.push([M.b(.34,1.95,.4,.14),i===2?16751178:i?6256824:10117688,[-1.24,1.35,0]],[M.b(1.62,.36,.46,.16),i===2?16751178:i?6256824:12155456,[-.52,2.44,0]]),n.push([Fi([[0,.3],[.18,.28],[.27,.16],[.27,-.12],[.16,-.2]]).translate(0,2.52,0),s],[M.b(.38,.08,.44,.03),s,[-1.24,.82,0]],[M.b(.38,.08,.44,.03),s,[-1.24,1.9,0]]),i&&(e.push([M.c(.34,.2,.5,16),16777215,[1.02,2.32,-.35],[0,0,-.45]],[M.b(.3,.3,.04,.06),9434111,[-.62,2.46,.24]]),n.push([M.t(.34,.04,20),s,[1.13,2.53,-.35],[ce/2,.45,0]],[M.k(.06,.5,8),s,[.62,2.5,-.2],[0,0,1.2]])),i>1&&(e.push([M.s(.26,12),16735610,[0,3.05,0]],[M.k(.04,.16,6),5748842,[.04,3.36,0],[0,0,-.3]],[M.s(.09,8),5748842,[.15,3.38,0],[0,0,0],[1.5,.4,.8]]),n.push([Fi([[.12,2.78],[.32,2.84],[.34,2.9],[.2,2.88]]),s],...os(8,1.17,(a,o)=>[M.s(.07,8),s,[a,1.6,o]]))),{...da({a:e,b:n}),move:It([[M.c(.07,.07,1.2,10),i?Fl:13208142,[0,1.85,0]],...[0,1,2].map(a=>[M.b(.8,.34,.08,.03),i>1?vd:16777215,[Math.cos(a*2.09)*.44,1.45,-Math.sin(a*2.09)*.44],[.25,a*2.09,0]])])}},Sd=(i,t)=>{let{a:e,b:n}=Bl(i,12121576),s=sr[i],r=i>1?16187388:i?4176036:13208142;return e.push([M.b(2.1,.56,1.36,.16),r,[0,.74,0]],[M.b(2.1,.34,1.36,.14),r,[0,2.42,0]],[M.b(1.9,.1,1.2,.04),i?fa:9067060,[0,1.04,0]]),n.push([M.b(2.16,.07,1.42,.03),s,[0,.98,0]],[M.b(2.16,.07,1.42,.03),s,[0,2.24,0]],...[-1,1].flatMap(a=>[-1,1].map(o=>[M.c(.055,.055,1.3,8),s,[a*.95,1.6,o*.58]]))),e.push([M.c(.22,.22,.06,20),16777215,[.62,.76,.69],[ce/2,0,0]]),n.push([M.t(.22,.035,20),s,[.62,.76,.71]],[M.b(.03,.17,.03,.01),16731486,[.66,.81,.74],[0,0,-.6]],[M.k(.08,.5,8),s,[-.72,2.85,-.2]],[M.t(.24,.075,14,ce),s,[-.48,3.12,-.2]]),i||e.push([M.c(.2,.14,.18,12),16180936,[.5,2.68,-.1]]),i&&(e.push([M.k(.24,.5,12),i>1?3529920:10466536,[.5,2.9,-.15],[0,0,ce/2]],[M.b(.7,.22,.05,.05),9434111,[-.42,.78,.69]]),n.push([M.t(.245,.03,16),s,[.32,2.9,-.15],[0,ce/2,0]],[M.t(.245,.03,16),s,[.7,2.9,-.15],[0,ce/2,0]])),i>1&&(e.push([M.c(.2,.2,.62,16),3529920,[-.1,3.1,.25]],[M.c(.09,.2,.22,16),11075568,[-.1,3.52,.25]],[M.c(.205,.205,.24,16),16748453,[-.1,3.1,.25]]),n.push([M.c(.11,.11,.1,12),s,[-.1,3.67,.25]],...[-.85,-.5,.5,.85].map(a=>[M.s(.07,8),s,[a,2.44,.7]]))),{...da({a:e,b:n}),move:It([[M.t(.36,.1,22),s,[0,0,0]],[M.c(.1,.1,.16,12),s,[0,0,0],[ce/2,0,0]],...[0,1].map(a=>[M.b(.66,.08,.08,.02),s,[0,0,0],[0,0,a*ce/2]]),...os(8,.47,(a,o,l)=>[M.b(.15,.15,.15,.03),s,[a,o,0],[0,0,l]])])}},bd=(i,t)=>{let{a:e,b:n}=Bl(i,16762070),s=sr[i],r=i>1?16777215:i?15761316:13208142,a=i>1?16740248:i?14178950:11037242;return e.push([M.b(2.2,.52,1.56,.14),r,[0,.72,0]],[M.b(1.5,.06,1.2,.03),i?fa:9067060,[0,1,0]],[M.b(.36,2.1,.56,.14),a,[-1,1.75,0]],[M.b(.36,2.1,.56,.14),a,[1,1.75,0]],[M.b(2.56,.5,.92,.2),a,[0,2.86,0]]),n.push([M.b(2.26,.07,1.62,.03),s,[0,.94,0]],...[-1,1].map(o=>[M.b(.42,.08,.62,.03),s,[o,2.5,0]]),...[-1,1].map(o=>[M.c(.05,.05,1.5,8),Fl,[o*.72,1.8,.1]]),...[-.9,-.3,.3,.9].map(o=>[M.s(.055,7),s,[o,2.86,.47]])),i&&(e.push([M.b(.9,.24,.05,.05),9434111,[0,2.86,.47]]),n.push([M.c(.13,.13,.5,12),s,[-.8,3.3,-.15]],[M.c(.19,.13,.14,12),s,[-.8,3.6,-.15]])),(i>1||!i)&&e.push([M.t(.33,.12,16),i?16765503:16748453,[.34,3.3,0],[0,0,.5],[1.1,.8,1]],[M.t(.33,.12,16),i?16765503:16748453,[-.34,3.3,0],[0,0,-.5],[1.1,.8,1]],[M.s(.18,10),i?16769658:16740248,[0,3.25,.06]]),i>1&&e.push(...[-.8,-.4,0,.4,.8].map(o=>[M.s(.09,8),16777215,[o,3.12,.4]])),{...da({a:e,b:n}),move:It([[M.c(.13,.13,1,14),Fl,[0,.75,0]],[M.b(1.4,.3,1.16,.1),i>1?16774096:8031152,[0,.2,0]],[M.b(1.44,.12,.3,.03),s,[0,.2,0]]])}},Td=(i,t)=>{let e=[],n=[],s=sr[i],r=[13208142,16249060,16777215][i],a=[2.72,2.9,3][i];e.push([M.b(1.06,.16,2.86,.07),i?16777215:16769460,[0,1.04,0]],[M.b(.84,.96,2.62,.1),r,[0,.5,0]],...[-1,-.5,0,.5,1].map(c=>[M.b(.88,.7,.2,.05),i?t.col:14723176,[.02,.5,c]]),[M.b(.44,.34,.44,.08),fa,[.05,1.28,1.02]],[M.b(.06,.32,.4,.05),10479871,[.2,1.55,1.02],[0,0,-.3]]),n.push(...[-1,1].flatMap(c=>[[M.c(.06,.06,a-1.1,10),i?s:16053492,[-.44,1.1+(a-1.1)/2,c*1.3]],[M.s(.09,8),s,[-.44,1.14,c*1.3]]]),[M.b(1.1,.06,2.92,.03),s,[0,.95,0]]);let o=i?8:6,l=3/o;for(let c=0;c<o;c++){let h=-1.5+l*(c+.5),m=c%2?16777215:t.col;e.push([M.b(1.62,.1,l,.03),m,[.05,a+.06,h],[0,0,.28]],[M.c(l/2,l/2,.06,14),m,[-.74,a-.19,h],[0,0,ce/2]])}return n.push([M.c(.05,.05,3.06,10),s,[.83,a+.29,0],[ce/2,0,0]]),i&&(e.push([M.b(.12,.62,1.9,.1),t.deep,[.3,a+.72,0],[0,0,.06]],[M.b(.05,.42,1.6,.06),16774880,[.23,a+.72,0],[0,0,.06]],...[-.5,0,.5].map(c=>[M.c(.13,.13,.26,12),t.col,[.18,a+.72,c]]),...[-1,1].map(c=>[M.s(.15,10),16773288,[-.62,a-.52,c*1.2]])),n.push(...[-1,1].map(c=>[M.c(.13,.07,.1,10),s,[-.62,a-.36,c*1.2]]))),i>1&&(e.push([M.c(.5,.47,.82,22),t.col,[.1,a+1.62,0]],[new He(.51,.51,.28,22,1,!0),16774884,[.1,a+1.62,0]],[M.c(.2,.2,.04,14),t.lite,[.1,a+2.16,0]],...[-1.2,-.7,.7,1.2].map(c=>[M.s(.09,8),16774856,[-.3,a+.42,c]])),n.push([M.c(.46,.46,.12,22),s,[.1,a+2.08,0]],[M.t(.49,.05,24),s,[.1,a+1.24,0],[ce/2,0,0]],[M.c(.3,.42,.2,18),s,[.1,a+1.12,0]],[M.b(1.02,.12,.1,.04),s,[0,.12,1.32]],[M.b(1.02,.12,.1,.04),s,[0,.12,-1.32]])),da({a:e,b:n})};function wd(i){let t=[];for(let e=1;e<i.length;e++){let[n,s]=i[e-1],[r,a]=i[e],o=Math.hypot(r-n,a-s),l=Math.atan2(r-n,a-s),c=(n+r)/2,h=(s+a)/2,m=Math.cos(l),p=-Math.sin(l);t.push([M.b(.98,.12,o+.5,.05),4148073,[c,.07,h],[0,l,0]]);for(let f of[-1,1]){t.push([M.b(.1,.2,Math.max(.2,o-.7),.04),16757560,[c+m*.47*f,.2,h+p*.47*f],[0,l,0]]);for(let x=.9;x<o-.4;x+=1.6)t.push([M.b(.16,.3,.16,.05),6256824,[n+(r-n)*x/o+m*.5*f,.15,s+(a-s)*x/o+p*.5*f]])}}return It(t)}var Ad=It([[M.c(.2,.2,2.1,12),7309001,[1.9,.75,0],[0,0,Math.PI/2]],[M.t(.24,.07,14),14256714,[1.3,.75,0],[0,Math.PI/2,0]],[M.c(.2,.2,1.4,12),7309001,[2.9,1.35,0]],[M.s(.24,10),7309001,[2.9,.75,0]],[M.s(.24,10),7309001,[2.9,2.02,0]],[M.c(.2,.2,1.5,12),7309001,[3.6,2.02,0],[0,0,Math.PI/2]],[M.s(.24,10),7309001,[4.35,2.02,0]],[M.c(.2,.26,1.3,12),7309001,[4.35,1.3,0]]]),Ed=It([[qn(.7,.1,.24),5595775,[0,.05,0]],[qn(.08,.14,.26),10466525,[.36,.07,0]],[qn(.08,.14,.26),10466525,[-.36,.07,0]]]),Rd=(i,t)=>i===0?Dl(t[0]):i===1?Dl(t[1]):i===3?Dl(t[2]):i===5?Dl(t[3]):It(i===2?[[M.c(.27,.25,.2,11),t[1].col,[0,.1,0]],[M.c(.28,.27,.2,11),t[0].col,[0,.29,0]],[new He(.285,.285,.05,11,1,!0),16777215,[0,.2,0]],[M.c(.24,.28,.07,11),16767050,[0,.43,0]],[M.s(.07,6),16731501,[0,.48,0]]]:i===4?[[M.c(.22,.22,.34,10),3529920,[0,.17,0]],[M.c(.09,.22,.12,10),10483174,[0,.4,0]],[new He(.225,.225,.14,10,1,!0),16748453,[0,.17,0]],[M.c(.1,.1,.07,8),16767050,[0,.47,0]]]:[[qn(.56,.36,.56),16735626,[0,.18,0]],[qn(.6,.1,.6),16746152,[0,.4,0]],[qn(.12,.47,.61),16769658,[0,.235,0]],[qn(.61,.47,.12),16769658,[0,.235,0]],[M.t(.09,.035,8),16767050,[.08,.5,0],[0,0,.5]],[M.t(.09,.035,8),16767050,[-.08,.5,0],[0,0,-.5]]]),Cd=It([[M.b(2.2,1.7,1.9,.3),4165616,[-2.3,1.45,0]],[M.b(.2,.75,1.6,.06),13496319,[-3.36,1.75,0]],[M.b(1,.6,1.96,.05),13496319,[-2.5,1.8,0]],[M.b(4.4,.3,2.1,.08),5991052,[.9,.75,0]],[M.b(4.3,.5,.12,.04),16761466,[.95,1.12,1]],[M.b(4.3,.5,.12,.04),16761466,[.95,1.12,-1]],[M.b(.12,.5,2,.04),16761466,[3.05,1.12,0]],[M.b(.3,.3,1.7,.08),16777215,[-3.35,.75,0]],...[-1,1].flatMap(i=>[-2.3,.2,2.1].map(t=>[M.c(.46,.46,.34,16),2830404,[t,.46,.95*i],[Math.PI/2,0,0]])),...[-1,1].flatMap(i=>[-2.3,.2,2.1].map(t=>[M.c(.2,.2,.38,10),15330805,[t,.46,.95*i],[Math.PI/2,0,0]])),...[-1,1].map(i=>[M.s(.15,8),16769658,[-3.42,1.05,.62*i]])]),Id=It([[M.t(1.5,.13,26),12155199,[0,0,.32]],[M.t(1.5,.13,26),12155199,[0,0,-.32]],[M.c(.22,.22,.95,12),16764746,[0,0,0],[Math.PI/2,0,0]],...[0,1,2,3,4,5,6,7].flatMap(i=>[[M.b(.5,.1,.8,.03),14723176,[Math.cos(i*.785)*1.55,Math.sin(i*.785)*1.55,0],[0,0,i*.785]],[M.b(1.4,.1,.1,.03),13800789,[Math.cos(i*.785)*.75,Math.sin(i*.785)*.75,.32],[0,0,i*.785]]])]),Pd=It([[M.b(.3,1.9,.3,.06),9411245,[0,.95,.62]],[M.b(.3,1.9,.3,.06),9411245,[0,.95,-.62]],[M.b(1.1,.8,1,.12),5210080,[-1.7,.4,0]],[M.b(.9,.3,.1,.04),16769658,[-1.7,.5,.52]],[M.b(.12,.3,.12,.02),16767050,[-1.7,.95,0],[0,0,.5]]]),Ld=It([[M.b(.95,.95,.85,.12),4172386,[0,.5,0]],[M.b(.8,.8,.1,.08),5752443,[0,.5,.41]],[M.t(.17,.045,12),16769658,[0,.52,.48]],[M.b(.5,.06,.1,.02),2055221,[0,.99,0]],[M.b(1.02,.1,.92,.04),3115598,[0,.05,0]]]),Dd=It([[M.b(3.6,.26,2.6,.08),14262374,[0,.13,0]],[M.b(.8,.16,2,.06),16777215,[0,.6,.1]],[M.b(.8,.16,.9,.06),16748453,[0,.92,-.98],[.95,0,0]],[M.b(.82,.06,.3,.02),16748453,[0,.7,.5]],...[[-.34,.9],[.34,.9],[-.34,-.7],[.34,-.7]].map(([i,t])=>[M.b(.09,.4,.09,.02),12155199,[i,.4,t]]),[M.c(.06,.06,3.3,8),16053492,[-1.65,1.8,-1.1]],...[0,1,2,3,4,5,6,7].map(i=>[new ji(1.75,.75,3,1,!0,i*.785,.785),i%2?16777215:16735610,[-1.65,3.5,-1.1]]),[M.s(.12,8),16764746,[-1.65,3.95,-1.1]],[M.c(.3,.24,.5,12),12155199,[1.05,.5,.1]],[M.c(.14,.11,.34,10),16755487,[1.05,.92,.1]],[M.c(.02,.02,.3,6),16731501,[1.1,1.14,.1],[0,0,-.3]]]),Nd=It([[M.b(.27,.17,.08,.05),1315872,[.175,.24,.42]],[M.b(.27,.17,.08,.05),1315872,[-.175,.24,.42]],[M.b(.7,.05,.06,.02),1315872,[0,.3,.41]]]),Ud=It([[M.b(.1,.62,.1,.03),13621478,[0,.3,0]],[M.t(.13,.055,10),13621478,[0,.68,0]],[M.b(.13,.2,.13,.04),16742954,[0,.06,0]]]),Fd=It([[M.b(.95,.42,.95,.06),12155199,[0,.21,0]],[M.b(1,.1,1,.03),16765562,[0,.42,0]],[M.n(.24,.5,12),16731501,[.02,1.86,0]],[M.s(.08,6),16769658,[.02,2.12,0]],[new He(.3,.09,.55,14,1,!0),16765471,[0,1.42,.68],[Math.PI/2,0,0]],[new He(.29,.08,.54,14,1,!0),16773816,[0,1.42,.67],[Math.PI/2,0,0],[-1,1,1]],[M.t(.3,.035,14),16777215,[0,1.42,.95]]]),Nl=(i,t,e)=>[[M.k(.5,.34,14),i,[0,.72,0]],[M.s(.42,12),e,[0,.66,.2],[0,0,0],[1,1.12,.82]],...[-1,1].flatMap(n=>[[M.k(.15,.3,8),i,[.56*n,.84,.1],[-.5,0,.5*n]],[M.c(.2,.22,.26,12),t,[.24*n,.13,.04]]])],Ul=(i,t,e,n)=>[-1,1].flatMap(s=>[[M.s(n,10),16777215,[i*s,t,e],[0,0,0],[1,1.1,.6]],[M.s(n*.62,8),nr,[i*s,t,e+n*.42],[0,0,0],[1,1.1,.5]],[M.s(n*.22,6),16777215,[i*s+n*.25,t+n*.3,e+n*.7]]]),Od=[It([...Nl(10326735,8550581,15326709),[M.s(.4,14),10984664,[0,1.42,0]],[M.s(.34,14),12168934,[0,1.26,.3],[0,0,0],[1.2,.8,.85]],[M.s(.045,6),6971292,[.13,1.38,.57]],[M.s(.045,6),6971292,[-.13,1.38,.57]],[M.b(.09,.11,.05,.02),16777215,[.12,1.05,.52]],[M.b(.09,.11,.05,.02),16777215,[-.12,1.05,.52]],[M.s(.1,8),8550581,[.34,1.72,-.04]],[M.s(.1,8),8550581,[-.34,1.72,-.04]],...Ul(.17,1.56,.3,.085),[M.c(.3,.27,.3,18),16777215,[0,1.92,-.06]],...[0,1,2,3,4].map(i=>[M.s(.19,10),16777215,[Math.cos(i*1.257)*.2,2.16,Math.sin(i*1.257)*.2-.06]]),[M.s(.2,10),16777215,[0,2.24,-.06]],[M.b(.62,.6,.1,.05),16777215,[0,.62,.52],[-.06,0,0]],[M.b(.24,.16,.06,.03),16748453,[0,.55,.59]],[M.n(.12,.2,4),16731501,[.12,1,.5],[0,0,1.57]],[M.n(.12,.2,4),16731501,[-.12,1,.5],[0,0,-1.57]]]),It([...Nl(5221986,4035664,15003824),[M.s(.36,14),6077806,[0,1.44,-.02]],[M.b(.5,.2,.72,.09),6077806,[0,1.38,.42]],[M.b(.48,.13,.66,.06),13624992,[0,1.22,.4]],...[-1,1].flatMap(i=>[.2,.38,.56,.7].map(t=>[M.n(.035,.1,5),16777215,[.21*i,1.27,t],[Math.PI,0,0]])),[M.s(.04,6),3111488,[.12,1.49,.74]],[M.s(.04,6),3111488,[-.12,1.49,.74]],...Ul(.17,1.7,.16,.1),...[0,1,2].map(i=>[M.n(.1,.2,4),4035664,[0,1.2-i*.3,-.5],[-1.2,0,0]]),[M.b(.94,.5,.1,.05),14169167,[0,.84,.46],[-.08,0,0]],[M.b(.1,.56,.06,.02),16769658,[0,.82,.54],[-.08,0,0]],[M.c(.36,.3,.16,18),16777215,[0,1.9,-.06]],[M.c(.4,.38,.1,18),14169167,[0,2.02,-.06]],[M.b(.5,.04,.24,.02),2827328,[0,1.84,.24],[.25,0,0]],[M.s(.07,8),16767050,[0,1.93,.27]]]),It([...Nl(9416920,7772356,16751285),[M.s(.42,14),10206178,[0,1.46,0]],...[-1,1].flatMap(i=>[[M.s(.36,12),9416920,[.52*i,1.5,-.06],[0,-.35*i,0],[.85,1.05,.22]],[M.s(.26,12),16760011,[.53*i,1.49,.01],[0,-.35*i,0],[.8,1.05,.18]]]),[M.k(.12,.3,10),10206178,[0,1.2,.46],[-.35,0,0]],[M.k(.1,.22,10),10206178,[0,.93,.62],[-.7,0,0]],[M.s(.11,8),10206178,[0,.86,.76]],...Ul(.18,1.58,.33,.08),...[0,1,2,3,4,5,6].map(i=>[M.s(.06,8),16777215,[Math.sin((i-3)*.4)*.44,1.08-Math.cos((i-3)*.4)*.06,.1+Math.cos((i-3)*.4)*.4]]),[M.c(.5,.5,.06,20),16740248,[0,1.84,-.06],[-.12,0,0]],[M.c(.26,.3,.24,16),16740248,[0,1.96,-.08],[-.12,0,0]],[M.s(.1,8),16769658,[.24,1.94,.16]],[M.s(.08,8),16777215,[.34,1.9,.08]],[M.c(.56,.7,.36,18,1),16746152,[0,.5,0]]]),It([...Nl(15902272,14256683,16769708),...[0,1,2,3,4,5,6,7,8,9,10].map(i=>[M.s(.2,8),i%2?11884074:13198895,[Math.cos(i*.571)*.4,1.44+Math.sin(i*.571)*.38,-.06]]),[M.s(.38,14),16166990,[0,1.44,.06]],[M.s(.2,10),16772556,[0,1.3,.34],[0,0,0],[1.15,.8,.7]],[M.s(.07,8),8010274,[0,1.4,.47],[0,0,0],[1.2,.8,.8]],...Ul(.15,1.54,.35,.08),[M.b(.86,.56,.1,.05),14693450,[0,.82,.46],[-.08,0,0]],...[.98,.82,.66].map(i=>[M.b(.6,.05,.05,.02),16769658,[0,i,.54],[-.08,0,0]]),[M.b(.3,.1,.3,.04),16767050,[.5,1.1,0]],[M.b(.3,.1,.3,.04),16767050,[-.5,1.1,0]],[M.c(.24,.22,.46,16),14693450,[0,2.02,0]],[M.c(.26,.26,.08,16),16767050,[0,1.84,0]],[M.k(.07,.26,8),16777215,[0,2.4,.1]],[M.k(.05,.7,8),15902272,[.5,.5,-.4],[.5,0,-.7]]])],Bd=It([[M.c(.07,.09,3.3,8),16777215,[-6.3,1.65,0]],[M.c(.07,.09,3.3,8),16777215,[6.1,1.65,0]],[M.s(.14,8),16764746,[-6.3,3.36,0]],[M.s(.14,8),16764746,[6.1,3.36,0]],...Array.from({length:17},(i,t)=>{let e=(t+.5)/17,n=3.2-Math.sin(e*Math.PI)*.55;return[new ji(.24,.5,3,1),[16735610,16763194,3526068,5941503,16777215][t%5],[-6.3+e*12.4,n-.25,0],[Math.PI,0,0],[1,1,.16]]}),...Array.from({length:12},(i,t)=>{let e=o=>3.2-Math.sin(o*Math.PI)*.55,n=t/12,s=(t+1)/12,r=12.4/12,a=e(s)-e(n);return[new on(Math.hypot(r,a),.035,.035),16777215,[-6.3+(n+s)/2*12.4,(e(n)+e(s))/2,0],[0,0,Math.atan2(a,r)]]})]),kd=It([[M.b(1.7,.36,.66,.08),14256714,[0,.18,0]],[M.b(1.8,.1,.76,.04),16761466,[0,.36,0]],...[-.6,-.2,.2,.6].flatMap((i,t)=>[[M.s(.2,6),5748842,[i,.46,.05]],[M.s(.13,7),[16735610,16767050,16777215,13208319][t],[i,.68,.14]],[M.s(.055,5),16756782,[i,.72,.25]],[M.s(.1,6),[16767050,16777215,16748453,16735610][t],[i+.16,.58,-.14]]])]),zd=It([[M.c(.16,.22,.24,10),4872838,[0,.12,0]],[M.c(.065,.08,3.1,8),4872838,[0,1.65,0]],[M.c(.3,.12,.16,12),4872838,[0,3.66,0]],[M.c(.12,.16,.1,10),4872838,[0,3.16,0]]]),Gd=It([[M.s(2,16),16740235,[0,4.2,0],[0,0,0],[1,1.12,1]],...[0,1,2,3,4,5,6,7].map(i=>[M.s(2.03,14),i%2?16777215:16763194,[Math.sin(i*.785)*.06,4.2,Math.cos(i*.785)*.06],[0,i*.785,0],[.2,1.115,1]]),[M.c(.7,.5,.5,14),16769712,[0,1.95,0]],...[0,1,2,3].map(i=>[M.c(.025,.025,1.3,5),16777215,[Math.cos(i*1.57+.78)*.5,1.35,Math.sin(i*1.57+.78)*.5]]),[M.b(1,.7,1,.12),12155199,[0,.45,0]],[M.b(1.1,.14,1.1,.05),16765562,[0,.8,0]]]),Vd=It([[M.b(3,.5,3,.12),9411245,[0,.25,0]],[M.b(2.3,.8,2.3,.12),15659768,[0,.85,0]],[M.b(1.3,.4,.1,.05),16764746,[0,.86,1.17]]]);var Hd="float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}",rr=i=>{let t=new At(i);return new U(t.r,t.g,t.b)},Wd=`vec3 shade(vec2 p,float T){vec2 q=p*.42+vec2(T*.04,-T*.10);float a=ns(q),b=ns(q*2.3+a*1.6-T*.08),c=ns(q*5.+b*2.+T*.15);float w=a*.55+b*.3+c*.15;vec3 k=mix(deep,mid,smoothstep(.22,.62,w));k=mix(k,lite,smoothstep(.62,.86,w)*.55);
 float e=.12;float dx=ns((p+vec2(e,0.))*1.1+vec2(0.,-T*.25))-ns(p*1.1+vec2(0.,-T*.25)),dz=ns((p+vec2(0.,e))*1.1+vec2(0.,-T*.25))-ns(p*1.1+vec2(0.,-T*.25));vec3 n=normalize(vec3(-dx*3.2,1.,-dz*3.2));float s=pow(max(dot(n,normalize(vec3(-.35,.86,.38))),0.),60.);return k+vec3(1.,.97,.92)*s*.75;}`;function Ch(i){return new gn({uniforms:{T:{value:0},deep:{value:rr(i.deep)},mid:{value:rr(i.col)},lite:{value:rr(i.lite)}},vertexShader:"uniform float T;varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);p.y+=sin(p.x*.8+T*1.3)*.05+sin(p.z*1.1-T*1.6)*.05;w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float T;uniform vec3 deep,mid,lite;varying vec3 w;${Hd}${Wd}void main(){vec3 k=shade(w.xz,T);float f=1.-smoothstep(0.,.5+.25*ns(w.xz*2.+T*.5),${(-8.6-.1).toFixed(2)}-w.z);k=mix(k,mix(lite,vec3(1.),.55),f*.8);gl_FragColor=vec4(k,1.);
#include <colorspace_fragment>
}`})}function Xd(i,t){return new gn({transparent:!0,depthWrite:!1,uniforms:{T:{value:0},L:{value:[0,0,0,0,0]},deep:{value:rr(i.deep)},mid:{value:rr(i.col)},lite:{value:rr(i.lite)}},vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float T;uniform float L[5];uniform vec3 deep,mid,lite;varying vec3 w;${Hd}${Wd}
float gap(float x,float l,vec2 p){if(l<.01)return 9.;vec2 d=(p-vec2(x,${(-8.6-.3).toFixed(2)}))*vec2(1.08,.8);return length(d)-(.7+l*5.6);}
void main(){vec2 p=vec2(w.x-(${t.toFixed(1)}),w.z);vec2 q=p+(vec2(ns(p*1.3+T*.12),ns(p*1.3+7.-T*.1))-.5)*1.5;float d=9.;${je.map((e,n)=>`d=min(d,gap(${e.toFixed(1)},L[${n}],q));`).join("")}
if(d>.05)discard;float e=smoothstep(.05,-.10,d);vec3 k=shade(w.xz*1.25+vec2(0.,-T*.7),T*1.5);k=mix(k,lite*1.05,smoothstep(-.34,-.06,d)*.75);gl_FragColor=vec4(k,e);
#include <colorspace_fragment>
}`})}var zt=(i,t)=>i+Math.random()*(t-i);var ar=new U,Ih=new an,Ph=new U,or=new se,Yd=new mn,Me=Math.PI,ls='"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif',Oi=i=>i>=1e8?(i/1e8).toFixed(i>=1e9?1:2)+"\u4EBF":i>=1e4?(i/1e4).toFixed(i>=1e6?0:1).replace(/\.0$/,"")+"\u4E07":String(Math.floor(i)),Y_=Object.fromEntries(Dn.map(i=>[i.id,i])),qd=(i,t)=>{let e=Y_[i].p;for(let n=1;n<e.length;n++){let s=e[n-1],r=e[n],a=Math.hypot(r[0]-s[0],r[1]-s[1]);if(t<=a||n===e.length-1){let o=Math.min(1,t/a);return[s[0]+(r[0]-s[0])*o,s[1]+(r[1]-s[1])*o,Math.atan2(r[0]-s[0],r[1]-s[1])]}t-=a}},Lh=class{constructor(t,e,n,s,r=!0){this.m=new Ri(e,n,s),this.m.castShadow=r,this.m.receiveShadow=!0,this.m.frustumCulled=!1,this.m.count=0,this.n=0,this.c=null,this.max=s,t.add(this.m)}put(t,e,n,s=0,r=1,a=0,o=0){this.n>=this.max||(or.compose(ar.set(t,e,n),Ih.setFromEuler(Yd.set(a,s,o)),Ph.setScalar(r)),this.m.setMatrixAt(this.n++,or))}tint(t){if(!this.c){this.c=new At(1,1,1);for(let e=0;e<this.max;e++)this.m.setColorAt(e,this.c)}this.m.setColorAt(this.n-1,t)}flush(){this.m.count=this.n,this.c&&(this.m.instanceColor.needsUpdate=!0),this.m.instanceMatrix.needsUpdate=!0,this.n=0}},kl=class{constructor(t,e){let n=this.r=new wl({canvas:t,antialias:!e,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=ts,n.toneMapping=Qr,n.toneMappingExposure=1.02;let s=this.sc=new Bs;s.background=new At(10476718),s.fog=new Dr(11133626,62,110),this.cam=new tn(30,1,1,200),this.look=new U(0,0,0),this.hall=0,this.zoom=1,this.t=0,this.fly=[],this.fx=[],this.ups=[],this.shake=0,this.low=e,this.base=this.level=e?1:0,this.warm=this.slow=this.fine=this.fail=0,this.pick=[],this.sky(),s.add(new Zr(15004927,13213808,.95));let r=this.sun=new jr(16770746,3.1);r.castShadow=!0,r.shadow.mapSize.set(e?1024:2048,e?1024:2048);let a=r.shadow.camera;a.left=a.bottom=-17,a.right=a.top=17,a.near=5,a.far=90,r.shadow.bias=-6e-4,r.shadow.normalBias=.035,s.add(r,r.target),this.mat=Ol(),this.shiny=Ol({roughness:.24}),this.metal=Ol({roughness:.24,metalness:.62}),this.world(),this.hero=Rh(this.mat),this.hero.g.scale.setScalar(1.3),s.add(this.hero.g),this.shades=new ae(Nd,this.shiny),this.shades.visible=!1,this.hero.head.add(this.shades);let o=(c,h,m=this.mat,p=!0)=>new Lh(s,c,m,h,p);this.jars=[500,400,400,400,400,400,400].map((c,h)=>o(Rd(h,ke),c,this.shiny)),this.bills=o(ud,360),this.panels=o(fd,40),this.slats=o(Ed,520,this.mat,!1),this.ducks=o(ir.duck,14),this.hats=o(hd,20),this.tools=o(Ud,20,this.shiny),this.callers=o(Fd,4),this.frogs=o(ir.frog,4),this.pigs=o(ir.pig,4),this.bears=o(ir.bear,2),this.folk=Object.fromEntries(["duck","pig","frog","bunny","penguin","cat"].map(c=>[c,o(ir[c],60)]));let l=[["duck","duck","bunny","penguin"],["pig","pig","cat","bunny"],["frog","frog","penguin","cat"],[]];this.line=ke.map((c,h)=>({mix:l[h],q:h<3?Array.from({length:10},(m,p)=>this.person(l[h],p)):[],out:[],t:0})),this.dots=new Ri(new Vn(1,7,6),new cn({roughness:.4}),260),this.dots.frustumCulled=!1,this.dots.setColorAt(0,new At(1,1,1)),s.add(this.dots),this.vips=Od.map(c=>{let h=new ae(c,this.mat);return h.castShadow=h.receiveShadow=!0,h.visible=!1,h.scale.setScalar(1.9),s.add(h),h}),this.vb=this.card(256,190,3.3),this.vg=null,this.decor(),this.pills=new Map,this.boosts=Array.from({length:9},()=>this.badge("\u52A0\u901F")),this.warn=this.sprite(this.tex(128,128,c=>{c.fillStyle="#ff4a3a",c.strokeStyle="#fff",c.lineWidth=9,c.beginPath(),c.arc(64,64,52,0,7),c.fill(),c.stroke(),c.fillStyle="#fff",c.font="900 84px sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText("!",64,68)}),1.5,1.5),this.tags=ke.map(()=>this.card(320,96,3.2)),this.ring=new ae(new Wr(.9,1,48).rotateX(-Me/2),new Gn({color:16769354,transparent:!0,depthWrite:!1})),this.ring.visible=!1,s.add(this.ring)}person(t,e){return{k:t[Math.random()*t.length|0],x:-1.3-e*1.02,s:zt(.92,1.14),p:zt(0,6),c:new At().setHSL(zt(0,1),.5,zt(.86,1)).lerp(new At(1,1,1),.35)}}tex(t,e,n){let s=document.createElement("canvas");s.width=t,s.height=e,n(s.getContext("2d"),t,e);let r=new Xs(s);return r.colorSpace=Ze,r.anisotropy=4,r}sprite(t,e,n){let s=new Ur(new Hs({map:t,depthTest:!1,depthWrite:!1,toneMapped:!1}));return s.scale.set(e,n,1),s.renderOrder=8,s.visible=!1,this.sc.add(s),s}card(t,e,n){let s=document.createElement("canvas");s.width=t,s.height=e;let r=new Xs(s);return r.colorSpace=Ze,{c:s,t:r,m:this.sprite(r,n,n*e/t),s:""}}badge(t){return this.bt=this.bt||this.tex(160,64,e=>{e.fillStyle="#ff8a1f",e.strokeStyle="#fff",e.lineWidth=6,e.beginPath(),e.roundRect(5,5,150,54,22),e.fill(),e.stroke(),e.fillStyle="#fff",e.font=`900 34px ${ls}`,e.textAlign="center",e.textBaseline="middle",e.fillText("\u25B2 "+t,80,34)}),this.sprite(this.bt,1.5,.6)}mesh(t,e,n,s,r=this.mat,a=!0,o=this.sc){let l=new ae(t,r);return l.position.set(e,n,s),l.castShadow=a,l.receiveShadow=!0,o.add(l),l}many(t,e,n=!0){let s=new Ri(t,this.mat,e.length);return e.forEach(([r,a,o=1,l=0,c=0],h)=>s.setMatrixAt(h,or.compose(ar.set(r,c,a),Ih.setFromEuler(Yd.set(0,l,0)),Ph.setScalar(o)))),s.castShadow=n,s.receiveShadow=!0,s.computeBoundingSphere(),this.sc.add(s),s}plane(t,e,n,s,r,a,o,l){o&&(n.wrapS=n.wrapT=Ds,n.repeat.set(o,l));let c=new ae(new ln(t,e).rotateX(-Me/2),new cn({map:n,roughness:.95}));return c.position.set(s,r,a),c.receiveShadow=!0,this.sc.add(c),c}sky(){let t=new Bs,e=new Vn(20,24,16),n=e.attributes.position,s=new Float32Array(n.count*3),r=new At(12575999),a=new At(16774106),o=new At(12163698),l=new At;for(let h=0;h<n.count;h++){let m=n.getY(h)/20;l.copy(a).lerp(m>0?r:o,Math.min(1,Math.abs(m)*1.6)),s.set([l.r,l.g,l.b],h*3)}e.setAttribute("color",new ze(s,3)),t.add(new ae(e,new Gn({vertexColors:!0,side:We})));for(let[h,m,p,f,x,v]of[[-9,12,8,7,5,7],[10,9,6,3,6,4],[0,10,-12,9,2,3]]){let d=new ae(new ln(f,x),new Gn({color:new At(v,v*.97,v*.9),side:En}));d.position.set(h,m,p),d.lookAt(0,0,0),t.add(d)}let c=new js(this.r);this.sc.environment=c.fromScene(t,.03).texture,this.sc.environmentIntensity=.42,c.dispose()}floor(t,[e,n,s,r]){return this.tex(512,512,(a,o)=>{a.fillStyle=e,a.fillRect(0,0,o,o);let l=t===3?[2,4]:[2,2],c=o/l[0],h=o/l[1];for(let m=0;m<l[0];m++)for(let p=0;p<l[1];p++){let f=m*c+5,x=p*h+5,v=c-10,d=h-10,g=S=>{a.beginPath(),t===1?(a.moveTo(f+v/2,x+S),a.lineTo(f+v-S,x+d/2),a.lineTo(f+v/2,x+d-S),a.lineTo(f+S,x+d/2),a.closePath()):t===2?a.arc(f+v/2,x+d/2,v/2-S,0,7):a.roundRect(f+S,x+S,v-S*2,d-S*2,20)};a.fillStyle=r,g(-1),a.fill();let _=a.createLinearGradient(f,x,f+v,x+d);_.addColorStop(0,n),_.addColorStop(1,(m+p)%2?s:e),a.fillStyle=_,g(4),a.fill(),a.lineWidth=5;let w=a.createLinearGradient(f,x,f+v,x+d);w.addColorStop(0,"rgba(255,255,255,.75)"),w.addColorStop(.45,"rgba(255,255,255,0)"),w.addColorStop(1,"rgba(90,50,20,.16)"),a.strokeStyle=w,g(8),a.stroke()}})}blob(t,e,n,s){this.soft=this.soft||this.tex(128,128,a=>{let o=a.createRadialGradient(64,64,20,64,64,64);o.addColorStop(0,"rgba(70,35,20,1)"),o.addColorStop(1,"rgba(70,35,20,0)"),a.fillStyle=o,a.fillRect(0,0,128,128)});let r=new ae(new ln(n*2,n*2).rotateX(-Me/2),new Gn({map:this.soft,transparent:!0,opacity:.38,depthWrite:!1}));return r.position.set(t,.02,e),s.add(r),r}device(t,e){let n=new Ee,s=new ae(void 0,this.mat),r=new ae(void 0,this.metal),a=new ae(void 0,this.metal),o=[];for(let l of[s,r,a])l.castShadow=l.receiveShadow=!0;return n.add(s,r),n.move=a,n.tier=-1,n.set=l=>{if(n.tier===l)return!1;let c=n.tier;n.tier=l;let h=o[l]=o[l]||t(l);return s.geometry=h.a,r.geometry=h.b,h.move&&(a.geometry=h.move),c>=0},n.set(0),e.add(n),n}world(){let t=1.5*14,e=56,n=7.6- -8.6,s=(7.6+-8.6)/2,r=(d,g,_,w)=>(S,E,A)=>{S.fillStyle=d,S.fillRect(0,0,E,A);for(let u=0;u<_;u++){S.fillStyle=g[u%g.length];let y=zt(0,E),I=zt(0,A),R=zt(w*.4,w);S.beginPath();for(let N of[-E,0,E])for(let O of[-A,0,A])S.moveTo(y+N+R,I+O),S.arc(y+N,I+O,R,0,7);S.fill()}};this.plane(160,110,this.tex(256,256,r("#7fcb71",["#88d37a","#76c26a","#90da82"],60,26)),t,-.12,0,14,10),[["#eccd9c","#f3d9ae","#e6c48e","rgba(190,142,88,.5)"],["#f6dc8e","#fae6a8","#efd078","rgba(200,145,35,.45)"],["#c4e6dc","#d6f0e8","#b3dbcf","rgba(70,150,135,.4)"],["#d9b8a4","#e5c9b8","#cba690","rgba(120,70,50,.42)"]].forEach((d,g)=>this.plane(14-.3,n,this.floor(g,d),g*14,0,s,5,6));let a=this.tex(256,256,d=>{let g=d.createImageData(256,256);for(let _=0;_<256;_++)for(let w=0;w<256;w++){let S=Math.min(w,255-w)/34,E=Math.min(_,255-_)/30,A=Math.max(0,1-S)**2+Math.max(0,1-E)**2;g.data.set([90,45,20,Math.min(1,A)*105],(_*256+w)*4)}d.putImageData(g,0,0)});ke.forEach((d,g)=>{let _=new ae(new ln(14-.4,n).rotateX(-Me/2),new Gn({map:a,transparent:!0,depthWrite:!1}));_.position.set(g*14,.012,s),this.sc.add(_)}),this.plane(e+40,3.6,this.tex(256,256,(d,g,_)=>{r("#d9d0e2",["#e0d8e8","#d1c7da"],30,24)(d,g,_),d.strokeStyle="rgba(140,125,160,.35)",d.lineWidth=4;for(let w=0;w<4;w++)for(let S=-1;S<3;S++)d.strokeRect(S*128+w%2*64,w*64,128,64)}),t,.01,7.6+1.8,30,1.4),this.mesh(new on(e+40,.16,.3),t,.06,7.6+3.7,new cn({color:16118008}),!1),this.plane(e+40,4.6,this.tex(256,128,(d,g,_)=>{r("#8d8aa3",["#9592ab","#86839c"],26,16)(d,g,_),d.fillStyle="#fff3c4",d.fillRect(60,_/2-5,130,10)}),t,.005,7.6+6.1,26,1),this.lakes=[],this.spills=[];let o=[];ke.forEach((d,g)=>{let _=Ch(d),w=new ae(new ln(14-.5,11,24,20).rotateX(-Me/2),_);w.position.set(g*14,.95,-8.6-5.6),this.sc.add(w),this.lakes.push(_),this.mesh(new on(14-.5,1,.2),g*14,.42,-8.6-.22,new cn({color:d.col,roughness:.3}),!1);let S=Xd(d,g*14),E=new ae(new ln(13,n-.4).rotateX(-Me/2),S);E.position.set(g*14,.035,s),E.renderOrder=1,this.sc.add(E),this.spills.push(S);for(let A=0;A<=5;A++)o.push([g*14-5.5+A*2.2,-8.6]);for(let A of[-1,1])for(let u=0;u<3;u++)o.push([g*14+A*(5.9+u*.4),-8.6])}),this.many(dd,o),this.mesh(It(Array.from({length:5},(d,g)=>[M.b(.7,1.9,11.4,.15),12759446,[g*14-14/2,.6,-8.6-5.7]])),0,0,0);let l=[],c=(d,g,_,w,S)=>{let E=Math.hypot(_-d,w-g),A=Math.round(E/.37);for(let u=0;u<=A;u++){let y=d+(_-d)*u/A,I=g+(w-g)*u/A;(!S||!S(y,I))&&l.push([y,I,zt(.94,1.06),zt(0,6)])}};for(let d=0;d<5;d++){let g=d*14-14/2,_=d>0&&d<4;c(g,-8.6+.4,g,7.6,_?(w,S)=>Math.abs(S-bn)<1.5||Math.abs(S-.2)<.6:null)}for(let d=0;d<4;d++)c(d*14-14/2,7.6,d*14+14/2,7.6,g=>Math.abs(g-d*14)<2);this.many(pd,l),this.gates=[0,1,2].map(d=>{let g=new Ee;g.position.set(d*14+14/2,0,bn);let _=this.mesh(It([[M.b(2.9,.9,.22,.06),15043132,[0,.62,0]],[M.b(2.9,.14,.28,.05),16761466,[0,.98,0]],[M.b(2.9,.14,.28,.05),16761466,[0,.28,0]],[M.b(.5,.5,.3,.1),12042447,[0,.64,.06]]]),0,0,0,this.mat,!0,g);return _.rotation.y=Me/2,this.sc.add(g),g});let h=-8.6-13;this.mesh(It([[M.b(e+26,6,2.4,.4),12897755,[t,2.4,h]],[M.b(e+27,.8,3.2,.3),14936561,[t,5.6,h]],...Array.from({length:10},(d,g)=>[M.b(1.5,7.2,3.2,.3),11122120,[t-31.5+g*7,3,h]])]),0,0,0),this.falls=ke.map((d,g)=>{let _=Ch(d),w=new ae(new ln(4.4,5.4,6,10),_);return w.position.set(g*14,2.8,h+1.3),this.sc.add(w),this.lakes.push(_),w});let m=[],p=[];for(let d=0;d<150;d++){let g=Math.random(),_=g<.5,w=_?Math.random()<.5?zt(-24,-8.4):zt(3.6*14,66):zt(-20,62),S=_?zt(-8.6-8,7.6-.5):zt(7.6+9.4,7.6+20);(Math.random()<.7?m:p).push([w,S,zt(.85,1.4),zt(0,6)])}for(let d=0;d<70;d++)m.push([zt(-22,64),zt(h-12,h-2.4),zt(1,1.7),zt(0,6)]);this.many(md,m),this.many(gd,p),[[16773596,15033679],[14676223,5211097],[16638954,11561680],[15333340,5222010]].forEach(([d,g],_)=>this.many(xd(d,g),[0,1,2].map(w=>[-12+(w*4+_)*6.4,7.6+11.5,1.15,Me]))),this.many(_d,ke.flatMap((d,g)=>[[-5.1,5.9,1,.2],[-4.1,6.2,.85,.7],[-4.8,5.95,.8,.5,.8],...g%2?[[5,-7.2,.9,.3]]:[]].map(([_,w,S,E,A])=>[_+g*14,w,S,E,A])));let f=d=>new cn({color:d,roughness:.18,emissive:d,emissiveIntensity:.22}),x=new qr({color:14677247,transparent:!0,opacity:.3,roughness:.06,clearcoat:1,depthWrite:!1}),v=this.tex(128,128,(d,g)=>{d.fillStyle="#8f9bb5",d.beginPath(),d.roundRect(2,2,g-4,g-4,16),d.fill(),d.strokeStyle="#fff",d.lineWidth=6,d.setLineDash([16,10]),d.beginPath(),d.roundRect(10,10,g-20,g-20,12),d.stroke()});this.kit=ke.map((d,g)=>{let _=be[g],w=new Ee,S={g:w,pop:{},pump:new Ee,mach:new Ee,rail:{},pads:[_.po,_.mo].filter(Boolean).map(u=>{let y=new ae(new ln(2,2).rotateX(-Me/2),new cn({map:v,transparent:!0,roughness:.9}));return y.position.set(u[0],.03,u[1]),y.receiveShadow=!0,w.add(y),y})};w.position.x=g*14,this.sc.add(w),w.add(S.pump,S.mach);let E=g===1?{col:16747066,deep:12144666,lite:16765088}:g===3?{col:16735626,deep:11020885,lite:16762070}:d;S.win=this.device(u=>Td(u,E),w),S.win.position.set(_.win[0],0,_.win[1]),S.win.rotation.y=Me/2,S.safe=this.mesh(Ld,_.cash[0],0,_.cash[1],this.mat,!0,w),S.shade=[this.blob(..._.pump,2.3,w),_.m&&this.blob(..._.m,2.3,w)],S.liq=this.mesh(new He(.92,.92,1.5,26),0,1,0,f(d.col),!0,S.pump);let A=this.mesh(new Vn(1.08,26,18),0,1.4,0,x,!1,S.pump);if(A.scale.y=1.05,S.pd=this.device(u=>yd(u,d),S.pump),this.mesh(Ad,0,0,0,this.mat,!0,S.pump).rotation.y=Me/2,S.pump.position.set(_.pump[0],0,_.pump[1]),g){let u=[0,Md,Sd,bd][g];S.mach.position.set(_.m[0],0,_.m[1]),S.md=this.device(y=>u(y,d),S.mach),S.move=S.md.move,S.mach.add(S.move),g===1&&this.mesh(new He(1,.8,.5,24),0,1.44,0,f(16742970),!1,S.mach),g===2&&(S.move.position.set(0,2.4,.72),S.tubes=[-.62,0,.62].map((y,I)=>(this.mesh(new He(.27,.27,1.44,14),y,1.6,0,x,!1,S.mach),this.mesh(new He(.21,.21,1.3,14),y,1.6,0,f([16748453,3529920,16763194][I]),!0,S.mach)))),g===3&&(S.move.position.y=1.3)}return S}),this.wheel=new Ee,this.wheel.position.set(28-4.1,0,-2.4),this.mesh(Pd,0,0,0,this.mat,!0,this.wheel),this.spin=this.mesh(Id,0,1.85,0,this.mat,!0,this.wheel),this.sc.add(this.wheel),this.lorry=this.mesh(Cd,42,0,7.6+2.6),this.deck=this.mesh(Dd,42-3.6,0,3.4)}decor(){let t=this.dec=us.map(()=>{let l=new Ee;return l.visible=!1,this.sc.add(l),l}),e=(l,c,h,m,p,f=1,x=this.mat)=>{let v=this.mesh(c,h,m,p,x,!0,l);return v.scale.setScalar(f),v};for(let l=0;l<4;l++){e(t[0],Bd,l*14,0,-8.6+.5);for(let c of[-5.2,-3.2,3.2,5.2])e(t[1],kd,l*14+c,0,7.6+.55)}let n=new Gn({color:new At(1.25,1.08,.7)}),s=[];for(let l=0;l<5;l++){let c=l*14-14/2;if(e(t[2],zd,c,0,7.6+.5),e(t[2],M.s(.3,12),c,3.4,7.6+.5,1,n).castShadow=!1,l<4)for(let h=1;h<20;h++)s.push([c+h/20*14,3.3-Math.sin(h/20*Me)*.8,7.6+.5])}let r=new Ri(new Vn(.1,7,6),n,s.length);s.forEach((l,c)=>r.setMatrixAt(c,or.makeTranslation(...l))),r.frustumCulled=!1,t[2].add(r),this.ship=e(t[3],Gd,0,5,-8.6-7,.8);let a=new cn({color:16762163,metalness:.85,roughness:.26}),o=Rh(a).g;o.position.set(-4.5,1.05,1.6),o.scale.setScalar(1.05),t[4].add(o),e(t[4],Vd,-4.5,0,1.6,.82)}watch(t){if(this.warm+=t,!(this.warm<3e3||t>200)){if(this.slow=this.slow?this.slow*.97+t*.03:t,this.slow>21.5&&this.level<3)return this.up&&this.fail++,this.up=0,this.set(this.level+1);this.fine=this.slow<17.8?this.fine+t:0,this.level>this.base&&this.fine>9e3&&this.fail<2&&(this.up=1,this.set(this.level-1))}}set(t){this.level=t,this.warm=this.slow=this.fine=0,this.ease()}ease(){let t=this.level;this.r.setPixelRatio(Math.min(this.dpr,[9,1.5,1.2,1][t])),this.r.setSize(this.w,this.h,!1);for(let s of Object.values(this.folk))s.m.castShadow=t<1;let e=this.sun.shadow,n=t>1||this.low?1024:2048;e.mapSize.x!==n&&(e.mapSize.set(n,n),e.map&&(e.map.dispose(),e.map=null))}resize(t,e,n){this.dpr=n,this.w=t,this.h=e,this.fail=0,this.set(this.base);let s=t/e,r=Math.tan(Me/12);this.cam.aspect=s,this.cam.updateProjectionMatrix(),this.tall=s<.8,this.dist=Math.max(6.25/(r*s),(this.tall?21.5:25)*.83/2/r),this.lz=this.tall?1.2:2.6,this.off=[0,Math.sin(.98),Math.cos(.98)]}screen(t,e,n){return ar.set(t,e,n).project(this.cam),[(ar.x+1)/2*this.w,(1-ar.y)/2*this.h]}hit(t,e){let n=null;for(let s of this.pick){let[r,a]=this.screen(...s.p),o=Math.hypot(r-t,(a-e)*.8);o<(s.r||52)&&(!n||o<n.d)&&(n={d:o,id:s.id})}return n&&n.id}toss(t,e,n,s={}){this.fly.length<130&&this.fly.push({type:t,a:e,b:n,t:-(s.wait||0),d:s.d||.34,h:s.h??1.6,sp:zt(-6,6),done:s.done})}puff(t,e,n,s,r,a={}){for(let o=0;o<s&&this.fx.length<250;o++){let l=zt(0,6.28),c=zt(.3,1)*(a.v||3);this.fx.push({x:t,y:e,z:n,vx:Math.cos(l)*c+(a.x||0),vy:zt(.4,1)*(a.up??4),vz:Math.sin(l)*c+(a.z||0),g:a.g??11,t:0,life:zt(.4,.9)*(a.life||1),s:zt(.05,.13)*(a.s||1),c:new At(r)})}}sees(t){return Math.abs(t*14-this.look.x)<14*1.15}event(t,e){let n=t.i??(t.o&&t.o.i)??0,s=be[n],r=n*14,a=e.s.st,o=this.sees(n),l=this.kit[n],c=(m,p)=>{let f=qi(m);return[r+f[0],p,f[1]]},h=()=>[e.x-Math.sin(e.a)*.7,1.5+Math.min(4,e.bag.length*.13),e.z-Math.cos(e.a)*.7];if(t.k==="boss"&&(this.party=12),t.k==="perk"&&this.puff(e.x,1.4,e.z,36,16767050,{v:4,up:7,s:1.4}),!!o){if(t.k==="take"&&this.toss(Un(t.key),c(t.key,.8),h,{d:.2,h:.9}),t.k==="put"&&this.toss(Un(t.key),h(),c(t.key,t.key[0]==="w"?1.4:1.9),{d:.22,h:1.1}),t.k==="pump"&&(l.puls=1,this.toss(s.raw,[r+s.pump[0],1,s.pump[1]+1.2],c("r"+n,.6+Math.min(6,a["r"+n]/9*.5)),{d:.3,h:1.1})),t.k==="make"&&(l.beat=1,this.toss(s.out,[r+s.m[0],1.2,s.m[1]+1.1],c("p"+n,.6+Math.min(6,a["p"+n]/9*.5)),{d:.32,h:1.3})),t.k==="sell"){let m=this.vg&&!this.vg.out&&this.vg.i===n?this.vg:null,p=[r+s.cash[0]+zt(-.4,.4),.5,s.cash[1]+zt(-.3,.3)],f=this.line[n];if(m)this.toss(s.out,[r,1.4,s.win[1]],[m.x,2.4,7.6+2],{d:.4,h:2,done:()=>this.toss("b",[m.x,2,7.6+2],p,{d:.4,h:2.2})});else if(f.t<=0&&f.q.length){f.t=.2;let x=f.q.shift();x.got=s.out,x.hop=1,f.out.push(x),f.q.push({...this.person(f.mix,0),x:-14/2-.4}),this.toss(s.out,[r,1.4,s.win[1]],[r+x.x,1.2,7.6+1.5],{d:.22,h:1}),this.toss("b",[r+x.x,1.2,7.6+1.5],p,{d:.45,h:2.2})}else this.toss("b",[r-1,1.2,7.6+1.4],p,{d:.45,h:2.2})}if(t.k==="load"&&this.toss(6,c("w3",1.4),[this.lorry.position.x+zt(-.4,2),1.5,7.6+2.6],{d:.35,h:1.8}),t.k==="paid")for(let m=0;m<14;m++)this.toss("b",[r-4,1.5,7.6+2],[r+s.cash[0]+zt(-.6,.6),.3,s.cash[1]+zt(-.5,.5)],{d:.5,h:3,wait:m*.04});if(t.k==="cash"&&this.toss("b",[r+s.cash[0]+zt(-.5,.5),.4,s.cash[1]],()=>[e.x,1.3,e.z],{d:.24,h:1.3}),t.k==="till"&&Math.random()<.2&&this.puff(r+s.cash[0],1.1,s.cash[1],2,8257456,{v:.6,up:3.4,g:4}),t.k==="gold"&&this.puff(r,1.8,s.win[1]+.6,5,16767050,{v:1.6,up:5,s:1.3}),t.k==="level"){let m=t.o.at,p=t.mark;l.pop[t.o.k]=1,this.puff(r+m[0],1.2,m[1],p?60:9,p?16769658:16773296,{v:p?6:3,up:p?9:5,s:p?1.7:1}),p&&(this.puff(r+m[0],.4,m[1],20,16777215,{v:5,up:3,s:2.2,g:3}),this.shake=.15)}if(t.k==="buy"&&t.o.at){let m=t.o.at;this.puff(r+m[0],.5,m[1],36,t.o.auto?5945599:16767050,{v:5,up:7,s:1.3}),this.puff(r+m[0],.3,m[1],14,16777215,{v:4,up:3,s:2,g:3}),l.pop[t.o.id[0]]=1,this.shake=.1}t.k==="panel"&&this.toss("p",[r+Si[0],.6,Si[1]],h,{d:.25}),t.k==="fixed"&&this.puff(r+je[t.slot],1,-8.6+.4,16,8257456,{v:3,up:5}),t.k==="open"&&(this.puff(r-14/2,.8,bn,50,16767050,{v:6,up:8,s:1.4}),this.shake=.2),t.k==="vipok"&&this.vg&&(this.vg.hop=1.7,this.puff(this.vg.x,4,7.6+2,40,[16735610,16767050,5951999][t.kind%3],{v:5,up:7,s:1.6}))}}draw(t,e,n,s){let r=this.t+=e,a=t.s,o=this.hero,l=a.boss&&this.rest;this.shake=Math.max(0,this.shake-e),l?this.tour=(this.tour||0)+e:this.tour=0;let c=(a.open-1)*14,h=n?.6:l&&this.tour<6?.62:l?1.12:1,m=n?t.x+.3:l?this.tour<6?39:c/2+Math.cos((this.tour-6)*.14)*c/2:this.hall*14,p=n?t.z-1:l&&this.tour<6?2.6:this.lz,f=Math.min(1,e*(l?1.5:5));this.zoom+=(h-this.zoom)*Math.min(1,e*2.6),this.look.x+=(m-this.look.x)*f,this.look.z+=(p-this.look.z)*f;let x=this.shake*.7,v=this.dist*this.zoom;this.cam.position.set(this.look.x+zt(-x,x),this.off[1]*v+zt(-x,x),this.look.z+this.off[2]*v),this.cam.lookAt(this.look.x,0,this.look.z),this.sun.position.set(this.look.x-13,34,this.look.z+12),this.sun.target.position.set(this.look.x,0,this.look.z);for(let d of this.lakes)d.uniforms.T.value=r;this.captain(t,r,e,n,l),this.pick=[];for(let d of this.boosts)d.visible=!1;this.warn.visible=!1;for(let d=0;d<4;d++){let g=this.sees(d);this.kit[d].g.visible=g,g?this.yard(t,d,r,e):(this.tags[d].m.visible=!1,this.spills[d].uniforms.L.value=t.y[d].leak)}this.wheel.visible=t.lv("p2")>=Nn[0],this.spin.rotation.z-=e*1.4,this.deck.visible=!!a.boss,this.crew(t,r),this.guest(t,r,e),this.labels(t,r,e,n||l,s),us.forEach(([d],g)=>{this.dec[g].visible=a.star>=d}),this.dec[3].visible&&(this.ship.position.set(this.look.x+Math.sin(r*.11)*5,3.4+Math.sin(r*.7)*.4,-8.6-6.5),this.ship.rotation.y=r*.12),this.flyers(e),this.dust(e),this.party>0&&(this.party-=e,Math.random()<e*9&&this.puff(this.look.x+zt(-6,6),zt(4,8),zt(-6,6),22,[16731501,16767050,5093631,8257434,13208319][Math.random()*5|0],{v:5,up:4,g:5,s:1.5,life:1.7}));for(let d of this.falls)d.visible=!a.boss;for(let d of[...this.jars,this.bills,this.panels,this.slats,this.ducks,this.hats,this.tools,this.callers,this.frogs,this.pigs,this.bears,...Object.values(this.folk)])d.flush();this.r.render(this.sc,this.cam)}captain(t,e,n,s,r){let a=this.hero,o=t.x,l=t.z;s&&(t.a=-.25);let c=t.v>.1&&!s,h=e*11,m=c?Math.sin(h):0,p=t.bag.length+t.panels>0,f=t.a-a.g.rotation.y;if(f=Math.atan2(Math.sin(f),Math.cos(f)),a.g.rotation.y+=f*Math.min(1,n*14),a.g.position.set(o,0,l),a.ll.rotation.x=m*.85,a.lr.rotation.x=-m*.85,a.al.rotation.x=p?.75:-m*.75,a.ar.rotation.x=p?.75:m*.75,a.body.position.y=c?Math.abs(Math.cos(h))*.1:Math.sin(e*2.4)*.012,a.body.rotation.x=c?.12:0,a.body.rotation.z=m*.05,a.head.rotation.z=Math.sin(e*1.7)*.03,a.tail.rotation.y=Math.sin(e*(c?9:2.6))*.4,this.shades.visible=!!t.s.boss,r){a.g.position.set(this.deck.position.x,.34,this.deck.position.z+.35),a.g.rotation.y=0,a.body.rotation.x=-1.02,a.body.position.y=.12,a.ll.rotation.x=a.lr.rotation.x=-1.35,a.al.rotation.x=a.ar.rotation.x=-2.6,a.head.rotation.z=Math.sin(e*.8)*.06;return}this.sway=(this.sway||0)+(t.v*.035-(this.sway||0))*Math.min(1,n*6);let x=a.g.rotation.y,v=Math.sin(x),d=Math.cos(x),g=this.fly.reduce((_,w)=>_+(typeof w.b=="function"&&w.type!=="b"?1:0),0);for(let _=0;_<Math.max(0,t.bag.length-Math.min(g,3));_++){let w=_%2,S=_>>1,E=.86+this.sway*(1+S*S*.03);this.jars[t.bag[_]].put(o-v*E+d*(w-.5)*.56,1+a.body.position.y+S*.47,l-d*E-v*(w-.5)*.56,x)}for(let _=0;_<t.panels;_++)this.panels.put(o-v*(.62+_*.16),.75,l-d*(.62+_*.16),x,.42);c&&Math.random()<n*9&&this.puff(o,.08,l,1,16180936,{v:.8,up:1.2,g:1,s:1.4}),c&&t.sticky()&&Math.random()<n*24&&this.puff(o,.1,l,1,ke[t.hall()].col,{v:2,up:3.4})}heap(t,e,n,s,r=3,a=.58){let o=this.jars[t],l=r*r;s=Math.min(s,l*(r>2?6:5));for(let c=0;c<s;c++){let h=Math.floor(c/l),m=c%l;o.put(e+(m%r-(r-1)/2)*a,h*.5,n+(Math.floor(m/r)-(r-1)/2)*a)}}yard(t,e,n,s){let r=t.s,a=t.y[e],o=this.kit[e],l=e*14,c=be[e],h=r.st,m=r.dam[e],p=e<r.open,f=t.lv("p"+e),x=t.lv("m"+e),v=t.lv("c"+e);if(this.spills[e].uniforms.T.value=n,this.spills[e].uniforms.L.value=a.leak,e<3){let u=this.gates[e],y=r.open>e+1?1:0;u.k=(u.k??y)+(y-(u.k??y))*Math.min(1,s*2.5),u.position.y=-u.k*1.5,u.visible=u.k<.98}let d=(u,y,I,R=1)=>{o.pop[y]=Math.max(0,(o.pop[y]||0)-s*3);let N=o.pop[y],O=R*(1+Math.sin(N*9)*N*.16);u.visible=I,u.scale.set(O,R*(1-Math.sin(N*9)*N*.15),O)},g=(u,y,I)=>{u.set($l(y))&&this.ready&&this.ups.push([I,$l(y)])};if(g(o.pd,f,"\u62BD\u6C34\u673A"),g(o.win,v,e===3?"\u793C\u76D2\u67DC\u53F0":"\u67DC\u53F0"),e&&g(o.md,x,c.mn),o.puls=Math.max(0,(o.puls||0)-s*5),o.beat=Math.max(0,(o.beat||0)-s*5),d(o.pump,"p",f>0,.98),d(o.win,"c",p&&(e===0||x>0)),d(o.safe,"g",t.own("g"+e)),o.liq.scale.y=.86+Math.sin(n*3)*.05+o.puls*.1,o.liq.position.y=.55+.75*o.liq.scale.y,o.pads[0].visible=o.shade[0].visible=f>0,e&&(o.pads[1].visible=o.shade[1].visible=x>0,d(o.mach,"m",x>0,1+o.beat*.03),a.on&&(o.sp=(o.sp||0)+s*(2.4+x*.12)),e===1&&(o.move.rotation.y=o.sp||0),e===2&&(o.move.rotation.z=o.sp||0,o.tubes.forEach((u,y)=>{u.scale.y=.72+Math.sin((o.sp||0)*1.6+y*2)*.24,u.position.y=.95+.65*u.scale.y})),e===3&&(o.move.position.y=1.02+Math.abs(Math.sin((o.sp||0)*.8))*.5),a.on&&Math.random()<s*4&&this.puff(l+zt(-.4,.4),2.8,c.m[1],1,e===2?12582898:16777215,{v:.4,up:2,g:-1,s:1.8})),Math.random()<s*5){let u=[[f,c.pump],[x,c.m],[v,c.win]].filter(([y,I])=>y>=50&&I);if(u.length){let[,y]=u[Math.random()*u.length|0],I=zt(0,6.28);this.puff(l+y[0]+Math.cos(I)*1.3,zt(.6,2.6),y[1]+Math.sin(I)*1.3,1,16770442,{v:.3,up:1.6,g:-.6,s:1.3,life:1.6})}}a.pan=a.pan||m.slice(),a.th=a.th||m.slice();for(let u=0;u<5;u++){let y=l+je[u];if(a.pan[u]=m[u]?Math.min(1,a.pan[u]+s*3.4):0,!a.pan[u]){a.th[u]=0,a.leak[u]>.3&&Math.random()<s*5&&this.puff(y+zt(-1,1),.3,-8.6+zt(0,2),1,ke[e].lite,{v:1,z:2,up:2.4});continue}let I=a.pan[u],R=a.crack===u;I>=1&&!a.th[u]&&(a.th[u]=1,this.puff(y,.2,-8.6+.4,16,15917764,{v:4,up:3,g:5,s:1.8}),this.puff(y,1.2,-8.6-.5,14,ke[e].col,{v:3,up:6}),this.shake=Math.max(this.shake,.12)),this.panels.put(y+(R?Math.sin(n*42)*.035:0),I<1?(1-I)**2*4:0,-8.6,0,.82,R?.07:0),R&&Math.random()<s*40&&this.puff(y+zt(-.6,.6),zt(.4,1.2),-8.6+.2,1,ke[e].col,{v:.8,z:3.4,up:2,s:1.3})}a.crack>=0&&!t.own("crew")&&(this.warn.visible=!0,this.warn.position.set(l+je[a.crack],3+Math.sin(n*8)*.12,-8.6+.3));let _=m.filter(u=>!u).length-t.panels;if(_>0&&p&&!t.own("crew"))for(let u=0;u<Math.min(5,_);u++)this.panels.put(l+Si[0],.1+u*.24,Si[1],.3+u%2*.12,.74,Me/2);this.heap(c.raw,l+c.po[0],c.po[1],h["r"+e]),x&&(this.heap(c.out,l+c.mo[0],c.mo[1],h["p"+e]),this.heap(c.a[0],l+c.ap[0]+.1,c.ap[1]+.1,h["a"+e],2,.54),this.heap(c.b[0],l+c.bp[0]-.1,c.bp[1]+.1,h["b"+e],2,.54));for(let u=0;u<Math.min(h["w"+e],30);u++)this.jars[c.out].put(l-1.1+u%5*.55,1.12+Math.floor(u/10)*.5,c.win[1]-.22+Math.floor(u/5)%2*.5,0,.92);let w=this.tags[e],S=x&&a.idle>3.5&&!this.rest?a.why:"";if(w.m.visible=!!S,S&&(w.m.position.set(l,2.1+Math.sin(n*3)*.06,c.m[1]+1.4),w.s!==S)){w.s=S;let u=w.c.getContext("2d");u.clearRect(0,0,320,96),u.fillStyle=S==="\u5806\u6EE1\u4E86"?"#e5402f":"#2b6fd6",u.strokeStyle="#fff",u.lineWidth=7,u.beginPath(),u.roundRect(6,10,308,74,26),u.fill(),u.stroke(),u.fillStyle="#fff",u.font=`900 44px ${ls}`,u.textAlign="center",u.textBaseline="middle",u.fillText(S,160,49),w.t.needsUpdate=!0}for(let u of Dn)if(u.z===e&&t.own(u.id)){o.rail[u.id]||(o.rail[u.id]=this.mesh(wd(u.p),0,0,0,this.mat,!0,o.g));let y=ba[u.id],I=this.jars[Un(u.f)];for(let R=n*3.8%.3;R<y;R+=.3){let[N,O,D]=qd(u.id,R);this.slats.put(l+N,.16,O,D,1.05)}for(let R of t.belt[u.id].q){let[N,O,D]=qd(u.id,R);I.put(l+N,.28,O,D,.95)}}if(!t.own("g"+e)){let u=Math.min(100,Math.ceil(r.cash[e]/t.worth(e)));for(let y=0;y<u;y++)this.bills.put(l+c.cash[0]+(y%3-1)*.54,Math.floor(y/6)*.085,c.cash[1]+((y%6/3|0)-.5)*.34,(y*7%5-2)*.05)}let E=this.line[e];E.t-=s;let A=(u,y,I,R,N)=>{let O=this.folk[u.k];O.put(l+y,N,I,R,u.s*1.12,0,Math.sin(n*2+u.p)*.05),O.tint(u.c)};E.q.forEach((u,y)=>{let I=-1.3-y*1.02,R=7.6+1.5+y%2*.55,N=u.x<I-.05;N&&(u.x=Math.min(I,u.x+s*6.5)),A(u,u.x,R,Me/2-.5+(N?.4:0),N?Math.abs(Math.sin(n*12+u.p))*.14:Math.max(0,Math.sin(n*2.6+u.p))*.06)});for(let u of E.out){u.hop=Math.max(0,u.hop-s*2.5),u.hop||(u.x+=s*6);let y=7.6+1.5+Math.min(1.5,Math.max(0,u.x+1.3)*.8),I=u.hop?Math.sin(u.hop*Me)*.6:Math.abs(Math.sin(n*13+u.p))*.13;A(u,u.x,y,Me/2-.3,I),this.jars[u.got].put(l+u.x,1.42+I,y+.1,0,.9)}if(E.out=E.out.filter(u=>u.x<14/2+.5),e<3&&v>=Nn[0]){let u=Math.abs(Math.sin(n*4.4+e))*.16,y=-.4+Math.sin(n*1.3+e)*.5;this.callers.put(l-2.9,0,7.6-.7,y,.95),this.pigs.put(l-2.9,.44+u*.5,7.6-.7,y,1,-.06+u*.4)}if(e===3){let u=t.truck,y=this.lorry;y.visible=x>0;let I=u.st==="go"?u.t<2.2?(u.t/2.2)**2:u.t>4?Math.max(0,1-(u.t-4)/2)**2:1:0;if(y.position.set(l+(u.t>4&&u.st==="go"?I*16:-I*16),u.st==="go"?Math.abs(Math.sin(n*16))*.03:0,7.6+2.6),!(u.st==="go"&&u.t>2.2))for(let R=0;R<Math.min(u.n,45);R++)this.jars[6].put(y.position.x-.7+R%5*.68,.92+Math.floor(R/15)*.5,y.position.z-.62+Math.floor(R/5)%3*.62,0,1.02);t.own("mgr")&&this.bears.put(l-3.6+Math.sin(n*.5)*1.3,Math.abs(Math.sin(n*7))*.05,-2.4,Math.cos(n*.5)>0?Me/2:-Me/2,1.2)}}crew(t,e){let n=0;for(let s of t.walk){if(s.on||(s.on0=void 0),!this.sees(Math.round(s.x/14)))continue;s.ra=s.ra??s.a;let r=s.a-s.ra;r=Math.atan2(Math.sin(r),Math.cos(r)),s.ra+=r*.16;let a=e*11+s.x,o=s.on&&!s.r,l=o?Math.sin(e*9+t.walk.indexOf(s)*1.7):0,c=s.m?Math.abs(Math.sin(a))*.12:o?Math.max(0,l)*.1:0,h=s.m?Math.sin(a)*.1:0,m=o?.12+l*.2:0;this.ducks.put(s.x,c,s.z,s.ra,1.14,m,h),this.hats.put(s.x,c,s.z,s.ra,1.14,m,h);for(let p=0;p<s.n;p++)this.jars[s.it].put(s.x+Math.sin(s.ra)*.62,.32+c+p*.46,s.z+Math.cos(s.ra)*.62,s.ra,.92);if(o){this.tools.put(s.x+Math.sin(s.ra+.5)*.5,.55+c,s.z+Math.cos(s.ra+.5)*.5,s.ra,1.15,.5+l*.8);let p=this.boosts[n++];p&&(s.on0??(s.on0=e),p.visible=!this.rest&&e-s.on0<4,p.position.set(s.x,.1,s.z+1.1)),l>.96&&Math.random()<.5&&this.puff(s.x+Math.sin(s.ra)*.75,.9,s.z+Math.cos(s.ra)*.75,2,16767050,{v:1.6,up:2.6,s:.8})}}if(t.own("crew")){for(let s=0;s<t.s.open;s++)if(this.sees(s)){let r=t.y[s],a=s*14+r.fx,o=-8.6+1.1,l=r.crack>=0&&!r.fm,c=Math.sin(e*13),h=r.fm?r.fm*Me/2:l?Me:Math.sin(e*.7+s)*.7,m=r.fm?Math.abs(Math.sin(e*8+s))*.3:0,p=l?.15+c*.22:0;this.frogs.put(a,m,o,h,1.2,p),this.hats.put(a,m+.1,o,h,1.25,p),this.tools.put(a+Math.sin(h+.5)*.5,.55+m,o+Math.cos(h+.5)*.5,h,1.1,l?.5+c*.8:.2),l&&c>.9&&this.puff(a,1,-8.6+.4,2,16769658,{v:2,up:3,s:.9})}}}guest(t,e,n){let s=t.s.vip,r=this.vg;if(s&&(!r||r.out)&&(r=this.vg={kind:s.kind,i:s.i,x:s.i*14+8,out:0,hop:0}),!s&&r&&!r.out&&(r.out=1),this.vips.forEach((v,d)=>{v.visible=!!r&&r.kind===d&&this.sees(r.i)}),this.vb.m.visible=!!s&&this.sees(s.i)&&!this.rest,!r)return;let a=r.i*14+(r.i===3?4.4:3.3),o=7.6+2;if(r.hop=Math.max(0,r.hop-n),r.out&&r.hop<=0){if(r.x+=n*6,r.x>r.i*14+8.5){this.vg=null,this.vips[r.kind].visible=!1;return}}else r.out||(r.x=Math.max(a,r.x-n*5));let l=r.x>a+.05,c=this.vips[r.kind];if(c.position.set(r.x,l?Math.abs(Math.sin(e*9))*.2:r.hop>0?Math.abs(Math.sin(e*8))*.7:0,o),c.rotation.y=l?r.out?Me/2-.3:-Me/2+.3:-.35,c.rotation.z=l?Math.sin(e*9)*.07:Math.sin(e*1.6)*.03,!s)return;let h=this.vb,m=s.got+"/"+s.need+"/"+Math.ceil(s.t),p=s.t<15;if(h.m.position.set(r.x,5.7+Math.sin(e*2)*.08,o),h.s===m)return;h.s=m;let f=h.c.getContext("2d"),x=()=>{f.beginPath(),f.roundRect(8,8,240,138,34)};f.clearRect(0,0,256,190),f.fillStyle="#fff",f.strokeStyle=p?"#ff5a4a":"#ffb52e",f.lineWidth=8,f.beginPath(),f.moveTo(108,140),f.lineTo(128,182),f.lineTo(148,140),f.fill(),x(),f.fill(),f.stroke(),f.textAlign="center",f.textBaseline="middle",f.fillStyle="#5a3a2a",f.font=`900 38px ${ls}`,f.fillText(["\u8349\u8393\u7F50","\u8393\u871C","\u6C7D\u6C34","\u793C\u76D2"][s.i],128,42),f.font=`900 46px ${ls}`,f.fillStyle="#e23a5c",f.fillText(`${Math.min(s.got,s.need)}/${s.need}`,128,88),f.fillStyle="#eadfd0",f.beginPath(),f.roundRect(32,118,192,14,7),f.fill(),f.fillStyle=p?"#ff5a4a":"#35b56a",f.beginPath(),f.roundRect(32,118,Math.max(14,192*s.t/s.T),14,7),f.fill(),h.t.needsUpdate=!0}labels(t,e,n,s,r){let a=new Set,o=t.s,l=(c,h,m,p,f,x)=>{let v=this.pills.get(c);v||(v=this.card(256,104,1),v.k=0,this.pills.set(c,v)),a.add(c),v.k+=(1-v.k)*Math.min(1,n*9);let d=v.k*m*(r===c?1.18:1)*(f?1+Math.sin(e*5)*.025:1);if(v.m.visible=!0,v.m.scale.set(d,d*104/256,1),v.m.position.set(...h),v.m.renderOrder=r===c?12:9,v.s!==p){v.s=p;let g=v.c.getContext("2d");g.clearRect(0,0,256,104),g.textBaseline="middle",g.textAlign="center",x(g),v.t.needsUpdate=!0}};if(this.ring.visible=!1,!s){let c=Math.round(this.look.x/14),h=c*14,m=(f,x,v)=>{r===f&&(this.ring.visible=!0,this.ring.position.set(x[0],.06,x[1]),this.ring.scale.setScalar(v*(1+Math.sin(e*5)*.04)))};for(let f of t.levels()){if(f.hero){f.k==="cap"&&(this.pick.push({id:"hero",p:[t.x,1.3,t.z],r:34}),m("hero",[t.x,t.z],1));continue}if(f.i!==c)continue;let x=f.cost<=o.coin,v=f.k==="p"?3.35:f.k==="m"?3.75:3.9,d=h+f.at[0];this.pick.push({id:f.id,p:[d,1.4,f.at[1]]},{id:f.id,p:[d,v,f.at[1]],r:44}),m(f.id,[d,f.at[1]],1.75);let g=Nn.find(w=>w>f.l)||100,_=[...Nn].reverse().find(w=>w<=f.l)||0;l(f.id,[d,v,f.at[1]],3.05,[f.l,x].join(),x,w=>{let S=x?172:212;w.fillStyle="rgba(60,30,20,.3)",w.beginPath(),w.roundRect(6,14,244,82,38),w.fill(),w.fillStyle="#fffaf0",w.beginPath(),w.roundRect(4,6,248,82,38),w.fill(),w.fillStyle="#5a3a2a",w.font=`900 35px ${ls}`,w.fillText(`${f.n} ${f.l}`,22+S/2,39,S),w.fillStyle="#eadfd0",w.beginPath(),w.roundRect(28,65,S-12,11,5),w.fill(),w.fillStyle="#ffab2e",w.beginPath(),w.roundRect(28,65,Math.max(11,(S-12)*(f.l-_)/(g-_)),11,5),w.fill(),x&&(w.fillStyle="#2fae57",w.beginPath(),w.arc(218,47,29,0,7),w.fill(),w.strokeStyle="#fff",w.lineWidth=8,w.lineCap=w.lineJoin="round",w.beginPath(),w.moveTo(218,62),w.lineTo(218,34),w.moveTo(206,46),w.lineTo(218,33),w.lineTo(230,46),w.stroke())})}let p=t.builds().filter(f=>f.i===c).sort((f,x)=>f.cost-x.cost);for(let f of p.filter((x,v)=>v<2||x.id[0]==="o")){let x=f.cost<=o.coin,v=h+f.at[0];this.pick.push({id:f.id,p:[v,.8,f.at[1]]}),m(f.id,[v,f.at[1]],1.2),l(f.id,[Math.min(v,h+4.15),1.1+Math.sin(e*3)*.07,f.at[1]],3,[x,f.cost].join(),x,d=>{d.fillStyle="rgba(60,30,20,.3)",d.beginPath(),d.roundRect(8,14,240,84,28),d.fill(),d.fillStyle=x?"#2fae57":f.auto?"#2f80e8":"#8a5fe0",d.beginPath(),d.roundRect(6,6,244,84,28),d.fill(),d.strokeStyle="#fff",d.lineWidth=6,d.stroke(),d.fillStyle="#fff",d.font=`900 36px ${ls}`,d.fillText(f.n,128,32,224),d.font=`900 32px ${ls}`,d.fillStyle="#ffe88a",d.fillText(f.cost?Oi(f.cost):"\u514D\u8D39",128,68)})}}for(let[c,h]of this.pills)a.has(c)||(this.sc.remove(h.m),h.t.dispose(),h.m.material.dispose(),this.pills.delete(c));this.ready=!0}flyers(t){for(let e of this.fly){if(e.t+=t,e.t<0)continue;let n=Math.min(1,e.t/e.d),s=typeof e.b=="function"?e.b():e.b,r=e.a[0]+(s[0]-e.a[0])*n,a=e.a[2]+(s[2]-e.a[2])*n,o=e.a[1]+(s[1]-e.a[1])*n+Math.sin(n*Me)*e.h;e.type==="b"?this.bills.put(r,o,a,e.sp*n,1,e.sp*n*.4):e.type==="p"?this.panels.put(r,o,a,0,.5):this.jars[e.type].put(r,o,a,e.sp*n,1,0,e.sp*n*.3),n>=1&&(e.end=1,e.done&&e.done())}this.fly=this.fly.filter(e=>!e.end)}dust(t){let e=this.dots,n=0;for(let s of this.fx){s.t+=t,s.vy-=s.g*t,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.y<.05&&(s.y=.05,s.vy*=-.3,s.vx*=.6,s.vz*=.6);let r=s.s*Math.min(1,(1-s.t/s.life)*2);r<=0||(or.compose(ar.set(s.x,s.y,s.z),Ih.identity(),Ph.setScalar(r)),e.setMatrixAt(n,or),e.setColorAt(n++,s.c))}this.fx=this.fx.filter(s=>s.t<s.life),e.count=n,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}};var Ot=i=>document.getElementById(i),zh=(i,t,e)=>i<t?t:i>e?e:i,Fh=window.SYR,ai=window.PPWallet,tp=ai&&ai.beta?"syrup_beta_v4":"syrup_v4",Gt=Ma(),ki=0,hs=0;try{let i=JSON.parse(localStorage.getItem(tp));i&&i.v===4&&(Gt={...Ma(),...i},ki=zh((i.away||0)+(Date.now()-(i.at||Date.now()))/1e3,0,14400))}catch{}var _n=()=>{let i=Date.now();hs&&(ki+=(i-hs)/1e3,hs=i),Gt.at=i,Gt.away=ki;try{localStorage.setItem(tp,JSON.stringify(Gt))}catch{}},ue=null,zi=null,Oh=null,yi=Gt.mute,$d={};function hr(){try{if(!ue){ue=new(window.AudioContext||window.webkitAudioContext),zi=ue.createGain(),zi.gain.value=yi?0:1;let i=ue.createDynamicsCompressor();zi.connect(i),i.connect(ue.destination),Oh=ue.createBuffer(1,ue.sampleRate,ue.sampleRate);let t=Oh.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;$_()}ue.state!=="running"&&ue.resume()}catch{}}async function $_(){if(Fh.music)try{let i=await(await fetch(Fh.music)).arrayBuffer(),t=await new Promise((s,r)=>ue.decodeAudioData(i,s,r)),e=ue.createBufferSource(),n=ue.createGain();n.gain.value=.26,e.buffer=t,e.loop=!0,e.connect(n),n.connect(zi),e.start()}catch{}}function Le(i,t,e="sine",n=.06,s,r=0){if(!ue||yi)return;let a=ue.currentTime+r,o=ue.createOscillator(),l=ue.createGain();o.type=e,o.frequency.setValueAtTime(i,a),s&&o.frequency.exponentialRampToValueAtTime(s,a+t),l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(n,a+.006),l.gain.exponentialRampToValueAtTime(1e-4,a+t),o.connect(l),l.connect(zi),o.start(a),o.stop(a+t+.02)}function pa(i,t,e,n=.1,s=1){if(!ue||yi)return;let r=ue.currentTime,a=ue.createBufferSource(),o=ue.createBiquadFilter(),l=ue.createGain();a.buffer=Oh,o.type="bandpass",o.Q.value=s,o.frequency.setValueAtTime(t,r),o.frequency.exponentialRampToValueAtTime(e,r+i),l.gain.setValueAtTime(n,r),l.gain.exponentialRampToValueAtTime(1e-4,r+i),a.connect(o),o.connect(l),l.connect(zi),a.start(r,Math.random()*.5),a.stop(r+i)}var ri=(i,t)=>{let e=performance.now();return $d[i]>e?!1:($d[i]=e+t,!0)},lr=i=>{try{!yi&&navigator.vibrate&&navigator.vibrate(i)}catch{}},vi=(i,t=.2,e=.07)=>i.forEach((n,s)=>Le(n,t,"triangle",.07,0,s*e)),Zd={take:()=>ri("t",30)&&Le(420+qt.bag.length*16,.07,"triangle",.06),put:()=>ri("p",30)&&Le(760-qt.bag.length*8,.07,"triangle",.05),cash:()=>ri("c",45)&&Le(1150+Math.random()*300,.07,"square",.02,1700),sell:i=>Bi(i.i)&&ri("s",110)&&Le(880,.06,"sine",.03,1320),pump:i=>Bi(i.i)&&ri("m",190)&&Le(210,.1,"sine",.045,420),make:i=>Bi(i.i)&&ri("k",170)&&Le([0,330,494,392][i.i],.12,"triangle",.045,[0,494,740,587][i.i]),load:()=>Bi(3)&&ri("l",80)&&Le(300,.06,"square",.018,220),truck:()=>Bi(3)&&(Le(98,.5,"sawtooth",.045,130),Le(392,.16,"square",.035),Le(392,.16,"square",.035,392,.22)),paid:()=>Bi(3)&&vi([784,1047,1319],.15,.05),panel:()=>Le(300,.1,"square",.04,200),dam:i=>{i.by||!Bi(i.i)||(Le(95,.25,"sine",.3,45),pa(.3,900,250,.22),lr(35))},dry:i=>!i.by&&vi([523,659,784,1047]),level:i=>{i.by&&!Bi(i.o.i)||(i.mark?(vi([523,784,1047,1568],.3,.06),pa(.4,600,3600,.1),lr([15,30,40])):ri("lv",50)&&(Le(500+i.l%15*45,.09,"triangle",.07,700+i.l%15*60),lr(8)))},buy:i=>{i.by||(vi(i.o.auto?[659,880,1175,1568,1760]:[523,784,1047,1319],.22,.06),pa(.3,600,3200,.1),lr([15,30,25]))},crack:i=>{i.by||(Le(740,.16,"square",.06,520),Le(740,.16,"square",.06,520,.22),pa(.5,2600,700,.16),lr([30,40,30]))},fixed:i=>!i.by&&vi([659,880,1175],.14,.05),burst:()=>{pa(.9,1200,200,.35,.6),Le(80,.5,"sine",.3,35),lr(80)},open:()=>vi([392,523,659,784,1047],.35,.09),vipok:()=>vi([784,988,1175,1568],.3,.07),boss:()=>vi([523,659,784,1047,1319,1568],.5,.12)},ne,qt,he="home",cr=0,zl=0,Dh=0,Nh=0,Uh=0,Bh=null,Re=null,Jd=0,Bi=i=>ne.sees(i)&&Math.abs(i-ne.hall)<.5,Kd=/[?&]low/.test(location.search)||(navigator.hardwareConcurrency||8)<=4,ur=i=>{for(let t of["home","end","pause","perk"])Ot(t).classList.toggle("on",t===i);document.body.classList.toggle("play",!i)};function Yn(i,t=""){let e=Ot("msg");if(e.textContent=i,t){let n=document.createElement("small");n.textContent=t,e.append(n)}e.classList.remove("on"),e.offsetWidth,e.classList.add("on")}var Gh=i=>{ne.rest=i,Ot("up").classList.toggle("on",i),Ot("boss").style.display=i?"block":"none",Re=null};function Z_(){he="home",ur("home");let i=qt.lv("p0");Ot("sub").textContent=Gt.boss?"\u5DE5\u5382\u5168\u81EA\u52A8\uFF0C\u4F60\u662F\u8001\u677F":i?`${ke[Gt.open-1].n} \xB7 \u81EA\u52A8\u5316 ${qt.done()}/${li.length}`:"\u4ECE\u5835\u4E00\u4E2A\u7F3A\u53E3\uFF0C\u5230\u8EBA\u7740\u5F53\u8001\u677F",Ot("go").textContent=i?"\u63A5\u7740\u5E72":"\u5F00\u5DE5\uFF01",Ot("again").style.display=i?"":"none"}function Vh(){hr(),he="play",ur(null),ne.hall=Gt.boss?3:qt.hall(),!ep()&&!qt.lv("p0")&&Yn("\u7CD6\u6C34\u51B3\u5824\u4E86\uFF01","\u62D6\u52A8\u5C4F\u5E55\u8DD1\u8D77\u6765\uFF0C\u677E\u624B\u8239\u957F\u81EA\u5DF1\u5E72"),Gt.boss&&Gh(!0)}function ep(){let i=ki>60&&Gt.pm?Math.round(Gt.pm/60*Math.min(ki,14400)*.5*(1+.3*qt.pk("moon"))*qt.done()/li.length):0;return ki=0,i<=20?!1:(Gt.coin+=i,Yn(`\u4F60\u4E0D\u5728\u7684\u65F6\u5019\uFF0C\u5DE5\u5382\u8D5A\u4E86 ${Oi(i)}`,qt.done()<li.length?"\u81EA\u52A8\u5316\u8D8A\u9AD8\uFF0C\u79BB\u7EBF\u8D5A\u5F97\u8D8A\u591A":""),_n(),!0)}var J_=["\u6728\u5934","\u7CBE\u94A2","\u9576\u91D1"],K_=["\u8349\u8393\u7F50","\u8393\u871C","\u6C7D\u6C34","\u793C\u76D2"];function j_(i){Zd[i.k]&&Zd[i.k](i),ne.event(i,qt);let t=!ne.rest;if(i.k==="buy"&&(i.o.auto&&!i.by?Yn(`${i.o.n}\u5230\u4F4D\uFF01`,`\u81EA\u52A8\u5316 ${qt.done()}/${li.length}`):(i.o.id==="m1"||i.o.id==="m2"||i.o.id==="m3")&&Yn(`${i.o.n}\u5F00\u52A8\uFF01`,i.o.why),Re===i.o.id&&(Re=null),_n()),i.k==="open"&&(ne.hall=i.i,Yn(ke[i.i].n,["","\u8349\u8393\u7F50\u9001\u8FC7\u6765\uFF0C\u548C\u8702\u871C\u8C03\u6210\u8393\u871C","\u8393\u871C\u52A0\u8584\u8377\uFF0C\u505A\u6210\u6C7D\u6C34","\u88C5\u6210\u793C\u76D2\uFF0C\u5361\u8F66\u62C9\u8D70"][i.i]),ai&&ai.add(80,"\u7CD6\u6C34\u51B3\u5824")),i.k==="dry"&&!i.by&&!i.again&&Yn("\u5168\u90E8\u5835\u4F4F\u4E86\uFF01","\u70B9\u4E00\u4E0B\u7A7A\u5730\u4E0A\u7684\u300C\u62BD\u6C34\u673A\u300D"),i.k==="burst"&&Yn("\u51B2\u5F00\u4E86\uFF01","\u8239\u957F\u53BB\u62FF\u575D\u677F"),i.k==="vipin"&&t&&Yn(`${ya[i.kind]}\u6765\u4E86\uFF01`,`\u9650\u65F6\u8981 ${Gt.vip?Gt.vip.need:""} \u4EF6${K_[i.i]}`),i.k==="vipok"){let e=us.find(n=>n[0]===Gt.star);e?Yn(`\u5DE5\u5382\u591A\u4E86${e[1]}\uFF01`,`\u5DF2\u7ECF\u62DB\u5F85\u4E86 ${Gt.star} \u4F4D\u5927\u5BA2\u6237`):t&&Yn("\u5927\u5BA2\u6237\u5F88\u6EE1\u610F\uFF01","\u9001\u6765\u4E00\u4EFD\u8C22\u793C"),ai&&ai.add(20,"\u7CD6\u6C34\u51B3\u5824"),_n()}i.k==="boss"&&(_n(),ai&&ai.add(300,"\u7CD6\u6C34\u51B3\u5824"),Wl(),Gh(!0),ne.hall=3,setTimeout(()=>{he="end",ur("end"),Ot("eB").textContent=`\u7528\u4E86 ${Math.round(Gt.t/60)} \u5206\u949F\uFF0C\u628A ${li.length} \u6837\u6D3B\u5168\u4EA4\u4E86\u51FA\u53BB\u3002\u73B0\u5728\u5DE5\u5382\u6BCF\u5206\u949F\u81EA\u5DF1\u8D5A ${Oi(qt.perMin)}\u3002`},5200))}var jd=i=>i>=10?i.toFixed(0):i.toFixed(1);function Hh(){let i=qt.levels(),t=qt.builds(),e=Re==="hero"?(i.filter(s=>s.hero).sort((s,r)=>s.cost-r.cost)[0]||{}).id:Re,n=e&&[...t,...i].find(s=>s.id===e);return n||(Re&&Re!=="hero"&&(Re=null),qt.advise())}function Q_(i){if(i.l===void 0)return{n:i.n,tag:i.auto?"\u81EA\u52A8\u5316":i.id==="duck"?"\u62DB\u4EBA":i.id[0]==="o"?"\u65B0\u8F66\u95F4":"\u65B0\u8BBE\u5907",d:i.why,v:"\u8D2D\u4E70",p:null};if(i.hero)return{n:`\u8239\u957F\u7684${i.n}`,tag:`${i.l+1} \u7EA7`,d:i.k==="cap"?`\u4E00\u6B21\u80CC ${mr(i.l)} \u2192 ${mr(i.l+1)} \u4EF6`:`\u8DD1\u5F97\u66F4\u5FEB +${Math.round((gr(i.l+1)/gr(i.l)-1)*100)}%`,v:"\u5347\u7EA7",p:null};let t=i.k==="c"?_a:oi,e=t(i.l),n=t(i.l+1),s=Nn.find(o=>o>i.l)||pr,r=[...Nn].reverse().find(o=>o<=i.l)||0,a=s===10?"\u6362\u6210\u7CBE\u94A2\u5916\u5F62":s===25?"\u6362\u6210\u9576\u91D1\u5916\u5F62":s===50?"\u5F00\u59CB\u53D1\u5149":"";return{n:i.n,tag:`${i.l} \u7EA7`,d:i.k==="c"?`\u552E\u4EF7 \xD7${jd(e)} \u2192 \xD7${jd(n)}`:`\u6BCF\u79D2 ${e.toFixed(1)} \u2192 ${n.toFixed(1)} \u4EF6`,v:"\u5347\u7EA7",p:(i.l-r)/(s-r),m:`${s} \u7EA7\uFF1A${i.k==="c"?"\u552E\u4EF7":"\u4EA7\u91CF"} \xD7${Yl[i.k]}${a?"\uFF0C"+a:""}`}}var Vl="";function tv(){let i=he==="play"&&!ne.rest?Hh():null,t=Ot("card");if(t.classList.toggle("on",!!i),!i)return;let e=i.cost<=Gt.coin,n=Q_(i),s=[i.id,i.l,e,Re].join();if(e||(Ot("bar").style.width=zh(Gt.coin/i.cost,0,1)*100+"%"),s===Vl)return;Vl=s,t.dataset.id=i.id,Ot("cn").textContent=n.n,Ot("ct").textContent=n.tag,Ot("cd").textContent=n.d,Ot("cr").style.display=Re?"none":"",Ot("cm").style.display=n.p===null?"none":"",n.p!==null&&(Ot("cp").style.width=n.p*100+"%",Ot("cl").textContent=n.m),Ot("buy").classList.toggle("no",!e),Ot("bv").textContent=e?n.v:"\u8FD8\u5DEE\u4E00\u70B9",Ot("bc").textContent=i.cost?Oi(i.cost):"\u514D\u8D39",e&&(Ot("bar").style.width="100%")}var Gl=0,kh=()=>{let i=Hh();return!i||!qt.buy(i.id)?!1:(i.l!==void 0&&!i.hero&&!Re&&(cs=i.id),Vl="",!0)},cs=null;Ot("buy").addEventListener("pointerdown",i=>{if(i.preventDefault(),hr(),clearTimeout(Gl),cs=null,!kh())return Le(180,.08,"square",.03);let t=Re,e=340,n=()=>{cs&&!Re&&(Re=cs);let s=Hh();s&&s.l!==void 0&&kh()&&(e=Math.max(55,e*.82),Gl=setTimeout(n,e))};Gl=setTimeout(n,380),Ot("buy").onrelease=()=>{clearTimeout(Gl),cs&&Re===cs&&!t&&(Re=null),cs=null}});for(let i of["pointerup","pointercancel"])addEventListener(i,()=>{let t=Ot("buy");t.onrelease&&(t.onrelease(),t.onrelease=null)});function ev(){let i=Ot("coin");if(Gt.coin!==Uh){let a=Gt.coin>Uh;Uh=Gt.coin,i.querySelector("span").textContent=Oi(Gt.coin),a&&ri("cu",200)&&(i.classList.remove("up"),i.offsetWidth,i.classList.add("up"))}if(ri("pm",500)&&(Gt.pm=qt.perMin,Ot("pm").textContent=qt.perMin?`\u6BCF\u5206\u949F ${Oi(qt.perMin)}${qt.rush>0?` \xB7 \u53CC\u500D ${Math.ceil(qt.rush)} \u79D2`:""}`:""),ne.rest){let a=Ot("boss"),o=`\u6BCF\u5206\u949F\u8FDB\u8D26 ${Oi(qt.perMin)}`;a.lastChild.textContent!==o&&(a.lastChild.textContent=o)}let t=Ot("tabs");t.style.display=he==="play"&&Gt.open>1&&!ne.rest?"flex":"none",[...t.children].forEach((a,o)=>{a.style.display=o<Gt.open?"":"none",a.classList.toggle("on",ne.hall===o),a.classList.toggle("vip",!!Gt.vip&&Gt.vip.i===o)});let e=Ot("gift");e.style.display=he==="play"&&Gt.gift?"grid":"none",e.lastChild.textContent=Gt.gift;let n=he==="play"&&!ne.rest?qt.chore():null,s=Ot("goal"),r=n&&(n.hot||Gt.t<100)?n.t:"";for(s.style.display=r?"block":"none",r&&s.textContent!==r&&(s.textContent=r),s.classList.toggle("hot",!!(n&&n.hot));ne.ups.length;){let[a,o]=ne.ups.shift();he==="play"&&!ne.rest&&Yn(`${a}\u6362\u6210${J_[o]}\u7684\u4E86\uFF01`,a.includes("\u67DC\u53F0")?"\u552E\u4EF7 \xD71.5":"\u4EA7\u91CF \xD71.25")}}function np(){if(he!=="play"||!Gt.gift)return;Wl(),he="perk",ur("perk");let i=us.find(e=>e[0]>Gt.star),t=Ot("cards");Ot("pt").textContent=i?`\u6311\u4E00\u6837\u3002\u518D\u62DB\u5F85 ${i[0]-Gt.star} \u4F4D\u5927\u5BA2\u6237\uFF0C\u5DE5\u5382\u6DFB${i[1]}`:"\u6311\u4E00\u6837\uFF0C\u9A6C\u4E0A\u751F\u6548",t.innerHTML="";for(let[e,n]of qt.offers().entries()){let s=va.find(o=>o.id===n),r=document.createElement("button"),a=qt.pk(n);r.className="pk",r.style.animationDelay=e*.07+"s",r.innerHTML=`<i style="background-image:url(${Fh.icons});background-position:${s.k%4/3*100}% ${(s.k>>2)/2*100}%"></i><div><strong>${s.n}<small>${a?`${a} \u2192 ${a+1} \u7EA7`:"\u65B0"}</small></strong><span>${s.d}</span></div>`,r.onclick=()=>{he==="perk"&&(qt.choose(n),vi([659,880,1319,1760],.25,.05),fr(),_n(),Gt.gift&&setTimeout(np,250))},t.append(r)}}var fr=()=>{he="play",ur(null),cr=0,ep()},Se=null,Cn={},Hl=Ot("cv"),ma=Ot("joy"),Wl=()=>{Se=null,ma.style.display="none"};Hl.addEventListener("pointerdown",i=>{if(hr(),!(he!=="play"||Se||ne.rest)){Se={id:i.pointerId,bx:i.clientX,by:i.clientY,x:0,y:0,run:!1};try{Hl.setPointerCapture(i.pointerId)}catch{}}});addEventListener("pointermove",i=>{if(!Se||i.pointerId!==Se.id)return;let t=i.clientX-Se.bx,e=i.clientY-Se.by,n=Math.hypot(t,e);if(!Se.run){if(n<12)return;Se.run=!0,ne.hall=qt.hall(),ma.style.cssText=`display:block;left:${Se.bx}px;top:${Se.by}px`}n>58&&(Se.bx+=t/n*(n-58),Se.by+=e/n*(n-58),t*=58/n,e*=58/n,ma.style.left=Se.bx+"px",ma.style.top=Se.by+"px",n=58);let s=Math.min(1,n/34)/Math.max(1,n);Se.x=t*s,Se.y=e*s,ma.firstChild.style.transform=`translate(${t*.8}px,${e*.8}px)`});for(let i of["pointerup","pointercancel"])addEventListener(i,t=>{if(!(!Se||t.pointerId!==Se.id)){if(!Se.run&&i==="pointerup"){let e=ne.hit(t.clientX,t.clientY);Re=e&&e!==Re?e:null,Vl="",e&&Le(620,.06,"triangle",.05)}Wl()}});addEventListener("keydown",i=>{Cn[i.key.toLowerCase()]=1,(i.key===" "||i.key==="Enter")&&!i.repeat&&(he==="home"?Vh():he==="pause"?fr():he==="play"&&(hr(),kh()),i.preventDefault()),i.key==="Escape"&&ip(),i.key.startsWith("Arrow")&&i.preventDefault(),he==="play"&&+i.key>=1&&+i.key<=Gt.open&&(ne.hall=+i.key-1)});addEventListener("keyup",i=>{Cn[i.key.toLowerCase()]=0});addEventListener("blur",()=>{for(let i in Cn)Cn[i]=0});var ip=()=>{he==="play"&&(he="pause",ur("pause"),Wl(),_n(),ue&&ue.suspend())};document.addEventListener("visibilitychange",()=>{if(document.hidden){hs=Date.now(),_n(),ip(),ue&&ue.suspend();return}hs&&(ki+=(Date.now()-hs)/1e3,hs=0),he==="pause"&&ne.rest&&fr(),ue&&he!=="pause"&&ue.resume()});addEventListener("pagehide",_n);Ot("go").onclick=Vh;Ot("pG").onclick=()=>{hr(),fr()};Ot("gift").onclick=np;Ot("later").onclick=fr;Ot("eG").onclick=fr;Ot("up").onclick=()=>{Gh(!1),qt.x=39,qt.z=5.2,ne.hall=3};[...Ot("tabs").children].forEach((i,t)=>{i.onclick=()=>{ne.hall=t,Re=null,Le(520+t*90,.06,"triangle",.05)}});var Qd=0;Ot("again").onclick=()=>{if(Date.now()-Qd>3e3){Qd=Date.now(),Ot("again").textContent="\u518D\u70B9\u4E00\u6B21\uFF0C\u6E05\u7A7A\u8FDB\u5EA6\u91CD\u6765";return}let i=Gt.mute;Gt=Ma(),ki=0,Gt.mute=i,_n(),location.reload()};Ot("mute").onclick=()=>{yi=Gt.mute=!yi,hr(),zi&&(zi.gain.value=yi?0:1),Ot("mute").classList.toggle("m",yi),_n()};Ot("mute").classList.toggle("m",!!yi);function sp(i){requestAnimationFrame(sp),cr&&!document.hidden&&ne.watch(i-cr);let t=cr?zh((i-cr)/1e3,0,.05):.016;if(cr=i,he==="play"||he==="end"){let e=(Cn.arrowright||Cn.d?1:0)-(Cn.arrowleft||Cn.a?1:0),n=(Cn.arrowdown||Cn.s?1:0)-(Cn.arrowup||Cn.w?1:0);for(Se&&Se.run&&(e=Se.x,n=Se.y),(he==="end"||ne.rest)&&(e=n=0),(e||n)&&(ne.hall=qt.hall()),Bh&&he==="play"&&Bh(qt,t),zl=Math.min(zl+t,.1);zl>=1/60;)zl-=1/60,qt.step(1/60,e,n);let s=qt.ev;qt.ev=[];for(let r of s)j_(r);Dh+=t,Nh+=t,Dh>4&&(Dh=0,_n()),Nh>30&&(ai&&Gt.sold>Jd&&!ne.rest&&ai.add(40,"\u7CD6\u6C34\u51B3\u5824"),Jd=Gt.sold,Nh=0)}ne.draw(qt,he==="pause"||he==="perk"?0:t,he==="home",Re),ev(),tv()}function nv(){ne=new kl(Hl,Kd),qt=new Ta(Gt);let i=()=>ne.resize(innerWidth,innerHeight,Math.min(Kd?1.5:2,devicePixelRatio||1));i(),addEventListener("resize",i),Hl.addEventListener("webglcontextlost",t=>{t.preventDefault(),_n(),location.reload()}),ne.hall=qt.hall(),ne.draw(qt,.016,!0),Ot("load").remove(),Z_(),requestAnimationFrame(sp)}setTimeout(()=>{try{nv()}catch(i){throw Ot("lt").textContent="\u6253\u4E0D\u5F00\uFF1A"+i.message,i}},30);window.__syr={get g(){return qt},get S(){return Gt},get view(){return ne},get state(){return he},get sel(){return Re},begin:Vh,save:_n,set bot(i){Bh=i}};
