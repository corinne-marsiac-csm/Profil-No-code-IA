// =====================================================================
// Effets de lecture et de défilement (proposition de design)
// - barre de progression de lecture sous le menu
// - menu plus dense dès qu'on fait défiler
// - apparition progressive des titres et des cartes (élément par élément)
// - le cycle projet de l'accueil tourne doucement avec le défilement
// - les chiffres de « Impact chiffré » se comptent à leur apparition
// Tout est désactivé si la personne a demandé à réduire les animations.
// =====================================================================
(function () {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;

    // --- Barre de progression et menu dense (utiles même sans animation) ---
    const bar = document.createElement('div');
    bar.className = 'reading-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    const nav = document.querySelector('body > nav');

    // --- Cycle de l'accueil ---
    let wheel = null;
    document.querySelectorAll('#accueil svg g').forEach(function (g) {
        const p = g.querySelector(':scope > path');
        if (!wheel && p && /url\(#grad/.test(p.getAttribute('stroke') || '')) wheel = g;
    });

    let ticking = false;
    function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
            const max = root.scrollHeight - root.clientHeight;
            const y = window.scrollY;
            bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
            if (nav) nav.classList.toggle('is-scrolled', y > 24);
            if (wheel && !reduce) wheel.setAttribute('transform', 'rotate(' + Math.min(y * 0.06, 40).toFixed(2) + ' 200 200)');
            ticking = false;
        });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    if (reduce || !('IntersectionObserver' in window)) return;

    // --- Apparitions élément par élément ---
    // Les sections n'apparaissent plus en bloc (trop hautes sur mobile) : ce sont leurs titres et cartes.
    root.classList.add('js-reveal');
    const targets = document.querySelectorAll([
        'main section > h2',
        'main section > div > p',
        'main .bg-ink-800\\/50',
        'main #decouvrir a',
        'main .parcours-card',
        'main .impact-trigger'
    ].join(','));
    const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
            if (!e.isIntersecting) return;
            e.target.classList.add('is-in');
            io.unobserve(e.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) {
        // léger décalage entre éléments voisins, plafonné
        const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
        el.style.setProperty('--reveal-delay', Math.min(sib, 5) * 70 + 'ms');
        el.classList.add('reveal');
        io.observe(el);
    });

    // --- Chiffres comptés à l'apparition ---
    document.querySelectorAll('main .impact-trigger > p:first-child').forEach(function (p) {
        const m = p.textContent.trim().match(/^([^0-9]*)([0-9]+)(.*)$/);
        if (!m) return;
        const prefix = m[1], target = parseInt(m[2], 10), suffix = m[3];
        const final = p.textContent;
        p.textContent = prefix + '0' + suffix;
        const obs = new IntersectionObserver(function (entries) {
            if (!entries[0].isIntersecting) return;
            obs.disconnect();
            const t0 = performance.now(), dur = 1100;
            (function step(now) {
                const k = Math.min(1, (now - t0) / dur);
                const eased = 1 - Math.pow(1 - k, 3);
                p.textContent = k < 1 ? prefix + Math.round(target * eased) + suffix : final;
                if (k < 1) requestAnimationFrame(step);
            })(t0);
        }, { threshold: 0.5 });
        obs.observe(p);
    });
})();
