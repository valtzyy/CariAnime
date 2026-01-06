const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const animeContainer = document.getElementById('anime-container');

// 1. Alamat Dasar API (Dapur-nya Data Anime)
const API_URL = 'https://api.jikan.moe/v4/anime';

// 2. Fungsi Utama: Mengambil Data dari Internet
async function searchAnime(query) {
    // Tampilkan loading (opsional, agar user tahu sedang proses)
    animeContainer.innerHTML = '<p style="text-align:center;">Sedang mencari...</p>';

    try {
        // Minta data ke Jikan API
        // sfw=true artinya "Safe For Work" (filter konten dewasa)
        const response = await fetch(`${API_URL}?q=${query}&sfw=false`);
        const data = await response.json();

        // Kirim data anime yang didapat ke fungsi penampil
        displayAnime(data.data);

    } catch (error) {
        console.log(error);
        animeContainer.innerHTML = '<p style="text-align:center;">Gagal mengambil data. Cek koneksi internetmu.</p>';
    }
}

// 3. Fungsi Penampil: Membuat Kartu Anime di Layar
function displayAnime(animeList) {
    // Bersihkan layar dulu
    animeContainer.innerHTML = '';

    // Cek jika tidak ada hasil
    if (animeList.length === 0) {
        animeContainer.innerHTML = '<p style="text-align:center;">Anime tidak ditemukan.</p>';
        return;
    }

    // Ulangi (Loop) untuk setiap anime yang didapat
    animeList.forEach(anime => {
        // Buat elemen div baru
        const animeCard = document.createElement('div');
        animeCard.classList.add('anime-card');

        // Isi HTML di dalam kartu
        // Kita ambil: Gambar, Judul, dan Rating
        animeCard.innerHTML = `
            <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
            <div class="anime-info">
                <h3>${anime.title}</h3>
                <span>⭐ ${anime.score ? anime.score : '-'}</span>
            </div>
        `;

        // Tambahkan fitur klik: Buka halaman asli di MyAnimeList
        animeCard.addEventListener('click', () => {
            showModal(anime);
        });

        // Masukkan kartu ke dalam container utama
        animeContainer.appendChild(animeCard);
    });
}

// 4. Event Listener: Saat tombol Enter ditekan
searchForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Mencegah halaman reload sendiri

    const searchTerm = searchInput.value;
    
    if (searchTerm) {
        searchAnime(searchTerm);
        searchInput.value = ''; // Kosongkan kolom pencarian
    }
});

// 5. Bonus: Tampilkan rekomendasi awal saat pertama dibuka
searchAnime('Naruto'); 

// --- BAGIAN MODAL ---
const modal = document.getElementById('modal');
const closeBtn = document.querySelector('.close-btn');

// Elemen di dalam modal yang akan kita isi datanya
const modalTitle = document.getElementById('modal-title');
const modalImg = document.getElementById('modal-img');
const modalSynopsis = document.getElementById('modal-synopsis');
const modalScore = document.getElementById('modal-score');
const modalStatus = document.getElementById('modal-status');

// Fungsi Membuka Modal
function showModal(anime) {
    // Isi data ke dalam elemen HTML
    modalTitle.innerText = anime.title;
    modalImg.src = anime.images.jpg.image_url;
    modalStatus.innerText = anime.status;
    modalScore.innerText = `⭐ ${anime.score ? anime.score : 'N/A'}`;
    
    // Cek apakah ada sinopsis, kalau tidak ada tulis pesan default
    modalSynopsis.innerText = anime.synopsis ? anime.synopsis : "Sinopsis belum tersedia.";

    // Tampilkan modal (Ubah CSS display)
    modal.style.display = 'flex';
}

// Fungsi Menutup Modal
closeBtn.onclick = function() {
    modal.style.display = "none";
}

// Tutup modal jika user klik di area gelap (luar kotak)
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

