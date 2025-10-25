
document.addEventListener('DOMContentLoaded', function() {
    
   
   
   
    
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navOverlay = document.querySelector('.nav-overlay');

    function toggleMenu() {
        navToggle.classList.toggle('active');
        mainNav.classList.toggle('active');
        navOverlay.classList.toggle('active');
    }

    if (navToggle) {
        navToggle.addEventListener('click', toggleMenu);
    }

    if (navOverlay) {
        navOverlay.addEventListener('click', toggleMenu);
    }

   
   
   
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

   
   
   
    const accordions = document.querySelectorAll('.accordion-header');
    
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
   
   
   
    const videoWrappers = document.querySelectorAll('.video-embed-wrapper-grid');

    videoWrappers.forEach(wrapper => {
        wrapper.addEventListener('click', function() {
            const videoId = this.getAttribute('data-video-id');
            if (videoId && !this.classList.contains('active')) {
                const iframe = document.createElement('iframe');
                            iframe.setAttribute('src', `https://www.youtube.com/embed/${videoId}`);
                            iframe.setAttribute('allow', 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture');
                            iframe.setAttribute('allowfullscreen', '');
                            
                            this.innerHTML = ''; 
                            this.appendChild(iframe);
                            this.classList.add('active'); 
                        }
                    });
                });
}
);

