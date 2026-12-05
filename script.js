/* =========================================================
   PORTOFOLIO RAIHAN AKHDAN FADHILLAH
   DAFTAR ISI
    0. Konfigurasi Firebase   (WAJIB DIISI)
    1. Helper
    2. Dynamic island
    3. Scroll, tema, tahun
    4. Efek mengetik
    5. Marquee & skill rings
    6. Reveal & counter
    7. Filter & spotlight proyek
    8. Folder (Sertifikat, Pengalaman, Gallery)
    9. Zoom gambar
   10. Upload admin (JPG, PNG, PDF)
   11. Komentar publik
   12. Login admin
   13. Koneksi Firebase
   14. Efek 3D latar, kursor, dan tilt
   ========================================================= */

/* ===== 0. KONFIGURASI FIREBASE =====
   Salin dari: Firebase Console > Project settings > Your apps > Web app > Config */
// Import the functions you need from the SDKs you need

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCVAW2oq1BpBbSnnzhhf5ENe3Rofwj1HJM",
  authDomain: "portofolioraihan-3d375.firebaseapp.com",
  projectId: "portofolioraihan-3d375",
  storageBucket: "portofolioraihan-3d375.firebasestorage.app",
  messagingSenderId: "369020791337",
  appId: "1:369020791337:web:03333ac4962fbcb1294a38"
};

const FIREBASE_SDK = 'https://www.gstatic.com/firebasejs/12.18.0/';
const PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';

/* ===== 1. HELPER ===== */
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const mk = (tag, cls, text) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text != null) el.textContent = text;
  return el;
};
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

let fb = null;       // koneksi Firebase (null = belum tersambung)
let isAdmin = false; // true hanya setelah admin login

/* ===== 2. DYNAMIC ISLAND ===== */
const isl = $('#island'), burger = $('#burger');
const setOpen = open => {
  isl.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
};
burger.onclick = () => setOpen(!isl.classList.contains('open'));
if (matchMedia('(hover:hover)').matches) {
  isl.onmouseenter = () => setOpen(true);
  isl.onmouseleave = () => setOpen(false);
}
$$('.links a').forEach(a => (a.onclick = () => setOpen(false)));
document.addEventListener('click', e => { if (!isl.contains(e.target)) setOpen(false); });

/* ===== 3. SCROLL, TEMA, TAHUN ===== */
const names = { home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects', folders: 'Arsip', contact: 'Kontak' };
const secs = $$('main section');
let currentSection = '';
addEventListener('scroll', () => {
  let id = secs[0].id;
  secs.forEach(s => { if (scrollY >= s.offsetTop - 220) id = s.id; });
  if (id !== currentSection) {
    currentSection = id;
    $('#nowtxt').textContent = names[id];
    isl.classList.remove('pulse');
    void isl.offsetWidth; // ulangi animasi
    isl.classList.add('pulse');
    $$('.links a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
  }
  $('#top').classList.toggle('show', scrollY > 600);
}, { passive: true });

$('#top').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
$('#theme').onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
};
$('#year').textContent = new Date().getFullYear();

/* ===== 4. EFEK MENGETIK ===== */
const roles = ['Web Developer', 'Editing Video', 'Photography', 'Designer'];
let roleIndex = 0, charIndex = 0, deleting = false;
(function type() {
  const word = roles[roleIndex];
  $('#typed').textContent = word.slice(0, charIndex);
  charIndex += deleting ? -1 : 1;
  let delay = deleting ? 40 : 90;
  if (!deleting && charIndex > word.length) {
    deleting = true;
    delay = 1400;
  } else if (deleting && charIndex < 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    charIndex = 0;
    delay = 300;
  }
  setTimeout(type, delay);
})();

/* ===== 5. MARQUEE & SKILL RINGS ===== */
const techs = ['HTML5', 'CSS3', 'JavaScript', 'Tailwind', 'Premiere Pro', 'Canva', 'Adobe Illustrator', 'Firebase Console', 'MySQL'];
$('#track').innerHTML = [...techs, ...techs].map(t => `<span>${t}</span>`).join('');

const skills = [
  ['HTML & CSS', 65],
  ['JavaScript', 60],
  ['Editing', 85],
  ['Figma', 20],
  ['Canva', 85],
  ['Photoshop', 50],
  ['Illustrator', 70]
];
$('#rings').innerHTML = skills.map(([name, pct]) => `
  <div class="card p-5 text-center reveal">
    <div class="relative mx-auto" style="max-width:7.5rem">
      <svg class="ring-svg" viewBox="0 0 80 80">
        <circle class="bg" cx="40" cy="40" r="32" pathLength="100"/>
        <circle class="fg" cx="40" cy="40" r="32" pathLength="100" data-p="${pct}"/>
      </svg>
      <b class="absolute inset-0 grid place-items-center text-xl">${pct}%</b>
    </div>
    <p class="font-bold mt-3 text-sm">${name}</p>
  </div>`).join('');

/* ===== 6. REVEAL & COUNTER ===== */
function animateCount(el) {
  clearInterval(el.timer);
  const target = +el.dataset.value || 0;
  let value = 0;
  const show = () => (el.textContent = value + (value ? '+' : ''));
  show();
  if (!target) return;
  el.timer = setInterval(() => {
    value++;
    show();
    if (value >= target) clearInterval(el.timer);
  }, Math.max(30, 600 / target));
}

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  const el = entry.target;
  el.classList.add('in');
  $$('.fg', el).forEach(c => (c.style.strokeDashoffset = 100 - c.dataset.p));
  $$('[data-count]', el).forEach(n => { n.seen = true; animateCount(n); });
  observer.unobserve(el);
}), { threshold: .15 });
$$('.reveal').forEach(el => observer.observe(el));

