// Initialize Lucide Icons
        lucide.createIcons();

        // Header scroll effect
        const header = document.getElementById('header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Mobile menu toggle
        const mobileToggle = document.getElementById('mobile-toggle');
        const navLinks = document.getElementById('nav-links');

        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.setAttribute('data-lucide', 'x');
            } else {
                icon.setAttribute('data-lucide', 'menu');
            }
            lucide.createIcons();
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                navLinks.classList.remove('active');
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        // Form Submission Handler
        const form = document.getElementById('tour-form');
        const successMsg = document.getElementById('booking-success');

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulate API call
            successMsg.style.display = 'block';
            form.reset();
            window.scrollTo({
                top: document.getElementById('contact').offsetTop,
                behavior: 'smooth'
            });
            setTimeout(() => {
                successMsg.style.display = 'none';
            }, 5000);
        });