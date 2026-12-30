// Variabel: tempat menyimpan sisa uang
let saldo = 50000;

// Ambil elemen dari HTML
let teksSaldo = document.getElementById("saldo");
let inputHarga = document.getElementById("harga");
let tombol = document.getElementById("tombol");

// Jalankan saat tombol diklik
tombol.addEventListener("click", function () {
  let harga = Number(inputHarga.value);
  saldo = saldo - harga;
  teksSaldo.textContent = saldo;
});
