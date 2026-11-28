'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmt = n => n.toFixed(2) + ' ₼';
const LS = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d } catch { return d } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { } };
const SIZES = [{ n: 'Kiçik', cm: 25, p: 12, k: 700 }, { n: 'Orta', cm: 30, p: 16.5, k: 980 }, { n: 'Böyük', cm: 35, p: 20, k: 1320 }, { n: 'Extra böyük', cm: 40, p: 24, k: 1700 }];
const SL = [6, 8, 10, 12];
// id, ad, təsvir, qiymət, kkal, sous radiusu, rəng
const DOUGH = [['klas', 'Klassik Neapolitan', 'Yumşaq, havalı kənar', 0, 0, 84, '#d8a35f'], ['nazik', 'Nazik və xırtıldayan', 'İncə, qızarmış xəmir', 0, -120, 92, '#dba85e'], ['qalin', 'Qalın xəmir', 'Dolğun, yumşaq kənar', 2, 180, 76, '#d49a52'], ['pkenar', 'Pendirli kənar', 'Kənarı mozzarella ilə doludur', 3.5, 260, 82, '#d8a35f'], ['tam', 'Tam taxıllı', 'Lifli, qozvari dad', 2, -30, 84, '#b9803f'], ['gf', 'Gluten-free', 'Gluten-siz xəmir', 3, -60, 84, '#e2bb7c']];
const SAUCE = [['san', 'San Marzano pomidor', 0, 40, '#c8321e'], ['arr', 'Acılı Arrabbiata', .5, 50, '#a3200e'], ['bbq', 'BBQ sousu', 1, 90, '#5b2511'], ['ag', 'Ağ sarımsaqlı sous', 1, 110, '#efe2c0'], ['pes', 'Pesto', 1.5, 120, '#5f8a3a'], ['truf', 'Trüf kremi', 2.5, 130, '#d6c4a0'], ['pend', 'Xüsusi pendir sousu', 1, 140, '#f0c25a']];
const CHEESE = [['moz', 'Mozzarella', 0, 220, '#fbf0cf'], ['par', 'Parmesan', 2.5, 110, '#f1d98a'], ['ched', 'Cheddar', 2, 150, '#f2a73c'], ['gor', 'Gorgonzola', 3, 130, '#e8e3cf'], ['ric', 'Ricotta', 2.5, 90, '#fffaf0'], ['veg', 'Vegan pendir', 3, 120, '#f4e6b8']];
// id, ad, kateqoriya, qiymət, kkal, forma, rəng, say, ölçü
const TOP = [['pep', 'Pepperoni', 'Ət', 3, 130, 'disc', '#b52a1e', 16, 9], ['toy', 'Toyuq filesi', 'Ət', 3, 110, 'chunk', '#f0d9b0', 12, 7], ['hv', 'Hisə verilmiş toyuq', 'Ət', 3.5, 120, 'chunk', '#c99a62', 12, 7], ['mal', 'Mal əti', 'Ət', 3.5, 150, 'chunk', '#6b3a22', 14, 5], ['suc', 'Sucuk', 'Ət', 3, 140, 'disc', '#8e2a1b', 14, 8], ['bek', 'Bekon', 'Ət', 3, 120, 'strip', '#c0584a', 10, 8], ['kol', 'Kolbasa', 'Ət', 2.5, 130, 'disc', '#d98a7a', 14, 8], ['tun', 'Tuna balığı', 'Ət', 4, 100, 'chunk', '#e0c4a8', 12, 6], ['kar', 'Karides', 'Ət', 5, 90, 'shrimp', '#f08a5a', 8, 8],
['gob', 'Göbələk', 'Tərəvəz', 2, 20, 'mush', '#e8dcc4', 14, 8], ['qz', 'Qara zeytun', 'Tərəvəz', 1.5, 40, 'ring', '#1d1a17', 18, 5], ['yz', 'Yaşıl zeytun', 'Tərəvəz', 1.5, 40, 'ring', '#7a8a32', 18, 5], ['bib', 'Bolqar bibəri', 'Tərəvəz', 1.5, 20, 'strip', '#d6392a', 12, 7], ['jal', 'Jalapeno', 'Tərəvəz', 2, 10, 'ring', '#4f9a2b', 14, 5], ['kor', 'Qarğıdalı', 'Tərəvəz', 1.5, 50, 'dot', '#f5c93a', 50, 2.6], ['soq', 'Qırmızı soğan', 'Tərəvəz', 1, 15, 'thin', '#9b3f6e', 12, 9], ['pom', 'Pomidor', 'Tərəvəz', 1.5, 20, 'tom', '#e0452f', 8, 9], ['rey', 'Reyhan', 'Tərəvəz', 1, 5, 'leaf', '#3f9a3a', 9, 9], ['ruk', 'Rukola', 'Tərəvəz', 1.5, 5, 'leaf', '#2f7a2a', 12, 8], ['sar', 'Sarımsaq', 'Tərəvəz', 1, 10, 'chunk', '#f4ecd0', 14, 3], ['esp', 'İspanaq', 'Tərəvəz', 1.5, 10, 'leaf', '#1f6a2a', 12, 7], ['ana', 'Ananas', 'Tərəvəz', 2, 40, 'chunk', '#f4d44a', 12, 8],
['xmoz', 'Əlavə mozzarella', 'Əlavə', 2.5, 180, 'cheese', '#fbf0cf', 0, 8], ['xsous', 'Əlavə sous', 'Əlavə', 1, 40, 'sauce', '#c8321e', 0, 8], ['xpep', 'Çoxlu pepperoni', 'Əlavə', 3, 200, 'disc', '#b52a1e', 0, 9], ['cili', 'Çili lopaları', 'Əlavə', .5, 5, 'dot', '#d11b1b', 60, 1.3], ['ore', 'Oreqano', 'Əlavə', .5, 0, 'dot', '#5f7a2a', 60, 1.2], ['xpar', 'Parmesan tozu', 'Əlavə', 1.5, 60, 'dot', '#fff1c2', 70, 1.2], ['xken', 'Xüsusi kənar sousu', 'Əlavə', 1.5, 50, 'edge', '#c8321e', 0, 8]];
const idx = a => Object.fromEntries(a.map(x => [x[0], x]));
const DM = idx(DOUGH), SM = idx(SAUCE), CM = idx(CHEESE), TM = idx(TOP);
const mkc = (sauce, cheese, top, dough = 'klas') => ({ size: 1, dough, sauce, cheese, top });
const PRE = [['Margherita', 'Klassik Neapolitan: pomidor, mozzarella və təzə reyhan.', mkc('san', ['moz'], ['rey'])],
['Pepperoni', 'Xırtıldayan pepperoni dilimləri və bol mozzarella.', mkc('san', ['moz'], ['pep'])],
['Quattro Formaggi', 'Dörd pendir: mozzarella, parmesan, gorgonzola, cheddar.', mkc('ag', ['moz', 'par', 'gor', 'ched'], [])],
['BBQ Chicken', 'BBQ sousunda toyuq, qırmızı soğan və qarğıdalı.', mkc('bbq', ['moz'], ['toy', 'soq', 'kor'])],
['Meat Lovers', 'Pepperoni, mal əti, bekon və kolbasa.', mkc('san', ['moz', 'ched'], ['pep', 'mal', 'bek', 'kol'])],
['Vegetarian', 'Göbələk, bibər, qarğıdalı, soğan və pomidor.', mkc('san', ['moz'], ['gob', 'bib', 'kor', 'soq', 'pom'])],
['Hawaiian', 'Hisə verilmiş toyuq və şirin ananas.', mkc('san', ['moz'], ['hv', 'ana'])],
['Diavola', 'Acılı sous, sucuk, jalapeno və çili.', mkc('arr', ['moz'], ['suc', 'jal', 'cili'])],
['Supreme', 'Pepperoni, göbələk, bibər, qarğıdalı və soğan.', mkc('san', ['moz'], ['pep', 'gob', 'bib', 'kor', 'soq'])],
['Truffle Mushroom', 'Trüf kremi, göbələk, sarımsaq, parmesan və reyhan.', mkc('truf', ['moz', 'par'], ['gob', 'sar', 'rey'])]];
const OTHER = [['İçkilər', 'Coca-Cola', 2.5, 140, '🥤'], ['İçkilər', 'Fanta', 2.5, 150, '🥤'], ['İçkilər', 'Sprite', 2.5, 140, '🥤'], ['İçkilər', 'Su', 1, 0, '💧'], ['İçkilər', 'Ayran', 2, 90, '🥛'], ['İçkilər', 'Limonad', 3, 120, '🍋'], ['İçkilər', 'Ice Tea', 2.8, 110, '🧋'],
['Yan məhsullar', 'Chicken Wings', 8.5, 520, '🍗'], ['Yan məhsullar', 'Chicken Nuggets', 7, 430, '🍗'], ['Yan məhsullar', 'Kartof fri', 4.5, 380, '🍟'], ['Yan məhsullar', 'Mozzarella sticks', 6.5, 410, '🧀'], ['Yan məhsullar', 'Garlic bread', 4.5, 300, '🥖'], ['Yan məhsullar', 'Soğan halqaları', 5, 340, '🧅'],
['Souslar', 'Garlic sauce', 1, 90, '🫙'], ['Souslar', 'BBQ sauce', 1, 80, '🫙'], ['Souslar', 'Cheese sauce', 1.2, 110, '🫙'], ['Souslar', 'Ranch', 1, 100, '🫙'], ['Souslar', 'Spicy sauce', 1, 40, '🌶️'],
['Desertlər', 'Tiramisu', 6.5, 380, '🍰'], ['Desertlər', 'Cheesecake', 6.5, 400, '🍰'], ['Desertlər', 'Brownie', 5.5, 420, '🍫'], ['Desertlər', 'Şokoladlı pizza', 9, 650, '🍕']];
const PROMOS = { FORNO10: .1, YENI15: .15 };

