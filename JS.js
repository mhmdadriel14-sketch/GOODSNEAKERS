// ===============================
// VALIDASI LOGIN
// ===============================

function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username == "") {
        alert("Username tidak boleh kosong!");
        return false;
    }

    if (password == "") {
        alert("Password tidak boleh kosong!");
        return false;
    }

    if (username == "adriel" && password == "1234") {
        alert("Login Berhasil!");
        window.location = "index.html";
    } else {
        alert("Username atau Password Salah!");
    }

    return false;
}


// ===============================
// VALIDASI TRANSAKSI
// ===============================

function transaksi() {

    let nama = document.getElementById("nama").value;
    let produk = document.getElementById("produk").value;
    let jumlah = document.getElementById("jumlah").value;
    let alamat = document.getElementById("alamat").value;

    if (nama == "") {
        alert("Nama pembeli harus diisi!");
        return false;
    }

    if (produk == "") {
        alert("Silahkan pilih produk!");
        return false;
    }

    if (jumlah == "" || jumlah <= 0) {
        alert("Jumlah harus lebih dari 0!");
        return false;
    }

    if (alamat == "") {
        alert("Alamat tidak boleh kosong!");
        return false;
    }

    alert("Pesanan Berhasil Diproses.");

    return true;
}


// ===============================
// HITUNG TOTAL HARGA
// ===============================

function hitungTotal() {

    let produk = document.getElementById("produk").value;
    let jumlah = parseInt(document.getElementById("jumlah").value);

    let harga = 2399000;

    if (produk == "Adidas Bali") {
        harga = 2399000;
    }

    if (produk == "Adidas Sumatra") {
        harga = 2399000;
    }

    if (produk == "Adidas Kalimantan") {
        harga = 2399000;
    }

    if (produk == "Adidas Papua") {
        harga = 2399000;
    }

    if (isNaN(jumlah)) {
        jumlah = 0;
    }

    let total = harga * jumlah;

    document.getElementById("total").value =
        "Rp " + total.toLocaleString("id-ID");
}


// ===============================
// KONFIRMASI PEMBELIAN
// ===============================

function beliProduk(namaProduk) {

    let jawab = confirm(
        "Apakah Anda ingin membeli " + namaProduk + " ?"
    );

    if (jawab) {
        window.location = "transaksi";
    }

}


// ===============================
// SAPA PENGUNJUNG
// ===============================

window.onload = function () {

    console.log("Selamat Datang di Adidas Store");

};