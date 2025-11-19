// 1. KITA TANGKAP DULU ELEMENNYA DARI HTML
const inputan = document.getElementById('teksInput');
const tombol = document.getElementById('tombolTambah');
const daftar = document.getElementById('daftarList');

// 2. KITA BIKIN PERINTAH: "KALAU TOMBOL DIKLIK..." (Event Handling)
tombol.addEventListener('click', function() {

    // Ambil teks yang ditulis user
    const isiTeks = inputan.value;

    // Cek: Kalau kosong, jangan jalan
    if (isiTeks === "") {
        alert("Isi dulu dong, jangan kosong!");
        return;
    }

    // 3. DOM MANIPULATION: BIKIN ELEMENT BARU
    // Bikin wadah 'li' baru
    const itemBaru = document.createElement('li');
    
    // Isi wadah itu dengan teks dari user
    itemBaru.innerText = isiTeks;

    // Tempelkan ke dalam daftar (ul)
    daftar.appendChild(itemBaru);

    // 4. BERSIH-BERSIH
    // Kosongkan lagi kolom input biar enak ngetik lagi
    inputan.value = "";
});