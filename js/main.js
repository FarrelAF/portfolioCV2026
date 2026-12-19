/* =========================================================
   LOGIKA HALAMAN — render data, modal detail, tema
   Tidak perlu diedit untuk mengganti isi (lihat data.js)
   ========================================================= */
const $ = s => document.querySelector(s);
const el = h => { const d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; };

/* ---------- Teks utama ---------- */
function renderProfile(){
  $('#brand').textContent = ME.brand;
  $('#name').textContent = ME.name;
  $('#hero-meta').textContent = ME.heroMeta;
  $('#hero-tagline').textContent = ME.heroTagline;
  $('#about-text').textContent = ME.about;
  $('#cta-title').textContent = ME.ctaTitle;
  $('#cta-text').textContent = ME.ctaText;
  $('#foot').textContent = '© ' + new Date().getFullYear() + ' ' + ME.name;

  // Foto profil (atau inisial jika kosong)
  const initials = ME.name.split(' ').map(w => w[0]).slice(0, 2).join('');
  $('#photo').innerHTML =
    (ME.photo
      ? `<img src="${ME.photo}" alt="Foto ${ME.name}">`
      : `<span class="font-black mute" style="font-size:5rem;letter-spacing:-.05em">${initials}</span>`)
    + `<div class="badge"><i></i>${ME.badge}</div>`;

  // Tombol kontak
  $('#contacts').append(el(`<a class="btn" style="border-color:var(--bg);background:var(--bg);color:var(--ink)" href="mailto:${ME.email}">${ME.email}</a>`));
  ME.links.forEach(l => $('#contacts').append(el(
    `<a class="btn" style="border-color:color-mix(in srgb,var(--bg) 50%,transparent);color:var(--bg)" href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`)));
}

/* ---------- Statistik & keahlian ---------- */
function renderStats(){
  const wins = AWARDS.filter(a => a.s === 'win').length;
  [[PROJECTS.length, STAT_LABELS.projects],
   [wins,            STAT_LABELS.wins],
   [AWARDS.length,   STAT_LABELS.awards],
   [FIELDS.length,   STAT_LABELS.fields]]
  .forEach(s => $('#stats').append(el(`<div class="stat"><b>${s[0]}</b><span class="mute text-sm">${s[1]}</span></div>`)));
}
function renderSkills(){
  SKILLS.forEach(g => $('#skills').append(el(
    `<div class="grid sm:grid-cols-[9rem_1fr] gap-2 items-start"><span class="mute text-sm pt-1">${g[0]}</span>
     <div class="flex flex-wrap gap-2">${g[1].map(x => `<span class="chip !text-[.85rem] !py-1" style="color:var(--ink)">${x}</span>`).join('')}</div></div>`)));
}

/* ---------- Daftar: proyek, prestasi, kegiatan, bidang ---------- */
function renderProjects(){
  PROJECTS.forEach((p, i) => $('#projects').append(el(
    `<div class="proj"><button class="w-full flex items-center gap-4 py-5 text-left" data-k="projects" data-i="${i}">
      <span class="mono text-sm mute w-16 shrink-0">${p.k}</span>
      <span class="text-xl md:text-3xl font-bold tracking-tight flex-1 ptitle">${p.t}</span>
      <span class="hidden sm:flex gap-2">${p.tags.map(t => `<span class="chip">${t}</span>`).join('')}</span>
      <span class="chev text-2xl mute" aria-hidden="true">↗</span></button></div>`)));
}
function renderAwards(filter){
  $('#awards').innerHTML = '';
  AWARDS.forEach((a, i) => {
    if (filter !== 'all' && a.s !== filter) return;
    $('#awards').append(el(
      `<li class="tl ${a.s}"><button class="item" data-k="awards" data-i="${i}">
        <div class="flex flex-wrap items-center gap-3"><span class="mono text-sm mute">${a.y}</span>
        <span class="chip" style="${a.s === 'win' ? 'color:var(--heat);border-color:var(--heat)' : ''}">${a.r}</span></div>
        <h3 class="text-xl font-bold mt-1">${a.t}</h3><p class="mute max-w-lg">${a.d}</p><span class="hint">Lihat detail</span></button></li>`));
  });
}
function renderActs(){
  ACTS.forEach((a, i) => $('#acts').append(el(
    `<div class="border-t line py-5"><button class="item" data-k="acts" data-i="${i}">
      <h3 class="font-bold">${a.t}</h3><p class="mute">${a.d}</p><span class="hint">Lihat detail</span></button></div>`)));
}
function renderFields(){
  FIELDS.forEach(f => $('#fields').append(el(
    `<div class="p-6 border-r border-b line"><h3 class="font-bold text-lg leading-snug">${f[0]}</h3><p class="mute mt-2 text-[.95rem]">${f[1]}</p></div>`)));
}

