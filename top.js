/* 자동으로 만든 파일: property/index.html의 계산을 그대로 옮김 */
(()=>{let veil=false;const sum=(a,f)=>a.reduce((s,x)=>s+(+f(x)||0),0);const S={cat:{items:[]}};
/*@bid*/
/* 예상 낙찰가: 탱크 스크리너 v194의 계산식. 아파트는 2026-06-16~12-16 낙찰 7,001건, 빌라는 242건 기준. 단위는 원 */
const modelBid=(()=>{
const TABLE={"regions":{"busan":{"n":692,"ratioN":438,"p25":0.8204,"med":0.878,"p75":0.9219,"multP25":1.1033,"multMed":1.2013,"multP75":1.3062,"rounds":{"1":{"n":24,"ratioN":20,"ratioP25":0.8744,"ratioMed":0.9003,"ratioP75":0.9491,"multP25":1.0148,"multMed":1.0379,"multP75":1.0666},"2":{"n":440,"ratioN":314,"ratioP25":0.8382,"ratioMed":0.8856,"ratioP75":0.923,"multP25":1.0982,"multMed":1.184,"multP75":1.2726},"3+":{"n":228,"ratioN":104,"ratioP25":0.7251,"ratioMed":0.8241,"ratioP75":0.8974,"multP25":1.1742,"multMed":1.2686,"multP75":1.3866}},"bands":{"le2":{"n":401,"ratioN":226,"ratioP25":0.8105,"ratioMed":0.8745,"ratioP75":0.9215,"multP25":1.1008,"multMed":1.2014,"multP75":1.3058},"gt2":{"n":291,"ratioN":212,"ratioP25":0.8286,"ratioMed":0.8847,"ratioP75":0.9221,"multP25":1.1088,"multMed":1.2011,"multP75":1.3065}},"ages":{"old":{"n":237,"ratioN":145,"ratioP25":0.8033,"ratioMed":0.8656,"ratioP75":0.9187,"multP25":1.089,"multMed":1.1889,"multP75":1.3156},"mid":{"n":395,"ratioN":248,"ratioP25":0.8172,"ratioMed":0.875,"ratioP75":0.9199,"multP25":1.0954,"multMed":1.1889,"multP75":1.3051},"new":{"n":288,"ratioN":182,"ratioP25":0.8256,"ratioMed":0.884,"ratioP75":0.9231,"multP25":1.1291,"multMed":1.2214,"multP75":1.3058}}},"jibang":{"n":2110,"ratioN":1434,"p25":0.8238,"med":0.8858,"p75":0.9301,"multP25":1.0662,"multMed":1.1572,"multP75":1.2561,"rounds":{"1":{"n":51,"ratioN":38,"ratioP25":0.9574,"ratioMed":1.0085,"ratioP75":1.0445,"multP25":1.0001,"multMed":1.0173,"multP75":1.065},"2":{"n":1184,"ratioN":883,"ratioP25":0.854,"ratioMed":0.898,"ratioP75":0.9355,"multP25":1.0623,"multMed":1.1445,"multP75":1.2263},"3+":{"n":875,"ratioN":513,"ratioP25":0.7361,"ratioMed":0.8418,"ratioP75":0.8985,"multP25":1.0833,"multMed":1.1975,"multP75":1.3286}},"bands":{"le2":{"n":1806,"ratioN":1289,"ratioP25":0.8185,"ratioMed":0.8824,"ratioP75":0.927,"multP25":1.0665,"multMed":1.155,"multP75":1.2531},"gt2":{"n":304,"ratioN":145,"ratioP25":0.8682,"ratioMed":0.916,"ratioP75":0.9547,"multP25":1.0622,"multMed":1.1764,"multP75":1.2622}},"ages":{"old":{"n":675,"ratioN":502,"ratioP25":0.7773,"ratioMed":0.8588,"ratioP75":0.9162,"multP25":1.0652,"multMed":1.147,"multP75":1.2574},"mid":{"n":1150,"ratioN":863,"ratioP25":0.7906,"ratioMed":0.8624,"ratioP75":0.9165,"multP25":1.0691,"multMed":1.1531,"multP75":1.2508},"new":{"n":936,"ratioN":555,"ratioP25":0.8671,"ratioMed":0.9101,"ratioP75":0.9437,"multP25":1.0597,"multMed":1.1639,"multP75":1.2598}}},"gyeonggi_incheon":{"n":2317,"ratioN":1699,"p25":0.8434,"med":0.896,"p75":0.9451,"multP25":1.105,"multMed":1.2,"multP75":1.2983,"rounds":{"1":{"n":184,"ratioN":159,"ratioP25":0.9774,"ratioMed":1.0261,"ratioP75":1.0899,"multP25":1.0299,"multMed":1.0878,"multP75":1.1737},"2":{"n":1555,"ratioN":1282,"ratioP25":0.8527,"ratioMed":0.8964,"ratioP75":0.935,"multP25":1.1024,"multMed":1.1848,"multP75":1.2643},"3+":{"n":578,"ratioN":258,"ratioP25":0.7561,"ratioMed":0.82,"ratioP75":0.8868,"multP25":1.1812,"multMed":1.3115,"multP75":1.4397}},"bands":{"le2":{"n":963,"ratioN":619,"ratioP25":0.82,"ratioMed":0.8652,"ratioP75":0.9102,"multP25":1.1017,"multMed":1.1879,"multP75":1.306},"gt2":{"n":1354,"ratioN":1080,"ratioP25":0.8657,"ratioMed":0.912,"ratioP75":0.9625,"multP25":1.1085,"multMed":1.206,"multP75":1.2925}},"ages":{"old":{"n":535,"ratioN":409,"ratioP25":0.8342,"ratioMed":0.8903,"ratioP75":0.9551,"multP25":1.1063,"multMed":1.1897,"multP75":1.3045},"mid":{"n":1195,"ratioN":923,"ratioP25":0.8379,"ratioMed":0.8942,"ratioP75":0.9477,"multP25":1.105,"multMed":1.1953,"multP75":1.2957},"new":{"n":1098,"ratioN":757,"ratioP25":0.8494,"ratioMed":0.898,"ratioP75":0.9434,"multP25":1.1048,"multMed":1.2051,"multP75":1.3015}}},"metro":{"n":607,"ratioN":416,"p25":0.8282,"med":0.8845,"p75":0.9268,"multP25":1.0953,"multMed":1.1778,"multP75":1.2686,"rounds":{"1":{"n":12,"ratioN":9,"ratioP25":0.9734,"ratioMed":1.048,"ratioP75":1.1099,"multP25":1.0033,"multMed":1.0081,"multP75":1.0535},"2":{"n":446,"ratioN":335,"ratioP25":0.8451,"ratioMed":0.8915,"ratioP75":0.9286,"multP25":1.0884,"multMed":1.1733,"multP75":1.2601},"3+":{"n":149,"ratioN":72,"ratioP25":0.6986,"ratioMed":0.7802,"ratioP75":0.8816,"multP25":1.1144,"multMed":1.204,"multP75":1.333}},"bands":{"le2":{"n":415,"ratioN":269,"ratioP25":0.8167,"ratioMed":0.8744,"ratioP75":0.9315,"multP25":1.0809,"multMed":1.1736,"multP75":1.2674},"gt2":{"n":192,"ratioN":147,"ratioP25":0.8399,"ratioMed":0.8943,"ratioP75":0.9234,"multP25":1.1049,"multMed":1.1823,"multP75":1.2692}},"ages":{"old":{"n":276,"ratioN":192,"ratioP25":0.7848,"ratioMed":0.8703,"ratioP75":0.932,"multP25":1.073,"multMed":1.1642,"multP75":1.2741},"mid":{"n":418,"ratioN":301,"ratioP25":0.8167,"ratioMed":0.8715,"ratioP75":0.9308,"multP25":1.0893,"multMed":1.1707,"multP75":1.2608},"new":{"n":184,"ratioN":113,"ratioP25":0.8632,"ratioMed":0.8951,"ratioP75":0.9265,"multP25":1.1022,"multMed":1.2019,"multP75":1.2871}}},"daegu":{"n":504,"ratioN":353,"p25":0.8251,"med":0.8806,"p75":0.9282,"multP25":1.0815,"multMed":1.179,"multP75":1.2939,"rounds":{"1":{"n":11,"ratioN":9,"ratioP25":0.9701,"ratioMed":1.0347,"ratioP75":1.0552,"multP25":1,"multMed":1.0016,"multP75":1.0139},"2":{"n":390,"ratioN":295,"ratioP25":0.8335,"ratioMed":0.8834,"ratioP75":0.9282,"multP25":1.0756,"multMed":1.1566,"multP75":1.2578},"3+":{"n":103,"ratioN":49,"ratioP25":0.7222,"ratioMed":0.8243,"ratioP75":0.8788,"multP25":1.192,"multMed":1.3167,"multP75":1.4035}},"bands":{"le2":{"n":343,"ratioN":239,"ratioP25":0.8249,"ratioMed":0.876,"ratioP75":0.9216,"multP25":1.0774,"multMed":1.1619,"multP75":1.2694},"gt2":{"n":161,"ratioN":114,"ratioP25":0.827,"ratioMed":0.8984,"ratioP75":0.9435,"multP25":1.0963,"multMed":1.216,"multP75":1.3339}},"ages":{"old":{"n":218,"ratioN":142,"ratioP25":0.7939,"ratioMed":0.8554,"ratioP75":0.9176,"multP25":1.0688,"multMed":1.1534,"multP75":1.2582},"mid":{"n":346,"ratioN":223,"ratioP25":0.8066,"ratioMed":0.8647,"ratioP75":0.9175,"multP25":1.0784,"multMed":1.1596,"multP75":1.2743},"new":{"n":154,"ratioN":128,"ratioP25":0.8663,"ratioMed":0.8989,"ratioP75":0.9416,"multP25":1.0898,"multMed":1.2225,"multP75":1.3135}}},"seoul":{"n":389,"ratioN":207,"p25":0.9107,"med":0.9678,"p75":1.0267,"multP25":1.0578,"multMed":1.1266,"multP75":1.207,"rounds":{"1":{"n":110,"ratioN":87,"ratioP25":0.9557,"ratioMed":1.0142,"ratioP75":1.0639,"multP25":1.031,"multMed":1.1005,"multP75":1.1675},"2":{"n":156,"ratioN":97,"ratioP25":0.9222,"ratioMed":0.9621,"ratioP75":1.0185,"multP25":1.0714,"multMed":1.1483,"multP75":1.2315},"3+":{"n":123,"ratioN":23,"ratioP25":0.671,"ratioMed":0.8504,"ratioP75":0.8893,"multP25":1.0699,"multMed":1.1269,"multP75":1.2102}},"bands":{"le2":{"n":83,"ratioN":11,"ratioP25":0.6408,"ratioMed":0.7502,"ratioP75":0.8639,"multP25":1.0375,"multMed":1.096,"multP75":1.1383},"gt2":{"n":306,"ratioN":196,"ratioP25":0.9239,"ratioMed":0.979,"ratioP75":1.03,"multP25":1.065,"multMed":1.1436,"multP75":1.225}},"ages":{"old":{"n":130,"ratioN":89,"ratioP25":0.9435,"ratioMed":1.0074,"ratioP75":1.0444,"multP25":1.0876,"multMed":1.1558,"multP75":1.2592},"mid":{"n":244,"ratioN":158,"ratioP25":0.9297,"ratioMed":0.9851,"ratioP75":1.0318,"multP25":1.0741,"multMed":1.1504,"multP75":1.2352},"new":{"n":141,"ratioN":48,"ratioP25":0.859,"ratioMed":0.9229,"ratioP75":1.0002,"multP25":1.038,"multMed":1.0977,"multP75":1.1636}}},"pohang_gyeongbuk":{"n":382,"ratioN":270,"p25":0.7715,"med":0.8363,"p75":0.9001,"multP25":1.0854,"multMed":1.1866,"multP75":1.2861,"rounds":{"1":{"n":11,"ratioN":9,"ratioP25":0.9417,"ratioMed":0.9504,"ratioP75":0.9584,"multP25":1.0058,"multMed":1.0145,"multP75":1.0358},"2":{"n":180,"ratioN":144,"ratioP25":0.8157,"ratioMed":0.8725,"ratioP75":0.9081,"multP25":1.0692,"multMed":1.1358,"multP75":1.234},"3+":{"n":191,"ratioN":117,"ratioP25":0.6919,"ratioMed":0.787,"ratioP75":0.8492,"multP25":1.144,"multMed":1.2283,"multP75":1.3391}},"bands":{"le2":{"n":354,"ratioN":248,"ratioP25":0.7678,"ratioMed":0.8345,"ratioP75":0.8992,"multP25":1.0811,"multMed":1.1872,"multP75":1.2943},"gt2":{"n":28,"ratioN":22,"ratioP25":0.8215,"ratioMed":0.8601,"ratioP75":0.9352,"multP25":1.1064,"multMed":1.1828,"multP75":1.2663}},"ages":{"old":{"n":139,"ratioN":87,"ratioP25":0.6581,"ratioMed":0.7803,"ratioP75":0.8736,"multP25":1.0707,"multMed":1.208,"multP75":1.3091},"mid":{"n":240,"ratioN":164,"ratioP25":0.7464,"ratioMed":0.8155,"ratioP75":0.8752,"multP25":1.0727,"multMed":1.1948,"multP75":1.3056},"new":{"n":137,"ratioN":103,"ratioP25":0.8194,"ratioMed":0.8862,"ratioP75":0.9251,"multP25":1.1005,"multMed":1.1684,"multP75":1.2531}}}},"fallback":{"n":7001,"ratioN":4817,"p25":0.8307,"med":0.8892,"p75":0.9366,"multP25":1.0857,"multMed":1.1779,"multP75":1.2785,"rounds":{"1":{"n":403,"ratioN":331,"ratioP25":0.9581,"ratioMed":1.0142,"ratioP75":1.0719,"multP25":1.0169,"multMed":1.0656,"multP75":1.1504},"2":{"n":4351,"ratioN":3350,"ratioP25":0.8491,"ratioMed":0.8947,"ratioP75":0.9338,"multP25":1.0852,"multMed":1.1669,"multP75":1.2515},"3+":{"n":2247,"ratioN":1136,"ratioP25":0.7316,"ratioMed":0.8254,"ratioP75":0.8901,"multP25":1.1154,"multMed":1.2342,"multP75":1.3637}},"bands":{"le2":{"n":4365,"ratioN":2901,"ratioP25":0.8118,"ratioMed":0.8718,"ratioP75":0.9204,"multP25":1.0807,"multMed":1.1705,"multP75":1.2713},"gt2":{"n":2636,"ratioN":1916,"ratioP25":0.8619,"ratioMed":0.9108,"ratioP75":0.9632,"multP25":1.0963,"multMed":1.1927,"multP75":1.2868}},"ages":{"old":{"n":2210,"ratioN":1566,"ratioP25":0.8014,"ratioMed":0.8731,"ratioP75":0.9328,"multP25":1.0788,"multMed":1.1685,"multP75":1.2856},"mid":{"n":3988,"ratioN":2880,"ratioP25":0.8183,"ratioMed":0.8778,"ratioP75":0.9336,"multP25":1.0851,"multMed":1.1727,"multP75":1.2739},"new":{"n":2938,"ratioN":1886,"ratioP25":0.854,"ratioMed":0.8993,"ratioP75":0.9394,"multP25":1.0859,"multMed":1.1857,"multP75":1.2844}}},"sido2":{"서울":1.023,"경기":1.001,"인천":1.002,"부산":1.002,"대구":1.01,"광주":1.003,"대전":1.005,"울산":1.037,"세종":1.01,"강원":1.052,"충북":1.004,"충남":0.995,"전북":1.003,"전남":0.969,"경북":0.998,"경남":1.005,"제주":1.039},"sido":{"강원":1,"경기":1.005,"경남":0.995,"경북":1.006,"광주":0.982,"대구":1,"대전":1.017,"부산":1.003,"서울":1.005,"세종":1.069,"울산":1.019,"인천":0.99,"전남":0.969,"전북":1,"제주":1.022,"충남":1.011,"충북":1.003},"adj":{"cut_1":1,"cut_2":0.969,"cut_3":0.99,"low":0.966,"big1":0.979,"big2":0.978}};
const REGION_ALIAS = {
  "서울": "seoul", "서울특별시": "seoul",
  "경기": "gyeonggi_incheon", "경기도": "gyeonggi_incheon",
  "인천": "gyeonggi_incheon", "인천광역시": "gyeonggi_incheon",
  "부산": "busan", "부산광역시": "busan",
  "대구": "daegu", "대구광역시": "daegu",
  "대전": "metro", "대전광역시": "metro",
  "광주": "metro", "광주광역시": "metro",
  "울산": "metro", "울산광역시": "metro",
  "경북": "pohang_gyeongbuk", "경상북도": "pohang_gyeongbuk",
  "경남": "jibang", "경상남도": "jibang",
  "충남": "jibang", "충청남도": "jibang",
  "충북": "jibang", "충청북도": "jibang",
  "전북": "jibang", "전북특별자치도": "jibang", "전라북도": "jibang",
  "전남": "jibang", "전라남도": "jibang",
  "강원": "jibang", "강원특별자치도": "jibang",
  "제주": "jibang", "제주특별자치도": "jibang",
  "전남광주통합특별시": "metro",
};
const GWANGJU_GU = new Set(["동구", "서구", "남구", "북구", "광산구"]);
function resolveRegion(sido, sigungu) {
  const s = String(sido || "").trim();
  const g = String(sigungu || "").trim();
  if (s === "광주" || s === "광주광역시" || s === "전남광주통합특별시") {
    const short = g ? g.split(/\s+/).pop() : "";
    if (GWANGJU_GU.has(short)) return "metro";
    if (short) return "jibang";
  }
  return REGION_ALIAS[s] || "jibang";
}
function roundGroup(roundNo) {
  const r = Number(roundNo);
  if (!isFinite(r)) return "2";
  if (r <= 1) return "1";
  if (r === 2) return "2";
  return "3+";
}
function cellOk(c, minN) {
  minN = minN == null ? 8 : minN;
  return !!c && (c.ratioN || 0) >= minN && c.ratioMed != null;
}
function pickRatio(T, rnd) {
  const c = T.rounds[rnd];
  if (cellOk(c)) return { p25: c.ratioP25, med: c.ratioMed, p75: c.ratioP75, src: "round" };
  if ((T.ratioN || 0) >= 8 && T.med != null) return { p25: T.p25, med: T.med, p75: T.p75, src: "region" };
  const fb = TABLE.fallback;
  return { p25: fb.p25, med: fb.med, p75: fb.p75, src: "fallback" };
}
function pickMult(T, rnd) {
  const c = T.rounds[rnd];
  if (cellOk(c)) return { p25: c.multP25, med: c.multMed, p75: c.multP75, src: "round" };
  if (T.multMed != null) return { p25: T.multP25, med: T.multMed, p75: T.multP75, src: "region" };
  const fb = TABLE.fallback;
  return { p25: fb.multP25, med: fb.multMed, p75: fb.multP75, src: "fallback" };
}
const won = (v) => Math.round(v / 10000) * 10000;
function estimateWinningBid(item) {
  item = item || {};
  if (resolvePropertyType(item) === "villa") return estimateVillaBid(item);
  const sido = item.sido || "";
  const sigungu = item.sigungu || "";
  const app = Number(item.appraisalPrice || 0);
  const mn = Number(item.minBidPrice || 0);
  const rnd = roundGroup(item.auctionRound == null ? 2 : item.auctionRound);
  const cnt = Number(item.recentTradeCount6m || 0);
  const trade = item.recentTradeMedian ? Number(item.recentTradeMedian) : null;
  const build = item.buildYear ? Number(item.buildYear) : null;
  const under2 = !!item.gongsiUnder200m;
  const rights = Number(item.assumedRightsCost || 0);
  const key = resolveRegion(sido, sigungu);
  const T = TABLE.regions[key] || TABLE.regions.jibang;
  const notes = [];
  if (!(app > 0) || !(mn > 0)) {
    return { expectedBid: 0, conservativeBid: 0, maxSafeBid: 0, expectedRatioToTrade: null,
             confidenceNote: "입력값 오류: 감정가/최저가가 0 이하입니다.", mode: "error", region: key };
  }
  let ratio = pickRatio(T, rnd);
  const mult = pickMult(T, rnd);
  let ageNote = null;
  if (build) {
    const ak = build < 2000 ? "old" : (build < 2010 ? "mid" : "new");
    const ac = T.ages[ak];
    if (cellOk(ac, 8)) {
      ratio = { p25: ac.ratioP25, med: ac.ratioMed, p75: ac.ratioP75, src: "round+age" };
      ageNote = "연식보정(" + ak + ")";
    }
  }
  let bandNote = null;
  if (T.bands && (ratio.src === "round" || ratio.src === "region" || ratio.src === "round+age")) {
    const bc = T.bands[under2 ? "le2" : "gt2"];
    if (cellOk(bc, 10) && (ratio.src === "round" || ratio.src === "region")) {
      const base = T.med != null ? T.med : TABLE.fallback.med;
      if (base && Math.abs(bc.ratioMed / base - 1) > 0.02) {
        ratio = { p25: bc.ratioP25, med: bc.ratioMed, p75: bc.ratioP75, src: "round+band" };
        bandNote = "공시가보정(" + (under2 ? "2억이하" : "2억초과") + ")";
      }
    }
  }
  let expected, cons, maxs, mode;
  if (trade && cnt >= 2) {
    expected = trade * ratio.med; cons = trade * ratio.p25; maxs = trade * ratio.p75; mode = "trade";
  } else if (trade && cnt === 1) {
    expected = trade * ratio.med * 0.98; cons = trade * ratio.p25 * 0.98; maxs = trade * ratio.p75;
    mode = "trade-thin"; notes.push("6개월 실거래 1건뿐 → 중심값 2% 보수");
  } else {
    expected = mn * mult.med * 0.97; cons = mn * mult.p25 * 0.97; maxs = mn * mult.p75;
    mode = "mult"; notes.push("6개월 실거래 0건 → 최저가×배수 0.97 보수할인");
  }
  if (TABLE.adj && !item.isPub) {
    const A = TABLE.adj, fbN = Math.max(0, Number(item.auctionRound || 1) - 1), ar = Number(item.exclusiveArea || 0), adjN = [];
    const ap1 = (k, lab) => { const f = A[k]; if (f && f !== 1) { expected *= f; cons *= f; adjN.push(lab + " ×" + f.toFixed(3)); } };
    if (fbN >= 1 && (mn / app) / Math.pow(0.7, fbN) >= 1.1) ap1("cut_" + Math.min(fbN, 3), "20%저감 법원");
    if (app < 1e8) ap1("low", "감정가 1억 미만");
    if (fbN === 1 && ar > 102 && ar <= 135) ap1("big1", "1회유찰 102~135㎡");
    if (fbN === 1 && ar > 135) ap1("big2", "1회유찰 135㎡ 초과");
    if (adjN.length) notes.push("보정: " + adjN.join(", "));
  }
  if (TABLE.sido && !item.isPub) {
    const sdk = ((s,g)=>{ s=String(s||'').trim(); g=String(g||'').trim(); const M={'서울특별시':'서울','부산광역시':'부산','대구광역시':'대구','인천광역시':'인천','광주광역시':'광주','대전광역시':'대전','울산광역시':'울산','세종특별자치시':'세종','세종시':'세종','경기도':'경기','강원도':'강원','강원특별자치도':'강원','충청북도':'충북','충청남도':'충남','전라북도':'전북','라북도':'전북','전북특별자치도':'전북','전라남도':'전남','경상북도':'경북','경상남도':'경남','제주특별자치도':'제주','제주도':'제주'}; if(s==='전남광주통합특별시'){ const sh=g?g.split(/\s+/).pop():''; return GWANGJU_GU.has(sh)?'광주':'전남'; } return M[s]||s; })(sido, sigungu);
    const sf = TABLE.sido[sdk];
    if (sf && Math.abs(sf - 1) >= 0.005) { expected *= sf; cons *= sf; notes.push("시도보정(" + sdk + " ×" + sf.toFixed(3) + ")"); }
    const fb2 = Math.max(0, Number(item.auctionRound || 1) - 1);
    const s2f = TABLE.sido2 && fb2 === 2 ? TABLE.sido2[sdk] : 0;
    if (s2f && Math.abs(s2f - 1) >= 0.005) { expected *= s2f; cons *= s2f; notes.push("2회유찰 시도보정(" + sdk + " ×" + s2f.toFixed(3) + ")"); }
  }
  const floorRate = (under2 && rnd === "2") ? 1.05 : 1.03;
  const floor = mn * floorRate;
  if (expected < floor) { expected = floor; notes.push("최저가 하한(x" + floorRate.toFixed(2) + ") 적용"); }
  cons = Math.max(cons, floor);
  maxs = Math.max(maxs, expected);
  const cap = app * 1.05;
  if (maxs > cap) { maxs = cap; notes.push("감정가x1.05 상한 가드"); }
  let netAtExpected = null;
  if (trade) {
    const sellNet = trade * 0.97;
    const acqCost = expected * 0.013;
    netAtExpected = sellNet - rights - expected - acqCost;
    const maxByProfit = sellNet - rights - 0.03 * trade;
    if (maxs > maxByProfit) { maxs = Math.max(maxByProfit, expected); notes.push("인수비용·비용 차감 후 상한으로 축소"); }
  }
  const ratioToTrade = trade ? Math.round((expected / trade) * 1000) / 1000 : null;
  let conf;
  const nReg = T.n || 0;
  if (mode === "trade" && ratio.src !== "fallback" && nReg >= 60 && cnt >= 3) conf = "높음";
  else if (mode === "trade" || mode === "trade-thin") conf = "보통";
  else conf = "낮음";
  if (ratio.src === "fallback") { conf = "낮음"; notes.push("권역 표본 부족 → 전국값 대체"); }
  if (key === "pohang_gyeongbuk" && !["포항시", "포항"].includes(String(sigungu || "").replace(/\s+/g, ""))) {
    notes.push("포항·경북 표본은 포항시 중심 — 타 시군은 참고용");
    if (conf === "높음") conf = "보통";
  }
  if (rights && trade && rights > 0.1 * trade) {
    notes.push("인수비용이 실거래의 10% 초과 — 권리분석 재확인"); conf = "낮음";
  }
  return {
    expectedBid: won(expected),
    conservativeBid: won(cons),
    maxSafeBid: won(maxs),
    expectedRatioToTrade: ratioToTrade,
    confidenceNote: conf + (notes.length ? " · " + notes.join(", ") : ""),
    mode: mode,
    region: key,
    ratioSource: ratio.src + (ageNote ? "+" + ageNote : "") + (bandNote ? "+" + bandNote : ""),
    multUsed: Math.round(mult.med * 1000) / 1000,
    expectedNetProfit: netAtExpected == null ? null : won(netAtExpected),
    floorPrice: won(floor),
  };
}
const VILLA_TABLE = {"regions":{"seoul":{"n":90,"rateP25":65.2804,"rateMed":74.3793,"rateP75":80.1406,"multP25":1.0689,"multMed":1.1339,"multP75":1.2375,"rounds":{"1":{"n":4,"rateP25":112.8819,"rateMed":117.1358,"rateP75":122.0119,"multP25":1.1288,"multMed":1.1714,"multP75":1.2201},"2":{"n":60,"rateP25":70.3502,"rateMed":77.407,"rateP75":80.2748,"multP25":1.0761,"multMed":1.1388,"multP75":1.2375},"3+":{"n":26,"rateP25":51.5009,"rateMed":54.7053,"rateP75":62.6873,"multP25":1.0601,"multMed":1.1249,"multP75":1.2451}}},"gyeonggi_incheon":{"n":89,"rateP25":46.5303,"rateMed":61.0,"rateP75":71.5953,"multP25":1.081,"multMed":1.1565,"multP75":1.302,"rounds":{"1":null,"2":{"n":27,"rateP25":71.9899,"rateMed":75.8182,"rateP75":76.4,"multP25":1.0284,"multMed":1.0831,"multP75":1.0914},"3+":{"n":62,"rateP25":42.8132,"rateMed":52.8893,"rateP75":61.7166,"multP25":1.1485,"multMed":1.2449,"multP75":1.3195}}},"busan":{"n":34,"rateP25":38.6143,"rateMed":48.7841,"rateP75":51.9193,"multP25":1.0614,"multMed":1.2233,"multP75":1.4286,"rounds":{"1":null,"2":{"n":3,"rateP25":72.1789,"rateMed":74.0741,"rateP75":74.987,"multP25":1.0311,"multMed":1.0582,"multP75":1.0712},"3+":{"n":31,"rateP25":37.8432,"rateMed":45.8441,"rateP75":51.6847,"multP25":1.0747,"multMed":1.3203,"multP75":1.4286}}},"daegu":{"n":8,"rateP25":53.7366,"rateMed":54.454,"rateP75":75.073,"multP25":1.0979,"multMed":1.1113,"multP75":1.2883,"rounds":{"1":null,"2":{"n":3,"rateP25":79.8563,"rateMed":89.4231,"rateP75":90.9429,"multP25":1.1408,"multMed":1.2775,"multP75":1.2992},"3+":{"n":5,"rateP25":52.8409,"rateMed":54.0352,"rateP75":54.2081,"multP25":1.1028,"multMed":1.1063,"multP75":1.1163}}},"metro":{"n":10,"rateP25":51.3602,"rateMed":57.8584,"rateP75":68.5606,"multP25":1.0153,"multMed":1.1378,"multP75":1.2823,"rounds":{"1":null,"2":{"n":2,"rateP25":70.1966,"rateMed":70.3933,"rateP75":70.5899,"multP25":1.0028,"multMed":1.0056,"multP75":1.0084},"3+":{"n":8,"rateP25":50.1137,"rateMed":55.7537,"rateP75":60.0141,"multP25":1.0895,"multMed":1.1808,"multP75":1.3294}}},"pohang_gyeongbuk":{"n":11,"rateP25":44.0338,"rateMed":50.4393,"rateP75":64.7022,"multP25":1.0328,"multMed":1.1246,"multP75":1.1796,"rounds":{"1":null,"2":{"n":3,"rateP25":75.6298,"rateMed":78.7234,"rateP75":81.7668,"multP25":1.0804,"multMed":1.1246,"multP75":1.1681},"3+":{"n":8,"rateP25":39.9353,"rateMed":48.0003,"rateP75":51.6584,"multP25":1.0268,"multMed":1.0952,"multP75":1.1701}}},"jibang":{"n":0,"note":"표본 없음 → 전국값 사용"}},"fallback":{"n":242,"rateP25":50.3407,"rateMed":64.2712,"rateP75":75.8795,"multP25":1.0684,"multMed":1.15,"multP75":1.2738,"rounds":{"1":{"n":4,"rateP25":112.8819,"rateMed":117.1358,"rateP75":122.0119,"multP25":1.1288,"multMed":1.1714,"multP75":1.2201},"2":{"n":98,"rateP25":71.1905,"rateMed":76.4,"rateP75":79.2,"multP25":1.0428,"multMed":1.0914,"multP75":1.2018},"3+":{"n":140,"rateP25":43.528,"rateMed":51.7245,"rateP75":58.2164,"multP25":1.083,"multMed":1.199,"multP75":1.3405}},"bands":{"le2":{"n":194,"rateP25":49.0,"rateMed":58.7224,"rateP75":72.0788,"multP25":1.0645,"multMed":1.139,"multP75":1.2915},"gt2":{"n":43,"rateP25":70.0419,"rateMed":76.9138,"rateP75":80.8912,"multP25":1.0949,"multMed":1.1706,"multP75":1.2375}},"illegal":{"yes":{"n":3,"rateP25":78.1982,"rateMed":86.0521,"rateP75":101.5556,"multP25":1.0874,"multMed":1.0991,"multP75":1.1349},"no":{"n":239,"rateP25":49.9271,"rateMed":63.8276,"rateP75":75.5568,"multP25":1.0683,"multMed":1.153,"multP75":1.2751}}}};
const VILLA_MIN_N = 6;
function resolvePropertyType(item) {
  const raw = String((item && (item.propertyType || item.kind || item.propertyKind)) || "").trim().toLowerCase();
  const s = raw.replace(/\s+/g, "");
  if (["villa", "빌라", "다세대", "다세대주택", "연립", "연립주택", "다가구", "빌라(다세대·연립)", "rowhouse"].indexOf(s) >= 0) return "villa";
  if (["apartment", "아파트", ""].indexOf(s) >= 0) return "apartment";
  return "apartment";
}
function villaCell(key, rnd) {
  const V = VILLA_TABLE;
  const R = V.regions[key];
  if (R && R.rounds) {
    const c = R.rounds[rnd];
    if (c && (c.n || 0) >= VILLA_MIN_N) return { cell: c, src: "region-round" };
  }
  if (R && (R.n || 0) >= VILLA_MIN_N && R.rateMed != null) return { cell: R, src: "region" };
  const f = V.fallback.rounds[rnd];
  if (f && (f.n || 0) >= VILLA_MIN_N) return { cell: f, src: "national-round" };
  return { cell: V.fallback, src: "national" };
}
function estimateVillaBid(item) {
  item = item || {};
  const app = Number(item.appraisalPrice || 0);
  const mn = Number(item.minBidPrice || 0);
  if (!(app > 0) || !(mn > 0)) {
    return { expectedBid: 0, conservativeBid: 0, maxSafeBid: 0, expectedRatioToTrade: null,
             confidenceNote: "입력값 오류: 감정가/최저가가 0 이하입니다.", mode: "villa-error", region: null,
             propertyType: "villa" };
  }
  const key = resolveRegion(item.sido || "", item.sigungu || "");
  const rnd = roundGroup(item.auctionRound == null ? 2 : item.auctionRound);
  const pick = villaCell(key, rnd);
  const c = pick.cell;
  const notes = [];
  const W = 0.2;
  let expected = W * (app * c.rateMed / 100) + (1 - W) * (mn * c.multMed);
  let cons     = W * (app * c.rateP25 / 100) + (1 - W) * (mn * c.multP25);
  let maxs     = W * (app * c.rateP75 / 100) + (1 - W) * (mn * c.multP75);
  const floor = mn * 1.0;
  if (expected < floor) { expected = floor; notes.push("최저가 하한 적용"); }
  if (cons < floor) cons = floor;
  if (maxs < expected) maxs = expected;
  const official = Number(item.officialPrice || 0);
  if (official > 0) {
    const cap = official * 1.26;
    if (maxs > cap) { maxs = Math.max(expected, cap); notes.push("공시가×1.26 상한 가드 적용"); }
    if (expected > cap) { expected = Math.max(floor, cap); notes.push("예상낙찰가가 공시가×1.26 초과 → 상한"); }
  }
  if (item.isIllegalBuilding) {
    expected *= 0.95; cons *= 0.95; maxs *= 0.92;
    notes.push("위반건축물 감액(예상 -5%, 상한 -8%)");
  }
  const rights = Number(item.assumedRightsCost || 0);
  if (rights > 0) {
    const before = maxs;
    maxs = Math.max(expected, maxs - rights);
    if (maxs < before) notes.push("인수비용 차감");
  }
  let conf;
  if (pick.src === "region-round" && c.n >= 20) conf = "보통";
  else if (pick.src !== "national-round") conf = "낮음";
  else conf = "낮음";
  if (c.n < 8) notes.push("표본 " + c.n + "건으로 얇음");
  if (!VILLA_TABLE.regions[key] || !VILLA_TABLE.regions[key].n) notes.push("해당 권역 빌라 표본 없음 → 전국값");
  if (rnd === "3+") notes.push("3차 이상은 배수 분산 큼(P25~P75 넓음)");
  return {
    expectedBid: won(expected),
    conservativeBid: won(cons),
    maxSafeBid: won(maxs),
    expectedRatioToTrade: null,
    expectedRatioToAppraisal: Math.round(expected / app * 1000) / 1000,
    expectedMultToMin: Math.round(expected / mn * 1000) / 1000,
    confidenceNote: conf + (notes.length ? " · " + notes.join(", ") : ""),
    mode: "villa-hybrid",
    region: key,
    cellSource: pick.src + "(n=" + c.n + ")",
    blendWeight: W,
    multUsed: Math.round(c.multMed * 1000) / 1000,
    rateUsed: Math.round(c.rateMed * 10) / 10,
    floorPrice: won(floor),
    propertyType: "villa"
  };
}
return estimateWinningBid;
})();
const VAGG={seoul:[1.07,70],gyeonggi_incheon:[1.07,71],busan:[1.08,69],jibang:[1.06,73],daegu:[1.07,62],metro:[1.07,66],pohang_gyeongbuk:[1.07,52]};
/* q: sido,sigu,appr,min,fb,med(시세 중간값),n6,year,m2,apt,prev(직전 회차 최저가). 금액은 만원. base=중간 예상, bid=낙찰 가능성을 높인 입찰가, pct=최근 낙찰 중 bid 이하 비율 */
function bidOf(q){if(!(q.appr>0&&q.min>0))return null;const W=n=>Math.round(n),e=modelBid({sido:q.sido,sigungu:q.sigu||'',appraisalPrice:q.appr*1e4,minBidPrice:q.min*1e4,auctionRound:(q.fb||0)+1,recentTradeMedian:q.med?q.med*1e4:null,recentTradeCount6m:q.n6||0,buildYear:q.year||null,gongsiUnder200m:q.med?q.med<=29000:q.appr<=29000,exclusiveArea:q.m2||0,propertyType:q.apt?'':'villa'});if(!e.expectedBid)return null;let b=e.expectedBid/1e4,m=1.1,pct=84;
  if(!q.apt){const a=VAGG[e.region]||[1.06,70];m=a[0];pct=a[1];if(e.region==='seoul')b*=1.03;if(e.region==='busan')b*=.93;if(e.region==='gyeonggi_incheon'&&q.year&&q.year<2010)b*=.96}
  const s=q.fb>0?Math.pow(q.min/q.appr,1/q.fb):0,prev=q.prev>q.min*1.02?q.prev:s>=.6&&s<=.92?q.min/s:0,lim=x=>Math.max(q.min,prev?Math.min(x,prev):x);
  return {base:W(lim(b)),bid:W(lim(b*m)),pct,prev:prev?W(prev):null,cap:!!prev&&b*m>prev}}
/* 층별 시세 차이(스크리너 기준). 전체 층수는 거래된 가장 높은 층으로 추정 */
const flF=(f,t)=>!(f>=1)?1:t>=10?f>=t?1.011:f===1?.92:f===2?.952:f<=4?.976:f>t*.75?1.015:1.005:t>=3&&f>=t?.952:1;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function won(n,unit='원'){
  if(n==null||isNaN(n))return '미입력';if(veil)return '●●●';
  const s=n<0?'-':'';n=Math.abs(n);n=n<1000?Math.round(n*10)/10:Math.round(n); // 1,000만 미만은 5천원까지 표시
  const e=Math.floor(n/10000),m=n%10000;
  if(!n)return '0원';
  return s+[e?e.toLocaleString()+'억':'',m?m.toLocaleString()+'만':''].filter(Boolean).join(' ')+unit;
}
const w=n=>won(n,'');const nz=n=>n?w(n):'없음';
const pad=n=>String(n).padStart(2,'0');
const ds=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>ds(new Date());
const pd=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d||1)};
const days=s=>Math.round((pd(s)-pd(today()))/864e5);
function addM(s,n){const d=pd(s),day=d.getDate();const t=new Date(d.getFullYear(),d.getMonth()+n,1);const last=new Date(t.getFullYear(),t.getMonth()+1,0).getDate();t.setDate(Math.min(day,last));return ds(t)}
const kd=s=>/^\d{4}-\d{2}(-\d{2})?$/.test(s||'')?s.slice(2).replace(/-/g,'.'):(s||'');
const dd=n=>n===0?'오늘':n>0?n+'일 남음':-n+'일 지남';
const DTYPE=['신탁공매','공매','법원경매'],DOWN=['본인','아내','법인'],AREA=['지방 비규제지역','수도권·규제지역'],FST=['잔금 전','명도','수리','매물'],HOUSE=['아파트','빌라·연립','다가구','재개발·재건축'];
const DDEF={type:'신탁공매',owner:'본인',area:AREA[0],kind:'아파트',ltv:60,rate:4.5,mon:6,fee:.45,prepay:.5,vac:15,goal:2000,stage:'예정'};
const ppl=d=>String(d.who||'').split(/[,、·]/).map(x=>x.trim()).filter(Boolean),part=d=>1/(ppl(d).length+1);
const BR=[[1400,.06,0],[5000,.15,126],[8800,.24,576],[15000,.35,1544],[30000,.38,1994],[50000,.4,2594],[100000,.42,3594],[1/0,.45,6594]];
const incTax=x=>{const b=x-150;if(b<=0)return 0;const t=BR.find(k=>b<=k[0]);return (b*t[1]-t[2])*1.1};
const fixOf=y=>{const a=+today().slice(0,4)-(y||0);return !y?700:a<=10?200:a<=20?400:700}; // 준공 연식별 기본 수리비
function dealCalc(d,B){const z=k=>+d[k]||0,sell=z('sell'),hs=HOUSE.includes(d.kind),big=hs&&z('m2')>85,acqR=d.acq??(hs?(big?1.3:1.1):4.6),vat=big?4:0,fix=d.fix??(hs?fixOf(d.year):0),evict=d.evict??200,vac=z('vac')*z('mon');
  const exp=d.appr&&d.wr?Math.max(d.min||0,Math.round(d.appr*d.wr/10000)*100):null,kInt=z('ltv')/100*z('rate')/1200*z('mon'),kPre=z('ltv')/100*z('prepay')/100,kReg=d.legal!=null?0:.01,k=acqR/100+kReg+kInt+kPre;
  const fixed=fix+evict+vac+z('take')+z('etc')+z('legal'),out=sell*(z('fee')+vat)/100,max=sell?Math.floor((sell-out-fixed-z('goal'))/(1+k)):null,b=B??d.bid??exp??max;if(!sell||b==null)return null;
  const loan=b*z('ltv')/100,acq=b*acqR/100,legal=z('legal')+b*kReg,int=b*kInt,pre=b*kPre,profit=sell-b*(1+k)-fixed-out,P=part(d),corp=d.owner==='법인',oth=z('oth'),net=x=>x*P-(corp?0:incTax(oth+x*P)-incTax(oth)),own=b-loan+acq+legal+fixed+int;
  return {sell,b,exp,max,loan,acqR,acq,legal,int,pre,fix,evict,vac,vat,out,fixed,profit,own,corp,tax:profit*P-net(profit),net:net(profit),roi:own>0?net(profit)/(own*P)*100:null,low:net(profit-sell*.1*(1-(z('fee')+vat)/100)),by:B!=null||d.bid!=null?'내 입찰가':exp!=null?'예상 낙찰가':'최대 입찰가'}}
