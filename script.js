// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animasi hamburger
            const spans = hamburger.querySelectorAll('span');
            spans.forEach(span => span.classList.toggle('active'));
        });
    }
    
    // Tutup menu saat klik link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    // Animasi counter statistik (hanya di halaman beranda)
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length > 0) {
        animateNumbers(statNumbers);
    }
    
    // Form submission handler (halaman kontak)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Efek scroll untuk navbar
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.background = '#1a3a1a';
        } else {
            header.style.background = 'linear-gradient(135deg, #2c5f2d 0%, #1a3a1a 100%)';
        }
    });
});

// Fungsi animasi angka counter
function animateNumbers(elements) {
    elements.forEach(element => {
        const target = parseInt(element.getAttribute('data-target'));
        if (isNaN(target)) return;
        
        let current = 0;
        const increment = target / 50; // Animasi selama kurang lebih 50 frame
        const duration = 2000; // 2 detik
        const stepTime = duration / 50;
        
        const counter = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target.toLocaleString('id-ID');
                clearInterval(counter);
            } else {
                element.textContent = Math.floor(current).toLocaleString('id-ID');
            }
        }, stepTime);
    });
}

// Handler untuk form kontak
function handleFormSubmit(e) {
    e.preventDefault();
    
    const nama = document.getElementById('nama').value;
    const email = document.getElementById('email').value;
    const telepon = document.getElementById('telepon').value;
    const subject = document.getElementById('subject').value;
    const pesan = document.getElementById('pesan').value;
    const formMessage = document.getElementById('formMessage');
    
    // Validasi sederhana
    if (!nama || !email || !pesan) {
        showMessage('Mohon lengkapi semua field yang wajib diisi!', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showMessage('Mohon masukkan alamat email yang valid!', 'error');
        return;
    }
    
    // Simulasi pengiriman data (dalam implementasi nyata, ini akan dikirim ke server)
    const formData = {
        nama: nama,
        email: email,
        telepon: telepon,
        subject: subject,
        pesan: pesan,
        tanggal: new Date().toISOString()
    };
    
    console.log('Data form yang dikirim:', formData);
    
    // Simpan ke localStorage sebagai simulasi database
    saveToLocalStorage(formData);
    
    // Tampilkan pesan sukses
    showMessage('Terima kasih! Pesan Anda telah terkirim. Kami akan menghubungi Anda segera.', 'success');
    
    // Reset form
    document.getElementById('contactForm').reset();
}

// Validasi email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Tampilkan pesan
function showMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        
        // Hilangkan pesan setelah 5 detik
        setTimeout(() => {
            formMessage.textContent = '';
            formMessage.className = 'form-message';
        }, 5000);
    }
}

// Simpan data ke localStorage (simulasi database)
function saveToLocalStorage(data) {
    let messages = JSON.parse(localStorage.getItem('lazis_messages') || '[]');
    messages.push(data);
    localStorage.setItem('lazis_messages', JSON.stringify(messages));
}

// Efek fade-in untuk elemen saat scroll (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Terapkan efek fade-in ke berbagai elemen
document.querySelectorAll('.program-card, .stat-card, .tim-card, .program-detail-card, .rekening-card, .info-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Smooth scroll untuk anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Tooltip untuk nomor rekening (copy ke clipboard)
document.querySelectorAll('.no-rekening').forEach(element => {
    element.style.cursor = 'pointer';
    element.addEventListener('click', function() {
        const text = this.textContent;
        navigator.clipboard.writeText(text).then(() => {
            // Tampilkan notifikasi temporary
            const originalText = this.textContent;
            this.textContent = '✓ Tersalin!';
            setTimeout(() => {
                this.textContent = originalText;
            }, 2000);
        }).catch(err => {
            console.error('Gagal menyalin: ', err);
        });
    });
});

// Tambahkan tooltip title
document.querySelectorAll('.no-rekening').forEach(el => {
    el.title = 'Klik untuk menyalin nomor rekening';
});

// Animasi loading saat page load
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Handle jika ada error gambar
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.src = 'https://via.placeholder.com/400x300?text=Image+Not+Found';
        this.alt = 'Gambar tidak tersedia';
    });
});

// Fungsi untuk menampilkan tahun dinamis di footer (opsional)
function updateCopyrightYear() {
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = `&copy; ${currentYear} LAZIS. All rights reserved.`;
    }
}
updateCopyrightYear();

// Cek apakah user sedang di halaman program, tambahkan filter (opsional)
const programCards = document.querySelectorAll('.program-detail-card');
if (programCards.length > 0) {
    // Tambahkan efek hover yang lebih interaktif
    programCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}