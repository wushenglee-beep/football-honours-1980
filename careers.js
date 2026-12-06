const careers = {
 'Gareth Bale':{
  slug:'bale', birth:'1989-07-16', nationality:'英国', team:'威尔士', club:'已退役（2023 年 1 月）', position:'右边锋、左边锋；生涯早期也踢左后卫',
  bio:'贝尔从南安普敦的左后卫起步，在热刺逐渐踢到了锋线。他把长距离冲刺和左脚射门带到皇家马德里：2014 年欧冠决赛，他在加时赛头球反超比分；2018 年对利物浦，他替补登场，用一记倒钩再次改变了决赛。',
  clubs:[['2006–2007','南安普敦','英冠 · 职业首秀，当时为英格兰第二级别'],['2007–2013','托特纳姆热刺','英超'],['2013–2020','皇家马德里','西甲'],['2020–2021','托特纳姆热刺','英超 · 皇家马德里外租'],['2021–2022','皇家马德里','西甲 · 租借期满归队'],['2022','洛杉矶FC','美国职业足球大联盟 · 退役前最后一队']],
  sources:[['皇马球员档案','https://www.realmadrid.com/en-US/the-club/history/football-legends/gareth-bale'],['洛杉矶FC退役公告','https://www.lafc.com/news/gareth-bale-announces-retirement-from-professional-football']]
 },
 Neymar:{
  slug:'neymar', birth:'1992-02-05', nationality:'巴西', team:'巴西', club:'桑托斯（巴西甲级联赛）', position:'前腰；也踢左边锋、影锋',
  bio:'内马尔从桑托斯一线队走上职业赛场，凭借变向盘带和小范围配合在左路打开空间。在巴塞罗那，他与梅西、苏亚雷斯搭档锋线，并在 2015 年欧冠决赛补时攻入锁定胜局的一球。辗转法国和沙特后，他于 2025 年回到了出道的桑托斯。',
  clubs:[['2009–2013','桑托斯','巴甲'],['2013–2017','巴塞罗那','西甲'],['2017–2023','巴黎圣日耳曼','法甲'],['2023–2025','利雅得新月','沙特职业联赛'],['2025–至今','桑托斯','巴甲 · 回归母队']],
  sources:[['内马尔位置档案','https://www.transfermarkt.com/neymar/profil/spieler/68290'],['巴西足协球员档案','https://www.cbf.com.br/futebol-brasileiro/atletas/campeonato-brasileiro/serie-a/2026/292791'],['桑托斯续约公告','https://www.santosfc.com.br/santos-fc-e-neymar-jr-renovam-contrato-ate-o-fim-de-2026/']]
 }
};
function ageOnDate(birth,today=new Date()){
 const [year,month,day]=birth.split('-').map(Number);
 const beforeBirthday=today.getMonth()+1<month || (today.getMonth()+1===month && today.getDate()<day);
 return today.getFullYear()-year-Number(beforeBirthday);
}
const photoCredits = {
 bale:['Дмитрий Журавель / Football.ua · 2015','https://commons.wikimedia.org/wiki/File:Gareth_Bale_2015_(1).jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
 neymar:['مقداد مددی / Tasnim News Agency · 2023','https://commons.wikimedia.org/wiki/File:Neymar_Jr._with_Al_Hilal,_3_October_2023_-_03.jpg','CC BY 4.0','https://creativecommons.org/licenses/by/4.0/']
};
