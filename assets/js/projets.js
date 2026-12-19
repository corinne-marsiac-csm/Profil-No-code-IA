// Page Projets : carrousel de projets ; un clic sur un encart affiche son détail en dessous.
// Ajouter un projet : un <li> avec un bouton .projet-card (data-projet="id") et un bloc
// <div class="projet-detail" id="detail-id"> en dessous. Les flèches apparaissent seulement si besoin.
// Sans JavaScript, les détails restent visibles.
(function () {
    const track = document.getElementById('projets-track');
    if (!track) return;
    const cards = [...document.querySelectorAll('.projet-card')];
    const details = [...document.querySelectorAll('.projet-detail')];
    const arrows = document.getElementById('projets-fleches');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = calm ? 'auto' : 'smooth';

    function show(id, scroll) {
        cards.forEach(c => c.setAttribute('aria-expanded', String(c.dataset.projet === id)));
        details.forEach(d => { d.hidden = d.id !== 'detail-' + id; });
        const open = id && document.getElementById('detail-' + id);
        if (open && scroll) open.scrollIntoView({ behavior, block: 'start' });
    }
    cards.forEach(c => c.addEventListener('click', () => {
        const opening = c.getAttribute('aria-expanded') !== 'true';
        show(opening ? c.dataset.projet : null, opening);
    }));

    const refresh = () => {
        const max = track.scrollWidth - track.clientWidth;
        arrows.hidden = max < 8;
        arrows.querySelector('[data-sens="-1"]').disabled = track.scrollLeft < 8;
        arrows.querySelector('[data-sens="1"]').disabled = track.scrollLeft > max - 8;
    };
    arrows.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
        track.scrollBy({ left: Number(b.dataset.sens) * track.clientWidth * 0.8, behavior });
    }));
    track.addEventListener('scroll', refresh, { passive: true });
    window.addEventListener('resize', refresh);

    const fromHash = () => cards.some(c => c.dataset.projet === location.hash.slice(1)) ? location.hash.slice(1) : null;
    show(fromHash(), !!fromHash());
    window.addEventListener('hashchange', () => fromHash() && show(fromHash(), true));
    refresh();
})();
