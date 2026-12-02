// === app.js (Versi Firebase Cloud) ===
// File pusat logika aplikasi SIAKSI TELOR
// Dibuat oleh: Adi Firmansyah

// 1. KONFIGURASI FIREBASE (Dari Firebase Console Anda)
const firebaseConfig = {
  apiKey: "AIzaSyAdWJU2rFk7HDVLKfWPk6A41MMMJi_MpE",
  authDomain: "siaksi-telor.firebaseapp.com",
  projectId: "siaksi-telor",
  storageBucket: "siaksi-telor.firebasestorage.app",
  messagingSenderId: "283319422382",
  appId: "1:283319422382:web:f2b8e9e9ee7a8213fd0c3f"
};

// 2. INISIALISASI FIREBASE
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// 3. BAGAN AKUN (CHART OF ACCOUNTS - COA) MANUFAKTUR PETERNAKAN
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

// 4. VARIABEL GLOBAL UNTUK MENAMPUNG DATA DARI FIREBASE
let trans = [];
let ses = [];

// 5. FUNGSI BANTUAN
function rp(n) { 
    return 'Rp ' + Number(n || 0).toLocaleString('id-ID'); 
}

function namaAkun(kode) { 
    let f = COA.find(c => c[0] == kode); 
    return f ? f[1] : kode; 
}

function isiSelect(id) {
    let s = document.getElementById(id);
    if(s) {
        s.innerHTML = COA.map(c => `<option value="${c[0]}">${c[0]} - ${c[1]}</option>`).join('');
    }
}

// 6. FUNGSI SINKRONISASI REAL-TIME DARI FIRESTORE
// Fungsi ini akan otomatis mendengarkan perubahan dari cloud secara real-time
function sinkronkanData() {
    // Dengarkan koleksi "transaksi"
    db.collection("transaksi").onSnapshot((querySnapshot) => {
        trans = [];
        querySnapshot.forEach((doc) => {
            trans.push({ id: doc.id, ...doc.data() });
        });
        // Panggil fungsi render yang ada di halaman HTML masing-masing
        if (typeof renderList === 'function') renderList();
        if (typeof renderJurnal === 'function') renderJurnal();
        if (typeof renderBesar === 'function') renderBesar();
        if (typeof renderLaporan === 'function') renderLaporan();
    });

    // Dengarkan koleksi "penyesuaian"
    db.collection("penyesuaian").onSnapshot((querySnapshot) => {
        ses = [];
        querySnapshot.forEach((doc) => {
            ses.push({ id: doc.id, ...doc.data() });
        });
        if (typeof renderSes === 'function') renderSes();
        if (typeof renderBesar === 'function') renderBesar();
        if (typeof renderLaporan === 'function') renderLaporan();
    });
}

// 7. FUNGSI HITUNG SALDO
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

// 8. FUNGSI LOGOUT GLOBAL
function logout() {
    if(confirm('Apakah Anda yakin ingin keluar dari aplikasi?')) {
        sessionStorage.removeItem('isLoggedIn');
        window.location.href = 'login.html';
    }
}

// 9. OTOMATISASI SAAT HALAMAN DIMUAT
document.addEventListener("DOMContentLoaded", function() {
    // Isi dropdown COA
    const dropdownIds = ['debit', 'kredit', 'debitSes', 'kreditSes', 'pilihAkun'];
    dropdownIds.forEach(id => isiSelect(id));
    
    // Mulai dengarkan data dari Firebase
    sinkronkanData();
});
