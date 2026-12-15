
let scanner = null;

function mulaiScan() {
    const area = document.getElementById("area-scan");

    if (!area) {
        alert("Area scanner tidak ditemukan!");
        return;
    }

    scanner = new Html5Qrcode("area-scan");

    scanner.start(
        { facingMode: "environment" },
        {
            fps: 10,
            qrbox: { width: 250, height: 150 }
        },
        function(barcode) {
            const index = daftarBarang.findIndex(
                barang => String(barang.barcode) === String(barcode)
            );

            if (index === -1) {
                alert("Barcode belum terdaftar di Data Barang!");
                return;
            }

            pilihanBarang.value = index;
            document.getElementById("jumlah-barang").value = 1;

            tambahKeKeranjang();

            hentikanScan();
        }
    ).catch(function(error) {
        alert("Kamera tidak dapat dibuka. Periksa izin kamera HP.");
        console.error(error);
    });
}

function hentikanScan() {
    if (scanner) {
        scanner.stop().then(() => {
            scanner.clear();
            scanner = null;
        }).catch(error => console.error(error));
    }
}
