// === app.js ===

// COA Disesuaikan untuk Manufaktur Peternakan Ayam Petelur
const COA = [
  // ASET LANCAR
  ["101","Kas"],
  ["102","Persediaan Pakan"],
  ["103","Persediaan Obat & Vitamin"],
  ["104","Barang Dalam Proses (BDP) - Telur"],
  ["105","Persediaan Telur (Barang Jadi)"],
  // ASET TETAP
  ["111","Ayam Produktif (Layer)"],
  ["112","Akumulasi Penyusutan Ayam Produktif"],
  ["113","Kandang & Peralatan"],
  ["114","Akumulasi Penyusutan Kandang & Peralatan"],
  // KEWAJIBAN & MODAL
  ["201","Utang Usaha"],
  ["301","Modal Pemilik"],
  ["302","Prive"],
  // PENDAPATAN
  ["401","Penjualan Telur"],
  ["402","Penjualan Ayam Afkir (Culling)"],
  // BIAYA PRODUKSI (HPP)
  ["501","Biaya Pakan"],
  ["502","Biaya Gaji & Upah Kandang"],
  ["503","Biaya Obat & Vitamin"],
  ["504","Biaya Listrik & Air Kandang"],
  ["505","Biaya Penyusutan Ayam Produktif"],
  ["506","Biaya Penyusutan Kandang & Peralatan"],
  ["507","Biaya Operasional Lainnya"]
];

// Ambil data dari LocalStorage
let trans = JSON.parse(localStorage.getItem('telor_trans') || '[]');
let ses = JSON.parse(localStorage.getItem('telor_ses') || '[]');

function rp(n) { return 'Rp ' + Number(n || 0).toLocaleString('id-ID'); }
function namaAkun(kode) { let f = COA.find(c => c[0] == kode); return f ? f[1] : kode; }

function isiSelect(id) {
    let s = document.getElementById(id);
    if(s) s.innerHTML = COA.map(c => `<option value="${c[0]}">${c[0]} - ${c[1]}</option>`).join('');
}

function hitungSaldo() {
    let saldo = {}; 
    COA.forEach(c => saldo[c[0]] = { debit: 0, kredit: 0 });
    [...trans, ...ses].forEach(t => {
        if(saldo[t.dr]) saldo[t.dr].debit += t.jml; 
        if(saldo[t.kr]) saldo[t.kr].kredit += t.jml;
    });
    return saldo;
}
