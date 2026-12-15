function tampilkanLaporan() {
    const transaksi = JSON.parse(localStorage.getItem("daftarTransaksi")) || [];
    const periode = document.getElementById("periode").value;

    const sekarang = new Date();
    const tanggalHariIni = sekarang.toLocaleDateString("id-ID");
    const bulanIni = sekarang.getMonth() + 1;
    const tahunIni = sekarang.getFullYear();

    const transaksiTerpilih = transaksi.filter(item => {
        if (!item.tanggal) return false;

        if (periode === "semua") return true;

        const tanggal = item.tanggal.split(",")[0].trim().split(" ")[0];
        const bagianTanggal = tanggal.split("/");

        const hari = Number(bagianTanggal[0]);
        const bulan = Number(bagianTanggal[1]);
        const tahun = Number(bagianTanggal[2]);

        if (periode === "hari") {
            return tanggal === tanggalHariIni;
        }

        if (periode === "bulan") {
            return bulan === bulanIni && tahun === tahunIni;
        }

        return false;
    });

    let omzet = 0;
    let modal = 0;
    let keuntungan = 0;

    transaksiTerpilih.forEach(item => {
        omzet += Number(item.total) || 0;

        let modalTransaksi = 0;

        (item.barang || []).forEach(barang => {
            modalTransaksi += Number(barang.modalSubtotal) || 0;
        });

        modal += modalTransaksi;
        keuntungan += (Number(item.total) || 0) - modalTransaksi;
    });

    document.getElementById("total-omzet").textContent =
        "Rp" + omzet.toLocaleString("id-ID");

    document.getElementById("total-modal").textContent =
        "Rp" + modal.toLocaleString("id-ID");

    document.getElementById("total-keuntungan").textContent =
        "Rp" + keuntungan.toLocaleString("id-ID");

    const tabel = document.getElementById("tabel-rincian-laporan");

tabel.innerHTML = "";

transaksiTerpilih.forEach((item, index) => {
    let modalTransaksi = 0;

    (item.barang || []).forEach(barang => {
        modalTransaksi += Number(barang.modalSubtotal) || 0;
    });

    const omzetTransaksi = Number(item.total) || 0;
    const keuntunganTransaksi = omzetTransaksi - modalTransaksi;

    tabel.innerHTML += `
        <tr>
            <td>${index + 1}</td>
            <td>${item.tanggal}</td>
            <td>Rp${omzetTransaksi.toLocaleString("id-ID")}</td>
            <td>Rp${modalTransaksi.toLocaleString("id-ID")}</td>
            <td>Rp${keuntunganTransaksi.toLocaleString("id-ID")}</td>
        </tr>
    `;
});

if (transaksiTerpilih.length === 0) {
    tabel.innerHTML = `
        <tr>
            <td colspan="5">Belum ada transaksi.</td>
        </tr>
    `;
}
}

tampilkanLaporan();