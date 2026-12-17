/* SLAM 数据集导览：页面逻辑。数据来自 data/site.json（由 scripts/build.py 从 data/ 下的 YAML 生成）。
   standalone.html 会把数据直接写进 window.ATLAS_DATA，因此离线双击也能打开。 */
(async () => {
const DATA = window.ATLAS_DATA || await fetch("data/site.json").then(r => {
  if (!r.ok) throw new Error("data/site.json " + r.status);
  return r.json();
});
const {EN, FWSTARS, TOUR, ...zh} = DATA;
// 名称、传感器筛选值和链接在两种语言里共用。
function translate(value){
  if(typeof value==="string") return value.startsWith("data:") ? value : EN[value] ?? value;
  if(Array.isArray(value)) return value.map(translate);
  if(value && typeof value==="object"){
    return Object.fromEntries(Object.entries(value).map(([k,v])=>
      [k, ["sk","n","url","paper","page"].includes(k) ? v : translate(v)]));
  }
  return value;
}
const english=translate(zh);
let {DIRS, SAT, SENS, PLATS, D, META, X, FIGS, FW}=zh;
let en=false;
const t=(chinese,english)=>en ? english : chinese;
const staticText=[...document.querySelectorAll("[data-en]")].map(el=>[el,el.textContent]);
const attributes=[
  ["meta[name=description]","content","Explore public SLAM and odometry datasets by research topic, platform and sensor. Compare ground truth, evaluation protocols and citations."],
  [".bar nav","aria-label","Page sections"],
  [".traj","aria-label","Ground truth trajectory and an estimate with accumulating drift"],
  [".legend","aria-label","Benchmark saturation"],
  ["#addNote","placeholder","Describe the scenes, sensors or research questions it supports."],
  ["#fixNote","placeholder","Point out the error and describe the change you suggest."],
  ["#q","placeholder","Name, institution or scene"],
  ["#q","aria-label","Search datasets"]
].map(([selector,key,english])=>{
  const el=document.querySelector(selector);
  return [el,key,el.getAttribute(key),english];
});
const searchText=new Map();
for(const source of [zh,english]){
  for(const x of source.D){
    const fields=[x.n,x.sc,x.s,x.why,x.p,source.META[x.n]?.inst];
    searchText.set(x.n, (searchText.get(x.n)||"")+" "+fields.join(" ").toLowerCase());
  }
}
document.querySelectorAll("[data-count]").forEach(el => {
  el.textContent = {all: D.length, tour: TOUR.length, rest: D.length - TOUR.length}[el.dataset.count];
});

/* 制作单位、被引次数（OpenAlex，2026 年 12 月）、GitHub star（2026-12-04）与论文应用 */
const citeNum = n => { const c=(META[n]||{}).cite; if(c===undefined) return -1; return typeof c==="number"?c:String(c).split("+").reduce((a,b)=>a+(+b.trim()||0),0); };
const starNum = n => (META[n]&&META[n].stars)||-1;
const fmtNum = v => v>=1000 ? (v/1000).toFixed(1).replace(/\.0$/,"")+"k" : String(v);

const dirName = id => DIRS.find(x=>x.id===id).name;
const esc = s => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const dot = sat => `<i class="dot s${sat}" aria-hidden="true"></i>`;

/* direction map */
const dirList = document.getElementById("dirList");
function renderDirections(){
  dirList.innerHTML = DIRS.map(dr=>{
    const ds = D.filter(x=>x.d.includes(dr.id)).sort((a,b)=>b.sat-a.sat||b.y-a.y);
    return `<article class="dir">
      <div><h3>${t(dr.name,dr.en)}</h3>${en?"":`<div class="en">${dr.en}</div>`}</div>
      <div>
        <div class="k">${t("核心问题","Research questions")}</div><ul>${dr.q.map(q=>`<li>${q}</li>`).join("")}</ul>
        <div class="k">${t("常用开源基线","Open-source baselines")}</div><div class="v">${dr.base}</div>
        <div class="k">${t("评测指标","Metrics")}</div><div class="v">${dr.met}</div>
      </div>
      <div>
        <div class="k">${t("代表数据集","Datasets")}</div>
        <div class="chips">${ds.map(x=>`<button type="button" class="chip" data-open="${esc(x.n)}" data-scope="${dr.id}" title="${SAT[x.sat]}${t("，点击查看详细介绍"," · View details")}">${dot(x.sat)}${esc(x.n)}</button>`).join("")}</div>
        <div class="starter"><b>${t("可以先做的实验：","First experiment · ")}</b>${dr.start}</div>
        <button class="linkbtn" type="button" data-dir="${dr.id}">${t(`在总览中查看这 ${ds.length} 个数据集`,`View ${ds.length} datasets in the catalog`)}</button>
      </div>
    </article>`;
  }).join("");
}

/* filters */
const state = {dir:null, sens:new Set(), plat:null, sat:null, q:"", desc:true, sort:"y", open:new Set()};
function mkBtns(rowId, items, onClick){
  const row = document.getElementById(rowId);
  const anchor = row.querySelector(".search");
  items.forEach(([val,label])=>{
    const b = document.createElement("button");
    b.type="button"; b.className="fbtn"; b.dataset.val=val; b.innerHTML=label;
    b.setAttribute("aria-pressed","false");
    b.addEventListener("click",()=>{onClick(val); render();});
    anchor ? row.insertBefore(b, anchor) : row.appendChild(b);
  });
}
function renderFilters(){
  document.querySelectorAll(".filters [data-val]").forEach(b=>b.remove());
  mkBtns("fDir", DIRS.map(d=>[d.id,d.name]), v=>{state.dir = state.dir===v?null:v;});
  mkBtns("fSen", SENS.map((s,i)=>[zh.SENS[i],s]), v=>{state.sens.has(v)?state.sens.delete(v):state.sens.add(v);});
  mkBtns("fPlat", Object.entries(PLATS), v=>{state.plat = state.plat===v?null:v;});
  mkBtns("fSat", [2,1,0].map(i=>[String(i),dot(i)+SAT[i]]), v=>{state.sat = state.sat===v?null:v;});
}

document.getElementById("q").addEventListener("input",e=>{state.q=e.target.value.trim().toLowerCase(); render();});
document.getElementById("reset").addEventListener("click",()=>{
  state.dir=null; state.sens.clear(); state.plat=null; state.sat=null; state.q="";
  document.getElementById("q").value=""; render();
});
function updateSort(){
  const labels={y:t("年份 / 出处","Year / venue"),cite:t("被引次数","Citations"),stars:t("GitHub Star","GitHub stars")};
  document.querySelectorAll(".sortbtn").forEach(b=>{
    const active=b.dataset.sort===state.sort;
    b.textContent=labels[b.dataset.sort]+(active?(state.desc?" ↓":" ↑"):"");
    b.setAttribute("aria-pressed", active);
  });
}
document.querySelectorAll(".sortbtn").forEach(b=>b.addEventListener("click",()=>{
  const k=b.dataset.sort;
  if(state.sort===k) state.desc=!state.desc; else { state.sort=k; state.desc=true; }
  updateSort();
  render();
}));
dirList.addEventListener("click",e=>{
  const o = e.target.closest("[data-open]");
  if(o){
    const seq = D.filter(x=>x.d.includes(o.dataset.scope)).sort((a,b)=>b.sat-a.sat||b.y-a.y).map(x=>x.n);
    openDS(o.dataset.open, seq, ()=>dirName(o.dataset.scope)); return;
  }
  const b = e.target.closest("[data-dir]"); if(!b) return;
  state.dir=b.dataset.dir; state.sens.clear(); state.plat=null; state.sat=null; state.q="";
  document.getElementById("q").value=""; render();
  document.getElementById("catalog").scrollIntoView();
});

function syncPressed(){
  document.querySelectorAll("#fDir .fbtn").forEach(b=>b.setAttribute("aria-pressed", b.dataset.val===state.dir));
  document.querySelectorAll("#fSen .fbtn").forEach(b=>b.setAttribute("aria-pressed", state.sens.has(b.dataset.val)));
  document.querySelectorAll("#fPlat .fbtn").forEach(b=>b.setAttribute("aria-pressed", b.dataset.val===state.plat));
  document.querySelectorAll("#fSat .fbtn[data-val]").forEach(b=>b.setAttribute("aria-pressed", b.dataset.val===state.sat));
}

const tbody = document.getElementById("tbody");
function render(){
  syncPressed();
  let rows = D.filter(x=>
    (!state.dir || x.d.includes(state.dir)) &&
    [...state.sens].every(s=>x.sk.includes(s)) &&
    (!state.plat || x.pc===state.plat) &&
    (state.sat===null || String(x.sat)===state.sat) &&
    (!state.q || searchText.get(x.n).includes(state.q))
  );
  const key = state.sort==="cite" ? (x=>citeNum(x.n)) : state.sort==="stars" ? (x=>starNum(x.n)) : (x=>x.y);
  rows.sort((a,b)=> (state.desc ? key(b)-key(a) : key(a)-key(b)) || a.n.localeCompare(b.n));
  lastRows = rows;
  document.getElementById("count").textContent = `${t("显示","Showing")} ${rows.length} / ${D.length}`;
  if(!rows.length){
    tbody.innerHTML = `<tr><td colspan="8" class="empty">${t("没有同时满足这些条件的数据集。试着去掉一个传感器条件，或点“清除筛选”。","No datasets match. Remove a sensor or select “Clear filters”.")}</td></tr>`;
    return;
  }
  tbody.innerHTML = rows.map(x=>{
    const id = "d-"+x.n.replace(/[^A-Za-z0-9]/g,"");
    const open = state.open.has(x.n);
    return `<tr class="row" tabindex="0" data-n="${esc(x.n)}" aria-expanded="${open}" aria-controls="${id}">
      <td class="name">${esc(x.n)}${META[x.n]?.inst?`<small class="inst">${esc(META[x.n].inst)}</small>`:""}</td>
      <td class="yr">${x.y}<small>${esc(x.v)}</small></td>
      <td>${esc(x.p)}</td>
      <td class="sen">${esc(x.s)}</td>
      <td class="gtc">${esc(x.gt)}</td>
      <td class="num">${META[x.n]&&META[x.n].cite!==undefined?esc(META[x.n].cite):"—"}</td>
      <td class="num">${META[x.n]&&META[x.n].stars?fmtNum(META[x.n].stars):"—"}</td>
      <td class="satl">${dot(x.sat)}${SAT[x.sat]}</td>
    </tr>` + (open ? `<tr class="detail" id="${id}"><td colspan="8"><div class="detail-grid">
      <div><div class="k">${t("适合做什么","Research uses")}</div>${esc(x.why)}</div>
      <div><div class="k">${t("场景","Scenes")}</div>${esc(x.sc)}
        <div class="k" style="margin-top:10px">${t("所属方向","Research topics")}</div>${x.d.map(dirName).join(t("、",", "))}
        <div style="margin-top:12px;display:flex;gap:16px;flex-wrap:wrap;align-items:center"><button class="btn solid" type="button" data-open="${esc(x.n)}">${t("打开详细介绍","View details")}</button><a href="${x.url}" target="_blank" rel="noopener">${t("官方主页","Official website")}</a></div></div>
    </div></td></tr>` : "");
  }).join("");
}
function toggleRow(tr){
  const n = tr.dataset.n;
  state.open.has(n) ? state.open.delete(n) : state.open.add(n);
  render();
  const again = tbody.querySelector(`tr.row[data-n="${CSS.escape(n)}"]`);
  if(again) again.focus();
}
let lastRows = [];
tbody.addEventListener("click",e=>{
  const o = e.target.closest("[data-open]");
  if(o){ openDS(o.dataset.open, lastRows.map(x=>x.n), ()=>t("当前筛选结果","Filtered results")); return; }
  if(e.target.closest("a")) return;
  const tr=e.target.closest("tr.row"); if(tr) toggleRow(tr);
});
tbody.addEventListener("keydown",e=>{
  const tr=e.target.closest("tr.row");
  if(tr && (e.key==="Enter"||e.key===" ")){e.preventDefault(); toggleRow(tr);}
});

/* timeline */
const years = [...new Set(D.map(x=>x.y))].sort((a,b)=>a-b);
document.getElementById("tl").innerHTML = years.map(y=>`<div class="yr"><div class="y">${y}</div>${
  D.filter(x=>x.y===y).map(x=>`<button type="button" class="ds" data-open="${esc(x.n)}">${dot(x.sat)}<span>${esc(x.n)}</span></button>`).join("")}</div>`).join("");
document.getElementById("tl").addEventListener("click",e=>{
  const o=e.target.closest("[data-open]"); if(!o) return;
  const seq=[...D].sort((a,b)=>a.y-b.y||a.n.localeCompare(b.n)).map(x=>x.n);
  openDS(o.dataset.open, seq, ()=>t("按年份","Timeline"));
});

/* hero path length */
const gtPath = document.getElementById("gtPath");
gtPath.style.setProperty("--len", Math.ceil(gtPath.getTotalLength()));

/* tour list */
const tourList = document.getElementById("tourList");
function renderTour(){
  tourList.innerHTML = TOUR.map((n,i)=>{
    const x=D.find(d=>d.n===n);
    const f=FIGS[n]&&FIGS[n].figs[0];
    return `<li><button type="button" data-i="${i}" class="${f?"hasthumb":""}"><span class="tn">${esc(n)}</span>${f?`<img class="thumb" src="${f[0]}" alt="" loading="lazy" referrerpolicy="no-referrer">`:""}<span class="tt">${x.d.map(dirName).join(t("、",", "))}${t("："," · ")}${esc(X[n].tag)}${META[n]?.inst?`<br>${esc(META[n].inst.split(t("、",", "))[0])} · ${t("被引","Citations")} ${esc(META[n].cite??"—")}${META[n].stars?`　★ ${fmtNum(META[n].stars)}`:""}`:""}</span></button></li>`;
  }).join("");
}
tourList.addEventListener("click",e=>{
  const b=e.target.closest("[data-i]"); if(b) openDS(TOUR[+b.dataset.i], TOUR, ()=>t("代表数据集","Featured datasets"));
});
const latestYear=years[years.length-1];
const latest=D.filter(x=>x.y===latestYear).map(x=>x.n);
const latestLabel=()=>t(`${latestYear} 年新数据集`,`New in ${latestYear}`);
const latestChips = document.getElementById("latest");
latestChips.innerHTML = latest.map(n=>`<button type="button" class="chip" data-open="${esc(n)}">${dot(D.find(d=>d.n===n).sat)}${esc(n)}</button>`).join("");
latestChips.addEventListener("click",e=>{ const o=e.target.closest("[data-open]"); if(o) openDS(o.dataset.open, latest, latestLabel); });
document.getElementById("tourStart").addEventListener("click",()=>openDS(TOUR[0], TOUR, ()=>t("代表数据集","Featured datasets")));

/* Contributions */
const feedback=document.getElementById("feedback");
const feedbackForm=document.getElementById("feedbackForm");
const feedbackStatus=document.getElementById("feedbackStatus");
const feedbackText=document.getElementById("feedbackText");
const addFields=document.getElementById("addFields"), fixFields=document.getElementById("fixFields");
const fixName=document.getElementById("fixName");
for(const name of D.map(x=>x.n).sort((a,b)=>a.localeCompare(b,"en"))){
  fixName.add(new Option(name,name));
}
function clearFeedbackStatus(){
  feedbackStatus.textContent="";
  feedbackText.hidden=true;
}
function setFeedbackMode(fix){
  feedback.querySelector(`[name=mode][value="${fix?"fix":"add"}"]`).checked=true;
  addFields.hidden=addFields.disabled=fix;
  fixFields.hidden=fixFields.disabled=!fix;
  clearFeedbackStatus();
}
function openFeedback(name=""){
  feedbackForm.reset();
  fixName.value=name;
  setFeedbackMode(!!name);
  feedback.showModal();
  document.getElementById(name?"fixNote":"addName").focus();
}
document.querySelectorAll("#contribute, #footerContribute").forEach(link=>link.addEventListener("click",e=>{
  e.preventDefault();
  openFeedback();
}));
document.getElementById("feedbackClose").addEventListener("click",()=>feedback.close());
feedback.querySelectorAll("[name=mode]").forEach(radio=>radio.addEventListener("change",()=>{
  setFeedbackMode(radio.value==="fix");
}));
feedbackForm.addEventListener("input",clearFeedbackStatus);
feedbackForm.addEventListener("submit",async e=>{
  const fix=!fixFields.disabled;
  const fields=fix?fixFields:addFields;
  const nameField=fields.querySelector("input[type=text], select");
  const noteField=fields.querySelector("textarea");
  const requiredText=fix?noteField:nameField;
  if(!requiredText.value.trim()){
    e.preventDefault();
    requiredText.value="";
    requiredText.reportValidity();
    return;
  }
  const name=nameField.value.trim();
  const link=fields.querySelector("input[type=url]").value.trim();
  const note=noteField.value.trim();
  const title=(fix?t("[纠错] ","[Correction] "):t("[新增数据集] ","[New dataset] "))+name;
  const dataset=fix?`[${name}](https://junhui-lei.github.io/slam-dataset-atlas/?lang=${t("zh","en")}#ds=${encodeURIComponent(name)})`:name;
  const parts=[[t("数据集","Dataset"),dataset],
    [fix?t("建议修改","Suggested correction"):t("推荐理由","Why add this dataset"),note],
    [fix?t("参考链接","Source"):t("官方主页或论文","Project website or paper"),link]];
  const body=parts.filter(([,v])=>v).map(([k,v])=>`### ${k}\n\n${v}`).join("\n\n");
  if(e.submitter?.id!=="copyFeedback"){
    feedbackForm.elements.title.value=title;
    feedbackForm.elements.body.value=body;
    return;
  }
  e.preventDefault();
  const text=title+"\n\n"+body;
  try{
    await navigator.clipboard.writeText(text);
    feedbackStatus.textContent=t("已复制标题和正文。","Title and description copied.");
  }catch{
    feedbackStatus.textContent=t("请手动复制下方内容。","Select and copy the text below.");
    feedbackText.value=text;
    feedbackText.hidden=false;
    feedbackText.select();
  }
});

/* dataset page */
const dsv=document.getElementById("dsv"), dsvContent=document.getElementById("dsvContent");
let view={seq:[],label:"",i:0,returnFocus:null};
function list(arr){ return `<ul>${arr.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`; }
function figsHTML(n,x){
  const f=FIGS[n];
  if(!f) return `<div class="nofig">${t("暂未收录这个数据集的图片，可在","No figures here. Visit the")} <a href="${x.url}" target="_blank" rel="noopener">${t("官方主页","Official website")}</a>${t(" 查看。",".")}</div>`;
  const one=(g,i,cls)=>`<figure class="${cls}"><button type="button" class="fig" data-lb="${i}" aria-label="${t("放大查看：","Enlarge ")}${esc(g[1])}"><img src="${g[0]}" alt="${esc(g[1])}" loading="lazy" referrerpolicy="no-referrer" data-page="${f.page}"></button><figcaption>${esc(g[1])}<span class="src">${t("图源：","Source · ")}${esc(g[2])}</span></figcaption></figure>`;
  const [hd,...rest]=f.figs;
  return `<section class="gal" aria-label="${t("图片","Figures")}">${one(hd,0,"gal-hero")}${rest.length?`<div class="gal-grid">${rest.map((g,i)=>one(g,i+1,"")).join("")}</div>`:""}</section>`;
}
const lb=document.createElement("div");
lb.className="lb"; lb.setAttribute("role","dialog"); lb.setAttribute("aria-modal","true");
function renderLightbox(){
  lb.setAttribute("aria-label",t("图片放大查看","Image viewer"));
  lb.innerHTML=`<div class="lbbar"><span id="lbCount"></span><button type="button" data-lbstep="-1">${t("上一张","Previous")}</button><button type="button" data-lbstep="1">${t("下一张","Next")}</button><button type="button" id="lbClose">${t("关闭","Close")}</button></div><img id="lbImg" alt="" referrerpolicy="no-referrer"><div class="cap" id="lbCap"></div>`;
}
document.body.appendChild(lb);
let lbState={n:null,i:0};
function showLB(){
  const f=FIGS[lbState.n], g=f.figs[lbState.i];
  document.getElementById("lbImg").src=g[0];
  document.getElementById("lbImg").alt=g[1];
  document.getElementById("lbCap").innerHTML=`${esc(g[1])}　${t("图源：","Source · ")}${esc(g[2])} · <a href="${f.page}" target="_blank" rel="noopener">${t("打开来源页面","View source")}</a>`;
  document.getElementById("lbCount").textContent=`${lbState.i+1} / ${f.figs.length}`;
}
function openLB(n,i){ lbState={n,i}; showLB(); lb.classList.add("open"); document.getElementById("lbClose").focus(); }
function closeLB(){ lb.classList.remove("open"); const b=dsvContent.querySelector(`[data-lb="${lbState.i}"]`); if(b) b.focus(); }
function stepLB(d){ const L=FIGS[lbState.n].figs.length; lbState.i=(lbState.i+d+L)%L; showLB(); }
lb.addEventListener("click",e=>{
  const s=e.target.closest("[data-lbstep]"); if(s){stepLB(+s.dataset.lbstep); return;}
  if(e.target.id==="lbClose"||e.target===lb) closeLB();
});
document.addEventListener("error",e=>{
  const img=e.target;
  if(!(img instanceof HTMLImageElement)) return;
  if(img.classList.contains("thumb")){ img.remove(); return; }
  const btn=img.closest("button.fig"); if(!btn) return;
  const d=document.createElement("div"); d.className="figfail";
  d.innerHTML=`<span>${t("图片未能加载（需要联网，或来源网站限制外链）","Image unavailable. Check the connection or visit the source.")}</span><a href="${img.dataset.page}" target="_blank" rel="noopener">${t("在来源页面查看","View at source")}</a>`;
  btn.replaceWith(d);
},true);
function renderDS(){
  const n=view.seq[view.i], x=D.find(d=>d.n===n), m=X[n]||{};
  const mt=META[n]||{};
  const prev=view.seq[view.i-1], next=view.seq[view.i+1];
  document.getElementById("dsvCrumb").textContent = view.label ? view.label() : "";
  document.getElementById("dsvSeq").textContent = view.seq.length>1 ? `${view.i+1} / ${view.seq.length}` : "";
  dsvContent.innerHTML = `
  <header class="dsv-head">
    <div class="dsv-heading">
      <h2 id="dsvTitle">${esc(n)}</h2>
      <button type="button" class="linkbtn" data-correct aria-haspopup="dialog">${t("纠正此条目","Suggest a correction")}</button>
    </div>
    ${m.tag?`<div class="tag">${esc(m.tag)}</div>`:""}
    <div class="dsv-meta">
      <span><b>${t("发表","Published")}</b>${x.y}${t("，",", ")}${esc(x.v)}</span>
      <span><b>${t("平台","Platform")}</b>${esc(x.p)}</span>
      <span><b>${t("研究方向","Research topics")}</b>${x.d.map(dirName).join(t("、",", "))}</span>
      <span><b>${t("饱和度","Saturation")}</b>${dot(x.sat)}${SAT[x.sat]}</span>
    </div>
    ${mt.inst?`<div class="dsv-meta dsv-impact">
      <span class="wide"><b>${t("制作单位","Institutions")}</b>${esc(mt.inst)}</span>
      ${mt.cite!==undefined?`<span><b>${t("被引次数","Citations")}</b><em class="bignum">${esc(mt.cite)}</em>${mt.citeNote?`<i class="note">${esc(mt.citeNote)}</i>`:""}</span>`:""}
      ${mt.stars?`<span><b>${t("GitHub Star","GitHub stars")}</b><em class="bignum">${mt.stars.toLocaleString("en")}</em><a class="note" href="https://github.com/${mt.repo}" target="_blank" rel="noopener">${esc(mt.repo)}</a></span>`:""}
    </div>`:""}
  </header>
  ${figsHTML(n,x)}
  <div class="dsv-body">
    <div>
      <h3>${t("为什么做这个数据集","Motivation")}</h3><p>${esc(m.mot||x.why)}</p>
      ${m.rig?`<h3>${t("采集平台","Recording platform")}</h3><p>${esc(m.rig)}</p>`:""}
      <h3>${t("场景与规模","Scenes and scale")}</h3>
      <p>${esc(m.scenes||x.sc)}</p>
      ${m.scale?`<dl class="kv">${m.scale.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`:""}
      <h3>${t("真值怎么来的","Ground truth")}</h3>
      ${m.gt?`<table class="spec"><thead><tr><th>${t("来源","Source")}</th><th>${t("精度与说明","Accuracy and notes")}</th></tr></thead><tbody>${m.gt.map(([a,b])=>`<tr><td style="white-space:normal;color:var(--ink)">${esc(a)}</td><td style="font-weight:400">${esc(b)}</td></tr>`).join("")}</tbody></table>`:`<p>${esc(x.gt)}</p>`}
      ${m.metric?`<div class="callout metric"><b>${t("评测方式：","Evaluation · ")}</b>${esc(m.metric)}</div>`:""}
      ${m.try?`<h3>${t("建议先跑","Where to start")}</h3><div class="callout">${esc(m.try)}</div>`:""}
    </div>
    <div>
      ${m.sensors?`<h3>${t("传感器配置","Sensor setup")}</h3><table class="spec"><thead><tr><th>${t("类型","Type")}</th><th>${t("型号","Model")}</th><th>${t("规格","Specifications")}</th></tr></thead><tbody>${m.sensors.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2]||"")}</td></tr>`).join("")}</tbody></table>`:`<h3>${t("传感器","Sensors")}</h3><p>${esc(x.s)}</p>`}
      ${m.fmt?`<h3>${t("数据格式与工具","Formats and tools")}</h3><p>${esc(m.fmt)}</p>`:""}
      ${mt.apps?`<h3>${t("论文应用","Research applications")}</h3>${list(mt.apps)}`:""}
      ${m.findings?`<h3>${t("论文中的关键发现","Key findings")}</h3>${list(m.findings)}`:""}
      ${m.tips?`<h3>${t("使用注意","Usage notes")}</h3>${list(m.tips)}`:""}
      <h3>${t("链接","Links")}</h3>
      <div class="links"><a href="${x.url}" target="_blank" rel="noopener">${t("官方主页","Official website")}</a>${m.paper?`<a href="${m.paper}" target="_blank" rel="noopener">${t("论文","Paper")}</a>`:""}</div>
      ${m.cite?`<div class="cite">${esc(m.cite)}</div>`:""}
      <p class="fromsrc">${t("内容整理并转述自该数据集的论文与官方主页，具体参数以官方最新说明为准。","Based on the paper and project website. Check the latest official documentation for specifications.")}</p>
    </div>
  </div>
  <nav class="dsv-foot" aria-label="${t("切换数据集","Dataset navigation")}">
    <button type="button" data-step="-1" ${prev?"":"disabled"}><small>${t("上一个","Previous")}</small><b>← ${esc(prev||"")}</b></button>
    <button type="button" data-step="1" ${next?"":"disabled"}><small>${t("下一个","Next")}</small><b>${esc(next||"")} →</b></button>
  </nav>`;
  dsv.scrollTop=0;
  try{ history.replaceState(null,"","#ds="+encodeURIComponent(n)); }catch(e){}
}
function openDS(n, seq, label){
  if(!D.find(d=>d.n===n)) return;
  view.seq = (seq && seq.includes(n)) ? seq : [n];
  view.label = label;
  view.i = view.seq.indexOf(n);
  if(!dsv.classList.contains("open")) view.returnFocus = document.activeElement;
  dsv.classList.add("open"); document.body.classList.add("dsv-open");
  renderDS();
  document.getElementById("dsvClose").focus();
}
function stepDS(d){
  const j=view.i+d; if(j<0||j>=view.seq.length) return;
  view.i=j; renderDS();
}
function closeDS(){
  dsv.classList.remove("open"); document.body.classList.remove("dsv-open");
  try{ history.replaceState(null,"",location.pathname+location.search); }catch(e){}
  if(view.returnFocus?.isConnected) view.returnFocus.focus();
  else document.querySelector(".bar .language").focus({preventScroll:true});
}
document.getElementById("dsvClose").addEventListener("click",closeDS);
dsvContent.addEventListener("click",e=>{
  if(e.target.closest("[data-correct]")){ openFeedback(view.seq[view.i]); return; }
  const f=e.target.closest("[data-lb]"); if(f){ openLB(view.seq[view.i], +f.dataset.lb); return; }
  const b=e.target.closest("[data-step]"); if(b) stepDS(+b.dataset.step);
});
document.addEventListener("keydown",e=>{
  if(feedback.open) return;
  if(lb.classList.contains("open")){
    if(e.key==="ArrowRight"){e.preventDefault(); e.stopImmediatePropagation(); stepLB(1);}
    else if(e.key==="ArrowLeft"){e.preventDefault(); e.stopImmediatePropagation(); stepLB(-1);}
    else if(e.key==="Escape"){e.preventDefault(); e.stopImmediatePropagation(); closeLB();}
    else if(e.key==="Tab"){ const f=[...lb.querySelectorAll("button,a[href]")]; const first=f[0], last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault(); last.focus();} else if(!e.shiftKey&&document.activeElement===last){e.preventDefault(); first.focus();} }
    return;
  }
  if(!dsv.classList.contains("open")) return;
  if(e.key==="ArrowRight"||e.key==="PageDown"){e.preventDefault(); e.stopImmediatePropagation(); stepDS(1);}
  else if(e.key==="ArrowLeft"||e.key==="PageUp"){e.preventDefault(); e.stopImmediatePropagation(); stepDS(-1);}
  else if(e.key==="Escape"){e.preventDefault(); e.stopImmediatePropagation(); closeDS();}
  else if(e.key==="Tab"){ // keep focus inside the page view
    const f=[...dsv.querySelectorAll("button:not([disabled]),a[href]")]; if(!f.length) return;
    const first=f[0], last=f[f.length-1];
    if(e.shiftKey && document.activeElement===first){e.preventDefault(); last.focus();}
    else if(!e.shiftKey && document.activeElement===last){e.preventDefault(); first.focus();}
  }
},true);
/* framework-bundled data */
function renderFrameworks(){
  document.getElementById("fwList").innerHTML = FW.map(f=>`<article class="fw">
    <div><h3>${esc(f.n)}</h3><div class="org">${esc(f.org)}</div>${FWSTARS[f.n]?`<div class="fwstar">★ ${FWSTARS[f.n].toLocaleString("en")}</div>`:""}<span class="gtflag ${f.gt?"yes":""}">${f.gt?t("有真值","Ground truth"):t("无真值","No ground truth")}</span></div>
    <div>
      <div class="k">${t("附带数据","Included recordings")}</div><ul>${f.data.map(d=>`<li>${esc(d)}</li>`).join("")}</ul>
      <div class="k">${t("传感器","Sensors")}</div><div class="v">${esc(f.sensor)}</div>
    </div>
    <div>
      <div class="k">${t("最适合测试","Best for")}</div><div class="v">${esc(f.use)}</div>
      <div class="k">${t("注意","Notes")}</div><div class="v">${esc(f.note)}</div>
      <div style="margin-top:10px;display:flex;gap:16px;flex-wrap:wrap">${f.open?`<button class="linkbtn" style="margin:0" type="button" data-open="${esc(f.open)}">${t(`打开 ${esc(f.open)} 详细介绍`,`View ${esc(f.open)} details`)}</button>`:""}<a href="${f.url}" target="_blank" rel="noopener">${t("GitHub 仓库","GitHub repository")}</a></div>
    </div>
  </article>`).join("");
}
document.getElementById("fwList").addEventListener("click",e=>{ const o=e.target.closest("[data-open]"); if(o) openDS(o.dataset.open, [o.dataset.open], ()=>t("开源框架自带数据","Framework recordings")); });

function setLanguage(useEnglish){
  en=useEnglish;
  ({DIRS,SAT,SENS,PLATS,D,META,X,FIGS,FW}=en ? english : zh);
  document.documentElement.lang=t("zh-CN","en");
  for(const [el,cn] of staticText) el.textContent=t(cn,el.dataset.en);
  for(const [el,key,cn,eng] of attributes) el.setAttribute(key,t(cn,eng));
  document.querySelectorAll(".language").forEach(button=>{
    button.textContent=t("English","中文");
    button.lang=t("en","zh-CN");
  });
  renderDirections();
  renderFilters();
  updateSort();
  render();
  const updated=new Date(DATA.UPDATED+"-01T00:00:00Z");
  document.getElementById("updated").textContent=updated.toLocaleDateString(document.documentElement.lang,
    {year:"numeric",month:"long",timeZone:"UTC"});
  document.querySelector(".latest-label").textContent=latestLabel();
  renderTour();
  renderFrameworks();
  renderLightbox();
  if(dsv.classList.contains("open")){
    const scroll=dsv.scrollTop;
    renderDS();
    dsv.scrollTop=scroll;
  }
}

const langKey="slam-atlas-language";
let preferred;
try{ preferred=localStorage.getItem(langKey); }catch{}
const url=new URL(location.href);
setLanguage((url.searchParams.get("lang")||preferred)==="en");
document.querySelectorAll(".language").forEach(button=>button.addEventListener("click",()=>{
  const anchor=document.elementFromPoint(innerWidth/2,64)?.closest("tr.row, section.slide");
  const top=anchor?.getBoundingClientRect().top;
  setLanguage(!en);
  const lang=t("zh","en");
  try{ localStorage.setItem(langKey,lang); }catch{}
  const current=new URL(location.href);
  current.searchParams.set("lang",lang);
  try{ history.replaceState(null,"",current); }catch{}
  if(anchor){
    const target=anchor.dataset.n ? tbody.querySelector(`tr[data-n="${CSS.escape(anchor.dataset.n)}"]`) : anchor;
    if(target?.isConnected) window.scrollBy({top:target.getBoundingClientRect().top-top,behavior:"instant"});
  }
}));

(function(){
  const m=location.hash.match(/^#ds=(.+)$/);
  if(m){ const n=decodeURIComponent(m[1]); openDS(n, TOUR.includes(n)?TOUR:[n], TOUR.includes(n)?()=>t("代表数据集","Featured datasets"):""); }
})();

})().catch(err => {
  console.error(err);
  const box = document.createElement("div");
  box.setAttribute("role", "alert");
  box.style.cssText = "position:fixed;inset:auto 16px 16px 16px;z-index:9999;padding:14px 18px;background:#fff;border:2px solid #b3261e;font:15px/1.6 system-ui,sans-serif;color:#1d2733";
  box.textContent = location.protocol === "file:"
    ? "数据没有加载：直接双击打开时浏览器不允许读取 data/site.json。请在仓库目录运行 python scripts/build.py 后用 python -m http.server -d _site 预览，或打开 _site/standalone.html。"
    : "数据加载失败：" + err.message + "。请确认已运行 scripts/build.py 生成 data/site.json。";
  if(new URL(location.href).searchParams.get("lang")==="en" || document.documentElement.lang==="en"){
    box.textContent="Could not load the atlas. Run python scripts/build.py and serve _site over HTTP or open _site/standalone.html.";
  }
  document.body.appendChild(box);
});
