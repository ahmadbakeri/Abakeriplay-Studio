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

// --- PENGATURAN DAN FUNGSI UTAMA ---

// Ganti dengan nomor WhatsApp Business Anda
const waNumber = '6283185226540';

// FUNGSI 1: Membuat setiap kartu paket dapat diklik
const packageCards = document.querySelectorAll('.package-card');
if (packageCards.length > 0) {
    packageCards.forEach(card => {
        card.addEventListener('click', function() {
            // Mengambil nama layanan dari atribut 'data-service' yang baru ditambahkan
            const selectedService = this.getAttribute('data-service');
            if (selectedService) {
                const message = `Halo Abakeriplay Studio, saya tertarik untuk memesan layanan *${selectedService}*. Mohon informasinya, terima kasih.`;
                const encodedMessage = encodeURIComponent(message);
                const waUrl = `https://wa.me/${waNumber}?text=${encodedMessage}`;
                window.open(waUrl, '_blank');
            }
        });
    });
}

// FUNGSI 2: Logika untuk modal dari tombol "Mulai Project Baru"
const tombolCta = document.getElementById('tombol-cta');
const modalOverlay = document.getElementById('project-modal');
const modalCloseBtn = document.querySelector('.modal-close');
const serviceChoiceBtns = document.querySelectorAll('.service-choice-btn');

// Tampilkan modal saat tombol CTA di-klik
if (tombolCta && modalOverlay) {
    tombolCta.addEventListener('click', function() {
        modalOverlay.style.display = 'flex';
        setTimeout(() => modalOverlay.classList.add('active'), 10);
    });
}

// Fungsi untuk menutup modal
function closeModal() {
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
        setTimeout(() => {
            modalOverlay.style.display = 'none';
        }, 400); // Sesuaikan dengan durasi transisi CSS
    }
}

// Event listener untuk menutup modal
if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
}
if (modalOverlay) {
    modalOverlay.addEventListener('click', function(event) {
        if (event.target === modalOverlay) {
            closeModal();
        }
    });
}

// Arahkan ke WhatsApp saat layanan di dalam MODAL dipilih
if (serviceChoiceBtns.length > 0) {
    serviceChoiceBtns.forEach(button => {
        button.addEventListener('click', function() {
            const selectedService = this.getAttribute('data-service');
            const message = `Halo Abakeriplay Studio, saya tertarik untuk memesan layanan *${selectedService}*. Mohon informasinya, terima kasih.`;
            const encodedMessage = encodeURIComponent(message);
            const waUrl = `https://wa.me/${waNumber}?text=${encodedMessage}`;
            
            window.open(waUrl, '_blank');
            closeModal();
        });
    });
}

