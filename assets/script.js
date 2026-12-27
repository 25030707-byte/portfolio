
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
