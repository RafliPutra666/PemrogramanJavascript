// Array produk awal
let produkToko = [
  { id: 1, nama: "Laptop", harga: 7000000, stok: 5 },
  { id: 2, nama: "Mouse", harga: 200000, stok: 10 },
  { id: 3, nama: "Keyboard", harga: 350000, stok: 7 },
];

// Fungsi tampilkan produk
function tampilkanProduk() {
  console.log("Daftar Produk:");
  produkToko.forEach((p) => {
    console.log(
      `ID: ${p.id}, Nama: ${p.nama}, Harga: Rp${p.harga}, Stok: ${p.stok}`
    );
  });
  console.log("\n");
}

// Fungsi tambah produk
function tambahProduk(nama, harga, stok) {
  const idBaru = produkToko.length + 1; // id otomatis
  produkToko.push({ id: idBaru, nama, harga, stok });
}

// Fungsi hapus produk
function hapusProduk(id) {
  produkToko = produkToko.filter((produk) => produk.id !== id);
}

// penggunaan
//menampilkan produk
tampilkanProduk();
//tambah produk
tambahProduk("Flashdisk", 100000, 20);
// menampilkan setelah ditambah 
tampilkanProduk();
// hapus produk (berdasarkan id)
hapusProduk(2);
// menampilkan setelah dihapus
tampilkanProduk();
