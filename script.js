// FITUR PENCARIAN DAN FILTER PRODUK // 

// Mengambil elemen pencarian
const searchProduct = document.getElementById("searchProduct");

// Mengambil elemen filter kategori
const filterCategory = document.getElementById("filterCategory");

// Mengambil seluruh produk
const productItems = document.querySelectorAll(".product-item");


// Membuat fungsi filter produk
function filterProducts() {

    // Mengambil kata yang diketik pengguna
    const keyword = searchProduct.value.toLowerCase();

    // Mengambil kategori yang dipilih
    const category = filterCategory.value;


    // Memeriksa setiap produk
    productItems.forEach(function(item) {

        // Mengambil teks produk
        const productText = item.textContent.toLowerCase();

        // Mengambil kategori produk
        const productCategory = item.dataset.category;


        // Memeriksa nama dan deskripsi produk
        const matchSearch = productText.includes(keyword);

        // Memeriksa kategori produk
        const matchCategory =
            category === "semua" ||
            productCategory === category;


        // Menampilkan produk yang sesuai
        if (matchSearch && matchCategory) {

            item.style.display = "";

        } else {

            item.style.display = "none";

        }

    });

}


// Menjalankan pencarian ketika pengguna mengetik
searchProduct.addEventListener("input", filterProducts);


// Menjalankan filter ketika kategori dipilih
filterCategory.addEventListener("change", filterProducts);


// DETAIL PRODUK // 

function lihatDetail(id) {

    // Mencari produk berdasarkan ID
    const produk = [
        {
            id: 1,
            nama: "Helm Pemadam Kebakaran",
            kategori: "APD",
            harga: "Rp1.299.900",
            gambar: "images/helm.jpg",
            deskripsi: "Helm pelindung kepala untuk petugas pemadam kebakaran."
        },
        {
            id: 2,
            nama: "Baju Pemadam Kebakaran",
            kategori: "APD",
            harga: "Rp3.199.900",
            gambar: "images/baju-pemadam.jpg",
            deskripsi: "Pakaian pelindung khusus untuk petugas pemadam kebakaran."
        },
        {
            id: 3,
            nama: "Pompa Punggung 20 Liter",
            kategori: "Alat Pemadam",
            harga: "Rp1.599.900",
            gambar: "images/pompa-gendong.jpg",
            deskripsi: "Pompa air gendong untuk membantu pemadaman awal kebakaran."
        },
        {
            id: 4,
            nama: "APAR Powder 6 Kg",
            kategori: "Alat Pemadam",
            harga: "Rp830.550",
            gambar: "images/apar.jpg",
            deskripsi: "Alat pemadam api ringan dengan media dry chemical powder."
        },
        {
            id: 5,
            nama: "Pompa Kebakaran Portable",
            kategori: "Alat Pemadam",
            harga: "Rp15.000.000",
            gambar: "images/pompa-portable.jpg",
            deskripsi: "Pompa air portable untuk mendukung operasi pemadaman."
        },
        {
            id: 6,
            nama: "Baju Tahan Panas Aluminized",
            kategori: "APD",
            harga: "Rp13.800.000",
            gambar: "images/baju-tahan-panas.jpg",
            deskripsi: "Pakaian pelindung khusus untuk menghadapi paparan panas."
        }
    ];

    // Mengambil data produk
    const item = produk.find(p => p.id === id);

    if (!item) return;

    // Menampilkan informasi produk
    document.getElementById("detailGambar").src = item.gambar;

    document.getElementById("detailNama").innerText = item.nama;

    document.getElementById("detailKategori").innerText = item.kategori;

    document.getElementById("detailHarga").innerText = item.harga;

    document.getElementById("detailDeskripsi").innerText = item.deskripsi;

    // Membuka modal Bootstrap
    const modal = new bootstrap.Modal(
        document.getElementById("detailModal")
    );

    modal.show();

}

// FITUR KERANJANG BELANJA //

// Data produk untuk keranjang
const cartProducts = [
    {
        id: 1,
        nama: "Helm Pemadam Kebakaran",
        harga: 1299900,
        gambar: "images/helm.jpg"
    },
    {
        id: 2,
        nama: "Baju Pemadam Kebakaran",
        harga: 3199900,
        gambar: "images/baju-pemadam.jpg"
    },
    {
        id: 3,
        nama: "Pompa Punggung 20 Liter",
        harga: 1599900,
        gambar: "images/pompa-gendong.jpg"
    },
    {
        id: 4,
        nama: "APAR Powder 6 Kg",
        harga: 830550,
        gambar: "images/apar.jpg"
    },
    {
        id: 5,
        nama: "Pompa Kebakaran Portable",
        harga: 15000000,
        gambar: "images/pompa-portable.jpg"
    },
    {
        id: 6,
        nama: "Baju Tahan Panas Aluminized",
        harga: 13800000,
        gambar: "images/baju-tahan-panas.jpg"
    }
];

// Menampung produk yang dipilih
let keranjang = [];

