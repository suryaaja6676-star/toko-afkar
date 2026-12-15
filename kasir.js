// DATA BARANG UNTUK KASIR

let daftarBarang = JSON.parse(localStorage.getItem("daftarBarang")) || [];
let keranjang = [];

const pilihanBarang = document.getElementById("pilih-barang");

// MENAMPILKAN PILIHAN BARANG
function tampilkanPilihanBarang() {
    pilihanBarang.innerHTML = `
        <option value="">-- Pilih Barang --</option>
    `;

    daftarBarang.forEach((barang, index) => {
        pilihanBarang.innerHTML += `
            <option value="${index}">
                ${barang.nama} - Stok: ${barang.stok}
            </option>
        `;
    });
}

// MENAMPILKAN KERANJANG
function tampilkanKeranjang() {
    const tempatKeranjang = document.getElementById("keranjang");

    tempatKeranjang.innerHTML = "";

    let total = 0;

keranjang.forEach((item, index) => {
    total += item.subtotal;

    tempatKeranjang.innerHTML += `
        <div>
            ${item.nama} |
            ${item.jumlah} x Rp${item.harga.toLocaleString("id-ID")}
            = Rp${item.subtotal.toLocaleString("id-ID")}

            <button onclick="hapusDariKeranjang(${index})">
 <button
    onclick="ubahJumlahKeranjang(${index}, ${item.jumlah - 1})"
    ${item.jumlah <= 1 ? "disabled" : ""}
>−</button>

<strong>${item.jumlah}</strong>

<button onclick="ubahJumlahKeranjang(${index}, ${item.jumlah + 1})">+</button>
                Hapus
            </button>
        </div>
    `;
});

    document.getElementById("total-belanja").textContent =
        "Rp" + total.toLocaleString("id-ID");
}

// MENAMBAHKAN BARANG KE KERANJANG
function tambahKeKeranjang() {
    const index = pilihanBarang.value;
    const jumlah = Number(document.getElementById("jumlah-barang").value);

    if (index === "") {
        alert("Pilih barang terlebih dahulu!");
        return;
    }

    if (jumlah <= 0) {
        alert("Masukkan jumlah barang!");
        return;
    }

    const barang = daftarBarang[index];

    if (jumlah > barang.stok) {
        alert("Stok barang tidak mencukupi!");
        return;
    }

let harga = jumlah * Number(barang.jual);

// CEK ATURAN HARGA PAKET BARANG
if (barang.paket && barang.paket.length > 0) {
    const paketCocok = barang.paket
        .filter(p => jumlah >= p.jumlah)
        .sort((a, b) => b.jumlah - a.jumlah);

    if (paketCocok.length > 0) {
        const paketTerbesar = paketCocok[0];
        const jumlahPaket = Math.floor(jumlah / paketTerbesar.jumlah);
        const sisaBarang = jumlah % paketTerbesar.jumlah;

        harga =
            (jumlahPaket * paketTerbesar.harga) +
            (sisaBarang * Number(barang.jual));
    }
}

keranjang.push({
    nama: barang.nama,
    hargaSatuan: Number(barang.jual),
    hargaModal: Number(barang.modal),
paket: barang.paket || [],
    jumlah: jumlah,
    harga: harga / jumlah,
    subtotal: harga
});

    tampilkanKeranjang();

    document.getElementById("jumlah-barang").value = "";
    pilihanBarang.value = "";
}

// MENJALANKAN SAAT HALAMAN DIBUKA
tampilkanPilihanBarang();
// MENGHAPUS BARANG DARI KERANJANG
function hapusDariKeranjang(index) {
    keranjang.splice(index, 1);

    tampilkanKeranjang();
}
// MENGHITUNG UANG KEMBALIAN
document.getElementById("uang-dibayar").addEventListener("input", function() {

    let total = keranjang.reduce((jumlah, item) => {
        return jumlah + item.subtotal;
    }, 0);

    let dibayar = Number(this.value);

    let kembalian = dibayar - total;

    document.getElementById("uang-kembalian").textContent =
        "Rp" + Math.max(0, kembalian).toLocaleString("id-ID");
});
// MENGUBAH JUMLAH BARANG DI KERANJANG
function ubahJumlahKeranjang(index, jumlahBaru) {
    jumlahBaru = Number(jumlahBaru);

    if (jumlahBaru === 0 || !Number.isInteger(jumlahBaru)) {
        alert("Jumlah harus berupa bilangan bulat minimal 1!");
        tampilkanKeranjang();
        return;
    }

    const item = keranjang[index];

    let hargaBaru = jumlahBaru * item.hargaSatuan;

    // MENGHITUNG HARGA PAKET
    if (item.paket && item.paket.length > 0) {
        const paketCocok = item.paket
            .filter(p => jumlahBaru >= p.jumlah)
            .sort((a, b) => b.jumlah - a.jumlah);

        if (paketCocok.length > 0) {
            const paketTerbesar = paketCocok[0];
            const jumlahPaket = Math.floor(jumlahBaru / paketTerbesar.jumlah);
            const sisaBarang = jumlahBaru % paketTerbesar.jumlah;

            hargaBaru =
                (jumlahPaket * paketTerbesar.harga) +
                (sisaBarang * item.hargaSatuan);
        }
    }

    item.jumlah = jumlahBaru;
    item.harga = hargaBaru / jumlahBaru;
    item.subtotal = hargaBaru;

    tampilkanKeranjang();
}
// MENYIMPAN TRANSAKSI
function simpanTransaksi() {

    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    let total = keranjang.reduce((jumlah, item) => {
        return jumlah + item.subtotal;
    }, 0);

    let dibayar = Number(document.getElementById("uang-dibayar").value);

    if (dibayar < total) {
        alert("Uang pembayaran belum mencukupi!");
        return;
    }

    // MENYIMPAN RIWAYAT TRANSAKSI
    let daftarTransaksi = JSON.parse(localStorage.getItem("daftarTransaksi")) || [];

    let transaksiBaru = {
        tanggal: new Date().toLocaleString("id-ID"),
        barang: keranjang.map(item => ({
            nama: item.nama,
            hargaModal: item.hargaModal,
            modalSubtotal: item.hargaModal * item.jumlah,
            jumlah: item.jumlah,
            subtotal: item.subtotal
        })),
        total: total,
        metode: document.getElementById("metode-pembayaran").value,
        dibayar: dibayar,
        kembalian: dibayar - total
    };

    daftarTransaksi.push(transaksiBaru);

    localStorage.setItem("daftarTransaksi", JSON.stringify(daftarTransaksi));

    // MENGURANGI STOK BARANG
    keranjang.forEach(item => {
        const barang = daftarBarang.find(b => b.nama === item.nama);

        if (barang) {
            barang.stok -= item.jumlah;
        }
    });

    localStorage.setItem("daftarBarang", JSON.stringify(daftarBarang));

    // MENGOSONGKAN KERANJANG
    keranjang = [];
    tampilkanKeranjang();
    tampilkanPilihanBarang();

    document.getElementById("uang-dibayar").value = "";
    document.getElementById("uang-kembalian").textContent = "Rp0";

    alert("Transaksi berhasil disimpan!");
}