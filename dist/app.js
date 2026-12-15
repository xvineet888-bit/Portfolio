const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const repo='https://github.com/xvineet888-bit/';
let group='All',list=projects,index=0;
const ext=(label,href)=>'<a class="btn main" target="_blank" rel="noopener" href="'+href+'">'+label+'</a>';
const picture=p=>'<img src="media/'+p.id+'.webp" alt="'+p.name+(p.art?' concept illustration':' application screenshot')+'">'+(p.art?'<span class="art">Concept artwork</span>':'');
function show(i,scroll=true){
 index=(i+list.length)%list.length;
 const p=list[index];
 $('#projects').innerHTML='<article class="feature"><div class="desc"><div class="eyebrow">'+p.type+'</div><h3 aria-live="polite">'+p.name+'</h3><p>'+p.intro+'</p><div class="stack">'+p.stack+'</div><div class="actions">'+(p.url?ext('Live site',p.url):ext('Source code',repo+p.source))+'<a class="btn" href="'+studyLink(p)+'">Case study</a></div></div><a href="'+studyLink(p)+'" class="shot" aria-label="Open '+p.name+' case study">'+picture(p)+'</a></article>';
 $$('.thumb').forEach((b,j)=>b.setAttribute('aria-pressed',j===index));
 const b=$$('.thumb')[index],track=$('#track');
 if(scroll && $('#projects').getBoundingClientRect().top<90)$('#projects').scrollIntoView({block:'start'});
 if(scroll)track.scrollTo({left:b.offsetLeft-track.offsetLeft-(track.clientWidth-b.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 $('.progress i').style.width=(index+1)/list.length*100+'%';
}
function filter(g){
 group=g;list=projects.filter(p=>g==='All'||p.groups.includes(g));
 $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===g));
 $('#track').innerHTML=list.map(p=>'<button class="thumb"><img loading="lazy" alt="" src="media/'+p.id+'.webp">'+(p.short||p.name)+'</button>').join('');
 $('#track').scrollLeft=0;
 $$('.thumb').forEach((b,i)=>b.onclick=()=>show(i));
 $('.gallerybar').hidden=$('#track').hidden=list.length<2;
 show(0,false)
}
$('#prev').onclick=()=>show(index-1);$('#next').onclick=()=>show(index+1);
$('#work').onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1));$('.thumb[aria-pressed=true]').focus({preventScroll:true})}};
let start;
$('#projects').addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
$('#projects').addEventListener('touchend',e=>{if(!start)return;const dx=start.clientX-e.changedTouches[0].clientX;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(start.clientY-e.changedTouches[0].clientY))show(index+Math.sign(dx));start=null});
const preferred=new URLSearchParams(location.search).get('project');
filter('All');
const pos=projects.findIndex(p=>slug(p)===preferred);
if(pos>=0)show(pos,false);
$('#allProjects').innerHTML=projects.map(p=>'<a href="'+studyLink(p)+'">'+(p.short||p.name)+'</a>').join('');

const menu=$('#menu'),nav=$('#nav');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
const links=$$('nav a');
function update(){
 let current=links.filter(l=>$(l.hash).getBoundingClientRect().top<innerHeight*.38).pop()||links[0];
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)current=links.at(-1);
 links.forEach(l=>l.classList.toggle('active',l===current))
}
window.addEventListener('scroll',update,{passive:true});update();
