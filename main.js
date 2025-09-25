import { index, store, destroy } from "./controller.js";

const main = () => {
  console.log("=== Data Awal ===");
  index();

  console.log("\n=== Setelah Tambah Data ===");
  store(
    {
      nama: "Agus",
      umur: 30,
      alamat: "Jl. Panglima Polim",
      email: "agus@email.com",
    },
    {
      nama: "Sugeng",
      umur: 31,
      alamat: "Jl. Kejaksaan",
      email: "sugeng@email.com",
    }
  );
  index();

  console.log("\n=== Setelah Hapus Data Terakhir ===");
  destroy();
  index();
};

main();
