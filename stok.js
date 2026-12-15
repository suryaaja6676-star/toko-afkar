const daftarBarang = JSON.parse(localStorage.getItem("daftarBarang")) || [];

const tabelStok = document.getElementById("tabel-stok");

function tampilkanStok() {
    tabelStok.innerHTML = "";

    if (daftarBarang.length === 0) {
        tabelStok.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;">
                    Belum ada data barang
                </td>
            </tr>
        `;
        return;
    }

    daftarBarang.forEach((barang, index) => {
        const minimum = barang.minimumStok ?? 5;

        const status = barang.stok <= minimum
            ? '<span style="color:red;font-weight:bold;">Stok Menipis</span>'
            : '<span style="color:green;font-weight:bold;">Stok Aman</span>';

        tabelStok.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${barang.nama}</td>
                <td>${barang.satuan}</td>
                <td>${barang.stok}</td>
                <td>${minimum}</td>
                <td>${status}</td>
            </tr>
        `;
    });
}

tampilkanStok();
const pilihBarang = document.getElementById("pilih-barang");

function isiPilihanBarang() {
    pilihBarang.innerHTML = '<option value="">Pilih Barang</option>';

    daftarBarang.forEach((barang, index) => {
        pilihBarang.innerHTML += `
            <option value="${index}">
                ${barang.nama}
            </option>
        `;
    });
}

isiPilihanBarang();
document.getElementById("form-stok").addEventListener("submit", function(e) {
    e.preventDefault();

    const index = Number(pilihBarang.value);
    const jenis = document.getElementById("jenis-stok").value;
    const jumlah = Number(document.getElementById("jumlah-stok").value);
    const keterangan = document.getElementById("keterangan-stok").value;

    if (!pilihBarang.value || !jenis || jumlah <= 0) {
        alert("Lengkapi data stok terlebih dahulu!");
        return;
    }

    const barang = daftarBarang[index];

    if (jenis === "keluar" && jumlah > barang.stok) {
        alert("Stok tidak mencukupi!");
        return;
    }

    if (jenis === "masuk") {
        barang.stok += jumlah;
    } else {
        barang.stok -= jumlah;
    }

    localStorage.setItem("daftarBarang", JSON.stringify(daftarBarang));

    const riwayatStok = JSON.parse(localStorage.getItem("riwayatStok")) || [];

    riwayatStok.push({
        tanggal: new Date().toLocaleString("id-ID"),
        nama: barang.nama,
        jenis: jenis,
        jumlah: jumlah,
        keterangan: keterangan
    });

    localStorage.setItem("riwayatStok", JSON.stringify(riwayatStok));

    alert("Perubahan stok berhasil disimpan!");

    document.getElementById("form-stok").reset();

tampilkanStok();
isiPilihanBarang();
});
function tampilkanRiwayatStok() {
    const tabelRiwayat = document.getElementById("tabel-riwayat-stok");
    const riwayat = JSON.parse(localStorage.getItem("riwayatStok")) || [];

    tabelRiwayat.innerHTML = "";

    if (riwayat.length === 0) {
        tabelRiwayat.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;">
                    Belum ada riwayat perubahan stok
                </td>
            </tr>
        `;
        return;
    }

    riwayat.forEach((data, index) => {
        tabelRiwayat.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${data.tanggal}</td>
                <td>${data.nama}</td>
                <td>${data.jenis === "masuk" ? "Stok Masuk" : "Stok Keluar"}</td>
                <td>${data.jumlah}</td>
                <td>${data.keterangan || "-"}</td>
            </tr>
        `;
    });
}

tampilkanRiwayatStok();
tampilkanStok();
isiPilihanBarang();