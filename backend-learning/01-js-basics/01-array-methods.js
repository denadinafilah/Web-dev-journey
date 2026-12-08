//Materi Belajar https://javascript.info/object

import { orders } from "./data.js";

// Soal 1: tampilkan semua nama layanan
const namaLayanan = orders.map((order) => order.layanan);
console.log("Soal 1:", namaLayanan);

// Soal 2: Ambil order berstatus paid (filter)
const orderPaid = orders.filter((order) => order.status === "paid");
console.log("Soal 2:", orderPaid);

// Soal 3: Hitung total pendapatan dari order paid (filter + reduce)
const totalPendapatan = orders.filter((order) => order.status === "paid").reduce((total, order) => total + order.harga, 0);
console.log("Soal 3:", totalPendapatan);

// Soal 4: Cari order dengan id 3 (find)
const orderId = orders.find((order) => order.id === 3);
console.log("Soal 4:", orderId);

// Soal 5: Urutkan order dari harga tertinggi (sort)
const orderSorted = orders.sort((a, b) => b.harga - a.harga);
console.log("Soal 5:", orderSorted);

// Soal 6: Kelompokkan jumlah order per status (reduce)
const orderStatus = orders.reduce((total, order) => {
  total[order.status] = (total[order.status] || 0) + 1;
  return total;
}, {});
console.log("Soal 6:", orderStatus);

// Soal 7: Cek apakah ada order pending (some)
const orderPending = orders.some((order) => order.status === "pending");
console.log("Soal 7:", orderPending);

// Soal 8: Buat fungsi formatRupiah(angka) yang menghasilkan "Rp 75.000"
const formatRupiah = (angka) => {
  return "Rp " + Number(angka).toLocaleString("id-ID");
};

console.log("Soal 8:", formatRupiah(75000)); // "Rp 75.000"

// Soal 9: Layanan paling sering dipesan
const LayananPalingSering = orders.reduce((total, order) => {
  total[order.layanan] = (total[order.layanan] || 0) + 1; //Mengevaluasi apakah total[order.layanan] sudah ada atau belum di data base, jika belum maka akan diisi dengan 0, kemudian ditambahkan dengan 1
  return total;
}, {});

const layananPalingSering = Object.keys(LayananPalingSering).reduce((a, b) => LayananPalingSering[a] > LayananPalingSering[b] ? a : b); //membandingkan jumlah a dan b, lalu menyimpan key yang jumlahnya lebih besar
console.log(
  "Soal 9:",
  layananPalingSering,
  `(${LayananPalingSering[layananPalingSering]} pesanan)`
);

// Soal 10: Rata-rata harga semua layanan
const rataRataHarga = orders.reduce((total, order) => total + order.harga, 0) / orders.length;
console.log("Soal 10:", rataRataHarga);