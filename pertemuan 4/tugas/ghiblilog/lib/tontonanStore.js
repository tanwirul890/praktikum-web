// lib/tontonanStore.js
// Data disimpan sementara di memori server (globalThis agar tidak hilang saat Hot Reload).
// Data kembali ke awal jika server dimatikan.
const dataAwal = [
  { id: 1, judul: 'Spirited Away', tahun: 2001, status: 'Selesai', rating: 5 },
  { id: 2, judul: 'My Neighbor Totoro', tahun: 1988, status: 'Sedang Ditonton', rating: 0 },
  { id: 3, judul: 'Princess Mononoke', tahun: 1997, status: 'Belum Ditonton', rating: 0 },
];

if (!globalThis.tontonanStore) {
  globalThis.tontonanStore = [...dataAwal];
}

export function getSemuaTontonan() {
  return globalThis.tontonanStore;
}

export function cariTontonan(id) {
  return globalThis.tontonanStore.find((item) => item.id === Number(id));
}

export function tambahTontonan(data) {
  const idBaru = Math.max(0, ...globalThis.tontonanStore.map((item) => item.id)) + 1;
  const itemBaru = { id: idBaru, ...data };
  globalThis.tontonanStore.push(itemBaru);
  return itemBaru;
}

export function hapusTontonan(id) {
  globalThis.tontonanStore = globalThis.tontonanStore.filter((item) => item.id !== Number(id));
}