/* ===== 7. FILTER & SPOTLIGHT PROYEK ===== */
$('#filters').onclick = e => {
  const btn = e.target.closest('.filter');
  if (!btn) return;
  $$('.filter').forEach(x => x.classList.toggle('active', x === btn));
  $$('.proj').forEach(p => p.classList.toggle('hide', btn.dataset.f !== 'all' && p.dataset.c !== btn.dataset.f));
  $('#noproj').hidden = $$('.proj:not(.hide)').length > 0;
};
$$('.proj').forEach(p => p.addEventListener('pointermove', e => {
  const r = p.getBoundingClientRect();
  p.style.setProperty('--mx', e.clientX - r.left + 'px');
  p.style.setProperty('--my', e.clientY - r.top + 'px');
}));

/* ===== 8. FOLDER ===== */
const isPdf = x => /\.pdf($|\?)/i.test(x.url);
const dlg = $('#fdlg'), fgrid = $('#fgrid'), fview = $('#fview'), fback = $('#fback');
const staticFiles = {}; // dari atribut data-files
const cloudFiles = {};  // dari Firestore
let currentKey = null, viewIndex = -1;

const folderEl = key => $(`.folder[data-key="${key}"]`);
const filesOf = key => [...staticFiles[key], ...(cloudFiles[key] || [])];

// PDF beberapa halaman tetap dihitung sebagai 1 berkas
const countOf = key => new Set(filesOf(key).map(x => x.group || x.url)).size;

// Angka di bagian About mengikuti isi folder
function syncStats() {
  $$('[data-source]').forEach(el => {
    const total = countOf(el.dataset.source);
    const value = total || +el.dataset.count || 0; // folder kosong: pakai nilai awal
    if (+el.dataset.value === value) return;
    el.dataset.value = value;
    if (el.seen) animateCount(el);
  });
  $('#chipProj').textContent = (countOf('gallery') || 1) + '+';
}

function paintFolder(folder) {
  const key = folder.dataset.key, list = filesOf(key), box = $('.fd-pics', folder);
  box.textContent = '';
  for (let i = 0; i < 3; i++) {
    const pic = mk('div', 'pic'), x = list[i];
    if (!x) pic.classList.add('empty');
    else if (isPdf(x)) pic.append(mk('b', '', 'PDF'), mk('small', '', x.name));
    else {
      const img = new Image();
      img.src = x.url;
      img.alt = x.name;
      pic.append(img);
    }
    box.append(pic);
  }
  $('.fd-count', folder).textContent = countOf(key) + ' berkas';
}

