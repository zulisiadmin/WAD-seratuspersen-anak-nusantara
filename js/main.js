/* ====== DATA: gambar per tab + deskripsi ====== */
const DATA = {
konsumsi: {
    desc: 'Kami menyediakan bahan makanan laut segar asli dari laut Indonesia yang telah dibersihkan dan diolah dengan baik',
    images: [
    '../img/produk-1.png', // udang
    '../img/produk-2.png', // ikan 1
    '../img/produk-3.png', // tuna
    '../img/produk-4.png',  // ikan 2
    '../img/produk-5.png', // udang
    '../img/produk-6.png', // ikan 1
    '../img/produk-7.png', // tuna
    '../img/produk-8.png',  // ikan 2
    '../img/produk-1.png', // udang
    '../img/produk-2.png', // ikan 1
    '../img/produk-3.png', // tuna
    '../img/produk-4.png',  // ikan 2
    '../img/produk-5.png', // udang
    '../img/produk-6.png', // ikan 1
    '../img/produk-7.png', // tuna
    '../img/produk-8.png'  // ikan 2
    ]
},
umpan: {
    desc: 'Ikan beku untuk umpan dengan standar kualitas ekspor untuk pabrik dan kebutuhan profesional.',
    images: [
    '../img/produk-v1.png', // udang
    '../img/produk-4.png', // ikan 1
    ]
}
};

/* ====== TABS ====== */
const tabs = document.querySelectorAll('.tab');
let currentTab = 'konsumsi';

const descEls = {
  konsumsi: document.getElementById('desc-konsumsi'),
  umpan: document.getElementById('desc-umpan')
};

function setActiveTab(t){
  tabs.forEach(x=>{x.classList.remove('active'); x.setAttribute('aria-selected','false')});
  t.classList.add('active'); t.setAttribute('aria-selected','true');
}

function setActiveDesc(key){
  Object.values(descEls).forEach(el=>el.classList.remove('active'));
  descEls[key].classList.add('active');
}

tabs.forEach(t=>{
  t.addEventListener('click', ()=>{
    currentTab = t.dataset.tab;
    setActiveTab(t);
    setActiveDesc(currentTab);
    buildSlides();   // fungsi slider milikmu
    resetSlider();   // fungsi slider milikmu
  });
});


/* ====== SLIDER INFINITE TANPA BOUNCE ====== */
const slider = document.getElementById('slider');
const track  = document.getElementById('track');
const prevBtn = slider.querySelector('.prev');
const nextBtn = slider.querySelector('.next');

const GAP = 34;
let index = 0;      // index di track (termasuk klon)
let total = 0;      // jumlah item asli
let slides = [];
let leftPos = [];

function buildSlides(){
  track.innerHTML = '';
  const srcs = DATA[currentTab].images;
  total = srcs.length;

  // render tiga set: [asli][asli][asli]
  [...srcs, ...srcs, ...srcs].forEach((src, i)=>{
    const d = document.createElement('div');
    d.className='slide';

    // <a> ke halaman detail (pakai query param opsional)
    const a = document.createElement('a');
    a.href = `detail-produk.html?tab=${encodeURIComponent(currentTab)}&i=${i % total}`;

    const img = document.createElement('img');
    img.src = src;
    img.alt = 'produk';

    a.appendChild(img);
    d.appendChild(a);
    track.appendChild(d);
  });

  slides = Array.from(track.children);

  waitImages(slides).then(()=>{
    measurePositions();
    index = total;     // mulai dari set tengah
    jumpTo(index);
  });
}

function waitImages(nodes){
  const imgs = nodes.map(n=>n.querySelector('img'));
  const pend = imgs.filter(i=>!i.complete);
  if (!pend.length) return Promise.resolve();
  return new Promise(r=>{
    let done=0; pend.forEach(i=>i.addEventListener('load',()=>{ if(++done===pend.length) r(); },{once:true}));
  });
}

function measurePositions(){
  leftPos = [];
  let acc=0;
  slides.forEach(s=>{
    leftPos.push(acc);
    acc += s.getBoundingClientRect().width + GAP;
  });
}

