const $ = selector => document.querySelector(selector);
const modal = $('dialog');
const pageSize = 30;
let category = -1;
let page = 1;

function element(tag,text,className){
 const node = document.createElement(tag);
 if(text!==undefined) node.textContent=text;
 if(className) node.className=className;
 return node;
}
function openDetail(...content){
 $('#detail').replaceChildren(...content);
 if(typeof modal.showModal==='function')modal.showModal();
 else modal.setAttribute('open','');
 modal.scrollTop=0;
}
function closeDetail(){
 if(typeof modal.close==='function')modal.close();
 else {modal.removeAttribute('open');modal.dispatchEvent(new Event('close'));}
}
modal.querySelector('button').onclick=closeDetail;
$('#rules').onclick=()=>openDetail(element('h2','收录标准'),
 element('p','满足任一类资格即入选。同一球员的不同赛事、不同年份合并在一份档案里。'),
 element('p','八项主要荣誉包括世界杯、欧冠、欧洲杯和美洲杯冠军，以及欧洲金靴、世界杯助攻王、世界杯金靴和金球奖。选择“全部已收录荣誉”还会计入主要赛事冠军、第一名个人奖和保留的年度阵容。两个榜单都按同一荣誉的不同届次计数。'),
 ...coverageNotes.map(note=>element('p',note)),
 outbound('维基百科资料许可（CC BY-SA 4.0）','https://creativecommons.org/licenses/by-sa/4.0/'),element('br'),
 outbound('OpenFootballBase 冠军队资料及来源','https://github.com/florentfougeres/OpenFootballBase-Data/releases/tag/data-1.38.1'));
