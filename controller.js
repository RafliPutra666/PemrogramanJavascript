import users from "./data.js";

const index = () => {
  console.log("Daftar Users:");
  users.map(({ nama, umur, alamat, email }, i) => {
    console.log(`${i + 1}. ${nama} | Umur: ${umur} | ${alamat} | ${email}`);
  });
};

const store = (...newUsers) => {
  users.push(...newUsers);
  console.log("Data berhasil ditambahkan!");
};
const destroy = () => {
    const removed = users.pop();
    console.log(
      removed ? `Data ${removed.nama} dihapus!` : "Tidak ada data untuk dihapus!"
    );
  };
  

export { index, store, destroy };
