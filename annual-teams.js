// 精确匹配原文标题。大小写不同的历史奖项有时出自不同评选机构。
const annualTeamNames = Object.freeze({
  "FIFA FIFPRO Men's World 11": "国际职业球员工会世界最佳十一人",
  "FIFA FIFPRO World 11": "国际职业球员工会世界最佳十一人",
  "FIFA FIFPRO World XI": "国际职业球员工会世界最佳十一人",
  "FIFA FIFPro World 11": "国际职业球员工会世界最佳十一人",
  "FIFA FIFPro World XI": "国际职业球员工会世界最佳十一人",
  "FIFA FIFPro World11": "国际职业球员工会世界最佳十一人",
  "FIFA/FIFPro World XI": "国际职业球员工会世界最佳十一人",
  "FIFPRO Men's World 11": "国际职业球员工会世界最佳十一人",
  "FIFPRO World 11": "国际职业球员工会世界最佳十一人",
  "FIFPRO World XI": "国际职业球员工会世界最佳十一人",
  "FIFPro World XI": "国际职业球员工会世界最佳十一人",
  "FIFA Men's World 11": "国际足联男子年度最佳十一人",
  "UEFA Fans' Team of the Year": "欧足联球迷票选年度最佳阵容",
  "UEFA Team of the Year": "欧足联球迷票选年度最佳阵容",
  "CAF Team of the Year": "非洲足联年度最佳阵容",
  "CONCACAF Best XI": "中北美洲及加勒比海足联年度最佳阵容",
  "PFA Team of the Year": "英格兰职业球员工会顶级联赛年度最佳阵容",
  "PFA First Division Team of the Year": "英格兰职业球员工会顶级联赛年度最佳阵容",
  "PFA Premier League Team of the Year": "英格兰职业球员工会顶级联赛年度最佳阵容",
  "Premier League PFA Team of the Year": "英格兰职业球员工会顶级联赛年度最佳阵容",
  "PFA Scotland Team of the Year": "苏格兰职业球员工会顶级联赛年度最佳阵容",
  "SPFA Team of the Year": "苏格兰职业球员工会顶级联赛年度最佳阵容",
  "Ligue 1 Team of the Year": "法国职业球员工会法甲年度最佳阵容",
  "UNFP Ligue 1 Team of the Year": "法国职业球员工会法甲年度最佳阵容",
  "Serie A Team of the Year": "意大利球员工会意甲年度最佳阵容",
  "SJPF Primeira Liga Team of the Year": "葡萄牙职业球员工会葡超年度最佳阵容",
  "Quinas de Ouro Award – Primeira Liga Best XI": "葡萄牙足协金盾奖葡超最佳十一人",
  "Swiss Super League Team of the Year": "瑞士职业球员协会年度金阵容",
  "Trophy Footballer – Prva HNL Team of the Year": "克罗地亚足球奥斯卡甲级联赛年度最佳阵容",
  "J. League Best Eleven": "日本职业足球联赛年度最佳十一人",
  "J.League Best XI": "日本职业足球联赛年度最佳十一人",
  "MLS Best XI": "美国职业足球大联盟年度最佳十一人",
  "North American Soccer League (NASL) All-Star team": "北美足球联赛年度全明星阵容",
  "NASL All-Star teams, all-time": "北美足球联赛年度全明星阵容",
  "Campeonato Brasileiro Série A Team of the Year": "巴西甲级联赛年度最佳阵容",
  "Qatar Stars League Team of the Year": "卡塔尔星级联赛年度最佳阵容",
});

function annualTeamEligible(player, title, year) {
  if (!Object.prototype.hasOwnProperty.call(annualTeamNames, title)) return false;
  // 该泛称涵盖英格兰多个级别，当前归档中只有下列三次入选来自顶级联赛。
  if (title === "PFA Team of the Year") {
    return (player === "Bruno Fernandes" && (year === 2021 || year === 2026)) ||
      (player === "Gary Shaw" && year === 1981);
  }
  // 1992 年英超成立后，英格兰 First Division 改为第二级。
  if (title === "PFA First Division Team of the Year" && year > 1992) return false;
  // 比达尔这条记录的原始报道只评了德甲第九轮。
  if (player === "Arturo Vidal" && title === "Bundesliga Team of the Season" && year === 2011) return false;
  return true;
}
