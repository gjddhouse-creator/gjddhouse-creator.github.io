/* 자동으로 만든 파일: property/index.html의 계산을 그대로 옮김 */
(()=>{let veil=false;const sum=(a,f)=>a.reduce((s,x)=>s+(+f(x)||0),0);const S={cat:{items:[]}};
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
  const d6=addM(today(),-6);let R=T.filter(x=>x.deal_date>=d6),mo=6;if(!R.length){R=T;mo=12}let k=1;if(o.flr===1||o.flr===-1){const z=R.filter(x=>o.flr===1?x.floor===1:x.floor<0);if(z.length)R=z;else k=o.flr===1?.9:.8}
  const v=R.map(x=>+x.deal_amount_manwon).sort((a,b)=>a-b),md=v.length%2?v[v.length>>1]:(v[v.length/2-1]+v[v.length/2])/2;
  return {sell:Math.round(md*k/50)*50,sn:R.length,year:R[0].build_year||null,src:'rt',fl:mo===6?'':'6',tr:(R[0].building_name||'같은 건물')+' '+o.m2+'㎡ 최근 '+mo+'개월 실거래 '+R.length+'건 중간값'+(k<1?', '+(o.flr===1?'1층이라 10%':'지하라 20%')+' 낮춤':'')+': '+R.slice().sort((a,b)=>a.deal_date<b.deal_date?1:-1).slice(0,5).map(x=>x.deal_date.slice(2,7).replace('-','.')+' '+w(+x.deal_amount_manwon)+(x.floor?'('+x.floor+'층)':'')).join(', ')}}
const HQ={의정부:'고양 남양주',인천:'부천',수원:'성남 여주 평택 안산 안양',춘천:'강릉 원주 속초 영월',대전:'홍성 공주 논산 서산 천안',청주:'충주 제천 영동',대구:'대구서부 안동 경주 포항 김천 상주 의성 영덕',부산:'동부 부산동부 부산서부',창원:'마산 통영 밀양 거창 진주',광주:'목포 장흥 순천 해남',전주:'군산 정읍 남원'},courtFull=n=>{const k=String(n||'').replace(/지원$/,'');if(!/지원$/.test(n||'')||/지방법원/.test(n))return n||'';const h=Object.keys(HQ).find(x=>HQ[x].split(' ').includes(k));return h?h+'지방법원 '+(k.length>2&&k.startsWith(h)?k.slice(h.length):k)+'지원':n};
async function fromCourt(x,C,rows){const kt=x.usage_nm||'',rm=String(x.remarks||''),apt=/아파트/.test(kt),u=String(x.buld_list||''),man=n=>n?Math.round(n/1e4):null,o={no:caseNo(x.case_no)||x.case_no,item:x.maemul_ser>1?String(x.maemul_ser):'',court:courtFull(x.court_name),type:'법원경매',kind:apt?'아파트':'빌라·연립',addr:[x.sido,x.sigu,x.dong,x.ri,x.lotno].filter(Boolean).join(' '),date:x.bid_date||'',appr:man(x.appraisal_price),min:man(x.min_bid_price),fb:x.fail_count||0,m2:x.area_sqm?+x.area_sqm:null,sn:0,src:'court',area:AREA[0],memo:String(x.remarks||'').replace(/\s+/g,' ').trim().slice(0,200),fl:'U'+(x.fail_count>=4?'X':'')+(/지분|공유자/.test(rm)?'J':'')+(/유치권/.test(rm)?'L':'')+(/대항|인수/.test(rm)&&!/대항력.{0,4}포기|말소.{0,8}동의|포기 ?조건/.test(rm)?'T':'')+(/재매각|보증금[^.]{0,14}20\s*%/.test(rm)?'R':'')},g={...o,bld:x.buld_nm,lot:x.lotno,flr:/지하|지층|제?비\s*\d+호|B\d+호/.test(u)?-1:+(/(\d+)\s*층/.exec(u)||[])[1]||0};
  const ho=(/([\d비B-]+)\s*호/.exec(u)||[])[1];o.name=(x.buld_nm||[x.dong,x.ri,x.lotno].filter(Boolean).join(' '))+(ho?' '+ho+'호':'');const sa=short(o.addr.replace('전남광주통합특별시',/구$/.test(x.sigu||'')?'광주광역시':'전라남도'));if(SEOUL.test(sa)){o.area=AREA[1];o.ltv=0}if(/L/.test(o.fl))o.ltv=0;
  if(o.appr){const q=rateFor(sa,o.fb);o.wr=q[0];o.fl+=q[1]+(apt?'':'V')}
  if(o.m2&&x.dong){const T=rows||await C.trades({x,lawd:String(x.ld_code||'').slice(0,5),dong:[x.dong,x.ri].filter(Boolean).join(' '),kind:apt?'apt':'villa',since:addM(today(),-12),area:o.m2}),p=priceOf(T,g);if(p)Object.assign(o,p,{fl:o.fl+p.fl+(o.appr&&p.sell>o.appr?'H':'')})}
  return o}
const locOf=x=>short([x.sido==='전남광주통합특별시'?(/구$/.test(x.sigu||'')?'광주':'전남'):x.sido,x.sigu,x.dong].filter(Boolean).join(' '));
async function topOf(R){const L=[];for(const x of R?.rows||[]){if(x.bid_date<today())continue;const p=await fromCourt(x,null,(x.tr||[]).map(t=>({jibun:x.lotno,building_name:x.bn,exclusive_area_sqm:x.area_sqm,deal_date:t[0],deal_amount_manwon:t[1],floor:t[2],build_year:x.yr}))),c=p.sell?dealCalc({...DDEF,...p}):null;if(c&&c.net>0)L.push({x,p,c})}return {day:kd(R?.at?ds(new Date(R.at)):R?.day||''),list:L.sort((a,b)=>b.c.net-a.c.net).slice(0,30)}}
window.Top={async rank(R,cat){S.cat=cat||S.cat;return topOf(R)},line(o){const {x,p,c}=o;return {name:p.name,sub:[locOf(x),"최저가 "+w(p.min),kd(p.date)+" "+dd(days(p.date)),"실거래 "+p.sn+"건"].join(" · "),net:w(Math.round(c.net)),roi:c.roi!=null?c.roi.toFixed(0)+"%":"",nw:!!x.nw,key:x.item_key}}};})();