// ---------- Pizza çəkilişi ----------
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
function piece(t, x, y, a, R, zo) {
    const z = zo || t[8]; let col = t[6], g;
    if (t[0] === 'bib' && R() < .5) col = '#f0b82a';
    switch (t[5]) {
        case 'disc': g = `<circle r="${z}" fill="${col}" stroke="#0004"/><circle cx="-3" cy="-2" r="1.6" fill="#0005"/><circle cx="3" cy="2" r="1.4" fill="#0005"/><circle cx="2" cy="-4" r="1.2" fill="#fff3"/>`; break;
        case 'tom': g = `<circle r="${z}" fill="${col}" stroke="#a3200e"/><circle r="${z * .6}" fill="#f0705a" opacity=".6"/>`; break;
        case 'ring': g = `<circle r="${z}" fill="none" stroke="${col}" stroke-width="${z * .5}"/>`; break;
        case 'thin': g = `<circle r="${z}" fill="none" stroke="${col}" stroke-width="1.6" opacity=".85"/>`; break;
        case 'strip': g = `<rect x="${-z}" y="${-z * .3}" width="${z * 2}" height="${z * .6}" rx="${z * .3}" fill="${col}" stroke="#0003"/>`; break;
        case 'leaf': g = `<path d="M${-z} 0Q0 ${-z * .8} ${z} 0Q0 ${z * .8} ${-z} 0Z" fill="${col}" stroke="#0004"/><path d="M${-z} 0L${z} 0" stroke="#0004"/>`; break;
        case 'chunk': g = `<ellipse rx="${z}" ry="${z * .75}" fill="${col}" stroke="#0004"/><ellipse cx="${-z * .25}" cy="${-z * .25}" rx="${z * .4}" ry="${z * .25}" fill="#fff" opacity=".25"/>`; break;
        case 'mush': g = `<path d="M${-z} 0Q${-z} ${-z} 0 ${-z}Q${z} ${-z} ${z} 0Z" fill="${col}" stroke="#a88a62"/><rect x="${-z * .3}" width="${z * .6}" height="${z * .7}" fill="#efe5d0" stroke="#a88a62"/>`; break;
        case 'shrimp': g = `<path d="M${-z} ${z * .4}Q${-z} ${-z} ${z * .3} ${-z * .6}Q${z} ${-z * .2} ${z * .5} ${z * .6}" fill="none" stroke="${col}" stroke-width="${z * .55}" stroke-linecap="round"/>`; break;
        case 'cheese': g = `<circle r="8" fill="${col}"/><circle r="3" cx="2" cy="-2" fill="#f2d98a"/>`; break;
        case 'sauce': g = `<circle r="8" fill="${col}"/><circle r="3" cx="-2" cy="-2" fill="#fff3"/>`; break;
        case 'edge': g = `<circle r="8" fill="none" stroke="${col}" stroke-width="3" stroke-dasharray="4 2"/>`; break;
        default: g = `<circle r="${z}" fill="${col}"/>`
    }
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)})">${g}</g>`;
}
function icon(t) {
    const R = rng(3); let o = '';
    if (t[5] === 'dot') { for (let k = 0; k < 7; k++)o += piece(t, (k % 3 - 1) * 6, (k / 3 | 0) * 6 - 4, 0, R, t[8] < 3 ? 2.4 : t[8]) } else o = piece(t, 0, 0, 0, R);
    return `<svg viewBox="-12 -12 24 24">${o}</svg>`
}
function pizzaSVG(c, slices) {
    const d = DM[c.dough], s = SM[c.sauce], R = rng(11), sr = d[5], has = i => c.top.includes(i);
    let o = `<svg viewBox="-112 -112 224 224"><circle r="109" fill="#2a1b12"/><circle r="100" fill="${d[6]}" filter="url(#rough)"/><circle r="94" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="5"/>`;
    for (let i = 0; i < 36; i++) { const a = R() * 6.283, r = sr + 2 + R() * (97 - sr); o += `<circle cx="${(Math.cos(a) * r).toFixed(1)}" cy="${(Math.sin(a) * r).toFixed(1)}" r="${(1.5 + R() * 3).toFixed(1)}" fill="#4a220c" opacity=".5"/>` }
    if (c.dough === 'pkenar') o += `<circle r="91" fill="none" stroke="#f6dc8e" stroke-width="4" stroke-dasharray="7 3" opacity=".8"/>`;
    if (has('xken')) o += `<circle r="93" fill="none" stroke="${s[4]}" stroke-width="4" stroke-dasharray="3 3" opacity=".85"/>`;
    o += `<circle r="${sr}" fill="${s[4]}" filter="url(#rough)"/>`;
    if (c.cheese.length) {
        const L = has('xmoz') ? 1.7 : 1, n = Math.round(46 * L), cs = c.cheese.map(i => CM[i][4]);
        for (let i = 0; i < n; i++) { const a = R() * 6.283, r = Math.sqrt(R()) * (sr - 6); o += `<circle cx="${(Math.cos(a) * r).toFixed(1)}" cy="${(Math.sin(a) * r).toFixed(1)}" r="${(9 + R() * 11).toFixed(1)}" fill="${cs[i % cs.length]}" opacity=".88" filter="url(#rough)"/>` }
        for (let i = 0; i < Math.round(16 * L); i++) { const a = R() * 6.283, r = Math.sqrt(R()) * (sr - 6); o += `<circle cx="${(Math.cos(a) * r).toFixed(1)}" cy="${(Math.sin(a) * r).toFixed(1)}" r="${(2 + R() * 3).toFixed(1)}" fill="#d99a3a" opacity=".55"/>` }
        if (c.cheese.includes('gor')) for (let i = 0; i < 12; i++) { const a = R() * 6.283, r = Math.sqrt(R()) * (sr - 8); o += `<circle cx="${(Math.cos(a) * r).toFixed(1)}" cy="${(Math.sin(a) * r).toFixed(1)}" r="1.6" fill="#6b8a9a"/>` }
    }
    if (has('xsous')) { let p = ''; for (let k = 0; k < 70; k++) { const a = k * .55, r = k * 1.05; p += (k ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1) } o += `<path d="${p}" fill="none" stroke="${s[4]}" stroke-width="3" opacity=".8"/>` }
    const ids = new Set(c.top); if (has('xpep')) ids.add('pep');
    TOP.filter(t => ids.has(t[0]) && t[7]).forEach((t, j) => {
        const n = Math.round(t[7] * (t[0] === 'pep' && has('xpep') ? 1.8 : 1)), rad = sr - 8;
        for (let i = 0; i < n; i++) { const r = Math.sqrt((i + .5) / n) * rad + (R() - .5) * 4, a = i * 2.39996 + j * 1.3 + R() * .4; o += piece(t, Math.cos(a) * r, Math.sin(a) * r, R() * 360, R) }
    });
    if (slices) for (let i = 0; i < (c.size + 3) * 2; i++) { const a = i * Math.PI / ((c.size + 3)); o += `<line x2="${(Math.cos(a) * 101).toFixed(1)}" y2="${(Math.sin(a) * 101).toFixed(1)}" stroke="#1a0f08" stroke-width="1.4" opacity=".75"/>` }
    return o + '</svg>';
}
const calc = c => {
    const z = SIZES[c.size], d = DM[c.dough], s = SM[c.sauce]; let p = z.p + d[3] + s[2], k = z.k + d[4] + s[3];
    c.cheese.forEach(i => { p += CM[i][2]; k += CM[i][3] }); c.top.forEach(i => { p += TM[i][3]; k += TM[i][4] }); return { p, k }
};
const lines = c => [`${SIZES[c.size].n} ${SIZES[c.size].cm} sm · ${DM[c.dough][1]} · ${SM[c.sauce][1]}`, 'Pendir: ' + (c.cheese.map(i => CM[i][1]).join(', ') || 'yoxdur'), 'Əlavələr: ' + (c.top.map(i => TM[i][1]).join(', ') || 'yoxdur')];
const ckey = c => JSON.stringify({ ...c, cheese: [...c.cheese].sort(), top: [...c.top].sort() });

