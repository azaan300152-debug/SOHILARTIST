// ===============================
// DEVICE & PERFORMANCE FLAGS
// ===============================

const isMobileDevice = window.innerWidth <= 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

// ===============================
// THROTTLED SCROLL HANDLER (NAVBAR + INDICATOR)
// ===============================

const navbar = document.querySelector(".navbar");
const scrollIndicator = document.querySelector(".scroll-down");
let scrollTicking = false;

function handleScrollUpdate() {
    const y = window.scrollY || window.pageYOffset || 0;
    if (navbar) {
        if (!isMobileDevice) {
            if (y > 50) {
                navbar.style.background = "rgba(8,8,8,0.92)";
                navbar.style.backdropFilter = "blur(20px)";
                navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";
            } else {
                navbar.style.background = "rgba(0,0,0,.30)";
                navbar.style.backdropFilter = "blur(18px)";
                navbar.style.boxShadow = "none";
            }
        } else {
            navbar.classList.toggle("scrolled", y > 50);
        }
    }
    if (scrollIndicator) {
        scrollIndicator.style.opacity = y > 100 ? "0" : "1";
    }
    scrollTicking = false;
}

window.addEventListener("scroll", () => {
    if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(handleScrollUpdate);
    }
}, { passive: true });
handleScrollUpdate();


// ===============================
// HERO ANIMATION
// ===============================

if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

let heroAnimTriggered = false;

window.addEventListener("load", () => {
    triggerHeroAnim();
});

function triggerHeroAnim() {

    if (heroAnimTriggered) return;
    heroAnimTriggered = true;

    // Force hero elements visible immediately on mobile & fallback
    document.querySelectorAll('.hero-buttons, .hero-buttons a, .hero-features-mobile, .hero-left, .hero-right, .hero-image, .hero-image img, .social, .social a, .scroll-down').forEach(el => {
        el.style.visibility = 'visible';
        el.style.opacity = '1';
        el.style.pointerEvents = 'auto';
    });

    // On mobile: skip heavy GSAP timeline completely for 60fps smoothness
    if (isMobileDevice || typeof gsap === "undefined") {
        document.querySelectorAll('.hero-buttons, .hero-buttons a, .btn-red, .btn-primary, .btn-black, .btn-secondary, .hero-left, .hero-right, .hero-image, .hero-image img').forEach(el => {
            el.style.opacity = '1';
            el.style.visibility = 'visible';
            el.style.transform = 'none';
            el.style.filter = 'none';
            el.style.pointerEvents = 'auto';
        });
        return;
    }

    const tl = gsap.timeline({
        onComplete: () => {
            // Clear GSAP inline styles so CSS takes over cleanly
            gsap.set('header, .hero-buttons a, .hero-buttons, .hero-left, .hero-right, .hero-image, .hero-image img, .social, .social a, .scroll-down', { clearProps: 'all' });
            document.querySelectorAll('.hero-buttons a').forEach(el => {
                el.style.pointerEvents = 'auto';
                el.style.opacity = '1';
                el.style.visibility = 'visible';
            });
        }
    });

    tl.from('header', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: 'power4.out'
    })
    .from('.hero-left .welcome', {
        y: 80,
        opacity: 0,
        duration: .8
    })
    .from('.hero-left h1', {
        y: 100,
        opacity: 0,
        duration: 1
    }, '-=0.4')
    .from('.hero-left h3', {
        y: 80,
        opacity: 0,
        duration: .8
    }, '-=0.5')
    .from('.hero-text', {
        opacity: 0,
        y: 50,
        duration: .8
    }, '-=0.4')
    .fromTo('.hero-buttons a', {
        y: 40,
        opacity: 0,
        scale: 0.95
    }, {
        y: 0,
        opacity: 1,
        scale: 1,
        stagger: 0.18,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.3')
    .from('.hero-image', {
        x: 200,
        opacity: 0,
        scale: .7,
        rotate: 10,
        duration: 1.4,
        ease: 'power4.out'
    }, '-=1');

}



// ===============================
// SMOOTH SCROLL & HOME NAV
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const href = this.getAttribute("href");
        if (!href) return;

        e.preventDefault();

        if (href === "#" || href === "#hero" || href === "#home") {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
            return;
        }

        try {
            const target = document.querySelector(href);
            if (target) {
                const header = document.querySelector('header');
                const headerOffset = header ? header.offsetHeight : 75;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: Math.max(0, offsetPosition),
                    behavior: "smooth"
                });

                // Close mobile menu drawer if open
                const navLinksEl = document.getElementById("navLinks");
                const mobileBtnEl = document.getElementById("mobileMenuBtn");
                if (navLinksEl && navLinksEl.classList.contains("active")) {
                    navLinksEl.classList.remove("active");
                    if (mobileBtnEl) mobileBtnEl.classList.remove("active");
                    document.body.style.overflow = "";
                }

                // If Book Appointment was clicked, focus first name input in booking form
                if (href === "#contact") {
                    setTimeout(() => {
                        const nameInput = target.querySelector('input[type="text"]');
                        if (nameInput) nameInput.focus({ preventScroll: true });
                    }, 650);
                }
            }
        } catch (err) {
            // ignore missing target
        }

    });

});

