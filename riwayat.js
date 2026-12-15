// MENGAMBIL DATA RIWAYAT TRANSAKSI
let daftarTransaksi = JSON.parse(localStorage.getItem("daftarTransaksi")) || [];

const tabel = document.getElementById("tabel-riwayat");

// MENAMPILKAN RIWAYAT TRANSAKSI
function tampilkanRiwayat() {

    tabel.innerHTML = "";

    if (daftarTransaksi.length === 0) {
        tabel.innerHTML = `
            <tr>
                <td colspan="8">Belum ada transaksi.</td>
            </tr>
        `;
        return;
    }

    daftarTransaksi.forEach((transaksi, index) => {

        const jumlahBarang = transaksi.barang.reduce((total, item) => {
            return total + item.jumlah;
        }, 0);

        tabel.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${transaksi.tanggal}</td>
                <td>${jumlahBarang}</td>
                <td>Rp${transaksi.total.toLocaleString("id-ID")}</td>
                <td>${transaksi.metode}</td>
                <td>Rp${transaksi.dibayar.toLocaleString("id-ID")}</td>
                <td>Rp${transaksi.kembalian.toLocaleString("id-ID")}</td>
                <td>
    <button onclick="lihatDetail(${index})">
        Detail
    </button>
</td>
            </tr>
        `;
    });
}

// MENJALANKAN SAAT HALAMAN DIBUKA
tampilkanRiwayat();

// MENAMPILKAN DETAIL TRANSAKSI
function lihatDetail(index) {

    const transaksi = daftarTransaksi[index];
    const detail = document.getElementById("detail-transaksi");
    const isiDetail = document.getElementById("isi-detail-transaksi");

    let daftarBarangHTML = "";

    transaksi.barang.forEach(item => {
        const hargaRataRata = item.subtotal / item.jumlah;

        daftarBarangHTML += `
            <tr>
                <td>${item.nama}</td>
                <td>${item.jumlah}</td>
                <td>Rp${hargaRataRata.toLocaleString("id-ID")}</td>
                <td>Rp${item.subtotal.toLocaleString("id-ID")}</td>
            </tr>
        `;
    });

    isiDetail.innerHTML = `
        <h2 style="text-align:center;">TOKO AFKAR</h2>
        <p style="text-align:center;">Terima kasih telah berbelanja</p>
        <hr>

        <p><strong>No. Transaksi:</strong> TRX-${index + 1}</p>
        <p><strong>Tanggal:</strong> ${transaksi.tanggal}</p>

        <table>
            <thead>
                <tr>
                    <th>Nama Barang</th>
                    <th>Jumlah</th>
                    <th>Harga Rata-rata</th>
                    <th>Subtotal</th>
                </tr>
            </thead>
            <tbody>
                ${daftarBarangHTML}
            </tbody>
        </table>

        <h3>Total: Rp${transaksi.total.toLocaleString("id-ID")}</h3>
        <p>Metode Pembayaran: ${transaksi.metode}</p>
        <p>Uang Dibayar: Rp${transaksi.dibayar.toLocaleString("id-ID")}</p>
        <p>Kembalian: Rp${transaksi.kembalian.toLocaleString("id-ID")}</p>
    `;

    detail.style.display = "block";
}

// MENUTUP DETAIL TRANSAKSI
function tutupDetail() {
    document.getElementById("detail-transaksi").style.display = "none";
}
// FUNGSI CETAK STRUK BERDASARKAN UKURAN KERTAS
function cetakStruk() {

    const ukuran = document.getElementById("ukuran-kertas").value;

    let lebar = ukuran === "58mm" ? "54mm" :
                ukuran === "80mm" ? "76mm" :
                ukuran === "A5" ? "148mm" : "210mm";

    let aturan = document.getElementById("aturan-cetak");

    if (!aturan) {
        aturan = document.createElement("style");
        aturan.id = "aturan-cetak";
        document.head.appendChild(aturan);
    }

    aturan.textContent = `
        @media print {
            @page {
                size: ${ukuran === "A4" ? "A4" : ukuran === "A5" ? "A5" : ukuran + " auto"};
                margin: ${ukuran === "A4" || ukuran === "A5" ? "10mm" : "2mm"};
            }

            #detail-transaksi {
                width: ${lebar} !important;
            }
        }
    `;

    window.print();
}