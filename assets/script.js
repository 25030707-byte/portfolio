
const root=document.documentElement;
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const saved=store('theme');if(saved)root.dataset.theme=saved;
document.getElementById('theme').onclick=()=>{const t=root.dataset.theme==='light'?'dark':'light';root.dataset.theme=t;store('theme',t)};
const d=document.getElementById('zoom');
document.querySelectorAll('figure img').forEach(i=>i.onclick=()=>{const z=d.querySelector('img');z.src=i.src;z.alt=i.alt;d.showModal()});
d.onclick=()=>d.close();

/* Nhạc tự tạo bằng trình duyệt: kèn mở màn rồi nhạc nền lặp lại */
const btn=document.createElement('button');btn.type='button';btn.className='sound';
document.querySelector('.links').appendChild(btn);
let ctx,out,timer,next,step=0,on=false;
const hz=m=>440*Math.pow(2,(m-69)/12);
function note(m,t,len,type,vol){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=hz(m);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.03);g.gain.exponentialRampToValueAtTime(0.0001,t+len);
  o.connect(g).connect(out);o.start(t);o.stop(t+len+0.05)}
function fanfare(t){[[67,0],[72,.18],[76,.36],[79,.54]].forEach(([m,a])=>{note(m,t+a,.3,'sawtooth',.09);note(m-12,t+a,.3,'triangle',.1)});
  [72,76,79,84].forEach(m=>note(m,t+.8,1.4,'sawtooth',.06))}
const chords=[[48,64,67,72],[45,64,69,72],[41,65,69,72],[43,62,67,71]];
function schedule(){while(next<ctx.currentTime+0.4){const c=chords[Math.floor(step/8)%4],i=step%8;
  if(i===0){note(c[0],next,2.2,'triangle',.18);c.slice(1).forEach(m=>note(m,next,2.2,'sine',.05))}
  note(c[1+[0,1,2,1,0,1,2,1][i]]+12,next,.35,'triangle',.05);
  if(i%2===0)note(36,next,.12,'sine',.22);
  next+=0.27;step++}}
function start(){ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume();
  out=ctx.createGain();out.gain.value=.55;out.connect(ctx.destination);
  const t=ctx.currentTime+0.05;fanfare(t);next=t+2.2;step=0;timer=setInterval(schedule,100);on=true;label()}
function stop(){clearInterval(timer);if(out)out.disconnect();on=false;label()}
function label(){btn.textContent=on?'❚❚ Tắt nhạc':'♪ Bật nhạc';btn.setAttribute('aria-pressed',on)}
label();
btn.onclick=()=>{if(on){stop();store('sound','off')}else{start();store('sound','on')}};
if(store('sound')==='on'){addEventListener('pointerdown',e=>{if(!on&&e.target!==btn&&!e.target.closest('#curtain'))start()},{once:true})}

/* Kim tuyến lấp lánh */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const c=document.createElement('canvas');c.id='sparkle';document.body.appendChild(c);const x=c.getContext('2d');
  const fit=()=>{c.width=innerWidth;c.height=innerHeight};fit();addEventListener('resize',fit);
  const P=Array.from({length:45},()=>({x:Math.random(),y:Math.random(),r:1+Math.random()*2,s:.0002+Math.random()*.0006,p:Math.random()*6}));
  (function draw(t){x.clearRect(0,0,c.width,c.height);for(const q of P){q.y=(q.y+q.s)%1;
    x.globalAlpha=.25+.55*Math.abs(Math.sin((t||0)/700+q.p));x.fillStyle='#f6d47a';x.beginPath();
    const px=q.x*c.width,py=q.y*c.height,r=q.r*1.8;x.moveTo(px,py-r);x.quadraticCurveTo(px,py,px+r,py);x.quadraticCurveTo(px,py,px,py+r);x.quadraticCurveTo(px,py,px-r,py);x.quadraticCurveTo(px,py,px,py-r);x.fill()}
    requestAnimationFrame(draw)})();}

/* Hiệu ứng nổi bật */
(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(calm)return;
function confetti(){const c=document.createElement('canvas');c.id='confetti';document.body.appendChild(c);const x=c.getContext('2d');
  c.width=innerWidth;c.height=innerHeight;const col=['#f6d47a','#d4a53c','#ff4fa3','#ffffff','#b47cff'];
  const P=Array.from({length:220},(_,i)=>{const left=i%2;return{x:left?0:c.width,y:c.height*.85,vx:(left?1:-1)*(3+Math.random()*c.width/110),vy:-(8+Math.random()*13),a:Math.random()*6,c:col[i%col.length]}});
  let n=0;(function f(){x.clearRect(0,0,c.width,c.height);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=.28;p.vx*=.985;if(p.vy>3)p.vy=3;p.a+=.2;
    x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-4,-2,9,5*Math.abs(Math.cos(p.a))+1);x.restore()}
    if(++n<260)requestAnimationFrame(f);else c.remove()})()}

