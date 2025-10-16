const pesanPenyemangat = [
    "Semangat terus, Ega 💪✨",
  "Kamu hebat, cukup lakukan yang terbaik hari ini 🌼",
  "Percaya sama diri sendiri ya, kamu bisa lewat semuanya 🔑",
  "Sedikit demi sedikit juga tetap maju kok 🌻",
  "Istirahat juga bagian dari berjuang 💤",
  "Terima kasih sudah kuat sampai sejauh ini 💖",
  "Hari ini mungkin capek, tapi kamu nggak sendiri 🌙",
  "Langit nggak selalu cerah, tapi kamu tetap bersinar 🌤️",
  "Kamu pantas untuk bahagia dan tenang 🍀",
  "Langkah kecilmu hari ini tetap berarti besar 🌱"
  ];
  
  function tampilkanPesan() {
    const index = Math.floor(Math.random() * pesanPenyemangat.length);
    const pesan = document.getElementById("pesan");
    pesan.textContent = pesanPenyemangat[index];
    
    // Trigger animasi ulang
    pesan.style.animation = 'none';
    pesan.offsetHeight; // Force reflow
    pesan.style.animation = 'bounce 1s ease';
  }
  