const caseNo=t=>{let m=String(t).match(/(20\d\d)\s*타\s*경\s*(\d+)/);if(m)return m[1]+'타경'+m[2];m=String(t).match(/20\d\d-\d{4,5}-\d{6}/);if(m)return m[0];m=String(t).trim().match(/^(20\d\d|\d\d)\s*-\s*(\d{1,6})$/);return m?(m[1].length===2?'20'+m[1]:m[1])+'타경'+m[2]:''};
const SEOUL=/^\s*(서울|경기|인천)/;
function rateFor(addr,fb){const b=Math.min(3,fb),L=S.cat.items.filter(x=>x.kind==='경매'&&Math.min(3,x.fb||0)===b),sd=(addr.match(/^\s*(\S{2})/)||[])[1]||'',ct=(addr.match(/([가-힣]{2,3}시)(?=\s)/)||[])[1],h=L.find(x=>x.key===sd+'시')||L.find(x=>x.key===ct)||L.find(x=>x.key===sd+' 전체');if(h)return [h.wr,''];const a=[...new Map(L.map(x=>[x.key,x.wr])).values()];return a.length?[Math.round(sum(a,x=>x)/a.length*10)/10,'A']:[null,'']}
const SD={'서울특별시':'서울','부산광역시':'부산','대구광역시':'대구','인천광역시':'인천','광주광역시':'광주','대전광역시':'대전','울산광역시':'울산','세종특별자치시':'세종','경기도':'경기','강원특별자치도':'강원','강원도':'강원','충청북도':'충북','충청남도':'충남','전북특별자치도':'전북','전라북도':'전북','전라남도':'전남','경상북도':'경북','경상남도':'경남','제주특별자치도':'제주'};
const short=a=>{const p=String(a).trim().split(/\s+/);p[0]=SD[p[0]]||p[0];return p.join(' ')};
const nn=t=>String(t||'').replace(/\(.*?\)/g,'').replace(/아파트|[^가-힣A-Za-z0-9]/g,'').toLowerCase(),lotOf=t=>{const m=/(산)?\s*(\d+)(?:-(\d+))?/.exec(t||'');return m?(m[1]||'')+ +m[2]+(+m[3]?'-'+ +m[3]:''):''};
function priceOf(rows,o){const q=nn(o.bld),l=lotOf(o.lot),ok=rows.filter(x=>!x.cancel_date&&x.deal_amount_manwon&&Math.abs(x.exclusive_area_sqm-o.m2)<=Math.max(1,o.m2*.03));let T=l?ok.filter(x=>lotOf(x.jibun)===l):[];if(!T.length&&q.length>1)T=ok.filter(x=>nn(x.building_name)===q);if(!T.length)return null;
  const d6=addM(today(),-6),md0=a=>{const v=a.slice().sort((x,y)=>x-y);return v.length%2?v[v.length>>1]:(v[v.length/2-1]+v[v.length/2])/2};let R=T.filter(x=>x.deal_date>=d6),mo=6;if(!R.length){R=T;mo=12}
  if(o.apt){const U=T.filter(x=>!(x.floor<1)),A=U.length?U:T,tot=Math.max(o.flr||0,...A.map(x=>x.floor||0)),ft=flF(o.flr,tot),L=A.map(x=>({p:x.deal_amount_manwon*ft/flF(x.floor,tot),a:-days(x.deal_date)/30.44})).sort((a,b)=>a.p-b.p),tw=sum(L,x=>.5**(x.a/3));let c=0,m=L.at(-1).p;for(const x of L){c+=.5**(x.a/3);if(c>=tw/2){m=x.p;break}}
    let v=m*.99,nt='';if(L.length<=3&&L.length>1&&L.at(-1).p/L[0].p>1.2&&L[0].p*.97<v){v=L[0].p*.97;nt='. 거래 가격 차이가 커서 낮은 거래를 기준으로 함'}
    return {sell:Math.round(v/50)*50,med:md0(R.map(x=>+x.deal_amount_manwon)),n6:mo===6?R.length:0,sn:R.length,year:R[0].build_year||null,src:'rt',fl:mo===6?'':'6',tr:(R[0].building_name||'같은 단지')+' '+o.m2+'㎡ 최근 '+mo+'개월 실거래 '+R.length+'건. '+(ft!==1&&o.flr?o.flr+'층에 맞추고 ':'')+'최근 거래에 무게를 둔 값'+nt+': '+R.slice().sort((a,b)=>a.deal_date<b.deal_date?1:-1).slice(0,5).map(x=>x.deal_date.slice(2,7).replace('-','.')+' '+w(+x.deal_amount_manwon)+(x.floor?'('+x.floor+'층)':'')).join(', ')}}
  let k=1;if(o.flr===1||o.flr===-1){const z=R.filter(x=>o.flr===1?x.floor===1:x.floor<0);if(z.length)R=z;else k=o.flr===1?.9:.8}
  const v=R.map(x=>+x.deal_amount_manwon).sort((a,b)=>a-b),md=v.length%2?v[v.length>>1]:(v[v.length/2-1]+v[v.length/2])/2;
  return {sell:Math.round(md*k/50)*50,med:md,n6:mo===6?R.length:0,sn:R.length,year:R[0].build_year||null,src:'rt',fl:mo===6?'':'6',tr:(R[0].building_name||'같은 건물')+' '+o.m2+'㎡ 최근 '+mo+'개월 실거래 '+R.length+'건 중간값'+(k<1?', '+(o.flr===1?'1층이라 10%':'지하라 20%')+' 낮춤':'')+': '+R.slice().sort((a,b)=>a.deal_date<b.deal_date?1:-1).slice(0,5).map(x=>x.deal_date.slice(2,7).replace('-','.')+' '+w(+x.deal_amount_manwon)+(x.floor?'('+x.floor+'층)':'')).join(', ')}}
