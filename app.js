// === app.js ===
// File pusat logika aplikasi SIAKSI TELOR
// Dibuat oleh: Adi Firmansyah

// 1. BAGAN AKUN (CHART OF ACCOUNTS - COA) MANUFAKTUR PETERNAKAN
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

// 2. PENGAMBILAN DATA DARI LOCALSTORAGE
// Data transaksi harian dan jurnal penyesuaian
let trans = JSON.parse(localStorage.getItem('telor_trans') || '[]');
let ses = JSON.parse(localStorage.getItem('telor_ses') || '[]');

// 3. FUNGSI BANTUAN (HELPER FUNCTIONS)

// Format angka ke Rupiah
function rp(n) { 
    return 'Rp ' + Number(n || 0).toLocaleString('id-ID'); 
}

// Mendapatkan nama akun dari kode akun
function namaAkun(kode) { 
    let f = COA.find(c => c[0] == kode); 
    return f ? f[1] : kode; 
}

// Mengisi elemen <select> dengan daftar COA
function isiSelect(id) {
    let s = document.getElementById(id);
    if(s) {
        s.innerHTML = COA.map(c => `<option value="${c[0]}">${c[0]} - ${c[1]}</option>`).join('');
    }
}

// Menghitung total saldo (Debit - Kredit) untuk semua akun
function hitungSaldo() {
    let saldo = {}; 
    COA.forEach(c => saldo[c[0]] = { debit: 0, kredit: 0 });
    
    // Gabungkan transaksi harian dan penyesuaian
    [...trans, ...ses].forEach(t => {
        if(saldo[t.dr]) saldo[t.dr].debit += t.jml; 
        if(saldo[t.kr]) saldo[t.kr].kredit += t.jml;
    });
    return saldo;
}

// Fungsi Logout Global
function logout() {
    if(confirm('Apakah Anda yakin ingin keluar dari aplikasi?')) {
        sessionStorage.removeItem('isLoggedIn');
        window.location.href = 'login.html';
    }
}

// 4. OTOMATISASI SAAT HALAMAN DIMUAT
// Ini akan otomatis mengisi semua dropdown (<select>) yang memiliki ID tertentu
// di halaman mana pun, selama file app.js dipanggil.
document.addEventListener("DOMContentLoaded", function() {
    // Daftar ID dropdown yang ada di berbagai halaman
    const dropdownIds = ['debit', 'kredit', 'debitSes', 'kreditSes', 'pilihAkun'];
    
    dropdownIds.forEach(id => {
        isiSelect(id);
    });
});
