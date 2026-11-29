const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'✕ Close':'☰ Menu';});}
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{nav?.classList.remove('open');if(toggle){toggle.textContent='☰ Menu';toggle.setAttribute('aria-expanded','false');}}));
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();