/* 1. Màn nhung mở đầu (chỉ trang chủ, một lần mỗi phiên) */
let seen=false;try{seen=sessionStorage.getItem('curtain')}catch(e){}
if(document.getElementById('gioi-thieu')&&!seen&&!location.hash){
  const k=document.createElement('div');k.id='curtain';
  k.innerHTML='<i></i><i></i><div><p>Trần Việt Hoàng</p><small>Digital Portfolio 2026</small><button type="button" class="open">✨ Mở màn</button><button type="button" class="mute">Vào không nhạc</button></div>';
  document.body.appendChild(k);document.body.style.overflow='hidden';
  const go=music=>{try{sessionStorage.setItem('curtain','1')}catch(e){}
    if(music){if(!on)start();store('sound','on')}else{if(on)stop();store('sound','off')}
    k.classList.add('go');document.body.style.overflow='';setTimeout(confetti,500);setTimeout(()=>k.remove(),1700)};
  k.querySelector('.open').onclick=()=>go(true);k.querySelector('.mute').onclick=()=>go(false);
}
/* 2. Đèn rọi theo chuột */
const s=document.createElement('div');s.id='spot';document.body.appendChild(s);
addEventListener('pointermove',e=>{s.style.setProperty('--x',e.clientX+'px');s.style.setProperty('--y',e.clientY+'px')});
/* 3. Hiện dần khi cuộn, số đếm tăng, pháo giấy ở Tổng kết */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('in');
  if(e.target.classList.contains('stats')){e.target.querySelectorAll('b').forEach(b=>{const end=+b.textContent,t0=performance.now();
    (function up(t){const k=Math.min(1,Math.max(0,(t-t0)/1400));b.textContent=Math.round(end*k);if(k<1)requestAnimationFrame(up)})(t0)});confetti()}}),{threshold:.08});
document.querySelectorAll('main section:not(.hero) h2,.cards .card,.box,.gallery figure,.stats,.scroll,.lesson').forEach(el=>{
  if(!el.classList.contains('card'))el.classList.add('reveal');else{el.classList.add('reveal');el.style.animation='none'}io.observe(el)});
/* 4. Thẻ nghiêng 3D theo chuột */
document.querySelectorAll('.card').forEach(c=>{c.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=c.getBoundingClientRect(),
  x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transition='transform .08s';c.style.transform=`perspective(600px) rotateY(${x*12}deg) rotateX(${-y*12}deg) translateY(-6px)`});
  c.addEventListener('pointerleave',()=>{c.style.transition='';c.style.transform=''})});
})();

document.querySelectorAll('.compare input').forEach(r=>r.addEventListener('input',()=>r.parentNode.style.setProperty('--pos',r.value+'%')));

/* Dựng nền sân khấu + pháo hoa */
(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const st=document.createElement('div');st.id='stage';st.setAttribute('aria-hidden','true');
let h='<div class="rays"></div>';for(let i=1;i<=4;i++)h+=`<div class="beam b${i}"></div>`;
if(!calm)for(let i=0;i<16;i++){const s=14+Math.random()*70,d=14+Math.random()*18;h+=`<span class="orb" style="left:${Math.random()*100}%;width:${s}px;height:${s}px;animation-duration:${d}s;animation-delay:-${Math.random()*d}s"></span>`}
st.innerHTML=h+'<div class="glow"></div><div class="floor"></div>';document.body.prepend(st);
if(calm)return;
const c=document.createElement('canvas');st.appendChild(c);const x=c.getContext('2d');
const fit=()=>{c.width=innerWidth;c.height=innerHeight};fit();addEventListener('resize',fit);
let P=[],last=-9999;const col=['#ffe29a','#ff6db4','#b99bff','#8fdcff'];
(function f(t){t=t||0;
  if(t-last>1800){last=t;const side=Math.random()<.5?Math.random()*.25:.75+Math.random()*.25,cx=side*c.width,cy=(.12+Math.random()*.4)*c.height,k=col[Math.random()*col.length|0];
    for(let i=0;i<60;i++){const a=i/60*6.283,v=1.5+Math.random()*2.6;P.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:k})}}
  x.clearRect(0,0,c.width,c.height);x.lineWidth=2;
  P=P.filter(p=>p.l>0);for(const p of P){x.globalAlpha=Math.max(0,p.l);x.strokeStyle=p.c;x.beginPath();x.moveTo(p.x,p.y);p.x+=p.vx;p.y+=p.vy;p.vx*=.975;p.vy=p.vy*.975+.035;x.lineTo(p.x-p.vx*3,p.y-p.vy*3);x.stroke();p.l-=.012}
  requestAnimationFrame(f)})();
})();

