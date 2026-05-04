// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        // Close mobile menu after clicking a link
        closeMobileMenu();
    });
});

// Mobile menu toggle
document.getElementById('navToggle').addEventListener('click', function() {
    const navMenu = document.getElementById('navMenu');
    const navToggle = document.getElementById('navToggle');
    
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu function
function closeMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    const navToggle = document.getElementById('navToggle');
    
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
}

// Scroll to contact function
function scrollToContact() {
    const contactSection = document.querySelector('#contact');
    contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Toggle FAQ items
function toggleFAQ(button) {
    const answer = button.nextElementSibling;
    const isActive = button.classList.contains('active');
    
    // Close all open FAQs
    document.querySelectorAll('.faq-question.active').forEach(q => {
        if (q !== button) {
            q.classList.remove('active');
            q.nextElementSibling.classList.remove('active');
        }
    });
    
    // Toggle current FAQ
    if (!isActive) {
        button.classList.add('active');
        answer.classList.add('active');
    } else {
        button.classList.remove('active');
        answer.classList.remove('active');
    }
}

// Handle form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = this.querySelector('input[placeholder="Full Name"]').value;
    const email = this.querySelector('input[placeholder="Email Address"]').value;
    const phone = this.querySelector('input[placeholder="Phone Number"]').value;
    const ageRange = this.querySelectorAll('select')[0].value;
    const coverage = this.querySelectorAll('select')[1].value;
    
    // Validate form
    if (name && email && phone && ageRange && coverage) {
        // Submit to Google Apps Script
        const data = {
            name: name,
            email: email,
            phone: phone,
            ageRange: ageRange,
            coverage: coverage,
            timestamp: new Date().toLocaleString()
        };
        
        // Google Apps Script deployment URL
        const scriptURL = 'https://script.google.com/macros/s/AKfycbzzMuhgDxtIX8nU-5Lz32rPje6k2JbukGueQkUkd7lG-goRQ9-mnd3h3Ea5B7VC5KgQ/exec';
        
        fetch(scriptURL, { 
            method: 'POST', 
            body: JSON.stringify(data),
            headers: {
                'Content-Type': 'application/json'
            },
            mode: 'no-cors'
        })
        .then(response => {
            console.log('Response received:', response);
            
            // Show beautiful success modal instead of alert
            showSuccessModal(name, email, phone, coverage);
            
            // Reset form
            document.getElementById('contactForm').reset();
            
            console.log('Data sent successfully:', data);
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Thank you! Your submission has been received.');
            document.getElementById('contactForm').reset();
        });
    } else {
        alert('Please fill out all fields.');
    }
});

// Close modal function
function closeModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('active');
}

// Show modal with data
function showSuccessModal(name, email, phone, coverage) {
    document.getElementById('modalName').textContent = name;
    document.getElementById('modalEmail').textContent = email;
    document.getElementById('modalPhone').textContent = phone;
    document.getElementById('modalCoverage').textContent = coverage;
    
    const modal = document.getElementById('successModal');
    modal.classList.add('active');
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('successModal');
    if (event.target == modal) {
        modal.classList.remove('active');
    }
}

// Add active class to nav items based on scroll position
window.addEventListener('scroll', function() {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add hover effect to benefit cards
document.querySelectorAll('.benefit-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#f8f9fa';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '';
    });
});

// Mobile menu toggle (for future mobile nav enhancement)
function initMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    // Add mobile-specific functionality here
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
});

// Add animation on scroll
function revealOnScroll() {
    const elements = document.querySelectorAll('.benefit-card, .plan-card, .faq-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.animation = 'fadeIn 0.6s ease-in';
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// Define keyframe animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .nav-menu a.active {
        color: #e74c3c;
        border-bottom: 2px solid #e74c3c;
    }
`;
document.head.appendChild(style);

// Call reveal on scroll when DOM is ready
window.addEventListener('load', revealOnScroll);