// ---------- Laboratoriya ----------
let C = mkc('san', ['moz'], []), slices = false, rot = 0, drag = null, tabC = '', query = ''; C.name = '';
const oc = (g, v, ic, n, s, p, on) => `<button class="oc${on ? ' on' : ''}" data-g="${g}" data-v="${v}">${ic ? `<span class="ic">${ic}</span>` : ''}<b>${n}</b><small>${s}</small><em>${p}</em></button>`;
const pr = p => p ? '+' + fmt(p) : 'Daxildir';
const dot = c => `<svg viewBox="-10 -10 20 20"><circle r="9" fill="${c}"/></svg>`;
function renderOpts() {
    $('#o-size').innerHTML = SIZES.map((z, i) => oc('size', i, '', `${z.n} · ${z.cm} sm`, `${SL[i]} dilim · ${z.k} kkal`, fmt(z.p), C.size === i)).join('');
    $('#o-dough').innerHTML = DOUGH.map(d => oc('dough', d[0], '', d[1], d[2], pr(d[3]), C.dough === d[0])).join('');
    $('#o-sauce').innerHTML = SAUCE.map(s => oc('sauce', s[0], dot(s[4]), s[1], s[3] + ' kkal', pr(s[2]), C.sauce === s[0])).join('');
    $('#o-cheese').innerHTML = CHEESE.map(h => oc('cheese', h[0], dot(h[4]), h[1], h[3] + ' kkal', pr(h[2]), C.cheese.includes(h[0]))).join('');
    const q = query.toLowerCase();
    const L = TOP.filter(t => (!tabC || t[2] === tabC) && t[1].toLowerCase().includes(q));
    $('#o-top').innerHTML = L.length ? L.map(t => oc('top', t[0], icon(t), t[1], t[4] + ' kkal', (C.top.includes(t[0]) ? '✓ ' : '+') + fmt(t[3]).replace('+', ''), C.top.includes(t[0]))).join('') : '<p class="empty">Heç nə tapılmadı.</p>';
}
function applyT() { const sc = (.7 + (SIZES[C.size].cm - 25) / 50) * ($('#zm').value); $('#pz').style.transform = `rotate(${rot}deg) scale(${sc})` }
function update() {
    const { p, k } = calc(C), z = SIZES[C.size];
    $('#pz').innerHTML = pizzaSVG(C, slices); applyT(); $('#price').textContent = fmt(p);
    $('#meta').textContent = `${z.cm} sm · ${SL[C.size]} dilim · ${k} kkal (dilim başına ~${Math.round(k / SL[C.size])})`; renderOpts()
}
$('#lab').addEventListener('click', e => {
    const b = e.target.closest('[data-g]'); if (!b) return; const g = b.dataset.g, v = b.dataset.v; C.name = '';
    if (g === 'size') C.size = +v; else if (g === 'dough' || g === 'sauce') C[g] = v;
    else { const a = C[g]; a.includes(v) ? a.splice(a.indexOf(v), 1) : a.push(v) } update()
});
$('#tt').onclick = e => { const b = e.target.closest('button'); if (!b) return; tabC = b.dataset.c; $$('#tt button').forEach(x => x.classList.toggle('on', x === b)); renderOpts() };
$('#q').oninput = e => { query = e.target.value; renderOpts() };
$('#sl').onclick = e => { slices = !slices; e.target.classList.toggle('on', slices); update() };
$('#zm').oninput = applyT;
const st = $('#stage');
st.onpointerdown = e => { const r = st.getBoundingClientRect(); drag = { a: Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2), r0: rot }; st.setPointerCapture(e.pointerId); $('#pz').classList.add('drag') };
st.onpointermove = e => { if (!drag) return; const r = st.getBoundingClientRect(), a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); rot = drag.r0 + (a - drag.a) * 180 / Math.PI; applyT() };
st.onpointerup = st.onpointercancel = () => { drag = null; $('#pz').classList.remove('drag') };

