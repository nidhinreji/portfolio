gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scroll (Lenis)
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Sync Lenis with ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    // 2. Custom Cursor
    const cursorInner = document.querySelector('.cursor-inner');
    const cursorOuter = document.querySelector('.cursor-outer');

    window.addEventListener('mousemove', (e) => {
        gsap.to(cursorInner, { x: e.clientX, y: e.clientY, duration: 0.1 });
        gsap.to(cursorOuter, { x: e.clientX, y: e.clientY, duration: 0.3 });
    });

    // 3. SplitText Reveal (using SplitType lib)
    const splitTypes = document.querySelectorAll('.split-text');
    splitTypes.forEach((char, i) => {
        const text = new SplitType(char, { types: 'chars,words' });

        gsap.from(text.chars, {
            scrollTrigger: {
                trigger: char,
                start: 'top 80%',
                end: 'top 20%',
                toggleActions: 'play none none reverse',
            },
            opacity: 0,
            y: 100,
            rotateX: -90,
            stagger: 0.02,
            duration: 1,
            ease: 'power4.out',
        });
    });

    // 4. Staggered Intro
    const staggeredElements = document.querySelectorAll('.staggered-reveal');
    if (staggeredElements.length > 0) {
        gsap.to(staggeredElements, {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        });
    }

    // 5. Magnetic Intensity
    const magnets = document.querySelectorAll('.magnetic');
    magnets.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const strength = el.getAttribute('data-strength') || 40;
            const x = (e.clientX - rect.left - rect.width / 2) / rect.width * strength;
            const y = (e.clientY - rect.top - rect.height / 2) / rect.height * strength;

            gsap.to(el, {
                x: x,
                y: y,
                duration: 0.6,
                ease: 'power2.out'
            });
        });

        el.addEventListener('mouseleave', () => {
            gsap.to(el, {
                x: 0,
                y: 0,
                duration: 0.6,
                ease: 'elastic.out(1, 0.3)'
            });
        });
    });

    // 6. Navigation Scroll Effect
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('main-nav');
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 7. Stat Counters
    const counters = document.querySelectorAll('.counter-val');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');

        ScrollTrigger.create({
            trigger: counter,
            start: 'top 90%',
            onEnter: () => {
                gsap.to(counter, {
                    innerText: target,
                    duration: 2,
                    snap: { innerText: 1 },
                    ease: 'power2.out'
                });
            }
        });
    });

    // 8. Constellation Particle Canvas
    const canvas = document.getElementById('constellation');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];

        function initCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 1.5 + 0.5;
                this.speedX = Math.random() * 0.5 - 0.25;
                this.speedY = Math.random() * 0.5 - 0.25;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }
            draw() {
                ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animateParticles);
        }

        initCanvas();
        for (let i = 0; i < 50; i++) particles.push(new Particle());
        animateParticles();
        window.addEventListener('resize', initCanvas);
    }

    // 9. Hover 3D Tilt for cards
    const cards = document.querySelectorAll('.glass');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
            const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

            gsap.to(card, {
                rotateY: x * 5,
                rotateX: -y * 5,
                duration: 0.5,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotateY: 0,
                rotateX: 0,
                duration: 0.5,
                ease: 'power2.out'
            });
        });
    });

    // 10. Contact Section Animations
    const contactHeadline = document.querySelectorAll('.contact-split');
    contactHeadline.forEach((el, i) => {
        const text = new SplitType(el, { types: 'chars' });
        gsap.from(text.chars, {
            scrollTrigger: {
                trigger: '.contact-headline-wrapper',
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 50,
            stagger: 0.03,
            duration: 1.5,
            ease: 'expo.out',
            delay: i * 0.1
        });
    });

    // Floating Headline animation
    gsap.to('.contact-headline-wrapper', {
        y: -15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut'
    });

    // Form reveal
    gsap.from('#contact .glass', {
        scrollTrigger: {
            trigger: '#contact',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        x: -40,
        duration: 1.2,
        ease: 'power4.out',
        stagger: 0.2
    });
});

/** 
 * DASHBOARD TRANSMISSION LOGIC
 */
function handleTransmission() {
    const form = document.getElementById('contact-form');
    const success = document.getElementById('form-success');
    const btnText = form.querySelector('button span');
    const originalText = btnText.innerText;
    
    btnText.innerText = "TRANSMITTING...";

    const formData = new FormData(form);

    fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
    })
    .then(async (response) => {
        let json = await response.json();
        if (response.status == 200) {
            // Animate Submit Button Out
            gsap.to(form, {
                opacity: 0,
                y: -50,
                duration: 0.8,
                ease: 'power4.inOut',
                onComplete: () => {
                    form.classList.add('hidden');
                    success.style.pointerEvents = 'auto';

                    // Animate Success In
                    gsap.to(success, {
                        opacity: 1,
                        duration: 1,
                        ease: 'power4.out'
                    });

                    // Reveal Success Text
                    const successText = new SplitType(success.querySelector('h4'), { types: 'chars' });
                    gsap.from(successText.chars, {
                        opacity: 0,
                        y: 20,
                        stagger: 0.05,
                        duration: 0.8,
                        ease: 'back.out'
                    });

                    // Pulse Success Icon
                    gsap.from(success.querySelector('div'), {
                        scale: 0,
                        rotate: -180,
                        duration: 1,
                        ease: 'elastic.out(1, 0.3)'
                    });

                    // Reset button text
                    btnText.innerText = originalText;
                }
            });
        } else {
            console.error(json);
            btnText.innerText = "FAILED. TRY AGAIN.";
            setTimeout(() => { btnText.innerText = originalText; }, 3000);
        }
    })
    .catch(error => {
        console.error(error);
        btnText.innerText = "FAILED. TRY AGAIN.";
        setTimeout(() => { btnText.innerText = originalText; }, 3000);
    });
}

function resetTransmission() {
    const form = document.getElementById('contact-form');
    const success = document.getElementById('form-success');

    gsap.to(success, {
        opacity: 0,
        duration: 0.5,
        ease: 'power4.in',
        onComplete: () => {
            form.classList.remove('hidden');
            form.reset();
            success.style.pointerEvents = 'none';

            gsap.to(form, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: 'power4.out'
            });
        }
    });
}