const HQ={의정부:'고양 남양주',인천:'부천',수원:'성남 여주 평택 안산 안양',춘천:'강릉 원주 속초 영월',대전:'홍성 공주 논산 서산 천안',청주:'충주 제천 영동',대구:'대구서부 안동 경주 포항 김천 상주 의성 영덕',부산:'동부 부산동부 부산서부',창원:'마산 통영 밀양 거창 진주',광주:'목포 장흥 순천 해남',전주:'군산 정읍 남원'},courtFull=n=>{const k=String(n||'').replace(/지원$/,'');if(!/지원$/.test(n||'')||/지방법원/.test(n))return n||'';const h=Object.keys(HQ).find(x=>HQ[x].split(' ').includes(k));return h?h+'지방법원 '+(k.length>2&&k.startsWith(h)?k.slice(h.length):k)+'지원':n};
function setBid(o,q){const e=bidOf({...q,appr:o.appr,min:o.min,fb:o.fb,med:o.med??(o.sell||null),n6:o.n6??o.sn,year:o.year,m2:o.m2});if(e){o.wr=Math.round(e.bid/o.appr*1000)/10;o.em=(q.apt?'최근 6개월 아파트 낙찰 7,001건':'빌라 낙찰 242건')+'으로 만든 계산식입니다. 중간 예상은 '+w(e.base)+'이고, '+(e.cap?'직전 회차 최저가 '+w(e.prev)+'을 넘지 않게 맞췄습니다.':'낙찰 가능성을 높여 '+w(e.bid)+'으로 잡았습니다. 최근 낙찰의 '+e.pct+'%가 이 값 이하였습니다.')}delete o.med;delete o.n6;return o}
async function fromCourt(x,C,rows){const kt=x.usage_nm||'',rm=String(x.remarks||''),apt=/아파트/.test(kt),u=String(x.buld_list||''),man=n=>n?Math.round(n/1e4):null,o={no:caseNo(x.case_no)||x.case_no,item:x.maemul_ser>1?String(x.maemul_ser):'',court:courtFull(x.court_name),type:'법원경매',kind:apt?'아파트':'빌라·연립',addr:[x.sido,x.sigu,x.dong,x.ri,x.lotno].filter(Boolean).join(' '),date:x.bid_date||'',appr:man(x.appraisal_price),min:man(x.min_bid_price),fb:x.fail_count||0,m2:x.area_sqm?+x.area_sqm:null,sn:0,src:'court',area:AREA[0],memo:String(x.remarks||'').replace(/\s+/g,' ').trim().slice(0,200),fl:'U'+(x.fail_count>=4?'X':'')+(/지분|공유자/.test(rm)?'J':'')+(/유치권/.test(rm)?'L':'')+(/대항|인수/.test(rm)&&!/대항력.{0,4}포기|말소.{0,8}동의|포기 ?조건/.test(rm)?'T':'')+(/재매각|보증금[^.]{0,14}20\s*%/.test(rm)?'R':'')},g={...o,apt,bld:x.buld_nm,lot:x.lotno,flr:/지하|지층|제?비\s*\d+호|B\d+호/.test(u)?-1:+(/(\d+)\s*층/.exec(u)||[])[1]||0};
  const ho=(/([\d비B-]+)\s*호/.exec(u)||[])[1];o.name=((/^[\dA-Za-z가-힣]{1,3}동$/.test(x.buld_nm||'')?'':x.buld_nm)||x.bn||[x.dong,x.ri,x.lotno].filter(Boolean).join(' '))+(ho?' '+ho+'호':'');const sa=short(o.addr.replace('전남광주통합특별시',/구$/.test(x.sigu||'')?'광주광역시':'전라남도'));if(SEOUL.test(sa)){o.area=AREA[1];o.ltv=0}if(/L/.test(o.fl))o.ltv=0;
  if(o.m2&&x.dong){const T=rows||await C.trades({x,lawd:String(x.ld_code||'').slice(0,5),dong:[x.dong,x.ri].filter(Boolean).join(' '),kind:apt?'apt':'villa',since:addM(today(),-12),area:o.m2}),p=priceOf(T,g);if(p)Object.assign(o,p,{fl:o.fl+p.fl+(o.appr&&p.sell>o.appr?'H':'')})}
  if(o.sell&&o.appr&&o.min){const v=x.prev_min_price>x.min_bid_price?x.prev_min_price/1e4:o.fb>0?o.min/Math.max(.6,Math.min(.95,Math.pow(o.min/o.appr,1/o.fb))):o.appr;if(v<(o.med||o.sell)*.7)o.fl+='Z'}
  setBid(o,{sido:x.sido,sigu:x.sigu,apt,prev:x.prev_min_price/1e4});
  return o}
