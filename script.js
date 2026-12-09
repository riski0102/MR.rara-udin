/* ============================================================
   KONFIGURASI UNDANGAN PERNIKAHAN
   ============================================================ */

const CONFIG = {
  bride: {
    name: "Rara",
    arabic: "—",
    parents: "Putri dari Bapak ... dan Ibu ...",
    photo: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85",
    instagram: ""
  },

  groom: {
    name: "Udin Saputra",
    arabic: "—",
    parents: "Putra dari Bapak ... dan Ibu ...",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85",
    instagram: ""
  },

  weddingDate: "2026-12-20T08:00:00+07:00",
  dateLabel: "Minggu, 20 Desember 2026",

  akad: {
    date: "Minggu, 20 Desember 2026",
    time: "08.00 WIB – Selesai",
    location: "Kediaman Mempelai Wanita, alamat lengkap",
    mapsUrl: "https://maps.app.goo.gl/PqrMUoWBKgYffRbcA"
  },

  reception: {
    date: "Minggu, 20 Desember 2026",
    time: "11.00 WIB – 14.00 WIB",
    location: "Kediaman Mempelai Wanita, alamat lengkap",
    mapsUrl: "https://maps.app.goo.gl/PqrMUoWBKgYffRbcA"
  },

  whatsappNumber: "6285182056799",

  bank: {
    name: "Bank BCA",
    accountNumber: "1234567890",
    accountHolder: "Nama Pemilik Rekening"
  },

  // Sesuaikan dengan lokasi folder proyekmu.
  // Contoh jika assets berada satu tingkat di atas folder undangan:
  musicUrl: "../assets/audio/music.mp3"
};


/* ============================================================
   FUNGSI BANTUAN
   ============================================================ */

const $ = (id) => document.getElementById(id);

const setText = (id, value) => {
  const element = $(id);
  if (element) element.textContent = value ?? "";
};

const setImage = (id, value) => {
  const element = $(id);
  if (element && value) element.src = value;
};


/* ============================================================
   SISTEM MUSIK MP3
   ============================================================ */

let musicPlaying = false;

function setupMusic() {
  const audio = $("backgroundMusic");

  if (!audio) {
    console.error('Elemen audio "backgroundMusic" tidak ditemukan.');
    return;
  }

  audio.src = new URL(CONFIG.musicUrl, document.baseURI).href;
  audio.loop = true;
  audio.preload = "auto";

  audio.addEventListener("play", () => {
    musicPlaying = true;
    updateMusicButton(true);
  });

  audio.addEventListener("pause", () => {
    musicPlaying = false;
    updateMusicButton(false);
  });

  audio.addEventListener("error", () => {
    console.error("Musik gagal dimuat:", audio.currentSrc);
    console.error("Kode error:", audio.error?.code);
    musicPlaying = false;
    updateMusicButton(false);
  });

  audio.load();
  console.log("Alamat musik:", audio.src);
}

async function playMusic() {
  const audio = $("backgroundMusic");

  if (!audio) {
    showToast("Pemutar musik tidak ditemukan.");
    return;
  }

  try {
    await audio.play();
    musicPlaying = true;
    updateMusicButton(true);
  } catch (error) {
    musicPlaying = false;
    updateMusicButton(false);

    console.error("Musik gagal diputar:", error);

    if (error.name === "NotAllowedError") {
      showToast("Klik tombol Putar Musik untuk memulai musik.");
    } else {
      showToast("Musik gagal diputar. Periksa lokasi file MP3.");
    }
  }
}

function pauseMusic() {
  const audio = $("backgroundMusic");

  if (audio) audio.pause();

  musicPlaying = false;
  updateMusicButton(false);
}

function toggleMusic() {
  const audio = $("backgroundMusic");

  if (!audio) return;

  if (audio.paused) {
    playMusic();
  } else {
    pauseMusic();
  }
}

function updateMusicButton(isPlaying) {
  setText("musicText", isPlaying ? "Matikan musik" : "Putar musik");

  const button = $("musicToggle");

  if (button) {
    button.setAttribute(
      "aria-label",
      isPlaying ? "Matikan musik" : "Putar musik"
    );

    button.classList.toggle("is-playing", isPlaying);
  }
}


/* ============================================================
   NAMA TAMU DARI URL
   ============================================================ */

function formatGuestName() {
  const params = new URLSearchParams(window.location.search);

  const guest =
    params.get("to") ||
    params.get("nama") ||
    params.get("guest") ||
    "Tamu Undangan";

  return guest
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, 100) || "Tamu Undangan";
}