function renderDialog() {
  const list = filesOf(currentKey);
  viewIndex = -1;
  fgrid.textContent = '';
  fgrid.hidden = false;
  fview.hidden = true;
  fback.hidden = true;
  $('#faddWrap').hidden = !isAdmin;

  if (!list.length) {
    const msg = isAdmin
      ? 'Folder masih kosong. Klik “Tambah file” untuk mengunggah JPG, PNG, atau PDF.'
      : 'Belum ada berkas di folder ini.';
    fgrid.append(mk('p', 'fd-empty', msg));
  }

  list.forEach((x, i) => {
    const item = mk('div', 'fd-item');
    item.tabIndex = 0;
    if (isPdf(x)) item.append(mk('span', 'pdf', 'PDF'));
    else {
      const img = new Image();
      img.src = x.url;
      img.alt = x.name;
      item.append(img);
    }
    item.append(mk('span', 'nm', x.name));

    // Tombol ubah nama & hapus hanya untuk admin
    if (isAdmin && x.id) {
      const del = mk('button', 'del', '✕'), ren = mk('button', 'ren', '✎');
      del.type = ren.type = 'button';
      del.setAttribute('aria-label', 'Hapus ' + x.name);
      ren.setAttribute('aria-label', 'Ubah nama ' + x.name);
      del.onclick = e => {
        e.stopPropagation();
        if (confirm(`Hapus "${x.name}"?`)) {
          fb.deleteDoc(fb.doc(fb.db, 'files', x.id)).catch(() => alert('Gagal menghapus.'));
        }
      };
      ren.onclick = e => {
        e.stopPropagation();
        const name = prompt('Nama berkas:', x.name)?.trim();
        if (name) {
          fb.updateDoc(fb.doc(fb.db, 'files', x.id), { name: name.slice(0, 120) }).catch(() => alert('Gagal mengubah nama.'));
        }
      };
      item.append(del, ren);
    }

    item.onclick = () => openFile(i);
    item.onkeydown = e => { if (e.key === 'Enter' && e.target === item) openFile(i); };
    fgrid.append(item);
  });
}

function openFile(i) {
  const list = filesOf(currentKey), x = list[i];
  if (!x) return;
  if (isPdf(x)) { window.open(x.url, '_blank', 'noopener'); return; } // PDF permanen
  viewIndex = i;
  fgrid.hidden = true;
  fview.hidden = false;
  fback.hidden = false;
  $('#zimg').src = x.url;
  $('#zimg').alt = x.name;
  $('#zname').textContent = `${x.name} (${i + 1}/${list.length})`;
  resetZoom();
}

function openFolder(folder) {
  currentKey = folder.dataset.key;
  $('#ftitle').textContent = folder.dataset.title;
  renderDialog();
  folder.classList.add('open');
  dlg.showModal();
}

function refreshFolders() {
  $$('.folder').forEach(paintFolder);
  syncStats();
  if (!dlg.open) return;
  const viewing = viewIndex >= 0 && filesOf(currentKey)[viewIndex];
  if (!viewing) renderDialog();
}

fback.onclick = renderDialog;
$('#fclose').onclick = () => dlg.close();
dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
dlg.onclose = () => $$('.folder').forEach(f => f.classList.remove('open'));

$$('.folder').forEach(folder => {
  const scene = $('.fd-scene', folder);
  staticFiles[folder.dataset.key] = (folder.dataset.files || '')
    .split(',').map(u => u.trim()).filter(Boolean)
    .map(url => ({ name: decodeURIComponent(url.split('/').pop()), url }));

  folder.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') folder.classList.add('hot'); });
  folder.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = folder.getBoundingClientRect();
    scene.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 16 + 'deg');
    scene.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 12 + 'deg');
  });
  folder.addEventListener('pointerleave', () => {
    folder.classList.remove('hot');
    scene.style.setProperty('--rx', '0deg');
    scene.style.setProperty('--ry', '0deg');
  });
  folder.addEventListener('click', () => openFolder(folder));
  folder.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFolder(folder); }
  });
});
refreshFolders();

/* ===== 9. ZOOM GAMBAR =====
   Roda mouse, tombol + / −, klik 2x, cubit (HP), dan geser */
const stage = $('#zstage'), zimg = $('#zimg');
const pointers = new Map();
let scale = 1, panX = 0, panY = 0, pinchDistance = 0;

function applyZoom() {
  scale = Math.min(5, Math.max(1, scale));
  const maxX = stage.clientWidth * (scale - 1) / 2, maxY = stage.clientHeight * (scale - 1) / 2;
  panX = Math.min(maxX, Math.max(-maxX, panX));
  panY = Math.min(maxY, Math.max(-maxY, panY));
  zimg.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
  stage.classList.toggle('zoomed', scale > 1);
  $('#zreset').textContent = Math.round(scale * 100) + '%';
}
function resetZoom() { scale = 1; panX = panY = 0; pointers.clear(); applyZoom(); }
function zoomBy(factor) { scale *= factor; applyZoom(); }
function step(dir) {
  const total = filesOf(currentKey).length;
  if (total) openFile((viewIndex + dir + total) % total);
}