function outbound(label,url){
 const a=element('a',label);
 a.href=url;
 a.target='_blank';
 a.rel='noopener';
 return a;
}
function playerSlug(name){
 return careers[name]?.slug || encodeURIComponent(name);
}
function positionsFor(p){
 const name=p.name;
 if(careers[name])return careers[name].position;
 const variants=[...(finalDetails[name]?.positions||[]),...(extraRoles[name]?.[0]||[]),...(reviewedRoles[name]?.[0]||[]),...(playerData[name]?.positions||[]),
  ...(detailedRoles[name]?.[0]||[]),...(indexedRoles[name]?.[0]||[]),...(historicalDetails[name]?.positions||[]),
  ...(languageRoles[name]?.[0]||[])];
 const roles=[...new Set(variants)];
 if(roles.length){
  const broad=['边后卫','边锋','内锋','翼卫'];
  return roles.filter(r=>!broad.includes(r)||!roles.some(other=>other!==r&&other.endsWith(r))).join('、');
 }
 if(matchRoles[name]?.length)return matchRoles[name].map(row=>row[0]).join('、')+'（决赛位置）';
 const broad=playerData[name]?.broadPositions?.join('、');
 return broad ? broad+' · 细分位置待考' : '细分位置待考';
}
function photoFor(name){
 const special=careers[name];
 if(!special){
  const photo=historyPhotos[name]||clubPhotos[name]||officialPhotos[name]||registerPhotos[name];
  return playerPhotos[name] || (photo && {url:photo.url,page:photo.source,credit:photo.label});
 }
 const [credit,page,license,licenseUrl]=photoCredits[special.slug];
 return {url:'photos/'+special.slug+'.jpg',credit,page,license,licenseUrl};
}
function missingPhoto(){
 return element('p','本人照片待考：尚未找到可核对身份的照片。','portrait');
}
function portrait(p,photo){
 const figure=element('figure',undefined,'portrait');
 const image=element('img');
 image.src=photo.url;
 image.alt=(p.info[0]||p.name)+'的照片';
 const caption=element('figcaption');
 if(photo.caption)caption.append(photo.caption+' · ');
 caption.append(outbound(photo.credit||'图片来源',photo.page));
 if(photo.licenseUrl)caption.append(' · ',outbound(photo.license,photo.licenseUrl));
 else if(photo.license)caption.append(' · '+photo.license);
 image.onerror=()=>{image.replaceWith(element('span','照片暂未载入。'),outbound('从来源查看本人照片',photo.page));};
 figure.append(image,caption);
 return figure;
}
function personalDates(data){
 if(data.birthConflict)return data.birthConflict;
 if(data.birthYearRange)return '约 '+data.birthYearRange.join('–')+' 年出生 · 出生月份不明';
 const birth=data.birth || data.birthYear;
 if(!birth){
  return '出生年份待考 · 出生月份不明'+(data.death?' · '+data.death+' 逝世':' · 无法计算年龄');
 }
 const full=/^\d{4}-\d{2}-\d{2}$/;
 if(data.death || data.deathYear){
  const death=data.death||data.deathYear;
  const diff=parseInt(death)-parseInt(birth);
  const age=full.test(birth)&&full.test(death)?' · 享年 '+ageOnDate(birth,new Date(death+'T12:00:00'))+' 岁':' · 享年约 '+(diff-1)+'–'+diff+' 岁';
  return birth+(full.test(birth)?'':' 年出生（出生月份不明）')+' 至 '+death+age;
 }
 if(data.deathNote)return birth+(full.test(birth)?' 出生':' 年出生 · 出生月份不明')+' · '+data.deathNote;
 if(!full.test(birth))return birth+' 年出生 · 出生月份不明 · 确切年龄待考';
 const age=ageOnDate(birth);
 return age>=95?birth+' 出生 · 缺少近期生卒证明':birth+' 出生 · '+age+' 岁';
}
function bioText(p,clubs){
 const earliest=p.records[p.records.length-1];
 const name=p.info[0]||p.name;
 const results=clubs.filter(row=>row[1]);
 const start=results[0];
 const other=results.find(row=>row[1]!==start[1]);
 const path=start?name+'曾效力于'+start[1]+(other?'、'+other[1]:'')+'。':name+'的档案收录了长期保存的赛事记录。';
 const team=earliest.team?'随'+earliest.team:'';
 const role=[0,1,6,7].includes(earliest.type)?'在冠军决定战首发':'获得'+awardTitles[earliest.type];
 const summary=earliest.label+'，'+team+role+'。';
 const best=p.honours.find(group=>group.type>=0&&group.entries.length>1);
 const caps=nationalCaps[p.name]||[];
 const internationals=caps.map(([team,games,goals])=>'代表'+team+'出场 '+games+' 次'+(goals?'，攻入 '+goals+' 球':'')).join('；');
 const capText=internationals?'国家队生涯中，'+internationals+'。':'';
 return path+summary+capText+(best?'其'+best.name+'记录共有 '+best.entries.length+' 次。':'');
}
function facts(rows){
 const dl=element('dl',undefined,'facts');
 for(const [term,value] of rows)if(value)dl.append(element('dt',term),element('dd',value));
 return dl;
}
function openPlayer(p){
 const [zh,country]=p.info;
 const special=careers[p.name];
 const historical=historicalDetails[p.name]||{};
 const revised=finalDetails[p.name]||{};
 const data={...historical,...playerData[p.name],...revised};
 if(p.name==='Eusebio Videla')data.birthConflict='8 月 14 日出生 · 出生年份有 1914、1917 两种记载';
 const clubs=(special?.clubs || (data.career?.length ? data.career : historical.career) || []).map(([period,club,note])=>[period,chineseClub(club),note]);
 const observations=clubs.length>0 && clubs.some(r=>/登记|赛季记录|已核实赛季|参赛时/.test(r[2]||''));
 const registrations=observations && clubs.every(r=>/登记|参赛时/.test(r[2]||''));
 const content=[element('h2',zh||p.name)];
 if(zh && zh!==p.name && p.name!=='Kylian Mbappé')content.push(element('p',p.name));
 if(revised.positionNote)content.push(element('small',revised.positionNote));
 if(revised.careerNote)content.push(element('small',revised.careerNote));
 if(data.birthNote)content.push(element('small',data.birthNote));
 const individual=playerData[p.name];
 if(individual?.birth && historical.birth && individual.birth!==historical.birth){
  content.push(element('p','出生日期存在不同记载。个人资料记为 '+individual.birth+'，赛事名单记为 '+historical.birth+'；下方年龄按个人资料计算。','detail-source'));
 }
 if(p.name==='Kylian Mbappé'){
  const avatar=element('div',undefined,'portrait default-avatar');
  avatar.setAttribute('role','img');avatar.setAttribute('aria-label','灰色默认头像');
  content.push(avatar);
 }else{
  const photo=photoFor(p.name);
  content.push(photo?portrait(p,photo):missingPhoto());
 }
 const latestClub=clubs[clubs.length-1];
 const state=special?.club || (data.current && chineseClub(data.current)) || (data.retired?'已退役'+(latestClub&&!observations?' · 最后效力于'+latestClub[1]:''):'') || (latestClub?'最后记录：'+latestClub.slice(0,2).filter(Boolean).join(' · '):'尚无可核对的记录');
 content.push(facts([['出生与年龄',personalDates(special||data)],['场上位置',positionsFor(p)],
  ['国籍',special?.nationality || data.country],['代表队',special?.team||data.teams?.map(chineseClub).join('、')||country],
  ['俱乐部',state]]),element('p',special?.bio || bioText(p,clubs)));
 const total=p.total;
 content.push(element('h3','八项主要荣誉 '+p.coreTotal+' 次 · 全部已收录荣誉 '+total+' 次','record-heading'));
 const tally=element('div',undefined,'tally');
 for(const group of p.honours.filter(g=>g.type>=0))tally.append(element('span',group.name+' × '+group.entries.length));
 content.push(tally,element('h3',registrations?'有记录的赛事报名俱乐部':'职业俱乐部履历'));
 if(clubs.length){
  const history=element('ol',undefined,'career');
  for(const [period,club,league] of clubs){
   const row=element('li');
   row.append(element('strong',club),element('small',[period,league].filter(Boolean).join(' · ')));
   history.append(row);
  }
  content.push(history);
 }else content.push(element('p','暂缺可核对的一线队履历。'));
 const sources=element('p',undefined,'detail-source');
 for(const [label,url] of special?.sources || [])sources.append(outbound(label,url),'　');
 if(extraRoles[p.name])sources.append(outbound("位置记录",extraRoles[p.name][1]),"　");
 if(reviewedRoles[p.name])sources.append(outbound('历史位置档案',reviewedRoles[p.name][1]),'　');
 if(indexedRoles[p.name])sources.append(outbound('位置资料',indexedRoles[p.name][1]),'　');
 if(detailedRoles[p.name])sources.append(outbound('位置资料',detailedRoles[p.name][1]),'　');
 if(languageRoles[p.name]&&!detailedRoles[p.name])sources.append(outbound('场上角色',languageRoles[p.name][1]),'　');
 if(historical.source && historical.source!==data.source)sources.append(outbound('历史报名资料',historical.source),'　');
 for(const [k,label] of [['positionSource','位置文献'],['careerSource','俱乐部记录'],['birthSource','出生资料'],['deathSource','逝世资料'],['birthAlternativeSource','另一份出生记载']]){
  if(revised[k])sources.append(outbound(label,revised[k]),'　');
  if(historical[k] && historical[k]!==revised[k])sources.append(outbound(label,historical[k]),'　');
 }
 if(data.careerSource && data.careerSource!==historical.careerSource)sources.append(outbound('生涯赛季记录',data.careerSource),'　');
 if(data.secondarySource)sources.append(outbound('球员赛季与位置资料',data.secondarySource),'　');
 if(data.entitySource)sources.append(outbound('身份资料',data.entitySource),'　');
 if(data.source)sources.append(outbound('生涯资料与职业履历',data.source));
 content.push(sources);
 if(matchRoles[p.name]?.length){
  const matchList=element('details');matchList.append(element('summary','具体比赛的位置记录'));
  for(const [role,event,url] of matchRoles[p.name]){
   const item=element('p',role+' · ');item.append(outbound(event,url));matchList.append(item);
  }
  content.push(matchList);
 }
 content.push(element('h3','获奖次数与年份','record-heading'));
 for(const g of [...p.honours.filter(g=>!g.annual),...p.honours.filter(g=>g.annual)]){
  if(g.annual && !content.some(node=>node.id==='player-annual-heading')){
   const heading=element('h3','年度最佳阵容');heading.id='player-annual-heading';content.push(heading);
  }
  const box=element('details');
  box.open=g.type>=0;
  box.append(element('summary',g.name+' · '+g.entries.length+' 次'));
  const list=element('ul',undefined,'records');
  for(const e of g.entries){
   const row=element('li');
   row.append(element('span',[e.edition,e.detail].filter(Boolean).join(' · ')),outbound('来源',e.source));
   list.append(row);
  }
  box.append(list);content.push(box);
 }
 openDetail(...content);
}
function showAnnualTeams(){
 const year=Number($('#team-year').value);
 const list=$('#team-list');
 list.replaceChildren();
 const groups=new Map();
 const official=worldEleven.find(team=>team.year===year);
 if(official)groups.set(worldElevenName,{members:official.players,source:official.source});
 for(const p of profiles){
  for(const award of p.honours.filter(group=>group.annual)){
   if(official && award.name===worldElevenName)continue;
   if(!award.entries.some(entry=>awardYear(entry.edition)===year))continue;
   if(!groups.has(award.name))groups.set(award.name,{members:[]});
   groups.get(award.name).members.push([p.name,p.info[0]]);
  }
 }
 for(const [name,{members,source}] of groups){
  list.append(element('h3',name),element('small',source?'完整名单 · '+members.length+' 人':'本站收录的入选球员 · '+members.length+' 人'));
  const ul=element('ul');
  for(const [key,zh] of members){
   const li=element('li');
   const player=profiles.find(p=>p.name===key);
   if(player){
    const a=element('a',player.info[0]||zh);
    a.href='#'+playerSlug(player.name);
    li.append(a);
   }else li.textContent=zh;
   ul.append(li);
  }
  list.append(ul);
  if(source)list.append(outbound('完整名单来源',source));
 }
 if(!groups.size)list.append(element('p','该年暂无已核实的年度阵容记录。'));
}
const annualYearSelect=$('#team-year');
for(let year=archiveEnd;year>=archiveStart;year--)annualYearSelect.add(new Option(year+' 年',String(year)));
annualYearSelect.onchange=showAnnualTeams;
showAnnualTeams();

