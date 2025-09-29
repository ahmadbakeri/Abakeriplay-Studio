// JavaScript untuk menu burger
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

// Animasi Fade-in saat elemen masuk ke dalam viewport
const sections = document.querySelectorAll('.fade-in-section');
if (sections.length > 0) {
    const observerOptions = { threshold: 0.2 };
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    sections.forEach(section => { observer.observe(section); });
}

// ===== LOGIKA BARU: MEMBUAT SETIAP KARTU PAKET DAPAT DI-KLIK =====

// Ganti dengan nomor WhatsApp Business Anda.
// Format: kode negara + nomor (tanpa +, 0, atau spasi).
const waNumber = '6283185226540'; 

// 1. Pilih semua elemen dengan kelas .package-card
const packageCards = document.querySelectorAll('.package-card');

// 2. Tambahkan event listener untuk setiap kartu paket
if (packageCards.length > 0) {
    packageCards.forEach(card => {
        card.addEventListener('click', function() {
            // Ambil nama layanan dari atribut 'data-service' pada kartu yang diklik
            const selectedService = this.getAttribute('data-service');
            
            // Jika atribut 'data-service' ada, lanjutkan
            if (selectedService) {
                // Buat pesan default untuk WhatsApp
                const message = `Halo Abakeriplay Studio, saya tertarik untuk memesan layanan *${selectedService}*. Mohon informasinya, terima kasih.`;
                
                // Encode pesan agar sesuai format URL
                const encodedMessage = encodeURIComponent(message);
                
                // Buat URL lengkap untuk WhatsApp
                const waUrl = `https://wa.me/${waNumber}?text=${encodedMessage}`;
                
                // Buka URL WhatsApp di tab browser baru
                window.open(waUrl, '_blank');
            }
        });
    });
}
