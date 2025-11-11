const slides = [
  {
    title: "💡 Apa Itu Aritmatika Sosial?",
    text: `Aritmatika sosial yang membantu kita menghitung hal-hal nyata seperti:<br>
           💰 Untung & rugi<br>
           🏷 Harga jual & beli<br>
           ⚖️ Bruto, Netto, dan Tara<br><br>
           Yuk tonton pengenalan serunya di 
           <a href="https://www.youtube.com/watch?v=Z0q9iSRUBTM" target="_blank" rel="noopener noreferrer">video pembelajaran interaktif!</a>`,
    emoji: "💡"
  },
  {
    title: "⚖️ Bruto, Tara, dan Netto",
    text: `<b>Bruto</b> = berat kotor (isi + wadah)<br>
           <b>Tara</b> = berat wadah<br>
           <b>Netto</b> = berat bersih isi<br><br>
           Rumus cepat: Netto = Bruto - Tara<br><br>
           Contoh: susu kaleng 400g (bruto), tara 20g ⇒ netto 380g.`,
    emoji: "⚖️"
  },
  {
    title: "💰 Untung dan Rugi",
    text: `Jika kamu jual barang lebih tinggi dari harga beli, itu <b>Untung!</b><br>
           Jika lebih rendah, itu <b>Rugi!</b><br><br>
           Rumus: <br>Untung = Harga Jual - Harga Beli<br>
           Rugi = Harga Beli - Harga Jual<br><br>
           Simak <a href="https://www.youtube.com/watch?v=AToRgItMfbY" target="_blank" rel="noopener noreferrer">video contoh ini</a>.`,
    emoji: "💰"
  },
  {
    title: "🏷️ Diskon, Pajak, dan Bunga",
    text: `Saat belanja, kamu bisa mendapatkan potongan harga (diskon) 😀<br><br>
           Rumus:<br>
           <b>Harga Setelah Diskon = Harga Awal - (Harga Awal × Persen Diskon)</b><br><br>
           Contoh: Harga Rp100.000, diskon 20% ⇒ bayar Rp80.000.<br><br>
           Tonton juga <a href="https://www.youtube.com/watch?v=Z6Q655sDNjQ" target="_blank" rel="noopener noreferrer">Aritmatika Sosial (4) — Diskon, Bunga, dan Pajak</a>`,
    emoji: "🏷️"
  },
  {
    title: "🎉 Hebat!",
    text: `Kamu sudah mengenal semua dasar Aritmatika Sosial!<br>
           Dari <b>bruto</b> hingga <b>diskon</b> 🎓<br><br>
           Yuk lanjut ke <b>Pos 2</b> untuk bermain soal dan simulasi! Selamat belajar!`,
    emoji: "🎉"
  }
];

// Elemen DOM
const startScreen = document.getElementById("startScreen");
const slideScreen = document.getElementById("slideScreen");
const slideContainer = document.getElementById("slideContainer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const startBtn = document.getElementById("btnStart");
const playerName = document.getElementById("playerName");
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

let currentSlideIndex = 0;
let musicOn = false;

function showSlide(index) {
  const slide = slides[index];
  slideContainer.innerHTML = `
    <h2><span class="emoji">${slide.emoji}</span> ${slide.title}</h2>
    <p>${slide.text}</p>
  `;

  prevBtn.disabled = index === 0;
  nextBtn.textContent = index === slides.length - 1 ? "Selesai ✅" : "Lanjut ➡️";
}

// Mulai petualangan dan mainkan musik
startBtn.addEventListener("click", () => {
  const name = playerName.value.trim();
  if (!name) {
    alert("Masukkan namamu dulu ya!");
    return;
  }
  startScreen.classList.remove("active");
  startScreen.classList.add("hidden");
  slideScreen.classList.remove("hidden");
  slideScreen.classList.add("active");

  currentSlideIndex = 0;
  showSlide(currentSlideIndex);

  // Play musik background dengan volume sedang
  bgMusic.volume = 0.4;
  bgMusic.play().then(() => {
    musicOn = true;
    musicToggle.textContent = "🔊";
  }).catch(() => {
    // Jika autoplay diblokir browser, tetap diam tanpa error
  });
});

prevBtn.addEventListener("click", () => {
  if (currentSlideIndex > 0) {
    currentSlideIndex--;
    showSlide(currentSlideIndex);
  }
});

nextBtn.addEventListener("click", () => {
  if (currentSlideIndex < slides.length - 1) {
    currentSlideIndex++;
    showSlide(currentSlideIndex);
  } else {
    alert("Terima kasih sudah menyelesaikan Petualangan Aritmatika Sosial!");
    // Kembali ke layar awal dan reset
    slideScreen.classList.remove("active");
    slideScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
    startScreen.classList.add("active");
    playerName.value = "";
    
    // Pause musik ketika kembali ke awal
    bgMusic.pause();
    musicOn = false;
    musicToggle.textContent = "🔇";
  }
});

// Toggle musik on/off
musicToggle.addEventListener("click", () => {
  if (!musicOn) {
    bgMusic.play();
    musicToggle.textContent = "🔊";
    musicOn = true;
  } else {
    bgMusic.pause();
    musicToggle.textContent = "🔇";
    musicOn = false;
  }
});