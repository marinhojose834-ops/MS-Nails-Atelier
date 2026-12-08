// Gallery functionality
document.addEventListener('DOMContentLoaded', function() {
    // Create testimonial cards
    const testimonialGrid = document.querySelector('.testimonial-grid');
    
    if (testimonialGrid) {
        // Clear any existing content
        testimonialGrid.innerHTML = '';
        
        const testimonials = [
            {
                rating: '★★★★★',
                text: 'Excelente atendimento e grande atenção ao detalhe.',
                name: 'Maria Santos'
            },
            {
                rating: '★★★★★',
                text: 'Adorei o resultado final e a simpatia ao longo de todo o serviço.',
                name: 'Ana Oliveira'
            },
            {
                rating: '★★★★★',
                text: 'Ambiente acolhedor e trabalho impecável. Recomendo.',
                name: 'Sofia Costa'
            }
        ];
        
        testimonials.forEach(testimonial => {
            const card = document.createElement('div');
            card.className = 'testimonial-card';
            card.innerHTML = `
                <div class="rating">${testimonial.rating}</div>
                <p class="testimonial-text">"${testimonial.text}"</p>
                <p class="testimonial-author">- ${testimonial.name}</p>
            `;
            testimonialGrid.appendChild(card);
        });
    }
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
    
    // Mobile menu toggle
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuButton && navMenu) {
        mobileMenuButton.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileMenuButton.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                mobileMenuButton.classList.remove('active');
            });
        });
    }
    
    // WhatsApp booking support
    const whatsappButton = document.querySelector('.whatsapp-booking');
    if (whatsappButton) {
        whatsappButton.addEventListener('click', function(e) {
            e.preventDefault();
            const phoneNumber = '5511999999999'; // Replace with actual number
            const message = 'Olá! Gostaria de agendar um horário.';
            window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
        });
    }
    
    // Image gallery functionality
    const galleryContainer = document.querySelector('.gallery');
    if (galleryContainer) {
        // Get the gallery-grid container inside the gallery
        const galleryGrid = galleryContainer.querySelector('.gallery-grid');
        if (galleryGrid) {
            const galleryImages = [
                'WhatsApp Image 2026-11-13 at 20.17.36.jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.37.jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.38.jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.39 (1).jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.39 (2).jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.39 (3).jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.39 (4).jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.39 (5).jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.39 (6).jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.39.jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.40 (1).jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.40 (2).jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.40 (3).jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.40 (4).jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.40 (5).jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.40 (6).jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.40.jpeg',
                'WhatsApp Image 2026-11-13 at 20.17.41.jpeg',
                'WhatsApp Image 2026-11-13 at 20.20.03 (1).jpeg',
                'WhatsApp Image 2026-11-13 at 20.20.03.jpeg',
                'WhatsApp Image 2026-11-13 at 20.20.04 (1).jpeg',
                'WhatsApp Image 2026-11-13 at 20.20.04 (2).jpeg',
                'WhatsApp Image 2026-11-13 at 20.20.04 (3).jpeg',
                'WhatsApp Image 2026-11-13 at 20.20.04 (4).jpeg',
                'WhatsApp Image 2026-11-13 at 20.20.04 (5).jpeg',
                'WhatsApp Image 2026-11-13 at 20.20.04.jpeg'
            ];
            
            galleryImages.forEach(image => {
                const galleryItem = document.createElement('div');
                galleryItem.className = 'gallery-item';
                galleryItem.innerHTML = `
                    <img src="images/${image}" alt="Gallery Image" onclick="enlargeImage(this)">
                    <div class="image-overlay">
                        <span class="zoom-icon">🔍</span>
                    </div>
                `;
                galleryGrid.appendChild(galleryItem);
            });
        }
    }
});

// Function to enlarge images
function enlargeImage(img) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <span class="close-modal">&times;</span>
        <img src="${img.src}" alt="Enlarged Image">
    `;
    
    document.body.appendChild(modal);
    
    // Close modal when clicking the close button or outside the image
    modal.querySelector('.close-modal').addEventListener('click', function() {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            document.body.removeChild(modal);
        });
    }
});

// Create FAQ items
const faqContainer = document.querySelector('.faq-container');
if (faqContainer) {
    const faqs = [
        {
            question: "Quanto tempo duram as unhas de gel?",
            answer: "Normalmente entre 3 e 4 semanas, dependendo da manutenção."
        },
        {
            question: "É necessário fazer marcação?",
            answer: "Sim, recomendamos marcação prévia para garantir disponibilidade."
        },
        {
            question: "Fazem nail art personalizada?",
            answer: "Sim, cada trabalho pode ser personalizado ao gosto da cliente."
        },
        {
            question: "Quanto tempo demora uma aplicação?",
            answer: "Depende do serviço, mas normalmente entre 1 e 2 horas."
        },
        {
            question: "Como posso agendar?",
            answer: "Pode utilizar o formulário do site ou contactar diretamente através do WhatsApp."
        }
    ];
    
    faqs.forEach(faq => {
        const faqItem = document.createElement('div');
        faqItem.className = 'faq-item';
        faqItem.innerHTML = `
            <div class="faq-question">
                ${faq.question}
                <span class="faq-icon">▼</span>
            </div>
            <div class="faq-answer">
                ${faq.answer}
            </div>
        `;
        faqContainer.appendChild(faqItem);
    });
    
    // Add click event to toggle FAQ items
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function() {
            const item = this.parentElement;
            item.classList.toggle('active');
        });
    });
}