/* ============================================================
   MENERAPKAN KONFIGURASI UNDANGAN
   ============================================================ */

function applyConfig() {
  const bride = CONFIG.bride;
  const groom = CONFIG.groom;
  const guest = formatGuestName();

  document.title =
    `Undangan Pernikahan ${bride.name} & ${groom.name}`;

  setText("guestName", guest);

  [
    "coverBride",
    "heroBride",
    "brideName",
    "closingBride"
  ].forEach(id => setText(id, bride.name));

  [
    "coverGroom",
    "heroGroom",
    "groomName",
    "closingGroom"
  ].forEach(id => setText(id, groom.name));

  setText("coverLeftBride", bride.name);
  setText("coverLeftGroom", groom.name);
  setText("coverLeftDate", CONFIG.dateLabel);

  setText("coverDate", CONFIG.dateLabel);
  setText("heroDate", CONFIG.dateLabel);
  setText("countdownDateText", CONFIG.dateLabel);

  setText("brideArabic", bride.arabic);
  setText("groomArabic", groom.arabic);

  setText("brideParents", bride.parents);
  setText("groomParents", groom.parents);

  setImage("brideImage", bride.photo);
  setImage("groomImage", groom.photo);

  setText("akadDate", CONFIG.akad.date);
  setText("akadTime", CONFIG.akad.time);
  setText("akadLocation", CONFIG.akad.location);

  setText("resepsiDate", CONFIG.reception.date);
  setText("resepsiTime", CONFIG.reception.time);
  setText("resepsiLocation", CONFIG.reception.location);

  const akadMap = $("akadMap");
  if (akadMap) {
    akadMap.href = CONFIG.akad.mapsUrl;
  }

  const resepsiMap = $("resepsiMap");
  if (resepsiMap) {
    resepsiMap.href = CONFIG.reception.mapsUrl;
  }

  setText("bankName", CONFIG.bank.name);
  setText("accountNumber", CONFIG.bank.accountNumber);
  setText("accountHolder", CONFIG.bank.accountHolder);

  setText(
    "navBrand",
    `${bride.name.split(" ")[0]} & ${groom.name.split(" ")[0]}`
  );

  setText(
    "footerNames",
    `${bride.name} & ${groom.name}`
  );

  const brideSocial = $("brideSocial");
  const groomSocial = $("groomSocial");

  if (brideSocial) {
    if (bride.instagram) {
      brideSocial.href = bride.instagram;
      brideSocial.hidden = false;
    } else {
      brideSocial.hidden = true;
    }
  }

  if (groomSocial) {
    if (groom.instagram) {
      groomSocial.href = groom.instagram;
      groomSocial.hidden = false;
    } else {
      groomSocial.hidden = true;
    }
  }
}


/* ============================================================
   BUKA UNDANGAN
   ============================================================ */

function openInvitation() {
  const cover = $("cover");
  const siteContent = $("siteContent");

  if (cover) {
    cover.classList.add("is-opening");
    cover.style.display = "none";
  }

  if (siteContent) {
    siteContent.classList.add("open");
    siteContent.setAttribute("aria-hidden", "false");
  }

  document.body.classList.remove("locked");

  window.scrollTo({
    top: 0,
    behavior: "auto"
  });

  // Musik dimulai setelah interaksi pengguna.
  playMusic();
}


/* ============================================================
   HITUNG MUNDUR PERNIKAHAN
   ============================================================ */

function updateCountdown() {
  const target = new Date(CONFIG.weddingDate).getTime();

  let remaining = target - Date.now();

  if (!Number.isFinite(target)) {
    console.error("Format tanggal pernikahan tidak valid.");
    return;
  }

  if (remaining <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(
      id => setText(id, "00")
    );

    setText(
      "countdownDateText",
      "Hari bahagia kami telah tiba. Mohon doa restunya!"
    );

    return;
  }

  const days = Math.floor(remaining / 86400000);
  remaining %= 86400000;

  const hours = Math.floor(remaining / 3600000);
  remaining %= 3600000;

  const minutes = Math.floor(remaining / 60000);
  remaining %= 60000;

  const seconds = Math.floor(remaining / 1000);

  setText("days", String(days).padStart(2, "0"));
  setText("hours", String(hours).padStart(2, "0"));
  setText("minutes", String(minutes).padStart(2, "0"));
  setText("seconds", String(seconds).padStart(2, "0"));
}


/* ============================================================
   NOTIFIKASI TOAST
   ============================================================ */