// ---------- Resept, menyu, sevimli, müqayisə ----------
let recs = LS('forno_rec', []), favs = LS('forno_fav', []), cmp = [], mf = '', otab = 'İçkilər';
function renderRecs() { $('#recs').innerHTML = recs.map((r, i) => `<span class="chip"><button class="link" style="margin:0" data-a="lrec" data-i="${i}">${r.name}</button><button class="link" style="margin:0" data-a="drec" data-i="${i}" aria-label="Sil">×</button></span>`).join('') }
$('#saveR').onclick = () => { const n = (prompt('Reseptin adı:', 'Mənim pizzam') || '').trim(); if (!n) return; recs.push({ name: n, cfg: JSON.parse(JSON.stringify(C)) }); save('forno_rec', recs); renderRecs(); toast('Resept yadda saxlandı') };
function renderMenu() {
    $('#mgrid').innerHTML = PRE.map((p, i) => ({ p, i })).filter(({ i }) => mf !== 'fav' || favs.includes(i)).map(({ p, i }) => {
        const c = p[2], { p: pc, k } = calc(c);
        return `<article class="pc"><div class="mini">${pizzaSVG(c)}</div><h3>${p[0]}</h3><p>${p[1]}</p><div class="mt">${lines(c)[2].replace('Əlavələr: ', 'Tərkib: ')} · Sous: ${SM[c.sauce][1]}</div><div class="mt">25–40 sm · ${k} kkal (orta, 30 sm)</div>
  <div class="ft"><span class="pp">${fmt(pc)}</span><label><input type="checkbox" data-cmp="${i}" ${cmp.includes(i) ? 'checked' : ''} style="width:auto"> Müqayisə</label></div>
  <div class="acts"><button class="btn pri" data-a="padd" data-i="${i}">Səbətə</button><button class="btn" data-a="pcust" data-i="${i}">Fərdiləşdir</button><button class="btn" data-a="fav" data-i="${i}" aria-label="Sevimli">${favs.includes(i) ? '♥' : '♡'}</button></div></article>`
    }).join('') || '<p class="empty">Sevimli pizza yoxdur. ♡ düyməsi ilə əlavə et.</p>'
}
$('#mt').onclick = e => { const b = e.target.closest('button'); if (!b) return; mf = b.dataset.f; $$('#mt button').forEach(x => x.classList.toggle('on', x === b)); renderMenu() };
$('#mgrid').addEventListener('change', e => {
    const i = e.target.dataset.cmp; if (i == null) return; const n = +i;
    if (e.target.checked) { if (cmp.length >= 3) { e.target.checked = false; return toast('Ən çox 3 pizza müqayisə olunur') } cmp.push(n) } else cmp = cmp.filter(x => x !== n); $('#cc').textContent = cmp.length
});
$('#cmpBtn').onclick = () => {
    if (cmp.length < 2) return toast('Ən azı 2 pizza seç');
    const rows = [['Qiymət (30 sm)', p => fmt(calc(p[2]).p)], ['Kalori (30 sm)', p => calc(p[2]).k + ' kkal'], ['Sous', p => SM[p[2].sauce][1]], ['Pendir', p => p[2].cheese.map(i => CM[i][1]).join(', ') || '—'], ['Tərkib', p => p[2].top.map(i => TM[i][1]).join(', ') || '—']];
    dialog(`<h2>Müqayisə</h2><table><tr><th></th>${cmp.map(i => `<th>${PRE[i][0]}</th>`).join('')}</tr>${rows.map(r => `<tr><td>${r[0]}</td>${cmp.map(i => `<td>${r[1](PRE[i])}</td>`).join('')}</tr>`).join('')}</table>`)
};
function renderOther() {
    const cats = [...new Set(OTHER.map(o => o[0]))];
    $('#ot').innerHTML = cats.map(c => `<button data-c="${c}" class="${c === otab ? 'on' : ''}">${c}</button>`).join('');
    $('#ogrid').innerHTML = OTHER.map((o, i) => ({ o, i })).filter(({ o }) => o[0] === otab).map(({ o, i }) => `<article class="pc"><div class="em">${o[4]}</div><h3>${o[1]}</h3><div class="mt">${o[3]} kkal</div><div class="ft"><span class="pp">${fmt(o[2])}</span><button class="btn pri" data-a="oadd" data-i="${i}">Səbətə</button></div></article>`).join('')
}
$('#ot').onclick = e => { const b = e.target.closest('button'); if (!b) return; otab = b.dataset.c; renderOther() };

