/* Strata: shared pieces — header, rock texture, ferns, photo cards and the time scrubber. */
(function(){
const S = window.STRATA = {};

/* ---------- geologic periods (International Chronostratigraphic Chart, official colors) ---------- */
S.PERIODS = [
  { name: "Cryogenian",    a: 720,   b: 635,   c: "#FECC5C", era: "Neoproterozoic" },
  { name: "Ediacaran",     a: 635,   b: 538.8, c: "#FED96A", era: "Neoproterozoic" },
  { name: "Cambrian",      a: 538.8, b: 485.4, c: "#7FA056", era: "Paleozoic" },
  { name: "Ordovician",    a: 485.4, b: 443.8, c: "#009270", era: "Paleozoic" },
  { name: "Silurian",      a: 443.8, b: 419.2, c: "#B3E1B6", era: "Paleozoic" },
  { name: "Devonian",      a: 419.2, b: 358.9, c: "#CB8C37", era: "Paleozoic" },
  { name: "Carboniferous", a: 358.9, b: 298.9, c: "#67A599", era: "Paleozoic" },
  { name: "Permian",       a: 298.9, b: 251.9, c: "#F04028", era: "Paleozoic" },
  { name: "Triassic",      a: 251.9, b: 201.4, c: "#812B92", era: "Mesozoic" },
  { name: "Jurassic",      a: 201.4, b: 145,   c: "#34B2C9", era: "Mesozoic" },
  { name: "Cretaceous",    a: 145,   b: 66,    c: "#7FC64E", era: "Mesozoic" },
  { name: "Paleogene",     a: 66,    b: 23.03, c: "#FD9A52", era: "Cenozoic" },
  { name: "Neogene",       a: 23.03, b: 2.58,  c: "#FFE619", era: "Cenozoic" },
  { name: "Quaternary",    a: 2.58,  b: 0,     c: "#F9F97F", era: "Cenozoic" }
];
S.periodAt = ma => S.PERIODS.find(p => ma <= p.a && ma >= p.b) || S.PERIODS[0];
/* Cenozoic epochs (for zoomed-in timelines) */
S.EPOCHS = [
  { name: "Paleocene", a: 66, b: 56, c: "#FDA75F" }, { name: "Eocene", a: 56, b: 33.9, c: "#FDB46C" }, { name: "Oligocene", a: 33.9, b: 23.03, c: "#FEC07A" },
  { name: "Miocene", a: 23.03, b: 5.333, c: "#FFFF00" }, { name: "Pliocene", a: 5.333, b: 2.58, c: "#FFFF99" }, { name: "Pleistocene", a: 2.58, b: 0.0117, c: "#FFF2AE" }, { name: "Holocene", a: 0.0117, b: 0, c: "#FEF2E0" }
];
S.epochAt = ma => S.EPOCHS.find(p => ma <= p.a && ma >= p.b);

S.fmtMa = ma => {
  if (ma <= 0.00002) return "Today";
  if (ma < 0.01) return `${(Math.round(ma * 1e5) * 10).toLocaleString()} years ago`;
  if (ma < 1) return `${Math.round(ma * 1000).toLocaleString()},000 years ago`;
  if (ma < 10) return `${(Math.round(ma * 10) / 10).toLocaleString()} million years ago`;
  return `${Math.round(ma).toLocaleString()} million years ago`;
};
S.fmtShort = ma => ma <= 0.00002 ? "Today" : ma < 0.01 ? `${(Math.round(ma * 1e5) * 10).toLocaleString()} yrs` : ma < 1 ? `${Math.round(ma * 1000).toLocaleString()} ka` : ma < 10 ? `${Math.round(ma * 10) / 10} Ma` : `${Math.round(ma)} Ma`;
S.fmtAxis = ma => ma <= 1e-9 ? "Today" : ma < 0.01 ? `${Math.round(ma * 1e6).toLocaleString()} yrs` : ma < 1 ? `${+(ma * 1000).toFixed(1)}k yrs` : `${+ma.toFixed(2)} Ma`;
S.esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- rock texture ---------- */
const rock = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .55  0 0 0 0 .47  0 0 0 0 .38  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`)}")`;
document.documentElement.style.setProperty("--rock", rock);

/* ---------- ammonite logo: a logarithmic spiral with ribs ---------- */
S.ammonite = (size = 40) => {
  const cx = 20, cy = 20; let d = "", ribs = "";
  const r = th => 1.15 * Math.exp(0.18 * th);
  for (let th = 0; th <= 6 * Math.PI; th += 0.12){ const x = cx + r(th) * Math.cos(th), y = cy + r(th) * Math.sin(th); d += (d ? "L" : "M") + x.toFixed(2) + "," + y.toFixed(2); }
  for (let th = 2 * Math.PI; th <= 6 * Math.PI; th += 0.42){
    const r1 = r(th - 2 * Math.PI), r2 = r(th);
    ribs += `M${(cx + r1 * Math.cos(th)).toFixed(2)},${(cy + r1 * Math.sin(th)).toFixed(2)}L${(cx + r2 * Math.cos(th)).toFixed(2)},${(cy + r2 * Math.sin(th)).toFixed(2)}`;
  }
  return `<svg viewBox="0 0 40 40" width="${size}" height="${size}" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#2b241c" stroke="#4d4034"/><path d="${ribs}" stroke="#cdbd9c" stroke-width=".9" fill="none" opacity=".7"/><path d="${d}" stroke="#efe2c4" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;
};

/* ---------- procedural fern (a fractal frond) ---------- */
S.fern = (w = 220, h = 260, seed = 1, color = "#4f6e3a") => {
  let rnd = seed; const rand = () => (rnd = (rnd * 9301 + 49297) % 233280) / 233280;
  let out = "";
  function frond(x, y, len, ang, depth, width){
    const steps = 14; let px = x, py = y;
    const curl = (rand() - .5) * .06 + .045;
    let a = ang;
    const spine = [[x, y]];
    for (let i = 0; i < steps; i++){
      a += curl; const seg = len / steps;
      const nx = px + Math.cos(a) * seg, ny = py + Math.sin(a) * seg;
      spine.push([nx, ny]);
      const left = len * .42 * (1 - i / steps), t = 1 - i / steps;
      if (depth > 0 && left > 6){
        frond(nx, ny, left, a - 1.05, depth - 1, width * .6);
        frond(nx, ny, left, a + 1.05, depth - 1, width * .6);
      } else if (depth === 0){
        // leaflet
        const ll = len * .32 * t + 2;
        for (const s of [-1, 1]){ const la = a + s * 1.1; out += `<path d="M${nx.toFixed(1)},${ny.toFixed(1)}q${(Math.cos(la - s * .4) * ll * .6).toFixed(1)},${(Math.sin(la - s * .4) * ll * .6).toFixed(1)} ${(Math.cos(la) * ll).toFixed(1)},${(Math.sin(la) * ll).toFixed(1)}" stroke="${color}" stroke-width="${(1.6 * t + .6).toFixed(2)}" fill="none" stroke-linecap="round"/>`; }
      }
      px = nx; py = ny;
    }
    out = `<path d="M${spine.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join("L")}" stroke="${color}" stroke-width="${width.toFixed(2)}" fill="none" stroke-linecap="round"/>` + out;
  }
  frond(w * .2, h, h * .95, -1.35, 1, 2.2);
  frond(w * .15, h, h * .7, -1.0, 1, 1.8);
  frond(w * .25, h, h * .6, -1.75, 1, 1.6);
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${out}</svg>`;
};

/* ---------- header ---------- */
S.header = (current) => {
  const pages = [["index.html", "Deep Time", "time"], ["morph.html", "Morphs", "morph"], ["tree.html", "Tree of Life", "tree"], ["compare.html", "Then & Now", "compare"]];
  const h = document.createElement("header");
  h.className = "top";
  h.innerHTML = `<div class="fern-deco" style="right:-30px;top:-40px;transform:scaleX(-1) rotate(10deg)">${S.fern(200, 230, 7, "#3f5a2e")}</div>
    <div class="wrap"><a class="brand" href="index.html">${S.ammonite(42)}<span><b>Strata</b><i>Scrub through the history of life</i></span></a>
    <nav class="nav" aria-label="Sections">${pages.map(([u, l, k]) => `<a href="${u}"${k === current ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav></div>
    <div class="strata-bar" aria-hidden="true">${S.PERIODS.slice(2).map(p => `<span style="background:${p.c};opacity:.75"></span>`).join("")}</div>`;
  document.body.prepend(h);
};

/* ---------- photo card (with a small gallery when there are extra photos) ---------- */
S.photosFor = (key, preferSide) => {
  const list = [];
  const main = (window.PHOTOS || {})[key];
  if (main) list.push(main);
  for (const g of ((window.GALLERY || {})[key] || [])) list.push(g);
  if (preferSide) list.sort((a, b) => (b.side ? 1 : 0) - (a.side ? 1 : 0));
  return list;
};
const imgTag = (ph, alt) => `<img src="${ph.src}" alt="${S.esc(alt)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.replaceWith(Object.assign(document.createElement('a'),{className:'nophoto',href:'${ph.page}',target:'_blank',rel:'noopener',textContent:'Photo didn’t load here. View it on Wikimedia Commons ↗'}))">`;
const capHTML = ph => `${S.esc(ph.desc || "")}<div class="credit">Photo: ${ph.by ? S.esc(ph.by) + ", " : ""}<a href="${ph.page}" target="_blank" rel="noopener">${S.esc(ph.lic)}</a> · Wikimedia Commons</div>`;
S.photoCard = (key, label, opts) => {
  const list = S.photosFor(key, opts && opts.preferSide);
  if (!list.length) return `<figure class="photo"><div class="img" style="display:grid;place-items:center;color:var(--muted);font-size:13px;padding:20px;text-align:center">No free-to-use photo found for this one yet.</div></figure>`;
  const ph = list[0];
  const thumbs = list.length > 1 ? `<div class="thumbs">${list.map((p, i) => `<button class="thumb${i ? "" : " on"}" data-i="${i}" aria-label="Photo ${i + 1}${p.side ? ", side view" : ""}" style="background-image:url('${p.src}')">${p.side ? "<i>side</i>" : ""}</button>`).join("")}</div>` : "";
  return `<figure class="photo" data-key="${key}" data-side="${opts && opts.preferSide ? 1 : 0}"><div class="img">${imgTag(ph, ph.desc || label || "")}<span class="tag">${ph.side ? "Real fossil · side view" : "Real fossil"}</span></div>
    ${thumbs}<figcaption>${capHTML(ph)}</figcaption></figure>`;
};
document.addEventListener("click", e => {
  const t = e.target.closest(".photo .thumb"); if (!t) return;
  const fig = t.closest(".photo"), list = S.photosFor(fig.dataset.key, fig.dataset.side === "1"), ph = list[+t.dataset.i];
  fig.querySelector(".img").innerHTML = imgTag(ph, ph.desc || "") + `<span class="tag">${ph.side ? "Real fossil · side view" : "Real fossil"}</span>`;
  fig.querySelector("figcaption").innerHTML = capHTML(ph);
  fig.querySelectorAll(".thumb").forEach(b => b.classList.toggle("on", b === t));
});

/* ---------- the scrubber ----------
   opts: { domain:[from,to] (from = left), value, bands:[{a,b,c,label}], ticks:[{v,c,label,big}], label(v)->html,
           onChange(v), speed (units per second at 1x), step (arrow key step), snap:[values] } */
S.Scrubber = function(opts){
  const root = document.createElement("div");
  root.className = "scrub";
  const zooms = opts.zooms || [];
  root.innerHTML = `<div class="scrub-in"><button class="play" aria-label="Play"><svg viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z" fill="currentColor"/></svg></button>
    <div class="track-wrap">
    ${zooms.length ? `<div class="zoombar"><span class="zl">Zoom</span><div class="zchips">${zooms.map((z, i) => `<button class="zc" data-i="${i}" aria-pressed="${i === 0}">${S.esc(z.label)}</button>`).join("")}</div>
      <form class="jump" autocomplete="off"><label class="zl" for="jumpN">Go to</label><input id="jumpN" type="text" inputmode="decimal" placeholder="e.g. 20,000" aria-describedby="jumpMsg"><select id="jumpU" aria-label="Unit"><option value="1e-6" selected>years ago</option><option value="1e-3">thousand years ago</option><option value="1">million years ago</option></select><button class="zc go" type="submit">Go</button><span class="jmsg" id="jumpMsg" role="status"></span></form></div>` : ""}
    <svg class="track" tabindex="0" role="slider" aria-label="${S.esc(opts.aria || "Timeline")}"></svg>
    <div class="scrub-meta"><span class="scrub-now"></span><span class="scrub-hint">Drag, scroll or use ← → to travel through time</span><button class="speed">Speed: 1×</button></div></div></div>`;
  document.body.appendChild(root);
  if (zooms.length) document.body.classList.add("has-zoom");
  const svg = root.querySelector(".track"), now = root.querySelector(".scrub-now"), play = root.querySelector(".play"), spd = root.querySelector(".speed");
  let W = 800, H = 74, v = opts.value, playing = false, speed = 1, last = null;
  const full = opts.domain.slice();
  let [d0, d1] = opts.domain;
  const val = f => typeof f === "function" ? f([d0, d1]) : (f || []);
  const lo = () => Math.min(d0, d1), hi = () => Math.max(d0, d1);
  const x = t => 10 + (t - d0) / (d1 - d0) * (W - 20);
  const inv = px => d0 + (px - 10) / (W - 20) * (d1 - d0);
  const clamp = t => Math.min(Math.max(t, lo()), hi());
  const cl = t => Math.min(Math.max(t, lo()), hi());
  function draw(){
    W = svg.clientWidth || 800; H = svg.clientHeight || 74;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    let s = "";
    for (const b of val(opts.bands)){
      if (Math.max(b.a, b.b) < lo() || Math.min(b.a, b.b) > hi()) continue;
      const xa = x(cl(b.a)), xb = x(cl(b.b)), w = Math.abs(xb - xa);
      s += `<rect x="${Math.min(xa, xb)}" y="26" width="${Math.max(.5, w - 1)}" height="16" rx="3" fill="${b.c}" opacity=".85"><title>${S.esc(b.title || b.label || "")}</title></rect>`;
      if (b.label && w > (b.label.length * 6.2 + 8)) s += `<text x="${(xa + xb) / 2}" y="38" text-anchor="middle" style="fill:#14100c;font-weight:600;font-size:10px">${S.esc(b.label)}</text>`;
      else if (b.short && w > 12) s += `<text x="${(xa + xb) / 2}" y="38" text-anchor="middle" style="fill:#14100c;font-weight:700;font-size:10px">${S.esc(b.short)}</text>`;
    }
    for (const m of val(opts.marks)){
      if (Math.max(m.a, m.b) < lo() || Math.min(m.a, m.b) > hi()) continue;
      const xa = x(cl(m.a)), xb = x(cl(m.b)); s += `<rect x="${Math.min(xa, xb)}" y="19" width="${Math.max(3, Math.abs(xb - xa))}" height="5" rx="2.5" fill="${m.c}"><title>${S.esc(m.title || "")}</title></rect>`;
    }
    for (const t of val(opts.ticks)){
      if (t.v < lo() || t.v > hi()) continue;
      const xt = x(t.v);
      s += `<rect x="${xt - 1}" y="${t.big ? 6 : 12}" width="2" height="${t.big ? 18 : 12}" rx="1" fill="${t.c || "#cdbd9c"}"><title>${S.esc(t.label || "")}</title></rect>`;
      if (t.big && t.dot) s += `<circle cx="${xt}" cy="6" r="3.5" fill="${t.c}"/>`;
    }
    // axis labels: drop any that would collide with the previous one (always keep the ends)
    const ax = val(opts.axis).filter(a => a.v >= lo() - 1e-9 && a.v <= hi() + 1e-9);
    let lastR = -1e9;
    ax.forEach((a, i) => {
      const w = a.label.length * 6.2 + 10, xc = x(a.v), end = i === ax.length - 1;
      const l = i === 0 ? xc : end ? xc - w : xc - w / 2;
      if (!end && l < lastR) return;
      if (end && l < lastR){ s = s.replace(/<text data-ax="last"[^>]*>[^<]*<\/text>$/, ""); }
      lastR = l + w;
      s += `<text data-ax="${end ? "end" : "last"}" x="${xc}" y="${H - 8}" text-anchor="${i === 0 ? "start" : end ? "end" : "middle"}" style="${a.strong ? "font-weight:600" : ""}">${S.esc(a.label)}</text>`;
    });
    s += `<g class="h"><rect x="-1.5" y="2" width="3" height="46" rx="1.5" fill="#efe2c4"/><circle cy="34" r="9" fill="#14100c" stroke="#efe2c4" stroke-width="2.5"/><circle cy="34" r="3" fill="#93b36b"/></g>`;
    svg.innerHTML = s;
    handle();
  }
  function handle(){
    const g = svg.querySelector("g.h"); if (g) g.setAttribute("transform", `translate(${x(v)},0)`);
    const lab = opts.label ? opts.label(v) : String(v);
    if (now._t !== lab){ now._t = lab; now.innerHTML = lab; }
    svg.setAttribute("aria-valuetext", now.textContent);
  }
  function set(t, quiet){ v = clamp(t); handle(); if (!quiet && opts.onChange) opts.onChange(v); }
  function setDomain(dom, keep){
    [d0, d1] = dom;
    root.querySelectorAll(".zc[data-i]").forEach(b => b.setAttribute("aria-pressed", zooms[+b.dataset.i] && zooms[+b.dataset.i].domain[0] === d0 && zooms[+b.dataset.i].domain[1] === d1));
    draw();
    if (opts.onDomain) opts.onDomain([d0, d1]);
    if (!keep || v < lo() || v > hi()) set(clamp(v));
  }
  function stop(){ playing = false; play.innerHTML = `<svg viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z" fill="currentColor"/></svg>`; play.setAttribute("aria-label", "Play"); }
  play.addEventListener("click", () => {
    if (playing) return stop();
    if (Math.abs(v - d1) < Math.abs(d1 - d0) * .002) set(d0);
    playing = true; last = null;
    play.innerHTML = `<svg viewBox="0 0 16 16"><rect x="3" y="2" width="3.5" height="12" fill="currentColor"/><rect x="9.5" y="2" width="3.5" height="12" fill="currentColor"/></svg>`; play.setAttribute("aria-label", "Pause");
    requestAnimationFrame(tick);
  });
  function tick(ts){
    if (!playing) return;
    if (last != null){
      const dt = Math.min(.05, (ts - last) / 1000);
      const dir = Math.sign(d1 - d0);
      const sp = typeof opts.speed === "function" ? opts.speed(v, Math.abs(d1 - d0)) : opts.speed;
      set(v + dir * sp * speed * dt);
      if (Math.abs(v - d1) < 1e-12 || (dir > 0 ? v >= d1 : v <= d1)){ stop(); return; }
    }
    last = ts; requestAnimationFrame(tick);
  }
  const SP = [1, 2, 4, .5];
  spd.addEventListener("click", () => { speed = SP[(SP.indexOf(speed) + 1) % SP.length]; spd.textContent = `Speed: ${speed}×`; });
  let drag = false;
  const at = e => { const r = svg.getBoundingClientRect(); return inv((e.clientX - r.left) * W / r.width); };
  svg.addEventListener("pointerdown", e => { drag = true; svg.setPointerCapture(e.pointerId); stop(); set(at(e)); });
  svg.addEventListener("pointermove", e => { if (drag) set(at(e)); });
  svg.addEventListener("pointerup", () => { drag = false; if (opts.onRelease) opts.onRelease(v); });
  svg.addEventListener("wheel", e => { e.preventDefault(); stop(); const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; set(v + d * (d1 - d0) / 4000); }, { passive: false });
  svg.addEventListener("keydown", e => {
    const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key];
    if (k){ e.preventDefault(); stop(); set(opts.keyStep ? opts.keyStep(v, k, Math.abs(d1 - d0)) : v + k * (opts.step || 1) * Math.sign(d1 - d0)); }
    if (e.key === "Home"){ e.preventDefault(); set(d0); } if (e.key === "End"){ e.preventDefault(); set(d1); }
  });
  // zoom chips and the "go to" box
  root.querySelectorAll(".zc[data-i]").forEach(b => b.addEventListener("click", () => { stop(); const z = zooms[+b.dataset.i]; setDomain(z.domain.slice(), true); if (v < lo() || v > hi()) set(z.start != null ? z.start : z.domain[0]); }));
  const form = root.querySelector(".jump");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault(); stop();
    const inp = root.querySelector("#jumpN"), msg = root.querySelector("#jumpMsg");
    const raw = inp.value.trim().toLowerCase().replace(/[, _]/g, "");
    let u = parseFloat(root.querySelector("#jumpU").value);
    // accept shorthand like 20k or 1.5m
    let num = raw; if (/k$/.test(num)){ num = num.slice(0, -1); u = 1e-3; } else if (/m$/.test(num)){ num = num.slice(0, -1); u = 1; }
    const n = parseFloat(num);
    if (!raw || !isFinite(n) || n < 0){
      inp.classList.add("bad"); msg.textContent = raw ? "That isn't a number. Try something like 20,000." : "Type how long ago first, e.g. 20,000.";
      inp.focus(); setTimeout(() => { inp.classList.remove("bad"); msg.textContent = ""; }, 3500); return;
    }
    const maxT = Math.max(full[0], full[1]);
    msg.textContent = n * u > maxT ? `This timeline goes back ${maxT} million years, so it stopped there.` : "";
    if (msg.textContent) setTimeout(() => msg.textContent = "", 4000);
    const t = Math.min(n * u, Math.max(full[0], full[1]));
    // zoom to the smallest preset that contains the date, so it's easy to scrub around it
    const fits = zooms.map(z => z.domain).filter(d => t <= Math.max(d[0], d[1]) * .98).sort((a, b) => Math.abs(a[0] - a[1]) - Math.abs(b[0] - b[1]));
    setDomain((fits[0] || full).slice(), true);
    set(t);
  });
  window.addEventListener("resize", draw);
  draw();
  return { set, get: () => v, stop, redraw: draw, el: root, setDomain, domain: () => [d0, d1] };
};
})();