/* ---------- Filter prestasi ---------- */
document.querySelectorAll('.tab[data-f]').forEach(b => b.onclick = () => {
  document.querySelectorAll('.tab[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b));
  renderAwards(b.dataset.f);
});

/* ---------- Modal detail ---------- */
const M = $('#modal');
const LISTS = { awards: AWARDS, acts: ACTS, projects: PROJECTS };
let cur = { k: 'awards', i: 0, from: null };

function renderModal(){
  const L = LISTS[cur.k], it = L[cur.i], win = it.s === 'win';
  $('#m-photo').innerHTML = it.img
    ? `<img src="${it.img}" alt="${it.t}" class="w-full h-full object-cover">`
    : `<div class="text-center p-6"><div class="font-black tracking-tighter mute" style="font-size:4.5rem;line-height:1">${it.y || it.k}</div><p class="mute text-sm mt-2">Foto dokumentasi akan ditambahkan</p></div>`;
  $('#m-meta').innerHTML = it.tags
    ? `<span class="mono text-sm mute">${it.k}</span>` + it.tags.map(t => `<span class="chip">${t}</span>`).join('')
    : `<span class="mono text-sm mute">${it.y}</span><span class="chip" style="${win ? 'color:var(--heat);border-color:var(--heat)' : ''}">${it.r}</span>`;
  $('#m-title').textContent = it.t;
  $('#m-desc').textContent = it.long || it.d;
  $('#m-count').textContent = (cur.i + 1) + ' / ' + L.length;

  $('#m-more').classList.remove('open');
  $('#m-more').inert = true;
  $('#m-btn').setAttribute('aria-expanded', 'false');
  $('#m-chev').textContent = '▾';

  const box = $('#m-links'); box.innerHTML = '';
  (it.links || []).forEach(l => box.append(el(
    l.p != null
      ? `<button class="lnk" data-p="${l.p}"><span>${l.l}</span><span aria-hidden="true">→</span></button>`
      : l.u
        ? `<a class="lnk" href="${l.u}" target="_blank" rel="noopener"><span>${l.l}</span><span aria-hidden="true">↗</span></a>`
        : `<span class="lnk off"><span>${l.l}</span><span>Segera</span></span>`)));
}
function openModal(k, i, from){
  cur = { k, i, from };
  renderModal();
  M.classList.remove('hidden'); M.classList.add('flex');
  document.body.style.overflow = 'hidden';
  $('#m-close').focus();
}
function closeModal(){
  M.classList.add('hidden'); M.classList.remove('flex');
  document.body.style.overflow = '';
  if (cur.from) cur.from.focus();
}
function step(d){
  const n = LISTS[cur.k].length;
  cur.i = (cur.i + d + n) % n;
  renderModal();
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-k]');
  if (b) openModal(b.dataset.k, +b.dataset.i, b);
});
$('#m-close').onclick = closeModal;
$('#m-bg').onclick = closeModal;
$('#m-prev').onclick = () => step(-1);
$('#m-next').onclick = () => step(1);
$('#m-btn').onclick = () => {
  const o = $('#m-more').classList.toggle('open');
  $('#m-more').inert = !o;
  $('#m-btn').setAttribute('aria-expanded', o);
  $('#m-chev').textContent = o ? '▴' : '▾';
};
$('#m-links').addEventListener('click', e => {
  const b = e.target.closest('[data-p]');
  if (b) openModal('projects', +b.dataset.p, cur.from);
});
document.addEventListener('keydown', e => {
  if (M.classList.contains('hidden')) return;
  if (e.key === 'Escape') closeModal();
  else if (e.key === 'ArrowLeft') step(-1);
  else if (e.key === 'ArrowRight') step(1);
  else if (e.key === 'Tab') { // jebakan fokus di dalam modal
    const f = [...M.querySelectorAll('button,a[href]')].filter(x => !x.closest('[inert]'));
    const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});

/* ---------- Efek miring pada foto ---------- */
function initPhotoTilt(){
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const pw = document.querySelector('.photo-wrap'), ph = $('#photo');
  pw.addEventListener('pointermove', e => {
    const r = pw.getBoundingClientRect(),
          x = (e.clientX - r.left) / r.width - .5,
          y = (e.clientY - r.top) / r.height - .5;
    ph.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  });
  pw.addEventListener('pointerleave', () => { ph.style.transform = ''; });
}

/* ---------- Tema terang/gelap ---------- */
function initTheme(){
  let saved = null; try { saved = localStorage.getItem('theme'); } catch (e) {}
  if (saved) document.documentElement.dataset.theme = saved;
  $('#theme').onclick = () => {
    const isDark = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() === '#0D1117';
    const next = isDark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  };
}

/* ---------- Jalankan ---------- */
renderProfile();
renderStats();
renderSkills();
renderProjects();
renderAwards('all');
renderActs();
renderFields();
initPhotoTilt();
initTheme();