function showToast(message) {
  const toast = $("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}


/* ============================================================
   RSVP MELALUI WHATSAPP
   ============================================================ */

function sendRSVP(event) {
  event.preventDefault();

  const name = $("senderName")?.value.trim();
  const attendance = $("attendance")?.value;
  const count = $("guestCount")?.value;
  const wish = $("wishMessage")?.value.trim();

  if (!name || !attendance) {
    showToast("Mohon isi nama dan konfirmasi kehadiran.");
    return;
  }

  if (!/^\d{8,15}$/.test(CONFIG.whatsappNumber)) {
    showToast("Nomor WhatsApp belum benar.");
    return;
  }

  const message = [
    `Assalamu’alaikum, saya ${name}.`,
    `Konfirmasi kehadiran: ${attendance}.`,

    attendance === "Tidak dapat hadir"
      ? ""
      : `Jumlah tamu: ${count} orang.`,

    wish ? `Ucapan dan doa: ${wish}` : "",

    "",
    `Untuk undangan pernikahan ${CONFIG.bride.name} & ${CONFIG.groom.name}.`,
    "Terima kasih."
  ].filter(Boolean).join("\n");

  const url =
    `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
}


/* ============================================================
   GALERI DAN LIGHTBOX
   ============================================================ */

function setupGallery() {
  const lightbox = $("lightbox");
  const lightboxImage = $("lightboxImage");
  const closeButton = $("closeLightbox");

  if (!lightbox || !lightboxImage || !closeButton) return;

  document.querySelectorAll(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
      const image = item.querySelector("img");

      lightboxImage.src =
        item.dataset.full || (image ? image.src : "");

      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");

      document.body.style.overflow = "hidden";

      closeButton.focus();
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });
}


/* ============================================================
   SALIN NOMOR REKENING
   ============================================================ */

async function copyAccount(targetBtn = $("copyAccount"), targetText = CONFIG.bank.accountNumber) {
  const account = targetText;
  const label = targetBtn?.querySelector("span");
  let copied = false;

  try {
    await navigator.clipboard.writeText(account);
    copied = true;
  } catch (error) {
    const temporary = document.createElement("textarea");

    temporary.value = account;
    temporary.style.position = "fixed";
    temporary.style.opacity = "0";

    document.body.appendChild(temporary);
    temporary.select();

    copied = document.execCommand("copy");
    temporary.remove();
  }

  if (copied) {
    showToast("Nomor rekening berhasil disalin.");

    if (targetBtn && label) {
      const originalText = label.textContent;
      label.textContent = "Tersalin!";
      targetBtn.classList.add("copied");

      window.setTimeout(() => {
        label.textContent = originalText;
        targetBtn.classList.remove("copied");
      }, 2000);
    }
  } else {
    showToast(`Nomor rekening: ${account}`);
  }
}

function copyRek(elementId, btn) {
  const text = $(elementId)?.textContent.trim() || CONFIG.bank.accountNumber;
  copyAccount(btn, text);
}


/* ============================================================
   PHOTOBOOTH VIRTUAL
   ============================================================ */

function setupPhotobooth() {
  const modal = $("photoboothModal");
  const openBtn = $("openPhotobooth");
  const closeBtn = $("closePhotobooth");
  const startCamBtn = $("pbStartCam");
  const uploadInput = $("pbUpload");
  const video = $("pbVideo");
  const canvas = $("pbCanvas");
  const promptBox = $("pbPrompt");
  const controls = $("pbControls");
  const captureBtn = $("pbCapture");
  const downloadBtn = $("pbDownload");
  const retakeBtn = $("pbRetake");
  let stream = null;

  if (!modal || !openBtn) return;

  setText("pbCouple", `${CONFIG.bride.name} & ${CONFIG.groom.name}`);

  function stopCamera() {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      stream = null;
    }
  }

  function resetView() {
    stopCamera();
    video.hidden = true;
    canvas.hidden = true;
    promptBox.hidden = false;
    controls.hidden = true;
    captureBtn.hidden = false;
    downloadBtn.hidden = true;
    retakeBtn.hidden = true;
  }

  openBtn.addEventListener("click", () => {
    resetView();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });

  closeBtn?.addEventListener("click", () => {
    stopCamera();
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  });

  startCamBtn?.addEventListener("click", async () => {
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false
      });
      video.srcObject = stream;
      video.hidden = false;
      promptBox.hidden = true;
      controls.hidden = false;
    } catch (err) {
      showToast("Izin kamera ditolak atau kamera tidak tersedia.");
    }
  });

  function drawFramedPhoto(source, srcWidth, srcHeight) {
    const w = 720;
    const h = 1280;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");

    // 1. Gambar foto memenuhi frame (cover)
    const scale = Math.max(w / srcWidth, h / srcHeight);
    const x = (w - srcWidth * scale) / 2;
    const y = (h - srcHeight * scale) / 2;
    ctx.drawImage(source, x, y, srcWidth * scale, srcHeight * scale);

    // 2. Tempel bingkai bunga PNG
    const frameImg = $("pbFrameImg");
    if (frameImg && frameImg.complete && frameImg.naturalWidth > 0) {
      ctx.drawImage(frameImg, 0, 0, w, h);
    }

    // 3. Teks undangan di atas
    ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
    ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
    ctx.shadowBlur = 8;
    ctx.textAlign = "center";
    ctx.font = "24px sans-serif";
    ctx.fillText("The Wedding of", w / 2, 130);
    ctx.font = "italic 52px serif";
    ctx.fillText(`${CONFIG.bride.name} & ${CONFIG.groom.name}`, w / 2, 190);
    ctx.font = "22px sans-serif";
    ctx.fillText("20 . 12 . 26", w / 2, 235);
    ctx.shadowBlur = 0;

    video.hidden = true;
    canvas.hidden = false;
    promptBox.hidden = true;
    controls.hidden = false;
    captureBtn.hidden = true;
    downloadBtn.hidden = false;
    retakeBtn.hidden = false;
    stopCamera();
  }

  captureBtn?.addEventListener("click", () => {
    drawFramedPhoto(video, video.videoWidth, video.videoHeight);
  });

  uploadInput?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => drawFramedPhoto(img, img.width, img.height);
    img.src = URL.createObjectURL(file);
  });

  downloadBtn?.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = `photobooth-${CONFIG.bride.name}-${CONFIG.groom.name}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  });

  retakeBtn?.addEventListener("click", resetView);
}