function setTransform(i){ track.style.transform = `translateX(${-leftPos[i]}px)`; }
function jumpTo(i){
  track.style.transition = 'none';
  setTransform(i);
  // re-enable transition di frame berikutnya
  requestAnimationFrame(()=>{ track.style.transition = 'transform .45s ease'; });
}

/* === handler NEXT / PREV tanpa bounce === */
function goNext(){
  // jika di item terakhir set tengah, loncat dulu ke set kiri (index - total) tanpa animasi
  if (index === total*2 - 1) {
    jumpTo(index - total);  // posisi identik tapi di set kiri
    index = index - total;  // update index internal
    // force reflow supaya next animasi kebaca sebagai frame baru
    void track.offsetWidth;
  }
  index++;
  setTransform(index); // transisi aktif -> lanjut ke kanan
}

function goPrev(){
  // jika di item pertama set tengah, loncat dulu ke set kanan (index + total)
  if (index === total) {
    jumpTo(index + total);
    index = index + total;
    void track.offsetWidth;
  }
  index--;
  setTransform(index); // transisi aktif -> lanjut ke kiri
}

/* event */
prevBtn.onclick = goPrev;
nextBtn.onclick = goNext;

window.addEventListener('resize', () => {
  measurePositions();
  jumpTo(index);
});

/* init */
buildSlides();

// GANTI seluruh qData jadi:
const qData = [
  {
    title: 'Kualitas',
    // pakai HTML agar 2 paragraf bisa tampil
    body: `
      <p>Di era di mana tuntutan konsumen terhadap kualitas tidak pernah setinggi ini, Perusahaan Sans berada di garis depan semua inisiatif terkini untuk menjaga kualitas.</p>
      <p>Perusahaan Sans menyadari pentingnya menerapkan sistem pemantauan yang memadai untuk memastikan kualitas yang baik. Oleh karena itu, kami bekerja sama erat dengan pemasok, produsen, dan kapal pukat dalam hal manajemen kualitas agar kami dapat menjamin kualitas produk terbaik bagi pelanggan kami.</p>
      <p>Sistem Penjaminan Mutu berlaku untuk semua kegiatan Perusahaan Sans, dan telah dikembangkan sesuai dengan persyaratan HACCP.</p>
    `,
    img: '../img/side-img-1.png'
  },
  {
    title: 'Kami Peduli',
    body: `<p>Perusahaan Sans berkomitmen untuk membeli dan menyediakan makanan laut yang bersumber secara bertanggung jawab. Kami yakin dapat memenuhi kebutuhan makanan laut pelanggan kami tanpa mengorbankan kesehatan ikan di lautan kita di masa depan.</p>
            <p>Kami hanya mengambil sumber dari perikanan dengan kualitas terbaik, sehingga Anda dapat menikmati hidangan laut yang lezat, mendukung praktik yang bertanggung jawab terhadap lingkungan dan sosial, serta membantu menjaga lautan kita agar tetap berkembang selama bertahun-tahun yang akan datang.</p>`,
    img: '../img/side-img-2.png'
  }
];

// --- renderer (ganti bagian klik dot) ---
const qImg   = document.getElementById('qlt-img');
const qTitle = document.getElementById('qlt-title');
const qBody  = document.getElementById('qlt-body');
const qDots  = document.querySelectorAll('.qlt .dot');

qDots.forEach(dot=>{
  dot.addEventListener('click', ()=>{
    const i = +dot.dataset.i;
    qDots.forEach(d=>d.classList.remove('is-active'));
    dot.classList.add('is-active');
    qImg.style.opacity = qTitle.style.opacity = qBody.style.opacity = .2;
    setTimeout(()=>{
      qImg.src = qData[i].img;
      qTitle.textContent = qData[i].title;
      qBody.innerHTML    = qData[i].body;   // <— pakai innerHTML
      qImg.style.opacity = qTitle.style.opacity = qBody.style.opacity = 1;
    },120);
  });
});

// set konten awal sesuai data baru
qTitle.textContent = qData[0].title;
qBody.innerHTML    = qData[0].body;
qImg.src           = qData[0].img;

