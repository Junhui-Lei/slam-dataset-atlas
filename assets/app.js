/* SLAM 数据集导览：页面逻辑。数据来自 data/site.json（由 scripts/build.py 从 data/ 下的 YAML 生成）。
   standalone.html 会把数据直接写进 window.ATLAS_DATA，因此离线双击也能打开。 */
(async () => {
const DATA = window.ATLAS_DATA || await fetch("data/site.json").then(r => {
  if (!r.ok) throw new Error("data/site.json " + r.status);
  return r.json();
});
const {DIRS, SAT, SENS, PLATS, D, META, FWSTARS, X, TOUR, FIGS, FW} = DATA;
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
dirList.innerHTML = DIRS.map(dr=>{
  const ds = D.filter(x=>x.d.includes(dr.id)).sort((a,b)=>b.sat-a.sat||b.y-a.y);
  return `<article class="dir">
    <div><h3>${dr.name}</h3><div class="en">${dr.en}</div></div>
    <div>
      <div class="k">核心问题</div><ul>${dr.q.map(q=>`<li>${q}</li>`).join("")}</ul>
      <div class="k">常用开源基线</div><div class="v">${dr.base}</div>
      <div class="k">评测指标</div><div class="v">${dr.met}</div>
    </div>
    <div>
      <div class="k">代表数据集</div>
      <div class="chips">${ds.map(x=>`<button type="button" class="chip" data-open="${esc(x.n)}" data-scope="${dr.id}" title="${SAT[x.sat]}，点击查看详细介绍">${dot(x.sat)}${esc(x.n)}</button>`).join("")}</div>
      <div class="starter"><b>可以先做的实验：</b>${dr.start}</div>
      <button class="linkbtn" type="button" data-dir="${dr.id}">在总览中查看这 ${ds.length} 个数据集</button>
    </div>
  </article>`;
}).join("");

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
mkBtns("fDir", DIRS.map(d=>[d.id,d.name]), v=>{state.dir = state.dir===v?null:v;});
mkBtns("fSen", SENS.map(s=>[s,s]), v=>{state.sens.has(v)?state.sens.delete(v):state.sens.add(v);});
mkBtns("fPlat", Object.entries(PLATS), v=>{state.plat = state.plat===v?null:v;});
mkBtns("fSat", [2,1,0].map(i=>[String(i),dot(i)+SAT[i]]), v=>{state.sat = state.sat===v?null:v;});

document.getElementById("q").addEventListener("input",e=>{state.q=e.target.value.trim().toLowerCase(); render();});
document.getElementById("reset").addEventListener("click",()=>{
  state.dir=null; state.sens.clear(); state.plat=null; state.sat=null; state.q="";
  document.getElementById("q").value=""; render();
});
const SORTLABEL={y:"年份 / 出处",cite:"被引次数",stars:"GitHub Star"};
document.querySelectorAll(".sortbtn").forEach(b=>b.addEventListener("click",()=>{
  const k=b.dataset.sort;
  if(state.sort===k) state.desc=!state.desc; else { state.sort=k; state.desc=true; }
  document.querySelectorAll(".sortbtn").forEach(x=>{ const kk=x.dataset.sort; x.textContent=SORTLABEL[kk]+(kk===state.sort?(state.desc?" ↓":" ↑"):""); x.setAttribute("aria-pressed", kk===state.sort); });
  render();
}));
dirList.addEventListener("click",e=>{
  const o = e.target.closest("[data-open]");
  if(o){
    const seq = D.filter(x=>x.d.includes(o.dataset.scope)).sort((a,b)=>b.sat-a.sat||b.y-a.y).map(x=>x.n);
    openDS(o.dataset.open, seq, dirName(o.dataset.scope)); return;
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
    (!state.q || (x.n+x.sc+x.s+x.why+x.p+((META[x.n]||{}).inst||"")).toLowerCase().includes(state.q))
  );
  const key = state.sort==="cite" ? (x=>citeNum(x.n)) : state.sort==="stars" ? (x=>starNum(x.n)) : (x=>x.y);
  rows.sort((a,b)=> (state.desc ? key(b)-key(a) : key(a)-key(b)) || a.n.localeCompare(b.n));
  lastRows = rows;
  document.getElementById("count").textContent = `显示 ${rows.length} / ${D.length}`;
  if(!rows.length){
    tbody.innerHTML = `<tr><td colspan="8" class="empty">没有同时满足这些条件的数据集。试着去掉一个传感器条件，或点“清除筛选”。</td></tr>`;
    return;
  }
  tbody.innerHTML = rows.map(x=>{
    const id = "d-"+x.n.replace(/[^A-Za-z0-9]/g,"");
    const open = state.open.has(x.n);
    return `<tr class="row" tabindex="0" data-n="${esc(x.n)}" aria-expanded="${open}" aria-controls="${id}">
      <td class="name">${esc(x.n)}${META[x.n]?`<small class="inst">${esc(META[x.n].inst)}</small>`:""}</td>
      <td class="yr">${x.y}<small>${esc(x.v)}</small></td>
      <td>${esc(x.p)}</td>
      <td class="sen">${esc(x.s)}</td>
      <td class="gtc">${esc(x.gt)}</td>
      <td class="num">${META[x.n]&&META[x.n].cite!==undefined?esc(META[x.n].cite):"—"}</td>
      <td class="num">${META[x.n]&&META[x.n].stars?fmtNum(META[x.n].stars):"—"}</td>
      <td class="satl">${dot(x.sat)}${SAT[x.sat]}</td>
    </tr>` + (open ? `<tr class="detail" id="${id}"><td colspan="8"><div class="detail-grid">
      <div><div class="k">适合做什么</div>${esc(x.why)}</div>
      <div><div class="k">场景</div>${esc(x.sc)}
        <div class="k" style="margin-top:10px">所属方向</div>${x.d.map(dirName).join("、")}
        <div style="margin-top:12px;display:flex;gap:16px;flex-wrap:wrap;align-items:center"><button class="btn solid" type="button" data-open="${esc(x.n)}">打开详细介绍</button><a href="${x.url}" target="_blank" rel="noopener">官方主页</a></div></div>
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
  if(o){ openDS(o.dataset.open, lastRows.map(x=>x.n), "当前筛选结果"); return; }
  if(e.target.closest("a")) return;
  const tr=e.target.closest("tr.row"); if(tr) toggleRow(tr);
});
tbody.addEventListener("keydown",e=>{
  const tr=e.target.closest("tr.row");
  if(tr && (e.key==="Enter"||e.key===" ")){e.preventDefault(); toggleRow(tr);}
});
render();

/* timeline */
const years = [...new Set(D.map(x=>x.y))].sort((a,b)=>a-b);
document.getElementById("tl").innerHTML = years.map(y=>`<div class="yr"><div class="y">${y}</div>${
  D.filter(x=>x.y===y).map(x=>`<button type="button" class="ds" data-open="${esc(x.n)}">${dot(x.sat)}<span>${esc(x.n)}</span></button>`).join("")}</div>`).join("");
document.getElementById("tl").addEventListener("click",e=>{
  const o=e.target.closest("[data-open]"); if(!o) return;
  const seq=[...D].sort((a,b)=>a.y-b.y||a.n.localeCompare(b.n)).map(x=>x.n);
  openDS(o.dataset.open, seq, "按年份");
});

/* hero path length */
const gtPath = document.getElementById("gtPath");
gtPath.style.setProperty("--len", Math.ceil(gtPath.getTotalLength()));

/* 数据集专页内容：整理自各数据集论文与官方主页，均为转述 */



/* 图片均直接引用论文 HTML 版或官方主页 / GitHub 的原图地址，版权归原作者 */

/* tour list */
const tourList = document.getElementById("tourList");
tourList.innerHTML = TOUR.map((n,i)=>{
  const x=D.find(d=>d.n===n);
  const f=FIGS[n]&&FIGS[n].figs[0];
  return `<li><button type="button" data-i="${i}" class="${f?"hasthumb":""}"><span class="tn">${esc(n)}</span>${f?`<img class="thumb" src="${f[0]}" alt="" loading="lazy" referrerpolicy="no-referrer">`:""}<span class="tt">${x.d.map(dirName).join("、")}：${esc(X[n].tag)}${META[n]?`<br>${esc(META[n].inst.split("、")[0])}　被引 ${esc(META[n].cite)}${META[n].stars?`　★ ${fmtNum(META[n].stars)}`:""}`:""}</span></button></li>`;
}).join("");
tourList.addEventListener("click",e=>{
  const b=e.target.closest("[data-i]"); if(b) openDS(TOUR[+b.dataset.i], TOUR, "代表数据集");
});
const NEW26 = D.filter(x=>x.y===2026).map(x=>x.n);
const new26 = document.getElementById("new26");
new26.innerHTML = NEW26.map(n=>`<button type="button" class="chip" data-open="${esc(n)}">${dot(D.find(d=>d.n===n).sat)}${esc(n)}</button>`).join("");
new26.addEventListener("click",e=>{ const o=e.target.closest("[data-open]"); if(o) openDS(o.dataset.open, NEW26, "2026 年新数据集"); });
document.getElementById("tourStart").addEventListener("click",()=>openDS(TOUR[0], TOUR, "代表数据集"));

/* dataset page */
const dsv=document.getElementById("dsv"), dsvContent=document.getElementById("dsvContent");
let view={seq:[],label:"",i:0,returnFocus:null};
function list(arr){ return `<ul>${arr.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`; }
function figsHTML(n,x){
  const f=FIGS[n];
  if(!f) return `<div class="nofig">暂未收录这个数据集的图片，可在 <a href="${x.url}" target="_blank" rel="noopener">官方主页</a> 查看。</div>`;
  const one=(g,i,cls)=>`<figure class="${cls}"><button type="button" class="fig" data-lb="${i}" aria-label="放大查看：${esc(g[1])}"><img src="${g[0]}" alt="${esc(g[1])}" loading="lazy" referrerpolicy="no-referrer" data-page="${f.page}"></button><figcaption>${esc(g[1])}<span class="src">图源：${esc(g[2])}</span></figcaption></figure>`;
  const [hd,...rest]=f.figs;
  return `<section class="gal" aria-label="图片">${one(hd,0,"gal-hero")}${rest.length?`<div class="gal-grid">${rest.map((g,i)=>one(g,i+1,"")).join("")}</div>`:""}</section>`;
}
const lb=document.createElement("div");
lb.className="lb"; lb.setAttribute("role","dialog"); lb.setAttribute("aria-modal","true"); lb.setAttribute("aria-label","图片放大查看");
lb.innerHTML=`<div class="lbbar"><span id="lbCount"></span><button type="button" data-lbstep="-1">上一张</button><button type="button" data-lbstep="1">下一张</button><button type="button" id="lbClose">关闭</button></div><img id="lbImg" alt="" referrerpolicy="no-referrer"><div class="cap" id="lbCap"></div>`;
document.body.appendChild(lb);
let lbState={n:null,i:0};
function showLB(){
  const f=FIGS[lbState.n], g=f.figs[lbState.i];
  document.getElementById("lbImg").src=g[0];
  document.getElementById("lbImg").alt=g[1];
  document.getElementById("lbCap").innerHTML=`${esc(g[1])}　图源：${esc(g[2])}，<a href="${f.page}" target="_blank" rel="noopener">打开来源页面</a>`;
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
  const t=e.target;
  if(!(t instanceof HTMLImageElement)) return;
  if(t.classList.contains("thumb")){ t.remove(); return; }
  const btn=t.closest("button.fig"); if(!btn) return;
  const d=document.createElement("div"); d.className="figfail";
  d.innerHTML=`<span>图片未能加载（需要联网，或来源网站限制外链）</span><a href="${t.dataset.page}" target="_blank" rel="noopener">在来源页面查看</a>`;
  btn.replaceWith(d);
},true);
function renderDS(){
  const n=view.seq[view.i], x=D.find(d=>d.n===n), m=X[n]||{};
  const mt=META[n]||{};
  const prev=view.seq[view.i-1], next=view.seq[view.i+1];
  document.getElementById("dsvCrumb").textContent = view.label;
  document.getElementById("dsvSeq").textContent = view.seq.length>1 ? `${view.i+1} / ${view.seq.length}` : "";
  dsvContent.innerHTML = `
  <header class="dsv-head">
    <h2 id="dsvTitle">${esc(n)}</h2>
    ${m.tag?`<div class="tag">${esc(m.tag)}</div>`:""}
    <div class="dsv-meta">
      <span><b>发表</b>${x.y}，${esc(x.v)}</span>
      <span><b>平台</b>${esc(x.p)}</span>
      <span><b>研究方向</b>${x.d.map(dirName).join("、")}</span>
      <span><b>饱和度</b>${dot(x.sat)}${SAT[x.sat]}</span>
    </div>
    ${mt.inst?`<div class="dsv-meta dsv-impact">
      <span class="wide"><b>制作单位</b>${esc(mt.inst)}</span>
      ${mt.cite!==undefined?`<span><b>被引次数</b><em class="bignum">${esc(mt.cite)}</em>${mt.citeNote?`<i class="note">${esc(mt.citeNote)}</i>`:""}</span>`:""}
      ${mt.stars?`<span><b>GitHub Star</b><em class="bignum">${mt.stars.toLocaleString("en")}</em><a class="note" href="https://github.com/${mt.repo}" target="_blank" rel="noopener">${esc(mt.repo)}</a></span>`:""}
    </div>`:""}
  </header>
  ${figsHTML(n,x)}
  <div class="dsv-body">
    <div>
      <h3>为什么做这个数据集</h3><p>${esc(m.mot||x.why)}</p>
      ${m.rig?`<h3>采集平台</h3><p>${esc(m.rig)}</p>`:""}
      <h3>场景与规模</h3>
      <p>${esc(m.scenes||x.sc)}</p>
      ${m.scale?`<dl class="kv">${m.scale.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`:""}
      <h3>真值怎么来的</h3>
      ${m.gt?`<table class="spec"><thead><tr><th>来源</th><th>精度与说明</th></tr></thead><tbody>${m.gt.map(([a,b])=>`<tr><td style="white-space:normal;color:var(--ink)">${esc(a)}</td><td style="font-weight:400">${esc(b)}</td></tr>`).join("")}</tbody></table>`:`<p>${esc(x.gt)}</p>`}
      ${m.metric?`<div class="callout metric"><b>评测方式：</b>${esc(m.metric)}</div>`:""}
      ${m.try?`<h3>建议先跑</h3><div class="callout">${esc(m.try)}</div>`:""}
    </div>
    <div>
      ${m.sensors?`<h3>传感器配置</h3><table class="spec"><thead><tr><th>类型</th><th>型号</th><th>规格</th></tr></thead><tbody>${m.sensors.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2]||"")}</td></tr>`).join("")}</tbody></table>`:`<h3>传感器</h3><p>${esc(x.s)}</p>`}
      ${m.fmt?`<h3>数据格式与工具</h3><p>${esc(m.fmt)}</p>`:""}
      ${mt.apps?`<h3>论文应用</h3>${list(mt.apps)}`:""}
      ${m.findings?`<h3>论文中的关键发现</h3>${list(m.findings)}`:""}
      ${m.tips?`<h3>使用注意</h3>${list(m.tips)}`:""}
      <h3>链接</h3>
      <div class="links"><a href="${x.url}" target="_blank" rel="noopener">官方主页</a>${m.paper?`<a href="${m.paper}" target="_blank" rel="noopener">论文</a>`:""}</div>
      ${m.cite?`<div class="cite">${esc(m.cite)}</div>`:""}
      <p class="fromsrc">内容整理并转述自该数据集的论文与官方主页，具体参数以官方最新说明为准。</p>
    </div>
  </div>
  <nav class="dsv-foot" aria-label="切换数据集">
    <button type="button" data-step="-1" ${prev?"":"disabled"}><small>上一个</small><b>← ${esc(prev||"")}</b></button>
    <button type="button" data-step="1" ${next?"":"disabled"}><small>下一个</small><b>${esc(next||"")} →</b></button>
  </nav>`;
  dsv.scrollTop=0;
  try{ history.replaceState(null,"","#ds="+encodeURIComponent(n)); }catch(e){}
}
function openDS(n, seq, label){
  if(!D.find(d=>d.n===n)) return;
  view.seq = (seq && seq.includes(n)) ? seq : [n];
  view.label = label || "";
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
  if(view.returnFocus && document.contains(view.returnFocus)) view.returnFocus.focus();
}
document.getElementById("dsvClose").addEventListener("click",closeDS);
dsvContent.addEventListener("click",e=>{
  const f=e.target.closest("[data-lb]"); if(f){ openLB(view.seq[view.i], +f.dataset.lb); return; }
  const b=e.target.closest("[data-step]"); if(b) stepDS(+b.dataset.step);
});
document.addEventListener("keydown",e=>{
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
(function(){
  const m=location.hash.match(/^#ds=(.+)$/);
  if(m){ const n=decodeURIComponent(m[1]); openDS(n, TOUR.includes(n)?TOUR:[n], TOUR.includes(n)?"代表数据集":""); }
})();

/* framework-bundled data */
document.getElementById("fwList").innerHTML = FW.map(f=>`<article class="fw">
  <div><h3>${esc(f.n)}</h3><div class="org">${esc(f.org)}</div>${FWSTARS[f.n]?`<div class="fwstar">★ ${FWSTARS[f.n].toLocaleString("en")}</div>`:""}<span class="gtflag ${f.gt?"yes":""}">${f.gt?"有真值":"无真值"}</span></div>
  <div>
    <div class="k">附带数据</div><ul>${f.data.map(d=>`<li>${esc(d)}</li>`).join("")}</ul>
    <div class="k">传感器</div><div class="v">${esc(f.sensor)}</div>
  </div>
  <div>
    <div class="k">最适合测试</div><div class="v">${esc(f.use)}</div>
    <div class="k">注意</div><div class="v">${esc(f.note)}</div>
    <div style="margin-top:10px;display:flex;gap:16px;flex-wrap:wrap">${f.open?`<button class="linkbtn" style="margin:0" type="button" data-open="${esc(f.open)}">打开 ${esc(f.open)} 详细介绍</button>`:""}<a href="${f.url}" target="_blank" rel="noopener">GitHub 仓库</a></div>
  </div>
</article>`).join("");
document.getElementById("fwList").addEventListener("click",e=>{ const o=e.target.closest("[data-open]"); if(o) openDS(o.dataset.open, [o.dataset.open], "开源框架自带数据"); });

})().catch(err => {
  console.error(err);
  const box = document.createElement("div");
  box.setAttribute("role", "alert");
  box.style.cssText = "position:fixed;inset:auto 16px 16px 16px;z-index:9999;padding:14px 18px;background:#fff;border:2px solid #b3261e;font:15px/1.6 system-ui,sans-serif;color:#1d2733";
  box.textContent = location.protocol === "file:"
    ? "数据没有加载：直接双击打开时浏览器不允许读取 data/site.json。请在仓库目录运行 python scripts/build.py 后用 python -m http.server -d _site 预览，或打开 _site/standalone.html。"
    : "数据加载失败：" + err.message + "。请确认已运行 scripts/build.py 生成 data/site.json。";
  document.body.appendChild(box);
});