function updateYears(){
 const select=$('#year');
 const previous=select.value;
 const labels=[...new Set(profiles.flatMap(p=>p.records.filter(r=>category<0||r.type===category).map(r=>r.label)))].sort((a,b)=>b.localeCompare(a));
 select.replaceChildren(new Option('全部年份',''),...labels.map(v=>new Option(v,v)));
 if(labels.includes(previous))select.value=previous;
}
function render(){
 const term=fold($('#search').value);
 const year=$('#year').value;
 const rows=profiles.filter(p=>p.search.includes(term)&&p.records.some(r=>(category<0||r.type===category)&&(!year||year===r.label)));
 const all=$('#ranking').value==='all';
 if(all)rows.sort((a,b)=>b.total-a.total || a.name.localeCompare(b.name,'en'));
 const total=Math.ceil(rows.length/pageSize);
 $('#count').textContent=rows.length+' 位';
 $('#grid').replaceChildren();
 for(const p of rows.slice((page-1)*pageSize,page*pageSize)){
  const card=element('button',undefined,'card');
  const [zh,country,position,number]=p.info;
  const types=p.honours.filter(g=>g.type>=0).map(g=>g.name+' × '+g.entries.length);
  card.append(element('em',(all?'全部已收录 '+p.total:'八项荣誉 '+p.coreTotal)+' 次'),element('small',country ? [country,positionsFor(p),number && number+' 号'].filter(Boolean).join(' · ') : p.records[p.records.length-1].label+' 起'),
   element('strong',zh||p.name),element('span',p.name==='Kylian Mbappé'?'':zh?p.name:(p.records.find(r=>r.team)?.team||'个人荣誉')),element('footer',types.join(' · ')));
  card.onclick=()=>{history.pushState(null,'','#'+playerSlug(p.name));openPlayer(p);};
  $('#grid').append(card);
 }
 if(!rows.length)$('#grid').textContent='没有匹配的球员。请尝试其他姓名、球队或年份。';
 $('#pages').replaceChildren();
 if(total>1){
  const move=(text,step,disabled)=>{
   const button=element('button',text);
   button.disabled=disabled;
   button.onclick=()=>{page+=step;render();$('section').scrollIntoView();};
   return button;
  };
  $('#pages').append(move('上一页',-1,page===1),element('span',page+' / '+total),move('下一页',1,page===total));
 }
}
['全部球员',...titles].forEach((title,index)=>{
 const btn=element('button',title);
 btn.setAttribute('aria-pressed',index===0);
 btn.onclick=()=>{
  category=index-1;
  page=1;
  document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',b===btn));
  updateYears();
  render();
 };
 $('nav').append(btn);
});
$('#ranking').onchange=$('#year').onchange=$('#search').oninput=()=>{page=1;render();};
updateYears();
render();

function openLinkedPlayer(){
 const player=profiles.find(p=>playerSlug(p.name)===location.hash.slice(1));
 if(player)openPlayer(player);
 else if(modal.hasAttribute('open'))closeDetail();
}
window.addEventListener('hashchange',openLinkedPlayer);
modal.addEventListener('close',()=>{
 if(!modal.open && location.hash)history.replaceState(null,'',location.href.split('#')[0]);
});
openLinkedPlayer();
