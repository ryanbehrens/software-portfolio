/* Strata: parametric drawings ("rigs") for the morph sequences.
   Each rig turns a set of numbers into SVG markup. Tweening between two
   animals = blending their numbers, so every in-between frame is a valid drawing. */
(function(){
const R = {};
const L = (a, b, t) => a + (b - a) * t;
const P = (x, y) => [x, y];
const f = n => Math.round(n * 10) / 10;

/* Smooth path through points (Catmull-Rom -> cubic Bezier). pts: [[x,y],...]
   A point can carry a 3rd value "corner" (true) to make a sharp corner there. */
function smooth(pts, closed, tension){
  const k = (tension == null ? 1 : tension) / 6, n = pts.length;
  if (n < 2) return "";
  const g = i => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++){
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    const c1 = p1[2] ? p1 : [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k];
    const c2 = p2[2] ? p2 : [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k];
    d += `C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
  }
  return d + (closed ? "Z" : "");
}
R.smooth = smooth;
const path = (d, cls, extra) => `<path d="${d}" class="${cls}"${extra ? " " + extra : ""}/>`;

/* Blend two parameter sets */
R.blend = (a, b, t) => { const o = {}; for (const k in a) o[k] = typeof a[k] === "number" ? L(a[k], b[k] == null ? a[k] : b[k], t) : (t < .5 ? a[k] : b[k]); return o; };

/* ===================================================================== */
/* SKULL (side view, facing left). Units: SVG px in a 600 x 420 box.     */
/* ===================================================================== */
R.skull = function(p){
  // p: vault (braincase height), vlen (braincase length), forehead (0 sloped .. 1 upright),
  //    brow (brow-ridge size), prog (how far the face juts forward), faceH, jaw (jaw depth),
  //    chin, canine, bun (occipital bun), crest (sagittal crest), molar
  const ear = P(372, 250);
  const N = P(250 - p.brow * 4, 196);                      // nasion, between the eyes
  const G = P(N[0] - 8 - p.brow * 26, N[1] - 10 - p.brow * 4); // glabella: front of the brow ridge
  const browTop = P(G[0] + 10, G[1] - 8 - p.brow * 6);
  const fh = P(L(G[0] + 70, G[0] + 22, p.forehead), N[1] - p.vault * L(.45, .78, p.forehead)); // forehead
  const V = P(ear[0] - 34 + p.vlen * .05, N[1] - p.vault - 6);  // vertex (top)
  const Vb = P(ear[0] + p.vlen * .55, N[1] - p.vault * .82);
  const O = P(ear[0] + p.vlen, ear[1] - 44 - p.vault * .16);      // back of the skull
  const bun = P(O[0] + 4 + p.bun * 18, O[1] + 26 + p.bun * 6);
  const I = P(ear[0] + p.vlen - 14, ear[1] + 8);                   // inion / base
  const mast = P(ear[0] + 6, ear[1] + 26);
  const Pr = P(N[0] - 6 - p.prog * 122, N[1] + p.faceH);           // prosthion: front of upper jaw
  const ans = P(N[0] - 14 - p.prog * 104, N[1] + p.faceH * .6);    // base of nose
  const nb = P(N[0] - 10 - p.prog * 40, N[1] + 26 + p.prog * 6);                // nasal bones
  const rowLen = 90 + p.prog * 52;
  const mol = P(Pr[0] + rowLen, Pr[1] + 2);                        // back of the upper tooth row
  const zyg = P(Math.min(mol[0] + 26, ear[0] - 34), N[1] + p.faceH * .55);

  // cranium + upper face, one outline
  const crest = p.crest || 0;
  const cran = [
    G, browTop, fh,
    P(L(fh[0], V[0], .5), L(fh[1], V[1], .55) - 6),
    P(V[0], V[1] - crest * 14),
    P(Vb[0], Vb[1] - crest * 8),
    O, bun, I, mast,
    P(ear[0] - 14, ear[1] + 16),
    P(mol[0] + 16, mol[1] - 22),
    P(mol[0] + 4, mol[1] - 4),
    P(Pr[0] + rowLen * .45, Pr[1] + 1),
    [Pr[0], Pr[1], true],
    P(Pr[0] - 3 - p.prog * 4, Pr[1] - p.faceH * .2),
    ans,
    P(ans[0] + 10, ans[1] - 14),
    nb,
    P(N[0] - 2, N[1] + 6),
  ];
  let s = path(smooth(cran, true, .9), "bone");

  // suture lines and texture
  s += path(smooth([P(fh[0] + 30, fh[1] - 10), P(V[0] - 18, V[1] + 8), P(V[0] - 4, V[1] + 40), P(V[0] + 6, ear[1] - 70)], false), "suture");
  s += path(smooth([P(V[0] + 40, V[1] + 14), P(Vb[0] + 10, Vb[1] + 24), P(O[0] - 18, O[1] + 18)], false), "suture");
  // temporal line
  s += path(smooth([P(browTop[0] + 36, browTop[1] + 8), P(V[0] - 10, V[1] + 30 - crest * 20), P(Vb[0], Vb[1] + 30 - crest * 18), P(O[0] - 26, O[1] + 34)], false), "faint");

  // brow ridge
  if (p.brow > .05){
    const bw = 3 + p.brow * 11;
    s += path(smooth([P(G[0] + 2, G[1] + 2), P(G[0] + 26, G[1] - bw * .4), P(N[0] + 52, N[1] - 12), P(N[0] + 54, N[1] - 12 + bw), P(G[0] + 26, G[1] + bw * .8), P(G[0] + 4, G[1] + bw * .9)], true), "ridge");
  }
  // eye socket
  const ocx = N[0] + 30 - p.prog * 6, ocy = N[1] + 16;
  s += `<ellipse cx="${f(ocx)}" cy="${f(ocy)}" rx="${f(23 - p.prog * 2)}" ry="${f(20 + p.forehead * 2)}" class="hole"/>`;
  s += `<ellipse cx="${f(ocx + 3)}" cy="${f(ocy + 3)}" rx="${f(13)}" ry="${f(12)}" class="deep"/>`;
  // nose opening
  const nx = L(nb[0], ans[0], .55) + 10, ny = L(nb[1], ans[1], .6);
  s += path(smooth([P(nx, ny - 20), P(nx + 9, ny - 2), P(nx + 5, ny + 12), P(nx - 5, ny + 12), P(nx - 9, ny - 2)], true), "hole");
  // cheekbone and arch
  s += path(smooth([P(ocx - 8, ocy + 22), P(ocx + 26, ocy + 30), P(zyg[0], zyg[1] - 4), P(ear[0] - 16, ear[1] - 8), P(ear[0] - 14, ear[1] + 2), P(zyg[0], zyg[1] + 8), P(ocx + 18, ocy + 44), P(ocx - 10, ocy + 34)], true), "ridge soft");
  // ear hole and mastoid
  s += `<circle cx="${ear[0]}" cy="${ear[1]}" r="7" class="hole"/>`;
  s += path(smooth([P(ear[0] + 2, ear[1] + 10), P(ear[0] + 10, ear[1] + 30), P(ear[0] - 4, ear[1] + 22)], true), "ridge");

  // upper teeth
  s += teeth(Pr, mol, 1, p);

  // lower jaw (mandible)
  const jd = p.jaw;
  const Id = P(Pr[0] + 6 + p.prog * 2, Pr[1] + 10);
  const lowMol = P(mol[0] + 2, mol[1] + 10);
  const Pg = P(Id[0] + 12 - p.chin * 30, Id[1] + jd * .62);
  const Me = P(Id[0] + 30 - p.chin * 24, Id[1] + jd);
  const Go = P(ear[0] - 22, Id[1] + jd * .92 - 6);
  const Co = P(ear[0] - 2, ear[1] + 6);
  const Cr = P(mol[0] + 2, mol[1] - 26);
  const mand = [
    [Id[0], Id[1], true],
    P(Id[0] + 18, Id[1] + 4),
    P(lowMol[0] - 10, lowMol[1]),
    P(lowMol[0] + 8, lowMol[1] - 6),
    Cr,
    P(L(Cr[0], Co[0], .5), Cr[1] + 18),
    [Co[0], Co[1], true],
    P(Co[0] + 4, Co[1] + 14),
    P(Go[0] + 8, Go[1] - 10),
    Go,
    P(L(Go[0], Me[0], .5), Me[1] + 4),
    Me,
    Pg,
    P(Id[0] + 2 - p.chin * 2, Id[1] + jd * .3),
  ];
  s += path(smooth(mand, true, .9), "bone jaw");
  s += teeth(Id, lowMol, -1, p);
  // mental foramen
  s += `<circle cx="${f(L(Id[0], Go[0], .25))}" cy="${f(Id[1] + jd * .45)}" r="2.2" class="deep"/>`;
  return `<g transform="translate(300 214) scale(1.22) translate(-318 -222)">${s}</g>`;
};
function teeth(a, b, dir, p){
  // a = front of the tooth row, b = back. dir 1 = upper (teeth point down), -1 = lower
  let s = "";
  const n = 8, len = b[0] - a[0];
  const w = [.07, .07, .1, .11, .12, .16, .17, .17];   // incisors, canine, premolars, molars
  const tot = w.reduce((x, y) => x + y, 0);
  let x = a[0];
  for (let i = 0; i < n; i++){
    const tw = len * w[i] / tot;
    let th = i < 2 ? 12 : i === 2 ? 11 + p.canine * 18 : 9 + (p.molar || 0) * 5;
    const y = L(a[1], b[1], (x - a[0]) / len);
    const y0 = y - dir * 2, y1 = y + dir * th;
    if (i === 2 && dir > 0) y1;
    const pts = i === 2
      ? [P(x + 1, y0), P(x + tw - 1, y0), P(x + tw * .55, y1)]
      : [P(x + 1, y0), P(x + tw - 1, y0), P(x + tw - 1.5, y1 - dir * 3), P(x + tw * .5, y1), P(x + 1.5, y1 - dir * 3)];
    s += path(smooth(pts, true, .5), "tooth");
    x += tw;
  }
  return s;
}

/* ===================================================================== */
/* DINOSAUR -> BIRD (side view, facing left)                              */
/* ===================================================================== */
R.dino = function(p){
  // p: size, snout (snout length), teeth (0 beak .. 1 teeth), beak, neck (neck length/S-curve),
  //    arm (arm length), feather (wing feather length), claw, tail (bony tail length), fan (tail-feather fan),
  //    legwing (hind-leg feathers), keel (deep chest), crest, upright (0 horizontal .. 1 upright body)
  const sc = p.size;
  const hip = P(330, 230);
  const tilt = L(0, -22, p.upright) * Math.PI / 180;
  const rot = (x, y) => { const dx = x * sc, dy = y * sc; return P(hip[0] + dx * Math.cos(tilt) - dy * Math.sin(tilt), hip[1] + dx * Math.sin(tilt) + dy * Math.cos(tilt)); };
  let s = "";
  // tail feathers: pairs along a long bony tail, a fan from a short stub
  const tailEnd = rot(40 + p.tail * 210, -8 + p.tail * 10);
  if (p.fan > .02){
    const along = Math.min(1, Math.max(0, (p.tail - .25) / .45));
    const fl = (20 + p.fan * 60) * sc;
    for (let i = 0; i < 10; i++){
      const t = i / 9;
      // long-tail layout
      const bt = rot(50 + t * p.tail * 200, -6 + t * p.tail * 9);
      const an1 = (i % 2 ? -28 : 22) * Math.PI / 180 + tilt;
      const t1 = P(bt[0] + Math.cos(an1) * fl * .8, bt[1] + Math.sin(an1) * fl * .8);
      // fan layout
      const bf = rot(36 + p.tail * 60, -10);
      const an2 = (-34 + t * 50) * Math.PI / 180 + tilt * .6;
      const t2 = P(bf[0] + Math.cos(an2) * fl, bf[1] + Math.sin(an2) * fl * .75);
      const b0 = P(L(bf[0], bt[0], along), L(bf[1], bt[1], along)), t0 = P(L(t2[0], t1[0], along), L(t2[1], t1[1], along));
      s += feather(b0, t0, fl * .16 + 2, "feather tailf");
    }
  }
  // far wing and leg (behind the body)
  s += wing(p, rot, sc, true);
  s += leg(p, rot, sc, true);
  // tail (bony)
  const tail = [rot(-10, -28), rot(40 + p.tail * 90, -18 + p.tail * 2), tailEnd, rot(40 + p.tail * 90, 2), rot(0, 12)];
  // body
  const chestDrop = 8 + p.keel * 26, bt = 1 + p.keel * .35;
  const body = [
    rot(-118, -18), rot(-96, -38 * bt), rot(-50, -42 * bt), rot(-8, -36 * bt), rot(30, -24),
    ...(p.tail > .05 ? [rot(40 + p.tail * 90, -16), tailEnd, rot(40 + p.tail * 90, 2)] : [rot(46, -10), rot(44, 4)]),
    rot(10, 18), rot(-40, 26), rot(-86, 18 + chestDrop * .6), rot(-112, 4 + chestDrop * .4)
  ];
  s += path(smooth(body, true, .85), "skin");
  // feather texture on body (stripes) when feathered
  if (p.feather > .15){
    for (let i = 0; i < 6; i++){
      const a = rot(-96 + i * 20, -30 + Math.abs(i - 2.5) * 2), b = rot(-90 + i * 20, 8);
      s += path(`M${f(a[0])},${f(a[1])}Q${f(a[0] + 8 * sc)},${f((a[1] + b[1]) / 2)} ${f(b[0])},${f(b[1])}`, "faint", `opacity="${f(p.feather * .7)}"`);
    }
  }
  // neck and head
  const nb = rot(-112, -14);
  const nl = (40 + p.neck * 50);
  const neckMid = P(nb[0] - nl * .35 * sc, nb[1] - nl * .55 * sc - p.neck * 10 * sc);
  const head = P(nb[0] - nl * .55 * sc - 6 * sc, nb[1] - nl * .95 * sc);
  s += path(smooth([P(nb[0] + 14 * sc, nb[1] - 6 * sc), P(neckMid[0] + 10 * sc, neckMid[1]), P(head[0] + 16 * sc, head[1] + 4 * sc), P(head[0] - 2 * sc, head[1] + 14 * sc), P(neckMid[0] - 6 * sc, neckMid[1] + 10 * sc), P(nb[0] - 8 * sc, nb[1] + 18 * sc)], true, .9), "skin");
  // skull
  const hs = 1 + p.beak * .3;
  const sn = (26 + p.snout * 34) * sc, hh = (18 + (1 - p.snout) * 6) * sc * hs;
  const hx = head[0], hy = head[1];
  const skull = [P(hx + 16 * sc, hy - 2 * sc), P(hx + 8 * sc, hy - hh * .9 - p.crest * 8 * sc), P(hx - sn * .35, hy - hh * .75), P(hx - sn, hy - 2 * sc + p.beak * 4 * sc, p.beak > .5),
                 P(hx - sn * .7, hy + 5 * sc), P(hx - 2 * sc, hy + 10 * sc), P(hx + 14 * sc, hy + 10 * sc)];
  s += path(smooth(skull, true, .8), "skin");
  // beak overlay
  if (p.beak > .02){
    s += path(smooth([P(hx - sn * .45, hy - hh * .6), [hx - sn - p.beak * 8 * sc, hy + 1 * sc + p.beak * 3 * sc, true], P(hx - sn * .5, hy + 6 * sc)], true, .7), "beak", `opacity="${f(Math.min(1, p.beak * 1.4))}"`);
  }
  // teeth
  if (p.teeth > .02){
    for (let i = 0; i < 7; i++){
      const tx = hx - sn * .9 + i * sn * .1, ty = hy + 2 * sc + i * .5 * sc;
      s += path(`M${f(tx)},${f(ty)}l${f(2.4 * sc)},${f(5 * sc * p.teeth)}l${f(2.4 * sc)},${f(-5 * sc * p.teeth)}Z`, "tooth", `opacity="${f(Math.min(1, p.teeth * 1.5))}"`);
    }
  }
  // eye
  s += `<circle cx="${f(hx - 2 * sc)}" cy="${f(hy - hh * .38)}" r="${f(4.2 * sc)}" class="eye"/><circle cx="${f(hx - 3 * sc)}" cy="${f(hy - hh * .4)}" r="${f(1.5 * sc)}" class="glint"/>`;
  // near leg and wing
  s += leg(p, rot, sc, false);
  s += wing(p, rot, sc, false);
  return `<g transform="translate(300 230) scale(1.25) translate(-300 -215)">${s}</g>`;
};
function feather(a, b, w, cls){
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
  const nx = -dy / l * w, ny = dx / l * w;
  return path(`M${f(a[0])},${f(a[1])}Q${f(mx + nx)},${f(my + ny)} ${f(b[0])},${f(b[1])}Q${f(mx - nx * .4)},${f(my - ny * .4)} ${f(a[0])},${f(a[1])}Z`, cls);
}
function wing(p, rot, sc, far){
  let s = "";
  const cls = far ? "back" : "";
  const pose = Math.min(1, Math.max(0, (p.feather - .15) / .75));   // 0 = arm hangs, 1 = wing raised
  const sh = rot(far ? -92 : -100, far ? -26 : -16);
  const al = (30 + p.arm * 58) * sc;
  const dg = Math.PI / 180;
  const off = far ? -14 : 0;
  const a1 = L(105, -55 + off, pose) * dg, a2 = L(150, -112 + off, pose) * dg, a3 = L(115, -64 + off, pose) * dg;
  const el = P(sh[0] + Math.cos(a1) * al * .42, sh[1] + Math.sin(a1) * al * .42);
  const wr = P(el[0] + Math.cos(a2) * al * .4, el[1] + Math.sin(a2) * al * .4);
  const hd = P(wr[0] + Math.cos(a3) * al * .36, wr[1] + Math.sin(a3) * al * .36);
  if (p.feather > .03){
    const fl = (10 + p.feather * 62) * sc;
    const base = L(35, -8, pose);
    // secondaries along the forearm, primaries along the hand (drawn back to front)
    const list = [];
    for (let i = 0; i < 8; i++){ const t = i / 7; list.push([P(L(el[0], wr[0], t), L(el[1], wr[1], t)), (base + 18 - t * 10) * dg, fl * (.62 + t * .1)]); }
    for (let i = 0; i < 9; i++){ const t = i / 8; list.push([P(L(wr[0], hd[0], t), L(wr[1], hd[1], t)), (base + 6 - t * 26 * pose) * dg, fl * (.78 + t * .42)]); }
    for (let i = list.length - 1; i >= 0; i--){ const [b, an, ln] = list[i]; s += feather(b, P(b[0] + Math.cos(an) * ln, b[1] + Math.sin(an) * ln), Math.max(3 * sc, ln * .2), "feather " + cls); }
    // coverts: a soft band over the bones
    if (pose > .1) s += path(smooth([P(sh[0] - 4 * sc, sh[1]), P(el[0] - 4 * sc, el[1] - 2 * sc), P(wr[0] - 3 * sc, wr[1] - 4 * sc), P(hd[0], hd[1] - 2 * sc), P(hd[0] + 16 * sc, hd[1] + 12 * sc), P(wr[0] + 26 * sc, wr[1] + 20 * sc), P(el[0] + 24 * sc, el[1] + 16 * sc), P(sh[0] + 14 * sc, sh[1] + 12 * sc)], true, .8), "covert " + cls, `opacity="${f(Math.min(1, (pose - .1) * 2.5))}"`);
  }
  s += path(smooth([sh, el, wr, hd], false, .5), "limb " + cls, `stroke-width="${f(6 * sc)}" opacity="${f(1 - pose * .85)}"`);
  const cl = p.claw;
  if (cl > .02){
    for (let i = 0; i < 3; i++){
      const a = a3 + (i - 1) * .35 + .3;
      const tip = P(hd[0] + Math.cos(a) * 15 * sc * cl, hd[1] + Math.sin(a) * 15 * sc * cl);
      s += path(`M${f(hd[0])},${f(hd[1])}Q${f(L(hd[0], tip[0], .6) + 3 * sc)},${f(L(hd[1], tip[1], .4))} ${f(tip[0])},${f(tip[1])}`, "claw " + cls, `stroke-width="${f(2.6 * sc)}" opacity="${f(Math.min(1, cl * 1.5))}"`);
    }
  }
  return s;
}
function leg(p, rot, sc, far){
  let s = "";
  const hipJ = rot(far ? -14 : -24, far ? -4 : 4);
  const knee = P(hipJ[0] - 26 * sc, hipJ[1] + 42 * sc);
  const ankle = P(knee[0] + 22 * sc, knee[1] + 40 * sc);
  const foot = P(ankle[0] - 6 * sc, ankle[1] + 30 * sc);
  const cls = far ? "back" : "";
  if (p.legwing > .03){
    for (let i = 0; i < 6; i++){
      const t = i / 5, b = P(L(knee[0], ankle[0], t), L(knee[1], ankle[1], t));
      s += feather(b, P(b[0] + 30 * sc * p.legwing, b[1] + (14 + i * 3) * sc * p.legwing), 3 * sc, "feather " + cls);
    }
  }
  s += path(smooth([P(hipJ[0] + 14 * sc, hipJ[1] - 8 * sc), P(hipJ[0] + 10 * sc, hipJ[1] + 16 * sc), P(knee[0] + 6 * sc, knee[1]), P(knee[0] - 8 * sc, knee[1] - 6 * sc), P(hipJ[0] - 14 * sc, hipJ[1] + 2 * sc)], true, .9), "skin " + cls);
  s += path(smooth([knee, ankle, foot], false, .6), "limb " + cls, `stroke-width="${f(6 * sc)}"`);
  for (const dx of [-16, -4, 8]) s += path(`M${f(foot[0])},${f(foot[1])}L${f(foot[0] + dx * sc)},${f(foot[1] + 4 * sc)}`, "limb " + cls, `stroke-width="${f(3 * sc)}"`);
  s += path(`M${f(foot[0])},${f(foot[1])}L${f(foot[0] + 10 * sc)},${f(foot[1] - 2 * sc)}`, "limb " + cls, `stroke-width="${f(2.5 * sc)}"`);
  return s;
}

/* ===================================================================== */
/* WHALE: from a four-legged land animal to a fully aquatic whale         */
/* ===================================================================== */
R.whale = function(p){
  // p: len (body length), depth (body depth), snout, legs (leg length), hind (hind-leg size), fluke, nostril (0 tip .. 1 top of head), fur, water
  let s = "";
  const cx = 300, cy = 220 - p.water * 10;
  const half = p.len / 2;
  const fr = (u, v) => P(cx - half + u * p.len, cy + v * p.depth);
  // far legs
  s += qleg(fr(.24, .3), p.legs, p.hind, true, 1, p);
  s += qleg(fr(.72, .25), p.legs * p.hind, p.hind, true, 0, p);
  // tail and fluke
  const tipX = cx + half + 30 + (1 - p.fluke) * 60, tipY = cy - 4 + (1 - p.fluke) * p.depth * .3;
  s += path(smooth([fr(.86, -.3), P(tipX - 24, tipY - 6 - p.fluke * 4), P(tipX, tipY), P(tipX - 24, tipY + 5 + p.fluke * 4), fr(.86, .26)], true, .8), "skin");
  if (p.fluke > .03){
    const fl = 16 + p.fluke * 40;
    s += path(smooth([P(tipX - 16, tipY - 3), P(tipX + 8, tipY - fl * .9), P(tipX + 34, tipY - fl), P(tipX + 18, tipY - fl * .5), [tipX + 10, tipY, true], P(tipX + 22, tipY + fl * .55), P(tipX + 38, tipY + fl * .75), P(tipX + 8, tipY + fl * .7), P(tipX - 16, tipY + 3)], true, .7), "skin", `opacity="${f(Math.min(1, p.fluke * 1.6))}"`);
  }
  // body
  const sn = 30 + p.snout * 60;
  const body = [
    fr(.02, -.32), fr(.18, -.48), fr(.45, -.52 + p.fur * .04), fr(.72, -.46), fr(.9, -.32),
    fr(.95, -.02), fr(.9, .3), fr(.72, .44), fr(.45, .5), fr(.18, .44), fr(.02, .3),
    P(cx - half - sn * .6, cy + p.depth * .22), P(cx - half - sn, cy + p.depth * .06), P(cx - half - sn * .9, cy - p.depth * .1), P(cx - half - sn * .4, cy - p.depth * .28)
  ];
  s += path(smooth(body, true, .9), "skin");
  // belly tone
  s += path(smooth([fr(.06, .2), fr(.3, .42), fr(.6, .42), fr(.85, .24), fr(.6, .33), fr(.3, .32)], true, .9), "belly", `opacity="${f(.35 + p.fluke * .3)}"`);
  // fur strokes
  if (p.fur > .05){
    for (let i = 0; i < 14; i++){ const a = fr(.08 + i * .062, -.46 + Math.sin(i) * .02); s += path(`M${f(a[0])},${f(a[1])}l${f(6)},${f(-5)}`, "faint", `opacity="${f(p.fur * .8)}"`); }
  }
  // mouth, eye, ear, nostril
  const mx0 = cx - half - sn * .95, my = cy + p.depth * .08;
  s += path(`M${f(mx0)},${f(my)}Q${f(cx - half)},${f(my + 6)} ${f(cx - half + p.len * .1)},${f(my - 2)}`, "line");
  for (let i = 0; i < 6; i++){ const tx = mx0 + 8 + i * (sn * .9 + p.len * .1) / 7; s += path(`M${f(tx)},${f(my + 1)}l3,5l3,-5Z`, "tooth", `opacity="${f(.4 + p.snout * .6)}"`); }
  const ex = cx - half + p.len * .06, ey = cy - p.depth * .18;
  s += `<circle cx="${f(ex)}" cy="${f(ey)}" r="5" class="eye"/><circle cx="${f(ex - 1)}" cy="${f(ey - 1.5)}" r="1.6" class="glint"/>`;
  if (p.fur > .1) s += path(smooth([P(ex + 18, ey - 12), P(ex + 24, ey - 30 * p.fur), P(ex + 30, ey - 10)], true, .6), "skin", `opacity="${f(p.fur)}"`);
  const nx = L(cx - half - sn * .92, cx - half + p.len * .05, p.nostril), ny = L(cy - p.depth * .02, cy - p.depth * .5, p.nostril);
  s += `<ellipse cx="${f(nx)}" cy="${f(ny)}" rx="5" ry="2.4" class="deep"/>`;
  // near legs / flipper
  s += qleg(fr(.28, .34), p.legs, p.hind, false, 1, p);
  s += qleg(fr(.76, .28), p.legs * p.hind, p.hind, false, 0, p);
  return s;
};
function qleg(top, len, hind, far, front, p){
  if (len < 3) return "";
  const cls = far ? "skin back" : "skin";
  const flip = 1 - p.legs / 60; // how flipper-like
  const k = P(top[0] + (front ? -6 : 8), top[1] + len * .5);
  const footP = P(top[0] + (front ? -2 - flip * 30 : 4 + flip * 24), top[1] + len);
  const w = 9 + flip * 4 + (front ? 0 : 2);
  let s = path(smooth([P(top[0] - w, top[1] - 6), P(top[0] + w, top[1] - 6), P(k[0] + w * .6, k[1]), P(footP[0] + 8, footP[1] - 2), P(footP[0] + 4 + flip * 6, footP[1] + 4), P(footP[0] - 12 - flip * 10, footP[1] + 3), P(k[0] - w * .6, k[1])], true, .8), cls);
  return s;
}

/* ===================================================================== */
/* HORSE: small forest browser to big grassland runner                    */
/* ===================================================================== */
R.horse = function(p){
  // p: size, leg (leg length vs body), toes (side toes 0..1), face (face length), neck, arch (back arch), mane
  let s = "";
  const sc = p.size, gy = 330;
  const lh = (70 + p.leg * 80) * sc;          // leg height
  const bodyY = gy - lh - 30 * sc;
  const bx = 300, bl = 170 * sc, bh = 62 * sc;
  const B = (u, v) => P(bx - bl / 2 + u * bl, bodyY + v * bh);
  // far legs
  s += hleg(B(.18, .55), lh, sc, p, true, true);
  s += hleg(B(.84, .55), lh, sc, p, true, false);
  // tail
  s += path(smooth([B(.98, -.2), P(bx + bl / 2 + 26 * sc, bodyY + 4 * sc), P(bx + bl / 2 + 34 * sc, bodyY + 50 * sc + p.leg * 30 * sc), P(bx + bl / 2 + 16 * sc, bodyY + 60 * sc + p.leg * 30 * sc), P(bx + bl / 2 + 10 * sc, bodyY + 10 * sc)], true, .8), "hair");
  // body
  const arch = p.arch * 14 * sc;
  s += path(smooth([B(0, -.1), B(.12, -.42), B(.45, -.42 - arch / bh), B(.8, -.5), B(1, -.2), B(.98, .25), B(.82, .55), B(.5, .58), B(.18, .55), B(.02, .3)], true, .9), "skin");
  s += path(smooth([B(.15, .4), B(.5, .5), B(.82, .42), B(.5, .58)], true, .9), "belly", `opacity=".35"`);
  // neck + head
  const nl = (60 + p.neck * 50) * sc;
  const nbase = B(.06, -.2);
  const ntop = P(nbase[0] - nl * .55, nbase[1] - nl * .85);
  const fl = (40 + p.face * 46) * sc;
  const ang = L(.95, 1.15, p.face);
  const muzzle = P(ntop[0] - Math.sin(ang) * fl, ntop[1] + Math.cos(ang) * fl);
  s += path(smooth([B(.12, -.42), P(ntop[0] + 18 * sc, ntop[1] + 4 * sc), P(ntop[0] + 6 * sc, ntop[1] + 22 * sc), P(nbase[0] - 6 * sc, nbase[1] + 30 * sc), B(0, .2)], true, .9), "skin");
  s += path(smooth([P(ntop[0] + 14 * sc, ntop[1] - 6 * sc), P(ntop[0] - 4 * sc, ntop[1] - 10 * sc), P(muzzle[0] - 2 * sc, muzzle[1] - 8 * sc), P(muzzle[0] - 5 * sc, muzzle[1] + 5 * sc), P(muzzle[0] + 10 * sc, muzzle[1] + 10 * sc), P(ntop[0] + 14 * sc, ntop[1] + 26 * sc)], true, .8), "skin");
  // ear, eye, nostril, mane
  s += path(smooth([P(ntop[0] + 6 * sc, ntop[1] - 6 * sc), P(ntop[0] + 12 * sc, ntop[1] - 26 * sc), P(ntop[0] + 16 * sc, ntop[1] - 4 * sc)], true, .6), "skin");
  s += `<circle cx="${f(L(ntop[0], muzzle[0], .28))}" cy="${f(L(ntop[1], muzzle[1], .28) - 2 * sc)}" r="${f(3.6 * sc + 1)}" class="eye"/>`;
  s += `<ellipse cx="${f(muzzle[0] + 1 * sc)}" cy="${f(muzzle[1] - 3 * sc)}" rx="${f(2.5 * sc + .8)}" ry="${f(1.6 * sc + .6)}" class="deep"/>`;
  if (p.mane > .05) s += path(smooth([P(ntop[0] + 12 * sc, ntop[1] - 4 * sc), P(L(ntop[0], nbase[0], .5) + 14 * sc, L(ntop[1], nbase[1], .5) - 6 * sc), B(.14, -.44), P(L(ntop[0], nbase[0], .5) + 4 * sc, L(ntop[1], nbase[1], .5) + 6 * sc)], true, .8), "hair", `opacity="${f(p.mane)}"`);
  // stripes / dapples for the early forest horses
  if (p.leg < .5){ for (let i = 0; i < 5; i++){ const a = B(.3 + i * .12, -.35); s += path(`M${f(a[0])},${f(a[1])}q${f(-4 * sc)},${f(18 * sc)} ${f(2 * sc)},${f(34 * sc)}`, "faint", `opacity="${f((.5 - p.leg) * 1.4)}"`); } }
  // near legs
  s += hleg(B(.22, .5), lh, sc, p, false, true);
  s += hleg(B(.88, .5), lh, sc, p, false, false);
  return s;
};
function hleg(top, lh, sc, p, far, front){
  const cls = far ? "skin back" : "skin";
  const knee = P(top[0] + (front ? 0 : 10 * sc), top[1] + lh * .45);
  const fet = P(top[0] + (front ? -2 * sc : 4 * sc), top[1] + lh * .88);
  const hoof = P(fet[0] - 4 * sc, top[1] + lh + 22 * sc);
  const w = 11 * sc;
  let s = path(smooth([P(top[0] - w * 1.4, top[1] - 16 * sc), P(top[0] + w * 1.4, top[1] - 16 * sc), P(knee[0] + w * .5, knee[1]), P(fet[0] + w * .4, fet[1]), P(hoof[0] + w * .6, hoof[1] - 6 * sc), P(hoof[0] - w * .6, hoof[1] - 6 * sc), P(fet[0] - w * .4, fet[1]), P(knee[0] - w * .5, knee[1])], true, .8), cls);
  // main hoof/toe
  const tw = L(5, 9, 1 - p.toes) * sc;
  s += path(`M${f(hoof[0] - tw)},${f(hoof[1] - 6 * sc)}L${f(hoof[0] + tw)},${f(hoof[1] - 6 * sc)}L${f(hoof[0] + tw + 2 * sc)},${f(hoof[1] + 2)}L${f(hoof[0] - tw - 3 * sc)},${f(hoof[1] + 2)}Z`, "hoof" + (far ? " back" : ""));
  // side toes
  if (p.toes > .03){
    const tl = 12 * sc * p.toes;
    for (const d of [-1, 1]){
      const b = P(hoof[0] + d * 7 * sc, hoof[1] - 12 * sc);
      s += path(`M${f(b[0])},${f(b[1])}L${f(b[0] + d * 4 * sc - 3 * sc)},${f(b[1] + tl)}`, "toe" + (far ? " back" : ""), `stroke-width="${f(4 * sc)}"`);
    }
  }
  return s;
}

/* Foot close-up: the horse toe story as bones (front view of the lower leg) */
R.hoof = function(p){
  // p.toes: 0 one toe .. 1 three full toes; p.four: 0..1 fourth toe
  let s = "";
  const cx = 60, top = 14;
  const bone = (x, y, w, h) => path(smooth([P(x - w, y), P(x + w, y), P(x + w * .7, y + h * .5), P(x + w, y + h), P(x - w, y + h), P(x - w * .7, y + h * .5)], true, .7), "bone small");
  s += bone(cx, top, 10, 52);
  s += bone(cx, top + 56, 9, 20); s += bone(cx, top + 78, 8, 14);
  s += path(`M${cx - 11},${top + 96}L${cx + 11},${top + 96}L${cx + 14},${top + 110}L${cx - 14},${top + 110}Z`, "hoof");
  const sl = p.toes;
  if (sl > .02) for (const d of [-1, 1]){
    const x = cx + d * 21;
    s += `<g opacity="${f(Math.min(1, sl * 2))}">` + bone(x, top + 6, 5 * (0.5 + sl * .5), 46 * (0.4 + sl * .6));
    if (sl > .35) s += bone(x + d * 2, top + 6 + 50 * sl, 5, 14 * sl) + bone(x + d * 3, top + 8 + 66 * sl, 4.5, 10 * sl);
    s += `</g>`;
  }
  if (p.four > .02) s += `<g opacity="${f(p.four)}">` + bone(cx - 36, top + 14, 4.5, 34) + bone(cx - 38, top + 52, 4, 12) + `</g>`;
  return s;
};

/* ===================================================================== */
/* FISH -> FOUR-LEGGED ANIMAL                                             */
/* ===================================================================== */
R.tetra = function(p){
  // p: len, flat (flat head 0..1), neck (gap between head and shoulders), limb (0 fin .. 1 leg), digits, tailfin, dorsal, belly (resting on ground), water
  let s = "";
  const cx = 300, cy = 220 + p.belly * 30;
  const half = p.len / 2;
  const dep = L(64, 52, p.flat);
  const B = (u, v) => P(cx - half + u * p.len, cy + v * dep);
  // far limbs
  s += tlimb(B(.3, .45), p, true, true);
  s += tlimb(B(.68, .45), p, true, false);
  // dorsal fins
  if (p.dorsal > .03){
    s += path(smooth([B(.55, -.5), B(.6, -.5 - .55 * p.dorsal), B(.66, -.46)], true, .7), "fin");
    s += path(smooth([B(.7, -.42), B(.75, -.42 - .5 * p.dorsal), B(.8, -.34)], true, .7), "fin");
  }
  // tail fin
  const tf = p.tailfin;
  s += path(smooth([B(.78, -.32), B(.9, -.32 - tf * .7), P(cx + half + 40, cy - 6 - tf * 30), P(cx + half + 54, cy), P(cx + half + 40, cy + 6 + tf * 26), B(.9, .26 + tf * .6), B(.78, .3)], true, .8), "fin");
  for (let i = 0; i < 7; i++){ const a = B(.84 + i * .02, 0); const ang = -.9 + i * .3; s += path(`M${f(a[0])},${f(a[1])}l${f(Math.cos(ang) * 40 * (tf + .3))},${f(Math.sin(ang) * 40 * (tf + .3))}`, "faint", `opacity="${f(.3 + tf * .5)}"`); }
  // body
  const hl = p.len * L(.2, .26, p.flat), ng = p.neck;
  const body = [
    B(.06, -.34 - p.flat * .05), B(.2 + ng * .04, -.46), B(.5, -.52), B(.78, -.36), P(cx + half + 34, cy - 2),
    B(.78, .34), B(.5, .5 + p.belly * .06), B(.2, .44), B(.06, .3),
    P(cx - half - hl * .5, cy + dep * .18), P(cx - half - hl, cy + dep * .04 - p.flat * 4), P(cx - half - hl * .85, cy - dep * .14), P(cx - half - hl * .3, cy - dep * .32 + p.flat * 6)
  ];
  s += path(smooth(body, true, .9), "skin");
  // scales or skin texture
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++){ const a = B(.22 + i * .065, -.25 + r * .22); s += path(`M${f(a[0])},${f(a[1])}q5,6 0,12`, "faint", `opacity="${f(.55 - p.limb * .3)}"`); }
  // gill cover / neck line
  const gx = cx - half + p.len * (.06 + ng * .05);
  s += path(`M${f(gx)},${f(cy - dep * .38)}Q${f(gx + 10 + ng * 8)},${f(cy)} ${f(gx)},${f(cy + dep * .36)}`, "line", `opacity="${f(1 - ng * .6)}"`);
  // mouth, eye (eyes move to the top of the flat head)
  const mx = cx - half - hl;
  s += path(`M${f(mx + 4)},${f(cy + dep * .06)}Q${f(cx - half - hl * .3)},${f(cy + dep * .14)} ${f(cx - half + 6)},${f(cy + dep * .06)}`, "line");
  for (let i = 0; i < 7; i++) s += path(`M${f(mx + 10 + i * hl * .12)},${f(cy + dep * .08 + i * .3)}l2.5,4.5l2.5,-4.5Z`, "tooth");
  const ex = cx - half - hl * .45, ey = cy - dep * L(.06, .26, p.flat);
  s += `<circle cx="${f(ex)}" cy="${f(ey)}" r="5" class="eye"/><circle cx="${f(ex - 1)}" cy="${f(ey - 1.5)}" r="1.6" class="glint"/>`;
  // near limbs
  s += tlimb(B(.32, .4), p, false, true);
  s += tlimb(B(.7, .4), p, false, false);
  return s;
};
function tlimb(top, p, far, front){
  let s = "";
  const cls = far ? "back" : "";
  const lb = p.limb, d = front ? -1 : 1;
  const L1 = 24 + lb * 8, L2 = 22 + lb * 10;
  const sh = top;
  // fin: points backward along the body. limb: elbow bent out, forearm down, hand flat on the ground
  const el = P(sh[0] + d * L(18, 6, lb) + L(14, 0, lb), sh[1] + L1 * L(.45, .9, lb));
  const wr = P(el[0] + L(18, -d * 6, lb), el[1] + L2 * L(.25, 1, lb));
  s += path(smooth([P(sh[0] - 10, sh[1] - 4), P(sh[0] + 10, sh[1] - 4), P(el[0] + 7, el[1]), P(wr[0] + 5, wr[1]), P(wr[0] - 5, wr[1] + 2), P(el[0] - 7, el[1] + 3)], true, .8), "skin " + cls);
  const rays = 1 - lb;
  if (rays > .03){
    for (let i = 0; i < 7; i++){
      const a = (25 + (i - 3) * 9) * Math.PI / 180;
      const l = 24 * rays + 6;
      s += path(`M${f(wr[0])},${f(wr[1])}l${f(Math.cos(a) * l)},${f(Math.sin(a) * l)}`, "fin " + cls, `stroke-width="3" opacity="${f(Math.min(1, rays * 1.6))}"`);
    }
  }
  if (lb > .2){
    const n = Math.round(p.digits);
    for (let i = 0; i < n; i++){
      const a = (front ? 180 : 0) * Math.PI / 180 + (i - (n - 1) / 2) * .2;
      const l = 6 + 9 * lb;
      s += path(`M${f(wr[0])},${f(wr[1] + 1)}l${f(Math.cos(a) * l)},${f(Math.abs(Math.sin(a)) * l * .25 + 2)}`, "limb " + cls, `stroke-width="2.4" opacity="${f(Math.min(1, (lb - .2) * 2))}"`);
    }
  }
  return s;
}
window.RIGS = R;
})();
