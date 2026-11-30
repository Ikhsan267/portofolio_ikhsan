
import "./style.css";

// Tahun otomatis
document.getElementById("year").textContent =
  new Date().getFullYear();

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("hidden");
  nav.classList.toggle("flex");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth < 768) {
      nav.classList.add("hidden");
      nav.classList.remove("flex");
    }
  });
});

// Detail proyek
const projectData = {
  warung: {
    label: "WEB APPLICATION",
    title: "WARUNG BAROKAH",
    text: "Sistem kasir dan penjualan untuk membantu pengelolaan produk, kategori, stok barang, transaksi, laporan penjualan, serta pemesanan online. Proyek ini dikembangkan sebagai solusi digital untuk kebutuhan operasional Warung Barokah."
  },

  cleanhome: {
    label: "MOBILE APPLICATION",
    title: "CLEANHOME",
    text: "Konsep aplikasi jasa kebersihan rumah yang membantu pengguna menemukan dan memesan layanan kebersihan. Proyek pembelajaran ini menggunakan Flutter dan Firebase."
  },

  tic: {
    label: "WEB GAME",
    title: "TIC TAC TOE",
    text: "Game Tic Tac Toe berbasis web yang menyediakan mode dua pemain dan mode melawan komputer dengan beberapa tingkat kesulitan. Dibangun menggunakan HTML, CSS, dan JavaScript."
  }
};

const dialog = document.getElementById("projectDialog");

document.querySelectorAll(".detail-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projectData[button.dataset.project];

    document.getElementById("dialogLabel").textContent = project.label;
    document.getElementById("dialogTitle").textContent = project.title;
    document.getElementById("dialogText").textContent = project.text;

    dialog.showModal();
  });
});

document.getElementById("closeDialog").addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});
