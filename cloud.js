/* 로그인과 자료 저장. 여기 있는 키는 공개용(publishable)이라 보여도 됩니다.
   자료는 Supabase의 my_docs 표에 있고, 로그인한 본인만 읽을 수 있습니다. */
(() => {
  const URL_ = "https://wpizjxgzwtnvpxrvbzah.supabase.co";
  const KEY = "sb_publishable_L_nsQtto2v355BJ6sSIafA_uoZK8opd";
  const sb = window.supabase.createClient(URL_, KEY, { auth: { storageKey: "my-home-auth", detectSessionInUrl: false } });
  const must = ({ data, error }) => { if (error) throw error; return data; };
  const session = async () => (await sb.auth.getSession()).data.session;

  /* space: 프로그램 이름. 프로그램마다 자료 칸이 나뉩니다. */
  function makeDb(space, owner) {
    const cache = new Map(), subs = new Map();
    const table = () => sb.from("my_docs");
    const snap = c => {
      const docs = [...cache.get(c)].sort((a, b) => a[0] < b[0] ? -1 : 1).map(([id, d]) => ({ id, exists: true, data: () => d }));
      return { docs, size: docs.length, empty: !docs.length, metadata: { fromCache: false, hasPendingWrites: false } };
    };
    const emit = c => cache.has(c) && (subs.get(c) || []).forEach(s => s.next(snap(c)));
    const load = async c => {
      const m = new Map();
      for (let from = 0; ; from += 1000) {
        const rows = must(await table().select("id,data").eq("col", space + "." + c).order("id").range(from, from + 999));
        rows.forEach(r => m.set(r.id, r.data));
        if (rows.length < 1000) break;
      }
      cache.set(c, m); emit(c);
    };
    document.addEventListener("visibilitychange", () => { // 다른 기기에서 고친 내용 다시 읽기
      if (document.visibilityState === "visible") for (const c of subs.keys()) load(c).catch(() => {});
    });
    return {
      collection: c => ({
        onSnapshot(next, error) {
          const s = { next }; subs.set(c, [...(subs.get(c) || []), s]);
          load(c).catch(e => error && error(e));
          return () => subs.set(c, subs.get(c).filter(x => x !== s));
        }
      }),
      doc: path => {
        const [c, id] = path.split("/");
        return {
          async get() { // 빌라 실거래처럼 큰 공개 자료는 홈페이지에 함께 올린 파일에서 읽음
            if (c === "vil") { const r = await fetch("vil/" + id + ".json"); const d = r.ok ? await r.json() : null; return { exists: !!d, data: () => d }; }
            if (!cache.has(c)) await load(c);
            const d = cache.get(c).get(id); return { exists: !!d, data: () => d };
          },
          async set(data) {
            must(await table().upsert({ owner, col: space + "." + c, id, data, updated_at: new Date().toISOString() }, { onConflict: "owner,col,id" }));
            cache.get(c)?.set(id, data); emit(c);
          },
          async delete() {
            must(await table().delete().eq("owner", owner).eq("col", space + "." + c).eq("id", id));
            cache.get(c)?.delete(id); emit(c);
          }
        };
      }
    };
  }

  /* 매일 모으는 대법원 경매 물건과 국토부 실거래(다른 보관함). 읽기만 함.
     공개용 키는 여기 적지 않고 본인 보관함에서 꺼냄 */
  const guOf = ({ sido, sigu }) => {
    const p = ({ 광주광역시: "전남광주통합특별시", 전라남도: "전남광주통합특별시", 강원도: "강원특별자치도", 전라북도: "전북특별자치도" })[sido] || sido;
    if (sido.startsWith("세종")) return ["세종특별자치시 세종특별자치시"];
    if (sigu === "화성시") return ["동탄구", "만세구", "병점구", "효행구"].map(x => "경기도 화성시 " + x);
    if (sigu === "부천시") return ["원미구", "소사구", "오정구"].map(x => "경기도 부천시 " + x);
    if (sido === "인천광역시") { const m = { 서구: ["서해구", "검단구"], 중구: ["제물포구", "영종구"], 동구: ["제물포구", "영종구"], 남구: ["미추홀구"] }[sigu]; if (m) return m.map(x => "인천광역시 " + x); }
    return [p + " " + sigu];
  };
  function makeCourt(owner) {
    let c = null;
    const client = k => window.supabase.createClient("https://wrlhtlopsmqefnlqobwr.supabase.co", k, { auth: { storageKey: "court-read", persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
    const get = async () => {
      if (c) return c;
      const r = must(await sb.from("my_docs").select("data").eq("col", "home.link").eq("id", "court"));
      if (!r[0]?.data?.key) throw Object.assign(new Error("need key"), { need: true });
      return c = client(r[0].data.key);
    };
    return {
      async connect(k) {
        const t = client(k); must(await t.from("court_items").select("item_key").limit(1));
        must(await sb.from("my_docs").upsert({ owner, col: "home.link", id: "court", data: { key: k }, updated_at: new Date().toISOString() }, { onConflict: "owner,col,id" }));
        c = t;
      },
      top: async () => must(await (await get()).from("daily_top").select("day,at,n,rows").order("day", { ascending: false }).limit(1))[0] || null,
      items: async no => must(await (await get()).from("court_items").select("case_no,maemul_ser,court_name,usage_nm,sido,sigu,dong,ri,lotno,ld_code,buld_nm,buld_list,print_st,area_text,area_sqm,appraisal_price,min_bid_price,prev_min_price,fail_count,bid_date,remarks").eq("case_no", no).order("court_name").order("maemul_ser").limit(100)),
      trades: async q => must(await (await get()).from("rtms_transactions").select("jibun,building_name,exclusive_area_sqm,floor,deal_date,deal_amount_manwon,build_year,cancel_date").eq("kind", q.kind).in("sido_gu", guOf(q.x)).eq("dong_legal", q.dong).gte("deal_date", q.since).gte("exclusive_area_sqm", q.area * .97 - 1).lte("exclusive_area_sqm", q.area * 1.03 + 1).order("deal_date", { ascending: false }).limit(1000))
    };
  }

  /* 파일로 저장 */
  const downloads = {
    async save({ filename, data }) {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data]));
      a.download = filename; document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      return { status: "saved" };
    }
  };

  window.Cloud = {
    sb, session, makeDb, makeCourt, downloads,
    /* 프로그램 화면용: 로그인이 안 되어 있으면 첫 화면으로 보냄 */
    async guard(home) {
      const s = await session();
      if (!s) { location.replace(home); return new Promise(() => {}); }
      sb.auth.onAuthStateChange(e => { if (e === "SIGNED_OUT") location.replace(home); });
      return s;
    }
  };
})();