const locOf=x=>short([x.sido==='전남광주통합특별시'?(/구$/.test(x.sigu||'')?'광주':'전남'):x.sido,x.sigu,x.dong].filter(Boolean).join(' '));
const pubTxt=(p,med)=>{const k=S.cat.items.find(c=>c.no===p.no&&c.gongsi&&Math.abs(c.appr-p.appr)<200);if(k)return '공시가 '+w(k.gongsi);const g=Math.round((med*.3+p.appr*.29)/100)*100;return '공시가 약 '+w(g)+(g>23000?' (2억 초과, 취득세 확인)':g>17000?' (2억 넘는지 확인)':'')};
async function topOf(R){const L=[];for(const x of R?.rows||[]){if(x.bid_date<today())continue;const p=await fromCourt(x,null,(x.tr||[]).map(t=>({jibun:x.lotno,building_name:x.bn,exclusive_area_sqm:x.area_sqm,deal_date:t[0],deal_amount_manwon:t[1],floor:t[2],build_year:x.yr})));if(p.sell&&x.c6>p.sn)p.sn=x.c6;const c=p.sell?dealCalc({...DDEF,...p}):null;L.push({x,p,c,k:c?p.sn>=3?2:1:0,pub:c?pubTxt(p,p.sell):'',reg:locOf(x).split(' ')[0]})}return {day:kd(R?.at?ds(new Date(R.at)):R?.day||''),list:L.sort((a,b)=>b.k-a.k||(b.c?b.c.net-a.c.net:a.p.min/a.p.appr-b.p.min/b.p.appr))}}
window.Top={async rank(R,cat){S.cat=cat||S.cat;return topOf(R)},line(o){const {x,p,c}=o;return {name:p.name,sub:[locOf(x),"최저가 "+w(p.min),kd(p.date)+" "+dd(days(p.date)),c?"내 돈 "+w(Math.round(c.own)):"",c?o.pub:"",c?"실거래 "+p.sn+"건":""].filter(Boolean).join(" · "),net:c?w(Math.round(c.net)):"-",roi:!c?"실거래 없음":c.roi!=null?c.roi.toFixed(0)+"%":"",bad:c&&c.net<=0,nw:!!x.nw,key:x.item_key}}};})();