// =====================================
// MOUSE PARALLAX EFFECT (DESKTOP ONLY)
// ===============================

const heroImage = document.querySelector(".hero-image");

if (heroImage && window.matchMedia("(min-width: 769px)").matches && !isMobileDevice) {
    document.addEventListener("mousemove", (e) => {

        const x = (window.innerWidth / 2 - e.clientX) / 40;
        const y = (window.innerHeight / 2 - e.clientY) / 40;

        heroImage.style.transform = `translate(${x}px, ${y}px)`;

    });
}


// ===============================
// MOBILE NAVIGATION MENU
// ===============================
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
        mobileMenuBtn.classList.toggle("active");
        navLinks.classList.toggle("active");
        document.body.style.overflow = navLinks.classList.contains("active") ? "hidden" : "";
    });

    // Close menu when clicking any link
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenuBtn.classList.remove("active");
            navLinks.classList.remove("active");
            document.body.style.overflow = "";
        });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
        if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target) && navLinks.classList.contains("active")) {
            mobileMenuBtn.classList.remove("active");
            navLinks.classList.remove("active");
            document.body.style.overflow = "";
        }
    });
}

// =====================================
// BUTTON HOVER
// =====================================

// Button hover is handled smoothly via CSS for maximum performance and zero event conflicts


// =====================================
// NAV LINK ACTIVE
// =====================================

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {

    link.addEventListener("click", () => {

        links.forEach(item => item.classList.remove("active"));

        link.classList.add("active");

    });

});


// Desktop-only GSAP scroll & hover enhancements (skipped on mobile to keep touch scroll smooth)
if (!isMobileDevice && typeof gsap !== 'undefined') {
    if (document.querySelector(".service-card") && document.querySelector(".services-marquee-wrapper")) {
        gsap.from(".service-card", {
            scrollTrigger: {
                trigger: ".services-marquee-wrapper",
                start: "top 75%"
            },
            opacity: 0,
            y: 100,
            rotateX: 20,
            stagger: .15,
            duration: 1,
            ease: "power4.out"
        });
    }

    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll(".service-card"), {
            max: 8,
            speed: 400,
            glare: true,
            "max-glare": 0.25
        });
    }

    if (document.querySelector(".section-title") && document.querySelector(".services")) {
        gsap.from(".section-title", {
            scrollTrigger: {
                trigger: ".services",
                start: "top 80%"
            },
            opacity: 0,
            y: 60,
            duration: 1
        });
    }

    const light = document.querySelector(".mouse-light");
    if (light) {
        document.addEventListener("mousemove", (e) => {
            gsap.to(light, {
                x: e.clientX,
                y: e.clientY,
                duration: .25,
                ease: "power2.out"
            });
        });
    }

    if (window.matchMedia("(min-width: 769px)").matches) {
        document.querySelectorAll(".book-btn,.btn-primary,.btn-secondary,.btn-red,.btn-black").forEach(btn => {
            btn.addEventListener("mousemove", (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                gsap.to(btn, { x: x * .18, y: y * .18, duration: .3 });
            });
            btn.addEventListener("mouseleave", () => {
                gsap.to(btn, { x: 0, y: 0, duration: .4 });
            });
        });
    }

    gsap.utils.toArray("section:not(.hero)").forEach(sec => {
        if (!sec) return;
        gsap.from(sec, {
            scrollTrigger: {
                trigger: sec,
                start: "top 80%"
            },
            opacity: 0,
            y: 120,
            duration: 1.2,
            ease: "power4.out",
            clearProps: "transform"
        });
    });

    if (document.querySelector(".navbar")) {
        gsap.from(".navbar", {
            y: -120,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
            clearProps: "transform"
        });
    }
}

