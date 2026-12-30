'use strict';
const $ = q=>document.querySelector(q), $$ = q=>Array.from(document.querySelectorAll(q));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const glyphs={
 search:'<circle cx="10.5" cy="10.5" r="7.25"/><path d="m16 16 5.5 5.5"/>',
 menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
 play:'<path d="M6 4q0-1 1-.5l13 8q1 .5 0 1l-13 8q-1 .5-1-.5z" fill="currentColor" stroke="none"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',
 photo:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.7"/><path d="m4 18 4-4 3 3 6-7 4 5"/>',
 folder:'<path d="M3 18.5V6a2 2 0 0 1 2-2h5l2.5 3H19a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18"/>',
 pulse:'<path d="M1 12h5l3-8 5 16 3-10 2 2h4"/>',
 camera:'<path d="M3.8 6.5H7l2-3h6l2 3h3.2A1.8 1.8 0 0 1 22 8.3v10a1.8 1.8 0 0 1-1.8 1.8H3.8A1.8 1.8 0 0 1 2 18.3v-10a1.8 1.8 0 0 1 1.8-1.8z"/><circle cx="12" cy="13" r="4"/>',
 plane:'<path d="m3 20 18 .01M3 4l2.5 1L7 9l5.6 1.3L9 2l3 .6 6 9 2.5.7c2.8 1 2 4.2-.7 3.6L4.5 12z"/>',
 pause:'<circle cx="12" cy="12" r="9.4"/><path d="M9.6 8.5v7M14.4 8.5v7"/>',
 check:'<circle cx="12" cy="12" r="9.4"/><path d="m7.8 12 3.1 3.1 5.7-6.2"/>',
 clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6.5V12l3.6 2"/>',
 layers:'<path d="M2 7 12 2l10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 cloud:'<path d="M6 18a4.4 4.4 0 0 1-.5-8.8A6.8 6.8 0 0 1 18.8 10c5 1.3 4.2 8-1.2 8z"/>',
 scope:'<circle cx="12" cy="12" r="8"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/>',
 zoom:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
 external:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19"/>'
};
const svg=id=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+glyphs[id]+'</svg>';
$$('[data-icon]').forEach(e=>{e.innerHTML=svg(e.dataset.icon);e.setAttribute('aria-hidden','true')});
const refs={};
$$('[data-ref]').forEach(el=>{
 el.classList.add('refs');
 for(const v of el.dataset.ref.split('|')){
  const [id,label]=v.split(':'), [name,url]=archive.links[id];
  refs[id]=label||name;
  const a=document.createElement('a');
  a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.innerHTML=esc(refs[id])+svg('external');a.title='打开 '+new URL(url).hostname+'（新标签页）';
  el.append(a);
 }
});
const menu=$('#menu'),nav=$('nav');
function toggleMenu(b){menu.setAttribute('aria-expanded',String(b));nav.classList.toggle('show',b);menu.innerHTML='<i>'+svg(b?'close':'menu')+'</i>'}
menu.onclick=()=>toggleMenu(!nav.classList.contains('show'));
document.addEventListener('click',ev=>{if(nav.classList.contains('show')&&!menu.contains(ev.target))toggleMenu(false)});
const anchors=$$('nav a'),sections=anchors.map(e=>$(e.hash));
function updateNav(){
 let i=sections.reduce((a,s,k)=>s.getBoundingClientRect().top<130?k:a,0);
 anchors.forEach((a,k)=>{if(i===k)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
window.addEventListener('scroll',updateNav,{passive:true});updateNav();
const dialog=$('#viewer'),media=$('.media');
function showMedia(title,caption,node){
 $('#viewerTitle').textContent=title;
 $('#caption').textContent=caption;media.replaceChildren(node);
 dialog.showModal();media.scrollTop=media.scrollLeft=0;
}
$('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',ev=>{if(ev.target===dialog){const b=dialog.getBoundingClientRect();if(ev.clientX<b.left||ev.clientX>b.right||ev.clientY<b.top||ev.clientY>b.bottom)dialog.close()}});
dialog.onclose=()=>{media.querySelector('video')?.pause();media.replaceChildren()};
$$('[data-film]').forEach(el=>el.onclick=()=>{
 const video=document.createElement('video');video.controls=true;video.playsInline=true;video.src='assets/approach.mp4';video.poster='assets/crew.jpg';
 video.setAttribute('aria-label','HGH 进近目击情景模拟，含模拟机场、引擎与驾驶舱环境声，无对白');
 showMedia('进近目击 · 情景模拟','前 4.2 秒为地面常规起飞，随后进入驾驶舱，11.4 秒拉近观察闪光。全片由 Blender 制作，光点轨迹和环境声均为模拟，未使用现场录音。',video);
 video.play().catch(()=>{});
});
$$('[data-zoom]').forEach(btn=>{
 btn.insertAdjacentHTML('beforeend','<span>'+svg('zoom')+'</span>');
 btn.setAttribute('aria-label','放大查看 · '+btn.querySelector('img').alt);
 btn.onclick=()=>{
  const fig=btn.closest('figure'),img=btn.querySelector('img').cloneNode(true);
  img.removeAttribute('id');img.loading='eager';img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','切换放大倍率');
  img.onclick=()=>{const big=img.classList.toggle('bigger');if(big){media.scrollLeft=(media.scrollWidth-media.clientWidth)*.55;media.scrollTop=(media.scrollHeight-media.clientHeight)/2}};
  img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}};
  showMedia(fig.querySelector('b')?.textContent||fig.querySelector('figcaption').textContent.split(' · ')[0],img.alt,img);
 }
});
$$('[data-expo]').forEach(b=>b.onclick=()=>{
 const long=b.dataset.expo==='long',img=$('#expImage');
 $$('[data-expo]').forEach(a=>a.setAttribute('aria-pressed',a===b));
 img.src='assets/'+b.dataset.expo+'.jpg';img.alt=long?'长曝光模拟，原本的白色光点拉成了红白光迹，旁边有间隔的亮点。':'短曝光模拟，街道上方的移动光源呈白色光点。';
 img.parentElement.setAttribute('aria-label','放大查看 · '+img.alt);
 $('#expText').textContent=long?'2.5 秒曝光模拟 · 移动灯光留下连续光带和间断亮点。':'短曝光模拟 · 画面只记录了光点经过的一小段距离。';
});
const chart=$('#chart'),moment=$('#moment'),sky=Object.entries(archive.sky);
$('#metar').textContent=archive.wx.join('\n');
function draw(){
 const [time,d]=sky[+moment.value],w=chart.clientWidth,h=chart.clientHeight;
 const x=i=>7+(w-14)*i/(sky.length-1),y=v=>8+(h-16)*(60-v)/95;
 const color=['#fac681','#74dacb'];
 const tag=(u,v,c,t)=>'<text x="'+u+'" y="'+v+'" font-size="13" fill="'+c+'">'+t+'</text>';
 let s='';
 for(const level of [40,20,0,-20]){s+='<path stroke="'+(level===0?'#7288a4':'#2c3b50')+'" d="M0 '+y(level)+'h'+w+'"/>'+tag(0,y(level)-6,'#afc0d4',level===0?'地平线 0°':level+'°')}
 const cx=x(+moment.value);
 s+='<path stroke="#b1cee2" stroke-dasharray="4 5" d="M'+cx+' 0v'+h+'"/>';
 [1,3].forEach((col,k)=>{
  s+='<polyline stroke-width="2.4" stroke="'+color[k]+'" fill="none" points="'+sky.map((a,i)=>x(i)+','+y(a[1][col])).join(' ')+'"/><circle fill="'+color[k]+'" stroke="#091321" stroke-width="2" r="6" cx="'+cx+'" cy="'+y(d[col])+'"/>';
 });
 chart.innerHTML=s;$('#skyTime').textContent=time;moment.setAttribute('aria-valuetext','北京时间 '+time);
 ['sun','venus','bearing'].forEach((id,i)=>$('#'+id).textContent=d[[1,3,2][i]].toFixed(2)+'°');
 $$('[data-at]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.at===time));
}
moment.oninput=draw;$$('[data-at]').forEach(b=>b.onclick=()=>{moment.value=sky.findIndex(s=>s[0]===b.dataset.at);draw()});
new ResizeObserver(draw).observe(chart);draw();
const {groups,db}=buildCatalog(archive,refs);
const query=$('#query'),numPer=8;
let active='全部',page=0;
function normalize(s){return s.toLowerCase().normalize('NFKC').replace(/\s/g,'')}
function render(){
 const key=normalize(query.value),hits=db.filter(d=>(d.cat===active||active==='全部')&&normalize([d.title,d.note,d.url,d.meta,d.cat,d.extra].join(' ')).includes(key));
 const pages=Math.ceil(hits.length/numPer);
 $('#count').textContent='共 '+hits.length+' 条资料';
 $('#records').innerHTML=hits.slice(page*numPer,(page+1)*numPer).map(d=>'<a class="record" rel="noopener noreferrer" target="_blank" href="'+esc(d.url)+'"><div class="recMeta">'+d.cat+'<small>'+esc(d.meta)+'</small></div><div><div class="recTitle">'+esc(d.title)+'</div><p>'+esc(d.note)+'</p></div><i class="icon">'+svg('external')+'</i></a>').join('')||'<p class="empty">没有匹配的资料。可以换一个关键词，或重置筛选。</p>';
 $('#pager').innerHTML=pages<=1?'':'<button '+(page===0?'disabled':'')+'>上一页</button><span>'+(page+1)+' / '+pages+'</span><button '+(page===pages-1?'disabled':'')+'>下一页</button>';
 $$('#pager button').forEach((b,k)=>b.onclick=()=>{page+=k===0?-1:1;render();$('.resultsMeta').scrollIntoView()});
 $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===active));
}
function filterBy(x,clear){active=x;page=0;if(clear)query.value='';render()}
for(const group of groups){const b=document.createElement('button');b.textContent=group;b.onclick=()=>filterBy(group,false);$('#filters').append(b)}
$('#reset').onclick=()=>filterBy('全部',true);
query.oninput=()=>filterBy(active,false);
$$('[data-filter]').forEach(b=>b.onclick=()=>{filterBy(b.dataset.filter,true);location.hash='sources';$('#sources').scrollIntoView()});
function focusSearch(){toggleMenu(false);filterBy('全部',false);$('#sources').scrollIntoView();query.focus({preventScroll:true});query.select()}
$('[data-search]').onclick=focusSearch;
$('kbd').textContent=/Mac/.test(navigator.platform)?'⌘ K':'Ctrl K';
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!dialog.open){e.preventDefault();focusSearch()}
 if(e.key==='Escape'&&nav.classList.contains('show'))toggleMenu(false);
});
render();
