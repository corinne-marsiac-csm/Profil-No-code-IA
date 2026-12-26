// Portfolio de Corinne Marsiac : langue FR/EN et effets, communs à toutes les pages.
// Le texte français est dans chaque page. L'anglais est dans assets/en/<page>.json
// (clé = texte français, valeur = traduction) et n'est chargé que si on le demande.
(() => {
  const $$ = s => [...document.querySelectorAll(s)], D = document.documentElement;
  const racine = document.body.dataset.root, page = document.body.dataset.page;
  const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const borne = x => Math.min(1, Math.max(0, x));
  const refait = [];   // à relancer après un changement de langue

  // ---------- Langue ----------
  const enLigne = /^(EM|STRONG|B|SPAN|BR|SMALL|I|U|SUP)$/;
  const simple = e => [...e.children].every(c => enLigne.test(c.tagName) && simple(c));
  const cle = s => s.replace(/[\s\u00a0\u202f]+/g, ' ').replace(/[’‘]/g, "'").replace(/ ([.,;])/g, '$1').trim();
  const textes = [];
  const lire = e => {
    if (/^(SCRIPT|STYLE)$/.test(e.tagName) || e.matches('.sw')) return;
    if ((/\p{L}{2}/u.test(e.textContent) || e.tagName == 'TD') && (e.namespaceURI.endsWith('svg') ? !e.children.length : simple(e)))
      textes.push({ e, k: cle(e.textContent), fr: e.innerHTML });
    else for (const c of e.children) lire(c);
  };
  lire(document.body);
  const lireAttributs = z => [...z.querySelectorAll('[alt],[aria-label],[title]')].flatMap(e => ['alt', 'aria-label', 'title']
    .filter(a => e.getAttribute(a)).map(a => ({ e, a, fr: e.getAttribute(a) })));
  const attributs = lireAttributs(document);
  $$('[data-en-href]').forEach(e => attributs.push({ e, a: 'href', fr: e.getAttribute('href'), en: e.dataset.enHref }));
  $$('[data-en-src]').forEach(e => attributs.push({ e, a: 'src', fr: e.getAttribute('src'), en: e.dataset.enSrc }));
  const meta = n => document.querySelector(`meta[name="${n}"]`);
  const titre = document.title, description = meta('description').content;
  const bouton = document.querySelector('.sw');
  let EN, voulu;

  async function langue(l) {
    voulu = l;
    const en = l == 'en';
    if (en && !EN) {
      try { EN = await (await fetch(`${racine}assets/en/${page}.json?v=202612262100`)).json(); }
      catch (x) { D.classList.remove('attente'); return; }
      if (voulu != l) return;
    }
    const y = scrollY;
    D.lang = l;
    textes.forEach(u => {
      const t = EN && EN.t[u.k];
      if (t !== undefined) u.e.innerHTML = en ? (/<em/.test(u.fr) ? t : t.replace(/<\/?em[^>]*>/g, '')) : u.fr;
    });
    attributs.forEach(u => {
      const t = u.en || (EN && EN.a[u.fr]);
      if (t) u.e.setAttribute(u.a, en ? t : u.fr);
    });
    document.title = en ? meta('title-en').content : titre;
    meta('description').content = en ? meta('description-en').content : description;
    bouton.setAttribute('aria-checked', en);
    refait.forEach(f => f());
    scrollTo(0, y);
    D.classList.remove('attente');
  }
  // ---------- Onglets (parcours) : le contenu d'un onglet n'est créé qu'à sa première ouverture ----------
  $$('.tabs>input').forEach((x, i) => {
    const ouvre = () => {
      const p = document.querySelector('.p' + (i + 1)), t = p.querySelector(':scope>template');
      if (!x.checked || !t) return;
      t.replaceWith(t.content);
      lire(p); attributs.push(...lireAttributs(p));
      if (D.lang == 'en') langue('en');
    };
    x.addEventListener('change', ouvre); ouvre(); addEventListener('pageshow', ouvre);
  });

  bouton.onclick = () => {
    const l = D.lang == 'en' ? 'fr' : 'en';
    try { localStorage.setItem('cm-portfolio-lang', l); } catch (x) {}
    // ?lang=... dans l'adresse suivrait l'ancien choix : on l'aligne
    const u = new URL(location); if (u.searchParams.has('lang')) { u.searchParams.set('lang', l); history.replaceState(null, '', u); }
    langue(l);
  };

  // ---------- Menu du téléphone ----------
  const menu = document.querySelector('.menu');
  addEventListener('keydown', e => { if (e.key == 'Escape' && menu.open) { menu.open = false; menu.firstElementChild.focus(); } });
  addEventListener('click', e => { if (menu.open && !menu.contains(e.target)) menu.open = false; });

  // ---------- Roue du cycle (accueil) ----------
  $$('.seg').forEach((s, i) => s.addEventListener('click', () =>
    $$('.steps details').forEach((x, j) => { x.open = j === i && !x.open; })));

  // ---------- Barre de progression, images et phrase « Ma conviction » ----------
  const barre = document.createElement('div');
  barre.className = 'av0'; barre.setAttribute('aria-hidden', 'true'); document.body.prepend(barre);
  const images = calme ? [] : $$('.r1 img'), phrase = calme ? null : document.querySelector('.cv');
  let r = 0, mots = [];
  const decoupe = n => [...n.childNodes].forEach(e => {
    if (e.nodeType == 3) {
      const f = document.createDocumentFragment();
      e.data.split(/(\s+)/).forEach(t => {
        if (!t.trim()) f.append(t);
        else { const s = document.createElement('span'); s.textContent = t; mots.push(s); f.append(s); }
      });
      e.replaceWith(f);
    } else if (e.matches('em')) mots.push(e); else decoupe(e);
  });
  if (phrase) { decoupe(phrase); refait.push(() => { mots = []; decoupe(phrase); }); }
  const maj = () => {
    r = 0;
    const h = innerHeight, m = D.scrollHeight - h;
    barre.style.transform = `scaleX(${m > 250 ? borne(scrollY / m) : 0})`;
    images.forEach(i => {
      const b = i.parentNode.getBoundingClientRect();
      if (b.height && b.top < h && b.bottom > 0) {
        const p = 1 - borne((h - b.top) / (h * .75));
        i.style.transform = i.closest('.sq') ? `scale(${1 - .12 * p})` : `translateY(${(p * 110).toFixed(1)}px)`;
      }
    });
    if (phrase) {
      const b = phrase.getBoundingClientRect(), p = borne((h * .88 - b.top) / (h * .42)) * (mots.length + 2);
      mots.forEach((u, i) => { u.style.opacity = (.22 + .78 * borne((p - i) / 2)).toFixed(2); });
    }
  };
  const go = () => { if (!r) r = requestAnimationFrame(maj); };
  addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); refait.push(go); go();

  if (!calme) {
    // ---------- Corde « Mon fil rouge » (profil) ----------
    const f = document.querySelector('.fil');
    if (f) {
      const P = f.querySelector('.fp'), o = f.querySelector('.fo'), S = f.querySelector('svg'), I = [...f.querySelectorAll('li')];
      const X = [0, .337, .67], N = P.getTotalLength(), T = [];
      f.classList.add('an');
      for (let i = 0; i <= 200; i++) { const a = P.getPointAtLength(N * i / 200); T.push([a.x, a.y]); }
      let c = 0, q = 0, h0 = 0;
      const but = () => {
        const m = f.getBoundingClientRect(), h = innerHeight, d = innerWidth < 861 ? m.height * .75 : 0;
        return m.height ? borne((h * .86 - m.top) / (h * .46 + d)) : 0;
      };
      const pas = z => {
        q = 0; const g = but();
        c += (g - c) * (1 - Math.exp(-Math.min(400, h0 ? z - h0 : 16) / 95)); h0 = z;
        if (Math.abs(g - c) < .002) c = g;
        const x = 11 + 1097 * c, i = Math.max(1, T.findIndex(a => a[0] >= x - .01)), A = T[i - 1], B = T[i] || T[200];
        const y = A[1] + (B[1] - A[1]) * Math.min(1, (x - A[0]) / (B[0] - A[0] || 1)), k = S.clientWidth / 1180;
        P.style.clipPath = `inset(-20px ${1097 * (1 - c) - 3}px -20px -20px)`;
        o.style.transform = `translate(${x * k - 7}px,${y - 37}px) rotate(${Math.atan2(B[1] - A[1], (B[0] - A[0]) * k) * 28}deg)`;
        I.forEach((l, n) => { l.classList.toggle('ok', c >= (n ? X[n] * 1180 / 1108 : .01)); l.style.setProperty('--p', borne(c * 2 - n)); });
        if (c != g) q = requestAnimationFrame(pas); else h0 = 0;
      };
      const va = () => { if (!q) q = requestAnimationFrame(pas); };
      addEventListener('scroll', va, { passive: true }); addEventListener('resize', va); va();
    }

    // ---------- Badges « Culture numérique » (profil) ----------
    const k = document.querySelector('.kw');
    if (k) {
      k.classList.add('pre');
      new IntersectionObserver((e, o) => {
        if (e[0].isIntersecting) { k.classList.remove('pre'); k.classList.add('vu'); o.disconnect(); }
      }, { threshold: .3 }).observe(k);
    }

    // ---------- Groupes qui s'animent à chaque passage ----------
    const compte = e => {
      const t = e.T ??= e.textContent, m = t.match(/\d+/); if (!m || +m[0] < 2) return;
      const n = +m[0], d = performance.now(), j = e.J = (e.J || 0) + 1;
      const pas = z => {
        if (e.J != j) return;
        const a = borne((z - d) / 1300);
        e.textContent = t.replace(m[0], Math.round(n * (1 - (1 - a) ** 3)));
        if (a < 1) requestAnimationFrame(pas); else e.textContent = t;
      };
      requestAnimationFrame(pas);
    };
    const G = [['.cal', '.on', 28], ['.wheel', '.seg', 90], ['.q4', 'li', 110], ['.duo', '.do', 160], ['.r2', '.num', 0], ['.figs ul', 'b', 130]];
    const O = new IntersectionObserver(L => L.forEach(x => {
      const e = x.target;
      if (!x.isIntersecting) { e.classList.replace('vus', 'att'); return; }
      if (x.intersectionRatio < .35 || !e.classList.replace('att', 'vus')) return;
      e.E.forEach((q, i) => { if (q.matches('.num,.figs b')) setTimeout(() => compte(q), i * 130); });
    }), { threshold: [0, .35] });
    const range = (e, c, d) => { e.E = [...e.querySelectorAll(c)]; e.E.forEach((q, i) => q.style.setProperty('--d', i * d + 'ms')); };
    G.forEach(([p, c, d]) => $$(p).forEach(e => {
      range(e, c, d); if (!e.E.length) return;
      e.classList.add('att'); O.observe(e); refait.push(() => range(e, c, d));
    }));
  }

  if (D.dataset.l == 'en') langue('en');
})();
