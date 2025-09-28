           // Page Handling
           function showPage(pageId) {
            // Update active navigation link
            const navLinks = document.querySelectorAll('.nav-links a');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('onclick') === `showPage('${pageId}')`) {
                    link.classList.add('active');
                }
            });
            document.addEventListener('DOMContentLoaded', function() {
                // Elements
                const profileButton = document.getElementById('profile-button');
                const profileDropdown = document.getElementById('profile-dropdown');
                const loginBtn = document.getElementById('login-btn');
                const signupBtn = document.getElementById('signup-btn');
                const logoutBtn = document.getElementById('logout-btn');
                const loginModal = document.getElementById('login-modal');
                const signupModal = document.getElementById('signup-modal');
                const loginCloseBtn = document.getElementById('login-close-btn');
                const signupCloseBtn = document.getElementById('signup-close-btn');
                const switchToSignup = document.getElementById('switch-to-signup');
                const switchToLogin = document.getElementById('switch-to-login');
                const loginForm = document.getElementById('login-form');
                const signupForm = document.getElementById('signup-form');
                const userEmailDisplay = document.getElementById('user-email-display');
                const loggedInContent = document.getElementById('logged-in-content');
                const loggedOutContent = document.getElementById('logged-out-content');
                
                // Check if user is logged in
                function checkLoginStatus() {
                    const userEmail = localStorage.getItem('userEmail');
                    if (userEmail) {
                        // User is logged in
                        userEmailDisplay.textContent = userEmail;
                        loggedInContent.style.display = 'block';
                        loggedOutContent.style.display = 'none';
                    } else {
                        // User is logged out
                        loggedInContent.style.display = 'block';
                        loggedOutContent.style.display = 'none';
                    }
                }
                
                // Call on page load
                // checkLoginStatus(); // disabled
                
                // Toggle profile dropdown
                if (profileButton) {
                    profileButton.addEventListener('click', function(e) {
                        e.stopPropagation();
                        profileDropdown.classList.toggle('active');
                    });
                }
                
                // Close dropdown when clicking outside
                document.addEventListener('click', function(e) {
                    if (profileDropdown && !profileDropdown.contains(e.target) && e.target !== profileButton) {
                        profileDropdown.classList.remove('active');
                    }
                });
                
                // Open login modal
                if (loginBtn) {
                    loginBtn.addEventListener('click', function() {
                        loginModal.classList.add('active');
                        profileDropdown.classList.remove('active');
                    });
                }
                
                // Open signup modal
                if (signupBtn) {
                    signupBtn.addEventListener('click', function() {
                        signupModal.classList.add('active');
                        profileDropdown.classList.remove('active');
                    });
                }
                
                // Close login modal
                if (loginCloseBtn) {
                    loginCloseBtn.addEventListener('click', function() {
                        loginModal.classList.remove('active');
                        resetForm(loginForm);
                    });
                }
                
                // Close signup modal
                if (signupCloseBtn) {
                    signupCloseBtn.addEventListener('click', function() {
                        signupModal.classList.remove('active');
                        resetForm(signupForm);
                    });
                }
                
                // Switch to signup
                if (switchToSignup) {
                    switchToSignup.addEventListener('click', function(e) {
                        e.preventDefault();
                        loginModal.classList.remove('active');
                        setTimeout(() => {
                            resetForm(loginForm);
                            signupModal.classList.add('active');
                        }, 300);
                    });
                }
                
                // Switch to login
                if (switchToLogin) {
                    switchToLogin.addEventListener('click', function(e) {
                        e.preventDefault();
                        signupModal.classList.remove('active');
                        setTimeout(() => {
                            resetForm(signupForm);
                            loginModal.classList.add('active');
                        }, 300);
                    });
                }
                
                // Handle login form submission
                if (loginForm) {
                    loginForm.addEventListener('submit', function(e) {
                        e.preventDefault();
                        
                        const email = document.getElementById('login-email').value;
                        const password = document.getElementById('login-password').value;
                        
                        // Simple validation
                        let isValid = true;
                        
                        if (!validateEmail(email)) {
                            document.getElementById('login-email').parentElement.classList.add('error');
                            isValid = false;
                        } else {
                            document.getElementById('login-email').parentElement.classList.remove('error');
                        }
                        
                        if (password.trim() === '') {
                            document.getElementById('login-password').parentElement.classList.add('error');
                            isValid = false;
                        } else {
                            document.getElementById('login-password').parentElement.classList.remove('error');
                        }
                        
                        if (!isValid) return;
                        
                        // Check if the user exists (simplified, would use backend validation in real app)
                        const users = JSON.parse(localStorage.getItem('users') || '[]');
                        const user = users.find(u => u.email === email && u.password === password);
                        
                        if (user) {
                            // Login successful
                            localStorage.setItem('userEmail', email);
                            // checkLoginStatus(); // disabled
                            loginModal.classList.remove('active');
                            resetForm(loginForm);
                            
                            // Show success message
                            alert('Login successful!');
                        } else {
                            // Login failed
                            alert('Invalid email or password. Please try again.');
                        }
                    });
                }
                
                // Handle signup form submission
                if (signupForm) {
                    signupForm.addEventListener('submit', function(e) {
                        e.preventDefault();
                        
                        const name = document.getElementById('signup-name').value;
                        const email = document.getElementById('signup-email').value;
                        const password = document.getElementById('signup-password').value;
                        const confirmPassword = document.getElementById('signup-confirm-password').value;
                        
                        // Simple validation
                        let isValid = true;
                        
                        if (name.trim() === '') {
                            document.getElementById('signup-name').parentElement.classList.add('error');
                            isValid = false;
                        } else {
                            document.getElementById('signup-name').parentElement.classList.remove('error');
                        }
                        
                        if (!validateEmail(email)) {
                            document.getElementById('signup-email').parentElement.classList.add('error');
                            isValid = false;
                        } else {
                            document.getElementById('signup-email').parentElement.classList.remove('error');
                        }
                        
                        if (password.length < 8) {
                            document.getElementById('signup-password').parentElement.classList.add('error');
                            isValid = false;
                        } else {
                            document.getElementById('signup-password').parentElement.classList.remove('error');
                        }
                        
                        if (password !== confirmPassword) {
                            document.getElementById('signup-confirm-password').parentElement.classList.add('error');
                            isValid = false;
                        } else {
                            document.getElementById('signup-confirm-password').parentElement.classList.remove('error');
                        }
                        
                        if (!isValid) return;
                        
                        // Check if email already exists
                        const users = JSON.parse(localStorage.getItem('users') || '[]');
                        if (users.some(u => u.email === email)) {
                            alert('This email is already registered. Please use a different email or login.');
                            return;
                        }
                        
                        // Add new user
                        users.push({
                            name,
                            email,
                            password, // In a real app, this would be encrypted
                            created: new Date().toISOString()
                        });
                        
                        localStorage.setItem('users', JSON.stringify(users));
                        
                        // Auto login the new user
                        localStorage.setItem('userEmail', email);
                        // checkLoginStatus(); // disabled
                        
                        // Close modal
                        signupModal.classList.remove('active');
                        resetForm(signupForm);
                        
                        // Show success message
                        alert('Account created successfully! You are now logged in.');
                    });
                }
                
                // Handle logout
                if (logoutBtn) {
                    logoutBtn.addEventListener('click', function() {
                        // Clear user session
                        localStorage.removeItem('userEmail');
                        // checkLoginStatus(); // disabled
                        profileDropdown.classList.remove('active');
                        
                        // Show logout message
                        alert('You have been logged out successfully.');
                    });
                }
                
                // Helper function to reset form
                function resetForm(form) {
                    if (form) {
                        form.reset();
                        const errorElements = form.querySelectorAll('.error');
                        errorElements.forEach(el => el.classList.remove('error'));
                    }
                }
                
                // Helper function to validate email
                function validateEmail(email) {
                    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
                    return re.test(email.toLowerCase());
                }
                
                console.log('Profile functionality initialized');
            });
            // Update breadcrumbs
            updateBreadcrumbs(pageId);
            
            // Hide all pages
            const pages = document.querySelectorAll('.page');
            pages.forEach(page => {
                page.style.display = 'none';
            });
            
            // Show the selected page
            document.getElementById(pageId).style.display = 'flex';
            
            // Scroll to top
            window.scrollTo(0, 0);
            
            // Reset animations
            setTimeout(() => {
                checkAnimations();
            }, 100);

            // Save current page to localStorage
            localStorage.setItem('currentPage', pageId);

            // Initialize AOS for the new page
            AOS.refresh();
        }

        // Breadcrumbs Update
        function updateBreadcrumbs(pageId) {
            const breadcrumbsList = document.getElementById('breadcrumbs-list');
            breadcrumbsList.innerHTML = '<li><a href="#" onclick="showPage(\'home\')">Home</a></li>';
            
            if (pageId !== 'home') {
                const pageTitle = document.querySelector(`#${pageId} h1`).textContent;
                breadcrumbsList.innerHTML += `<li class="active">${pageTitle}</li>`;
            }
        }

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            // Hide preloader
            const preloader = document.getElementById('preloader');
            setTimeout(() => {
                preloader.classList.add('hidden');
            }, 1000);
            
            // Initialize AOS animation library
            AOS.init({
                duration: 800,
                once: false,
                mirror: true
            });
            
            // Show saved page or default to home
            const savedPage = localStorage.getItem('currentPage');
            if (savedPage) {
                showPage(savedPage);
            } else {
                showPage('home');
            }

            // Show cookie consent if not accepted
            if (!localStorage.getItem('cookiesAccepted')) {
                setTimeout(() => {
                    document.getElementById('cookie-consent').classList.add('active');
                }, 2000);
            }
            
            // Check for animations
            checkAnimations();
            
            // Theme toggle functionality
            const themeToggle = document.getElementById('theme-toggle');
            const themeIcon = themeToggle.querySelector('i');
            
            // Apply saved theme
            if (localStorage.getItem('theme') === 'light') {
                document.body.classList.add('light-mode');
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
            
            themeToggle.addEventListener('click', function() {
                document.body.classList.toggle('light-mode');
                
                if (document.body.classList.contains('light-mode')) {
                    themeIcon.classList.remove('fa-moon');
                    themeIcon.classList.add('fa-sun');
                    localStorage.setItem('theme', 'light');
                } else {
                    themeIcon.classList.remove('fa-sun');
                    themeIcon.classList.add('fa-moon');
                    localStorage.setItem('theme', 'dark');
                }
            });

            // Mobile navigation
            const hamburgerMenu = document.getElementById('hamburger-menu');
            const navLinks = document.getElementById('nav-links');
            
            hamburgerMenu.addEventListener('click', function() {
                navLinks.classList.toggle('active');
                const icon = hamburgerMenu.querySelector('i');
                
                if (navLinks.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });

            // Navigation scroll effect
            window.addEventListener('scroll', function() {
                const nav = document.getElementById('main-nav');
                if (window.scrollY > 50) {
                    nav.classList.add('scrolled');
                } else {
                    nav.classList.remove('scrolled');
                }
            });
            
            // Search functionality
            const searchToggle = document.getElementById('search-toggle');
            const searchOverlay = document.getElementById('search-overlay');
            const searchClose = document.getElementById('search-close');
            const searchInput = document.getElementById('search-input');
            const searchResults = document.getElementById('search-results');
            
            searchToggle.addEventListener('click', function() {
                searchOverlay.classList.add('active');
                setTimeout(() => {
                    searchInput.focus();
                }, 300);
            });
            
            searchClose.addEventListener('click', function() {
                searchOverlay.classList.remove('active');
            });
            
            searchInput.addEventListener('keyup', function(e) {
                if (e.key === 'Escape') {
                    searchOverlay.classList.remove('active');
                    return;
                }
                
                // Simple search functionality (would be replaced with actual search in a real implementation)
                const query = searchInput.value.toLowerCase().trim();
                if (query.length < 2) {
                    searchResults.innerHTML = '';
                    return;
                }
                
                // Mock search results
                searchResults.innerHTML = `
                    <div class="search-result">
                        <h3>Web Development Services</h3>
                        <p>Custom websites built with the latest technologies...</p>
                        <a href="#" class="search-result-link" onclick="showPage('services'); searchOverlay.classList.remove('active');">View Service <i class="fas fa-arrow-right"></i></a>
                    </div>
                    <div class="search-result">
                        <h3>10 UI Design Trends to Watch in 2025</h3>
                        <p>Explore the latest UI design trends that are shaping...</p>
                        <a href="#" class="search-result-link" onclick="showPage('blog'); searchOverlay.classList.remove('active');">Read Blog Post <i class="fas fa-arrow-right"></i></a>
                    </div>
                    <div class="search-result">
                        <h3>E-commerce Redesign Case Study</h3>
                        <p>A complete overhaul of the user experience and checkout process...</p>
                        <a href="#" class="search-result-link" onclick="showPage('case-studies'); searchOverlay.classList.remove('active');">View Case Study <i class="fas fa-arrow-right"></i></a>
                    </div>
                `;
            });
            
            // Chat functionality
            const chatButton = document.getElementById('chat-button');
            const chatPopup = document.getElementById('chat-popup');
            const chatClose = document.getElementById('chat-close');
            const chatSend = document.getElementById('chat-send');
            const chatInput = document.getElementById('chat-input-field');
            const chatMessages = document.getElementById('chat-messages');
            
            chatButton.addEventListener('click', function() {
                chatPopup.classList.toggle('active');
            });
            
            chatClose.addEventListener('click', function() {
                chatPopup.classList.remove('active');
            });
            
            chatSend.addEventListener('click', sendChatMessage);
            chatInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    sendChatMessage();
                }
            });
            
            function sendChatMessage() {
                const message = chatInput.value.trim();
                if (message !== '') {
                    // Add user message
                    const userMessage = document.createElement('div');
                    userMessage.style.padding = '10px';
                    userMessage.style.backgroundColor = '#f1f1f1';
                    userMessage.style.borderRadius = '10px';
                    userMessage.style.marginBottom = '10px';
                    userMessage.style.marginLeft = '20px';
                    userMessage.style.textAlign = 'right';
                    userMessage.innerHTML = `<strong>You:</strong> ${message}`;
                    chatMessages.appendChild(userMessage);
                    
                    // Clear input
                    chatInput.value = '';
                    
                    // Auto-response after a short delay
                    setTimeout(() => {
                        const botMessage = document.createElement('div');
                        botMessage.style.padding = '10px';
                        botMessage.style.backgroundColor = '#e6f2ff';
                        botMessage.style.borderRadius = '10px';
                        botMessage.style.marginBottom = '10px';
                        
                        // Simple keyword-based responses
                        if (message.toLowerCase().includes('hello') || message.toLowerCase().includes('hi')) {
                            botMessage.innerHTML = `<strong>Support Agent:</strong> Hello there! How can I help you today?`;
                        } else if (message.toLowerCase().includes('price') || message.toLowerCase().includes('cost')) {
                            botMessage.innerHTML = `<strong>Support Agent:</strong> Our pricing varies based on project requirements. Would you like to schedule a consultation to discuss your needs?`;
                        } else if (message.toLowerCase().includes('contact') || message.toLowerCase().includes('talk')) {
                            botMessage.innerHTML = `<strong>Support Agent:</strong> You can reach our team at support@modernsite.com or fill out the contact form on our website.`;
                        } else {
                            botMessage.innerHTML = `<strong>Support Agent:</strong> Thanks for your message! One of our team members will get back to you shortly. Is there anything specific you'd like to know in the meantime?`;
                        }
                        
                        chatMessages.appendChild(botMessage);
                        
                        // Scroll to bottom
                        chatMessages.scrollTop = chatMessages.scrollHeight;
                    }, 1000);
                    
                    // Scroll to bottom
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                }
            }

            // Cookie consent handlers
            document.getElementById('accept-all-cookies').addEventListener('click', function() {
                localStorage.setItem('cookiesAccepted', 'all');
                document.getElementById('cookie-consent').classList.remove('active');
            });

            document.getElementById('accept-necessary-cookies').addEventListener('click', function() {
                localStorage.setItem('cookiesAccepted', 'necessary');
                document.getElementById('cookie-consent').classList.remove('active');
            });

            document.getElementById('cookie-settings').addEventListener('click', function() {
                // In a real implementation, this would open a modal with detailed cookie settings
                alert('Cookie settings would open here. For this demo, we\'ll just accept necessary cookies.');
                localStorage.setItem('cookiesAccepted', 'necessary');
                document.getElementById('cookie-consent').classList.remove('active');
            });

            // Scroll to top button
            const scrollToTopBtn = document.getElementById('scroll-to-top');
            
            window.addEventListener('scroll', function() {
                if (window.pageYOffset > 300) {
                    scrollToTopBtn.classList.add('visible');
                } else {
                    scrollToTopBtn.classList.remove('visible');
                }
            });
            
            scrollToTopBtn.addEventListener('click', function() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });

            // Language selector
            const languageSelect = document.getElementById('language-select');
            languageSelect.addEventListener('change', function() {
                // In a real implementation, this would change the website language
                const lang = languageSelect.value;
                console.log(`Language changed to: ${lang}`);
                // Would normally redirect to a translated version or dynamically update content
            });

            // Gallery filtering
            const filterButtons = document.querySelectorAll('.filter-button');
            const galleryItems = document.querySelectorAll('.gallery-item');
            
            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const filter = this.getAttribute('data-filter');
                    
                    // Update active button
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Filter gallery items
                    galleryItems.forEach(item => {
                        if (filter === 'all' || item.getAttribute('data-category') === filter) {
                            item.style.display = 'block';
                        } else {
                            item.style.display = 'none';
                        }
                    });
                });
            });
        });
        
        // Testimonial carousel
        let currentTestimonial = 0;
        const testimonials = document.querySelectorAll('.testimonial-slide');
        const dots = document.querySelectorAll('.testimonial-dot');
        
        function showTestimonial(index) {
            // Hide all testimonials
            testimonials.forEach(testimonial => {
                testimonial.classList.remove('active');
            });
            
            // Remove active class from all dots
            dots.forEach(dot => {
                dot.classList.remove('active');
            });
            
            // Show selected testimonial and activate dot
            testimonials[index].classList.add('active');
            dots[index].classList.add('active');
            
            currentTestimonial = index;
        }
        
        // Auto-rotate testimonials
        setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
        }, 5000);
        
        // Toggle FAQ
        function toggleFAQ(question) {
            const faqItem = question.parentElement;
            faqItem.classList.toggle('active');
        }
        
        // Form submission with progress bar and validation
        function submitForm() {
            // Simple form validation
            let isValid = true;
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const service = document.getElementById('service');
            const message = document.getElementById('message');
            
            // Validate name
            if (name.value.trim() === '') {
                document.querySelector('.form-group:nth-child(1)').classList.add('error');
                isValid = false;
            } else {
                document.querySelector('.form-group:nth-child(1)').classList.remove('error');
                document.querySelector('.form-group:nth-child(1)').classList.add('success');
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                document.querySelector('.form-group:nth-child(2)').classList.add('error');
                isValid = false;
            } else {
                document.querySelector('.form-group:nth-child(2)').classList.remove('error');
                document.querySelector('.form-group:nth-child(2)').classList.add('success');
            }
            
            // Validate service
            if (service.value === '') {
                document.querySelector('.form-group:nth-child(4)').classList.add('error');
                isValid = false;
            } else {
                document.querySelector('.form-group:nth-child(4)').classList.remove('error');
                document.querySelector('.form-group:nth-child(4)').classList.add('success');
            }
            
            // Validate message
            if (message.value.trim() === '') {
                document.querySelector('.form-group:nth-child(5)').classList.add('error');
                isValid = false;
            } else {
                document.querySelector('.form-group:nth-child(5)').classList.remove('error');
                document.querySelector('.form-group:nth-child(5)').classList.add('success');
            }
            
            if (!isValid) {
                return;
            }
            
            const progressBar = document.getElementById('form-progress');
            const progressFill = progressBar.querySelector('.progress-bar-fill');
            
            // Show progress bar
            progressBar.style.display = 'block';
            
            // Animate progress
            progressFill.style.width = '0%';
            setTimeout(() => {
                progressFill.style.width = '30%';
            }, 300);
            setTimeout(() => {
                progressFill.style.width = '60%';
            }, 800);
            setTimeout(() => {
                progressFill.style.width = '100%';
            }, 1500);
            
            // Simulate form submission
            setTimeout(() => {
                alert('Your message has been sent successfully! We will get back to you soon.');
                progressBar.style.display = 'none';
                
                // Reset form
                document.getElementById('name').value = '';
                document.getElementById('email').value = '';
                document.getElementById('phone').value = '';
                document.getElementById('service').value = '';
                document.getElementById('message').value = '';
                
                // Reset success classes
                document.querySelectorAll('.form-group').forEach(group => {
                    group.classList.remove('success');
                });
            }, 2000);
        }
        
        // Animation on scroll
        function checkAnimations() {
            const elements = document.querySelectorAll('.animate-on-scroll');
            
            elements.forEach(element => {
                const position = element.getBoundingClientRect();
                
                // Check if element is in viewport
                if (position.top < window.innerHeight * 0.8 && position.bottom >= 0) {
                    element.classList.add('visible');
                    
                    // Initialize counter animation for statistics
                    if (element.classList.contains('statistics')) {
                        const counters = element.querySelectorAll('.statistic-number');
                        counters.forEach(counter => {
                            const target = parseInt(counter.getAttribute('data-count'));
                            if (counter.textContent === '0') {
                                animateCounter(counter, 0, target, 2000);
                            }
                        });
                    }
                }
            });
        }
        
        // Counter animation
        function animateCounter(element, start, end, duration) {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                element.textContent = Math.floor(progress * (end - start) + start);
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }
        // Calendar Generator System
