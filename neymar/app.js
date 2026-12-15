'use strict';
const {clubs, commons, photos, videos, refs, goals, life, transfers, honours,replays} = archive;
const publisher = id => replays[id]?.label || videos[id][1];
const $ = selector => document.querySelector(selector);
const icon = id => `<svg class="icon" aria-hidden="true"><use href="#${id}"/></svg>`;
const link = (url, label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const reference = id => link(refs[id][1], refs[id][0]);
const photo = (id, extra='') => `<img src="assets/${id}.jpg" alt="${photos[id][0]}" ${extra}>`;
const crest = id => `<img class="crest c${clubs[id][1]}" src="assets/njteam${clubs[id][1]}.png" alt="">`;
const club = id => `<span class="club">${crest(id)}${clubs[id][0]}</span>`;
const vidButton = id => `<button class="small-video" data-video="${id}" title="${videos[id][0]}">${icon('play')}${publisher(id)}</button>`;
const actions = (id, keys) => `<div class="row-actions">${vidButton(id)}<span class="sources">${keys.map(reference).join('')}</span></div>`;
const rail = $('#rail');
const imageOffsets = ['--y:33%','--y:8%','--y:6%','--y:5%;--zoom:1.08','--y:19%;--zoom:1.26'];
rail.innerHTML = goals.map((g,i) => `
  <button class="goal" data-video="${g.video}" style="${imageOffsets[i]}">
    <span class="cover">
      ${photo(videos[g.video][3])}
      ${club(g.club)}
      <time>${g.date.slice(0,4)}</time>
      <span class="play">${icon('play')}</span>
    </span>
    <strong>${g.title}</strong>
    <span class="score">${g.teams.join('　')}</span>
    <span class="source">视频 · ${publisher(g.video)}　/　${g.date}</span>
  </button>`).join('');
function syncRail(){
  $('#previous').disabled = rail.scrollLeft < 2;
  $('#nextGoal').disabled = rail.scrollWidth - rail.clientWidth - rail.scrollLeft < 2;
}
function scrollRail(d){
  const [a,b] = rail.children;
  rail.scrollBy({left:d * (b.offsetLeft-a.offsetLeft)});
}
$('#previous').onclick = () => scrollRail(-1);
$('#nextGoal').onclick = () => scrollRail(1);
rail.addEventListener('scroll',syncRail,{passive:true});
new ResizeObserver(syncRail).observe(rail);
syncRail();
$('#timeline').innerHTML = life.map(([date,title,text,id,key])=>`
  <article class="entry">
    <time>${date}</time><h3>${title}</h3><p>${text}</p>
    ${actions(id,[key])}
  </article>`).join('');
$('#moves').innerHTML = transfers.map(([date,from,to,fee,detail,id,keys])=>`
  <article class="move">
    <time>${date}</time><div class="teams">${club(from)}${icon('swap')}${club(to)}</div>
    <div><strong>${fee}</strong><p>${detail}</p></div>
    ${actions(id,keys)}
  </article>`).join('');
function filterHonours(category){
  $('#tabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===category));
  $('#awards').innerHTML = honours.filter(h=>category==='全部'||h[0]===category).map(([type,date,title,text,id,key])=>`
    <article class="award">
      ${icon('trophy')}<div><div class="category"><time>${date}</time>${type}</div>
      <h3>${title}</h3><p>${text}</p>${actions(id,[key])}</div>
    </article>`).join('');
}
$('#tabs').innerHTML = ['全部','个人奖项','俱乐部','国家队'].map(k=>`<button>${k}</button>`).join('');
$('#tabs').onclick = e=>{if(e.target.matches('button')) filterHonours(e.target.textContent)};
filterHonours('全部');

const dialog = $('dialog');
const body = $('#modalBody');
const title = $('#dialogTitle');
let lastVideo = '';
let stopPlayback;
function showModal(heading,content){
  stopPlayback?.();
  stopPlayback = null;
  title.textContent = heading;
  body.innerHTML = content;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('#closeModal').focus({preventScroll:true});
}
function showVideo(id,fromList){
  const [name,channel,url,pic,alt] = videos[id];
  const yt = !url.startsWith('https://');
  const src = yt ? 'https://www.youtube.com/watch?v='+url : url;
  const g = goals.find(g=>g.video===id);
  const more = id==='doc' ? `<a class="text-video" href="${videos.film[2]}" target="_blank" rel="noopener noreferrer">${icon('play')}央视网中文短片 · 从街头足球到巴西队长</a>` : '';
  const detail = g ? `
    <div class="match">${g.teams[0]}<b>${g.teams[1]}</b>${g.teams[2]}</div>
    <div class="meta">${g.date}　·　${g.round}　·　进球 ${g.minute}</div>
    <p>${g.text}</p><div class="why">${g.award}　${reference(g.ref)}</div>` : '';
  const back = fromList?'<button class="text-video" data-media="videos" data-back="true">返回影像库</button>':'';
  lastVideo = id;
  if(g && replays[id]){
    showModal(g.title,`<div id="replay"></div>${detail}${back}`);
    stopPlayback = playGoal($('#replay'),replays[id],videos[id],g.title);
    return;
  }
  const player = yt ?
    `<iframe class="container" title="${name}" src="https://www.youtube-nocookie.com/embed/${url}?autoplay=1&playsinline=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>` :
    `<a class="external-cover" href="${src}" target="_blank" rel="noopener noreferrer">${photo(pic)}<span class="pill yellow">${icon('play')}在央视网观看</span></a>`;
  showModal(g ? g.title : name,`${player}
    <div class="video-links"><span>视频来源 · ${link(src,channel + (yt?' / YouTube':''))}</span>${alt?link(alt[1],alt[0]):''}</div>
    ${yt?'<p class="explain">如果无法在此播放，可点击视频来源在原站观看。</p>':''}
    ${detail}${more}
    ${back}`);
}
function photoSources(){
  const entries = Object.entries(photos).map(([id,[label,author,file,license]])=>{
    const cc0 = license==='CC0';
    const terms = cc0?'CC0':('CC '+license.replaceAll('/',' ').toUpperCase());
    const url = 'https://creativecommons.org/'+(cc0?'publicdomain/zero/1.0': 'licenses/'+license)+'/';
    return `<article class="photo-entry">${photo(id)}<div><b>${label}</b>
      <p>${author}</p><div class="license">${link(commons+file,'Wikimedia Commons') }${link(url,terms)}</div></div></article>`;
  }).join('');
  return `<p class="explain">照片展示各阶段的内马尔，部分摄于其他场次。封面人物按轮廓裁切，卡片按版面取景，裁切图沿用各自原许可。</p>
    ${entries}
    <div class="credit-list">
      <p>签名 · ${link(commons+'Signature_of_Brazilian_footballer_Neymar_da_Silva_Santos_Júnior.svg','Neymar da Silva Santos Júnior / Wikimedia Commons')}，页面以白色显示。</p>
      <p>俱乐部队徽 · ESPN 图库　${Object.values(clubs).map(([label,id])=>link('https://a.espncdn.com/i/teamlogos/soccer/500/'+id+'.png',label)).join('　')}</p>
      <p>封面球场与笔触背景由 OpenAI ImageGen 生成。站标、巴西国旗图标与界面图形由本站绘制。</p>
      <p>拉丁标题字体 · ${link('assets/anton-LICENSE.txt','Anton / SIL Open Font License')}</p>
    </div>`;
}
function showLibrary(type,back){
  const isVideo = type==='videos';
  const entries = isVideo?`<div class="media-list">${Object.entries(videos).map(([id,[name,channel,,pic]])=>
    `<button data-video="${id}">${photo(pic,'loading="lazy"')}<span>${name}<small>视频 · ${publisher(id)}</small></span>${icon('play')}</button>`
  ).join('')}</div>`:photoSources();
  showModal('影像库',`<div class="tabs library-nav"><button data-media="videos" aria-pressed="${isVideo}">视频索引</button><button data-media="photos" aria-pressed="${!isVideo}">图片与授权</button></div>${entries}`);
  if(back) body.querySelector(`[data-video="${lastVideo}"]`)?.focus();
}
$('#closeModal').onclick = ()=>dialog.close();
dialog.addEventListener('close',()=>{
  if(dialog.open) return;
  stopPlayback?.();
  stopPlayback = null;
  body.replaceChildren();
});
dialog.addEventListener('click',e=>{
  if(e.target!==dialog) return;
  const rect = dialog.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom) dialog.close();
});
function menu(open){
  $('#nav').classList.toggle('open',open);
  $('.menu').setAttribute('aria-expanded',open);
  $('.menu').innerHTML=icon(open?'close':'menu');
}
document.addEventListener('click',e=>{
  if(e.target.closest('.menu')) return menu(!$('#nav').classList.contains('open'));
  if($('#nav').classList.contains('open')) menu(false);
  const btn = e.target.closest('[data-video],[data-media]');
  if(!btn) return;
  if(btn.dataset.video) showVideo(btn.dataset.video,!!btn.closest('.media-list'));
  else showLibrary(btn.dataset.media,btn.dataset.back);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')) menu(false)});
const sections = [...document.querySelectorAll('main>section')];
function highlight(){
  const current = sections.filter(el=>el.getBoundingClientRect().top<=innerHeight*0.3).at(-1)||sections[0];
  const id = innerHeight+scrollY>=document.documentElement.scrollHeight-3 ? 'honours' : current.id;
  const next = $('#nav a[href="#'+id+'"]');
  if(next.hasAttribute('aria-current')) return;
  $('#nav [aria-current]')?.removeAttribute('aria-current');
  next.setAttribute('aria-current','location');
}
addEventListener('scroll',highlight,{passive:true});
addEventListener('resize',highlight);
highlight();
