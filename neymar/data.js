// Videos remain with their publishers. Extra links are alternate coverage, not mirrors.
const archive = (() => {
  const clubs = {
    santos:['桑托斯',2674], barcelona:['巴塞罗那',83], paris:['巴黎圣日耳曼',160], hilal:['利雅得新月',929]
  };
  const commons = 'https://commons.wikimedia.org/wiki/File:';
  const photos = {
    brazil:['巴西国家队 · 2018 年世界杯赛前','Кирилл Венедиктов / soccer.ru','Bra-Cos_(1).jpg','by-sa/3.0'],
    santos:['桑托斯 · 2011 年世俱杯决赛','Chris Johnson','Neymar_Junior_the_Future_of_Brazil.jpg','by-sa/2.0'],
    barcelona:['巴塞罗那 · 2015 年 2 月西甲','Alex Fau · Danyele 裁切','Neymar_-_FC_Barcelona_-_2015.jpg','by/2.0'],
    paris:['巴黎圣日耳曼 · 2018 年热身照','Balkan Photos','Neymar_2018_(cropped)_2.jpg','by-sa/2.0'],
    hilal:['利雅得新月 · 2023 年亚冠对纳萨吉','Tasnim News Agency','Neymar_Jr._with_Al_Hilal,_3_October_2023_-_08.jpg','by/4.0'],
    return:['桑托斯 · 2025 年 2 月对诺瓦里桑蒂诺','JoãoDaCunhaNeto','Estádio_Doutor_Jorge_Ismael_de_Biasi_2025_Novorizontino_x_Santos_10_(Neymar).jpg','CC0'],
    rio:['巴西国奥队 · 2016 年里约奥运决赛','Fernando Frazão / Agência Brasil','Brasil_conquista_primeiro_ouro_olímpico_no_futebol_1039247-20082016-_mg_3424.jpg','by/3.0/br']
  };
  const cctv = 'https://tv.cctv.com/';
  const videos = {
    film:['从街头足球到巴西队长','央视网 · 国际足球',cctv+'2022/09/26/VIDE9eQRnTvnYRPrh1wexoRL220926.shtml','brazil'],
    doc:['内马尔：完美乱局 · 纪录片预告','Netflix','dpL5zS-PngE','brazil'],
    childhood:['21 岁生日特辑 · 童年与足球','Neymar Jr','9dlMny8VMBM','santos'],
    debut:['桑托斯首秀后采访 · 电台录音','FUTNÁTICO / Jovem Pan','rhNcnV87fvw','santos'],
    selecao:['回忆巴西国家队首秀','Neymar Jr','chlZpdjVNAY','brazil'],
    libertadores:['南美解放者杯决赛次回合 · 桑托斯对佩纳罗尔','CONMEBOL Libertadores','1t7jalqO5Uw','santos'],
    flamengo:['桑托斯对弗拉门戈 · 巴甲集锦','ge tv','o2kAoGM3G5w','santos',['央视网 · 历届普斯卡什奖',cctv+'2022/01/24/VIDEnONXXSJg9puw5Vd3Fm7j220124.shtml']],
    campnou:['内马尔在诺坎普亮相','FC Barcelona','H7gXC2RZRNo','barcelona'],
    confed:['联合会杯决赛 · 巴西对西班牙','FIFA','t-rI2RST_CY','brazil'],
    berlin:['欧冠决赛 · 尤文图斯对巴塞罗那','UEFA','eV3MOoAbv0w','barcelona'],
    villarreal:['面对比利亚雷亚尔的挑球转身','LALIGA','jBi0vbkehoY','barcelona',['巴萨官网 · 单球回放','https://www.fcbarcelona.com/en/videos/771009/what-a-goal-from-neymar-against-villarreal']],
    olympics:['里约奥运会决赛 · 制胜点球','Olympics','-Jmjn_dJt_4','rio'],
    parc:['王子公园球场亮相','Paris Saint-Germain','KybxDtu_U_8','paris'],
    unfp:['法国职业球员工会颁奖典礼','AFP','pE1ag2Xr9fw','paris'],
    strasbourg:['对斯特拉斯堡的补时倒钩','Ligue 1','kpF3b6LlP2Q','paris'],
    france:['法国超级杯 · 巴黎对南特','beIN SPORTS USA','KaM4JDxmMdM','paris'],
    samba:['内马尔第六次获得桑巴金球奖','央视网 · 天下足球',cctv+'2023/02/13/VIDEZfghzsAdQxRb9LxUbgsl230213.shtml','paris'],
    riyadh:['利雅得新月亮相仪式','AFP Português','Wb5He6CMKyk','hilal'],
    bolivia:['世界杯预选赛 · 巴西对玻利维亚','CONMEBOL','3Lb1-FQIQNw','brazil'],
    nassaji:['纳萨吉对利雅得新月 · 亚冠集锦','The AFC Hub','kcJCAklOnzQ','hilal',['亚足联 · 比赛集锦','https://www.the-afc.com/en/club/afc_champions_league/news/group_d_nassaji_mazandaran_irn_v_al_hilal_sfc_ksa_2.html']],
    saudi:['利雅得新月联赛颁奖仪式','Saudi Pro League','aPvw21zfXS4','hilal'],
    farewell:['内马尔告别新月','央视网 · 国际足球',cctv+'2025/01/29/VIDE9ebdBpmYcihiXcpwF2hF250129.shtml','hilal'],
    vila:['内马尔重返桑托斯 · 现场仪式','Santos TV','FUkbtA8oc5o','return'],
    limeira:['角球直接破门 · 对利梅拉国际','UOL','Ao1ankVNemw','return',['ge · 无人机视角','https://ge.globo.com/sp/santos-e-regiao/noticia/2025/02/24/drone-filma-golaco-olimpico-de-neymar-pelo-santos-veja-o-video.ghtml']],
    worldcup:['内马尔：最后一舞，泪已成诗','央视网 · 天下足球',cctv+'2026/07/28/VIDELlpdFGoYdWnIguOurwBn260728.shtml','brazil']
  };
  const refs = {
    early:['桑托斯官网','https://www.santosfc.com.br/neymar-o-principe-da-vila/'],
    santos:['桑托斯官网','https://www.santosfc.com.br/neymar-jr-recebe-homenagem-pelos-250-jogos-com-a-camisa-do-santos-fc/'],
    barca:['巴萨球员档案','https://players.fcbarcelona.com/en/player/603-neymar-neymar-da-silva-santos-junior'],
    campnou:['欧足联','https://www.uefa.com/uefachampionsleague/news/020a-0e85073904d5-c99b88750864-1000--neymar-excited-by-messi-alliance/'],
    fee:['巴萨签约说明','https://www.fcbarcelona.com/en/news/1129998/fc-barcelona-demand-legal-action-over-neymar-signing-be-dismissed'],
    psg:['巴萨解约公告','https://www.fcbarcelona.com/en/football/first-team/news/748497/fc-barcelona-communique-on-neymar-jr'],
    france:['巴黎圣日耳曼','https://www.psg.fr/football-masculin/palmares'],
    hilal:['路透社 / UOL','https://www.uol.com.br/esporte/ultimas-noticias/reuters/2023/08/15/neymar-assina-com-al-hilal-e-confirma-saida-do-psg.htm'],
    release:['新月解约公告','https://alhilal.com/en/news/al-hilal-and-neymar-agree-to-terminate-contract-by-mutual-consent'],
    home:['桑托斯官宣','https://www.santosfc.com.br/assumindo-a-10-de-rei-pele-idolo-neymar-jr-esta-de-volta-ao-santos-fc/'],
    renew:['桑托斯续约公告','https://www.santosfc.com.br/santos-fc-e-neymar-jr-renovam-contrato-ate-o-fim-de-2026/'],
    ucl:['欧足联','https://www.uefa.com/uefachampionsleague/history/seasons/2015/statistics/'],
    unfp:['UNFP','https://www.unfp.org/2018/05/neymar-jr-marque-son-territoire/'],
    saudi:['沙特职业联赛','https://www.spl.com.sa/en/news/neymar-hails-title-winning-al-hilal-teammates'],
    national:['国际足联','https://www.fifa.com/pt/news/articles/neymar-maior-goleador-selecao-brasileira-pele'],
    cup:['国际足联','https://www.fifa.com/pt/tournaments/mens/worldcup/canadamexicousa2026/articles/como-foram-os-jogadores-do-brasileirao-na-copa'],
    confed:['国际足联','https://inside.fifa.com/es/tournaments/mens/confederationscup/russia2017/news/a-21-dias-neymar-encandila-al-mundo-2883223'],
    puskas:['国际足联','https://www.fifa.com/en/the-best-fifa-football-awards/articles/watch-every-puskas-award-winner'],
    samba:['央视网',videos.samba[2]],
    olympics:['奥林匹克官方频道','https://www.youtube.com/watch?v=-Jmjn_dJt_4'],
    nominee:['国际足联','https://inside.fifa.com/es/news/cual-ha-sido-el-mejor-gol-del-ano-tu-decides-2852550'],
    parisGoal:['Culture PSG','https://www.culturepsg.com/es/news/club/un-des-buts-de-neymar-elu-but-de-la-saison-par-les-fans/32967'],
    afc:['亚足联','https://www.the-afc.com/en/club/afc_champions_league/news/acl_goals_of_the_group_stage_-_matchday_two.html'],
    paulista:['桑托斯官网','https://www.santosfc.com.br/neymar-vence-premio-de-gol-mais-bonito-do-paulistao-guilherme-e-escobar-entram-na-selecao-do-campeonato/']
  };
  const goals = [
    {club:'santos', date:'2011.07.27',title:'连过数人，巧射破门',video:'flamengo',minute:'25′',teams:['桑托斯','4–5','弗拉门戈'],round:'巴甲 · 第 12 轮', award:'2011 年 FIFA 普斯卡什奖',ref:'puskas',
      text:'内马尔在左路启动，与队友打出撞墙配合。禁区前，他把球从防守人身边拨过，抢在门将扑出前用右脚将比分改写为 3–0。'},
    {club:'barcelona',date:'2015.11.08',title:'挑球过顶，转身抽射',video:'villarreal',minute:'85′',teams:['巴塞罗那','3–0','比利亚雷亚尔'],round:'西甲 · 第 11 轮',award:'2016 年 FIFA 普斯卡什奖提名',ref:'nominee',
      text:'苏亚雷斯从左路送来传球。内马尔停球后顺势一挑，皮球越过后卫的头顶。他转过身，球还没落地，右脚已经迎了上去。'},
    {club:'paris',date:'2019.09.14',title:'补时倒钩绝杀',video:'strasbourg',minute:'90+2′',teams:['巴黎圣日耳曼','1–0','斯特拉斯堡'],round:'法甲 · 第 5 轮',award:'巴黎球迷票选 2019/20 赛季队内最佳进球',ref:'parisGoal',
      text:'比赛进入补时，比分仍是 0–0。迪亚洛从左路传中，内马尔背对球门腾空倒钩，皮球击中立柱内侧弹入网窝。'},
    {club:'hilal',date:'2023.10.03',title:'脚后跟做球，左脚低射',video:'nassaji',minute:'58′',teams:['纳萨吉','0–3','利雅得新月'],round:'亚冠 · D 组第 2 轮',award:'亚足联小组赛第 2 轮最佳进球候选',ref:'afc',
      text:'禁区弧附近，内马尔用脚后跟把球磕给队友，随即前插接回传，左脚低射打入球门右下角。这是他加盟利雅得新月后的首粒正式比赛进球。'},
    {club:'santos',date:'2025.02.23',title:'角球直接破门',video:'limeira',minute:'27′',teams:['利梅拉国际','0–3','桑托斯'],round:'圣保罗州锦标赛 · 第 12 轮',award:'2025 年圣保罗州锦标赛最佳进球',ref:'paulista',
      text:'回到桑托斯后，内马尔从角旗区踢出一道内旋弧线。皮球越过门将，碰到远端立柱弹进球门，场上比分变成 0–2。'}
  ];
  // Date, title, account, associated footage and fact source.
  const life = [
    ['1992.02.05','从家里的客厅开始','内马尔出生在巴西圣保罗州莫日达斯克鲁济斯。小时候，家里的椅子和沙发是他带球绕过的对手，房门就是球门。后来他踢起了五人制足球。','childhood','early'],
    ['2009.03.07','17 岁，桑托斯一队首秀','从桑托斯青训走出，内马尔在圣保罗州锦标赛对阵奥埃斯特时替补出场。桑托斯以 2–1 取胜。','debut','santos'],
    ['2010.08.10','穿上巴西队球衣','18 岁的内马尔第一次代表巴西成年国家队出战。面对美国队，他用一记头球打进国家队首球。','selecao','national'],
    ['2011.06.22','把解放者杯带回桑托斯','决赛次回合，内马尔打破僵局，桑托斯 2–1 击败佩纳罗尔。时隔 48 年，俱乐部再次登上南美之巅。','libertadores','santos'],
    ['2015.06.06','柏林之夜，三冠加冕','与梅西、苏亚雷斯组成锋线三叉戟的内马尔，在欧冠决赛补时阶段锁定 3–1 的胜局。巴萨由此集齐西甲、国王杯和欧冠冠军。','berlin','barca'],
    ['2016.08.20','马拉卡纳的最后一罚','里约奥运男足决赛，内马尔任意球首开纪录。巴西与德国战成 1–1，点球大战中他罚进决胜球，巴西首次拿到奥运男足金牌。','olympics','olympics'],
    ['2017—2023','从巴黎到利雅得','为巴黎圣日耳曼出战 173 场、打入 118 球，内马尔随队五夺法甲冠军。2023 年夏天，他结束了六年的巴黎生涯，加盟利雅得新月。','riyadh','hilal'],
    ['2023.09.08','第 79 粒国家队进球','在巴西 5–1 战胜玻利维亚的世预赛中，内马尔梅开二度。按国际足联的男子国际 A 级赛统计，他在这场比赛中超越贝利。','bolivia','national'],
    ['2025.01.31','回到起点，接过 10 号','与利雅得新月协商解约后，内马尔重新披上桑托斯球衣，身穿贝利曾穿过的 10 号。俱乐部后来宣布与他续约至 2026 年底。','vila','renew'],
    ['2026.07.05','第四次世界杯之旅','在对挪威的世界杯八分之一决赛中，内马尔主罚点球命中。这也是他继 2014、2018、2022 年之后，再一次在世界杯正赛进球。','worldcup','cup']
  ];
  const transfers = [
    ['2013.06.03','santos','barcelona','5,710 万欧元','巴萨最初公布的转会金额，含支付给 N&N 公司的 4,000 万欧元。','campnou',['campnou','fee']],
    ['2017.08.03','barcelona','paris','2.22 亿欧元','支付合同解约金后离队，刷新当时的足坛转会费纪录。','parc',['psg','hilal']],
    ['2023.08.15','paris','hilal','约 9,000 万欧元','据路透社报道，另有浮动条款。俱乐部未公布具体金额。','riyadh',['hilal']],
    ['2025.01.31','hilal','santos','自由加盟','1 月 28 日新月宣布双方协商解约，三天后桑托斯宣布他回归。','vila',['release','home']]
  ];
  const honours = [
    ['个人奖项','2011','FIFA 普斯卡什奖','桑托斯对弗拉门戈的个人突破获年度最佳进球。','flamengo','puskas'],
    ['个人奖项','2011、2012','南美足球先生','效力桑托斯期间连续两年当选。','libertadores','campnou'],
    ['个人奖项','2013','联合会杯金球奖','在本土夺冠，并当选赛事最佳球员。','confed','confed'],
    ['个人奖项','2014/15','欧冠最佳射手','打进 10 球，与梅西、C 罗并列榜首。','berlin','ucl'],
    ['个人奖项','2017/18','法甲最佳球员','加盟巴黎的首个赛季获得法国职业球员工会表彰。','unfp','unfp'],
    ['个人奖项','2022','第六次荣获桑巴金球奖','表彰效力海外俱乐部的巴西球员。','samba','samba'],
    ['个人奖项','2025','圣保罗州锦标赛最佳进球','回归后对利梅拉国际，角球直接破门。','limeira','paulista'],
    ['俱乐部','2010—2012','桑托斯','2011 年南美解放者杯、2010 年巴西杯、2012 年南美优胜者杯，以及 2010 至 2012 年连续三届圣保罗州冠军。','libertadores','santos'],
    ['俱乐部','2013—2017','巴塞罗那','2014/15 赛季欧冠冠军、两次西甲冠军、三次国王杯冠军，另有世俱杯及西班牙超级杯等荣誉。','berlin','barca'],
    ['俱乐部','2017—2023','巴黎圣日耳曼','五次法甲冠军（2018、2019、2020、2022、2023），三次法国杯冠军，另有法国联赛杯和法国超级杯。','france','france'],
    ['俱乐部','2023/24','利雅得新月','球队赢得沙特职业联赛冠军。内马尔因伤缺席了该赛季大部分比赛。','saudi','saudi'],
    ['国家队','2013','联合会杯冠军','决赛巴西 3–0 西班牙，内马尔打进第二球。','confed','confed'],
    ['国家队','2016','里约奥运会男足金牌','巴西国奥队在点球大战中以 5–4 战胜德国，首次摘金。','olympics','olympics']
  ];
  // Keep playback positions against each specific public broadcast.
  function broadcast(host,guid,episode,page,start=0,end=null,section='天下足球'){
    return {label:'央视网 · '+section,episode,page:page.startsWith('https:')?page:cctv+page,start,end,
      url:`https://${host}/asp/hls/main/0303000a/3/default/${guid}/main.m3u8?maxbr=2048`};
  }
  const chapter=(source,title,start,end)=>({...source,title,start,end});
  const film=broadcast('hls.cntv.lxdns.com','ab1153ee07f849f1b4bbb927ce83d8ef','世界杯回眸 · 内马尔从街头足球到巴西队长',videos.film[2],0,null,'国际足球');
  const doc=broadcast('hls.cntv.lxdns.com','404c6cb301bd4f5f80cb525c58ef6f85','内马尔：归去来兮','2025/02/17/VIDEgwiRZRJ06hEF4UcAlAVu250217.shtml');
  const youth=broadcast('hls.cntv.lxdns.com','202d3d7384634b1fa492b9b4929cc994','巨星年少时：内马尔','https://sports.cctv.com/2025/04/22/VIDEl8zYQ0Xgd2o7x873Y8v1250422.shtml',0,null,'国际足球');
  const replays = {
    film,doc,
    childhood:chapter(film,'从街头到球场',7,29),
    debut:chapter(youth,'少年内马尔 · 桑托斯训练与采访',28,125),
    selecao:chapter(film,'国家队首秀 · 头球攻破美国队球门',29,47.5),
    libertadores:chapter(doc,'解放者杯决赛 · 进球与捧杯',117.5,131),
    campnou:chapter(doc,'告别桑托斯，亮相巴塞罗那',194,233),
    confed:broadcast('newcntv.qcloudcdn.com','2ba63e09704d4b349ad19eab9fca5b5c','巴西夺得联合会杯冠军','2013/07/01/VIDE1372639443056656.shtml',0,null,'朝闻天下'),
    berlin:broadcast('hls.cntv.lxdns.com','2802785dd20b435b929ce4cfaa402977','2014/15 赛季欧冠决赛 · 尤文图斯 1–3 巴塞罗那','https://sports.cctv.com/2020/06/04/VIDEaHzrVJbnl364CQsPsH5k200604.shtml',0,null,'欧冠'),
    olympics:broadcast('hls.cntv.lxdns.com','63827e5ba9d748c4a9a8594d88fd3adc','内马尔点球制胜，巴西夺奥运男足金牌','https://2016.cctv.com/2016/08/21/VIDEyWcMbFTLZIu0VTNB19Yp160821.shtml',0,null,'夺金时刻'),
    parc:chapter(doc,'巴黎圣日耳曼 · 王子公园球场亮相',603,688),
    unfp:chapter(doc,'加盟巴黎首季 · 法甲赛场回顾',689,723),
    france:broadcast('hls.cntv.lxdns.com','91effdc8ef76473680c0ef0eb2a5c8d8','十年九冠，大巴黎称霸法国超级杯','2022/08/01/VIDEm3nVNntuQA4d2UDbSZY6220801.shtml'),
    samba:broadcast('hls.cntv.lxdns.com','bd0ee5359bf8411891c9d045bc86969b','内马尔第六次获得桑巴金球奖',videos.samba[2]),
    riyadh:broadcast('newcntv.qcloudcdn.com','6fa110d360d54554914f63555a544ca5','告别欧洲，内马尔转会利雅得新月','2023/08/21/VIDEuD9iX9k1f8pDFZm1JAds230821.shtml'),
    bolivia:broadcast('hls.cntv.lxdns.com','50f360b7e15e4ffc9c5cbd632032d7ee','内马尔两射一传，巴西大胜玻利维亚','2023/09/11/VIDEpYzZwlUZ6vKQzjeSiUKS230911.shtml'),
    saudi:chapter(doc,'新月夺冠赛季 · 亮相与比赛回顾',1182,1213),
    farewell:broadcast('hls.cntv.lxdns.com','cc02ad6677014f0cbaa22cc040570f6e','内马尔告别新月，有望回归桑托斯',videos.farewell[2],0,null,'国际足球'),
    vila:chapter(doc,'重返桑托斯 · 球迷欢迎仪式',0,84),
    flamengo:broadcast('newcntv.qcloudcdn.com','ef8535090f9b499f9e94b28e015178c1','历届普斯卡什奖最佳进球全记录','2022/01/24/VIDEnONXXSJg9puw5Vd3Fm7j220124.shtml',61.4,94.8),
    villarreal:broadcast('hls.cntv.lxdns.com','718eef70c8e3424dba29a23f7a34ba9d','内马尔巴萨十佳进球精彩回顾','2017/08/14/VIDEU0EfjYbdBSc28fk9wru1170814.shtml',248,273),
    strasbourg:broadcast('hls.cntv.lxdns.com','60c546eae06f4282be5e29bde46ba947','内马尔倒钩获大巴黎赛季最佳','2020/07/20/VIDE8VMnpLUbZVrh2gI3la6C200720.shtml',2,40),
    nassaji:chapter(doc,'亚冠首球 · 纳萨吉对利雅得新月',1189,1198.2),
    limeira:broadcast('newcntv.qcloudcdn.com','ed9a14affbc14a0790a8b7d9cd085ec8','内马尔角球直接破门领衔一周十佳进球','2025/02/24/VIDE5kCPKdWbwuAI73nG2gOl250224.shtml',201.6,223),
    worldcup:broadcast('newcntv.qcloudcdn.com','aa64be18c6d34e22b20264526452072e','内马尔：最后一舞，泪已成诗',videos.worldcup[2])
  };
  return {clubs,commons,photos,videos,refs,goals,life,transfers,honours,replays};
})();
