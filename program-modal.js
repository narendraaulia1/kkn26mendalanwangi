// Data Program Kerja
const programData = {
    program1: {
        title: "🌱 Pemilahan Sampah Organik & Anorganik",
        image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1200&h=800&fit=crop",
        tags: ["Lingkungan", "Rutin"],
        description: "Kami mengajak masyarakat untuk mulai memilah sampah rumah tangga menjadi sampah organik dan anorganik. Langkah sederhana ini membantu menjaga lingkungan tetap bersih sekaligus mempermudah pengolahan sampah di desa. Program ini dilaksanakan dengan memberikan edukasi kepada warga tentang pentingnya pemilahan sampah dan dampaknya terhadap kelestarian lingkungan.",
        benefits: [
            "Lingkungan desa menjadi lebih bersih dan sehat",
            "Sampah lebih mudah dikelola dan diolah",
            "Mengurangi pencemaran lingkungan dan polusi",
            "Meningkatkan kesadaran masyarakat tentang pengelolaan sampah"
        ]
    },
    program2: {
        title: "♻️ Pembuatan Kompos dari Sampah Organik",
        image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=1200&h=800&fit=crop",
        tags: ["Lingkungan", "Berkelanjutan"],
        description: "Sampah dapur dan sisa tanaman dimanfaatkan menjadi pupuk kompos yang berguna untuk pertanian warga, sehingga limbah rumah tangga dapat diolah menjadi sesuatu yang bermanfaat. Program ini mengajarkan teknik pembuatan kompos yang sederhana dan efektif, serta mendistribusikan hasil kompos kepada petani lokal.",
        benefits: [
            "Mengurangi limbah organik yang terbuang percuma",
            "Mendukung pertanian desa dengan pupuk alami",
            "Menghemat biaya pembelian pupuk kimia",
            "Menciptakan siklus ekonomi berkelanjutan di desa"
        ]
    },
    program3: {
        title: "🚧 Pemasangan Cermin Cembung di Area Belokan",
        image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200&h=800&fit=crop",
        tags: ["Keselamatan", "Infrastruktur"],
        description: "Untuk meningkatkan keselamatan pengguna jalan, kami membantu pemasangan cermin cembung di titik jalan yang rawan kecelakaan agar pengendara dapat melihat kendaraan dari arah berlawanan. Program ini dilakukan setelah survei lokasi dan identifikasi titik-titik rawan kecelakaan bersama dengan aparat desa dan masyarakat setempat.",
        benefits: [
            "Mengurangi risiko kecelakaan lalu lintas secara signifikan",
            "Membuat jalan desa lebih aman untuk semua pengguna",
            "Membantu visibilitas kendaraan di tikungan tajam",
            "Meningkatkan kewaspadaan pengendara di area belokan"
        ]
    },
    program4: {
        title: "📚 Kegiatan Mengajar di Sekolah Dasar",
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=800&fit=crop",
        tags: ["Pendidikan", "Mingguan"],
        description: "Kami turut membantu kegiatan belajar mengajar di sekolah dasar melalui pembelajaran kreatif, permainan edukatif, dan motivasi belajar bagi siswa. Program ini dilaksanakan dengan pendekatan yang menyenangkan agar siswa lebih antusias dalam belajar dan mengembangkan potensi mereka.",
        benefits: [
            "Meningkatkan semangat dan motivasi belajar siswa",
            "Memberikan pengalaman belajar baru yang menyenangkan",
            "Mengembangkan kreativitas dan kemampuan berpikir anak",
            "Membantu guru dalam memberikan variasi metode pembelajaran"
        ]
    },
    program5: {
        title: "🏡 Sosialisasi & Edukasi Masyarakat",
        image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&h=800&fit=crop",
        tags: ["Sosial", "Event"],
        description: "Tim KKN melakukan sosialisasi kepada warga mengenai berbagai program dan pentingnya menjaga lingkungan serta membangun desa bersama. Kegiatan ini meliputi pertemuan rutin dengan warga, diskusi kelompok, dan penyuluhan tentang pembangunan desa yang berkelanjutan.",
        benefits: [
            "Meningkatkan kesadaran dan partisipasi masyarakat",
            "Mempererat hubungan antara warga dan mahasiswa KKN",
            "Mendukung program pembangunan desa berkelanjutan",
            "Menciptakan komunikasi yang baik antara berbagai elemen masyarakat"
        ]
    }
};

// Fungsi untuk membuka modal
function openProgramModal(programId) {
    const modal = document.getElementById('programModal');
    const modalBody = document.getElementById('modalBody');
    const program = programData[programId];
    
    if (!program) return;
    
    // Buat konten modal
    const modalContent = `
        <div class="modal-header">
            <img src="${program.image}" alt="${program.title}">
            <div class="modal-header-overlay">
                <h2>${program.title}</h2>
                <div class="modal-header-tags">
                    ${program.tags.map(tag => `<span class="modal-tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
        <div class="modal-body">
            <div class="modal-description">
                <p>${program.description}</p>
            </div>
            <div class="modal-benefits">
                <h3>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                    Manfaat untuk Warga
                </h3>
                <div class="benefit-list">
                    ${program.benefits.map((benefit, index) => `
                        <div class="benefit-item">
                            <div class="benefit-icon">${index + 1}</div>
                            <div class="benefit-text">
                                <p>${benefit}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    modalBody.innerHTML = modalContent;
    modal.classList.add('active');
    document.body.classList.add('modal-open');
}

// Fungsi untuk menutup modal
function closeProgramModal() {
    const modal = document.getElementById('programModal');
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
}

// Tutup modal dengan tombol ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProgramModal();
    }
});

// Prevent scroll on body when modal is open
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('programModal');
    
    // Tambahkan event listener untuk scroll pada modal content
    const modalContent = document.querySelector('.program-modal-content');
    if (modalContent) {
        modalContent.addEventListener('wheel', function(e) {
            e.stopPropagation();
        });
    }
});
