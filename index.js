document.addEventListener('DOMContentLoaded', () => {

    /*------------------------------------------------------------------
    [1. Preloader]
    -------------------------------------------------------------------*/
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            setTimeout(() => {
                preloader.remove();
            }, 600);
        });

        setTimeout(() => {
            if (preloader) {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
            }
        }, 3000);
    }

    const heroLogoVideo = document.querySelector('.hero-logo-video');
    if (heroLogoVideo) {
        const playPromise = heroLogoVideo.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {});
        }
    }

    /*------------------------------------------------------------------
    [2. Scroll Navigation & Active Links]
    -------------------------------------------------------------------*/
    const mainNav = document.getElementById('main-nav');
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-menu li a');

    window.addEventListener('scroll', () => {
        // Scrolled header background
        if (window.scrollY > 50) {
            mainNav.classList.add('scrolled');
        } else {
            mainNav.classList.remove('scrolled');
        }

        // Active link on scroll
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.parentElement.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${currentSectionId}` || (currentSectionId === 'body' && href === '#body')) {
                link.parentElement.classList.add('active');
            }
        });
    });

    /*------------------------------------------------------------------
    [3. Scroll Progress Circle]
    -------------------------------------------------------------------*/
    const scrollProgress = document.getElementById('scroll-progress');
    const progressPath = document.querySelector('#scroll-progress path');
    
    if (scrollProgress && progressPath) {
        const pathLength = progressPath.getTotalLength();
        
        // Set up the path dash stroke properties
        progressPath.style.transition = 'none';
        progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
        progressPath.style.strokeDashoffset = pathLength;
        progressPath.getBoundingClientRect();
        progressPath.style.transition = 'stroke-dashoffset 10ms linear';
        
        const updateProgress = () => {
            const scroll = window.scrollY;
            const height = document.documentElement.scrollHeight - window.innerHeight;
            const progress = pathLength - (scroll * pathLength / height);
            progressPath.style.strokeDashoffset = progress;
            
            // Fade in scroll indicator
            if (scroll > 50) {
                scrollProgress.classList.add('active-progress');
            } else {
                scrollProgress.classList.remove('active-progress');
            }
        };
        
        window.addEventListener('scroll', updateProgress);
        updateProgress();
        
        // Smooth scroll to top
        scrollProgress.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /*------------------------------------------------------------------
    [4. Off-Canvas Menu Panel & Accordion Nav]
    -------------------------------------------------------------------*/
    const menuOpenBtn = document.getElementById('menu-open-btn');
    const menuCloseBtn = document.getElementById('menu-close-btn');
    const menuOverlay = document.getElementById('menu-overlay');
    const offcanvasMenu = document.getElementById('offcanvas-menu');
    
    const openMenu = () => {
        if (offcanvasMenu && menuOverlay) {
            offcanvasMenu.classList.add('active');
            menuOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };
    
    const closeMenu = () => {
        if (offcanvasMenu && menuOverlay) {
            offcanvasMenu.classList.remove('active');
            menuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    };
    
    if (menuOpenBtn) menuOpenBtn.addEventListener('click', openMenu);
    if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeMenu);
    if (menuOverlay) menuOverlay.addEventListener('click', closeMenu);
    
    // Close menu when clicking links
    const offcanvasLinks = document.querySelectorAll('.submenu-nav li a, .direct-link-nav, #offcanvas-logo-link');
    offcanvasLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });
    
    // Accordion submenu toggling
    const navAccordionHeaders = document.querySelectorAll('.accordion-header-nav');
    navAccordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isAlreadyActive = item.classList.contains('active');
            
            // Close other items
            document.querySelectorAll('.accordion-item-nav').forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            // Toggle active state
            if (!isAlreadyActive) {
                item.classList.add('active');
            }
        });
    });

    /*------------------------------------------------------------------
    [5. Testimonials Carousel]
    -------------------------------------------------------------------*/
    const testimonials = document.querySelectorAll('.testimonial-item');
    const dots = document.querySelectorAll('#testimonial-dots .dot');
    let currentSlide = 0;
    let slideInterval;

    if (testimonials.length > 0 && dots.length > 0) {
        const showSlide = (index) => {
            testimonials.forEach((item, idx) => {
                item.classList.remove('active');
                dots[idx].classList.remove('active');
            });
            testimonials[index].classList.add('active');
            dots[index].classList.add('active');
            currentSlide = index;
        };

        const startSlideShow = () => {
            slideInterval = setInterval(() => {
                let nextSlide = (currentSlide + 1) % testimonials.length;
                showSlide(nextSlide);
            }, 6000);
        };

        const stopSlideShow = () => {
            clearInterval(slideInterval);
        };

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                stopSlideShow();
                showSlide(index);
                startSlideShow();
            });
        });

        startSlideShow();
    }

    /*------------------------------------------------------------------
    [6. FAQs Accordion]
    -------------------------------------------------------------------*/
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const parentContainer = item.parentElement;
            
            // Close other items in the same container
            parentContainer.querySelectorAll('.accordion-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });

    /*------------------------------------------------------------------
    [7. Video Modal Popup]
    -------------------------------------------------------------------*/
    const openModalBtn = document.getElementById('open-video-modal');
    const videoModal = document.getElementById('video-modal');
    const closeModalBtn = document.getElementById('close-video-modal');
    const videoIframe = document.getElementById('video-iframe');
    
    // Original video URL from webredox demo
    const youtubeVideoUrl = "https://www.youtube.com/embed/7KtVUH9LpGM?autoplay=1";
    
    if (openModalBtn && videoModal && closeModalBtn && videoIframe) {
        openModalBtn.addEventListener('click', () => {
            videoIframe.src = youtubeVideoUrl;
            videoModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Disable page scrolling while watching
        });
        
        const closeModal = () => {
            videoModal.classList.remove('active');
            videoIframe.src = '';
            document.body.style.overflow = 'auto'; // Enable scrolling
        };
        
        closeModalBtn.addEventListener('click', closeModal);
        
        // Close modal when clicking on the dark background
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                closeModal();
            }
        });
        
        // Close on ESC key press
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && videoModal.classList.contains('active')) {
                closeModal();
            }
        });
    }
});
