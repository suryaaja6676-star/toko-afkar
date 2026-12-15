// DATA BARANG TOKO AFKAR

let daftarBarang = JSON.parse(localStorage.getItem("daftarBarang")) || [];
let indexEdit = null;

const form = document.getElementById("form-barang");
const tabel = document.getElementById("tabel-barang");
const pencarian = document.getElementById("cari-barang");

// MENYIMPAN DATA KE LOCAL STORAGE
function simpanData() {
    localStorage.setItem("daftarBarang", JSON.stringify(daftarBarang));
}

// MENAMPILKAN BARANG
function tampilkanBarang() {
    const kataKunci = pencarian.value.toLowerCase();

    const hasil = daftarBarang
        .map((barang, index) => ({ barang, index }))
        .filter(item =>
            item.barang.nama.toLowerCase().includes(kataKunci)
        );

    tabel.innerHTML = "";

    hasil.forEach((item, nomor) => {
        const barang = item.barang;
        const index = item.index;

        tabel.innerHTML += `
            <tr>
                <td>${nomor + 1}</td>
                <td>${barang.nama}</td>
                <td>${barang.barcode || "-"}</td>
                <td>${barang.satuan}</td>
                <td>Rp${barang.modal.toLocaleString("id-ID")}</td>
                <td>Rp${barang.jual.toLocaleString("id-ID")}</td>
                <td>${barang.stok}</td>
<td>
    ${
        barang.stok <= (barang.minimumStok ?? 5)
        ? '<span style="color:red; font-weight:bold;">Stok Menipis</span>'
        : '<span style="color:green; font-weight:bold;">Stok Aman</span>'
    }
</td>
                <td>
                    <button onclick="editBarang(${index})">Edit</button>
                    <button onclick="hapusBarang(${index})">Hapus</button>
                </td>
            </tr>
        `;
    });
}

// FITUR PENCARIAN
pencarian.addEventListener("input", tampilkanBarang);

// TAMBAH DAN SIMPAN PERUBAHAN BARANG
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const barangBaru = {
    nama: document.getElementById("nama").value,
    kategori: document.getElementById("kategori").value,
    barcode: document.getElementById("barcode").value.trim(),
    satuan: document.getElementById("satuan").value,    modal: Number(document.getElementById("modal").value),
    jual: Number(document.getElementById("jual").value),
    stok: Number(document.getElementById("stok").value),
    minimumStok: Number(document.getElementById("minimum-stok").value),

    paket: Array.from(document.querySelectorAll("#daftar-paket .paket-row"))
        .map(baris => ({
            jumlah: Number(baris.querySelector(".jumlah-paket").value),
            harga: Number(baris.querySelector(".harga-paket").value)
        }))
        .filter(p => p.jumlah >= 2 && p.harga > 0)
};

    if (indexEdit === null) {
        daftarBarang.push(barangBaru);
        alert("Barang berhasil ditambahkan!");
    } else {
        daftarBarang[indexEdit] = barangBaru;
        indexEdit = null;
        alert("Perubahan barang berhasil disimpan!");
    }

    simpanData();
    tampilkanBarang();
    form.reset();

    form.querySelector("button[type='submit']").textContent = "Simpan Barang";
});

// FUNGSI EDIT BARANG
function editBarang(index) {
    const barang = daftarBarang[index];

    document.getElementById("nama").value = barang.nama;
    document.getElementById("kategori").value = barang.kategori;
    document.getElementById("barcode").value = barang.barcode || "";
    document.getElementById("satuan").value = barang.satuan;
    document.getElementById("modal").value = barang.modal;
    document.getElementById("jual").value = barang.jual;
    document.getElementById("stok").value = barang.stok;

    // MENAMPILKAN ATURAN HARGA PAKET
    const daftar = document.getElementById("daftar-paket");
    daftar.innerHTML = "";

    (barang.paket || []).forEach(paket => {
        tambahPaket();

        const baris = daftar.lastElementChild;
        baris.querySelector(".jumlah-paket").value = paket.jumlah;
        baris.querySelector(".harga-paket").value = paket.harga;
    });

    indexEdit = index;

    form.querySelector("button[type='submit']").textContent = "Simpan Perubahan";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// FUNGSI HAPUS BARANG
function hapusBarang(index) {
    if (confirm("Yakin ingin menghapus barang ini?")) {
        daftarBarang.splice(index, 1);

        simpanData();
        tampilkanBarang();
        form.reset();
document.getElementById("daftar-paket").innerHTML = "";

        alert("Barang berhasil dihapus!");
    }
}

// TAMPILKAN DATA SAAT HALAMAN DIBUKA
tampilkanBarang();
// MENAMBAHKAN BARIS HARGA PAKET
function tambahPaket() {
    const daftar = document.getElementById("daftar-paket");

    const baris = document.createElement("div");
    baris.className = "paket-row";

    baris.innerHTML = `
        <input
            type="number"
            class="jumlah-paket"
            min="2"
            placeholder="Jumlah barang"
        >

        <input
            type="number"
            class="harga-paket"
            min="0"
            placeholder="Harga paket (Rp)"
        >

        <button type="button" onclick="this.parentElement.remove()">
            Hapus
        </button>
    `;

    daftar.appendChild(baris);
}