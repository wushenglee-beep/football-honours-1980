const titles = ['世界杯冠军主力', '欧冠冠军主力', '欧洲金靴', '世界杯助攻王', '世界杯金靴', '金球奖', '欧洲杯冠军主力', '美洲杯冠军主力'];
const editions = [worldFinals, europeFinals, europeanShoes, worldAssists, worldBoots, goldenBalls, euroFinals, copaFinals];
const worldWinners = ['乌拉圭','意大利','意大利','乌拉圭','西德','巴西','巴西','英格兰','巴西','西德','阿根廷','意大利','阿根廷','西德','巴西','法国','巴西','意大利','西班牙','德国','法国','阿根廷','西班牙'];
const cupYears = [1930,1934,1938,1950,1954,1958,1962,1966,1970,1974,1978,1982,1986,1990,1994,1998,2002,2006,2010,2014,2018,2022,2026];
const clubSeasons = {
 '皇家马德里':[1956,1957,1958,1959,1960,1966,1998,2000,2002,2014,2016,2017,2018,2022,2024],
 '本菲卡':[1961,1962], 'AC米兰':[1963,1969,1989,1990,1994,2003,2007],
 '国际米兰':[1964,1965,2010], '凯尔特人':[1967], '曼联':[1968,1999,2008],
 '费耶诺德':[1970], '阿贾克斯':[1971,1972,1973,1995], '拜仁慕尼黑':[1974,1975,1976,2001,2013,2020],
 '利物浦':[1977,1978,1981,1984,2005,2019], '诺丁汉森林':[1979,1980],
 '阿斯顿维拉':[1982], '汉堡':[1983], '尤文图斯':[1985,1996], '布加勒斯特星':[1986],
 '波尔图':[1987,2004], 'PSV埃因霍温':[1988], '贝尔格莱德红星':[1991],
 '巴塞罗那':[1992,2006,2009,2011,2015], '马赛':[1993], '多特蒙德':[1997],
 '切尔西':[2012,2021], '曼城':[2023], '巴黎圣日耳曼':[2025,2026]
};
const clubByYear = new Map(Object.entries(clubSeasons).flatMap(([club,years])=>years.map(year=>[year,club])));
function fold(value){
 return value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[’']/g,'').replace(/[-.]/g,' ').replace(/\s+/g,' ').trim();
}
function awardYear(value){
 const match=String(value).match(/^(\d{4})(?:[–—/-](\d{4}|\d{2})(?!\d))?/);
 if(!match)return NaN;
 const first=Number(match[1]);
 if(!match[2])return first;
 if(match[2].length===4)return Number(match[2]);
 const end=first-first%100+Number(match[2]);
 return end<first?end+100:end;
}
const archiveStart=1981,archiveEnd=2026;
const inArchive=value=>awardYear(value)>=archiveStart && awardYear(value)<=archiveEnd;
const worldElevenName='国际职业球员工会世界最佳十一人';
function buildProfiles(){
 const people = new Map();
 for(const [type,rows] of editions.entries()){
  for(const [edition,source,names,champion] of rows){
   const year = awardYear(edition);
   const label = type===1 ? (year-1)+'/'+String(year).slice(-2) : String(edition);
   if(!inArchive(label))continue;
   const team = type===0 ? worldWinners[cupYears.indexOf(year)] : type===1 ? clubByYear.get(year) : champion || '';
   for(const name of names){
    const id = name;
    if(!people.has(id)) people.set(id,{name,info:playerInfo[name] || [playerData[name]?.nameZh || name,champion || ''],records:[]});
    const player = people.get(id);
    player.records.push({type,label,year,source,team,shared:type>=2 && type<=5 && names.length>1});
   }
  }
 }
 const result = [...people.values()];
 for(const p of result){
  p.records.sort((a,b)=>b.year-a.year || a.type-b.type);
  p.honours=collectHonours(p);
  p.total=p.honours.reduce((sum,g)=>sum+g.entries.length,0);
  p.coreTotal=p.honours.filter(g=>g.type>=0).reduce((sum,g)=>sum+g.entries.length,0);
  const bio=playerData[p.name];
  p.search=fold([p.name,...p.info,bio?.nameZh,...(bio?.positions||[]),...(bio?.career||[]).flatMap(row=>[row[1],chineseClub(row[1])]),...p.records.map(r=>r.team)].filter(Boolean).join(' '));
 }
 return result.sort((a,b)=>b.coreTotal-a.coreTotal || a.name.localeCompare(b.name,'en'));
}
const awardTitles = ['世界杯冠军','欧冠冠军','欧洲金靴','世界杯助攻王','世界杯金靴','金球奖','欧洲杯冠军','美洲杯冠军'];
function awardEdition(type, value){
 const s=String(value).replace(/[–—-]/g,'/');
 const season=s.match(/^(\d{4})\/(\d{2}|\d{4})$/);
 if(season)return season[1]+'/'+season[2].slice(-2);
 if(type===1 && /^\d{4}$/.test(s))return (Number(s)-1)+'/'+s.slice(-2);
 return s;
}
function collectHonours(p){
 const groups=new Map();
 function add(type,title,label,source,detail=''){
  if(!inArchive(label))return;
  const annual=type<0 && ((annualTeamEligible(p.name,title,awardYear(label)) && annualTeamNames[title]) || (title===worldElevenName && title));
  const name=type>=0 ? awardTitles[type] : annual || (majorHonourNames[title] && majorHonourEligible(title,awardYear(label)) && majorHonourNames[title]);
  if(!name)return;
  if(!groups.has(name))groups.set(name,{type,name,annual:Boolean(annual),entries:new Map()});
  const entries=groups.get(name).entries;
  const edition=awardEdition(type,label);
  if(!entries.has(edition))entries.set(edition,{edition,source,detail});
 }
 for(const r of p.records){
  const note=r.type===3 ? assistTotals[r.year]+' 次助攻' : [0,1,6,7].includes(r.type) ? '冠军决定战首发' : '';
  add(r.type,'',r.label,r.source,[r.team,note,r.shared?'并列':'',r.type===4&&r.year<1982?'当届最佳射手':''].filter(Boolean).join(' · '));
 }
 for(const [type,label,url] of squadHonours[p.name]||[])add(type,'',label,url,'冠军队成员');
 const record=personalHonours[p.name];
 if(record){
  for(const [type,title,years] of record[1]){
   for(const year of years){
    if(type>=2 && type<=5)continue;
    if(annualTeamNames[title]===worldElevenName && worldEleven.some(x=>x.year===awardYear(year)))continue;
    // The two 1959 Copa América editions must have a host before they can be merged.
    if(type===7 && year==='1959')continue;
    const source='https://en.wikipedia.org/w/index.php?oldid='+record[0]+'#Honours';
    if(title==="FIFA World Player of the Year/FIFA Ballon d'Or/The Best FIFA Men's Player"){
     // In 2010–2015 this was the joint FIFA Ballon d'Or, already recorded above.
     if(+year<2010)add(-1,'FIFA World Player of the Year',year,source);
     if(+year>2015)add(-1,"The Best FIFA Men's Player",year,source);
    }else add(type,title,year,source);
   }
  }
 }
 for(const team of worldEleven){
  if(team.players.some(([name])=>name===p.name))add(-1,worldElevenName,String(team.year),team.source);
 }
 return [...groups.values()].map(({type,name,annual,entries})=>({type,name,annual,entries:[...entries.values()].sort((a,b)=>b.edition.localeCompare(a.edition))}))
  .sort((a,b)=>(a.type<0?8:a.type)-(b.type<0?8:b.type)||a.name.localeCompare(b.name));
}
const profiles = buildProfiles();