class EventCalendar {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.calendarGrid = this.container.querySelector('.calendar-grid');
        this.calendarMonth = this.container.querySelector('.calendar-month');
        this.prevMonthBtn = this.container.querySelector('#prev-month');
        this.nextMonthBtn = this.container.querySelector('#next-month');
        this.eventsList = this.container.querySelector('.events-list');
        
        this.currentDate = new Date();
        this.selectedDate = new Date();
        this.events = this.loadEvents();
        
        this.init();
    }
    
    init() {
        // Initialize calendar
        this.renderCalendar();
        
        // Add event listeners
        this.prevMonthBtn.addEventListener('click', () => {
            this.selectedDate.setMonth(this.selectedDate.getMonth() - 1);
            this.renderCalendar();
        });
        
        this.nextMonthBtn.addEventListener('click', () => {
            this.selectedDate.setMonth(this.selectedDate.getMonth() + 1);
            this.renderCalendar();
        });
        
        // Year selection
        const yearSelector = document.createElement('div');
        yearSelector.className = 'year-selector';
        yearSelector.innerHTML = `
            <select id="year-select">
                ${this.generateYearOptions()}
            </select>
        `;
        
        // Insert year selector before calendar month
        this.container.querySelector('.calendar-header').insertBefore(
            yearSelector, 
            this.calendarMonth
        );
        
        // Year change event
        document.getElementById('year-select').addEventListener('change', (e) => {
            this.selectedDate.setFullYear(parseInt(e.target.value));
            this.renderCalendar();
        });
        
        // Month selection
        const monthSelector = document.createElement('div');
        monthSelector.className = 'month-selector';
        monthSelector.innerHTML = `
            <select id="month-select">
                <option value="0">January</option>
                <option value="1">February</option>
                <option value="2">March</option>
                <option value="3">April</option>
                <option value="4">May</option>
                <option value="5">June</option>
                <option value="6">July</option>
                <option value="7">August</option>
                <option value="8">September</option>
                <option value="9">October</option>
                <option value="10">November</option>
                <option value="11">December</option>
            </select>
        `;
        
        // Insert month selector after calendar month
        this.container.querySelector('.calendar-header').insertBefore(
            monthSelector, 
            this.calendarMonth.nextSibling
        );
        
        // Month change event
        document.getElementById('month-select').addEventListener('change', (e) => {
            this.selectedDate.setMonth(parseInt(e.target.value));
            this.renderCalendar();
        });
        
        // Hide the original calendar month text since we now have dropdowns
        this.calendarMonth.style.display = 'none';
        
        // Attach event for calendar day clicks
        this.calendarGrid.addEventListener('click', (e) => {
            if (e.target.classList.contains('calendar-day') && !e.target.classList.contains('other-month')) {
                // Remove selected class from all days
                this.calendarGrid.querySelectorAll('.calendar-day').forEach(day => {
                    day.classList.remove('selected');
                });
                
                // Add selected class to clicked day
                e.target.classList.add('selected');
                
                // Get the date from the clicked day
                const day = parseInt(e.target.textContent);
                const selectedDate = new Date(this.selectedDate);
                selectedDate.setDate(day);
                
                // Update events list to show events for this day
                this.renderEventsForDate(selectedDate);
            }
        });
        
        // Add event creation button and form
        this.addEventCreationInterface();
    }
    
    generateYearOptions() {
        let options = '';
        const currentYear = new Date().getFullYear();
        
        // Generate options from 2023 to 2100
        for (let year = currentYear - 2; year <= 2100; year++) {
            options += `<option value="${year}" ${year === this.selectedDate.getFullYear() ? 'selected' : ''}>${year}</option>`;
        }
        
        return options;
    }
    
    renderCalendar() {
        // Update month/year selectors
        document.getElementById('year-select').value = this.selectedDate.getFullYear();
        document.getElementById('month-select').value = this.selectedDate.getMonth();
        
        // Get the first day of the month
        const firstDay = new Date(this.selectedDate.getFullYear(), this.selectedDate.getMonth(), 1);
        const lastDay = new Date(this.selectedDate.getFullYear(), this.selectedDate.getMonth() + 1, 0);
        
        // Get the day of the week of the first day (0-6, where 0 is Sunday)
        const firstDayIndex = firstDay.getDay();
        
        // Get days from previous month
        const prevMonthLastDay = new Date(this.selectedDate.getFullYear(), this.selectedDate.getMonth(), 0).getDate();
        
        // Clear grid
        this.calendarGrid.innerHTML = '';
        
        // Add weekday headers
        const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        weekdays.forEach(day => {
            const weekdayDiv = document.createElement('div');
            weekdayDiv.className = 'calendar-weekday';
            weekdayDiv.textContent = day;
            this.calendarGrid.appendChild(weekdayDiv);
        });
        
        // Calculate total number of days to display (previous month + current month + next month)
        const totalDays = firstDayIndex + lastDay.getDate() + (42 - (firstDayIndex + lastDay.getDate()));
        
        // Previous month days
        for (let i = firstDayIndex - 1; i >= 0; i--) {
            const dayDiv = document.createElement('div');
            dayDiv.className = 'calendar-day other-month';
            dayDiv.textContent = prevMonthLastDay - i;
            this.calendarGrid.appendChild(dayDiv);
        }
        
        // Current month days
        const today = new Date();
        for (let i = 1; i <= lastDay.getDate(); i++) {
            const dayDiv = document.createElement('div');
            dayDiv.className = 'calendar-day';
            
            // Check if it's today
            if (
                this.selectedDate.getFullYear() === today.getFullYear() && 
                this.selectedDate.getMonth() === today.getMonth() && 
                i === today.getDate()
            ) {
                dayDiv.classList.add('today');
            }
            
            // Check if the day has an event
            const checkDate = new Date(this.selectedDate.getFullYear(), this.selectedDate.getMonth(), i);
            if (this.hasEvent(checkDate)) {
                dayDiv.classList.add('has-event');
            }
            
            dayDiv.textContent = i;
            this.calendarGrid.appendChild(dayDiv);
        }
        
        // Next month days
        let nextMonthDay = 1;
        for (let i = firstDayIndex + lastDay.getDate(); i < 42; i++) {
            const dayDiv = document.createElement('div');
            dayDiv.className = 'calendar-day other-month';
            dayDiv.textContent = nextMonthDay++;
            this.calendarGrid.appendChild(dayDiv);
        }
        
        // Update events list
        this.renderEvents();
    }
    
    hasEvent(date) {
        const dateString = this.formatDateForComparison(date);
        return this.events.some(event => this.formatDateForComparison(new Date(event.date)) === dateString);
    }
    
    formatDateForComparison(date) {
        return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    }
    
    renderEvents() {
        // Get events for the current month
        const eventsForMonth = this.events.filter(event => {
            const eventDate = new Date(event.date);
            return eventDate.getMonth() === this.selectedDate.getMonth() && 
                   eventDate.getFullYear() === this.selectedDate.getFullYear();
        });
        
        // Sort events by date
        eventsForMonth.sort((a, b) => new Date(a.date) - new Date(b.date));
        
        // Clear events list except the heading
        const heading = this.eventsList.querySelector('h3');
        this.eventsList.innerHTML = '';
        this.eventsList.appendChild(heading);
        
        // Add events to the list
        if (eventsForMonth.length === 0) {
            const noEventsMsg = document.createElement('p');
            noEventsMsg.className = 'no-events-message';
            noEventsMsg.textContent = 'No events scheduled for this month.';
            this.eventsList.appendChild(noEventsMsg);
        } else {
            eventsForMonth.forEach(event => {
                const eventDate = new Date(event.date);
                const eventElement = this.createEventElement(event, eventDate);
                this.eventsList.appendChild(eventElement);
            });
        }
    }
    
    renderEventsForDate(date) {
        // Get events for the selected date
        const eventsForDate = this.events.filter(event => {
            const eventDate = new Date(event.date);
            return this.formatDateForComparison(eventDate) === this.formatDateForComparison(date);
        });
        
        // Clear events list except the heading
        const heading = this.eventsList.querySelector('h3');
        this.eventsList.innerHTML = '';
        this.eventsList.appendChild(heading);
        
        // Update heading to show the selected date
        heading.textContent = `Events for ${date.toLocaleDateString('en-US', { 
            month: 'long', 
            day: 'numeric', 
            year: 'numeric' 
        })}`;
        
        // Add events to the list
        if (eventsForDate.length === 0) {
            const noEventsMsg = document.createElement('p');
            noEventsMsg.className = 'no-events-message';
            noEventsMsg.textContent = 'No events scheduled for this date.';
            this.eventsList.appendChild(noEventsMsg);
            
            // Add a "create event" button
            const createBtn = document.createElement('button');
            createBtn.className = 'cta-button create-event-btn';
            createBtn.textContent = 'Add Event for This Date';
            createBtn.addEventListener('click', () => {
                this.showEventForm(date);
            });
            this.eventsList.appendChild(createBtn);
        } else {
            eventsForDate.forEach(event => {
                const eventDate = new Date(event.date);
                const eventElement = this.createEventElement(event, eventDate);
                
                // Add edit and delete buttons
                const actionDiv = document.createElement('div');
                actionDiv.className = 'event-actions';
                
                const editBtn = document.createElement('button');
                editBtn.className = 'event-edit-btn';
                editBtn.innerHTML = '<i class="fas fa-edit"></i> Edit';
                editBtn.addEventListener('click', () => {
                    this.editEvent(event);
                });
                
                const deleteBtn = document.createElement('button');
                deleteBtn.className = 'event-delete-btn';
                deleteBtn.innerHTML = '<i class="fas fa-trash"></i> Delete';
                deleteBtn.addEventListener('click', () => {
                    if (confirm('Are you sure you want to delete this event?')) {
                        this.deleteEvent(event.id);
                    }
                });
                
                actionDiv.appendChild(editBtn);
                actionDiv.appendChild(deleteBtn);
                eventElement.querySelector('.event-details').appendChild(actionDiv);
                
                this.eventsList.appendChild(eventElement);
            });
            
            // Add a "create another event" button
            const createBtn = document.createElement('button');
            createBtn.className = 'cta-button create-event-btn';
            createBtn.textContent = 'Add Another Event';
            createBtn.addEventListener('click', () => {
                this.showEventForm(date);
            });
            this.eventsList.appendChild(createBtn);
        }
    }
    
    createEventElement(event, eventDate) {
        const eventItem = document.createElement('div');
        eventItem.className = 'event-item';
        eventItem.innerHTML = `
            <div class="event-date">
                <div class="event-day">${eventDate.getDate()}</div>
                <div class="event-month">${eventDate.toLocaleString('en-US', { month: 'short' }).toUpperCase()}</div>
            </div>
            <div class="event-details">
                <div class="event-time">${event.startTime} - ${event.endTime}</div>
                <h4 class="event-title">${event.title}</h4>
                <p>${event.description}</p>
                <div class="event-location">
                    <i class="fas fa-map-marker-alt"></i> ${event.location}
                </div>
                ${event.registrationLink ? `
                <div class="event-registration">
                    <a href="${event.registrationLink}" target="_blank" class="registration-link">
                        <i class="fas fa-ticket-alt"></i> Register Now
                    </a>
                </div>` : ''}
            </div>
        `;
        
        return eventItem;
    }
    
    loadEvents() {
        // Load events from localStorage or use sample events
        const savedEvents = localStorage.getItem('calendarEvents');
        if (savedEvents) {
            return JSON.parse(savedEvents);
        }
        
        // Sample events
        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth();
        
        const sampleEvents = [
            {
                id: 1,
                title: 'Web Design Fundamentals Workshop',
                description: 'Learn the essential principles of effective web design in this hands-on workshop.',
                date: new Date(year, month, 6),
                startTime: '10:00 AM',
                endTime: '12:00 PM',
                location: 'Online (Zoom)',
                registrationLink: '#',
                category: 'workshop'
            },
            {
                id: 2,
                title: 'The Future of E-commerce Webinar',
                description: 'Join our panel of experts as they discuss emerging trends in e-commerce technology.',
                date: new Date(year, month, 11),
                startTime: '2:00 PM',
                endTime: '3:30 PM',
                location: 'Online (Webinar)',
                registrationLink: '#',
                category: 'webinar'
            },
            {
                id: 3,
                title: 'Tech Conference 2025',
                description: 'Our team will be presenting at this major industry conference. Come meet us!',
                date: new Date(year, month, 19),
                startTime: '9:00 AM',
                endTime: '5:00 PM',
                location: 'Convention Center, Downtown',
                registrationLink: '#',
                category: 'conference'
            },
            {
                id: 4,
                title: 'Networking Mixer',
                description: 'Connect with industry professionals and our team in this casual networking event.',
                date: new Date(year, month, 26),
                startTime: '6:00 PM',
                endTime: '8:00 PM',
                location: 'TechHub Lounge, West Side',
                registrationLink: null,
                category: 'networking'
            }
        ];
        
        // Save sample events to localStorage
        localStorage.setItem('calendarEvents', JSON.stringify(sampleEvents));
        
        return sampleEvents;
    }
    
    saveEvents() {
        localStorage.setItem('calendarEvents', JSON.stringify(this.events));
    }
    
    addEvent(event) {
        // Generate a unique ID
        event.id = Date.now();
        
        // Add event to the array
        this.events.push(event);
        
        // Save events to localStorage
        this.saveEvents();
        
        // Refresh calendar
        this.renderCalendar();
        
        // Show the day with the new event
        this.renderEventsForDate(new Date(event.date));
    }
    
    editEvent(event) {
        this.showEventForm(new Date(event.date), event);
    }
    
    updateEvent(updatedEvent) {
        // Find the event in the array
        const index = this.events.findIndex(e => e.id === updatedEvent.id);
        
        if (index !== -1) {
            // Update the event
            this.events[index] = updatedEvent;
            
            // Save events to localStorage
            this.saveEvents();
            
            // Refresh calendar
            this.renderCalendar();
            
            // Show the updated day
            this.renderEventsForDate(new Date(updatedEvent.date));
        }
    }
    
    deleteEvent(id) {
        // Find the event
        const event = this.events.find(e => e.id === id);
        const eventDate = new Date(event.date);
        
        // Remove the event from the array
        this.events = this.events.filter(e => e.id !== id);
        
        // Save events to localStorage
        this.saveEvents();
        
        // Refresh calendar
        this.renderCalendar();
        
        // Show the day without the deleted event
        this.renderEventsForDate(eventDate);
    }
    
    addEventCreationInterface() {
        // Create a button to add new events
        const createEventBtn = document.createElement('button');
        createEventBtn.className = 'cta-button create-event-btn';
        createEventBtn.innerHTML = '<i class="fas fa-plus"></i> Create New Event';
        createEventBtn.addEventListener('click', () => {
            this.showEventForm(this.selectedDate);
        });
        
        // Add the button before the events list
        this.container.querySelector('.events-list').before(createEventBtn);
        
        // Create the event form container (initially hidden)
        const eventFormContainer = document.createElement('div');
        eventFormContainer.className = 'event-form-container';
        eventFormContainer.style.display = 'none';
        
        eventFormContainer.innerHTML = `
            <div class="event-form">
                <div class="form-header">
                    <h3 id="form-title">Create New Event</h3>
                    <button class="close-form-btn">&times;</button>
                </div>
                <form id="event-form">
                    <input type="hidden" id="event-id">
                    <div class="form-group">
                        <label for="event-title">Event Title</label>
                        <input type="text" id="event-title" required>
                    </div>
                    <div class="form-group">
                        <label for="event-date">Date</label>
                        <input type="date" id="event-date" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="event-start-time">Start Time</label>
                            <input type="time" id="event-start-time" required>
                        </div>
                        <div class="form-group">
                            <label for="event-end-time">End Time</label>
                            <input type="time" id="event-end-time" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="event-location">Location</label>
                        <input type="text" id="event-location" required>
                    </div>
                    <div class="form-group">
                        <label for="event-description">Description</label>
                        <textarea id="event-description" rows="4" required></textarea>
                    </div>
                    <div class="form-group">
                        <label for="event-category">Category</label>
                        <select id="event-category">
                            <option value="workshop">Workshop</option>
                            <option value="webinar">Webinar</option>
                            <option value="conference">Conference</option>
                            <option value="networking">Networking</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="event-registration-link">Registration Link (Optional)</label>
                        <input type="url" id="event-registration-link">
                    </div>
                    <button type="submit" class="cta-button">Save Event</button>
                </form>
            </div>
        `;
        
        // Add the form container to the page
        this.container.after(eventFormContainer);
        
        // Attach event listeners
        const closeBtn = eventFormContainer.querySelector('.close-form-btn');
        closeBtn.addEventListener('click', () => {
            eventFormContainer.style.display = 'none';
        });
        
        const form = eventFormContainer.querySelector('#event-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const id = document.getElementById('event-id').value;
            const title = document.getElementById('event-title').value;
            const date = new Date(document.getElementById('event-date').value);
            const startTime = this.formatTime(document.getElementById('event-start-time').value);
            const endTime = this.formatTime(document.getElementById('event-end-time').value);
            const location = document.getElementById('event-location').value;
            const description = document.getElementById('event-description').value;
            const category = document.getElementById('event-category').value;
            const registrationLink = document.getElementById('event-registration-link').value || null;
            
            const event = {
                title,
                description,
                date,
                startTime,
                endTime,
                location,
                category,
                registrationLink
            };
            
            if (id) {
                // Update existing event
                event.id = parseInt(id);
                this.updateEvent(event);
            } else {
                // Add new event
                this.addEvent(event);
            }
            
            // Hide the form
            eventFormContainer.style.display = 'none';
        });
    }
    
    showEventForm(date, event = null) {
        const formContainer = document.querySelector('.event-form-container');
        const formTitle = document.getElementById('form-title');
        const eventIdInput = document.getElementById('event-id');
        const titleInput = document.getElementById('event-title');
        const dateInput = document.getElementById('event-date');
        const startTimeInput = document.getElementById('event-start-time');
        const endTimeInput = document.getElementById('event-end-time');
        const locationInput = document.getElementById('event-location');
        const descriptionInput = document.getElementById('event-description');
        const categoryInput = document.getElementById('event-category');
        const registrationLinkInput = document.getElementById('event-registration-link');
        
        // Format date for the date input (YYYY-MM-DD)
        const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
        
        if (event) {
            // Editing existing event
            formTitle.textContent = 'Edit Event';
            eventIdInput.value = event.id;
            titleInput.value = event.title;
            dateInput.value = formattedDate;
            startTimeInput.value = this.reverseFormatTime(event.startTime);
            endTimeInput.value = this.reverseFormatTime(event.endTime);
            locationInput.value = event.location;
            descriptionInput.value = event.description;
            categoryInput.value = event.category;
            registrationLinkInput.value = event.registrationLink || '';
        } else {
            // Creating new event
            formTitle.textContent = 'Create New Event';
            eventIdInput.value = '';
            titleInput.value = '';
            dateInput.value = formattedDate;
            startTimeInput.value = '09:00';
            endTimeInput.value = '10:00';
            locationInput.value = '';
            descriptionInput.value = '';
            categoryInput.value = 'workshop';
            registrationLinkInput.value = '';
        }
        
        // Show the form
        formContainer.style.display = 'block';
    }
    
    formatTime(timeString) {
        // Convert 24-hour time (HH:MM) to 12-hour format with AM/PM
        const [hours, minutes] = timeString.split(':');
        const hour = parseInt(hours);
        const period = hour >= 12 ? 'PM' : 'AM';
        const hour12 = hour % 12 || 12;
        
        return `${hour12}:${minutes} ${period}`;
    }
    
    reverseFormatTime(timeString) {
        // Convert 12-hour format (H:MM AM/PM) to 24-hour (HH:MM)
        const [time, period] = timeString.split(' ');
        let [hours, minutes] = time.split(':');
        
        hours = parseInt(hours);
        
        if (period === 'PM' && hours !== 12) {
            hours += 12;
        } else if (period === 'AM' && hours === 12) {
            hours = 0;
        }
        
        return `${String(hours).padStart(2, '0')}:${minutes}`;
    }
}

