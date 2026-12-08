// MS Nails Atelier - JavaScript

// Initialize website when DOM is loaded
function initWebsite() {
    // Initialize gallery
    initGallery();

    // Initialize lightbox
    initLightbox();

    // Initialize WhatsApp button functionality
    initWhatsAppButton();

    // Initialize smooth scrolling for anchor links
    initSmoothScrolling();

    // Initialize mobile menu toggle
    initMobileMenu();

    // Initialize testimonials
    initTestimonials();
}

// Initialize gallery with actual images
function initGallery() {
    const galleryContainer = document.querySelector('.gallery-grid');

    if (galleryContainer) {
        // Clear existing content
        galleryContainer.innerHTML = '';

        // Array of actual image filenames from the images folder
        // Note: This approach assumes we know all the image names in advance
        // For a dynamic solution, we would need to use a server-side script or API
        const imageFilenames = [
            "WhatsApp Image 2026-11-13 at 20.17.36.jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.37.jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.38.jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.39 (1).jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.39 (2).jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.39 (3).jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.39 (4).jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.39 (5).jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.39 (6).jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.39.jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.40 (1).jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.40 (2).jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.40 (3).jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.40 (4).jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.40 (5).jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.40 (6).jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.40.jpeg",
            "WhatsApp Image 2026-11-13 at 20.17.41.jpeg",
            "WhatsApp Image 2026-11-13 at 20.20.03 (1).jpeg",
            "WhatsApp Image 2026-11-13 at 20.20.03.jpeg",
            "WhatsApp Image 2026-11-13 at 20.20.04 (1).jpeg",
            "WhatsApp Image 2026-11-13 at 20.20.04 (2).jpeg",
            "WhatsApp Image 2026-11-13 at 20.20.04 (3).jpeg",
            "WhatsApp Image 2026-11-13 at 20.20.04 (4).jpeg",
            "WhatsApp Image 2026-11-13 at 20.20.04 (5).jpeg",
            "WhatsApp Image 2026-11-13 at 20.20.04.jpeg"
        ];

        // Create gallery items for each image
        imageFilenames.forEach((filename, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';

            const img = document.createElement('img');
            img.src = `images/${filename}`;
            img.alt = `Nail art work ${index + 1}`;
            img.loading = 'lazy';

            // Add error handling for images
// Initialize lightbox functionality
function initLightbox() {
    const body = document.body;

    // Create lightbox elements if they don't exist
    if (!document.getElementById('lightbox')) {
        const lightbox = document.createElement('div');
        lightbox.id = 'lightbox';
        lightbox.className = 'lightbox';

        const lightboxContent = document.createElement('div');
        lightboxContent.className = 'lightbox-content';

        const closeBtn = document.createElement('span');
        closeBtn.className = 'close-btn';
        closeBtn.innerHTML = '&times;';
        closeBtn.addEventListener('click', closeLightbox);

        const lightboxImg = document.createElement('img');
        lightboxImg.id = 'lightbox-img';
        lightboxImg.alt = '';

        const caption = document.createElement('div');
        caption.id = 'lightbox-caption';

        lightboxContent.appendChild(closeBtn);
        lightboxContent.appendChild(lightboxImg);
        lightboxContent.appendChild(caption);

        lightbox.appendChild(lightboxContent);
        body.appendChild(lightbox);
    }
}

// Open lightbox
function openLightbox(imageSrc, captionText) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const caption = document.getElementById('lightbox-caption');

    if (lightbox && lightboxImg && caption) {
        lightboxImg.src = imageSrc;
        caption.textContent = captionText;
        lightbox.style.display = 'flex';
    }
}

// Close lightbox
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.style.display = 'none';
    }
}

// Initialize lazy loading for gallery images
function initLazyLoading() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '0px',
        threshold: 0.1
    });

    // Observe all gallery images with data-src attribute
    const lazyImages = document.querySelectorAll('.gallery-item img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// Initialize WhatsApp button functionality
function initWhatsAppButton() {
    const whatsappBtn = document.getElementById('whatsapp-btn');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.open('https://wa.me/1234567890', '_blank'); // Replace with actual number
        });
    }
}

// Initialize smooth scrolling for anchor links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize mobile menu toggle
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
}

// Initialize testimonials
function initTestimonials() {
    const testimonialGrid = document.querySelector('.testimonial-grid');

    if (testimonialGrid) {
        // Clear existing content
        testimonialGrid.innerHTML = '';

        // Array of testimonials with European Portuguese text
        const testimonials = [
            {
                rating: "★★★★★",
                text: "Excelente atendimento e grande atenção ao detalhe.",
                client: "Maria Santos"
            },
            {
                rating: "★★★★★",
                text: "Adorei o resultado final e a simpatia ao longo de todo o serviço.",
                client: "Ana Oliveira"
            },
            {
                rating: "★★★★★",
                text: "Ambiente acolhedor e trabalho impecável. Recomendo.",
                client: "Sofia Costa"
            }
        ];

        // Create testimonial cards
        testimonials.forEach(testimonial => {
            const testimonialCard = document.createElement('div');
            testimonialCard.className = 'testimonial-card';

            testimonialCard.innerHTML = `
                <div class="rating">${testimonial.rating}</div>
                <p>${testimonial.text}</p>
                <div class="client">${testimonial.client}</div>
            `;

            testimonialGrid.appendChild(testimonialCard);
        });
    }
}

// Initialize website when DOM is loaded
document.addEventListener('DOMContentLoaded', initWebsite);
            img.addEventListener('error', function() {
                this.style.display = 'none';
            });

            // Add click event to open lightbox
            img.addEventListener('click', function() {
                openLightbox(this.src, this.alt);
            });

            galleryItem.appendChild(img);
            galleryContainer.appendChild(galleryItem);
        });
    }
}