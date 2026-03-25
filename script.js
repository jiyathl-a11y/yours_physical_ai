document.addEventListener('DOMContentLoaded', () => {
    
    // Reveal Animations on Scroll
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Apply a delay based on CSS variable index if present
                const delay = entry.target.style.getPropertyValue('--index');
                if (delay) {
                    entry.target.style.transitionDelay = `${delay * 0.15}s`;
                }
                
                entry.target.classList.add('active');
            }
        });
    };

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    revealElements.forEach(el => revealObserver.observe(el));

    // Smooth ambient glow parallax on mouse move
    const glow1 = document.querySelector('.glow-1');
    const glow2 = document.querySelector('.glow-2');
    
    if (glow1 && glow2) {
        document.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            glow1.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
            glow2.style.transform = `translate(${x * -40}px, ${y * -40}px)`;
        });
    }

    // Interactive Glass Panels 3D Hover Effect
    const glassPanels = document.querySelectorAll('.glass-panel');
    glassPanels.forEach(panel => {
        panel.addEventListener('mousemove', (e) => {
            const rect = panel.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Subtle tilt
            const tiltX = (y - centerY) / 40;
            const tiltY = (centerX - x) / 40;
            
            panel.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
        });
        
        panel.addEventListener('mouseleave', () => {
            panel.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    });

    // Navbar auto-hide on scroll
    let lastScrollY = window.scrollY;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
            navbar.style.transform = 'translate(-50%, -150%)'; // Hide
        } else {
            navbar.style.transform = 'translate(-50%, 0)'; // Show
        }
        lastScrollY = window.scrollY;
    });

    // Remove Spline Watermark (Shadow DOM)
    const splineViewer = document.querySelector('spline-viewer');
    if (splineViewer) {
        const removeWatermark = () => {
            if (splineViewer.shadowRoot) {
                const logo = splineViewer.shadowRoot.querySelector('#logo');
                if (logo) {
                    logo.style.display = 'none';
                    logo.remove();
                }
            }
        };
        // Check periodically until loaded
        const watermarkInterval = setInterval(removeWatermark, 100);
        setTimeout(() => clearInterval(watermarkInterval), 10000); // Stop after 10 seconds
    }

    // OIA Demo Cards — click to play/pause video
    document.querySelectorAll('.oia-card-image').forEach(wrapper => {
        const video = wrapper.querySelector('.oia-video');
        const icon = wrapper.querySelector('.oia-play-btn i');
        if (!video) return;

        wrapper.addEventListener('click', () => {
            if (video.paused) {
                video.play().then(() => {
                    icon.className = 'fa-solid fa-pause';
                }).catch(() => {});
            } else {
                video.pause();
                icon.className = 'fa-solid fa-play';
            }
        });
    });

    // Mobile menu toggle
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = navToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = navToggle.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            });
        });
    }

});