/* Cảnh ban ngày: mặt trời, mây, đồi hoa, cánh hoa rơi */
(()=>{
const root=document.documentElement,stage=document.getElementById('stage'),tb=document.getElementById('theme');
const name=()=>{const light=root.dataset.theme==='light';tb.textContent=light?'🌙 Đêm diễn':'🌸 Ban ngày';tb.setAttribute('aria-label',light?'Chuyển sang sân khấu đêm':'Chuyển sang vườn hoa ban ngày')};
name();new MutationObserver(name).observe(root,{attributes:true,attributeFilter:['data-theme']});
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let h='<div class="sun"></div>';
[[10,70,-12,1],[26,95,-60,.7],[44,120,-35,.55]].forEach(([top,d,delay,s])=>h+=`<div class="cloud" style="top:${top}vh;scale:${s};animation-duration:${d}s;animation-delay:${delay}s"></div>`);
const col=['#e0457b','#ff8fb3','#ffffff','#b78cff','#ff9a5a'];
h+='<svg class="hill" viewBox="0 0 1000 100" preserveAspectRatio="none"><path d="M0 45Q200 0 450 42T1000 28V100H0Z" fill="#b9e3b0"/><path d="M0 70Q260 36 560 68T1000 58V100H0Z" fill="#94d19a"/></svg>';
for(let i=0;i<30;i++){const s=18+(i*7)%20;h+=`<svg class="bloom" viewBox="-14 -18 28 38" style="left:${i*3.4}%;bottom:${(i*29)%48}px;width:${s}px"><path d="M0 0v20" stroke="#3f8a4c" stroke-width="3"/><g fill="${col[i%5]}">`;
  for(let p=0;p<5;p++)h+=`<ellipse cy="-8" rx="5" ry="8" transform="rotate(${p*72})"/>`;h+='</g><circle r="4" fill="#ffd34d"/></svg>'}
const day=document.createElement('div');day.className='day';day.innerHTML=h;stage.appendChild(day);
if(calm)return;
const c=document.createElement('canvas');c.id='petals';document.body.appendChild(c);const x=c.getContext('2d');
const fit=()=>{c.width=innerWidth;c.height=innerHeight};fit();addEventListener('resize',fit);
const P=Array.from({length:34},()=>({x:Math.random(),y:Math.random(),r:5+Math.random()*7,s:.0006+Math.random()*.0012,p:Math.random()*6,c:['#ff8fb3','#ffb7cd','#f76a9a','#ffd1de'][Math.random()*4|0]}));
(function draw(t){t=t||0;if(root.dataset.theme==='light'){x.clearRect(0,0,c.width,c.height);for(const q of P){q.y=(q.y+q.s)%1;
  const px=q.x*c.width+Math.sin(t/1100+q.p)*40,py=q.y*(c.height+40)-20;x.save();x.translate(px,py);x.rotate(t/900+q.p);x.scale(1,.35+.65*Math.abs(Math.sin(t/600+q.p)));
  x.globalAlpha=.8;x.fillStyle=q.c;x.beginPath();x.moveTo(0,-q.r);x.bezierCurveTo(q.r,-q.r,q.r,q.r*.6,0,q.r);x.bezierCurveTo(-q.r,q.r*.6,-q.r,-q.r,0,-q.r);x.fill();x.restore()}}
  requestAnimationFrame(draw)})();
})();

/* Nhạc ban ngày */
(()=>{
const nightSchedule=schedule,nightFanfare=fanfare,day=()=>root.dataset.theme==='light';
const bars=[[48,64,67],[52,64,67],[53,65,69],[55,62,67],[57,64,69],[52,64,67],[50,65,69],[55,62,65]];
const tune=[76,79,84, 83,0,79, 81,77,81, 79,0,0, 76,81,84, 83,79,76, 77,76,74, 74,79,0];
const box=(m,t,v)=>{note(m,t,1.3,'sine',v);note(m+12,t,.5,'sine',v*.3)};
function chirp(t){for(let i=0;i<3;i++){const o=ctx.createOscillator(),g=ctx.createGain(),a=t+i*.16;
  o.frequency.setValueAtTime(2300+i*150,a);o.frequency.exponentialRampToValueAtTime(3600+i*150,a+.09);
  g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(.035,a+.02);g.gain.exponentialRampToValueAtTime(.0001,a+.11);
  o.connect(g).connect(out);o.start(a);o.stop(a+.13)}}
fanfare=t=>{if(!day())return nightFanfare(t);chirp(t);[60,64,67,72,76,79,84].forEach((m,i)=>box(m,t+.45+i*.11,.09))};
schedule=()=>{if(!day())return nightSchedule();
  while(next<ctx.currentTime+0.4){const bar=Math.floor(step/3)%8,beat=step%3,c=bars[bar],m=tune[step%24];
    if(beat===0){note(c[0],next,1.2,'triangle',.14);if(bar%4===0)chirp(next+.2)}else{note(c[1],next,.5,'sine',.045);note(c[2],next,.5,'sine',.045)}
    if(m)box(m,next,.11);
    next+=0.44;step++}};
/* đổi chế độ khi đang phát thì đổi bài */
let mode=day();new MutationObserver(()=>{if(day()===mode)return;mode=day();if(on){stop();start()}}).observe(root,{attributes:true,attributeFilter:['data-theme']});
})();