$('#zin').onclick = () => zoomBy(1.3);
$('#zout').onclick = () => zoomBy(1 / 1.3);
$('#zreset').onclick = resetZoom;
$('#zprev').onclick = () => step(-1);
$('#znext').onclick = () => step(1);
stage.addEventListener('wheel', e => { e.preventDefault(); zoomBy(e.deltaY < 0 ? 1.15 : 1 / 1.15); }, { passive: false });
stage.ondblclick = () => (scale > 1 ? resetZoom() : zoomBy(2.5));

const distance = () => {
  const [a, b] = [...pointers.values()];
  return Math.hypot(a.x - b.x, a.y - b.y);
};
stage.addEventListener('pointerdown', e => {
  stage.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 2) pinchDistance = distance();
});
stage.addEventListener('pointermove', e => {
  const prev = pointers.get(e.pointerId);
  if (!prev) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 2) {
    const d = distance();
    if (pinchDistance) zoomBy(d / pinchDistance);
    pinchDistance = d;
  } else if (scale > 1) {
    panX += e.clientX - prev.x;
    panY += e.clientY - prev.y;
    applyZoom();
  }
});
['pointerup', 'pointercancel'].forEach(type => stage.addEventListener(type, e => pointers.delete(e.pointerId)));
dlg.addEventListener('keydown', e => {
  if (viewIndex < 0) return;
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
  if (e.key === '+' || e.key === '=') zoomBy(1.3);
  if (e.key === '-') zoomBy(1 / 1.3);
});

/* ===== 10. UPLOAD ADMIN =====
   File disimpan sebagai gambar di Firestore (maks. 1 MB per dokumen),
   jadi tidak perlu Firebase Storage. PDF otomatis diubah menjadi gambar. */
const MAX_CHARS = 900000;

// Perkecil gambar sampai muat di satu dokumen Firestore
function toDataUrl(source, width, height) {
  let side = 2000, quality = .9, url;
  do {
    const ratio = Math.min(1, side / Math.max(width, height));
    const canvas = mk('canvas');
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff'; // latar putih untuk PNG transparan
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
    url = canvas.toDataURL('image/jpeg', quality);
    side *= .85;
    quality = Math.max(.6, quality - .05);
  } while (url.length > MAX_CHARS);
  return url;
}

const loadScript = src => new Promise((resolve, reject) => {
  const s = mk('script');
  s.src = src;
  s.onload = resolve;
  s.onerror = reject;
  document.head.append(s);
});

async function pdfToImages(file) {
  if (!window.pdfjsLib) await loadScript(PDFJS + 'pdf.min.js');
  pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js';
  const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false }).promise;
  const pages = [];
  for (let n = 1; n <= Math.min(pdf.numPages, 10); n++) {
    const page = await pdf.getPage(n);
    const base = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale: 2000 / Math.max(base.width, base.height) });
    const canvas = mk('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
    pages.push(toDataUrl(canvas, canvas.width, canvas.height));
  }
  return pages;
}

async function imageToDataUrl(file) {
  const bitmap = await createImageBitmap(file);
  return toDataUrl(bitmap, bitmap.width, bitmap.height);
}

$('#fadd').onchange = async e => {
  if (!isAdmin) return;
  const key = currentKey, label = $('#faddText');
  const files = [...e.target.files];
  e.target.value = '';
  for (const [i, file] of files.entries()) {
    label.textContent = `Mengunggah ${i + 1}/${files.length}…`;
    try {
      const pdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
      if (!pdf && !/^image\/(png|jpeg)$/.test(file.type)) throw new Error('Format harus JPG, PNG, atau PDF.');
      const images = pdf ? await pdfToImages(file) : [await imageToDataUrl(file)];
      const group = Date.now() + '-' + i;
      const title = file.name.replace(/\.[^.]+$/, '').slice(0, 100);
      for (const [p, url] of images.entries()) {
        await fb.addDoc(fb.collection(fb.db, 'files'), {
          folder: key,
          name: images.length > 1 ? `${title} (hal. ${p + 1})` : title,
          url,
          group,
          ts: Date.now() + p
        });
      }
    } catch (err) {
      alert(`Gagal mengunggah ${file.name}: ${err.message}`);
    }
  }
  label.textContent = '+ Tambah file';
};

