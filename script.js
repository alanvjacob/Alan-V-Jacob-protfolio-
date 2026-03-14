document.addEventListener('DOMContentLoaded', () => {

    // ===== Scroll Reveal Animation =====
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.12,
        rootMargin: "0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ===== Navbar Scroll Effect =====
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ===== Mobile Navigation =====
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }

    // Close mobile nav on link click
    document.querySelectorAll('#nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });

    // ===== Smooth Scroll =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ===== Parallax Scrolling Effect =====
    const parallaxSections = document.querySelectorAll('.parallax-section');

    function updateParallax() {
        const scrollY = window.scrollY;

        parallaxSections.forEach(section => {
            const bg = section.querySelector('.parallax-bg');
            if (!bg) return;

            const speed = parseFloat(bg.dataset.speed) || 0.15;
            const rect = section.getBoundingClientRect();
            const offsetTop = rect.top + scrollY;
            const relativeScroll = scrollY - offsetTop;

            bg.style.transform = `translateY(${relativeScroll * speed}px)`;
        });

        // Also move floating shapes for extra depth
        document.querySelectorAll('.parallax-shape').forEach((shape, i) => {
            const speed = 0.02 + (i * 0.01);
            shape.style.transform = `translateY(${scrollY * speed}px)`;
        });
    }

    window.addEventListener('scroll', updateParallax, { passive: true });
    updateParallax();

    // ===== Floating Particles Background =====
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let animationId;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.3;
                this.speedY = (Math.random() - 0.5) * 0.3;
                this.opacity = Math.random() * 0.5 + 0.1;
                this.hue = Math.random() > 0.5 ? 160 : 240; // green or indigo
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${this.hue}, 70%, 60%, ${this.opacity})`;
                ctx.fill();
            }
        }

        // Create particles
        const particleCount = Math.min(60, Math.floor(window.innerWidth / 20));
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function drawConnections() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 150) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(0, 224, 176, ${0.08 * (1 - dist / 150)})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            drawConnections();
            animationId = requestAnimationFrame(animateParticles);
        }

        animateParticles();
    }

    // ===== Live GitHub Projects Fetching =====
    const GITHUB_USERNAME = 'alanvjacob';
    const GITHUB_API = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`;

    const langColors = {
        'Python': 'lang-python',
        'JavaScript': 'lang-javascript',
        'CSS': 'lang-css',
        'Java': 'lang-java',
        'Kotlin': 'lang-kotlin'
    };

    const projectDescriptions = {
        'Alan-V-Jacob-Personal-Protfolio-': 'Personal portfolio website showcasing skills, projects, and experience in software engineering.',
        'AP52-Advanced-Port-Scout': 'Advanced multi-threaded port scanning tool for network reconnaissance and security auditing.',
        'CVE-Mapper-Risk-Visualizer': 'Tool for mapping CVE vulnerabilities and visualizing risk levels across software systems.',
        'LogForge-Alert-Processor': 'Real-time log analysis and alert processing system for security operations centers.',
        'Loxs': 'Advanced security toolkit for penetration testing and vulnerability assessment.',
        'NetRecon-Lite-Tool': 'Lightweight network reconnaissance tool for quick infrastructure discovery and auditing.',
        'Py4Tools': 'Collection of Python-based security and automation utilities.',
        'Reconx-Tool': 'Comprehensive reconnaissance framework for information gathering and OSINT.',
        'Waifu-Voice-Assistant': 'AI-powered voice assistant with anime-themed personality and interactive 3D model.',
        '-Task-Organizer-App': 'Priority-driven task and project organizer with algorithmic priority assignment.',
        '-API-Traffic-Analyzer': 'Real-time API traffic monitoring and analysis tool for security insights.',
        '-IAC-Security-Scanner': 'Infrastructure as Code security scanner for Terraform and Kubernetes misconfigurations.',
        '-LLM-Red-Teaming-Fuzzer': 'LLM red teaming framework for testing AI models against OWASP Top 10 for LLM.',
        'Algorithmic-DoS-Analyzer': 'Static analysis tool for detecting algorithmic complexity DoS vulnerabilities.',
        'IoT-Vulnerability-Scanner': 'Automated scanner for identifying vulnerabilities in IoT devices and firmware.',
        'APi-Security-Fuzzer-': 'API security fuzzer that generates malicious payloads to test RESTful endpoints.',
        'Vulnerable-API': 'Intentionally vulnerable API for security testing and training purposes.',
        'ThreatMap-Pro': 'Interactive threat intelligence mapping and visualization dashboard.'
    };

    function cleanRepoName(name) {
        return name.replace(/^-+/, '').replace(/-+$/, '').replace(/-/g, ' ');
    }

    async function loadGitHubProjects() {
        const projectsGrid = document.getElementById('dynamic-projects-grid');
        if (!projectsGrid) return;

        try {
            const response = await fetch(GITHUB_API);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const repos = await response.json();

            // Update project count in About section
            const countEl = document.getElementById('project-count');
            if (countEl) countEl.textContent = `${repos.length}+`;

            projectsGrid.innerHTML = '';

            repos.forEach((repo, index) => {
                const displayName = cleanRepoName(repo.name);
                const description = repo.description || projectDescriptions[repo.name] || 'A software project built with passion and precision.';
                const language = repo.language || 'Code';
                const langClass = langColors[language] || 'lang-default';
                const delayClass = `delay-${(index % 4) + 1}`;

                const card = document.createElement('div');
                card.className = `project-card scroll-reveal ${delayClass}`;
                card.innerHTML = `
                    <div class="project-header">
                        <i class="fas fa-folder-open project-icon"></i>
                        <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="View ${displayName} on GitHub">
                            <i class="fas fa-external-link-alt"></i>
                        </a>
                    </div>
                    <h3>${displayName}</h3>
                    <p>${description}</p>
                    <div class="project-meta">
                        <span><span class="lang-dot ${langClass}"></span> ${language}</span>
                        ${repo.stargazers_count > 0 ? `<span><i class="fas fa-star"></i> ${repo.stargazers_count}</span>` : ''}
                        ${repo.forks_count > 0 ? `<span><i class="fas fa-code-branch"></i> ${repo.forks_count}</span>` : ''}
                    </div>
                `;

                projectsGrid.appendChild(card);
            });

            // Observe newly added cards for scroll reveal
            const newCards = projectsGrid.querySelectorAll('.scroll-reveal');
            newCards.forEach(el => revealObserver.observe(el));

        } catch (error) {
            console.error('Failed to load GitHub projects:', error);

            // Fallback: try loading from local repos.json
            try {
                const fallback = await fetch('repos.json');
                if (fallback.ok) {
                    const repos = await fallback.json();
                    projectsGrid.innerHTML = '';

                    repos.forEach((repo, index) => {
                        const displayName = cleanRepoName(repo.name);
                        const description = repo.description || projectDescriptions[repo.name] || 'A software project built with passion and precision.';
                        const language = repo.language || 'Code';
                        const langClass = langColors[language] || 'lang-default';
                        const delayClass = `delay-${(index % 4) + 1}`;

                        const card = document.createElement('div');
                        card.className = `project-card scroll-reveal ${delayClass}`;
                        card.innerHTML = `
                            <div class="project-header">
                                <i class="fas fa-folder-open project-icon"></i>
                                <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="project-link">
                                    <i class="fas fa-external-link-alt"></i>
                                </a>
                            </div>
                            <h3>${displayName}</h3>
                            <p>${description}</p>
                            <div class="project-meta">
                                <span><span class="lang-dot ${langClass}"></span> ${language}</span>
                            </div>
                        `;

                        projectsGrid.appendChild(card);
                    });

                    const newCards = projectsGrid.querySelectorAll('.scroll-reveal');
                    newCards.forEach(el => revealObserver.observe(el));
                } else {
                    throw new Error('Fallback also failed');
                }
            } catch (fallbackError) {
                projectsGrid.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 3rem;">Could not load projects. Please try again later.</p>';
            }
        }
    }

    loadGitHubProjects();
});
