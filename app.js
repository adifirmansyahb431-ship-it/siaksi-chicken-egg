// === app.js (Versi Multi-Baris) ===
const firebaseConfig = {
  apiKey: "AIzaSyAdWJU2rFk7HDVLKfWPk6A41MMMJi_MpE",
  authDomain: "siaksi-telor.firebaseapp.com",
  projectId: "siaksi-telor",
  storageBucket: "siaksi-telor.firebasestorage.app",
  messagingSenderId: "283319422382",
  appId: "1:283319422382:web:f2b8e9e9ee7a8213fd0c3f"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

const COA = [
  ["101","Kas"], ["102","Persediaan Pakan"], ["103","Persediaan Obat & Vitamin"],
  ["104","Barang Dalam Proses (BDP) - Telur"], ["105","Persediaan Telur (Barang Jadi)"],
  ["111","Ayam Produktif (Layer)"], ["112","Akumulasi Penyusutan Ayam Produktif"],
  ["113","Kandang & Peralatan"], ["114","Akumulasi Penyusutan Kandang & Peralatan"],
  ["201","Utang Usaha"], ["301","Modal Pemilik"], ["302","Prive"],
  ["401","Penjualan Telur"], ["402","Penjualan Ayam Afkir (Culling)"],
  ["501","Biaya Pakan"], ["502","Biaya Gaji & Upah Kandang"], ["503","Biaya Obat & Vitamin"],
  ["504","Biaya Listrik & Air Kandang"], ["505","Biaya Penyusutan Ayam Produktif"],
  ["506","Biaya Penyusutan Kandang & Peralatan"], ["507","Biaya Operasional Lainnya"]
];

let trans = [];
let ses = [];

function rp(n) { return 'Rp ' + Number(n || 0).toLocaleString('id-ID'); }
function namaAkun(kode) { let f = COA.find(c => c[0] == kode); return f ? f[1] : kode; }

function isiSelect(id) {
    let s = document.getElementById(id);
    if(s) s.innerHTML = COA.map(c => `<option value="${c[0]}">${c[0]} - ${c[1]}</option>`).join('');
}

// FUNGSI HITUNG SALDO (Sudah mendukung multi-baris)
function hitungSaldo() {
    let saldo = {}; 
    COA.forEach(c => saldo[c[0]] = { debit: 0, kredit: 0 });
    
    trans.forEach(t => {
        if (t.rincian) {
            t.rincian.forEach(r => {
                if (saldo[r.akun]) {
                    if (r.posisi === 'dr') saldo[r.akun].debit += r.nominal;
                    if (r.posisi === 'kr') saldo[r.akun].kredit += r.nominal;
                }
            });
        }
    });

    ses.forEach(t => {
        if(saldo[t.dr]) saldo[t.dr].debit += t.jml; 
        if(saldo[t.kr]) saldo[t.kr].kredit += t.jml;
    });
    return saldo;
}

function sinkronkanData() {
    db.collection("transaksi").onSnapshot((querySnapshot) => {
        trans = [];
        querySnapshot.forEach((doc) => {
            trans.push({ id: doc.id, ...doc.data() });
        });
        if (typeof renderList === 'function') renderList();
        if (typeof renderJurnal === 'function') renderJurnal();
        if (typeof renderBesar === 'function') renderBesar();
        if (typeof renderLaporan === 'function') renderLaporan();
    });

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

function logout() {
    if(confirm('Apakah Anda yakin ingin keluar dari aplikasi?')) {
        sessionStorage.removeItem('isLoggedIn');
        window.location.href = 'login.html';
    }
}

document.addEventListener("DOMContentLoaded", function() {
    sinkronkanData();
});