/* ===== 11. KOMENTAR PUBLIK ===== */
const EMO = ['😎', '🤩', '🔥', '💙', '🚀', '🌟'];
let emo = EMO[0], comments = [];
$('#emos').innerHTML = EMO.map((e, i) => `<button type="button" class="emo${i ? '' : ' on'}">${e}</button>`).join('');
$('#emos').onclick = e => {
  const btn = e.target.closest('.emo');
  if (!btn) return;
  emo = btn.textContent;
  $$('.emo').forEach(x => x.classList.toggle('on', x === btn));
};

const ago = ts => {
  const s = (Date.now() - ts) / 1000;
  if (s < 60) return 'baru saja';
  if (s < 3600) return Math.floor(s / 60) + ' menit lalu';
  if (s < 86400) return Math.floor(s / 3600) + ' jam lalu';
  return Math.floor(s / 86400) + ' hari lalu';
};

function renderComments() {
  const box = $('#clist');
  box.textContent = '';
  $('#ccount').textContent = comments.length + ' komentar';
  if (!comments.length) {
    box.append(mk('p', 'muted text-sm', 'Belum ada komentar. Jadilah yang pertama!'));
    return;
  }
  comments.forEach(c => {
    const card = mk('div', 'cm');
    const body = mk('div');
    body.style.cssText = 'min-width:0;flex:1';
    const head = mk('div', 'flex justify-between gap-2 items-baseline');
    head.append(mk('b', '', c.name), mk('span', 'muted text-xs', ago(c.ts)));
    const text = mk('p', 'text-sm mt-1', c.text);
    text.style.overflowWrap = 'anywhere';
    body.append(head, text);
    if (isAdmin && c.id) {
      const del = mk('button', 'muted text-xs underline mt-1', 'Hapus');
      del.onclick = () => fb.deleteDoc(fb.doc(fb.db, 'comments', c.id)).catch(() => alert('Gagal menghapus.'));
      body.append(del);
    }
    card.append(mk('div', 'av', c.emoji || '😎'), body);
    box.append(card);
  });
}
renderComments();

$('#form').onsubmit = async e => {
  e.preventDefault();
  const name = $('#name').value.trim(), text = $('#msg').value.trim();
  $('#e1').textContent = name.length < 2 ? 'Nama minimal 2 karakter.' : '';
  $('#e2').textContent = text.length < 3 ? 'Komentar minimal 3 karakter.' : '';
  if (name.length < 2 || text.length < 3) return;

  const comment = { name, text, emoji: emo, ts: Date.now() };
  const button = $('#form button[type="submit"]');
  button.disabled = true;
  try {
    if (fb) await fb.addDoc(fb.collection(fb.db, 'comments'), comment);
    else { comments = [comment, ...comments]; renderComments(); }
    $('#msg').value = '';
  } catch (err) {
    $('#e2').textContent = 'Komentar gagal dikirim. Coba lagi nanti.';
  }
  button.disabled = false;
};

/* ===== 12. LOGIN ADMIN ===== */
const adlg = $('#adlg');
$('#adminBtn').onclick = () => {
  if (!fb) return alert('Firebase belum dikonfigurasi. Isi firebaseConfig di script.js.');
  if (fb.auth.currentUser) return fb.signOut(fb.auth);
  $('#aerr').textContent = '';
  adlg.showModal();
};
$('#acancel').onclick = () => adlg.close();
$('#aform').onsubmit = async e => {
  e.preventDefault();
  try {
    await fb.signInWithEmailAndPassword(fb.auth, $('#aemail').value.trim(), $('#apass').value);
    $('#apass').value = '';
    adlg.close();
  } catch (err) {
    $('#aerr').textContent = 'Email atau password salah.';
  }
};