// Mengubah angka menjadi format Rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);
}

// Fungsi menambahkan produk ke keranjang
function tambahKeranjang(id) {

    // Mencari produk berdasarkan ID
    const produk = cartProducts.find(item => item.id === id);

    if (!produk) return;

    // Memeriksa apakah produk sudah ada di keranjang
    const itemKeranjang = keranjang.find(item => item.id === id);

    if (itemKeranjang) {

        // Menambah jumlah produk
        itemKeranjang.jumlah++;

    } else {

        // Memasukkan produk baru
        keranjang.push({
            ...produk,
            jumlah: 1
        });

    }

    // Memperbarui jumlah keranjang
    updateKeranjang();

    alert("Produk berhasil ditambahkan ke keranjang!");
}

// Memperbarui jumlah produk di navbar
function updateKeranjang() {

    // Menghitung seluruh jumlah produk
    const jumlah = keranjang.reduce(function(total, item) {
        return total + item.jumlah;
    }, 0);

    // Menampilkan jumlah produk
    document.getElementById("jumlahCart").innerText = jumlah;
}

// Menampilkan isi keranjang
function lihatKeranjang() {

    const isiCart = document.getElementById("isiCart");
    const totalCart = document.getElementById("totalCart");

    // Jika keranjang kosong
    if (keranjang.length === 0) {

        isiCart.innerHTML = `
            <p class="text-center text-muted">
                Keranjang masih kosong.
            </p>
        `;

        totalCart.innerText = "Rp0";

    } else {

        let total = 0;

        let tampilan = "";

        // Menampilkan setiap produk
        keranjang.forEach(function(item) {

            total += item.harga * item.jumlah;

            tampilan += `
                <div class="d-flex align-items-center gap-3 mb-3">
                    <img src="${item.gambar}"
                         width="80"
                         height="80"
                         class="rounded"
                         style="object-fit: cover;">

                    <div class="flex-grow-1">
                        <h6>${item.nama}</h6>
                        <p class="text-danger mb-0">
                            ${formatRupiah(item.harga)}
                        </p>
                        <div class="d-flex align-items-center gap-2 mt-2">

    <button
        class="btn btn-sm btn-outline-secondary"
        onclick="ubahJumlah(${item.id}, -1)">
        -
    </button>

    <span>${item.jumlah}</span>

    <button
        class="btn btn-sm btn-outline-secondary"
        onclick="ubahJumlah(${item.id}, 1)">
        +
    </button>

    <button
        class="btn btn-sm btn-outline-danger"
        onclick="hapusKeranjang(${item.id})">
        <i class="bi bi-trash"></i>
    </button>

</div>
                    </div>
                </div>
                <hr>
            `;
        });

        isiCart.innerHTML = tampilan;

        totalCart.innerText = formatRupiah(total);

    }

    // Membuka modal keranjang
    const modal = bootstrap.Modal.getOrCreateInstance(
        document.getElementById("modalCart")
    );

    modal.show();
}

// Mengubah jumlah produk dalam keranjang
function ubahJumlah(id, perubahan) {

    const item = keranjang.find(item => item.id === id);

    if (!item) return;

    item.jumlah += perubahan;

    // Menghapus produk jika jumlah menjadi 0
    if (item.jumlah <= 0) {
        keranjang = keranjang.filter(item => item.id !== id);
    }

    updateKeranjang();
    lihatKeranjang();
}

// Menghapus produk dari keranjang
function hapusKeranjang(id) {

    // Menghapus produk berdasarkan ID
    keranjang = keranjang.filter(item => item.id !== id);

    // Memperbarui jumlah keranjang
    updateKeranjang();

    // Memperbarui tampilan keranjang
    lihatKeranjang();
}

// PROSES CHECKOUT MELALUI WHATSAPP
function checkout() {

    // Memeriksa apakah keranjang kosong
    if (keranjang.length === 0) {
        alert("Keranjang belanja masih kosong!");
        return;
    }

    // Nomor WhatsApp penjual
    const nomorWhatsApp = "6281364686107";

    // Membuat daftar pesanan
    let pesan = "Halo, saya ingin memesan produk berikut:\n\n";

    let total = 0;

    keranjang.forEach(function(item, index) {

        const subtotal = item.harga * item.jumlah;

        total += subtotal;

        pesan += `${index + 1}. ${item.nama}\n`;
        pesan += `   Jumlah: ${item.jumlah}\n`;
        pesan += `   Harga: ${formatRupiah(item.harga)}\n`;
        pesan += `   Subtotal: ${formatRupiah(subtotal)}\n\n`;

    });

    pesan += `Total Belanja: ${formatRupiah(total)}\n\n`;
    pesan += "Mohon informasi mengenai proses pemesanan. Terima kasih.";

    // Membuka WhatsApp
    const url = "https://wa.me/" + nomorWhatsApp +
        "?text=" + encodeURIComponent(pesan);

    window.open(url, "_blank");
}

