(() => {
    /* ------------------ Shared Intersection Observer ------------------ */
    const io = 'IntersectionObserver' in window
        ? new IntersectionObserver(handleIntersect, { threshold: 0.25 })
        : null;

    function handleIntersect(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const el = entry.target;

            if (el.matches('.reveal, .reveal-item')) {
                el.classList.add('is-visible');
            }

            if (el.matches('[data-count]')) {
                animateCount(el);
            }

            observer.unobserve(el);
        });
    }

    function observe(el) {
        if (io) io.observe(el);
        else fallbackReveal(el);
    }

    function fallbackReveal(el) {
        if (el.matches('.reveal, .reveal-item')) {
            el.classList.add('is-visible');
        }
        if (el.matches('[data-count]')) {
            animateCount(el);
        }
    }

    /* ------------------ Reveal + Counter Setup ------------------ */
    document
        .querySelectorAll('.reveal, .reveal-item, [data-count]')
        .forEach(observe);

    /* ------------------ Counter Animation ------------------ */
    function animateCount(el) {
        const target = +el.dataset.count || 0;
        const suffix = el.dataset.suffix || '';
        const duration = 1200;
        const startTime = performance.now();

        function update(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            el.textContent = `${Math.floor(progress * target)}${suffix}`;
            if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
    }

    /* ------------------ Carousel ------------------ */
    const carousel = document.querySelector('[data-carousel]');
    if (!carousel) return;

    const items = carousel.querySelectorAll('.carousel-item');
    if (items.length <= 1) return; // no need to run

    const dots = document.querySelectorAll('[data-carousel-dots] .carousel-dot');
    let index = 0;
    let timerId;

    function show(next) {
        items.forEach((item, i) =>
            item.classList.toggle('active', i === next)
        );
        dots.forEach((dot, i) =>
            dot.classList.toggle('active', i === next)
        );
        index = next;
    }

    function nextSlide() {
        show((index + 1) % items.length);
    }

    function startAuto() {
        timerId = setInterval(nextSlide, 4200);
    }

    function resetAuto() {
        clearInterval(timerId);
        startAuto();
    }

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            show(i);
            resetAuto();
        });
    });

    show(0);
    startAuto();
})();
