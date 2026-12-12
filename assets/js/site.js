// En-tête, pied de page, bouton FR/EN et animations communs à toutes les pages.
// Chaque page indique <body data-page="..." data-root="../"> (data-root vide pour l'accueil).
//
// Traduction : le texte français est dans le HTML ; la version anglaise est dans l'attribut
// data-en (contenu) ou data-en-aria / data-en-alt / data-en-href / data-en-title (attributs).
// Les traductions sont écrites à la main : pas de traduction automatique, pour garder
// les termes métier exacts (Customer Success, Onboarding, UAT, go-live, SLA, Churn...).
(function () {
    const COLIBRI = 'https://lh3.googleusercontent.com/d/1ZKwRL-c7yJCE-H8-ZbH1jt_RStqn-Svq';
    const CV = 'https://corinne-marsiac-csm.github.io/Profil-No-code-IA/assets/cv/CV_Corinne_MARSIAC_PRODUCT_BUILDER_NOCODE_IA.pdf';
    const LANG_KEY = 'cm-portfolio-lang';
    const body = document.body;
    const page = body.dataset.page || 'accueil';
    const root = body.dataset.root || '';
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const en = (s) => ` data-en="${esc(s)}"`;

    // ---------- Langue ----------
    function readLang() {
        const q = new URLSearchParams(location.search).get('lang');
        if (q === 'en' || q === 'fr') { try { localStorage.setItem(LANG_KEY, q); } catch (e) {} return q; }
        try { return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'fr'; } catch (e) { return 'fr'; }
    }
    let lang = readLang();
    window.siteLang = () => lang;

    const links = [
        { id: 'profil', href: 'qui-suis-je/index.html', fr: 'Profil', en: 'Profile' },
        { id: 'parcours', href: 'parcours/index.html', fr: 'Parcours', en: 'Career path' },
        { id: 'projet', href: 'projet/index.html', fr: 'Projet', en: 'Project' },
        { id: 'competences', href: 'competences/index.html', fr: 'Compétences', en: 'Skills' }
    ];
    const careTag = (cls) => `<span class="signature-care ${cls}" translate="no">Care</span>`;
    const brand = (size) => `
        <a href="${root}index.html" class="flex items-center gap-2 ${size} font-[900] tracking-tight min-w-0" aria-label="Corinne Marsiac - Accueil" data-en-aria="Corinne Marsiac - Home">
            <img src="${COLIBRI}" alt="" onerror="this.style.display='none'" class="w-8 h-8 sm:w-10 sm:h-10 object-contain shrink-0">
            <span class="flex flex-col leading-tight min-w-0">
                <span class="whitespace-nowrap"><span class="text-neutral-900">Corinne</span> <span class="brand-gradient">Marsiac</span></span>
                <span class="signature whitespace-nowrap text-[10px] sm:text-xs font-semibold text-neutral-500 tracking-normal"${en('Artificial Intelligence &amp; ' + careTag('signature-care--plain'))}>Intelligence Artificielle &amp; ${careTag('signature-care--plain')}</span>
            </span>
        </a>`;
    const langToggle = (extra = '') => `
        <button type="button" class="lang-toggle ${extra}" aria-label="Switch the site to English">
            <span data-l="fr" lang="fr">FR</span><span data-l="en" lang="en">EN</span>
        </button>`;

    const header = document.createElement('div');
    header.innerHTML = `
        <div id="scroll-progress"></div>
        <a href="#contenu" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[3000] focus:bg-white focus:px-4 focus:py-2 focus:rounded-full focus:shadow"${en('Skip to content')}>Aller au contenu</a>
        <nav id="site-nav" class="fixed top-0 w-full z-[100] transition-all duration-500 bg-transparent py-6">
            <div class="container mx-auto px-6 lg:px-12 flex items-center justify-between max-w-[1440px]">
                ${brand('text-base sm:text-xl md:text-2xl')}
                <div class="hidden lg:flex items-center gap-9">
                    ${links.map(l => `<a href="${root}${l.href}" class="nav-link ${page === l.id ? 'active' : ''}" ${page === l.id ? 'aria-current="page"' : ''}${en(l.en)}>${l.fr}</a>`).join('')}
                </div>
                <div class="flex items-center gap-2 sm:gap-3 shrink-0">
                    ${langToggle()}
                    <a href="${root}contact/index.html" class="hidden lg:inline-block btn-gradient-hover px-8 py-3 ${page === 'contact' ? 'bg-brand-gradient' : 'bg-black'} text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl transition-all duration-300 hover:scale-105">Contact</a>
                    <button id="menu-toggle" class="lg:hidden text-neutral-900 p-2 z-[110]" aria-label="Ouvrir le menu" data-en-aria="Open menu" aria-expanded="false">
                        <i data-lucide="menu" class="w-8 h-8"></i>
                    </button>
                </div>
            </div>
        </nav>
        <div id="mobile-menu" class="hidden fixed inset-0 bg-white z-[105] flex-col items-center justify-center gap-8 text-center">
            <button id="menu-close" class="absolute top-6 right-6 p-2" aria-label="Fermer le menu" data-en-aria="Close menu"><i data-lucide="x" class="w-8 h-8"></i></button>
            <a href="${root}index.html" class="text-2xl font-black uppercase tracking-widest ${page === 'accueil' ? 'brand-gradient' : ''}"${en('Home')}>Accueil</a>
            ${links.map(l => `<a href="${root}${l.href}" class="text-2xl font-black uppercase tracking-widest ${page === l.id ? 'brand-gradient' : ''}"${en(l.en)}>${l.fr}</a>`).join('')}
            <a href="${root}contact/index.html" class="mt-4 px-12 py-5 bg-brand-gradient text-white rounded-full font-black uppercase tracking-widest">Contact</a>
            ${langToggle('mt-2')}
        </div>`;
    body.prepend(...header.childNodes);

    const footer = document.createElement('footer');
    footer.className = 'py-16 bg-white border-t border-neutral-100 px-6';
    footer.innerHTML = `
        <div class="container mx-auto max-w-[1440px] flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <a href="${root}index.html" class="flex flex-col items-center lg:items-start gap-1.5" aria-label="Corinne Marsiac - Accueil" data-en-aria="Corinne Marsiac - Home">
                <span class="flex items-center gap-2 text-2xl font-[900] tracking-tight">
                    <img src="${COLIBRI}" alt="" onerror="this.style.display='none'" class="w-10 h-10 object-contain shrink-0">
                    <span class="whitespace-nowrap"><span class="text-neutral-900">Corinne</span> <span class="brand-gradient">Marsiac</span></span>
                </span>
                <span class="signature text-sm font-semibold text-neutral-500"${en('Artificial Intelligence &amp; <span class="signature-care" translate="no">Care</span>')}>Intelligence Artificielle &amp; <span class="signature-care" translate="no">Care</span></span>
            </a>
            <div class="flex flex-wrap justify-center gap-6 text-sm font-bold text-neutral-500">
                ${links.map(l => `<a href="${root}${l.href}" class="hover:text-blue-600 transition-colors"${en(l.en)}>${l.fr}</a>`).join('')}
                <a href="${root}contact/index.html" class="hover:text-blue-600 transition-colors">Contact</a>
                <a href="${CV}" target="_blank" rel="noopener" class="hover:text-blue-600 transition-colors"${en('Resume (PDF, in French)')}>CV (PDF)</a>
            </div>
            <p class="text-[11px] font-black uppercase tracking-widest text-neutral-400"${en('© 2026-2027 Corinne Marsiac · All rights reserved · Made with 🩷')}>© 2026-2027 Corinne Marsiac · Tous droits réservés · Réalisé avec 🩷</p>
        </div>`;
    body.append(footer);

    const top = document.createElement('a');
    top.href = '#';
    top.setAttribute('aria-label', 'Remonter en haut de la page');
    top.setAttribute('data-en-aria', 'Back to top');
    top.className = 'fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-brand-gradient text-white flex items-center justify-center shadow-lg shadow-indigo-500/40 hover:scale-110 transition-all opacity-0 pointer-events-none';
    top.innerHTML = '<i data-lucide="arrow-up" class="w-5 h-5"></i>';
    body.append(top);

    // ---------- Menu mobile ----------
    const menu = document.getElementById('mobile-menu');
    const toggle = document.getElementById('menu-toggle');
    const setMenu = (open) => {
        menu.classList.toggle('hidden', !open);
        menu.classList.toggle('flex', open);
        toggle.setAttribute('aria-expanded', String(open));
        body.classList.toggle('overflow-hidden', open);
    };
    toggle.addEventListener('click', () => setMenu(true));
    document.getElementById('menu-close').addEventListener('click', () => setMenu(false));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

    // ---------- Défilement ----------
    const nav = document.getElementById('site-nav');
    const bar = document.getElementById('scroll-progress');
    const onScroll = () => {
        const y = window.pageYOffset;
        const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
        const compact = y > 30;
        nav.classList.toggle('py-6', !compact);
        nav.classList.toggle('bg-transparent', !compact);
        ['py-4', 'bg-white/95', 'backdrop-blur-md', 'border-b', 'border-neutral-100', 'shadow-md'].forEach(c => nav.classList.toggle(c, compact));
        top.classList.toggle('opacity-0', !compact);
        top.classList.toggle('pointer-events-none', !compact);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ---------- Apparitions au défilement ----------
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('reveal-visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // ---------- Icônes ----------
    const icons = () => window.lucide && lucide.createIcons();

    // ---------- Application de la langue ----------
    const ATTRS = [['aria', 'aria-label'], ['alt', 'alt'], ['href', 'href'], ['title', 'title'], ['src', 'src']];
    const meta = (name) => document.querySelector(`meta[name="${name}"]`);
    const frTitle = document.title;
    const frDesc = meta('description') ? meta('description').content : '';

    function applyLang(l) {
        lang = l;
        document.documentElement.lang = l;
        document.querySelectorAll('[data-en]').forEach(el => {
            if (el.dataset.fr === undefined) el.dataset.fr = el.innerHTML;
            el.innerHTML = l === 'en' ? el.dataset.en : el.dataset.fr;
        });
        ATTRS.forEach(([k, attr]) => {
            document.querySelectorAll(`[data-en-${k}]`).forEach(el => {
                const store = 'fr' + k[0].toUpperCase() + k.slice(1);
                if (el.dataset[store] === undefined) el.dataset[store] = el.getAttribute(attr) || '';
                el.setAttribute(attr, l === 'en' ? el.getAttribute(`data-en-${k}`) : el.dataset[store]);
            });
        });
        document.title = l === 'en' && meta('title-en') ? meta('title-en').content : frTitle;
        if (meta('description')) meta('description').content = l === 'en' && meta('description-en') ? meta('description-en').content : frDesc;
        document.querySelectorAll('.lang-toggle').forEach(b => {
            b.setAttribute('aria-label', l === 'en' ? 'Passer le site en français' : 'Switch the site to English');
            b.querySelectorAll('[data-l]').forEach(s => s.classList.toggle('is-active', s.dataset.l === l));
        });
        protectTerms();
        window.dispatchEvent(new CustomEvent('langchange', { detail: l }));
        icons();
    }

    // Termes métier protégés de la traduction automatique du navigateur (Chrome, Edge...) :
    // ils restent tels quels quel que soit l'outil de traduction utilisé par le visiteur.
    const PROTECTED = [
        // Termes métier
        'Product Builder No-Code', 'No-Code Product Builder', 'Customer Success', 'Customer Care', 'Onboarding',
        // Outils, plateformes et projets (noms propres : jamais traduits, ex. Perplexity ≠ « perplexité »)
        'Salesforce', 'Agentforce', 'HubSpot', 'Zendesk', 'Intercom', 'Siebel', 'Jira', 'Confluence', 'Notion', 'Slack', 'Microsoft Office',
        'Google Workspace', 'Google Forms', 'Google AI', 'Miro', 'ChatGPT', 'Claude', 'Gemini', 'Copilot', 'Perplexity', 'Mistral Vibe', 'Mistral',
        'Lovable', 'Make', 'Airtable', 'Softr', 'Chatbase', 'Jotform', 'Figma', 'Webflow', 'Power BI', 'Canva', 'Adobe Express', 'Calendly',
        'Midjourney', 'DALL·E', 'Kling AI', 'ElevenLabs', 'BloomBird', 'SheBuilds', 'WordPress', 'Google Ads', 'Coursera',
        // Organismes
        'Alegria.academy', 'Social Builder', 'Edflex', 'IBM SkillsBuild', 'Kokoroe', 'Kare School', 'SuccessHacker', 'UNOW', 'Generation France', 'SJT'
    ].sort((a, b) => b.length - a.length);   // les plus longs d'abord (« Mistral Vibe » avant « Mistral »)
    const termRe = new RegExp('(?<![\\p{L}\\p{N}])(' + PROTECTED.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\p{L}\\p{N}])', 'gu');
    function protectTerms() {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
            acceptNode(n) {
                const p = n.parentElement;
                if (!p || !termRe.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
                termRe.lastIndex = 0;
                if (p.closest('script, style, svg, [translate="no"], [x-text], template')) return NodeFilter.FILTER_REJECT;
                return NodeFilter.FILTER_ACCEPT;
            }
        });
        const nodes = [];
        while (walker.nextNode()) nodes.push(walker.currentNode);
        nodes.forEach(n => {
            const frag = document.createDocumentFragment();
            n.nodeValue.split(termRe).forEach((part, i) => {
                if (!part) return;
                if (i % 2) { const s = document.createElement('span'); s.setAttribute('translate', 'no'); s.className = 'notranslate'; s.textContent = part; frag.append(s); }
                else frag.append(document.createTextNode(part));
            });
            n.replaceWith(frag);
        });
    }

    document.querySelectorAll('.lang-toggle').forEach(b => b.addEventListener('click', () => {
        const next = lang === 'en' ? 'fr' : 'en';
        try { localStorage.setItem(LANG_KEY, next); } catch (e) {}
        applyLang(next);
    }));

    applyLang(lang);
    document.addEventListener('alpine:initialized', icons);
    window.refreshIcons = icons;
})();