// Initialize the calendar when the DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const calendar = new EventCalendar('events-calendar');
    
    // Add CSS for new calendar elements
    const style = document.createElement('style');
    style.textContent = `
        .year-selector, .month-selector {
            margin: 0 10px;
        }
        
        .year-selector select, .month-selector select {
            padding: 5px 10px;
            border-radius: 5px;
            background-color: rgba(255, 255, 255, 0.1);
            color: var(--text-light);
            border: 1px solid rgba(255, 255, 255, 0.3);
            font-size: 16px;
        }
        
        .calendar-day.selected {
            background-color: var(--secondary-color);
            color: white;
        }
        
        .create-event-btn {
            margin: 20px 0;
        }
        
        .no-events-message {
            padding: 20px;
            background-color: rgba(255, 255, 255, 0.05);
            border-radius: 8px;
            text-align: center;
        }
        
        .event-form-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        }
        
        .event-form {
            background-color: var(--bg-dark);
            color: var(--text-light);
            border-radius: 10px;
            padding: 30px;
            width: 90%;
            max-width: 600px;
            max-height: 90vh;
            overflow-y: auto;
        }
        
        .form-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }
        
        .close-form-btn {
            background: none;
            border: none;
            color: var(--text-light);
            font-size: 24px;
            cursor: pointer;
        }
        
        .form-row {
            display: flex;
            gap: 20px;
        }
        
        .form-row .form-group {
            flex: 1;
        }
        
        .event-actions {
            display: flex;
            gap: 10px;
            margin-top: 15px;
        }
        
        .event-edit-btn, .event-delete-btn {
            padding: 8px 15px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 14px;
        }
        
        .event-edit-btn {
            background-color: var(--primary-color);
            color: white;
        }
        
        .event-delete-btn {
            background-color: var(--error-color);
            color: white;
        }
        
        .event-registration {
            margin-top: 15px;
        }
        
        .registration-link {
            display: inline-flex;
            align-items: center;
            padding: 8px 15px;
            background-color: var(--primary-color);
            color: white;
            border-radius: 5px;
            text-decoration: none;
            font-size: 14px;
        }
        
        .registration-link i {
            margin-right: 5px;
        }
    `;
    document.head.appendChild(style);
    
    // Category Filter
    const filterContainer = document.createElement('div');
    filterContainer.className = 'event-category-filter';
    filterContainer.innerHTML = `
        <h4>Filter by Category</h4>
        <div class="filter-options">
            <label><input type="checkbox" value="all" checked> All</label>
            <label><input type="checkbox" value="workshop" checked> Workshop</label>
            <label><input type="checkbox" value="webinar" checked> Webinar</label>
            <label><input type="checkbox" value="conference" checked> Conference</label>
            <label><input type="checkbox" value="networking" checked> Networking</label>
            <label><input type="checkbox" value="other" checked> Other</label>
        </div>
    `;
    
    // Add the filter before the events list
    document.querySelector('.events-list').before(filterContainer);
    
    // Add export/import functionality
    const exportImportContainer = document.createElement('div');
    exportImportContainer.className = 'export-import-container';
    exportImportContainer.innerHTML = `
        <div class="export-import-buttons">
            <button class="export-btn"><i class="fas fa-download"></i> Export Events</button>
            <button class="import-btn"><i class="fas fa-upload"></i> Import Events</button>
        // Listen for scroll
        window.addEventListener('scroll', checkAnimations);
        accept=".json" style="display: none;">
        </div>
    `;
    document.querySelector('.events-calendar').appendChild(exportImportContainer);
    
    // Add event listeners for export/import
    document.querySelector('.export-btn').addEventListener('click', function() {
        // Get events from localStorage
        const events = JSON.parse(localStorage.getItem('calendarEvents') || '[]');
        
        // Convert to JSON string
        const eventsJSON = JSON.stringify(events, null, 2);
        
        // Create a blob
        const blob = new Blob([eventsJSON], { type: 'application/json' });
        
        // Create a temporary link and trigger download
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `calendar_events_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    });
    
    document.querySelector('.import-btn').addEventListener('click', function() {
        document.getElementById('import-file').click();
    });
    
    document.getElementById('import-file').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const events = JSON.parse(e.target.result);
                
                // Validate events structure
                if (!Array.isArray(events)) {
                    throw new Error('Invalid file format');
                }
                
                // Ask for confirmation
                if (confirm(`Import ${events.length} events? This will replace your current events.`)) {
                    // Save to localStorage
                    localStorage.setItem('calendarEvents', JSON.stringify(events));
                    
                    // Refresh the page to load new events
                    location.reload();
                }
            } catch (error) {
                alert('Error importing events: ' + error.message);
            }
            
            // Reset the file input
            e.target.value = '';
        };
        reader.readAsText(file);
    });
    
    // Add category filtering functionality
    const filterCheckboxes = document.querySelectorAll('.event-category-filter input[type="checkbox"]');
    filterCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const isAllChecked = document.querySelector('.event-category-filter input[value="all"]').checked;
            
            // If "All" is clicked, update all other checkboxes
            if (this.value === 'all') {
                filterCheckboxes.forEach(cb => {
                    if (cb !== this) {
                        cb.checked = this.checked;
                    }
                });
            } else {
                // If individual category is clicked, update "All" checkbox
                const allCheckbox = document.querySelector('.event-category-filter input[value="all"]');
                const allOthersChecked = Array.from(filterCheckboxes)
                    .filter(cb => cb.value !== 'all')
                    .every(cb => cb.checked);
                
                allCheckbox.checked = allOthersChecked;
            }
            
            // Filter events
            filterEvents();
        });
    });
    
    function filterEvents() {
        const activeCategories = Array.from(filterCheckboxes)
            .filter(cb => cb.checked && cb.value !== 'all')
            .map(cb => cb.value);
        
        const eventItems = document.querySelectorAll('.event-item');
        
        eventItems.forEach(item => {
            // Get the event from the calendar's events array
            const eventDay = parseInt(item.querySelector('.event-day').textContent);
            const eventMonth = item.querySelector('.event-month').textContent;
            const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
            const monthIndex = monthNames.indexOf(eventMonth);
            
            // Find the event in the array
            const matchingEvent = calendar.events.find(event => {
                const eventDate = new Date(event.date);
                return eventDate.getDate() === eventDay && eventDate.getMonth() === monthIndex;
            });
            
            if (matchingEvent && activeCategories.includes(matchingEvent.category)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    }
    
    // Add year quick navigation
    const yearNavContainer = document.createElement('div');
    yearNavContainer.className = 'year-navigation';
    yearNavContainer.innerHTML = `
        <h4>Quick Navigation</h4>
        <div class="year-decades">
            <button class="decade-btn" data-start="2020">2020s</button>
            <button class="decade-btn" data-start="2030">2030s</button>
            <button class="decade-btn" data-start="2040">2040s</button>
            <button class="decade-btn" data-start="2050">2050s</button>
            <button class="decade-btn" data-start="2060">2060s</button>
            <button class="decade-btn" data-start="2070">2070s</button>
            <button class="decade-btn" data-start="2080">2080s</button>
            <button class="decade-btn" data-start="2090">2090s</button>
        </div>
        <div class="year-buttons" id="year-buttons"></div>
    `;
    
    document.querySelector('.calendar-header').after(yearNavContainer);
    
    // Add event listeners for decade buttons
    document.querySelectorAll('.decade-btn').forEach(button => {
        button.addEventListener('click', function() {
            const startYear = parseInt(this.getAttribute('data-start'));
            populateYearButtons(startYear);
        });
    });
    
    function populateYearButtons(startYear) {
        const yearButtonsContainer = document.getElementById('year-buttons');
        yearButtonsContainer.innerHTML = '';
        
        for (let year = startYear; year < startYear + 10; year++) {
            const button = document.createElement('button');
            button.className = 'year-quick-btn';
            button.textContent = year;
            button.addEventListener('click', function() {
                // Set the year in the selector
                document.getElementById('year-select').value = year;
                
                // Update the calendar's selected date
                calendar.selectedDate.setFullYear(year);
                calendar.renderCalendar();
            });
            
            yearButtonsContainer.appendChild(button);
        }
    }
    
    // Initialize with current decade
    const currentYear = new Date().getFullYear();
    const currentDecadeStart = Math.floor(currentYear / 10) * 10;
    populateYearButtons(currentDecadeStart);
    
    // Add recurring event functionality
    const recurringEventContainer = document.createElement('div');
    recurringEventContainer.className = 'recurring-event-container';
    recurringEventContainer.innerHTML = `
        <button class="cta-button recurring-event-btn">
            <i class="fas fa-repeat"></i> Create Recurring Event
        </button>
        
        <div class="recurring-event-form" style="display: none;">
            <h3>Create Recurring Event</h3>
            
            <div class="form-group">
                <label for="recurring-title">Event Title</label>
                <input type="text" id="recurring-title" required>
            </div>
            
            <div class="form-group">
                <label for="recurring-start-date">Start Date</label>
                <input type="date" id="recurring-start-date" required>
            </div>
            
            <div class="form-group">
                <label for="recurring-end-date">End Date</label>
                <input type="date" id="recurring-end-date" required>
            </div>
            
            <div class="form-group">
                <label>Recurrence Pattern</label>
                <div class="recurrence-options">
                    <label><input type="radio" name="recurrence" value="daily" checked> Daily</label>
                    <label><input type="radio" name="recurrence" value="weekly"> Weekly</label>
                    <label><input type="radio" name="recurrence" value="monthly"> Monthly</label>
                    <label><input type="radio" name="recurrence" value="yearly"> Yearly</label>
                </div>
            </div>
            
            <div class="weekly-options" style="display: none;">
                <label>Repeat on:</label>
                <div class="weekday-checkboxes">
                    <label><input type="checkbox" value="0"> Sunday</label>
                    <label><input type="checkbox" value="1"> Monday</label>
                    <label><input type="checkbox" value="2"> Tuesday</label>
                    <label><input type="checkbox" value="3"> Wednesday</label>
                    <label><input type="checkbox" value="4"> Thursday</label>
                    <label><input type="checkbox" value="5"> Friday</label>
                    <label><input type="checkbox" value="6"> Saturday</label>
                </div>
            </div>
            
            <div class="form-row">
                <div class="form-group">
                    <label for="recurring-start-time">Start Time</label>
                    <input type="time" id="recurring-start-time" required>
                </div>
                <div class="form-group">
                    <label for="recurring-end-time">End Time</label>
                    <input type="time" id="recurring-end-time" required>
                </div>
            </div>
            
            <div class="form-group">
                <label for="recurring-location">Location</label>
                <input type="text" id="recurring-location" required>
            </div>
            
            <div class="form-group">
                <label for="recurring-description">Description</label>
                <textarea id="recurring-description" rows="4" required></textarea>
            </div>
            
            <div class="form-group">
                <label for="recurring-category">Category</label>
                <select id="recurring-category">
                    <option value="workshop">Workshop</option>
                    <option value="webinar">Webinar</option>
                    <option value="conference">Conference</option>
                    <option value="networking">Networking</option>
                    <option value="other">Other</option>
                </select>
            </div>
            
            <div class="form-group">
                <label for="recurring-registration-link">Registration Link (Optional)</label>
                <input type="url" id="recurring-registration-link">
            </div>
            
            <div class="form-actions">
                <button type="button" id="create-recurring-events" class="cta-button">Create Events</button>
                <button type="button" id="cancel-recurring-events" class="cta-button cancel-btn">Cancel</button>
            </div>
        </div>
    `;
    
    document.querySelector('.events-calendar').appendChild(recurringEventContainer);
    
    // Add event listeners for recurring events
    document.querySelector('.recurring-event-btn').addEventListener('click', function() {
        document.querySelector('.recurring-event-form').style.display = 'block';
        this.style.display = 'none';
    });
    
    document.getElementById('cancel-recurring-events').addEventListener('click', function() {
        document.querySelector('.recurring-event-form').style.display = 'none';
        document.querySelector('.recurring-event-btn').style.display = 'block';
    });
    
    // Show/hide weekly options based on recurrence pattern
    document.querySelectorAll('input[name="recurrence"]').forEach(radio => {
        radio.addEventListener('change', function() {
            const weeklyOptions = document.querySelector('.weekly-options');
            weeklyOptions.style.display = this.value === 'weekly' ? 'block' : 'none';
        });
    });
    
    // Create recurring events
    document.getElementById('create-recurring-events').addEventListener('click', function() {
        const title = document.getElementById('recurring-title').value.trim();
        const startDate = new Date(document.getElementById('recurring-start-date').value);
        const endDate = new Date(document.getElementById('recurring-end-date').value);
        const recurrencePattern = document.querySelector('input[name="recurrence"]:checked').value;
        const startTime = calendar.formatTime(document.getElementById('recurring-start-time').value);
        const endTime = calendar.formatTime(document.getElementById('recurring-end-time').value);
        const location = document.getElementById('recurring-location').value.trim();
        const description = document.getElementById('recurring-description').value.trim();
        const category = document.getElementById('recurring-category').value;
        const registrationLink = document.getElementById('recurring-registration-link').value || null;
        
        // Validate inputs
        if (!title || !startDate || !endDate || !startTime || !endTime || !location || !description) {
            alert('Please fill out all required fields.');
            return;
        }
        
        if (startDate > endDate) {
            alert('End date must be after start date.');
            return;
        }
        
        // Generate recurring events
        const events = [];
        
        let currentDate = new Date(startDate);
        
        switch (recurrencePattern) {
            case 'daily':
                while (currentDate <= endDate) {
                    events.push({
                        title,
                        description,
                        date: new Date(currentDate),
                        startTime,
                        endTime,
                        location,
                        category,
                        registrationLink
                    });
                    
                    currentDate.setDate(currentDate.getDate() + 1);
                }
                break;
                
            case 'weekly':
                const selectedDays = Array.from(document.querySelectorAll('.weekday-checkboxes input:checked'))
                    .map(cb => parseInt(cb.value));
                
                if (selectedDays.length === 0) {
                    alert('Please select at least one day of the week.');
                    return;
                }
                
                while (currentDate <= endDate) {
                    const dayOfWeek = currentDate.getDay();
                    
                    if (selectedDays.includes(dayOfWeek)) {
                        events.push({
                            title,
                            description,
                            date: new Date(currentDate),
                            startTime,
                            endTime,
                            location,
                            category,
                            registrationLink
                        });
                    }
                    
                    currentDate.setDate(currentDate.getDate() + 1);
                }
                break;
                
            case 'monthly':
                const dayOfMonth = startDate.getDate();
                
                while (currentDate <= endDate) {
                    // Create events on the same day of each month
                    events.push({
                        title,
                        description,
                        date: new Date(currentDate),
                        startTime,
                        endTime,
                        location,
                        category,
                        registrationLink
                    });
                    
                    // Move to next month
                    currentDate.setMonth(currentDate.getMonth() + 1);
                    
                    // Adjust for months with fewer days
                    const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
                    if (dayOfMonth > lastDayOfMonth) {
                        currentDate.setDate(lastDayOfMonth);
                    } else {
                        currentDate.setDate(dayOfMonth);
                    }
                }
                break;
                
            case 'yearly':
                const monthOfYear = startDate.getMonth();
                const dayOfYear = startDate.getDate();
                
                while (currentDate <= endDate) {
                    // Create events on the same date each year
                    events.push({
                        title,
                        description,
                        date: new Date(currentDate),
                        startTime,
                        endTime,
                        location,
                        category,
                        registrationLink
                    });
                    
                    // Move to next year
                    currentDate.setFullYear(currentDate.getFullYear() + 1);
                }
                break;
        }
        
        // Ask for confirmation if there are many events
        if (events.length > 10) {
            if (!confirm(`This will create ${events.length} events. Are you sure you want to continue?`)) {
                return;
            }
        }
        
        // Add events to calendar
        events.forEach(event => {
            calendar.addEvent(event);
        });
        
        alert(`Successfully created ${events.length} events.`);
        
        // Reset form and hide
        document.querySelector('.recurring-event-form').style.display = 'none';
        document.querySelector('.recurring-event-btn').style.display = 'block';
    });
    
    // Add search functionality
    const searchContainer = document.createElement('div');
    searchContainer.className = 'event-search-container';
    searchContainer.innerHTML = `
        <div class="search-input-container">
            <input type="text" id="event-search" placeholder="Search events...">
            <button id="search-button"><i class="fas fa-search"></i></button>
        </div>
        <div id="search-results" class="search-results" style="display: none;"></div>
    `;
    
    document.querySelector('.events-calendar').prepend(searchContainer);
    
    document.getElementById('search-button').addEventListener('click', searchEvents);
    document.getElementById('event-search').addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            searchEvents();
        }
    });
    
    function searchEvents() {
        const query = document.getElementById('event-search').value.trim().toLowerCase();
        const searchResults = document.getElementById('search-results');
        
        if (query.length < 2) {
            searchResults.style.display = 'none';
            return;
        }
        
        // Search through events
        const matchingEvents = calendar.events.filter(event => 
            event.title.toLowerCase().includes(query) ||
            event.description.toLowerCase().includes(query) ||
            event.location.toLowerCase().includes(query)
        );
        
        // Display results
        if (matchingEvents.length === 0) {
            searchResults.innerHTML = '<p>No events found matching your search.</p>';
        } else {
            searchResults.innerHTML = `<h3>Search Results (${matchingEvents.length})</h3>`;
            
            matchingEvents.forEach(event => {
                const eventDate = new Date(event.date);
                const eventElement = document.createElement('div');
                eventElement.className = 'search-result-item';
                
                eventElement.innerHTML = `
                    <div class="result-date">${eventDate.toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                    })}</div>
                    <div class="result-title">${event.title}</div>
                    <div class="result-location">${event.location}</div>
                `;
                
                eventElement.addEventListener('click', () => {
                    // Navigate to that date
                    calendar.selectedDate = new Date(eventDate);
                    calendar.renderCalendar();
                    
                    // Find and click the calendar day
                    setTimeout(() => {
                        const calendarDay = Array.from(calendar.calendarGrid.querySelectorAll('.calendar-day:not(.other-month)'))
                            .find(day => parseInt(day.textContent) === eventDate.getDate());
                        
                        if (calendarDay) {
                            calendarDay.click();
                        }
                        
                        // Hide search results
                        searchResults.style.display = 'none';
                        document.getElementById('event-search').value = '';
                    }, 100);
                });
                
                searchResults.appendChild(eventElement);
            });
        }
        
        searchResults.style.display = 'block';
    }
    
    // Add additional styles for new elements
    const additionalStyles = document.createElement('style');
    additionalStyles.textContent = `
        .event-search-container {
            margin-bottom: 20px;
        }
        
        .search-input-container {
            display: flex;
            margin-bottom: 10px;
        }
        
        #event-search {
            flex: 1;
            padding: 10px 15px;
            border-radius: 5px 0 0 5px;
            border: 1px solid rgba(255, 255, 255, 0.3);
            background-color: rgba(255, 255, 255, 0.1);
            color: var(--text-light);
        }
        
        #search-button {
            padding: 10px 15px;
            border: none;
            border-radius: 0 5px 5px 0;
            background-color: var(--primary-color);
            color: white;
            cursor: pointer;
        }
        
        .search-results {
            background-color: var(--bg-dark);
            border-radius: 5px;
            padding: 15px;
            margin-bottom: 20px;
            max-height: 300px;
            overflow-y: auto;
        }
        
        .search-result-item {
            padding: 10px;
            margin-bottom: 5px;
            background-color: rgba(255, 255, 255, 0.1);
            border-radius: 5px;
            cursor: pointer;
            transition: background-color 0.3s;
        }
        
        .search-result-item:hover {
            background-color: rgba(255, 255, 255, 0.2);
        }
        
        .result-date {
            font-size: 12px;
            color: var(--primary-color);
        }
        
        .result-title {
            font-weight: bold;
            margin: 5px 0;
        }
        
        .result-location {
            font-size: 12px;
            opacity: 0.8;
        }
        
        .event-category-filter {
            margin: 20px 0;
            background-color: rgba(255, 255, 255, 0.05);
            padding: 15px;
            border-radius: 8px;
        }
        
        .filter-options {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            margin-top: 10px;
        }
        
        .export-import-container {
            margin-top: 30px;
            display: flex;
            justify-content: center;
        }
        
        .export-import-buttons {
            display: flex;
            gap: 10px;
        }
        
        .export-btn, .import-btn {
            padding: 8px 15px;
            background-color: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.3);
            border-radius: 5px;
            color: var(--text-light);
            cursor: pointer;
            transition: background-color 0.3s;
            display: flex;
            align-items: center;
        }
        
        .export-btn i, .import-btn i {
            margin-right: 5px;
        }
        
        .export-btn:hover, .import-btn:hover {
            background-color: rgba(255, 255, 255, 0.2);
        }
        
        .year-navigation {
            margin: 20px 0;
            background-color: rgba(255, 255, 255, 0.05);
            padding: 15px;
            border-radius: 8px;
        }
        
        .year-decades {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 10px;
        }
        
        .decade-btn {
            padding: 5px 10px;
            background-color: rgba(255, 255, 255, 0.1);
            border: none;
            border-radius: 5px;
            color: var(--text-light);
            cursor: pointer;
            transition: background-color 0.3s;
        }
        
        .decade-btn:hover {
            background-color: var(--primary-color);
        }
        
        .year-buttons {
            display: flex;
            flex-wrap: wrap;
            gap: 5px;
            margin-top: 10px;
        }
        
        .year-quick-btn {
            padding: 5px 10px;
            background-color: rgba(255, 255, 255, 0.1);
            border: none;
            border-radius: 5px;
            color: var(--text-light);
            cursor: pointer;
            transition: background-color 0.3s;
        }
        
        .year-quick-btn:hover {
            background-color: var(--primary-color);
        }
        
        .recurring-event-container {
            margin: 20px 0;
        }
        
        .recurring-event-form {
            background-color: rgba(255, 255, 255, 0.05);
            padding: 20px;
            border-radius: 8px;
            margin-top: 15px;
        }
        
        .recurrence-options {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
        }
        
        .weekday-checkboxes {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin: 10px 0;
        }
        
        .form-actions {
            display: flex;
            gap: 10px;
            margin-top: 20px;
        }
        
        .cancel-btn {
            background-color: transparent;
            border: 1px solid rgba(255, 255, 255, 0.3);
        }
        
        @media (max-width: 768px) {
            .form-row {
                flex-direction: column;
                gap: 10px;
            }
            
            .filter-options, .export-import-buttons, .year-decades, .year-buttons {
                flex-direction: column;
                gap: 5px;
            }
        }
    `;
    // Continue from Part 3
document.addEventListener('DOMContentLoaded', function() {
    // Add print preview generation functionality
    function generatePrintPreview() {
        const previewContainer = document.getElementById('print-preview-content');
        const selectedView = document.querySelector('input[name="print-view"]:checked').value;
        const startDate = new Date(document.getElementById('print-start-date').value);
        const endDate = new Date(document.getElementById('print-end-date').value);
        const includeDetails = document.getElementById('print-include-details').checked;
        const includeLocation = document.getElementById('print-include-location').checked;
        const includeDescription = document.getElementById('print-include-description').checked;
        
        // Clear preview
        previewContainer.innerHTML = '';
        
        // Get events from localStorage
        const events = JSON.parse(localStorage.getItem('calendarEvents') || '[]');
        
        // Filter events for the selected date range
        const filteredEvents = events.filter(event => {
            const eventDate = new Date(event.date);
            return eventDate >= startDate && eventDate <= endDate;
        });
        
        // Sort events by date
        filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));
        
        // Generate preview based on selected view
        switch (selectedView) {
            case 'month':
                // Generate month view preview
                generateMonthViewPreview(previewContainer, startDate, endDate, filteredEvents, includeDetails, includeLocation, includeDescription);
                break;
                
            case 'list':
                // Generate list view preview
                generateListViewPreview(previewContainer, filteredEvents, includeDetails, includeLocation, includeDescription);
                break;
                
            case 'year':
                // Generate year view preview
                generateYearViewPreview(previewContainer, startDate.getFullYear(), filteredEvents);
                break;
        }
    }
    
    function generateMonthViewPreview(container, startDate, endDate, events, includeDetails, includeLocation, includeDescription) {
        // Create a container for each month in the range
        const months = [];
        let currentDate = new Date(startDate);
        
        while (currentDate <= endDate) {
            const month = currentDate.getMonth();
            const year = currentDate.getFullYear();
            
            if (!months.some(m => m.month === month && m.year === year)) {
                months.push({ month, year });
            }
            
            currentDate.setDate(currentDate.getDate() + 1);
        }
        
        // Generate preview for each month
        months.forEach(({ month, year }) => {
            const monthContainer = document.createElement('div');
            monthContainer.className = 'print-month-container';
            
            // Month title
            const monthTitle = document.createElement('h3');
            const monthName = new Date(year, month, 1).toLocaleString('en-US', { month: 'long' });
            monthTitle.textContent = `${monthName} ${year}`;
            monthContainer.appendChild(monthTitle);
            
            // Create calendar grid
            const calendarGrid = document.createElement('div');
            calendarGrid.className = 'print-calendar-grid';
            
            // Add weekday headers
            const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            weekdays.forEach(day => {
                const weekdayCell = document.createElement('div');
                weekdayCell.className = 'print-weekday';
                weekdayCell.textContent = day;
                calendarGrid.appendChild(weekdayCell);
            });
            
            // Get first day of the month
            const firstDay = new Date(year, month, 1);
            const lastDay = new Date(year, month + 1, 0);
            
            // Get the day of the week of the first day (0-6, where 0 is Sunday)
            const firstDayIndex = firstDay.getDay();
            
            // Previous month days
            const prevMonthLastDay = new Date(year, month, 0).getDate();
            for (let i = firstDayIndex - 1; i >= 0; i--) {
                const dayCell = document.createElement('div');
                dayCell.className = 'print-day print-other-month';
                dayCell.textContent = prevMonthLastDay - i;
                calendarGrid.appendChild(dayCell);
            }
            
            // Current month days
            for (let i = 1; i <= lastDay.getDate(); i++) {
                const dayCell = document.createElement('div');
                dayCell.className = 'print-day';
                
                // Day number
                const dayNumber = document.createElement('div');
                dayNumber.className = 'print-day-number';
                dayNumber.textContent = i;
                dayCell.appendChild(dayNumber);
                
                // Check for events on this day
                const dayEvents = events.filter(event => {
                    const eventDate = new Date(event.date);
                    return eventDate.getFullYear() === year && 
                           eventDate.getMonth() === month && 
                           eventDate.getDate() === i;
                });
                
                // Add events to day cell
                if (dayEvents.length > 0) {
                    const eventsContainer = document.createElement('div');
                    eventsContainer.className = 'print-day-events';
                    
                    dayEvents.forEach((event, index) => {
                        if (index < 3 || includeDetails) {
                            const eventItem = document.createElement('div');
                            eventItem.className = 'print-event-item';
                            
                            let eventContent = `
                                <div class="print-event-time">${event.startTime} - ${event.endTime}</div>
                                <div class="print-event-title">${event.title}</div>
                            `;
                            
                            if (includeLocation && event.location) {
                                eventContent += `<div class="print-event-location">${event.location}</div>`;
                            }
                            
                            if (includeDescription && event.description) {
                                eventContent += `<div class="print-event-description">${event.description}</div>`;
                            }
                            
                            eventItem.innerHTML = eventContent;
                            eventsContainer.appendChild(eventItem);
                        }
                    });
                    
                    // If there are more events than shown
                    if (dayEvents.length > 3 && !includeDetails) {
                        const moreEvents = document.createElement('div');
                        moreEvents.className = 'print-more-events';
                        moreEvents.textContent = `+ ${dayEvents.length - 3} more`;
                        eventsContainer.appendChild(moreEvents);
                    }
                    
                    dayCell.appendChild(eventsContainer);
                    dayCell.classList.add('print-has-events');
                }
                
                calendarGrid.appendChild(dayCell);
            }
            
            // Next month days
            let nextMonthDay = 1;
            for (let i = firstDayIndex + lastDay.getDate(); i < 42; i++) {
                const dayCell = document.createElement('div');
                dayCell.className = 'print-day print-other-month';
                dayCell.textContent = nextMonthDay++;
                calendarGrid.appendChild(dayCell);
            }
            
            monthContainer.appendChild(calendarGrid);
            container.appendChild(monthContainer);
        });
    }
    
    function generateListViewPreview(container, events, includeDetails, includeLocation, includeDescription) {
        if (events.length === 0) {
            const noEvents = document.createElement('p');
            noEvents.textContent = 'No events found for the selected date range.';
            container.appendChild(noEvents);
            return;
        }
        
        // Group events by date
        const eventsByDate = {};
        
        events.forEach(event => {
            const eventDate = new Date(event.date);
            const dateKey = formatDateForDisplay(eventDate);
            
            if (!eventsByDate[dateKey]) {
                eventsByDate[dateKey] = [];
            }
            
            eventsByDate[dateKey].push(event);
        });
        
        // Create list view
        Object.keys(eventsByDate).forEach(dateKey => {
            const dateContainer = document.createElement('div');
            dateContainer.className = 'print-date-container';
            
            // Date heading
            const dateHeading = document.createElement('h4');
            dateHeading.className = 'print-date-heading';
            dateHeading.textContent = dateKey;
            dateContainer.appendChild(dateHeading);
            
            // Event list for this date
            const eventsList = document.createElement('div');
            eventsList.className = 'print-events-list';
            
            eventsByDate[dateKey].forEach(event => {
                const eventItem = document.createElement('div');
                eventItem.className = 'print-event-list-item';
                
                let eventContent = `
                    <div class="print-event-time">${event.startTime} - ${event.endTime}</div>
                    <div class="print-event-title">${event.title}</div>
                `;
                
                if (includeLocation && event.location) {
                    eventContent += `<div class="print-event-location">${event.location}</div>`;
                }
                
                if (includeDescription && event.description) {
                    eventContent += `<div class="print-event-description">${event.description}</div>`;
                }
                
                eventItem.innerHTML = eventContent;
                eventsList.appendChild(eventItem);
            });
            
            dateContainer.appendChild(eventsList);
            container.appendChild(dateContainer);
        });
    }
    
    function generateYearViewPreview(container, year, events) {
        const yearContainer = document.createElement('div');
        yearContainer.className = 'print-year-container';
        
        // Year title
        const yearTitle = document.createElement('h3');
        yearTitle.textContent = year;
        yearContainer.appendChild(yearTitle);
        
        // Create month grid
        const monthsGrid = document.createElement('div');
        monthsGrid.className = 'print-months-grid';
        
        // Generate mini calendar for each month
        for (let month = 0; month < 12; month++) {
            const monthContainer = document.createElement('div');
            monthContainer.className = 'print-month-mini';
            
            // Month name
            const monthName = document.createElement('div');
            monthName.className = 'print-month-name';
            monthName.textContent = new Date(year, month, 1).toLocaleString('en-US', { month: 'short' });
            monthContainer.appendChild(monthName);
            
            // Create mini calendar
            const miniCalendar = document.createElement('div');
            miniCalendar.className = 'print-mini-calendar';
            
            // Add weekday headers
            const weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
            weekdays.forEach(day => {
                const weekdayCell = document.createElement('div');
                weekdayCell.className = 'print-mini-weekday';
                weekdayCell.textContent = day;
                miniCalendar.appendChild(weekdayCell);
            });
            
            // Get first day of the month
            const firstDay = new Date(year, month, 1);
            const lastDay = new Date(year, month + 1, 0);
            
            // Get the day of the week of the first day (0-6, where 0 is Sunday)
            const firstDayIndex = firstDay.getDay();
            
            // Previous month days
            for (let i = 0; i < firstDayIndex; i++) {
                const dayCell = document.createElement('div');
                dayCell.className = 'print-mini-day print-mini-other-month';
                miniCalendar.appendChild(dayCell);
            }
            
            // Current month days
            for (let i = 1; i <= lastDay.getDate(); i++) {
                const dayCell = document.createElement('div');
                dayCell.className = 'print-mini-day';
                dayCell.textContent = i;
                
                // Check for events on this day
                const hasEvents = events.some(event => {
                    const eventDate = new Date(event.date);
                    return eventDate.getFullYear() === year && 
                           eventDate.getMonth() === month && 
                           eventDate.getDate() === i;
                });
                
                if (hasEvents) {
                    dayCell.classList.add('print-mini-has-events');
                }
                
                miniCalendar.appendChild(dayCell);
            }
            
            monthContainer.appendChild(miniCalendar);
            monthsGrid.appendChild(monthContainer);
        }
        
        yearContainer.appendChild(monthsGrid);
        container.appendChild(yearContainer);
    }
    
    // Format utilities
    function formatDateForInput(date) {
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    }
    
    function formatDateForDisplay(date) {
        return date.toLocaleDateString('en-US', { 
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
    }
    
    // iCal Integration
    // Add iCal export and import functionality
    const iCalContainer = document.createElement('div');
    iCalContainer.className = 'ical-container';
    iCalContainer.innerHTML = `
        <div class="ical-buttons">
            <button class="ical-export-btn">
                <i class="fas fa-calendar-alt"></i> Export to iCal
            </button>
            <button class="ical-import-btn">
                <i class="fas fa-calendar-plus"></i> Import from iCal
            </button>
            <input type="file" id="ical-import-file" accept=".ics" style="display: none;">
        </div>
    `;
    
    // Add after export/import buttons
    document.querySelector('.export-import-container').appendChild(iCalContainer);
    
    // Event listeners for iCal functionality
    document.querySelector('.ical-export-btn').addEventListener('click', function() {
        exportToICal();
    });
    
    document.querySelector('.ical-import-btn').addEventListener('click', function() {
        document.getElementById('ical-import-file').click();
    });
    
    document.getElementById('ical-import-file').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = function(e) {
            importFromICal(e.target.result);
        };
        reader.readAsText(file);
    });
    
    function exportToICal() {
        // Get events from localStorage
        const events = JSON.parse(localStorage.getItem('calendarEvents') || '[]');
        
        if (events.length === 0) {
            alert('No events to export.');
            return;
        }
        
        // Generate iCal content
        let iCalContent = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//ModernSite//Calendar 1.0//EN',
            'CALSCALE:GREGORIAN',
            'METHOD:PUBLISH'
        ];
        
        events.forEach(event => {
            const eventDate = new Date(event.date);
            const startDateTime = formatICalDateTime(eventDate, event.startTime);
            const endDateTime = formatICalDateTime(eventDate, event.endTime);
            
            // Convert description to iCal format (replace newlines with \\n)
            const description = event.description.replace(/\n/g, '\\n');
            
            iCalContent = iCalContent.concat([
                'BEGIN:VEVENT',
                `UID:${event.id}@modernsite.com`,
                `DTSTAMP:${formatICalDateTime(new Date())}`,
                `DTSTART:${startDateTime}`,
                `DTEND:${endDateTime}`,
                `SUMMARY:${event.title}`,
                `DESCRIPTION:${description}`,
                `LOCATION:${event.location}`,
                'END:VEVENT'
            ]);
        });
        
        iCalContent.push('END:VCALENDAR');
        
        // Create a blob and download
        const blob = new Blob([iCalContent.join('\r\n')], { type: 'text/calendar' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `calendar_events_${new Date().toISOString().split('T')[0]}.ics`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }
    
    function importFromICal(icalContent) {
        // Simple parser for iCal files
        try {
            const lines = icalContent.split(/\r\n|\n|\r/);
            let events = [];
            let currentEvent = null;
            
            for (let i = 0; i < lines.length; i++) {
                const line = lines[i];
                
                if (line === 'BEGIN:VEVENT') {
                    currentEvent = {};
                } else if (line === 'END:VEVENT') {
                    if (currentEvent && currentEvent.startDate && currentEvent.summary) {
                        events.push({
                            id: Date.now() + Math.floor(Math.random() * 1000),
                            title: currentEvent.summary,
                            description: currentEvent.description || '',
                            date: currentEvent.startDate,
                            startTime: formatTimeFromDate(currentEvent.startDate),
                            endTime: formatTimeFromDate(currentEvent.endDate || currentEvent.startDate),
                            location: currentEvent.location || '',
                            category: 'other',
                            registrationLink: null
                        });
                    }
                    currentEvent = null;
                } else if (currentEvent) {
                    // Process event properties
                    const [key, value] = line.split(':');
                    
                    switch (key) {
                        case 'SUMMARY':
                            currentEvent.summary = value;
                            break;
                        case 'DESCRIPTION':
                            currentEvent.description = value.replace(/\\n/g, '\n');
                            break;
                        case 'LOCATION':
                            currentEvent.location = value;
                            break;
                        case 'DTSTART':
                            currentEvent.startDate = parseICalDateTime(value);
                            break;
                        case 'DTEND':
                            currentEvent.endDate = parseICalDateTime(value);
                            break;
                    }
                }
            }
            
            if (events.length === 0) {
                alert('No events found in the iCal file.');
                return;
            }
            
            // Confirm import
            if (confirm(`Import ${events.length} events from iCal?`)) {
                // Get existing events
                const existingEvents = JSON.parse(localStorage.getItem('calendarEvents') || '[]');
                
                // Merge events
                const mergedEvents = existingEvents.concat(events);
                
                // Save to localStorage
                localStorage.setItem('calendarEvents', JSON.stringify(mergedEvents));
                
                // Refresh the calendar
                location.reload();
            }
        } catch (error) {
            alert('Error importing iCal file: ' + error.message);
        }
    }
    
    function parseICalDateTime(datetime) {
        // Handle basic format: YYYYMMDDTHHMMSSZ
        if (datetime.includes('T')) {
            const [datePart, timePart] = datetime.split('T');
            
            const year = parseInt(datePart.substring(0, 4));
            const month = parseInt(datePart.substring(4, 6)) - 1; // 0-based month
            const day = parseInt(datePart.substring(6, 8));
            
            let hour = 0, minute = 0;
            
            if (timePart) {
                hour = parseInt(timePart.substring(0, 2));
                minute = parseInt(timePart.substring(2, 4));
            }
            
            return new Date(year, month, day, hour, minute);
        } else {
            // Just a date without time
            const year = parseInt(datetime.substring(0, 4));
            const month = parseInt(datetime.substring(4, 6)) - 1; // 0-based month
            const day = parseInt(datetime.substring(6, 8));
            
            return new Date(year, month, day);
        }
    }
    
    function formatICalDateTime(date, timeStr) {
        // Format: YYYYMMDDTHHMMSSZ
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        
        if (timeStr) {
            // Parse time string (format: "HH:MM AM/PM")
            const [time, period] = timeStr.split(' ');
            let [hours, minutes] = time.split(':');
            
            hours = parseInt(hours);
            
            if (period === 'PM' && hours !== 12) {
                hours += 12;
            } else if (period === 'AM' && hours === 12) {
                hours = 0;
            }
            
            const hoursStr = String(hours).padStart(2, '0');
            
            return `${year}${month}${day}T${hoursStr}${minutes}00Z`;
        }
        
        // Just the date
        return `${year}${month}${day}T000000Z`;
    }
    
    function formatTimeFromDate(date) {
        // Format time from Date object to "H:MM AM/PM"
        const hours = date.getHours();
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const period = hours >= 12 ? 'PM' : 'AM';
        const hour12 = hours % 12 || 12;
        
        return `${hour12}:${minutes} ${period}`;
    }
document.addEventListener("DOMContentLoaded", ()=>{
  const sendBtn = document.getElementById("send-message-btn");
  if(sendBtn){
    sendBtn.addEventListener("click", ()=>{
      const id = document.getElementById("student-id").value.trim();
      const msg = document.getElementById("student-message").value.trim();
      if(!id || !msg){
        alert("⚠️ Please enter both Student ID and Message.");
        return;
      }
      alert(`✅ Message sent to student with ID: ${id}\n\nMessage: ${msg}`);
      // Later you can connect this to an API / database
    });
  }
});
document.addEventListener('DOMContentLoaded', () => {
  const sendExamBtn = document.getElementById('qa-send-exam');

  sendExamBtn.addEventListener('click', () => {
    // هنا تضع الكود اللي يرسل الامتحان فعلياً للطلاب
    // مثال: إظهار رسالة نجاح مؤقتة
    alert('The exam has been sent to all students!');
  });
});
    // Add additional styles for iCal integration
    const printStyles = document.createElement('style');
    printStyles.textContent = `
        .print-calendar-container {
            margin-top: 20px;
        }
        
        .print-calendar-btn, .ical-export-btn, .ical-import-btn {
            padding: 8px 15px;
            background-color: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.3);
            border-radius: 5px;
            color: var(--text-light);
            cursor: pointer;
            transition: background-color 0.3s;
            display: flex;
            align-items: center;
            margin: 0 5px;
        }
        
        .print-calendar-btn i, .ical-export-btn i, .ical-import-btn i {
            margin-right: 5px;
        }
        
        .print-calendar-btn:hover, .ical-export-btn:hover, .ical-import-btn:hover {
            background-color: rgba(255, 255, 255, 0.2);
        }
        
        .print-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        }
        
        .print-modal-content {
            background-color: var(--bg-dark);
            border-radius: 10px;
            width: 90%;
            max-width: 900px;
            max-height: 90vh;
            overflow-y: auto;
            color: var(--text-light);
        }
        
        .print-modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px 20px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .print-modal-close {
            background: none;
            border: none;
            color: var(--text-light);
            font-size: 24px;
            cursor: pointer;
        }
        
        .print-modal-body {
            padding: 20px;
        }
        
        .print-options {
            margin-bottom: 20px;
        }
        
        .print-date-range {
            display: flex;
            gap: 20px;
            margin: 15px 0;
        }
        
        .print-options-checkboxes {
            margin: 15px 0;
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
        }
        
        .print-preview {
            background-color: rgba(255, 255, 255, 0.05);
            border-radius: 8px;
            padding: 15px;
            margin: 20px 0;
            max-height: 50vh;
            overflow-y: auto;
        }
        
        .print-actions {
            display: flex;
            gap: 10px;
        }
        
        /* Print preview styles for month view */
        .print-month-container {
            margin-bottom: 30px;
        }
        
        .print-calendar-grid {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 2px;
            margin-top: 10px;
        }
        
        .print-weekday {
            text-align: center;
            font-weight: bold;
            padding: 5px;
            background-color: rgba(255, 255, 255, 0.1);
        }
        
        .print-day {
            min-height: 100px;
            padding: 5px;
            background-color: rgba(255, 255, 255, 0.05);
            border-radius: 5px;
            position: relative;
        }
        
        .print-other-month {
            opacity: 0.5;
        }
        
        .print-day-number {
            font-weight: bold;
            text-align: right;
            margin-bottom: 5px;
        }
        
        .print-day-events {
            font-size: 12px;
        }
        
        .print-event-item {
            background-color: rgba(33, 150, 243, 0.3);
            border-radius: 3px;
            padding: 3px 5px;
            margin-bottom: 3px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        
        .print-more-events {
            text-align: center;
            font-style: italic;
            font-size: 11px;
        }
        
        /* Print preview styles for list view */
        .print-date-container {
            margin-bottom: 20px;
        }
        
        .print-date-heading {
            background-color: rgba(255, 255, 255, 0.1);
            padding: 8px 10px;
            border-radius: 5px;
            margin-bottom: 10px;
        }
        
        .print-event-list-item {
            background-color: rgba(255, 255, 255, 0.05);
            padding: 10px;
            border-radius: 5px;
            margin-bottom: 10px;
        }
        
        .print-event-time {
            color: var(--primary-color);
            font-size: 12px;
        }
        
        .print-event-title {
            font-weight: bold;
            margin: 5px 0;
        }
        
        .print-event-location {
            font-size: 12px;
            margin-top: 5px;
        }
        
        .print-event-description {
            font-size: 12px;
            margin-top: 10px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            padding-top: 5px;
        }
        
        /* Print preview styles for year view */
        .print-year-container h3 {
            text-align: center;
            margin-bottom: 20px;
        }
        
        .print-months-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 15px;
        }
        
        .print-month-mini {
            background-color: rgba(255, 255, 255, 0.05);
            border-radius: 5px;
            padding: 10px;
        }
        
        .print-month-name {
            text-align: center;
            font-weight: bold;
            margin-bottom: 10px;
        }
        
        .print-mini-calendar {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 2px;
        }
        
        .print-mini-weekday {
            text-align: center;
            font-size: 10px;
            padding: 2px;
        }
        
        .print-mini-day {
            text-align: center;
            padding: 3px;
            font-size: 11px;
            background-color: rgba(255, 255, 255, 0.02);
            border-radius: 3px;
        }
        
        .print-mini-other-month {
            opacity: 0.3;
        }
        
        .print-mini-has-events {
            background-color: rgba(33, 150, 243, 0.3);
            font-weight: bold;
        }
        
        .ical-container {
            margin-left: 10px;
        }
        
        .ical-buttons {
            display: flex;
            gap: 10px;
        }
        
        @media print {
            body * {
                visibility: hidden;
            }
            
            .print-preview, .print-preview * {
                visibility: visible;
            }
            
            .print-preview {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                background: white;
                color: black;
                height: auto;
                overflow: visible;
            }
        }
        
        @media (max-width: 768px) {
            .print-date-range {
                flex-direction: column;
                gap: 10px;
            }
             .print-options-checkboxes {
                flex-direction: column;
                gap: 5px
                }
            
            .ical-buttons {
                flex-direction: column;
                gap: 5px;
            }
        }
    `;
    
    document.head.appendChild(printStyles);
    
    // Add Holiday Integration
    const holidayFeatures = document.createElement('div');
    holidayFeatures.className = 'holiday-features';
    holidayFeatures.innerHTML = `
        <h4>Calendar Settings</h4>
        <div class="calendar-settings">
            <div class="setting-group">
                <label>
                    <input type="checkbox" id="show-holidays" checked>
                    Show Public Holidays
                </label>
                <div class="holiday-region-selector">
                    <label for="holiday-region">Holiday Region:</label>
                    <select id="holiday-region">
                        <option value="us">United States</option>
                        <option value="uk">United Kingdom</option>
                        <option value="ca">Canada</option>
                        <option value="au">Australia</option>
                        <option value="global">Global</option>
                    </select>
                </div>
            </div>
            
            <div class="setting-group">
                <label>
                    <input type="checkbox" id="show-week-numbers">
                    Show Week Numbers
                </label>
            </div>
            
            <div class="setting-group">
                <label>
                    <input type="checkbox" id="first-day-monday">
                    Start Week on Monday
                </label>
            </div>
            
            <div class="setting-group">
                <label>
                    <input type="checkbox" id="show-lunar-dates">
                    Show Lunar Calendar Dates
                </label>
            </div>
            
            <div class="setting-group">
                <label for="calendar-theme">Calendar Theme:</label>
                <select id="calendar-theme">
                    <option value="default">Default</option>
                    <option value="dark">Dark</option>
                    <option value="light">Light</option>
                    <option value="colorful">Colorful</option>
                    <option value="minimalist">Minimalist</option>
                </select>
            </div>
        </div>
    `;
    
    // Add the holiday features container
    document.querySelector('.year-navigation').after(holidayFeatures);
    
    // Add styles for holiday features
    const holidayStyles = document.createElement('style');
    holidayStyles.textContent = `
        .holiday-features {
            margin: 20px 0;
            background-color: rgba(255, 255, 255, 0.05);
            padding: 15px;
            border-radius: 8px;
        }
        
        .calendar-settings {
            margin-top: 10px;
        }
        
        .setting-group {
            margin-bottom: 15px;
        }
        
        .holiday-region-selector {
            margin-top: 10px;
            margin-left: 20px;
        }
        
        .holiday-region-selector select, #calendar-theme {
            padding: 5px 10px;
            border-radius: 5px;
            background-color: rgba(255, 255, 255, 0.1);
            color: var(--text-light);
            border: 1px solid rgba(255, 255, 255, 0.3);
        }
        
        /* Holiday styling in calendar */
        .calendar-day.holiday {
            border: 2px solid #ff9800;
            position: relative;
        }
        
        .calendar-day.holiday::after {
            content: '★';
            position: absolute;
            top: 2px;
            right: 2px;
            font-size: 10px;
            color: #ff9800;
        }
        
        .holiday-tooltip {
            position: absolute;
            background-color: var(--bg-dark);
            border: 1px solid var(--primary-color);
            border-radius: 5px;
            padding: 5px 10px;
            font-size: 12px;
            z-index: 100;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.3s;
        }
        
        /* Week number styling */
        .calendar-grid.with-week-numbers {
            grid-template-columns: auto repeat(7, 1fr);
        }
        
        .week-number {
            text-align: center;
            padding: 10px 5px;
            background-color: rgba(255, 255, 255, 0.05);
            font-size: 12px;
            color: var(--primary-color);
        }
        
        /* Lunar date styling */
        .lunar-date {
            font-size: 9px;
            color: var(--accent-color);
            text-align: center;
            margin-top: 2px;
        }
        
        /* Theme variations */
        .calendar-theme-dark {
            --primary-color: #bb86fc;
            --secondary-color: #03dac6;
            --accent-color: #cf6679;
            --bg-dark: #121212;
            --overlay-dark: rgba(0, 0, 0, 0.7);
        }
        
        .calendar-theme-light {
            --primary-color: #1976d2;
            --secondary-color: #388e3c;
            --accent-color: #f57c00;
            --bg-dark: #f5f5f5;
            --text-light: #212121;
            --overlay-dark: rgba(255, 255, 255, 0.8);
        }
        
        .calendar-theme-colorful .calendar-day {
            transition: background-color 0.3s;
        }
        
        .calendar-theme-colorful .calendar-day:nth-child(7n+1) { background-color: rgba(255, 87, 34, 0.2); }
        .calendar-theme-colorful .calendar-day:nth-child(7n+2) { background-color: rgba(255, 193, 7, 0.2); }
        .calendar-theme-colorful .calendar-day:nth-child(7n+3) { background-color: rgba(76, 175, 80, 0.2); }
        .calendar-theme-colorful .calendar-day:nth-child(7n+4) { background-color: rgba(33, 150, 243, 0.2); }
        .calendar-theme-colorful .calendar-day:nth-child(7n+5) { background-color: rgba(63, 81, 181, 0.2); }
        .calendar-theme-colorful .calendar-day:nth-child(7n+6) { background-color: rgba(156, 39, 176, 0.2); }
        .calendar-theme-colorful .calendar-day:nth-child(7n) { background-color: rgba(233, 30, 99, 0.2); }
        
        .calendar-theme-minimalist {
            --primary-color: #757575;
            --secondary-color: #9e9e9e;
            --accent-color: #616161;
        }
        
        .calendar-theme-minimalist .calendar-grid {
            gap: 1px;
        }
        
        .calendar-theme-minimalist .calendar-day {
            border-radius: 0;
            background-color: transparent;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .calendar-theme-minimalist .calendar-weekday {
            background-color: transparent;
            border-bottom: 2px solid rgba(255, 255, 255, 0.2);
        }
    `;
    
    document.head.appendChild(holidayStyles);
    
    // Add event listeners for calendar settings
    document.getElementById('show-holidays').addEventListener('change', function() {
        const calendarContainer = document.getElementById('events-calendar');
        if (this.checked) {
            calendarContainer.classList.add('show-holidays');
        } else {
            calendarContainer.classList.remove('show-holidays');
        }
        
        // Save setting
        localStorage.setItem('showHolidays', this.checked);
        
        // Refresh calendar
        window.calendarInstance.renderCalendar();
    });
    
    document.getElementById('holiday-region').addEventListener('change', function() {
        // Save setting
        localStorage.setItem('holidayRegion', this.value);
        
        // Refresh calendar
        window.calendarInstance.renderCalendar();
    });
    
    document.getElementById('show-week-numbers').addEventListener('change', function() {
        const calendarGrid = document.querySelector('.calendar-grid');
        if (this.checked) {
            calendarGrid.classList.add('with-week-numbers');
        } else {
            calendarGrid.classList.remove('with-week-numbers');
        }
        
        // Save setting
        localStorage.setItem('showWeekNumbers', this.checked);
        
        // Refresh calendar
        window.calendarInstance.renderCalendar();
    });
    
    document.getElementById('first-day-monday').addEventListener('change', function() {
        // Save setting
        localStorage.setItem('firstDayMonday', this.checked);
        
        // Refresh calendar
        window.calendarInstance.renderCalendar();
    });
    
    document.getElementById('show-lunar-dates').addEventListener('change', function() {
        const calendarContainer = document.getElementById('events-calendar');
        if (this.checked) {
            calendarContainer.classList.add('show-lunar-dates');
        } else {
            calendarContainer.classList.remove('show-lunar-dates');
        }
        
        // Save setting
        localStorage.setItem('showLunarDates', this.checked);
        
        // Refresh calendar
        window.calendarInstance.renderCalendar();
    });
    
    document.getElementById('calendar-theme').addEventListener('change', function() {
        // Remove any existing theme classes
        const calendarContainer = document.getElementById('events-calendar');
        calendarContainer.classList.remove(
            'calendar-theme-default',
            'calendar-theme-dark',
            'calendar-theme-light',
            'calendar-theme-colorful',
            'calendar-theme-minimalist'
        );
        
        // Add the selected theme class
        calendarContainer.classList.add(`calendar-theme-${this.value}`);
        
        // Save setting
        localStorage.setItem('calendarTheme', this.value);
    });
    
    // Load saved settings
    function loadCalendarSettings() {
        const showHolidays = localStorage.getItem('showHolidays') !== 'false';
        const holidayRegion = localStorage.getItem('holidayRegion') || 'us';
        const showWeekNumbers = localStorage.getItem('showWeekNumbers') === 'true';
        const firstDayMonday = localStorage.getItem('firstDayMonday') === 'true';
        const showLunarDates = localStorage.getItem('showLunarDates') === 'true';
        const calendarTheme = localStorage.getItem('calendarTheme') || 'default';
        
        // Apply settings
        document.getElementById('show-holidays').checked = showHolidays;
        document.getElementById('holiday-region').value = holidayRegion;
        document.getElementById('show-week-numbers').checked = showWeekNumbers;
        document.getElementById('first-day-monday').checked = firstDayMonday;
        document.getElementById('show-lunar-dates').checked = showLunarDates;
        document.getElementById('calendar-theme').value = calendarTheme;
        
        // Apply settings to calendar
        const calendarContainer = document.getElementById('events-calendar');
        const calendarGrid = document.querySelector('.calendar-grid');
        
        if (showHolidays) {
            calendarContainer.classList.add('show-holidays');
        }
        
        if (showWeekNumbers) {
            calendarGrid.classList.add('with-week-numbers');
        }
        
        if (showLunarDates) {
            calendarContainer.classList.add('show-lunar-dates');
        }
        
        // Apply theme
        calendarContainer.classList.add(`calendar-theme-${calendarTheme}`);
    }
    
    // Call load settings
    loadCalendarSettings();
    
    // Holiday data functions
    function getHolidays(year, region = 'us') {
        // This is a simplified version. In a real implementation, 
        // you'd use a more comprehensive API or database
        const holidays = {
            us: [
                { month: 0, day: 1, name: "New Year's Day" },
                { month: 0, variable: true, rule: "thirdMonday", name: "Martin Luther King Jr. Day" },
                { month: 1, variable: true, rule: "thirdMonday", name: "Presidents' Day" },
                { month: 4, variable: true, rule: "lastMonday", name: "Memorial Day" },
                { month: 5, day: 19, name: "Juneteenth" },
                { month: 6, day: 4, name: "Independence Day" },
                { month: 8, variable: true, rule: "firstMonday", name: "Labor Day" },
                { month: 9, variable: true, rule: "secondMonday", name: "Columbus Day" },
                { month: 10, day: 11, name: "Veterans Day" },
                { month: 10, variable: true, rule: "fourthThursday", name: "Thanksgiving Day" },
                { month: 11, day: 25, name: "Christmas Day" }
            ],
            uk: [
                { month: 0, day: 1, name: "New Year's Day" },
                { month: 2, variable: true, rule: "easter", offset: -2, name: "Good Friday" },
                { month: 2, variable: true, rule: "easter", offset: 1, name: "Easter Monday" },
                { month: 4, variable: true, rule: "firstMonday", name: "Early May Bank Holiday" },
                { month: 4, variable: true, rule: "lastMonday", name: "Spring Bank Holiday" },
                { month: 7, variable: true, rule: "lastMonday", name: "Summer Bank Holiday" },
                { month: 11, day: 25, name: "Christmas Day" },
                { month: 11, day: 26, name: "Boxing Day" }
            ],
            global: [
                { month: 0, day: 1, name: "New Year's Day" },
                { month: 2, variable: true, rule: "easter", offset: -2, name: "Good Friday" },
                { month: 2, variable: true, rule: "easter", name: "Easter Sunday" },
                { month: 4, day: 1, name: "International Workers' Day" },
                { month: 11, day: 25, name: "Christmas Day" },
                { month: 11, day: 31, name: "New Year's Eve" }
            ]
        };
        
        // Fall back to global if region not available
        const regionHolidays = holidays[region] || holidays.global;
        
        // Process the holidays for the specific year
        const processedHolidays = [];
        
        regionHolidays.forEach(holiday => {
            if (!holiday.variable) {
                // Fixed date holiday
                processedHolidays.push({
                    date: new Date(year, holiday.month, holiday.day),
                    name: holiday.name
                });
            } else {
                // Variable date holiday
                let holidayDate;
                
                switch (holiday.rule) {
                    case "firstMonday":
                        holidayDate = getNthDayOfMonth(year, holiday.month, 1, 1); // 1 = Monday
                        break;
                    case "secondMonday":
                        holidayDate = getNthDayOfMonth(year, holiday.month, 2, 1);
                        break;
                    case "thirdMonday":
                        holidayDate = getNthDayOfMonth(year, holiday.month, 3, 1);
                        break;
                    case "fourthMonday":
                        holidayDate = getNthDayOfMonth(year, holiday.month, 4, 1);
                        break;
                    case "lastMonday":
                        holidayDate = getLastDayOfMonth(year, holiday.month, 1);
                        break;
                    case "fourthThursday":
                        holidayDate = getNthDayOfMonth(year, holiday.month, 4, 4); // 4 = Thursday
                        break;
                    case "easter":
                        holidayDate = getEasterDate(year);
                        if (holiday.offset) {
                            holidayDate.setDate(holidayDate.getDate() + holiday.offset);
                        }
                        break;
                }
                
                if (holidayDate) {
                    processedHolidays.push({
                        date: holidayDate,
                        name: holiday.name
                    });
                }
            }
        });
        
        return processedHolidays;
    }
    
    function getNthDayOfMonth(year, month, n, dayOfWeek) {
        // Get the nth occurrence of a specific day of the week in a month
        // dayOfWeek: 0 = Sunday, 1 = Monday, etc.
        const date = new Date(year, month, 1);
        let count = 0;
        
        // Find the first occurrence
        while (date.getDay() !== dayOfWeek) {
            date.setDate(date.getDate() + 1);
        }
        
        // Find the nth occurrence
        date.setDate(date.getDate() + (n - 1) * 7);
        
        return date;
    }
    
    function getLastDayOfMonth(year, month, dayOfWeek) {
        // Get the last occurrence of a specific day of the week in a month
        const date = new Date(year, month + 1, 0); // Last day of the month
        
        // Go backwards until we find the right day of the week
        while (date.getDay() !== dayOfWeek) {
            date.setDate(date.getDate() - 1);
        }
        
        return date;
    }
    
    function getEasterDate(year) {
        // Calculate Easter Sunday date using the algorithm by Oudin (1940)
        const a = year % 19;
        const b = Math.floor(year / 100);
        const c = year % 100;
        const d = Math.floor(b / 4);
        const e = b % 4;
        const f = Math.floor((b + 8) / 25);
        const g = Math.floor((b - f + 1) / 3);
        const h = (19 * a + b - d - g + 15) % 30;
        const i = Math.floor(c / 4);
        const k = c % 4;
        const l = (32 + 2 * e + 2 * i - h - k) % 7;
        const m = Math.floor((a + 11 * h + 22 * l) / 451);
        const month = Math.floor((h + l - 7 * m + 114) / 31) - 1;
        const day = ((h + l - 7 * m + 114) % 31) + 1;
        
        return new Date(year, month, day);
    }
    
    // Function to calculate lunar calendar date
    function getLunarDate(date) {
        // This is a placeholder. In a real implementation, you would use a lunar calendar library
        // or API to calculate the accurate lunar date.
        // For demonstration purposes, we'll return a simple "Day X of Lunar Month Y" string
        
        // A very simplified lunar cycle approximation
        const lunarCycle = 29.53; // Average days in a lunar month
        
        // Calculate days since Jan 1, 2000 (a new moon date)
        const baseDate = new Date(2000, 0, 1);
        const timeDiff = date.getTime() - baseDate.getTime();
        const daysSinceBase = timeDiff / (1000 * 60 * 60 * 24);
        
        // Calculate lunar month and day
        const lunarMonthsSinceBase = daysSinceBase / lunarCycle;
        const currentLunarMonth = Math.floor(lunarMonthsSinceBase % 12) + 1;
        const dayInLunarMonth = Math.floor((lunarMonthsSinceBase % 1) * lunarCycle) + 1;
        
        return `${dayInLunarMonth}/${currentLunarMonth}`;
    }
    
    // Function to calculate week number
    function getWeekNumber(date) {
        // ISO 8601 week number calculation
        const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
        const dayNum = d.getUTCDay() || 7;
        d.setUTCDate(d.getUTCDate() + 4 - dayNum);
        const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
        return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    }
    
    // Extend the calendar class to handle holidays, week numbers and lunar dates
    class ExtendedEventCalendar extends EventCalendar {
        constructor(containerId) {
            super(containerId);
            this.holidays = [];
            this.loadHolidays();
        }
        
        loadHolidays() {
            const year = this.selectedDate.getFullYear();
            const region = localStorage.getItem('holidayRegion') || 'us';
            this.holidays = getHolidays(year, region);
        }
        
        renderCalendar() {
            // Load holidays for the selected year
            if (this.selectedDate.getFullYear() !== this.holidays.year) {
                this.loadHolidays();
                this.holidays.year = this.selectedDate.getFullYear();
            }
            
            // Call the parent renderCalendar method
            super.renderCalendar();
            
            // Add holiday indicators
            if (document.getElementById('show-holidays').checked) {
                this.addHolidayIndicators();
            }
            
            // Add week numbers if enabled
            if (document.getElementById('show-week-numbers').checked) {
                this.addWeekNumbers();
            }
            
            // Add lunar calendar dates if enabled
            if (document.getElementById('show-lunar-dates').checked) {
                this.addLunarDates();
            }
        }
        
        addHolidayIndicators() {
            const calendarDays = this.calendarGrid.querySelectorAll('.calendar-day:not(.other-month)');
            const month = this.selectedDate.getMonth();
            const year = this.selectedDate.getFullYear();
            
            calendarDays.forEach(dayElement => {
                const day = parseInt(dayElement.textContent);
                const date = new Date(year, month, day);
                
                // Check if this date is a holiday
                const holiday = this.holidays.find(h => 
                    h.date.getDate() === date.getDate() && 
                    h.date.getMonth() === date.getMonth() && 
                    h.date.getFullYear() === date.getFullYear()
                );
                
                if (holiday) {
                    dayElement.classList.add('holiday');
                    
                    // Add tooltip with holiday name
                    dayElement.setAttribute('title', holiday.name);
                    
                    // Add hover tooltip functionality
                    dayElement.addEventListener('mouseenter', function(e) {
                        const tooltip = document.createElement('div');
                        tooltip.className = 'holiday-tooltip';
                        tooltip.textContent = holiday.name;
                        document.body.appendChild(tooltip);
                        
                        const rect = dayElement.getBoundingClientRect();
                        tooltip.style.left = `${rect.left}px`;
                        tooltip.style.top = `${rect.bottom + 5}px`;
                        
                        setTimeout(() => {
                            tooltip.style.opacity = '1';
                        }, 10);
                        
                        dayElement.addEventListener('mouseleave', function() {
                            tooltip.style.opacity = '0';
                            setTimeout(() => {
                                document.body.removeChild(tooltip);
                            }, 300);
                        }, { once: true });
                    });
                }
            });
        }
        
        addWeekNumbers() {
            const calendarGrid = this.calendarGrid;
            const weekdayElements = calendarGrid.querySelectorAll('.calendar-weekday');
            
            // Add week number header
            const weekNumberHeader = document.createElement('div');
            weekNumberHeader.className = 'calendar-weekday';
            weekNumberHeader.textContent = 'Week';
            calendarGrid.insertBefore(weekNumberHeader, weekdayElements[0]);
            
            // Get all rows of days (7 days per row)
            const days = calendarGrid.querySelectorAll('.calendar-day');
            let currentRow = [];
            let weekNumbers = [];
            
            days.forEach((day, index) => {
                currentRow.push(day);
                
                if ((index + 1) % 7 === 0) {
                    // Find the first non-other-month day in the row
                    const firstRealDay = currentRow.find(d => !d.classList.contains('other-month'));
                    
                    if (firstRealDay) {
                        const day = parseInt(firstRealDay.textContent);
                        const month = this.selectedDate.getMonth();
                        const year = this.selectedDate.getFullYear();
                        const date = new Date(year, month, day);
                        
                        // Calculate week number
                        const weekNumber = getWeekNumber(date);
                        weekNumbers.push(weekNumber);
                    } else {
                        weekNumbers.push('');
                    }
                    
                    currentRow = [];
                }
            });
            
            // Insert week numbers
            weekNumbers.forEach((weekNumber, rowIndex) => {
                const weekElement = document.createElement('div');
                weekElement.className = 'week-number';
                weekElement.textContent = weekNumber;
                
                const firstDayOfRow = days[rowIndex * 7];
                calendarGrid.insertBefore(weekElement, firstDayOfRow);
            });
        }
        
        addLunarDates() {
            const calendarDays = this.calendarGrid.querySelectorAll('.calendar-day:not(.other-month)');
            const month = this.selectedDate.getMonth();
            const year = this.selectedDate.getFullYear();
            
            calendarDays.forEach(dayElement => {
                const day = parseInt(dayElement.textContent);
                const date = new Date(year, month, day);
                
                // Calculate lunar date
                const lunarDate = getLunarDate(date);
                
                // Add lunar date element
                const lunarElement = document.createElement('div');
                lunarElement.className = 'lunar-date';
                lunarElement.textContent = lunarDate;
                dayElement.appendChild(lunarElement);
            });
        }
    }
    document.addEventListener('DOMContentLoaded', function() {
        // Your calendar initialization code here
        const calendar = new ExtendedEventCalendar('events-calendar');
        window.calendarInstance = calendar;
    });
    document.addEventListener('DOMContentLoaded', function() {
        const prevMonthBtn = document.getElementById('prev-month');
        const nextMonthBtn = document.getElementById('next-month');
        
        if (prevMonthBtn) {
            prevMonthBtn.addEventListener('click', function() {
                window.calendarInstance.selectedDate.setMonth(window.calendarInstance.selectedDate.getMonth() - 1);
                window.calendarInstance.renderCalendar();
            });
        }
        
        if (nextMonthBtn) {
            nextMonthBtn.addEventListener('click', function() {
                window.calendarInstance.selectedDate.setMonth(window.calendarInstance.selectedDate.getMonth() + 1);
                window.calendarInstance.renderCalendar();
            });
        }
    });
    // Initialize the extended calendar
    const extendedCalendar = new ExtendedEventCalendar('events-calendar');
    window.calendarInstance = extendedCalendar;
});
    // The solution is to remove the duplicate event listeners at the end of the file
// and ensure the original ones in the EventCalendar class are working properly.

// Original event listeners in the EventCalendar class should be like this:
class EventCalendar {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.calendarGrid = this.container.querySelector('.calendar-grid');
        this.calendarMonth = this.container.querySelector('.calendar-month');
        this.prevMonthBtn = this.container.querySelector('#prev-month');
        this.nextMonthBtn = this.container.querySelector('#next-month');
        this.eventsList = this.container.querySelector('.events-list');
        
        this.currentDate = new Date();
        this.selectedDate = new Date();
        this.events = this.loadEvents();
        
        this.init();
    }
    
    init() {
        // Initialize calendar
        this.renderCalendar();
        
        // Add event listeners
        this.prevMonthBtn.addEventListener('click', () => {
            this.selectedDate.setMonth(this.selectedDate.getMonth() - 1);
            this.renderCalendar();
        });
        
        this.nextMonthBtn.addEventListener('click', () => {
            this.selectedDate.setMonth(this.selectedDate.getMonth() + 1);
            this.renderCalendar();
        });
        
        // Rest of initialization code...
    }
    
    // Rest of the class methods...
}

// Remove the conflicting code at the end of the file that looks like this:
document.addEventListener('DOMContentLoaded', function() {
    const prevMonthBtn = document.getElementById('prev-month');
    const nextMonthBtn = document.getElementById('next-month');
    
    if (prevMonthBtn) {
        prevMonthBtn.addEventListener('click', function() {
            window.calendarInstance.selectedDate.setMonth(window.calendarInstance.selectedDate.getMonth() - 1);
            window.calendarInstance.renderCalendar();
        });
    }
    
    if (nextMonthBtn) {
        nextMonthBtn.addEventListener('click', function() {
            window.calendarInstance.selectedDate.setMonth(window.calendarInstance.selectedDate.getMonth() + 1);
            window.calendarInstance.renderCalendar();
        });
    }
});
    document.head.appendChild(additionalStyles);
});


/* ====== Teacher MindMap + Q&A + Students (inserted additions) ====== */

function isLoggedIn() { return true; }

/* -----------------------------
   MindMap (simple canvas editor)
   ----------------------------- */
/* -----------------------------
   Mind Map
   ----------------------------- */
(function initMindMap() {
  const canvas = document.getElementById('mindmap-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let shapes = JSON.parse(localStorage.getItem('mindmap_shapes') || '[]');
  let connections = JSON.parse(localStorage.getItem('mindmap_connections') || '[]');
  let selectedId = null;
  let dragOffset = { x: 0, y: 0 };
  let connectMode = false;
  let colorPicker = document.getElementById('mm-color');

  function uid() { return 's' + Date.now() + Math.floor(Math.random()*1000); }

  function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    connections.forEach(conn => {
      const a = shapes.find(s => s.id === conn.from);
      const b = shapes.find(s => s.id === conn.to);
      if (!a || !b) return;
      ctx.beginPath();
      ctx.moveTo(a.x + a.w/2, a.y + a.h/2);
      ctx.lineTo(b.x + b.w/2, b.y + b.h/2);
      ctx.strokeStyle = '#999';
      ctx.lineWidth = 3;
      ctx.stroke();
    });
    shapes.forEach(s => {
      ctx.save();
      ctx.translate(s.x, s.y);
      if (s.id === selectedId) { ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 12; }
      else ctx.shadowBlur = 0;
      ctx.fillStyle = s.color || '#2196f3';
      if (s.type === 'rect') {
        roundRect(ctx, 0, 0, s.w, s.h, 8);
        ctx.fill();
      } else if (s.type === 'circle') {
        ctx.beginPath();
        ctx.arc(s.w/2, s.h/2, Math.min(s.w,s.h)/2, 0, Math.PI*2);
        ctx.fill();
      }
      if (s.label) {
        ctx.fillStyle = '#fff';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(s.label, s.w/2, s.h/2);
      }
      ctx.restore();
    });
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function getShapeAt(x,y) {
    for (let i = shapes.length-1; i >= 0; i--) {
      const s = shapes[i];
      if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return s;
    }
    return null;
  }

  shapes = shapes.map(s => { s.x=+s.x; s.y=+s.y; s.w=+s.w; s.h=+s.h; return s; });
  let mouseDown = false;
  let startShapeForConnect = null;

  canvas.addEventListener('mousedown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);
    const hit = getShapeAt(x,y);
    if (connectMode) {
      if (hit) {
        if (!startShapeForConnect) {
          startShapeForConnect = hit;
          document.getElementById('mm-status').textContent = 'Select target shape...';
        } else if (startShapeForConnect.id !== hit.id) {
          connections.push({ from: startShapeForConnect.id, to: hit.id });
          startShapeForConnect = null;
          saveState();
          draw();
          document.getElementById('mm-status').textContent = '';
        }
      }
      return;
    }
    if (hit) { selectedId = hit.id; dragOffset.x = x - hit.x; dragOffset.y = y - hit.y; mouseDown = true; }
    else { selectedId = null; }
    draw();
  });

  canvas.addEventListener('mousemove', (e) => {
    if (!mouseDown) return;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvas.width / rect.width);
    const y = (e.clientY - rect.top) * (canvas.height / rect.height);
    const s = shapes.find(sh => sh.id === selectedId);
    if (s) { s.x = x - dragOffset.x; s.y = y - dragOffset.y; draw(); }
  });

  window.addEventListener('mouseup', () => { if (mouseDown) { mouseDown = false; saveState(); } });

  function addShape(type) {
    const w = type==='rect'?180:120; 
    const h = type==='rect'?90:120;
    const newS = { 
      id: uid(), 
      type, 
      x:60+Math.random()*500, 
      y:60+Math.random()*200, 
      w,h,
      color: colorPicker ? colorPicker.value : '#2196f3', 
      label: type==='rect'?'Square':'Circle' 
    };
    shapes.push(newS); 
    selectedId = newS.id; 
    saveState(); 
    draw();
  }

  function deleteSelected() {
    if (!selectedId) { alert('No selection'); return; }
    shapes = shapes.filter(s => s.id!==selectedId);
    connections = connections.filter(c => c.from!==selectedId && c.to!==selectedId);
    selectedId=null; saveState(); draw();
  }

  let history=[];
  function snapshot(){ history.push({shapes:JSON.parse(JSON.stringify(shapes)),connections:JSON.parse(JSON.stringify(connections))});
    if(history.length>20)history.shift(); }
  function undo(){ const h=history.pop(); if(!h)return; shapes=h.shapes;connections=h.connections;saveState();draw(); }
  function saveState(){ localStorage.setItem('mindmap_shapes',JSON.stringify(shapes)); localStorage.setItem('mindmap_connections',JSON.stringify(connections)); }
  function exportPNG(){ const dataURL=canvas.toDataURL('image/png'); const a=document.createElement('a'); a.href=dataURL; a.download='mindmap.png'; a.click(); }

  document.getElementById('mm-add-rect').addEventListener('click',()=>{snapshot();addShape('rect');});
  document.getElementById('mm-add-circle').addEventListener('click',()=>{snapshot();addShape('circle');});
  document.getElementById('mm-delete').addEventListener('click',()=>{snapshot();deleteSelected();});
  document.getElementById('mm-undo').addEventListener('click',()=>undo());
  document.getElementById('mm-save').addEventListener('click',()=>{saveState();alert('Saved');});
  document.getElementById('mm-export').addEventListener('click',()=>exportPNG());
  document.getElementById('mm-connect-toggle').addEventListener('click',function(){
    connectMode=!connectMode;
    this.textContent='Connect ('+(connectMode?'on':'off')+')';
    startShapeForConnect=null;
    document.getElementById('mm-status').textContent=connectMode?'Click a shape':' ';
  });

  if(colorPicker){
    colorPicker.addEventListener('input',function(){
      const s=shapes.find(sh=>sh.id===selectedId);
      if(s){s.color=this.value;saveState();draw();}
    });
  }

  draw();
})();

/* -----------------------------
   Q&A Manager
   ----------------------------- */
(function initQA(){
  const listEl=document.getElementById('qa-list');
  if(!listEl)return;
  let items=JSON.parse(localStorage.getItem('qa_items')||'[]');

  function render(){
    listEl.innerHTML='';
    if(items.length===0){
      listEl.innerHTML='<p>No Q&A yet</p>';
      return;
    }
    items.forEach((it,idx)=>{
      const div=document.createElement('div');
      div.style.padding='12px';
      div.style.background='rgba(255,255,255,0.03)';
      div.style.borderRadius='8px';
      div.innerHTML=`<strong>Q:</strong> ${it.q}<br><strong>A:</strong> ${it.a}<br>
        <button data-idx="${idx}" class="qa-download">Download</button> 
        <button data-idx="${idx}" class="qa-delete">Delete</button>`;
      listEl.appendChild(div);
    });
    listEl.querySelectorAll('.qa-delete').forEach(b=>b.onclick=function(){
      items.splice(+this.dataset.idx,1);
      save();
      render();
    });
    listEl.querySelectorAll('.qa-download').forEach(b=>b.onclick=function(){
      const it=items[+this.dataset.idx];
      const blob=new Blob([`<h2>Q: ${it.q}</h2><p>${it.a}</p>`],{type:'application/msword'});
      const a=document.createElement('a');
      a.href=URL.createObjectURL(blob);
      a.download='qa.doc';
      a.click();
    });
  }

  function save(){localStorage.setItem('qa_items',JSON.stringify(items));}

  document.getElementById('qa-add').onclick=function(){
    const q=document.getElementById('qa-question').value.trim();
    const a=document.getElementById('qa-answer').value.trim();
    if(!q||!a) return alert('Fill fields');
    items.push({q,a});
    save();
    render();
  };

  document.getElementById('qa-clear').onclick=function(){
    document.getElementById('qa-question').value='';
    document.getElementById('qa-answer').value='';
  };

  document.getElementById('qa-export-all').onclick=function(){
    const html=items.map((it,i)=>`<h2>Q${i+1}: ${it.q}</h2><p>${it.a}</p>`).join('<hr>');
    const blob=new Blob([html],{type:'application/msword'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='all_qas.doc';
    a.click();
  };

  render();
})();

/* -----------------------------
   Students
   ----------------------------- */
(function initStudents(){
  const tbody=document.querySelector('#students-table tbody'); 
  if(!tbody)return;
  let students=JSON.parse(localStorage.getItem('students_list')||'[]');

  function render(){
    tbody.innerHTML='';
    students.forEach((s,i)=>{
      const tr=document.createElement('tr');
      tr.innerHTML=`<td>${s.name}</td><td>${s.grade}</td>
        <td><button data-i="${i}" class="del">Del</button></td>`;
      tbody.appendChild(tr);
    });
    tbody.querySelectorAll('.del').forEach(b=>b.onclick=function(){
      students.splice(+this.dataset.i,1);
      save();
      render();
    });
  }

  function save(){localStorage.setItem('students_list',JSON.stringify(students));}

  document.getElementById('student-add').onclick=function(){
    const n=document.getElementById('student-name').value;
    const g=document.getElementById('student-grade').value;
    students.push({name:n,grade:g});
    save();
    render();
  };

  document.getElementById('students-export').onclick=function(){
    const {jsPDF}=window.jspdf;
    const doc=new jsPDF();
    doc.text('Students',20,20);
    students.forEach((s,i)=>{
      doc.text(`${s.name}: ${s.grade}`,20,40+i*20);
    });
    doc.save('students.pdf');
  };

  render();
})();

