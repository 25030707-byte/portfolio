
const root=document.documentElement;
try{const t=localStorage.getItem('theme');if(t)root.dataset.theme=t}catch(e){}
document.getElementById('theme').onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}};
const d=document.getElementById('zoom');
document.querySelectorAll('figure img').forEach(i=>i.onclick=()=>{const z=d.querySelector('img');z.src=i.src;z.alt=i.alt;d.showModal()});
d.onclick=()=>d.close();
