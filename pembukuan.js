
function simpanPembukuan() {
    const jenis = document.getElementById("jenis-transaksi").value;
    const keterangan = document.getElementById("keterangan").value.trim();
    const jumlah = Number(document.getElementById("jumlah").value);

    if (!keterangan || !jumlah || jumlah <= 0) {
        alert("Mohon isi keterangan dan jumlah uang dengan benar!");
        return;
    }

    const daftarPembukuan =
        JSON.parse(localStorage.getItem("daftarPembukuan")) || [];

    daftarPembukuan.push({
        tanggal: new Date().toLocaleString("id-ID"),
        jenis: jenis,
        keterangan: keterangan,
        jumlah: jumlah
    });

    localStorage.setItem(
        "daftarPembukuan",
        JSON.stringify(daftarPembukuan)
    );

    alert("Catatan pembukuan berhasil disimpan!");

    document.getElementById("keterangan").value = "";
    document.getElementById("jumlah").value = "";

function simpanModalAwal() {
    const modal = Number(document.getElementById("modal-awal").value);

    if (modal < 0 || !Number.isFinite(modal)) {
        alert("Masukkan modal awal dengan benar!");
        return;
    }

    localStorage.setItem("modalAwalToko", JSON.stringify(modal));

    document.getElementById("tampil-modal-awal").textContent =
        "Modal awal: Rp" + modal.toLocaleString("id-ID");

    alert("Modal awal berhasil disimpan!");
    tampilkanPembukuan();
}

    tampilkanPembukuan();
}


function tampilkanPembukuan() {
    const daftarPembukuan =
        JSON.parse(localStorage.getItem("daftarPembukuan")) || [];

    const daftarTransaksi =
        JSON.parse(localStorage.getItem("daftarTransaksi")) || [];

    let pemasukan = 0;
    let pengeluaran = 0;

    const tabel = document.getElementById("tabel-pembukuan");
    tabel.innerHTML = "";

    // Mengambil penjualan otomatis dari Kasir
    const dataPenjualan = daftarTransaksi.map(item => ({
        tanggal: item.tanggal || "-",
        jenis: "Pemasukan",
        keterangan: "Penjualan Kasir",
        jumlah: Number(item.total) || 0
    }));

    // Menggabungkan penjualan dan catatan manual
    const semuaCatatan = [...dataPenjualan, ...daftarPembukuan];

    semuaCatatan.forEach((item, index) => {
        const jumlah = Number(item.jumlah) || 0;

        if (item.jenis === "pemasukan") {
            pemasukan += jumlah;
        } else if (item.jenis === "pengeluaran") {
            pengeluaran += jumlah;
        } else if (item.jenis === "Pemasukan") {
            pemasukan += jumlah;
        }

        tabel.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.tanggal}</td>
                <td>${item.jenis}</td>
                <td>${item.keterangan}</td>
                <td>Rp${jumlah.toLocaleString("id-ID")}</td>
            </tr>
        `;
    });

    document.getElementById("total-pemasukan").textContent =
        "Rp" + pemasukan.toLocaleString("id-ID");

    document.getElementById("total-pengeluaran").textContent =
        "Rp" + pengeluaran.toLocaleString("id-ID");

    document.getElementById("saldo-kas").textContent =
        "Rp" + (pemasukan - pengeluaran).toLocaleString("id-ID");

    if (semuaCatatan.length === 0) {
        tabel.innerHTML = `
            <tr>
                <td colspan="5">Belum ada catatan pembukuan.</td>
            </tr>
        `;
    }
}
