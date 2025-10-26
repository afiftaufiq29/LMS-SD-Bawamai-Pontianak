document.addEventListener('DOMContentLoaded', function() {
    
    // ====================================================================================
    // === 0. DATA TAHUN AJARAN & URL BULAN (E-NWLP) ===
    // ====================================================================================

    const yearData = {
        '2025-2026': [
            { month: 'Juli', year: 2025, link: 'https://drive.google.com/drive/folders/1E2dT5wrnOhIS269m_wflqCCA61dTg9Jm' },
            { month: 'Agustus', year: 2025, link: 'https://drive.google.com/drive/folders/1R_aPox3_fgbGYOchqvyrKBjlZVkNK16Y' },
            { month: 'September', year: 2025, link: 'https://drive.google.com/drive/folders/1K9JxZTcGeK-vA7z5Za50hIw-4mowQIgK' },
            { month: 'Oktober', year: 2025, link: 'https://drive.google.com/drive/folders/1rw8-Zft8Ayl7m4CqvwbYAccFWNDt4xg2' },
            { month: 'November', year: 2025, link: 'https://drive.google.com/drive/folders/1CNMb038E11-H9ATV-PBVxuvsqfosd62J' },
            { month: 'Desember', year: 2025, link: 'https://drive.google.com/drive/folders/1LD-NgXYzdDmNSXQMcm0HA9DP0fOhZW7m' },
            { month: 'Januari', year: 2026, link: 'https://drive.google.com/drive/folders/1HyUfUsKKB0PMQKHmylzuHdXPCTpi66r3' },
            { month: 'Februari', year: 2026, link: 'https://drive.google.com/drive/folders/1tYzk_IaCUTLd-lTaNRnw3Wy6qMIp2dBJ' },
            { month: 'Maret', year: 2026, link: 'https://drive.google.com/drive/folders/1vYjLW4Ljcf5-DWpgS-dCyo9Vk4Llc7VN' },
            { month: 'April', year: 2026, link: 'https://drive.google.com/drive/folders/1Y-FM_AgCxtcbN-a3p4IF0rRRsKUE7d-Y' },
            { month: 'Mei', year: 2026, link: 'https://drive.google.com/drive/folders/1jcmMvPIJXBsyFuf8qzS7grEJVVY7IyS6' },
            { month: 'Juni', year: 2026, link: 'https://drive.google.com/drive/folders/1mxjxzuMG91YUncK11UZopo2mSSR2Y9IN' },
        ],
        '2024-2025': [
            { month: 'Juli', year: 2024, link: 'https://drive.google.com/drive/folders/1wdRuQRH7Kbzp3gwFWBrVO-OkCX19oVPX?usp=sharing' },
            { month: 'Agustus', year: 2024, link: 'https://drive.google.com/drive/folders/16rQpyvoD_SLZdZN9yeiv30lA6D2HCkNg?usp=sharing' },
            { month: 'September', year: 2024, link: 'https://drive.google.com/drive/folders/1L-B1HaEkTEjrfhJF7ssG_jNNFYbYb8zm?usp=sharing' },
            { month: 'Oktober', year: 2024, link: 'https://drive.google.com/drive/folders/14ZzosuwDzWqTYJORLe_ZoGYD-iy3zfFv?usp=sharing' },
            { month: 'November', year: 2024, link: 'https://drive.google.com/drive/folders/15XTS042YzVwW0-KouziC5G8xEKW4bYh8?usp=sharing' },
            { month: 'Desember', year: 2024, link: 'https://drive.google.com/drive/folders/1PblSYZ8_GHUr-b4jpmq_1BtYQabC5Cv0?usp=sharing' },
            { month: 'Januari', year: 2025, link: 'https://drive.google.com/drive/folders/1kl6zHguxRwINw939HvuIxqn2xZ_TZ18K?usp=drive_link' },
            { month: 'Februari', year: 2025, link: 'https://drive.google.com/drive/folders/1QJZqmQqShIZg9jI3tkFezsbTWLKFr9tU?usp=drive_link' },
            { month: 'Maret', year: 2025, link: 'https://drive.google.com/drive/folders/1alqv-HXxD8fOzmF-7Xbu2CtpMKHj41Ws?usp=drive_link' },
            { month: 'April', year: 2025, link: 'https://drive.google.com/drive/folders/15JDK0dlQE-K-4W5y1Sid7O5SdRFrICI6?usp=drive_link' },
            { month: 'Mei', year: 2025, link: 'https://drive.google.com/drive/folders/1uugON3yOw23fap12kqALywEnKYvxr0TH?usp=sharing' },
            { month: 'Juni', year: 2025, link: 'https://drive.google.com/drive/folders/16s4Qvhiqch-CP4m_GAza7tSIF6hP3raF?usp=drive_link' },
        ],
        '2023-2024': [
            { month: 'Juli', year: 2023, link: 'https://drive.google.com/drive/folders/1IO--Jao7NQCaBEdkx0q7a39rN5HL34v3?usp=sharing' },
            { month: 'Agustus', year: 2023, link: 'https://drive.google.com/drive/folders/13qc5etBZ4cAu9onj5OXNcTIy1SUb8l2o?usp=drive_link' },
            { month: 'September', year: 2023, link: 'https://drive.google.com/drive/folders/16ECLnS0_f9DdKVmvEn92dsAMI6RDbod-?usp=drive_link' },
            { month: 'Oktober', year: 2023, link: 'https://drive.google.com/drive/folders/1aSpt5iEZiLSy8vKD_S0EJRhfu2dWAzSD?usp=drive_link' },
            { month: 'November', year: 2023, link: 'https://drive.google.com/drive/folders/1HIghqkpVPd08aNcDF_NDh9D1iPmRVT4E?usp=drive_link' },
            { month: 'Desember', year: 2023, link: 'https://drive.google.com/drive/folders/1H3ZDOmaz2Vu-uV09xu_ogfwkTtFTJpSK?usp=drive_link' },
            { month: 'Januari', year: 2024, link: 'https://drive.google.com/drive/folders/1K73fJza77BdbtSfjHgs-yOoCBwYdIJ_h?usp=drive_link' },
            { month: 'Februari', year: 2024, link: 'https://drive.google.com/drive/folders/10JH4JcfS5MHXpZrx23mzwQmF8M3GR8f0?usp=drive_link' },
            { month: 'Maret', year: 2024, link: 'https://drive.google.com/drive/folders/1g-VloHyN8weQWgo92KFMR63yA88ddmKQ?usp=drive_link' },
            { month: 'April', year: 2024, link: 'https://drive.google.com/drive/folders/1mp8wQv0tDP1VIvS4VAB5ee8VaM725BKB?usp=drive_link' },
            { month: 'Mei', year: 2024, link: 'https://drive.google.com/drive/folders/1HGkhLwVeKNRSRgNPSgFH3KILTRtclgpG?usp=drive_link' },
            { month: 'Juni', year: 2024, link: 'https://drive.google.com/drive/folders/1gUX8NQ2o2REgogvzM312aRiMDzesLigV?usp=drive_link' },
        ],
        '2022-2023': [
            { month: 'Juli', year: 2022, link: 'https://drive.google.com/drive/folders/13eKrFtO9RwOmTI3P2G4CWMF_aTGQWoWn' },
            { month: 'Agustus', year: 2022, link: 'https://drive.google.com/drive/folders/1m5G24NHGY9st--XaJwrPs6gvZfmTQWHw' },
            { month: 'September', year: 2022, link: 'https://drive.google.com/drive/folders/10USdnse613hrLHfzP2ALmgKtNkpG5meg' },
            { month: 'Oktober', year: 2022, link: 'https://drive.google.com/drive/folders/1DbIj7zbnBW_Qehq65R27sxE1gHlSP_Es' },
            { month: 'November', year: 2022, link: 'https://drive.google.com/drive/folders/1qr2RtTQCSiK_uhQVE652BnJjvzpcFPy_' },
            { month: 'Desember', year: 2022, link: 'https://drive.google.com/drive/folders/1J65l38lR1ZUcWOsWJ7Ga_XYpaTtcCFSY' },
            { month: 'Januari', year: 2023, link: 'https://drive.google.com/drive/folders/1VEPyNMnsbTwaMSbU5_jbo_gZ3G7ORY1V' },
            { month: 'Februari', year: 2023, link: 'https://drive.google.com/drive/folders/1SIJuGqCq62_7Szj4lMfZ0r8ZiMsIiYV7' },
            { month: 'Maret', year: 2023, link: 'https://drive.google.com/drive/folders/1ye3IMUoiGL0oJMQQvKHlJ9gO3yzTJBv_' },
            { month: 'April', year: 2023, link: 'https://drive.google.com/drive/folders/1XS-4i-oYl2cnVfJlmRCSZr3-y2LBsvJf' },
            { month: 'Mei', year: 2023, link: 'https://drive.google.com/drive/folders/1iiZJ8o83KAHiO5TWwzwwX9xbeyyAhToj' },
            { month: 'Juni', year: 2023, link: 'https://drive.google.com/drive/folders/14_3HNJLUayCIYwIlDtOV0WjdM7BRNPWz' },
        ],
    };


    // ====================================================================================
    // === 1. NAVIGASI UMUM (Sidebar, Search) & Animasi ===
    // ====================================================================================
    
    // --- NAVIGASI TOGGLE ---
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navOverlay = document.querySelector('.nav-overlay');
    const menuLinks = document.querySelectorAll('.main-menu a');
    
    function toggleMenu() {
        navToggle.classList.toggle('active');
        mainNav.classList.toggle('active');
        navOverlay.classList.toggle('active');
        document.body.classList.toggle('menu-open', mainNav.classList.contains('active'));
    }

    if (navToggle) {
        navToggle.addEventListener('click', toggleMenu);
    }
    if (navOverlay) {
        navOverlay.addEventListener('click', toggleMenu);
    }
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768 && mainNav.classList.contains('active')) {
                setTimeout(toggleMenu, 100); 
            }
        });
    });

    // --- PENCARIAN SIMULASI ---
    const searchForm = document.getElementById('search-form'); 
    const searchInput = searchForm ? searchForm.querySelector('.search-input') : null;
    const searchMap = { 
        'beranda': '/index.html', 
        'qurana': '/page/qurana/qurana.html',
        'tilawati': '/page/qurana/qurana.html',
        'khot': '/page/khot.html',
        'smart learning': '/page/smartlearning/smartlearning.html',
        'smart library': '/page/smartlibrary.html',
        '7 kebiasaan': '/page/navbar/tujuhkebiasaan.html',
        'raport': '/page/raportonline.html',
        'bilingual': '/page/navbar/bilingualLiterasi/bilingual.html',
    };

    if (searchForm && searchInput) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = searchInput.value.trim().toLowerCase();
            let destinationUrl = '#';

            for (const keyword in searchMap) {
                if (query.includes(keyword) && query.length >= 3) {
                    destinationUrl = searchMap[keyword];
                    break;
                }
            }

            if (destinationUrl !== '#') {
                if (mainNav.classList.contains('active')) {
                    toggleMenu();
                }
                window.location.href = destinationUrl;
            } else {
                alert('Fitur atau halaman yang Anda cari tidak ditemukan. Silakan coba kata kunci lain.');
            }
        });
    }

    // --- FUNGSI ANIMASI KARTU UMUM ---
    const fiturCards = document.querySelectorAll('.fitur-card');
    fiturCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('show');
        }, 100 * (index + 1));
    });
    
    const smartGridCards = document.querySelectorAll('.smart-grid-card'); 
    smartGridCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('show');
        }, 300 * (index + 1)); 
    });

    const gradeCards = document.querySelectorAll('.grade-card');
    gradeCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('show');
        }, 300 * (index + 1)); 
    }); 
    
    const assessmentCards = document.querySelectorAll('.assessment-card');
    assessmentCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('show');
        }, 100 * (index + 1));
    });

    const folderCards = document.querySelectorAll('.folder-card');
    folderCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('show');
        }, 100 * (index + 1));
    });

    const adminCards = document.querySelectorAll('.admin-card');
    adminCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('show');
        }, 100 * (index + 1));
    });


    // --- FUNGSI TOGGLE KHUSUS (QURANA/KHOT) ---
    const toggleButton = document.getElementById('toggle-cards');
    const extraCards = document.getElementById('extra-cards');

    if (toggleButton && extraCards) {
        toggleButton.addEventListener('click', function() {
            extraCards.classList.toggle('active');
            this.classList.toggle('active');

            if (extraCards.classList.contains('active')) {
                this.innerHTML = 'Sembunyikan Materi Lanjutan <i class="fas fa-chevron-up"></i>';
            } else {
                this.innerHTML = 'Lihat 28 Materi Lanjutan (Halaman 16 - 43) <i class="fas fa-chevron-down"></i>';
            }
        });
    }

    // --- FUNGSIONALITAS ACCORDION ---
    const accordions = document.querySelectorAll('.accordion-header');
    if (accordions.length > 0) {
        accordions.forEach(header => {
            header.addEventListener('click', function() {
                this.classList.toggle('active');
                const panel = this.nextElementSibling;
                if (panel.style.maxHeight) {
                    panel.style.maxHeight = null;
                } else {
                    panel.style.maxHeight = panel.scrollHeight + 'px';
                } 
            });
        });
    }

    // --- FUNGSIONALITAS VIDEO EMBED ---
    const videoWrappers = document.querySelectorAll('.video-embed-wrapper-grid');
    videoWrappers.forEach(wrapper => {
        wrapper.addEventListener('click', function() {
            const videoId = this.getAttribute('data-video-id');
            if (videoId && !this.classList.contains('active')) {
                const iframe = document.createElement('iframe');
                iframe.setAttribute('src', `https://www.youtube.com/embed/${videoId}?autoplay=1`);
                iframe.setAttribute('allow', 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture');
                iframe.setAttribute('allowfullscreen', '');
                
                this.innerHTML = ''; 
                this.appendChild(iframe);
                this.classList.add('active'); 
            }
        });
    });


    // ====================================================================================
    // === 2. FUNGSIONALITAS DROPDOWN E-NWLP (Diutamakan di E-NWLP.html) ===
    // ====================================================================================
    
    const yearDropdown = document.getElementById('academic-year');
    const monthCards = document.querySelectorAll('.month-card'); 
    
    // Fungsi untuk memperbarui teks dan LINK pada kartu bulan
    function updateCalendarContent(selectedYearRange) {
        const selectedData = yearData[selectedYearRange];
        
        if (!selectedData) return; 

        // Memperbarui Judul Besar di dalam header-banner
        const academicYearTitle = document.querySelector('.academic-year-title');
        if (academicYearTitle) {
            const displayYear = selectedYearRange.replace(' (Saat Ini)', '');
            academicYearTitle.textContent = selectedYearRange.includes('(Saat Ini)') ? 'KALENDER AKADEMIK (Saat Ini)' : `KALENDER AKADEMIK ${displayYear}`;
        }

        // Memperbarui konten kartu
        monthCards.forEach((card, index) => {
            const data = selectedData[index];
            
            // 1. Update Teks Bulan dan Tahun
            const monthNameSpan = card.querySelector('.month-name');
            if (monthNameSpan) {
                monthNameSpan.textContent = `${data.month} ${data.year}`;
            }

            // 2. Update Hyperlink (URL Google Drive)
            card.href = data.link; 
            card.target = '_blank'; // Memastikan link Google Drive terbuka di tab baru
            
            // 3. Update Title Card (untuk tooltip/aksesibilitas)
            card.title = `Lihat Laporan ${data.month} ${data.year}`;
        });
    }

    // Event Listener untuk Dropdown
    if (yearDropdown) {
        yearDropdown.addEventListener('change', function() {
            const selectedValue = this.value; 
            updateCalendarContent(selectedValue); 
        });
        
        // Inisialisasi saat halaman dimuat
        updateCalendarContent(yearDropdown.value); 
    }
});