// Lazy-load background gallery video only on desktop when scrolled near gallery (poster used on mobile)
(function initLazyGalleryVideo() {
    const bgVideo = document.querySelector('.gallery-bg-video[data-lazy-video="true"]');
    if (!bgVideo) return;
    if (isMobileDevice) {
        // Keep lightweight WebP poster visible on mobile without decoding a second video
        return;
    }
    const source = bgVideo.querySelector('source[data-src]');
    if (!source) return;

    const loadVideo = () => {
        if (source.dataset.src) {
            source.src = source.dataset.src;
            delete source.dataset.src;
            bgVideo.load();
            bgVideo.play().catch(() => {});
        }
    };

    if ('IntersectionObserver' in window) {
        const vo = new IntersectionObserver((entries, obs) => {
            if (entries.some(e => e.isIntersecting)) {
                loadVideo();
                obs.disconnect();
            }
        }, { rootMargin: '350px 0px' });
        vo.observe(bgVideo);
    } else {
        window.addEventListener('load', loadVideo, { once: true });
    }
})();

// Auto-scroll to hash target (e.g. #about when coming back from DISCRIBE.html)
function scrollToHashTarget() {
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
            setTimeout(() => {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 350);
        }
    }
}
window.addEventListener('load', scrollToHashTarget);
window.addEventListener('hashchange', scrollToHashTarget);



// =============================================
// PART 2: MEDIA PERFORMANCE — LAZY LOAD / FADE-IN / VIDEO OPTIMIZATION
// =============================================

(function initMediaPerformance() {

    // ── 1. Fade-in for all lazy-loaded images ──
    function setupImageFadeIn(img) {
        if (!img) return;
        if (img.complete && img.naturalWidth > 0) {
            img.classList.add('media-loaded');
            // Remove skeleton from parent if present
            if (img.parentElement) img.parentElement.classList.remove('skeleton-loading');
        } else {
            if (img.parentElement) img.parentElement.classList.add('skeleton-loading');
            img.addEventListener('load', function () {
                this.classList.add('media-loaded');
                if (this.parentElement) this.parentElement.classList.remove('skeleton-loading');
            }, { once: true });
            img.addEventListener('error', function () {
                // On error still remove skeleton
                if (this.parentElement) this.parentElement.classList.remove('skeleton-loading');
            }, { once: true });
        }
    }

    // Apply to all existing images on page
    document.querySelectorAll('img[loading="lazy"]').forEach(setupImageFadeIn);

    // Apply fade-in to service card images & about image (keep marquee cards eager so horizontal Set 2 loads smoothly)
    document.querySelectorAll('.about-image img').forEach(function(img) {
        if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
        }
        setupImageFadeIn(img);
    });
    document.querySelectorAll('.service-card img').forEach(setupImageFadeIn);

    // ── 2. Video optimisation — fade-in after metadata loads ──
    document.querySelectorAll('video').forEach(function(video) {
        // Set preload=metadata if not already set
        if (!video.hasAttribute('preload')) {
            video.setAttribute('preload', 'metadata');
        }
        // Fade-in after loadedmetadata
        const onReady = function() {
            video.classList.add('media-loaded');
        };
        if (video.readyState >= 1) { // HAVE_METADATA
            onReady();
        } else {
            video.addEventListener('loadedmetadata', onReady, { once: true });
        }
    });

    // ── 3. IntersectionObserver for below-fold images (adds loading=lazy if missing) ──
    if ('IntersectionObserver' in window) {
        const imgObserver = new IntersectionObserver(function(entries, obs) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    // If src was deferred via data-src pattern
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        delete img.dataset.src;
                    }
                    setupImageFadeIn(img);
                    obs.unobserve(img);
                }
            });
        }, { rootMargin: '200px 0px' });

        document.querySelectorAll('img[loading="lazy"]').forEach(function(img) {
            imgObserver.observe(img);
        });
    }

    // ── 4. Gallery item skeleton — add skeleton-loading on mount, remove on load ──
    document.querySelectorAll('.gallery-item').forEach(function(item) {
        const img = item.querySelector('img');
        if (img && !img.complete) {
            item.classList.add('skeleton-loading');
            img.addEventListener('load', function() {
                item.classList.remove('skeleton-loading');
                img.classList.add('media-loaded');
            }, { once: true });
        } else if (img) {
            img.classList.add('media-loaded');
        }
    });

})();

// ── 5. Page transition overlay fade-out (smooth entry) ──
(function initPageTransition() {
    const overlay = document.getElementById('pt-overlay');
    if (overlay) {
        window.addEventListener('load', function() {
            requestAnimationFrame(function() {
                overlay.style.opacity = '0';
                overlay.style.pointerEvents = 'none';
            });
        });
    }
})();