/* ============================================================
   FLOATING DOCK AUTO-SCROLL & PROGRESS RING
   ============================================================ */

function setupScrollDock() {
  const scrollBtn = $("scrollBtn");
  const ring = $("scrollRing");
  let isAutoScrolling = false;
  let rafId = null;
  let lastTime = null;
  const speed = 55; // Kecepatan scroll (pixel per detik), bisa diubah sesuai selera

  function updateRing() {
    if (!ring) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    const circumference = 113.1;
    ring.style.strokeDashoffset = circumference - progress * circumference;
  }

  function stopAutoScroll() {
    isAutoScrolling = false;
    lastTime = null;
    if (rafId) cancelAnimationFrame(rafId);
    scrollBtn?.classList.remove("is-scrolling");
  }

  function step(timestamp) {
    if (!isAutoScrolling) return;
    if (!lastTime) lastTime = timestamp;

    const delta = (timestamp - lastTime) / 1000;
    lastTime = timestamp;

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY >= maxScroll - 2) {
      stopAutoScroll();
      return;
    }

    window.scrollBy(0, speed * delta);
    rafId = requestAnimationFrame(step);
  }

  window.addEventListener("scroll", updateRing);

  // Berhenti otomatis jika tamu menyentuh layar atau memutar scroll mouse
  window.addEventListener("wheel", stopAutoScroll, { passive: true });
  window.addEventListener("touchstart", stopAutoScroll, { passive: true });

  scrollBtn?.addEventListener("click", () => {
    if (isAutoScrolling) {
      stopAutoScroll();
      return;
    }

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY >= maxScroll - 2) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    isAutoScrolling = true;
    scrollBtn.classList.add("is-scrolling");
    rafId = requestAnimationFrame(step);
  });

  updateRing();
}


/* ============================================================
   INISIALISASI HALAMAN
   ============================================================ */

function init() {
  applyConfig();

  setupMusic();

  const openButton = $("openInvitation");
  const musicButton = $("musicToggle");
  const rsvpForm = $("rsvpForm");
  const copyButton = $("copyAccount");

  if (openButton) {
    openButton.addEventListener("click", openInvitation);
  }

  if (musicButton) {
    musicButton.addEventListener("click", toggleMusic);
  }

  if (rsvpForm) {
    rsvpForm.addEventListener("submit", sendRSVP);
  }

  if (copyButton) {
    copyButton.addEventListener("click", () => copyAccount(copyButton));
  }

  setupGallery();
  setupPhotobooth();
  setupScrollDock();

  updateCountdown();

  window.setInterval(updateCountdown, 1000);

  window.setTimeout(() => {
    const loadingScreen = $("loadingScreen");

    if (loadingScreen) {
      loadingScreen.classList.add("hidden");
    }
  }, 350);
}

document.addEventListener("DOMContentLoaded", init);