/* ===== 13. KONEKSI FIREBASE ===== */
(async () => {
  const note = $('#cnote');
  if (firebaseConfig.apiKey.startsWith('ISI_')) {
    note.textContent = 'Mode lokal: Firebase belum dikonfigurasi, komentar tidak disimpan.';
    return;
  }
  try {
    const [app, store, auth] = await Promise.all(
      ['app', 'firestore', 'auth'].map(m => import(`${FIREBASE_SDK}firebase-${m}.js`))
    );
    const instance = app.initializeApp(firebaseConfig);
    fb = { ...store, ...auth, db: store.getFirestore(instance), auth: auth.getAuth(instance) };
    note.textContent = 'Komentar tersimpan dan tampil langsung untuk semua pengunjung.';

    // Berkas folder (real-time)
    fb.onSnapshot(fb.query(fb.collection(fb.db, 'files'), fb.orderBy('ts', 'desc')), snap => {
      Object.keys(cloudFiles).forEach(k => delete cloudFiles[k]);
      snap.forEach(d => {
        const data = { id: d.id, ...d.data() };
        (cloudFiles[data.folder] ||= []).push(data);
      });
      refreshFolders();
    }, err => console.error('Gagal memuat berkas:', err));

    // Komentar (real-time)
    fb.onSnapshot(fb.query(fb.collection(fb.db, 'comments'), fb.orderBy('ts', 'desc'), fb.limit(50)), snap => {
      comments = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      renderComments();
    }, () => (note.textContent = 'Gagal memuat komentar.'));

    // Admin = akun yang UID-nya terdaftar di koleksi "admins"
    fb.onAuthStateChanged(fb.auth, async user => {
      isAdmin = false;
      if (user) {
        try { isAdmin = (await fb.getDoc(fb.doc(fb.db, 'admins', user.uid))).exists(); } catch (e) {}
        if (!isAdmin) alert('Akun ini bukan admin.');
      }
      $('#adminBtn').textContent = user ? 'Keluar admin' : 'Admin';
      refreshFolders();
      renderComments();
    });
  } catch (err) {
    console.error(err);
    note.textContent = 'Tidak dapat terhubung ke Firebase.';
  }
})();

/* ===== 14. EFEK 3D LATAR, KURSOR, TILT ===== */
(() => {
  // Bola partikel 3D yang berputar
  const canvas = $('#space'), ctx = canvas.getContext('2d');
  const COUNT = innerWidth < 640 ? 220 : 500;
  const points = Array.from({ length: COUNT }, (_, i) => {
    const y = 1 - (i / (COUNT - 1)) * 2, r = Math.sqrt(1 - y * y), t = i * 2.39996;
    return [Math.cos(t) * r, y, Math.sin(t) * r];
  });
  let w, h, angle = 0, color;

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth;
    h = innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const readColor = () => (color = getComputedStyle(document.documentElement).getPropertyValue('--a').trim());

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = color;
    const radius = Math.min(w, h) * .55, tilt = scrollY * .0004;
    for (const [x, y, z] of points) {
      const x1 = x * Math.cos(angle) - z * Math.sin(angle);
      const z1 = x * Math.sin(angle) + z * Math.cos(angle);
      const y1 = y * Math.cos(tilt) - z1 * Math.sin(tilt);
      const z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt);
      const p = 2.6 / (2.6 - z2); // perspektif
      ctx.globalAlpha = .1 + (z2 + 1) * .2;
      ctx.beginPath();
      ctx.arc(w / 2 + x1 * radius * p, h / 2 + y1 * radius * p, 1.3 * p, 0, 7);
      ctx.fill();
    }
    angle += .0018;
  }

  resize();
  readColor();
  draw();
    const redraw = () => { readColor(); draw(); };
  addEventListener('resize', () => { resize(); redraw(); });
  new MutationObserver(redraw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', redraw);

  if (reduceMotion || !matchMedia('(hover:hover)').matches) return;

  // Cahaya mengikuti kursor
  addEventListener('pointermove', e => {
    $('#glow').style.setProperty('--x', e.clientX + 'px');
    $('#glow').style.setProperty('--y', e.clientY + 'px');
  }, { passive: true });

  // Kartu miring 3D saat disorot
  $$('#about .card, #skills .card, .proj').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const rx = (.5 - (e.clientY - r.top) / r.height) * 6;
      const ry = ((e.clientX - r.left) / r.width - .5) * 6;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    card.addEventListener('pointerleave', () => (card.style.transform = ''));
  });
})();

/* =========================================================
   15. ANIMASI TAMBAHAN & OPTIMASI
   (hanya ditambahkan di bagian paling bawah, kode di atas tidak diubah)
   ========================================================= */