// ---------- Səbət ----------
let cart = LS('forno_cart', []), promo = LS('forno_promo', null);
function addCart(it) { const e = cart.find(x => x.k === it.k); e ? e.qty++ : cart.push({ ...it, qty: 1 }); persist(); toast('Səbətə əlavə olundu') }
function persist() { save('forno_cart', cart); save('forno_promo', promo); renderCart() }
const open = o => { $('#cart').classList.toggle('open', o); $('#ov').classList.toggle('on', o) };
function renderCart() {
    $('#cnt').textContent = cart.reduce((a, x) => a + x.qty, 0);
    $('#items').innerHTML = cart.length ? cart.map((x, i) => `<div class="ci"><div class="th">${x.cfg ? pizzaSVG(x.cfg) : x.em}</div><div class="cd"><b>${x.name}</b>${x.lines.map(l => `<small>${l}</small>`).join('')}<div class="q"><button data-a="dec" data-i="${i}" aria-label="Azalt">−</button><span>${x.qty}</span><button data-a="inc" data-i="${i}" aria-label="Artır">+</button><button class="rm" data-a="rm" data-i="${i}">Sil</button></div></div><div class="cp">${fmt(x.unit * x.qty)}</div></div>`).join('') : '<p class="empty">Səbət boşdur. Pizzanı hazırla və ya menyudan seç.</p>';
    const sub = cart.reduce((a, x) => a + x.unit * x.qty, 0), disc = promo ? sub * PROMOS[promo] : 0, del = !cart.length || sub - disc >= 35 ? 0 : 2.5;
    $('#sum').innerHTML = `<div><span>Məbləğ</span><span>${fmt(sub)}</span></div>${promo ? `<div><span>Promo ${promo} (−${PROMOS[promo] * 100}%)</span><span>−${fmt(disc)}</span></div>` : ''}<div><span>Çatdırılma ${del || !cart.length ? '' : '(35 ₼-dən pulsuz)'}</span><span>${del ? fmt(del) : 'Pulsuz'}</span></div><div class="tot"><span>Yekun</span><span>${fmt(sub - disc + del)}</span></div>`;
}
$('#addP').onclick = () => addCart({ k: ckey(C), name: C.name || 'Fərdi pizza', lines: lines(C), unit: calc(C).p, cfg: JSON.parse(JSON.stringify(C)) });
$('#pa').onclick = () => { const v = $('#pc').value.trim().toUpperCase(); if (PROMOS[v]) { promo = v; persist(); toast('Promo tətbiq olundu') } else toast('Promo kod yanlışdır') };
$('#clr').onclick = () => { cart = []; promo = null; persist() };
$('#cartBtn').onclick = () => open(true); $('#cx').onclick = $('#ov').onclick = () => open(false);
$('#ord').onclick = () => {
    if (!cart.length) return toast('Səbət boşdur');
    if (!/^\+?[0-9 ()-]{9,}$/.test($('#ph').value.trim())) return toast('Telefon nömrəsini düzgün yaz');
    if ($('#ad').value.trim().length < 5) return toast('Çatdırılma ünvanını yaz');
    const id = 'FRN-' + Math.floor(1000 + Math.random() * 9000), tot = $$('#sum span').pop().textContent;
    dialog(`<h2>Demo sifariş qəbul edildi</h2><p>Nömrə: <b>${id}</b> · Yekun: <b>${tot}</b></p><p style="color:var(--mut);margin-top:8px">Bu, demo layihədir: sifariş heç bir restorana göndərilmir və ödəniş alınmır.</p>`);
    cart = []; promo = null; persist(); open(false)
};

