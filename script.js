function tampilkanPeringatanStok() {
    const daftarBarang = JSON.parse(localStorage.getItem("daftarBarang")) || [];
    const tempatPeringatan = document.getElementById("peringatan-stok");
        const totalStokBarang = document.getElementById("total-stok-barang");
    totalStokBarang.textContent = daftarBarang.length;

    const barangMenipis = daftarBarang.filter(barang => {
        const minimum = barang.minimumStok ?? 5;
        return Number(barang.stok) <= Number(minimum);
    });

    if (barangMenipis.length === 0) {
        tempatPeringatan.innerHTML = "Semua stok barang masih aman.";
        return;
    }

    tempatPeringatan.innerHTML = barangMenipis.map(barang => `
        <p style="color:red;">
            ⚠️ ${barang.nama} - Stok tersisa: ${barang.stok} ${barang.satuan}
        </p>
    `).join("");
}

tampilkanPeringatanStok();
function tampilkanPenjualanHariIni() {
    const transaksi = JSON.parse(localStorage.getItem("daftarTransaksi")) || [];

    const tanggalHariIni = new Date().toLocaleDateString("id-ID");

    const totalPenjualan = transaksi
        .filter(item => item.tanggal.startsWith(tanggalHariIni))
        .reduce((total, item) => total + Number(item.total), 0);

    document.getElementById("penjualan-hari-ini").textContent =
        "Rp" + totalPenjualan.toLocaleString("id-ID");
}

tampilkanPenjualanHariIni();
function tampilkanKeuntunganHariIni() {
    const transaksi = JSON.parse(localStorage.getItem("daftarTransaksi")) || [];

    const tanggalHariIni = new Date().toLocaleDateString("id-ID");

    const transaksiHariIni = transaksi.filter(item =>
        item.tanggal.startsWith(tanggalHariIni)
    );

    const keuntungan = transaksiHariIni.reduce((total, item) => {
        const modal = item.barang.reduce((jumlahModal, barang) => {
            return jumlahModal + Number(barang.modalSubtotal || 0);
        }, 0);

        return total + (Number(item.total) - modal);
    }, 0);

    document.getElementById("keuntungan-hari-ini").textContent =
        "Rp" + keuntungan.toLocaleString("id-ID");
}

tampilkanKeuntunganHariIni();