(() => {
  const root = document.documentElement;
  const canHover = matchMedia('(hover:hover)').matches;

  // Perangkat lemah / mode hemat data -> animasi berat dimatikan
  const xLite = !!(navigator.connection && navigator.connection.saveData)
    || (navigator.hardwareConcurrency || 8) <= 2
    || (navigator.deviceMemory || 8) <= 2;
  if (xLite) root.classList.add('x-lite');

  /* ---- A. Jeda animasi saat tab tidak aktif atau bagian di luar layar ---- */
  document.addEventListener('visibilitychange', () => root.classList.toggle('x-hidden', document.hidden));
  const offIO = new IntersectionObserver(
    list => list.forEach(e => e.target.classList.toggle('x-off', !e.isIntersecting)),
    { rootMargin: '120px' }
  );
  ['#home', '.marquee', '#folderGrid', '#about'].forEach(sel => { const el = $(sel); if (el) offIO.observe(el); });

  /* ---- B. Gambar folder didecode di luar thread utama ---- */
  const asyncImg = node => {
    if (node.nodeType !== 1) return;
    (node.tagName === 'IMG' ? [node] : [...node.querySelectorAll('img')]).forEach(i => { i.decoding = 'async'; });
  };
  const imgObs = new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(asyncImg)));
  ['#folderGrid', '#fgrid'].forEach(sel => { const el = $(sel); if (el) imgObs.observe(el, { childList: true, subtree: true }); });
  $$('#folderGrid img, #fgrid img').forEach(asyncImg);

  /* ---- C. Bar progres scroll + parallax aurora (satu rAF, tanpa layout thrash) ---- */
  if (!reduceMotion) {
    const bar = mk('div');
    bar.id = 'x-prog';
    bar.setAttribute('aria-hidden', 'true');
    document.body.append(bar);
    const aurora = $('.aurora');
    let maxScroll = 1, ticking = false;
    const measure = () => { maxScroll = Math.max(1, root.scrollHeight - innerHeight); };
    const paint = () => {
      ticking = false;
      const y = scrollY;
      bar.style.transform = `scaleX(${Math.min(1, y / maxScroll)})`;
      if (aurora && y < innerHeight * 1.5) aurora.style.transform = `translate3d(0,${(y * .18).toFixed(1)}px,0)`;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
    addEventListener('resize', measure);
    new ResizeObserver(measure).observe(document.body);
    measure();
    paint();
  }

  /* ---- D. Teks section aktif di island berganti dengan transisi ---- */
  const nowTxt = $('#nowtxt');
  if (nowTxt && !reduceMotion) {
    new MutationObserver(() => nowTxt.animate(
      [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
      { duration: 350, easing: 'cubic-bezier(.2,.8,.2,1)' }
    )).observe(nowTxt, { childList: true });
  }

  /* ---- E. Angka persen skill naik dari 0 ---- */
  if (!reduceMotion) {
    const easeOut = t => 1 - Math.pow(1 - t, 3);
    const pctIO = new IntersectionObserver(list => list.forEach(e => {
      if (!e.isIntersecting) return;
      pctIO.unobserve(e.target);
      const label = $('b', e.target), target = +label.dataset.t || 0, start = performance.now();
      const tick = now => {
        const t = Math.min(1, (now - start) / 1400);
        label.textContent = Math.round(target * easeOut(t)) + '%';
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }), { threshold: .4 });
    $$('#rings .card').forEach(card => {
      const label = $('b', card);
      if (!label) return;
      label.dataset.t = parseInt(label.textContent) || 0;
      label.textContent = '0%';
      pctIO.observe(card);
    });
  }

  /* ---- F. Kartu proyek muncul ulang saat filter diganti ---- */
  const filters = $('#filters');
  if (filters && !reduceMotion) {
    filters.addEventListener('click', e => {
      if (!e.target.closest('.filter')) return;
      $$('.proj:not(.hide)').forEach((p, i) => p.animate(
        [{ opacity: 0, transform: 'translateY(18px) scale(.95)' }, { opacity: 1, transform: 'none' }],
        { duration: 450, delay: i * 60, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }
      ));
    });
  }

  /* ---- G. Riak (ripple) pada tombol ---- */
  if (!reduceMotion) {
    document.addEventListener('pointerdown', e => {
      const el = e.target.closest('.btn, .filter');
      if (!el) return;
      const r = el.getBoundingClientRect(), size = Math.max(r.width, r.height) * 2;
      const rip = mk('span', 'x-rip');
      rip.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
      el.append(rip);
      setTimeout(() => rip.remove(), 650);
    }, { passive: true });
  }

  /* ---- H. Hero: foto miring 3D mengikuti kursor + tombol magnetik (hanya desktop) ---- */
  const home = $('#home'), frame = $('.frame');
  if (home && frame && canHover && !reduceMotion && !xLite) {
    let nx = 0, ny = 0, raf = 0;
    const apply = () => {
      raf = 0;
      frame.style.setProperty('--px', nx.toFixed(3));
      frame.style.setProperty('--py', ny.toFixed(3));
      frame.style.transform = `perspective(900px) rotateX(${(-ny * 7).toFixed(2)}deg) rotateY(${(nx * 9).toFixed(2)}deg)`;
    };
    home.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      nx = (e.clientX / innerWidth - .5) * 2;
      ny = (e.clientY / innerHeight - .5) * 2;
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
    home.addEventListener('pointerleave', () => { nx = ny = 0; if (!raf) raf = requestAnimationFrame(apply); });

    $$('#home .btn').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        btn.style.translate = `${((e.clientX - r.left - r.width / 2) * .22).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * .3).toFixed(1)}px`;
      });
      btn.addEventListener('pointerleave', () => (btn.style.translate = ''));
    });
  }

  /* ---- I. Bola partikel 3D benar-benar berputar (versi hemat) ----
     Dibanding menggambar 500 titik satu per satu, di sini titik dikelompokkan per tingkat
     transparansi (6 draw call), dibatasi 30 fps, dan berhenti saat tab/dialog tidak terlihat. */
  const cv = $('#space');
  if (cv && !reduceMotion && !xLite) {
    const ctx = cv.getContext('2d');
    const N = innerWidth < 640 ? 150 : 280, BUCKETS = 6;
    const X = new Float32Array(N), Y = new Float32Array(N), Z = new Float32Array(N);
    const SX = new Float32Array(N), SY = new Float32Array(N), SR = new Float32Array(N), SB = new Uint8Array(N);
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = i * 2.39996;
      X[i] = Math.cos(t) * r; Y[i] = y; Z[i] = Math.sin(t) * r;
    }
    const fdlg = $('#fdlg'), adlg = $('#adlg');
    let color = '#38a8ff', angle = 0, tilt = 0, last = 0, ox = 0, oy = 0, tox = 0, toy = 0, raf = 0;
    const readColor = () => { color = getComputedStyle(root).getPropertyValue('--a').trim() || color; };
    readColor();
    new MutationObserver(readColor).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', readColor);
    if (canHover) addEventListener('pointermove', e => {
      tox = (e.clientX / innerWidth - .5) * -40;
      toy = (e.clientY / innerHeight - .5) * -40;
    }, { passive: true });

    const frameFn = now => {
      raf = requestAnimationFrame(frameFn);
      const dt = now - last;
      if (dt < 32) return;                      // maks. ~30 fps
      last = now;
      if (fdlg.open || adlg.open) return;       // halaman tertutup dialog: tidak perlu menggambar
      angle += Math.min(dt, 100) * .00016;
      tilt += (scrollY * .0004 - tilt) * .1;
      ox += (tox - ox) * .06; oy += (toy - oy) * .06;

      const w = innerWidth, h = innerHeight, k = cv.width / w;
      ctx.setTransform(k, 0, 0, k, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * .55, cx = w / 2 + ox, cy = h / 2 + oy;
      const ca = Math.cos(angle), sa = Math.sin(angle), ct = Math.cos(tilt), st = Math.sin(tilt);
      for (let i = 0; i < N; i++) {
        const x1 = X[i] * ca - Z[i] * sa, z1 = X[i] * sa + Z[i] * ca;
        const y1 = Y[i] * ct - z1 * st, z2 = Y[i] * st + z1 * ct;
        const p = 2.6 / (2.6 - z2);
        SX[i] = cx + x1 * R * p; SY[i] = cy + y1 * R * p; SR[i] = 1.3 * p;
        SB[i] = Math.min(BUCKETS - 1, ((z2 + 1) * .5 * BUCKETS) | 0);
      }
      ctx.fillStyle = color;
      for (let b = 0; b < BUCKETS; b++) {
        ctx.globalAlpha = .1 + ((b + .5) / BUCKETS) * .4;
        ctx.beginPath();
        for (let i = 0; i < N; i++) {
          if (SB[i] !== b) continue;
          ctx.moveTo(SX[i] + SR[i], SY[i]);
          ctx.arc(SX[i], SY[i], SR[i], 0, 6.2832);
        }
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
      else if (!raf) { last = 0; raf = requestAnimationFrame(frameFn); }
    });
    raf = requestAnimationFrame(frameFn);
  }
})();