// ---------- Ümumi hadisələr ----------
function dialog(h) { const d = $('#dlg'); d.innerHTML = h + '<br><button class="btn" data-a="close">Bağla</button>'; d.showModal() }
let tm; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(tm); tm = setTimeout(() => t.classList.remove('show'), 1900) }
document.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a, i = +b.dataset.i;
    if (a === 'close') $('#dlg').close();
    else if (a === 'padd') { const p = PRE[i], c = JSON.parse(JSON.stringify(p[2])); addCart({ k: ckey(c), name: p[0], lines: lines(c), unit: calc(c).p, cfg: c }) }
    else if (a === 'pcust') { C = JSON.parse(JSON.stringify(PRE[i][2])); C.name = PRE[i][0]; update(); $('#lab').scrollIntoView() }
    else if (a === 'fav') { favs = favs.includes(i) ? favs.filter(x => x !== i) : [...favs, i]; save('forno_fav', favs); renderMenu() }
    else if (a === 'oadd') { const o = OTHER[i]; addCart({ k: 'o' + i, name: o[1], lines: [o[0] + ' · ' + o[3] + ' kkal'], unit: o[2], em: o[4] }) }
    else if (a === 'inc') { cart[i].qty++; persist() }
    else if (a === 'dec') { cart[i].qty > 1 ? cart[i].qty-- : cart.splice(i, 1); persist() }
    else if (a === 'rm') { cart.splice(i, 1); persist() }
    else if (a === 'lrec') { C = JSON.parse(JSON.stringify(recs[i].cfg)); C.name = recs[i].name; update() }
    else if (a === 'drec') { recs.splice(i, 1); save('forno_rec', recs); renderRecs() }
});
if (promo && !PROMOS[promo]) promo = null;
renderMenu(); renderOther(); renderRecs(); renderCart(); update();