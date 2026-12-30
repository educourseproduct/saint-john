// Variabel: tempat menyimpan sisa uang
let saldo = 50000;

// Ambil elemen dari HTML
let teksSaldo = document.getElementById("saldo");
let inputHarga = document.getElementById("harga");
let tombol = document.getElementById("tombol");
let pesan = document.getElementById("pesan"); // BARU

// Jalankan saat tombol diklik
tombol.addEventListener("click", function () {
  let harga = Number(inputHarga.value);

  // BARU: periksa dulu sebelum uang dikurangi
  if (harga <= 0) {
    pesan.textContent = "Isi harga jajannya dulu, ya.";
    pesan.className = "hampir";
  } else if (harga > saldo) {
    pesan.textContent = "Uangmu tidak cukup!";
    pesan.className = "kurang";
  } else {
    saldo = saldo - harga;
    teksSaldo.textContent = saldo;

    // BARU: beri peringatan sesuai sisa uang
    if (saldo < 10000) {
      pesan.textContent = "Hati-hati, uangmu hampir habis!";
      pesan.className = "hampir";
    } else {
      pesan.textContent = "Aman, uangmu masih cukup.";
      pesan.className = "aman";
    }
  }
});
