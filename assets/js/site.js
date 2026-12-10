    // --- GESTION DU MENU MOBILE ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => { const ouvert = !mobileMenu.classList.toggle('hidden'); mobileMenuButton.setAttribute('aria-expanded', String(ouvert)); });
        document.querySelectorAll('#mobile-menu a').forEach(link => {
            link.addEventListener('click', () => { mobileMenu.classList.add('hidden'); mobileMenuButton.setAttribute('aria-expanded', 'false'); });
        });
    }

    // --- GESTION DE L'ANIMATION DU GRAPHIQUE NPS ---
    const npsCircle = document.querySelector('.nps-circle-progress');
    const npsScoreText = document.getElementById('nps-score-text');
    let radius, circumference;
    if (npsCircle) {
        radius = npsCircle.r.baseVal.value;
        circumference = 2 * Math.PI * radius;
        npsCircle.style.strokeDasharray = `${circumference} ${circumference}`;
        npsCircle.style.strokeDashoffset = circumference;
    }

    function setProgress(score, maxScore = 10) {
        if (!npsCircle) return;
        const percent = (score / maxScore) * 100;
        const offset = circumference - (percent / 100) * circumference;
        npsCircle.style.strokeDashoffset = offset;
    }

    function animateValue(obj, start, end, duration, suffix = '') {
        if (!obj) return;
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.textContent = Math.floor(progress * (end - start) + start) + suffix;
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }

    // --- GESTION DE LA MODALE "RÉUSSITE CLÉ" ---
    const openSuccessModalButton = document.getElementById('open-modal-button');
    const closeSuccessModalButton = document.getElementById('close-success-modal-button');
    const successModal = document.getElementById('success-modal');
    if (openSuccessModalButton && closeSuccessModalButton && successModal) {
        const openSuccessModal = () => {
            successModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            setTimeout(() => { 
                setProgress(90, 100);
                animateValue(npsScoreText, 0, 90, 2000, '%');
            }, 100);
        };
        const closeSuccessModal = () => {
            successModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
            setTimeout(() => {
                setProgress(0);
                if(npsScoreText) npsScoreText.textContent = '0%';
            }, 300);
        };
        openSuccessModalButton.addEventListener('click', openSuccessModal);
        closeSuccessModalButton.addEventListener('click', closeSuccessModal);
        successModal.addEventListener('click', (e) => (e.target === successModal) && closeSuccessModal());
    }
    
    // --- GESTION DE LA MODALE "IMPACT" ---
    const impactModal = document.getElementById('impact-modal');
    const impactModalTitle = document.getElementById('impact-modal-title');
    const impactModalContent = document.getElementById('impact-modal-content');
    const closeImpactModalButton = document.getElementById('close-impact-modal-button');
    const impactTriggers = document.querySelectorAll('.impact-trigger');
    
    const impactData = {
      fr: {
        nps: { title: "NPS de la BU : +35", content: "Contribution à l'amélioration du NPS via la reconquête d'un client détracteur en escalation." },
        projects: { title: "Projets livrés à temps : 90%", content: "Respect des délais de go-live via un Réordonnancement des tâches et l'adaptation du planning pour sécuriser les jalons critiques." },
        csat: { title: "CSAT France : 70%", content: "Retour suite aux enquêtes de satisfaction déployées à chaque étape du processus de déploiement." },
        finance: { title: "Crédits URSSAF récupérés : +100k€", content: "Mission out-of-scope réalisée pour impacter une cliente détractrice. Récupération de plusieurs crédits URSSAF sur différentes entités du groupe." }
      },
      en: {
        nps: { title: "BU NPS: +35", content: "Contributed to improving the NPS by winning back a detractor client in escalation." },
        projects: { title: "Projects delivered on time: 90%", content: "Met go-live deadlines by rescheduling tasks and adapting the schedule to secure critical milestones." },
        csat: { title: "CSAT France: 70%", content: "Feedback from satisfaction surveys deployed at each stage of the deployment process." },
        finance: { title: "URSSAF credits recovered: +€100k", content: "Out-of-scope mission carried out to impact a detractor client. Recovery of several URSSAF credits for different entities of the group." }
      }
    };

    if (impactModal && impactModalTitle && impactModalContent && closeImpactModalButton) {
        impactTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const key = trigger.dataset.key;
                const lang = document.documentElement.lang === 'fr' ? 'fr' : 'en';
                const data = impactData[lang][key];
                impactModalTitle.textContent = data.title;
                impactModalContent.textContent = data.content;
                impactModal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            });
        });

        const closeImpactModal = () => {
            impactModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        };

        closeImpactModalButton.addEventListener('click', closeImpactModal);
        impactModal.addEventListener('click', (e) => (e.target === impactModal) && closeImpactModal());
    }

    // --- GESTION DE LA MODALE "SOFT SKILLS" ---
    const softSkillModal = document.getElementById('soft-skill-modal');
    const softSkillModalTitle = document.getElementById('soft-skill-modal-title');
    const softSkillModalContent = document.getElementById('soft-skill-modal-content');
    const closeSoftSkillModalButton = document.getElementById('close-soft-skill-modal-button');
    const softSkillTriggers = document.querySelectorAll('.soft-skill-trigger');

    const softSkillData = {
      fr: {
        emotionnelle: { title: "Intelligence Émotionnelle", content: "Écoute active et empathie pour comprendre les besoins explicites et implicites, instaurer un climat de confiance et créer des relations durables." },
        proactivite: { title: "Proactivité & Orientation Solution", content: "Anticipation des problèmes et recherche pragmatique de solutions adaptées, afin de transformer chaque défi en opportunité d’amélioration." },
        analyse: { title: "Esprit d’Analyse & Adaptabilité", content: "Capacité à analyser des situations complexes, à repérer les signaux faibles et à apprendre vite pour s’adapter à de nouveaux outils et contextes, comme ma montée en compétences autonome sur l’IA et le no-code." },
        collaboration: { title: "Collaboration & Communication", content: "Communication claire à l’interface entre métiers, clients et équipes techniques : traduire un besoin, expliquer une contrainte et favoriser la réussite collective." }
      },
      en: {
        emotionnelle: { title: "Emotional Intelligence", content: "Active listening and empathy to understand explicit and implicit needs, establish a climate of trust, and create lasting relationships." },
        proactivite: { title: "Proactivity & Solution Orientation", content: "Anticipating problems and pragmatically seeking adapted solutions to turn every challenge into an opportunity for improvement." },
        analyse: { title: "Analytical Mindset & Adaptability", content: "Ability to analyze complex situations, spot weak signals and learn quickly to adapt to new tools and contexts, as shown by my self-directed upskilling in AI and no-code." },
        collaboration: { title: "Collaboration & Communication", content: "Clear communication between business teams, clients and technical teams: translating a need, explaining a constraint and fostering collective success." }
      }
    };

    if (softSkillModal && softSkillModalTitle && softSkillModalContent && closeSoftSkillModalButton) {
        softSkillTriggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const key = trigger.dataset.skill;
                const lang = document.documentElement.lang === 'fr' ? 'fr' : 'en';
                const data = softSkillData[lang][key];
                if (data) {
                    softSkillModalTitle.textContent = data.title;
                    softSkillModalContent.textContent = data.content;
                    softSkillModal.classList.remove('hidden');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        const closeSoftSkillModal = () => {
            softSkillModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        };

        closeSoftSkillModalButton.addEventListener('click', closeSoftSkillModal);
        softSkillModal.addEventListener('click', (e) => (e.target === softSkillModal) && closeSoftSkillModal());
    }
    
    // --- GESTION DE LA MODALE "CYCLE" ---
    const openCycleModalButton = document.getElementById('open-cycle-modal-button');
    const closeCycleModalButton = document.getElementById('close-cycle-modal-button');
    const cycleModal = document.getElementById('cycle-modal');

    if (openCycleModalButton && closeCycleModalButton && cycleModal) {
        const openCycleModal = () => {
            cycleModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        };
        const closeCycleModal = () => {
            cycleModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        };
        openCycleModalButton.addEventListener('click', openCycleModal);
        closeCycleModalButton.addEventListener('click', closeCycleModal);
        cycleModal.addEventListener('click', (e) => (e.target === cycleModal) && closeCycleModal());
    }

    // --- GESTION DES ANIMATIONS AU DÉFILEMENT ---
    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };
    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);
    faders.forEach(fader => appearOnScroll.observe(fader));

    // --- GESTION DES MENUS DÉROULANTS ---
    const detailsTriggers = document.querySelectorAll('.details-trigger');
    detailsTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const content = trigger.nextElementSibling;
            if (content && content.classList.contains('details-content')) {
                trigger.classList.toggle('open');
                content.classList.toggle('open');
            }
        });
    });
    
    // --- DONNÉES DES CARROUSELS ---
    const bookData = [
        { id: 'book1', imgSrc: 'https://m.media-amazon.com/images/I/710KnVN66OL._SY425_.jpg', title: { fr: "Practical Customer Success Management", en: "Practical Customer Success Management" }, description: { fr: "Une bible pour tout CSM. Ce livre couvre de manière pragmatique toutes les facettes du métier, de l'onboarding à la gestion des renouvellements, en passant par les QBRs et la gestion de crise. Un guide essentiel pour structurer son approche.", en: "A bible for any CSM. This book pragmatically covers all facets of the job, from onboarding to renewal management, including QBRs and crisis management. An essential guide to structure one's approach." } },
        { id: 'book8', imgSrc: 'https://m.media-amazon.com/images/I/61d0rzZtJRL._SY522_.jpg', title: { fr: "Les mots sont des fenêtres (ou bien ce sont des murs)", en: "Nonviolent Communication: A Language of Life" }, description: { fr: "Une introduction à la Communication NonViolente (CNV). Ce livre enseigne à communiquer avec empathie et authenticité, à transformer les conflits en dialogues constructifs et à créer des relations basées sur le respect mutuel. Essentiel pour un CSM qui cherche à désamorcer les tensions et à comprendre en profondeur les besoins du client.", en: "An introduction to Nonviolent Communication (NVC). This book teaches how to communicate with empathy and authenticity, turn conflicts into constructive dialogues, and create relationships based on mutual respect. Essential for a CSM looking to de-escalate tensions and deeply understand client needs." } },
        { id: 'book2', imgSrc: 'https://m.media-amazon.com/images/I/71D2NTUUpOL._SY425_.jpg', title: { fr: "L'obsession du service client", en: "The Customer Service Obsession" }, description: { fr: "Ce livre explore comment une culture d'entreprise entièrement centrée sur le client peut devenir le principal moteur de croissance et de succès. Un incontournable pour comprendre l'importance de chaque interaction.", en: "This book explores how a corporate culture entirely focused on the customer can become the main driver of growth and success. A must-read to understand the importance of every interaction." } },
        { id: 'book3', imgSrc: 'https://m.media-amazon.com/images/I/5184AHE8baL._SY522_.jpg', title: { fr: "Ne coupez jamais la poire en deux", en: "Never Split the Difference" }, description: { fr: "Écrit par un ancien négociateur du FBI, ce livre révèle des techniques de négociation contre-intuitives mais redoutablement efficaces. Il montre comment l'empathie tactique et l'écoute active peuvent transformer n'importe quelle discussion, professionnelle ou personnelle.", en: "Written by a former FBI negotiator, this book reveals counter-intuitive yet incredibly effective negotiation techniques. It shows how tactical empathy and active listening can transform any discussion, whether professional or personal." } },
        { id: 'book4', imgSrc: 'https://m.media-amazon.com/images/I/71m8dNRvcjL._SY425_.jpg', title: { fr: "Customer Happiness Manager", en: "Customer Happiness Manager" }, description: { fr: "Ce livre explore comment placer l'émotion et l'humain au centre de la stratégie client pour créer des expériences mémorables et fidéliser durablement. Une approche moderne et essentielle du Customer Success.", en: "This book explores how to place emotion and the human element at the center of customer strategy to create memorable experiences and build lasting loyalty. A modern and essential approach to Customer Success." } },
        { id: 'book5', imgSrc: 'https://m.media-amazon.com/images/I/61L2meGgD8L._SY385_.jpg', title: { fr: "INTELLIGENCE ÉMOTIONNELLE - 5 LIVRES EN 1", en: "EMOTIONAL INTELLIGENCE - 5 BOOKS IN 1" }, description: { fr: "Un manuel complet pour développer son intelligence émotionnelle. Il offre des outils pratiques pour mieux gérer ses émotions, améliorer ses relations et arrêter de sur-analyser, des compétences clés pour un CSM.", en: "A comprehensive manual for developing emotional intelligence. It offers practical tools to better manage emotions, improve relationships, and stop overthinking—key skills for a CSM." } },
        { id: 'book7', imgSrc: 'https://m.media-amazon.com/images/I/614VlecsEdL._SY466_.jpg', title: { fr: "La Méthode BOCLET", en: "The BOCLET Method" }, description: { fr: "Ce livre présente une méthode de vente et de négociation axée sur la compréhension profonde des besoins du client. Une approche structurée qui peut être adaptée pour renforcer la relation client et identifier des opportunités de croissance.", en: "This book presents a sales and negotiation method focused on a deep understanding of the client's needs. A structured approach that can be adapted to strengthen customer relationships and identify growth opportunities." } }
    ];

    const portfolioData = [
        { id: 'timeline-portfolio', type: 'modal', imgSrc: 'onboarding-timeline.jpg', title: { fr: "Timeline d'Onboarding", en: "Onboarding Timeline" }, modalId: 'timeline-modal' },
        { id: 'welcome-email-template', type: 'modal', imgSrc: 'email-de-bienvenue.jpg', title: { fr: 'E-mail de bienvenue', en: 'Welcome E-mail' }, modalId: 'welcome-email-modal' },
        { id: 'onboarding-template', type: 'modal', imgSrc: "check-lists-onboarding.jpg", title: { fr: "Check-lists d'onboarding", en: "Onboarding Check-lists" }, modalId: 'onboarding-modal' },
        { id: 'onboarding-low-touch-portfolio', type: 'modal', imgSrc: 'onboarding-low-touch.jpg', title: { fr: "Onboarding Low-Touch", en: "Onboarding Low-Touch" }, modalId: 'onboarding-low-touch-modal' },
        { id: 'onboarding-steps-portfolio', type: 'modal', imgSrc: 'onboarding-mid-high-touch.jpg', title: { fr: "Onboarding Mid/High-touch", en: "Onboarding Mid/High-touch" }, modalId: 'onboarding-steps-modal' },
    ];

    // --- GESTION DE LA MODALE DES LIVRES ---
    const bookModal = document.getElementById('book-modal');
    const closeBookModalButton = document.getElementById('close-book-modal-button');
    const bookModalImg = document.getElementById('book-modal-img');
    const bookModalTitle = document.getElementById('book-modal-title');
    const bookModalDescription = document.getElementById('book-modal-description');

    function openBookModal(bookId) {
        const book = bookData.find(b => b.id === bookId);
        if (!book || !bookModal) return;
        const lang = document.documentElement.lang === 'fr' ? 'fr' : 'en';
        bookModalImg.src = book.imgSrc;
        bookModalTitle.textContent = book.title[lang];
        bookModalDescription.textContent = book.description[lang];
        bookModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeBookModal() {
        if (!bookModal) return;
        bookModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    if (closeBookModalButton && bookModal) {
        closeBookModalButton.addEventListener('click', closeBookModal);
        bookModal.addEventListener('click', (e) => (e.target === bookModal) && closeBookModal());
    }

    // --- GESTION DE LA MODALE ONBOARDING ET WELCOME EMAIL---
    function openModalById(modalId) {
        const modal = document.getElementById(modalId);
        if(modal) {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }
    
    const welcomeEmailModal = document.getElementById('welcome-email-modal');
    const closeWelcomeEmailModalButton = document.getElementById('close-welcome-email-modal-button');
    if (welcomeEmailModal && closeWelcomeEmailModalButton) {
        const closeModal = () => {
            welcomeEmailModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        };
        closeWelcomeEmailModalButton.addEventListener('click', closeModal);
        welcomeEmailModal.addEventListener('click', (e) => {
            if (e.target === welcomeEmailModal) closeModal();
        });
    }

    const onboardingModal = document.getElementById('onboarding-modal');
    const onboardingModalContent = document.getElementById('onboarding-modal-content');
    const closeOnboardingModalButton = document.getElementById('close-onboarding-modal-button');
    const onboardingTemplateHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <aside class="lg:col-span-1">
                <div class="sticky top-8">
                    <h3 id="onboarding-nav-title" class="text-xl font-semibold mb-4 text-ink-400">Navigation</h3>
                    <ul class="space-y-2" id="onboarding-nav">
                        <li><a href="#check-list-formation" id="onboarding-nav-link1" class="flex items-center text-ink-400 hover:text-accent-400 hover:bg-ink-800 p-2 rounded-lg transition-colors"><i class="fas fa-tasks w-6 text-center mr-3"></i>Check-list Formation</a></li>
                        <li><a href="#check-list-tech" id="onboarding-nav-link2" class="flex items-center text-ink-400 hover:text-accent-400 hover:bg-ink-800 p-2 rounded-lg transition-colors"><i class="fas fa-cogs w-6 text-center mr-3"></i>Check-list Tech Stack</a></li>
                    </ul>
                </div>
            </aside>
            <main class="lg:col-span-3 space-y-12">
                 <section id="check-list-formation" class="card p-6 md:p-8 scroll-mt-24"> <h2 id="onboarding-checklist-formation-title" class="text-2xl font-bold mb-4">Check-list des ressources de formation</h2> <div class="space-y-4"> <label class="flex items-start p-4 bg-ink-800 rounded-lg cursor-pointer hover:bg-ink-700 transition-colors"> <input type="checkbox" class="hidden peer"> <i class="far fa-circle text-ink-500 mt-1 mr-4 text-xl peer-checked:hidden"></i> <i class="fas fa-check-circle text-accent-400 mt-1 mr-4 text-xl hidden peer-checked:block"></i> <div> <h3 id="onboarding-checklist-item1-title" class="font-semibold">E-mail de bienvenue client</h3> <p id="onboarding-checklist-item1-desc" class="text-ink-400 text-sm">Aide à établir une relation et lance le processus d'onboarding.</p> </div> </label> <label class="flex items-start p-4 bg-ink-800 rounded-lg cursor-pointer hover:bg-ink-700 transition-colors"> <input type="checkbox" class="hidden peer"> <i class="far fa-circle text-ink-500 mt-1 mr-4 text-xl peer-checked:hidden"></i> <i class="fas fa-check-circle text-accent-400 mt-1 mr-4 text-xl hidden peer-checked:block"></i> <div> <h3 id="onboarding-checklist-item2-title" class="font-semibold">Guide d'onboarding interne</h3> <p id="onboarding-checklist-item2-desc" class="text-ink-400 text-sm">Synchronise l'équipe avec des étapes détaillées sur l'ensemble du processus.</p> </div> </label> <label class="flex items-start p-4 bg-ink-800 rounded-lg cursor-pointer hover:bg-ink-700 transition-colors"> <input type="checkbox" class="hidden peer"> <i class="far fa-circle text-ink-500 mt-1 mr-4 text-xl peer-checked:hidden"></i> <i class="fas fa-check-circle text-accent-400 mt-1 mr-4 text-xl hidden peer-checked:block"></i> <div> <h3 id="onboarding-checklist-item3-title" class="font-semibold">Webinaires et sessions de formation</h3> <p id="onboarding-checklist-item3-desc" class="text-ink-400 text-sm">Permettent aux clients de découvrir le produit en interagissant avec votre équipe.</p> </div> </label> <label class="flex items-start p-4 bg-ink-800 rounded-lg cursor-pointer hover:bg-ink-700 transition-colors"> <input type="checkbox" class="hidden peer"> <i class="far fa-circle text-ink-500 mt-1 mr-4 text-xl peer-checked:hidden"></i> <i class="fas fa-check-circle text-accent-400 mt-1 mr-4 text-xl hidden peer-checked:block"></i> <div> <h3 id="onboarding-checklist-item4-title" class="font-semibold">Base de connaissances avec FAQ</h3> <p id="onboarding-checklist-item4-desc" class="text-ink-400 text-sm">Fournit un point de référence pour des réponses rapides aux questions courantes.</p> </div> </label> <label class="flex items-start p-4 bg-ink-800 rounded-lg cursor-pointer hover:bg-ink-700 transition-colors"> <input type="checkbox" class="hidden peer"> <i class="far fa-circle text-ink-500 mt-1 mr-4 text-xl peer-checked:hidden"></i> <i class="fas fa-check-circle text-accent-400 mt-1 mr-4 text-xl hidden peer-checked:block"></i> <div> <h3 id="onboarding-checklist-item5-title" class="font-semibold">Tutoriels vidéo ou walkthroughs</h3> <p id="onboarding-checklist-item5-desc" class="text-ink-400 text-sm">Option pour les clients qui préfèrent un apprentissage à leur propre rythme.</p> </div> </label> <label class="flex items-start p-4 bg-ink-800 rounded-lg cursor-pointer hover:bg-ink-700 transition-colors"> <input type="checkbox" class="hidden peer"> <i class="far fa-circle text-ink-500 mt-1 mr-4 text-xl peer-checked:hidden"></i> <i class="fas fa-check-circle text-accent-400 mt-1 mr-4 text-xl hidden peer-checked:block"></i> <div> <h3 id="onboarding-checklist-item6-title" class="font-semibold">Trackers de progression client</h3> <p id="onboarding-checklist-item6-desc" class="text-ink-400 text-sm">Permet à l'équipe de suivre l'avancement de l'onboarding.</p> </div> </label> <label class="flex items-start p-4 bg-ink-800 rounded-lg cursor-pointer hover:bg-ink-700 transition-colors"> <input type="checkbox" class="hidden peer"> <i class="far fa-circle text-ink-500 mt-1 mr-4 text-xl peer-checked:hidden"></i> <i class="fas fa-check-circle text-accent-400 mt-1 mr-4 text-xl hidden peer-checked:block"></i> <div> <h3 id="onboarding-checklist-item7-title" class="font-semibold">Mécanismes de feedback</h3> <p id="onboarding-checklist-item7-desc" class="text-ink-400 text-sm">Système pour accepter et traiter le retour des clients sur le processus.</p> </div> </label> </div> </section>
                 <section id="check-list-tech" class="card p-6 md:p-8 scroll-mt-24"> <h2 id="onboarding-checklist-tech-title" class="text-2xl font-bold mb-4">Check-list de la Tech Stack</h2> <div class="space-y-4"> <label class="flex items-start p-4 bg-ink-800 rounded-lg cursor-pointer hover:bg-ink-700 transition-colors"> <input type="checkbox" class="hidden peer" checked> <i class="far fa-circle text-ink-500 mt-1 mr-4 text-xl peer-checked:hidden"></i> <i class="fas fa-check-circle text-accent-400 mt-1 mr-4 text-xl hidden peer-checked:block"></i> <div> <h3 id="onboarding-techlist-item1-title" class="font-semibold">Accès client</h3> <p id="onboarding-techlist-item1-desc" class="text-ink-400 text-sm">Assurez-vous que votre client dispose du bon accès aux logiciels ou services achetés et que les identifiants de connexion sont valides.</p> </div> </label> <label class="flex items-start p-4 bg-ink-800 rounded-lg cursor-pointer hover:bg-ink-700 transition-colors"> <input type="checkbox" class="hidden peer"> <i class="far fa-circle text-ink-500 mt-1 mr-4 text-xl peer-checked:hidden"></i> <i class="fas fa-check-circle text-accent-400 mt-1 mr-4 text-xl hidden peer-checked:block"></i> <div> <h3 id="onboarding-techlist-item2-title" class="font-semibold">Identifier les besoins d'intégration</h3> <p id="onboarding-techlist-item2-desc" class="text-ink-400 text-sm">Si le client a besoin d'un logiciel d'intégration, vérifiez que les outils sont disponibles et fournissez les instructions nécessaires.</p> </div> </label> <label class="flex items-start p-4 bg-ink-800 rounded-lg cursor-pointer hover:bg-ink-700 transition-colors"> <input type="checkbox" class="hidden peer"> <i class="far fa-circle text-ink-500 mt-1 mr-4 text-xl peer-checked:hidden"></i> <i class="fas fa-check-circle text-accent-400 mt-1 mr-4 text-xl hidden peer-checked:block"></i> <div> <h3 id="onboarding-techlist-item3-title" class="font-semibold">Vérifier les prérequis système</h3> <p id="onboarding-techlist-item3-desc" class="text-ink-400 text-sm">Avant d'utiliser vos logiciels ou services, vérifiez que le matériel de votre client répond bien à toutes les exigences système.</p> </div> </label> <label class="flex items-start p-4 bg-ink-800 rounded-lg cursor-pointer hover:bg-ink-700 transition-colors"> <input type="checkbox" class="hidden peer"> <i class="far fa-circle text-ink-500 mt-1 mr-4 text-xl peer-checked:hidden"></i> <i class="fas fa-check-circle text-accent-400 mt-1 mr-4 text-xl hidden peer-checked:block"></i> <div> <h3 id="onboarding-techlist-item4-title" class="font-semibold">Accès aux ressources de formation</h3> <p id="onboarding-techlist-item4-desc" class="text-ink-400 text-sm">Assurez-vous que votre client puisse accéder à toutes les ressources de formation ou à la documentation disponibles pour l'onboarding.</p> </div> </label> <label class="flex items-start p-4 bg-ink-800 rounded-lg cursor-pointer hover:bg-ink-700 transition-colors"> <input type="checkbox" class="hidden peer"> <i class="far fa-circle text-ink-500 mt-1 mr-4 text-xl peer-checked:hidden"></i> <i class="fas fa-check-circle text-accent-400 mt-1 mr-4 text-xl hidden peer-checked:block"></i> <div> <h3 id="onboarding-techlist-item5-title" class="font-semibold">Canaux de support</h3> <p id="onboarding-techlist-item5-desc" class="text-ink-400 text-sm">Des canaux de support doivent être disponibles pour vos clients en cas de problème ou de questions lors du démarrage.</p> </div> </label> <label class="flex items-start p-4 bg-ink-800 rounded-lg cursor-pointer hover:bg-ink-700 transition-colors"> <input type="checkbox" class="hidden peer"> <i class="far fa-circle text-ink-500 mt-1 mr-4 text-xl peer-checked:hidden"></i> <i class="fas fa-check-circle text-accent-400 mt-1 mr-4 text-xl hidden peer-checked:block"></i> <div> <h3 id="onboarding-techlist-item6-title" class="font-semibold">Mesures de sécurité</h3> <p id="onboarding-techlist-item6-desc" class="text-ink-400 text-sm">Protégez vos clients et votre équipe en veillant à ce que les deux parties appliquent les bonnes pratiques de sécurité. (Pensez à fournir des directives.)</p> </div> </label> <label class="flex items-start p-4 bg-ink-800 rounded-lg cursor-pointer hover:bg-ink-700 transition-colors"> <input type="checkbox" class="hidden peer"> <i class="far fa-circle text-ink-500 mt-1 mr-4 text-xl peer-checked:hidden"></i> <i class="fas fa-check-circle text-accent-400 mt-1 mr-4 text-xl hidden peer-checked:block"></i> <div> <h3 id="onboarding-techlist-item7-title" class="font-semibold">Rapports et feedback</h3> <p id="onboarding-techlist-item7-desc" class="text-ink-400 text-sm">Utilisez un logiciel de reporting pour surveiller les problèmes potentiels dans la plateforme tout en permettant aux clients de donner leur feedback directement.</p> </div> </label> </div> </section>
            </main>
        </div>
    `;
    
    function openOnboardingModal() {
        if (!onboardingModal || !onboardingModalContent) return;
        onboardingModalContent.innerHTML = onboardingTemplateHTML; // Inject content
        onboardingModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Appliquer les traductions à la modale nouvellement injectée
        const currentLang = document.documentElement.lang || 'fr';
        const langTranslations = translations[currentLang];
        if (langTranslations) {
            const elementsToTranslate = onboardingModalContent.querySelectorAll('[id]');
            elementsToTranslate.forEach(element => {
                const id = element.id;
                if (langTranslations[id]) {
                    element.innerHTML = langTranslations[id];
                }
            });
        }

        // Re-initialize scrollspy for the modal's navigation
        const modalSections = onboardingModalContent.querySelectorAll('main section');
        const modalNavLinks = onboardingModalContent.querySelectorAll('aside a');
        const modalActiveClass = 'nav-link-active';

        const modalObserverOptions = {
            root: onboardingModalContent, // Observe inside the modal scroll area
            rootMargin: '0px 0px -60% 0px',
            threshold: 0
        };
        
        const modalObserver = new IntersectionObserver((entries) => {
             entries.forEach(entry => {
                 if (entry.isIntersecting) {
                     modalNavLinks.forEach(link => {
                         link.classList.remove(modalActiveClass);
                         if (link.getAttribute('href').substring(1) === entry.target.id) {
                             link.classList.add(modalActiveClass);
                         }
                     });
                 }
             });
        }, modalObserverOptions);

        modalSections.forEach(section => modalObserver.observe(section));

        // Smooth scroll for modal links
        modalNavLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = onboardingModalContent.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }

    function closeOnboardingModal() {
        if (!onboardingModal) return;
        onboardingModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    if (closeOnboardingModalButton) {
        closeOnboardingModalButton.addEventListener('click', closeOnboardingModal);
    }
    if (onboardingModal) {
        onboardingModal.addEventListener('click', (e) => {
            if (e.target === onboardingModal) closeOnboardingModal();
        });
    }

    // --- NOUVELLE FONCTION DE GESTION DES CARROUSELS ---
    function initializeCarousel(options) {
        const { containerId, prevBtnId, nextBtnId, dotsId, data, renderItemFn, openModalFn } = options;
        const container = document.getElementById(containerId);
        const prevBtn = document.getElementById(prevBtnId);
        const nextBtn = document.getElementById(nextBtnId);
        const dotsContainer = document.getElementById(dotsId);

        if (!container || !prevBtn || !nextBtn || !dotsContainer) return;

        const lang = document.documentElement.lang === 'fr' ? 'fr' : 'en';
        
        // 1. Remplir le carrousel et les points
        container.innerHTML = '';
        dotsContainer.innerHTML = '';
        data.forEach((item, index) => {
            // Créer l'élément du carrousel
            const carouselItem = renderItemFn(item, lang, openModalFn);
            carouselItem.dataset.index = index;
            container.appendChild(carouselItem);

            // Créer le point de navigation
            const dot = document.createElement('button');
            dot.className = 'carousel-dot';
            dot.dataset.index = index;
            dot.setAttribute('aria-label', `Aller à l'élément ${index + 1}`);
            dot.addEventListener('click', () => {
                const targetItem = container.querySelector(`[data-index='${index}']`);
                if (targetItem) {
                    // Utilisation de scrollIntoView pour une meilleure compatibilité
                    targetItem.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest',
                        inline: 'center'
                    });
                }
            });
            dotsContainer.appendChild(dot);
        });

        const dots = dotsContainer.querySelectorAll('.carousel-dot');
        const items = container.querySelectorAll('[data-index]');

        // 2. Logique de navigation améliorée
        const findCenterItemIndex = () => {
            let centerIndex = 0;
            let minDistance = Infinity;
            const containerCenter = container.getBoundingClientRect().left + container.offsetWidth / 2;

            items.forEach((item, index) => {
                const itemRect = item.getBoundingClientRect();
                const itemCenter = itemRect.left + itemRect.width / 2;
                const distance = Math.abs(containerCenter - itemCenter);

                if (distance < minDistance) {
                    minDistance = distance;
                    centerIndex = index;
                }
            });
            return centerIndex;
        }

        prevBtn.addEventListener('click', () => {
            const currentIndex = findCenterItemIndex();
            const newIndex = Math.max(0, currentIndex - 1);
            if (currentIndex !== newIndex) {
                items[newIndex]?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                    inline: 'center'
                });
            }
        });

        nextBtn.addEventListener('click', () => {
            const currentIndex = findCenterItemIndex();
            const newIndex = Math.min(items.length - 1, currentIndex + 1);
             if (currentIndex !== newIndex) {
                items[newIndex]?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                    inline: 'center'
                });
            }
        });

        // 3. Mettre à jour les points et les flèches avec IntersectionObserver
        const observer = new IntersectionObserver((entries) => {
            let activeEntry = entries.reduce((prev, current) => 
                (prev.intersectionRatio > current.intersectionRatio) ? prev : current
            );
            
            if (activeEntry.isIntersecting) {
                const activeIndex = parseInt(activeEntry.target.dataset.index);
                dots.forEach((dot, index) => {
                    dot.classList.toggle('active', index === activeIndex);
                });
            }

        }, { root: container, threshold: 0.5 });
        
        items.forEach(item => observer.observe(item));

        // Gérer la visibilité des flèches au chargement et au défilement manuel
        const updateArrowVisibility = () => {
             const isAtStart = container.scrollLeft < 10;
             const isAtEnd = Math.abs(container.scrollWidth - container.clientWidth - container.scrollLeft) < 10;
             prevBtn.style.display = isAtStart ? 'none' : 'block';
             nextBtn.style.display = isAtEnd ? 'none' : 'block';
             
             // Masquer les contrôles s'il n'y a pas assez d'éléments pour défiler
             if (container.scrollWidth <= container.clientWidth) {
               prevBtn.style.display = 'none';
               nextBtn.style.display = 'none';
               dotsContainer.style.display = 'none';
             } else {
               dotsContainer.style.display = 'flex';
             }
        }
        container.addEventListener('scroll', updateArrowVisibility);
        // Un petit délai pour s'assurer que le DOM est bien rendu avant le premier check
        setTimeout(updateArrowVisibility, 100);
    }
    
    // --- Fonctions de rendu pour chaque carrousel ---
    function renderBookItem(book, lang, openModalFn) {
        const bookElement = document.createElement('button');
        bookElement.className = 'flex-shrink-0 w-48 snap-center group focus:outline-none';
        bookElement.innerHTML = `<img src="${book.imgSrc}" alt="${book.title[lang]}" class="w-full h-auto rounded-lg shadow-lg group-hover:scale-105 group-hover:shadow-brand-500/30 transition-transform duration-300">`;
        bookElement.addEventListener('click', () => openModalFn(book.id));
        return bookElement;
    }

    function renderPortfolioItem(item, lang, openModalFn) {
        const portfolioElement = document.createElement(item.type === 'link' ? 'a' : 'button');
        if (item.type === 'link') {
            portfolioElement.href = item.url;
            portfolioElement.target = '_blank';
            portfolioElement.rel = 'noopener noreferrer';
        } else {
             if (item.modalId === 'onboarding-modal') {
                portfolioElement.addEventListener('click', () => openOnboardingModal());
            } else {
                portfolioElement.addEventListener('click', () => openModalById(item.modalId));
            }
        }

        portfolioElement.className = 'flex-shrink-0 w-72 snap-center group focus:outline-none text-center';
        portfolioElement.innerHTML = `
            <div class="overflow-hidden rounded-lg shadow-lg group-hover:shadow-azure-500/30 transition-shadow duration-300">
                <img src="${item.imgSrc}" alt="${item.title[lang]}" class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300">
            </div>
            <p class="mt-4 text-lg font-semibold text-ink-300 group-hover:text-accent-400 transition-colors">${item.title[lang]}</p>
        `;
        return portfolioElement;
    }
    
    // --- SYSTÈME DE TRADUCTION ---
    const translations = {
        "en": {
            "meta-description": "Corinne Marsiac, 10+ years of experience in B2B SaaS, training as a No Code Product Builder at SJT. Looking for a 140-hour internship: no-code app design, automation, adoption of digital tools and AI.",
            "og-description": "Corinne Marsiac, 10+ years of experience in B2B SaaS, training as a No Code Product Builder at SJT. Looking for a 140-hour internship: no-code app design, automation, adoption of digital tools and AI.",
            "twitter-description": "Corinne Marsiac, 10+ years of experience in B2B SaaS, training as a No Code Product Builder at SJT. Looking for a 140-hour internship: no-code app design, automation, adoption of digital tools and AI.",
            "nav-qui": "Who am I?",
            "nav-apropos": "About",
            "nav-parcours": "Career",
            "nav-projet": "Project",
            "nav-competences": "Skills",
            "nav-personnalite": "Personality",
            "nav-contact": "Contact",
            "nav-qui-mobile": "Who am I?",
            "nav-apropos-mobile": "About",
            "nav-parcours-mobile": "Career",
            "nav-projet-mobile": "Project",
            "nav-competences-mobile": "Skills",
            "nav-personnalite-mobile": "Personality",
            "nav-contact-mobile": "Contact",
            "accueil-headline": "Understanding a <span class=\"text-accent-400\">need</span>, designing a <span class=\"text-accent-400\">digital solution</span>, driving its <span class=\"text-accent-400\">adoption</span>.",
            "accueil-subheadline": "<p>With over 10 years of experience in B2B SaaS, working between clients, product and technical teams, I am now training as a <strong class=\"text-ink-200\">No Code Product Builder at SJT</strong>.</p><p>I am looking for a <strong class=\"text-ink-200\">140-hour internship</strong> to help design no-code applications, automate processes or support users in adopting digital tools and AI, with particular attention to accessibility and eco-design.</p><p>My goal: to move into <strong class=\"text-ink-200\">No Code Product Builder</strong> or <strong class=\"text-ink-200\">AI adoption and usage</strong> roles.</p>",
            "accueil-contact-btn": "Discuss an internship opportunity",
            "quisuisje-title": "Who am I?",
            "quisuisje-p1": "A B2B SaaS professional with over 10 years of experience, I enjoy working at the crossroads of customer relations, product and technology. This bridging role is where my skills come through best: understanding needs, translating them into functional solutions and supporting users, from configuration all the way to adoption.",
            "quisuisje-p2": "I am now completing my background with No-Code Product Builder training, to design AI-powered digital solutions that are useful and suited to real-world use.",
            "quisuisje-p3": "<strong class=\"text-ink-100\">My common thread: understanding the need, helping design the solution and supporting its adoption.</strong>",
            "expertise-care-title": "<span class=\"text-gradient\">My foundation: digital project &amp; functional skills</span>",
            "expertise-care-1-title": "Needs analysis & specifications",
            "expertise-care-1-desc": "Gathering and analyzing business and regulatory needs (HR, Finance, payroll and HRIS leads) and writing functional descriptions together with Product teams.",
            "expertise-care-2-title": "Configuration, testing & go-live",
            "expertise-care-2-desc": "SaaS configuration, functional, regression and UAT testing with expected/actual test cases, defect tracking in Jira and post-deployment follow-up.",
            "expertise-care-3-title": "Steering & coordination",
            "expertise-care-3-desc": "Leading steering committees, managing risks and coordinating stakeholders: 90% of projects delivered on time.",
            "expertise-title": "Adoption, customer relations & digital",
            "expertise-1-title": "Onboarding & Adoption",
            "expertise-1-text": "Onboarding, training and support for users, documentation and knowledge bases to speed up adoption and build autonomy.",
            "expertise-2-title": "Expert support & continuous improvement",
            "expertise-2-text": "Handling complex requests, escalating to technical teams, tracking SLAs and analyzing recurring pain points to improve service quality and the product.",
            "expertise-3-title": "AI, no-code & automation",
            "expertise-3-text": "Self-taught since June 2026: generative AI and prompting, discovering no-code tools and automation, ongoing tech watch.",
            "impact-title-1": "Quantified",
            "impact-title-2": "Impact",
            "impact-subtitle": "An overview of performance indicators and quantifiable successes. Click to learn more.",
            "impact-nps-label": "BU NPS",
            "impact-projects-label": "Projects delivered on time",
            "impact-csat-label": "CSAT France",
            "impact-finance-label": "Client financial impact",
            "apropos-title-1": "My Vision",
            "apropos-title-2": "of Technology at the Service of Users",
            "apropos-p1": "My common thread: <strong>understanding a need</strong>, helping design a <strong>digital solution</strong> and supporting its <strong>adoption</strong>. After more than 10 years working between clients, technical teams and product, I want to build on this functional foundation with skills in <strong>no-code, automation and artificial intelligence</strong>, in order to design and deploy useful solutions that fit real usage.",
            "apropos-p2": "I am convinced that <strong>technology only creates value when its users make it their own</strong>. I am now looking for a <strong>140-hour internship</strong>, as part of my No Code Product Builder training at SJT, to move into <strong>No Code Product Builder</strong> or <strong>AI adoption and usage</strong> roles.",
            "parcours-title-1": "My Career Path",
            "parcours-exp-title": "<i class=\"fas fa-briefcase\"></i> Experiences",
            "parcours-formation-title": "<i class=\"fas fa-certificate\"></i> Certifications",
            "parcours-education-title": "<i class=\"fas fa-graduation-cap\"></i> Education",
            "parcours-nav-formations": "Education",
            "parcours-nav-experiences": "Experience",
            "parcours-nav-certifications": "Certifications",
            "parcours-nav-apprentissages": "Additional learning",
            "parcours-learning-title": "<i class=\"fas fa-lightbulb\"></i> Additional learning",
            "exp1-title": "Payroll Implementation Project Manager",
            "exp1-desc": "Global leader in payroll and HR solutions, ADP supports over 1 million clients in more than 140 countries, from SMEs to large international corporations.",
            "exp1-li1": "<strong>Needs analysis</strong> of clients",
            "exp1-li2": "<strong>Drafting of technical specifications</strong>",
            "exp1-li3": "Leading <strong>project committees</strong>",
            "exp1-li4": "<strong>Configuration</strong> of client portals",
            "exp1-li5": "<strong>Testing, production deployment</strong>, post-deployment monitoring",
            "exp1-li6": "<strong>User onboarding, remote training</strong>",
            "exp1-li7": "Client backlog management according to <strong>SLA</strong>",
            "exp1-res": "Results: 90% of projects delivered on time, CSAT of 70% (France Scope)",
            "exp2-title": "Local Payroll Account Manager",
            "exp2-desc": "Global leader in payroll and HR solutions, ADP supports over 1 million clients in more than 140 countries, from SMEs to large international corporations.",
            "exp2-li1": "<strong>Monthly production</strong> of 400 multi-agreement payrolls",
            "exp2-li2": "<strong>User onboarding</strong>",
            "exp2-li3": "<strong>Expert support and customer care</strong>",
            "exp2-li4": "<strong>Proactive client follow-up</strong> via monthly reviews and <strong>QBRs</strong>",
            "exp2-li5": "<strong>Upsell/cross-sell</strong> => MRR",
            "exp2-li6": "<strong>Add-on/out-of-scope</strong> services => <strong>MRR</strong>",
            "exp2-res": "Results: Turned a detractor into a promoter, recovered €100k in URSSAF credits.",
            "exp3-title": "Payroll Manager",
            "exp3-desc": "French editor of SaaS solutions dedicated to payroll and HR management, Nibelis supports several thousand companies in the digitalization and compliance of their HR processes.",
            "exp3-li1": "Management of a portfolio of 300 payrolls",
            "exp3-li2": "<strong>First-level customer care and support</strong> for clients",
            "exp3-li3": "<strong>Simplification of regulatory topics</strong> for non-specialist contacts",
            "exp3-li4": "Proactive follow-up of client requests",
            "exp3-li5": "<strong>Feedback escalation</strong>",
            "exp3-li6": "<strong>Basic configuration and solution updates</strong>",
            "exp4-title": "HR Assistant",
            "exp4-desc": "Company specializing in lifting, heavy handling, and exceptional transport, part of the Bovis Group, a major player in industrial moving and technical logistics in France and Europe.",
            "exp4-li1": "Collection, reliability, and transmission of social data",
            "exp4-li2": "<strong>Individualized employee follow-up</strong>",
            "exp4-li3": "Cross-functional collaboration with the Site Director, CFO, Payroll, and Accounting",
            "exp5-title": "Remote Banking Advisor",
            "exp5-desc": "Regional cooperative bank, subsidiary of the Crédit Agricole group, CANE has more than 4000 employees and supports individuals, professionals, and companies with all their banking and financial needs.",
            "exp5-li1": "<strong>Processing of client requests</strong>",
            "exp5-li2": "Advice and sale of banking products",
            "exp5-li3": "<strong>Detection of cross-sell and upsell opportunities</strong>",
            "exp5-li4": "<strong>Compliance check of documents</strong>",
            "exp5-li5": "Administrative follow-up and updating of client files",
            "form1-title": "Customer Success Manager Bootcamp",
            "form1-li1": "Onboarding, adoption, retention, and expansion strategies",
            "form1-li2": "Tracking and analysis of KPIs: NPS, CSAT, TTV, DAU/WAU, Churn, MRR/ARR, NRR",
            "form1-li3": "Identification and activation of growth levers: upsell, cross-sell, renewal, advocacy",
            "form1-li4": "Operational tools: personas, Customer Journey Maps, Health Scores, and playbooks",
            "form1-li5": "Automation workflows to improve efficiency and customer experience",
            "form3-title": "Certified Customer Success Manager Level 1",
            "form3-li1": "Structuring the CSM role in the organization",
            "form3-li2": "Implementing an effective client onboarding",
            "form3-li3": "Churn prevention & risk management",
            "form3-li4": "Creating a customer success plan and monitoring adoption",
            "form-intercom-title": "Intercom Fundamentals for Support Agents",
            "form-intercom-li1": "Customer support",
            "form-intercom-li2": "Multichannel customer communication",
            "form-intercom-li3": "Chatbots",
            "form-intercom-li4": "Automation via macros",
            "form-intercom-li5": "Customer Service",
            "form-intercom-manager-title": "Intercom Fundamentals for Support Managers",
            "form-intercom-manager-li1": "Customer support",
            "form-intercom-manager-li2": "Prioritizing workload",
            "form-intercom-manager-li3": "Service Level Agreements (SLA)",
            "form-intercom-manager-li4": "Automation via macros",
            "form-intercom-manager-li5": "Organizational efficiency",
            "form-intercom-manager-li6": "Multichannel Customer Communication",
            "form4-title": "Digital Strategy",
            "form4-text": "Digital marketing, E-commerce, ROI, forecast, SEO, Google Ads, User experience.",
            "form5-title": "Project Management Certificate",
            "form5-li1": "Planning",
            "form5-li2": "Risk management",
            "form5-li3": "Forecasting",
            "form5-li4": "SWOT",
            "form5-li5": "PDCA",
            "form5-li6": "RACI Matrix",
            "form6-title": "Payroll Manager Training",
            "form6-school": "IFOCOP (With High Honors)",
            "form6-text": "Payroll, personnel administration, Social law, payroll, GPEC, payroll/HR watch.",
            "form7-title": "Master 2 Management",
            "form7-school": "University of Reims",
            "form7-text": "Marketing, sales techniques, quality tools, continuous improvement, Supply chain management, data analysis.",
            "reussite-btn": "See the case study: an end-to-end SaaS rollout",
            "softskills-title-1": "Soft Skills That Make the",
            "softskills-title-2": "Difference",
            "softskill-1": "<i class=\"fas fa-heart\"></i> Emotional Intelligence",
            "softskill-2": "<i class=\"fas fa-lightbulb\"></i> Proactivity & Solution Orientation",
            "softskill-3": "<i class=\"fas fa-magnifying-glass-chart\"></i> Analytical Mindset & Adaptability",
            "softskill-4": "<i class=\"fas fa-users\"></i> Collaboration & Communication",
            "competences-title-1": "Skills",
            "competences-title-2": "& Tools",
            "competences-langues-title": "Languages",
            "competences-langue-fr": "French: Native",
            "competences-langue-en": "English: Professional (B2)",
            "competences-outils-title": "<i class=\"fas fa-tools\"></i> Tool stack",
            "plus-sur-moi-title-1": "More",
            "plus-sur-moi-title-2": "about",
            "plus-sur-moi-title-3": "me",
            "plus-sur-moi-accroche": "Because behind a resume, there is a personality.",
            "plus-sur-moi-btn": "More details",
            "plus-sur-moi-si-jetais": "If I were...",
            "si-jetais-1": "<i class=\"fas fa-fan w-5 text-center text-brand-300\"></i> A flower: the lotus",
            "si-jetais-2": "<i class=\"fas fa-plane w-5 text-center text-brand-300\"></i> A destination: Martinique",
            "si-jetais-3": "<i class=\"fas fa-feather w-5 text-center text-brand-300\"></i> A character: Storm from the X-Men",
            "si-jetais-4": "<i class=\"fas fa-anchor w-5 text-center text-brand-300\"></i> A cartoon: One Piece",
            "si-jetais-5": "<i class=\"fas fa-paw w-5 text-center text-brand-300\"></i> An animal: the wolf",
            "plus-sur-moi-hobbies": "Interests & Hobbies",
            "hobby-1-title": "🍰 West Indian Pastry",
            "hobby-1-text": "Cooking, and especially baking, is a real source of relaxation for me. I love experimenting, mixing flavors, and above all, sharing my creations with my loved ones.",
            "hobby-2-title": "🌸 Japanese Culture & Manga",
            "hobby-2-text": "Asia has fascinated me since childhood. My taste for manga and anime has refined over time, especially through the poetic works of Studio Ghibli or the epic adventures of One Piece.",
            "hobby-3-title": "🤖 Tech Innovation (AI, no-code)",
            "hobby-3-text": "AI, no-code, and automation are levers that are transforming the way we work. I see a tremendous opportunity for simplification, productivity, and creativity.",
            "hobby-6-title": "🎮 Video Games",
            "hobby-6-text": "Once passionate about online RPGs for their strategic aspect and community spirit, I now prefer family games that lead to shared laughter.",
            "contact-title-1": "Want to ",
            "contact-title-2": "connect",
            "contact-growth-question": "Do you offer a 140-hour internship in no-code app design, automation, or helping users adopt digital tools and AI?",
            "contact-download-cv": "Download my resume",
            "contact-booking": "Contact me",
            "footer-text": "© 2026 Corinne MARSIAC. All rights reserved. Made with 🩷",
            "modal-reussite-title": "An end-to-end SaaS deployment: 90% of projects delivered on time",
            "modal-nps-label": "On time",
            "modal-reussite-contexte-title": "The Context",
            "modal-reussite-contexte-text": "At ADP France, I led deployment projects for HR &amp; payroll SaaS solutions for Mid-Market clients. Functional and regulatory needs came from HR, Finance and payroll leads, sometimes with third-party integrations (time & attendance) to coordinate across several teams and vendors.",
            "modal-reussite-actions-title": "My Actions",
            "modal-reussite-actions-list": "<li><strong>Scoping:</strong> needs analysis, functional descriptions with Product teams, leading the kick-off and steering committees to track priorities and risks.</li><li><strong>Configuration &amp; testing:</strong> configuring the client environment, expected vs. actual test cases, regression testing and UAT before go-live, defects tracked and escalated via Jira.</li><li><strong>Go-live &amp; adoption:</strong> validating the first payroll run before handing over to support, remote user training and best-practice guides for internal teams.</li><li><strong>At-risk client:</strong> accelerated migration outside the standard process and reinforced support to stabilize the relationship.</li>",
            "modal-reussite-resultats-title": "The Results",
            "modal-reussite-resultats-list": "<li><span class=\"font-bold text-green-400\">Deadlines:</span> 90% of projects delivered on time.</li><li><span class=\"font-bold text-green-400\">Satisfaction:</span> CSAT of 70% (France scope).</li><li><span class=\"font-bold text-green-400\">Retention:</span> at-risk client migration completed without losing the account.</li><li><span class=\"font-bold text-green-400\">Autonomy:</span> best-practice guides shared to improve the efficiency of internal teams.</li>",
            "svg-cycle-title1": "Digital project",
            "svg-cycle-title2": "cycle",
            "svg-cycle-cta": "(Click to view)",
            "svg-text-1": "Understand",
            "svg-text-2": "Design",
            "svg-text-3": "Build",
            "svg-text-4": "Test",
            "svg-text-5": "Train & deploy",
            "svg-text-6": "Adoption",
            "cycle-modal-title": "The digital project cycle: from need to adoption",
            "cycle-step1-title": "1. Understand the need",
            "cycle-step1-desc": "Gather and analyze business needs and rules from users and decision-makers. Identify pain points, regulatory constraints and the goals to reach.",
            "cycle-step2-title": "2. Design, scope & prototype",
            "cycle-step2-desc": "Formalize the need in functional descriptions, prioritize, plan and align stakeholders (business, product, technical teams). Validate a mockup or prototype with users before building, and plan training and communication from the start.",
            "cycle-step3-title": "3. Build & configure",
            "cycle-step3-desc": "Configure the solution according to business rules (SaaS, Salesforce CRM) and, next, build with no-code and automation tools that I am currently discovering. Prepare training materials and documentation (guides, tutorials) in parallel.",
            "cycle-step4-title": "4. Test & validate",
            "cycle-step4-desc": "Prepare test cases (expected / actual), run functional, regression and user acceptance (UAT) tests, qualify and track defects in Jira.",
            "cycle-step5-desc": "Train users before launch, plan the go-live, prepare the switchover and handle the first issues to secure the launch.",
            "cycle-step6-title": "6. Support adoption",
            "cycle-step6-desc": "Support users after launch (help desk, documentation, answering questions), collect their feedback and reinforce usage to reach first value quickly.",
            "welcome-email-modal-title": "Welcome E-mail Template (Mid-touch)",
            "welcome-ab-test-title": "Subject Options (A/B Test):",
            "welcome-ab-test-1": "<span>Welcome to [Service Name], [First Name] – Your account is ready!</span>",
            "welcome-ab-test-2": "<span>Getting started with [Service Name]: your first 3 steps</span>",
            "welcome-ab-test-3": "<span>[First Name], let's connect and launch your project</span>",
            "welcome-greeting": "Dear [First Name],",
            "welcome-intro": "Welcome to [Service Name]! 🎉",
            "welcome-goal": "You've taken the first step to <strong>[service objective, e.g., create an interactive CV that stands out]</strong>.",
            "welcome-csm-intro": "I am [Your Name], your Customer Success Manager. My role is to ensure you have an exceptional experience and to help you achieve your goals as quickly as possible.",
            "welcome-options-intro": "👉 To get started, you have two options:",
            "welcome-option1-title": "🔹 1. Get Started on Your Own",
            "welcome-option1-desc": "Log in and follow these 3 simple steps:",
            "welcome-option1-step1": "<strong>Step 1:</strong> Choose a template",
            "welcome-option1-step2": "<strong>Step 2:</strong> Fill in your information",
            "welcome-option1-step3": "<strong>Step 3:</strong> Share your unique link",
            "welcome-option1-resources": "Useful Resources:",
            "welcome-option1-link1": "Quick start guide →",
            "welcome-option1-link2": "Online documentation →",
            "welcome-option1-link3": "Help center →",
            "welcome-option2-title": "🔹 2. Prefer Guided Assistance",
            "welcome-option2-desc1": "I am [Full Name], your dedicated Customer Success Manager.",
            "welcome-option2-desc2": "I suggest a short call (15-20 min) to:",
            "welcome-option2-li1": "Understand your priority goals",
            "welcome-option2-li2": "Guide you through key features",
            "welcome-option2-li3": "Answer your questions live",
            "welcome-option2-btn": "Book your slot",
            "welcome-closing": "Whatever you choose, we can't wait to see you succeed with [Service Name]! 🚀",
            "welcome-signoff1": "Talk to you soon,",
            "welcome-signoff2": "[Full Name]",
            "onboarding-modal-title": "Onboarding Checklists",
            "timeline-modal-title": "Onboarding Timeline",
            "timeline-week1-title": "Week 1: Customer Welcome",
            "timeline-week1-li1": "Send welcome email",
            "timeline-week1-li2": "Schedule introductory meeting",
            "timeline-week1-li3": "Collect customer information",
            "timeline-week2-title": "Week 2: Setup Process",
            "timeline-week2-li1": "Conduct introductory meeting",
            "timeline-week2-li2": "Assist with the setup process",
            "timeline-week2-li3": "Share onboarding resources",
            "timeline-week3-title": "Week 3: Training and Examples",
            "timeline-week3-li1": "Host a live training session",
            "timeline-week3-li2": "Share case studies",
            "timeline-week3-li3": "Allow for 1:1 sessions",
            "timeline-week4-title": "Week 4: Integration and Support",
            "timeline-week4-li1": "Provide integration assistance",
            "timeline-week4-li2": "Introduce customization options",
            "timeline-week4-li3": "Schedule time for technical support",
            "timeline-week5-title": "Week 5 – Questions and Feedback",
            "timeline-week5-li1": "Follow up to answer pending questions",
            "timeline-week5-li2": "Highlight access to support channels",
            "timeline-week5-li3": "Collect feedback on the onboarding process",
            "steps-modal-title": "Client Onboarding Steps (Mid-Touch/High Touch)",
            "steps-step1-title": "FIRST CONTACT",
            "steps-step1-desc": "Welcome email & kick-off scheduling.",
            "steps-step2-title": "KICK-OFF MEETING",
            "steps-step2-desc": "Align expectations & define objectives.",
            "steps-step3-title": "INITIAL TRAINING",
            "steps-step3-desc": "Present key features & best practices.",
            "steps-step4-title": "PROACTIVE SUPPORT",
            "steps-step4-desc": "Regular follow-up & resource sharing.",
            "steps-step5-title": "FIRST REVIEW",
            "steps-step5-desc": "Measure early wins & identify roadblocks.",
            "steps-step6-title": "TOWARDS AUTONOMY",
            "steps-step6-desc": "Encourage exploration & celebrate successes.",
            "low-touch-modal-title": "Essential Client Onboarding Steps (Low-Touch)",
            "low-touch-modal-subtitle": "Help your clients get value from your product from day one with a simple and engaging journey.",
            "low-touch-step1-title": "Easy Sign-up",
            "low-touch-step1-desc": "The journey begins with sign-up. Make this step quick and intuitive so your clients can effortlessly access your solution.",
            "low-touch-step2-title": "Personalized Welcome Email",
            "low-touch-step2-desc": "Welcome your clients and guide them to the next step. Show them you are there to support them from the start.",
            "low-touch-step3-title": "Successful First Login",
            "low-touch-step3-desc": "First impressions matter: offer a guided tour or an interactive demo to reassure your clients and make them want to go further.",
            "low-touch-step4-title": "Smooth Learning Curve",
            "low-touch-step4-desc": "Provide simple tutorials and interactive resources that allow your clients to quickly become autonomous and confident in using your product.",
            "low-touch-step5-title": "Continuous Engagement and Support",
            "low-touch-step5-desc": "Help your clients get the most out of your product over time. Send follow-up emails, share practical tips and useful resources, and remain available via your customer support to assist them at every stage.",
            "onboarding-nav-title": "Navigation",
            "onboarding-nav-link1": "<i class=\"fas fa-tasks w-6 text-center mr-3\"></i>Training Checklist",
            "onboarding-nav-link2": "<i class=\"fas fa-cogs w-6 text-center mr-3\"></i>Tech Stack Checklist",
            "onboarding-checklist-formation-title": "Training Resources Checklist",
            "onboarding-checklist-item1-title": "Customer welcome email",
            "onboarding-checklist-item1-desc": "Helps establish a relationship and kicks off the onboarding process.",
            "onboarding-checklist-item2-title": "Internal onboarding guide",
            "onboarding-checklist-item2-desc": "Synchronizes the team with detailed steps throughout the entire process.",
            "onboarding-checklist-item3-title": "Webinars and training sessions",
            "onboarding-checklist-item3-desc": "Allow customers to learn about the product by interacting with your team.",
            "onboarding-checklist-item4-title": "Knowledge base with FAQ",
            "onboarding-checklist-item4-desc": "Provides a reference point for quick answers to common questions.",
            "onboarding-checklist-item5-title": "Video tutorials or walkthroughs",
            "onboarding-checklist-item5-desc": "An option for customers who prefer self-paced learning.",
            "onboarding-checklist-item6-title": "Customer progress trackers",
            "onboarding-checklist-item6-desc": "Allows the team to monitor onboarding progress.",
            "onboarding-checklist-item7-title": "Feedback mechanisms",
            "onboarding-checklist-item7-desc": "A system to accept and process customer feedback on the process.",
            "onboarding-checklist-tech-title": "Tech Stack Checklist",
            "onboarding-techlist-item1-title": "Customer access",
            "onboarding-techlist-item1-desc": "Ensure your customer has the correct access to purchased software or services and that login credentials are valid.",
            "onboarding-techlist-item2-title": "Identify integration needs",
            "onboarding-techlist-item2-desc": "If the customer needs integration software, verify that the tools are available and provide the necessary instructions.",
            "onboarding-techlist-item3-title": "Verify system prerequisites",
            "onboarding-techlist-item3-desc": "Before using your software or services, verify that your customer's hardware meets all system requirements.",
            "onboarding-techlist-item4-title": "Access to training resources",
            "onboarding-techlist-item4-desc": "Ensure your customer can access all available training resources or documentation for onboarding.",
            "onboarding-techlist-item5-title": "Support channels",
            "onboarding-techlist-item5-desc": "Support channels should be available for your customers in case of problems or questions during start-up.",
            "onboarding-techlist-item6-title": "Security measures",
            "onboarding-techlist-item6-desc": "Protect your customers and your team by ensuring both parties apply good security practices. (Consider providing guidelines.)",
            "onboarding-techlist-item7-title": "Reports and feedback",
            "onboarding-techlist-item7-desc": "Use reporting software to monitor potential issues on the platform while allowing customers to give their feedback directly.",
            "accueil-job-title": "INTERNSHIP SEARCH · NO CODE &amp; AI ADOPTION",
            "svg-text-7": "Improve",
            "cycle-step5-title": "5. Train & deploy",
            "cycle-step7-title": "7. Measure & improve",
            "cycle-step7-desc": "Track indicators (SLA, CSAT, NPS, usage), analyze feedback, fix and evolve the solution in a continuous improvement mindset.",
            "kw-1": "Career transition into digital",
            "kw-2": "No-code Product Builder",
            "kw-3": "Digital transformation",
            "kw-4": "Generative AI",
            "kw-5": "Salesforce",
            "kw-6": "B2B SaaS",
            "kw-7": "Testing &amp; UAT",
            "kw-8": "Change management",
            "exp-new1-date": "06/2026 - present",
            "exp-new1-title": "Upskilling for digital careers",
            "exp-new1-org": "Self-directed learning and workshops",
            "exp-new1-li1": "<strong>Generative AI and prompting</strong>: Google AI courses (Coursera)",
            "exp-new1-li2": "Workshops and learning paths: <strong>Social Builder, Edflex, IBM SkillsBuild, Kokoroe</strong>",
            "exp-new1-li3": "Discovering <strong>no-code tools</strong> (Lovable) and automation",
            "exp-new1-li4": "Ongoing AI and no-code tech watch",
            "exp-new2-date": "01/2024 - 07/2026",
            "exp-new2-title": "Entrepreneurial project: eco-responsible accessories brand for women",
            "exp-new2-li1": "Project <strong>feasibility</strong> analysis and definition of the <strong>commercial strategy</strong>",
            "exp-new2-li2": "Design creation, material selection, <strong>supplier search and prototyping</strong>",
            "exp-new2-li3": "Training in <strong>digital strategy</strong> (SEO/SEA, Google Ads, WordPress site) and Online Sales Success (2024)",
            "cert-google-date": "2026",
            "cert-google-title": "Google AI Essentials & Google AI",
            "cert-google-org": "Google",
            "cert-google-li1": "Generative AI and prompting",
            "cert-google-li2": "Responsible use of AI",
            "cert-google-li3": "Everyday productivity gains",
            "cert-sf-admin-date": "2025",
            "cert-sf-admin-title": "Salesforce Certified Platform Administrator",
            "cert-sf-admin-org": "Salesforce",
            "cert-sf-admin-li1": "CRM platform configuration and administration",
            "cert-sf-admin-li2": "Objects, fields, security and access",
            "cert-sf-admin-li3": "Process automation",
            "cert-sf-admin-li4": "Reports and dashboards",
            "cert-sf-agentforce-date": "2025",
            "cert-sf-agentforce-title": "Salesforce Certified Agentforce Specialist",
            "cert-sf-agentforce-org": "Salesforce",
            "cert-sf-agentforce-li1": "AI agents and generative AI in Salesforce",
            "cert-sf-agentforce-li2": "Prompt Builder and use cases",
            "cert-sf-agentforce-li3": "Trust and responsible use of AI",
            "cert-gf-date": "2026",
            "cert-gf-title": "Digital Customer Success 2.0 & Customer Service Management",
            "cert-gf-org": "Generation France",
            "cert-gf-li1": "Digital customer care",
            "cert-gf-li2": "Customer Success 2.0",
            "cert-gf-li3": "Customer service management",
            "form-sjt-date": "2026–2027 · In progress",
            "form-sjt-title": "Product Builder No Code",
            "form-sjt-org": "SJT, Colombes",
            "form-sjt-text": "Training leading to a level 6 certification.<br><br>Design of no-code applications, automation and AI integration, from needs analysis to deployment, with particular attention to the accessibility and eco-design of digital services.",
            "form-m2i-date": "2025",
            "form-m2i-title": "Salesforce Functional Consultant",
            "form-m2i-org": "M2i Formation",
            "form-m2i-text": "Salesforce functional consultant training: needs analysis and platform configuration, leading to the Platform Administrator and Agentforce Specialist certifications.",
            "tools-g1": "CRM & customer support",
            "tools-g2": "Project management & collaboration",
            "tools-g3": "AI & no-code (discovery, self-taught)",
            "tools-g4": "Design & analysis",
            "home-discover-title": "Discover my profile",
                "home-card-qui-title": "<i class=\"fas fa-user mr-2\"></i>Who am I?",
                "home-card-qui-text": "My profile, project background and key results.",
                "home-card-apropos-title": "<i class=\"fas fa-lightbulb mr-2\"></i>About",
                "home-card-apropos-text": "My vision of digital technology serving real needs.",
                "home-card-parcours-title": "<i class=\"fas fa-route mr-2\"></i>Background",
                "home-card-parcours-text": "Experience, certifications and training.",
                "home-card-projet-title": "<i class=\"fas fa-rocket mr-2\"></i>Project",
                "home-card-projet-text": "BloomBird, started with Claude and finished on Lovable (SheBuilds).",
                "home-card-competences-title": "<i class=\"fas fa-screwdriver-wrench mr-2\"></i>Skills",
                "home-card-competences-text": "Languages and tools: CRM, project management, AI and no-code.",
                "home-card-personnalite-title": "<i class=\"fas fa-heart mr-2\"></i>Personality",
                "home-card-personnalite-text": "Soft skills, reading and work samples.",
                "cap-title-1": "Portfolio project:",
            "cap-title-2": "BloomBird",
            "cap-badge": "Started with Claude, finished on Lovable",
            "cap-text-1": "<strong>BloomBird</strong> helps people changing careers explore digital jobs (data, web, cybersecurity, support, cloud, project management, no-code, digital mediation...). Users describe their background or upload their CV, or chat with an AI advisor, and the app suggests job paths based on the skills they already have.",
            "cap-text-2": "I started the project with <strong>Claude</strong> under the name <em>Cap vers le Numérique</em>, then finished it on <strong>Lovable</strong> as part of <strong>SheBuilds by Lovable</strong> (Learning Edition, November 2026). I defined the need, the user journey and the rules, then guided AI to build and iterate on the application. Data is deleted with every new search, and the tool points users to a career guidance advisor to go further.",
            "cap-text-3": "<strong>Goal:</strong> to put the digital project cycle into practice, from understanding the need to adoption, with an app anyone can use.",
            "cap-btn-access-label": "Try BloomBird",
            "cap-access-note": "Free access. Please anonymize your CV before uploading it.",
            "cap-shebuilds-label": "Project built as part of",
            "cap-visual-img": "<img src=\"/Profil-No-code-IA/bloombird-shebuilds-en.webp\" width=\"720\" height=\"720\" loading=\"lazy\" alt=\"BloomBird home page, SheBuilds by Lovable Learning Edition visual\" class=\"w-full h-auto rounded-xl group-hover:scale-[1.02] transition duration-300\">",
            "cap-video-caption": "Click to open the app, free access"
        },
        "fr": {
            "meta-description": "Corinne Marsiac, plus de 10 ans d'expérience en SaaS B2B, en formation Product Builder No Code chez SJT. Recherche un stage de 140 heures : conception d'applications no code, automatisation, adoption des outils numériques et de l'IA.",
            "og-description": "Corinne Marsiac, plus de 10 ans d'expérience en SaaS B2B, en formation Product Builder No Code chez SJT. Recherche un stage de 140 heures : conception d'applications no code, automatisation, adoption des outils numériques et de l'IA.",
            "twitter-description": "Corinne Marsiac, plus de 10 ans d'expérience en SaaS B2B, en formation Product Builder No Code chez SJT. Recherche un stage de 140 heures : conception d'applications no code, automatisation, adoption des outils numériques et de l'IA.",
            "nav-qui": "Qui suis-je ?",
            "nav-apropos": "À Propos",
            "nav-parcours": "Parcours",
            "nav-projet": "Projet",
            "nav-competences": "Compétences",
            "nav-personnalite": "Personnalité",
            "nav-contact": "Contact",
            "nav-qui-mobile": "Qui suis-je ?",
            "nav-apropos-mobile": "À Propos",
            "nav-parcours-mobile": "Parcours",
            "nav-projet-mobile": "Projet",
            "nav-competences-mobile": "Compétences",
            "nav-personnalite-mobile": "Personnalité",
            "nav-contact-mobile": "Contact",
            "accueil-headline": "Comprendre un <span class=\"text-accent-400\">besoin</span>, concevoir une <span class=\"text-accent-400\">solution numérique</span>, accompagner son <span class=\"text-accent-400\">adoption</span>.",
            "accueil-subheadline": "<p>Forte de plus de 10 ans d’expérience en SaaS B2B, à l’interface entre clients, produit et équipes techniques, je me forme aujourd’hui au métier de <strong class=\"text-ink-200\">Product Builder No Code chez SJT</strong>.</p><p>Je recherche un <strong class=\"text-ink-200\">stage de 140 heures</strong> pour contribuer à la conception d’applications no code, à l’automatisation de processus ou à l’accompagnement des utilisateurs dans l’appropriation des outils numériques et de l’IA, avec une attention portée à l’accessibilité et à l’écoconception.</p><p>Mon objectif : évoluer vers les métiers de <strong class=\"text-ink-200\">Product Builder no-code</strong> ou de <strong class=\"text-ink-200\">Chargée d’adoption et des usages de l’IA</strong>.</p>",
            "accueil-contact-btn": "Échanger sur une opportunité de stage",
            "quisuisje-title": "Qui suis-je ?",
            "quisuisje-p1": "Professionnelle du SaaS B2B avec plus de 10 ans d’expérience, j’aime évoluer à l’interface de la relation client, du produit et de la technologie. C’est dans ce rôle de passerelle que je mobilise le mieux mes compétences : comprendre les besoins, les traduire en solutions fonctionnelles et accompagner les utilisateurs, du paramétrage jusqu’à l’adoption.",
            "quisuisje-p2": "Je complète aujourd’hui mon parcours par une formation de Product Builder no-code afin de concevoir des solutions numériques intégrant l’IA, utiles et adaptées aux usages.",
            "quisuisje-p3": "<strong class=\"text-ink-100\">Mon fil rouge : comprendre le besoin, contribuer à concevoir la solution et accompagner son adoption.</strong>",
            "expertise-care-title": "<span class=\"text-gradient\">Mon socle : projet digital &amp; fonctionnel</span>",
            "expertise-care-1-title": "Analyse du besoin & spécifications",
            "expertise-care-1-desc": "Recueil et analyse des besoins métier et réglementaires (DRH, DAF, responsables paie, SIRH) et rédaction de descriptions fonctionnelles en lien avec les équipes Produit.",
            "expertise-care-2-title": "Paramétrage, recette & mise en production",
            "expertise-care-2-desc": "Paramétrage SaaS, tests fonctionnels, non-régression et UAT avec jeux d'essai attendu/obtenu, suivi des anomalies dans Jira et suivi post-déploiement.",
            "expertise-care-3-title": "Pilotage & coordination",
            "expertise-care-3-desc": "Animation des COPIL, gestion des risques et coordination des parties prenantes : 90% des projets livrés dans les délais.",
            "expertise-title": "Adoption, relation client & numérique",
            "expertise-1-title": "Onboarding & Adoption",
            "expertise-1-text": "Onboarding, formation et accompagnement des utilisateurs, documentation et bases de connaissances pour accélérer l'adoption et la montée en autonomie.",
            "expertise-2-title": "Support expert & amélioration continue",
            "expertise-2-text": "Traitement de demandes complexes, escalades aux équipes techniques, suivi des SLA et analyse des irritants récurrents pour améliorer la qualité de service et le produit.",
            "expertise-3-title": "IA, no-code & automatisation",
            "expertise-3-text": "En autoformation depuis juin 2026 : IA générative et prompting, découverte des outils no-code et de l'automatisation, veille technologique.",
            "impact-title-1": "Impact",
            "impact-title-2": "chiffré",
            "impact-subtitle": "Un aperçu des indicateurs de performance et des succès quantifiables. Cliquez pour en savoir plus.",
            "impact-nps-label": "NPS de la BU",
            "impact-projects-label": "Projets livrés à temps",
            "impact-csat-label": "CSAT France",
            "impact-finance-label": "Impact financier client",
            "apropos-title-1": "Ma Vision",
            "apropos-title-2": "du numérique au service des usages",
            "apropos-p1": "Mon fil rouge : <strong>comprendre un besoin</strong>, contribuer à la <strong>conception d'une solution numérique</strong> et accompagner son <strong>adoption</strong>. Après plus de 10 ans à l'interface entre clients, équipes techniques et produit, je souhaite compléter ce socle fonctionnel par des compétences en <strong>no-code, automatisation et intelligence artificielle</strong>, afin de concevoir et de déployer des solutions utiles et adaptées aux usages.",
            "apropos-p2": "Je suis convaincue que <strong>la technologie ne crée de la valeur que si ses utilisateurs se l'approprient</strong>. Je recherche aujourd'hui un <strong>stage de 140 heures</strong>, dans le cadre de ma formation Product Builder No Code chez SJT, pour évoluer vers les métiers de <strong>Product Builder no code</strong> ou de <strong>Chargée d'adoption et des usages de l'IA</strong>.",
            "parcours-title-1": "Mon Parcours",
            "parcours-exp-title": "<i class=\"fas fa-briefcase\"></i> Expériences",
            "parcours-formation-title": "<i class=\"fas fa-certificate\"></i> Certifications",
            "parcours-education-title": "<i class=\"fas fa-graduation-cap\"></i> Formations",
            "parcours-nav-formations": "Formations",
            "parcours-nav-experiences": "Expériences",
            "parcours-nav-certifications": "Certifications",
            "parcours-nav-apprentissages": "Apprentissages complémentaires",
            "parcours-learning-title": "<i class=\"fas fa-lightbulb\"></i> Apprentissages complémentaires",
            "exp1-title": "Payroll Implementation Project Manager",
            "exp1-desc": "Leader mondial des solutions de gestion de la paie et des ressources humaines, ADP accompagne plus de 1 million de clients dans plus de 140 pays, de la PME aux grandes entreprises internationales.",
            "exp1-li1": "<strong>Analyse des besoins</strong> des clients",
            "exp1-li2": "<strong>Rédaction des spécifications techniques</strong>",
            "exp1-li3": "Animation de <strong>comités de projet</strong>",
            "exp1-li4": "<strong>Paramétrage</strong> des portails clients",
            "exp1-li5": "<strong>Testing, mise en production</strong>, suivi post-déploiement",
            "exp1-li6": "<strong>Onboarding des utilisateurs, formations à distance</strong>",
            "exp1-li7": "Gestion du backlog client suivant le <strong>SLA</strong>",
            "exp1-res": "Résultats : 90% des projets livrés dans les délais, CSAT de 70% (Périmètre France)",
            "exp2-title": "Local Payroll Account Manager",
            "exp2-desc": "Leader mondial des solutions de gestion de la paie et des ressources humaines, ADP accompagne plus de 1 million de clients dans plus de 140 pays, de la PME aux grandes entreprises internationales.",
            "exp2-li1": "<strong>Production mensuelle</strong> de 400 paies multi-conventions",
            "exp2-li2": "<strong>Onboarding</strong> des utilisateurs",
            "exp2-li3": "<strong>Support expert et customer care</strong>",
            "exp2-li4": "<strong>Suivi proactif</strong> clients via des monthly review et <strong>QBR</strong>",
            "exp2-li5": "<strong>Upsell/cross-sell</strong> => MRR",
            "exp2-li6": "Prestations <strong>add-ons/out-of-scope</strong> => <strong>MRR</strong>",
            "exp2-res": "Résultats : Transformation d'un détracteur en promoteur, 100k€ de crédits URSSAF récupérés.",
            "exp3-title": "Gestionnaire paie",
            "exp3-desc": "Éditeur français de solutions SaaS dédiées à la gestion de la paie et des RH, Nibelis accompagne plusieurs milliers d’entreprises dans la digitalisation et la conformité de leurs processus RH.",
            "exp3-li1": "Gestion d’un portefeuille de 300 paies",
            "exp3-li2": "<strong>Customer care et support de premier niveau</strong> auprès des clients",
            "exp3-li3": "<strong>Vulgarisation des sujets</strong> réglementaires auprès d’interlocuteurs non spécialistes",
            "exp3-li4": "Suivi proactif des demandes clients",
            "exp3-li5": "<strong>Remontée des feedbacks</strong>",
            "exp3-li6": "<strong>Paramétrage de base et mise à jour de la solution</strong>",
            "exp4-title": "Assistante RH",
            "exp4-desc": "Entreprise spécialisée dans le levage, la manutention lourde et le transport exceptionnel, intégrée au Groupe Bovis, acteur majeur du déménagement industriel et de la logistique technique en France et en Europe.",
            "exp4-li1": "Recueil, fiabilisation et transmission de données sociales",
            "exp4-li2": "<strong>Suivi individualisé</strong> des collaborateurs",
            "exp4-li3": "Collaboration transversale avec le Directeur de site, la DAF, la Paie et la Comptabilité",
            "exp5-title": "Conseillère bancaire à distance",
            "exp5-desc": "Banque coopérative régionale, filiale du groupe Crédit Agricole, le CANE compte plus de 4000 collaborateurs et accompagne particuliers, professionnels et entreprises sur l’ensemble des besoins bancaires et financiers.",
            "exp5-li1": "<strong>Traitement des demandes des clients</strong>",
            "exp5-li2": "Conseil et vente de produits bancaires",
            "exp5-li3": "<strong>Détection d’opportunités de cross-sell et d’upsell</strong>",
            "exp5-li4": "<strong>Contrôle des pièces pour conformité</strong>",
            "exp5-li5": "Suivi administratif et mise à jour des dossiers clients",
            "form1-title": "Customer Success Manager Bootcamp",
            "form1-li1": "Stratégies d’onboarding, d’adoption, de rétention et d’expansion",
            "form1-li2": "Suivi et analyse des KPIs : NPS, CSAT, TTV, DAU/WAU, Churn, MRR/ARR, NRR",
            "form1-li3": "Identification et activation des leviers de croissance : upsell, cross-sell, renouvellement, parrainage",
            "form1-li4": "Outils opérationnels : personas, Customer Journey Maps, Health Scores et playbooks",
            "form1-li5": "Workflows d’automatisation pour améliorer l’efficacité et l’expérience client",
            "form3-title": "Certified Customer Success Manager Level 1",
            "form3-li1": "Structuration du rôle de CSM dans l'organisation.",
            "form3-li2": "Mise en place d'un onboarding client efficace.",
            "form3-li3": "Prévention du churn & gestion des risques.",
            "form3-li4": "Création de plan de succès client et suivi de l'adoption.",
            "form-intercom-title": "Intercom Fundamentals for Support Agents",
            "form-intercom-li1": "Support client",
            "form-intercom-li2": "Communication Client multicanal",
            "form-intercom-li3": "Chatbots",
            "form-intercom-li4": "Automatisation via macros",
            "form-intercom-li5": "Service Clientèle",
            "form-intercom-manager-title": "Intercom Fundamentals for Support Managers",
            "form-intercom-manager-li1": "Support client",
            "form-intercom-manager-li2": "Hiérarchiser la charge de travail",
            "form-intercom-manager-li3": "Accords de niveau de service (SLA)",
            "form-intercom-manager-li4": "Automatisation via macros",
            "form-intercom-manager-li5": "Efficacité organisationnelle",
            "form-intercom-manager-li6": "Communication Client multicanal",
            "form4-title": "Stratégie digitale",
            "form4-text": "Marketing digital, E-commerce, ROI, forecast, SEO, Google Ads, Expérience utilisateurs.",
            "form5-title": "Certificat de Gestion de projet",
            "form5-li1": "Planification",
            "form5-li2": "Gestion des risques",
            "form5-li3": "Prévisions",
            "form5-li4": "SWOT",
            "form5-li5": "PDCA",
            "form5-li6": "Matrice RACI",
            "form6-title": "Formation de Gestionnaire Paie",
            "form6-school": "IFOCOP (Mention Très Bien)",
            "form6-text": "Paie, administration du personnel, Droit social, masse salariale, GPEC, veille paie/RH.",
            "form7-title": "Master 2 Management",
            "form7-school": "Université de Reims",
            "form7-text": "Marketing, techniques de vente, outils qualité, amélioration continue, Supply chain management, analyse de données.",
            "reussite-btn": "Voir le cas détaillé : un déploiement SaaS de bout en bout",
            "softskills-title-1": "Des Soft Skills qui Font la",
            "softskills-title-2": "Différence",
            "softskill-1": "<i class=\"fas fa-heart\"></i> Intelligence Émotionnelle",
            "softskill-2": "<i class=\"fas fa-lightbulb\"></i> Proactivité & Orientation Solution",
            "softskill-3": "<i class=\"fas fa-magnifying-glass-chart\"></i> Esprit d’Analyse & Adaptabilité",
            "softskill-4": "<i class=\"fas fa-users\"></i> Collaboration & Communication",
            "competences-title-1": "Compétences",
            "competences-title-2": "& Outils",
            "competences-langues-title": "Langues",
            "competences-langue-fr": "Français : Langue maternelle",
            "competences-langue-en": "Anglais : Professionnel (B2)",
            "competences-outils-title": "<i class=\"fas fa-tools\"></i> Stack d'outils",
            "plus-sur-moi-title-1": "En",
            "plus-sur-moi-title-2": "savoir plus",
            "plus-sur-moi-title-3": "sur moi",
            "plus-sur-moi-accroche": "Parce que derrière un CV se cache une personnalité.",
            "plus-sur-moi-btn": "Plus de détails",
            "plus-sur-moi-si-jetais": "Si j'étais...",
            "si-jetais-1": "<i class=\"fas fa-fan w-5 text-center text-brand-300\"></i> Une fleur : le lotus",
            "si-jetais-2": "<i class=\"fas fa-plane w-5 text-center text-brand-300\"></i> Une destination : la Martinique",
            "si-jetais-3": "<i class=\"fas fa-feather w-5 text-center text-brand-300\"></i> Un personnage : Tornade des X-Men",
            "si-jetais-4": "<i class=\"fas fa-anchor w-5 text-center text-brand-300\"></i> Un dessin animé : One Piece",
            "si-jetais-5": "<i class=\"fas fa-paw w-5 text-center text-brand-300\"></i> Un animal : le loup",
            "plus-sur-moi-hobbies": "Centres d'intérêt & Hobbies",
            "hobby-1-title": "🍰 Pâtisserie antillaise",
            "hobby-1-text": "Cuisiner, et surtout pâtisser, est pour moi une véritable source de détente. J'aime expérimenter, mêler les saveurs, et surtout partager mes créations avec mes proches.",
            "hobby-2-title": "🌸 Culture japonaise & Mangas",
            "hobby-2-text": "Depuis l'enfance, l'Asie me fascine. Mon goût pour les mangas et les animés s'est affiné avec le temps, notamment à travers les œuvres poétiques du studio Ghibli ou les aventures épiques de One Piece.",
            "hobby-3-title": "🤖 Innovation tech (IA, no-code)",
            "hobby-3-text": "L'IA, le no-code et l'automatisation sont des leviers qui transforment nos façons de travailler. J'y vois une formidable opportunité de simplification, de productivité et de créativité.",
            "hobby-6-title": "🎮 Jeux vidéo",
            "hobby-6-text": "Autrefois passionnée de RPG en ligne pour l'aspect stratégique et l'esprit de communauté, je privilégie aujourd'hui des jeux familiaux, propices aux rires partagés.",
            "contact-title-1": "Envie d’",
            "contact-title-2": "échanger",
            "contact-growth-question": "Vous proposez un stage de 140 heures en conception d'applications no code, en automatisation ou en accompagnement à l'adoption des outils numériques et de l'IA ?",
            "contact-download-cv": "Télécharger mon CV",
            "contact-booking": "Contactez-moi",
            "footer-text": "© 2026 Corinne MARSIAC. Tous droits réservés. Made with 🩷",
            "modal-reussite-title": "Un déploiement SaaS de bout en bout : 90% des projets livrés dans les délais",
            "modal-nps-label": "Livrés à temps",
            "modal-reussite-contexte-title": "Le Contexte",
            "modal-reussite-contexte-text": "Chez ADP France, j'ai piloté des projets de déploiement de solutions SaaS RH &amp; paie pour des clients Mid-Market. Les besoins fonctionnels et réglementaires étaient exprimés par les DRH, DAF et responsables paie, avec parfois des intégrations tierces (GTA) à coordonner entre plusieurs équipes et prestataires.",
            "modal-reussite-actions-title": "Mes Actions",
            "modal-reussite-actions-list": "<li><strong>Cadrage :</strong> analyse des besoins, descriptions fonctionnelles en lien avec les équipes Produit, animation du kick-off et des COPIL pour suivre les priorités et les risques.</li><li><strong>Paramétrage &amp; recette :</strong> paramétrage de l'environnement client, jeux d'essai (attendu vs obtenu), tests de non-régression et UAT avant la mise en production, anomalies suivies et escaladées via Jira.</li><li><strong>Mise en production &amp; adoption :</strong> validation de la première paie avant passation au support, formation à distance des utilisateurs et création de guides de bonnes pratiques pour les équipes internes.</li><li><strong>Gestion d'un client à risque :</strong> migration accélérée hors processus standard et prise en charge renforcée pour stabiliser la relation.</li>",
            "modal-reussite-resultats-title": "Les Résultats",
            "modal-reussite-resultats-list": "<li><span class=\"font-bold text-green-400\">Délais :</span> 90% des projets livrés dans les délais.</li><li><span class=\"font-bold text-green-400\">Satisfaction :</span> CSAT de 70% (périmètre France).</li><li><span class=\"font-bold text-green-400\">Rétention :</span> migration d'un client à risque menée sans perte de compte.</li><li><span class=\"font-bold text-green-400\">Autonomie :</span> guides de bonnes pratiques partagés pour renforcer l'efficacité des équipes internes.</li>",
            "svg-cycle-title1": "Cycle projet",
            "svg-cycle-title2": "numérique",
            "svg-cycle-cta": "(Cliquer pour voir)",
            "svg-text-1": "Comprendre",
            "svg-text-2": "Concevoir",
            "svg-text-3": "Construire",
            "svg-text-4": "Tester",
            "svg-text-5": "Former & déployer",
            "svg-text-6": "Adopter",
            "cycle-modal-title": "Cycle d'un projet numérique : du besoin à l'adoption",
            "cycle-step1-title": "1. Comprendre le besoin",
            "cycle-step1-desc": "Recueillir et analyser les besoins métier et les règles de gestion auprès des utilisateurs et des décideurs. Identifier les irritants, les contraintes réglementaires et les objectifs à atteindre.",
            "cycle-step2-title": "2. Concevoir, cadrer & prototyper",
            "cycle-step2-desc": "Formaliser le besoin dans des descriptions fonctionnelles, prioriser, planifier et aligner les parties prenantes (métiers, produit, équipes techniques). Valider une maquette ou un prototype avec les utilisateurs avant de construire, et prévoir dès maintenant la formation et la communication.",
            "cycle-step3-title": "3. Construire & paramétrer",
            "cycle-step3-desc": "Paramétrer la solution selon les règles métier (SaaS, CRM Salesforce) et, demain, construire avec des outils no-code et d'automatisation que je découvre actuellement. Préparer en parallèle les supports de formation et la documentation (guides, tutoriels).",
            "cycle-step4-title": "4. Tester & recetter",
            "cycle-step4-desc": "Préparer des jeux d'essai (attendu / obtenu), réaliser les tests fonctionnels, de non-régression et la recette utilisateur (UAT), qualifier et suivre les anomalies dans Jira.",
            "cycle-step5-desc": "Former les utilisateurs avant le démarrage, planifier la mise en production, préparer le basculement et traiter les premières anomalies pour sécuriser le lancement.",
            "cycle-step6-title": "6. Accompagner l'adoption",
            "cycle-step6-desc": "Soutenir les utilisateurs après le démarrage (support, documentation, réponses aux questions), recueillir leurs retours et renforcer l'usage pour atteindre rapidement la première valeur.",
            "welcome-email-modal-title": "Template d'E-mail de Bienvenue (Mid-touch)",
            "welcome-ab-test-title": "Options pour l'objet (A/B Test) :",
            "welcome-ab-test-1": "<span>Bienvenue chez [Nom du service], [Prénom] – Votre compte est prêt !</span>",
            "welcome-ab-test-2": "<span>Bien démarrer avec [Nom du service] : vos 3 premières étapes</span>",
            "welcome-ab-test-3": "<span>[Prénom], faisons connaissance et lançons votre projet</span>",
            "welcome-greeting": "Cher(e) [Prénom],",
            "welcome-intro": "Bienvenue chez [Nom du service] ! 🎉",
            "welcome-goal": "Vous avez franchi le premier pas pour <strong>[objectif du service, ex. créer un CV interactif qui se démarque]</strong>.",
            "welcome-csm-intro": "Je suis [Votre nom], votre Customer Success Manager. Mon rôle est de vous garantir une expérience exceptionnelle et de vous aider à atteindre vos objectifs le plus rapidement possible.",
            "welcome-options-intro": "👉 Pour bien commencer, vous avez deux options :",
            "welcome-option1-title": "🔹 1. Avancer en autonomie",
            "welcome-option1-desc": "Connectez-vous et suivez ces 3 étapes simples :",
            "welcome-option1-step1": "<strong>Étape 1 :</strong> Choisissez un template",
            "welcome-option1-step2": "<strong>Étape 2 :</strong> Remplissez vos informations",
            "welcome-option1-step3": "<strong>Étape 3 :</strong> Partagez votre lien unique",
            "welcome-option1-resources": "Ressources utiles :",
            "welcome-option1-link1": "Guide de démarrage rapide →",
            "welcome-option1-link2": "Documentation en ligne →",
            "welcome-option1-link3": "Centre d'aide →",
            "welcome-option2-title": "🔹 2. Préférer un accompagnement",
            "welcome-option2-desc1": "Je suis [Prénom Nom], votre Customer Success Manager dédié.",
            "welcome-option2-desc2": "Je vous propose un court appel (15-20 min) pour :",
            "welcome-option2-li1": "Comprendre vos objectifs prioritaires",
            "welcome-option2-li2": "Vous guider sur les fonctionnalités clés",
            "welcome-option2-li3": "Répondre à vos questions en direct",
            "welcome-option2-btn": "Réservez votre créneau",
            "welcome-closing": "Quel que soit votre choix, nous avons hâte de vous voir réussir avec [Nom du service] ! 🚀",
            "welcome-signoff1": "À très bientôt,",
            "welcome-signoff2": "[Prénom Nom]",
            "onboarding-modal-title": "Check-lists de l'onboarding",
            "timeline-modal-title": "Timeline d'Onboarding",
            "timeline-week1-title": "Semaine 1 : Accueil du client",
            "timeline-week1-li1": "Envoyer l'e-mail de bienvenue",
            "timeline-week1-li2": "Planifier une réunion d'introduction",
            "timeline-week1-li3": "Collecter les informations du client",
            "timeline-week2-title": "Semaine 2 : Processus de setup",
            "timeline-week2-li1": "Mener la réunion d'introduction",
            "timeline-week2-li2": "Aider avec le processus de setup",
            "timeline-week2-li3": "Partager les ressources d'onboarding",
            "timeline-week3-title": "Semaine 3 : Formation et exemples",
            "timeline-week3-li1": "Organiser une session de formation en direct",
            "timeline-week3-li2": "Partager des études de cas",
            "timeline-week3-li3": "Permettre des sessions 1:1",
            "timeline-week4-title": "Semaine 4 : Intégration et support",
            "timeline-week4-li1": "Fournir une assistance à l'intégration",
            "timeline-week4-li2": "Présenter les options de personnalisation",
            "timeline-week4-li3": "Prévoir du temps pour le support technique",
            "timeline-week5-title": "Semaine 5 – Questions et feedback",
            "timeline-week5-li1": "Faire un suivi pour répondre aux questions en suspens",
            "timeline-week5-li2": "Mettre en avant l'accès aux canaux de support",
            "timeline-week5-li3": "Collecter les retours sur le processus d'onboarding",
            "steps-modal-title": "Les étapes d'un onboarding Client (Mid-Touch/High Touch)",
            "steps-step1-title": "PREMIÈRE PRISE DE CONTACT",
            "steps-step1-desc": "E-mail de bienvenue & planification du kick-off.",
            "steps-step2-title": "RÉUNION DE KICK-OFF",
            "steps-step2-desc": "Aligner les attentes & définir les objectifs.",
            "steps-step3-title": "FORMATION INITIALE",
            "steps-step3-desc": "Présenter les fonctionnalités clés & les bonnes pratiques.",
            "steps-step4-title": "ACCOMPAGNEMENT PROACTIF",
            "steps-step4-desc": "Suivi régulier & partage de ressources.",
            "steps-step5-title": "PREMIER BILAN",
            "steps-step5-desc": "Mesurer les premiers succès & identifier les blocages.",
            "steps-step6-title": "VERS L'AUTONOMIE",
            "steps-step6-desc": "Encourager l'exploration & valoriser les réussites.",
            "low-touch-modal-title": "Les étapes essentielles de l'onboarding client (Low-Touch)",
            "low-touch-modal-subtitle": "Aidez vos clients à tirer de la valeur de votre produit dès le premier jour grâce à un parcours simple et engageant.",
            "low-touch-step1-title": "Inscription facile",
            "low-touch-step1-desc": "Le voyage commence dès l'inscription. Rendez cette étape rapide et intuitive pour que vos clients accèdent sans effort à votre solution.",
            "low-touch-step2-title": "Un email de bienvenue personnalisé",
            "low-touch-step2-desc": "Souhaitez la bienvenue à vos clients et guidez-les vers la prochaine étape. Montrez-leur que vous êtes là pour les accompagner dès le départ.",
            "low-touch-step3-title": "Première connexion réussie",
            "low-touch-step3-desc": "La première impression compte : proposez une visite guidée ou une démonstration interactive pour rassurer vos clients et leur donner envie d'aller plus loin.",
            "low-touch-step4-title": "Un apprentissage fluide",
            "low-touch-step4-desc": "Offrez des tutoriels simples et des ressources interactives qui permettent à vos clients de devenir rapidement autonomes et confiants dans l'usage de votre produit.",
            "low-touch-step5-title": "Engagement et support continus",
            "low-touch-step5-desc": "Aidez vos clients à tirer le meilleur parti de votre produit sur la durée. Envoyez des emails de suivi, partagez des conseils pratiques et des ressources utiles, et restez disponibles via votre support client pour les accompagner à chaque étape.",
            "onboarding-nav-title": "Navigation",
            "onboarding-nav-link1": "<i class=\"fas fa-tasks w-6 text-center mr-3\"></i>Check-list Formation",
            "onboarding-nav-link2": "<i class=\"fas fa-cogs w-6 text-center mr-3\"></i>Check-list Tech Stack",
            "onboarding-checklist-formation-title": "Check-list des ressources de formation",
            "onboarding-checklist-item1-title": "E-mail de bienvenue client",
            "onboarding-checklist-item1-desc": "Aide à établir une relation et lance le processus d'onboarding.",
            "onboarding-checklist-item2-title": "Guide d'onboarding interne",
            "onboarding-checklist-item2-desc": "Synchronise l'équipe avec des étapes détaillées sur l'ensemble du processus.",
            "onboarding-checklist-item3-title": "Webinaires et sessions de formation",
            "onboarding-checklist-item3-desc": "Permettent aux clients de découvrir le produit en interagissant avec votre équipe.",
            "onboarding-checklist-item4-title": "Base de connaissances avec FAQ",
            "onboarding-checklist-item4-desc": "Fournit un point de référence pour des réponses rapides aux questions courantes.",
            "onboarding-checklist-item5-title": "Tutoriels vidéo ou walkthroughs",
            "onboarding-checklist-item5-desc": "Option pour les clients qui préfèrent un apprentissage à leur propre rythme.",
            "onboarding-checklist-item6-title": "Trackers de progression client",
            "onboarding-checklist-item6-desc": "Permet à l'équipe de suivre l'avancement de l'onboarding.",
            "onboarding-checklist-item7-title": "Mécanismes de feedback",
            "onboarding-checklist-item7-desc": "Système pour accepter et traiter le retour des clients sur le processus.",
            "onboarding-checklist-tech-title": "Check-list de la Tech Stack",
            "onboarding-techlist-item1-title": "Accès client",
            "onboarding-techlist-item1-desc": "Assurez-vous que votre client dispose du bon accès aux logiciels ou services achetés et que les identifiants de connexion sont valides.",
            "onboarding-techlist-item2-title": "Identifier les besoins d'intégration",
            "onboarding-techlist-item2-desc": "Si le client a besoin d'un logiciel d'intégration, vérifiez que les outils sont disponibles et fournissez les instructions nécessaires.",
            "onboarding-techlist-item3-title": "Vérifier les prérequis système",
            "onboarding-techlist-item3-desc": "Avant d'utiliser vos logiciels ou services, vérifiez que le matériel de votre client répond bien à toutes les exigences système.",
            "onboarding-techlist-item4-title": "Accès aux ressources de formation",
            "onboarding-techlist-item4-desc": "Assurez-vous que votre client puisse accéder à toutes les ressources de formation ou à la documentation disponibles pour l'onboarding.",
            "onboarding-techlist-item5-title": "Canaux de support",
            "onboarding-techlist-item5-desc": "Des canaux de support doivent être disponibles pour vos clients en cas de problème ou de questions lors du démarrage.",
            "onboarding-techlist-item6-title": "Mesures de sécurité",
            "onboarding-techlist-item6-desc": "Protégez vos clients et votre équipe en veillant à ce que les deux parties appliquent les bonnes pratiques de sécurité. (Pensez à fournir des directives.)",
            "onboarding-techlist-item7-title": "Rapports et feedback",
            "onboarding-techlist-item7-desc": "Utilisez un logiciel de reporting pour surveiller les problèmes potentiels dans la plateforme tout en permettant aux clients de donner leur feedback directement.",
            "accueil-job-title": "RECHERCHE DE STAGE · NO CODE &amp; ADOPTION IA",
            "svg-text-7": "Améliorer",
            "cycle-step5-title": "5. Former & déployer",
            "cycle-step7-title": "7. Mesurer & améliorer",
            "cycle-step7-desc": "Suivre les indicateurs (SLA, CSAT, NPS, usage), analyser les retours, corriger et faire évoluer la solution dans une logique d'amélioration continue.",
            "kw-1": "Reconversion numérique",
            "kw-2": "Product Builder no code",
            "kw-3": "Transformation digitale",
            "kw-4": "IA générative",
            "kw-5": "Salesforce",
            "kw-6": "SaaS B2B",
            "kw-7": "Recette &amp; UAT",
            "kw-8": "Conduite du changement",
            "exp-new1-date": "06/2026 - à ce jour",
            "exp-new1-title": "Montée en compétences vers les métiers du numérique",
            "exp-new1-org": "Autoformation et ateliers",
            "exp-new1-li1": "<strong>IA générative et prompting</strong> : parcours Google AI (Coursera)",
            "exp-new1-li2": "Ateliers et parcours : <strong>Social Builder, Edflex, IBM SkillsBuild, Kokoroe</strong>",
            "exp-new1-li3": "Découverte des <strong>outils no-code</strong> (Lovable) et de l'automatisation",
            "exp-new1-li4": "Veille technologique IA et no-code",
            "exp-new2-date": "01/2024 - 07/2026",
            "exp-new2-title": "Projet entrepreneurial : marque d'accessoires éco-responsables pour femmes",
            "exp-new2-li1": "Analyse de la <strong>faisabilité</strong> du projet et définition de la <strong>stratégie commerciale</strong>",
            "exp-new2-li2": "Conception des designs, choix des matériaux, <strong>recherche de fournisseurs et prototypage</strong>",
            "exp-new2-li3": "Formation en <strong>stratégie digitale</strong> (SEO/SEA, Google Ads, site WordPress) et Online Sales Success (2024)",
            "cert-google-date": "2026",
            "cert-google-title": "Google AI Essentials & Google AI",
            "cert-google-org": "Google",
            "cert-google-li1": "IA générative et prompting",
            "cert-google-li2": "Utilisation responsable de l'IA",
            "cert-google-li3": "Gains de productivité au quotidien",
            "cert-sf-admin-date": "2025",
            "cert-sf-admin-title": "Salesforce Certified Platform Administrator",
            "cert-sf-admin-org": "Salesforce",
            "cert-sf-admin-li1": "Configuration et administration de la plateforme CRM",
            "cert-sf-admin-li2": "Objets, champs, sécurité et accès",
            "cert-sf-admin-li3": "Automatisation des processus",
            "cert-sf-admin-li4": "Rapports et tableaux de bord",
            "cert-sf-agentforce-date": "2025",
            "cert-sf-agentforce-title": "Salesforce Certified Agentforce Specialist",
            "cert-sf-agentforce-org": "Salesforce",
            "cert-sf-agentforce-li1": "Agents IA et IA générative dans Salesforce",
            "cert-sf-agentforce-li2": "Prompt Builder et cas d'usage",
            "cert-sf-agentforce-li3": "Confiance et usage responsable de l'IA",
            "cert-gf-date": "2026",
            "cert-gf-title": "Digital Customer Success 2.0 & Customer Service Management",
            "cert-gf-org": "Generation France",
            "cert-gf-li1": "Customer care digital",
            "cert-gf-li2": "Customer Success 2.0",
            "cert-gf-li3": "Management de la relation client",
            "form-sjt-date": "2026–2027 · En cours",
            "form-sjt-title": "Product Builder No Code",
            "form-sjt-org": "SJT, Colombes",
            "form-sjt-text": "Formation préparant à une certification de niveau 6.<br><br>Conception d’applications no code, automatisation et intégration de l’IA, de l’analyse du besoin au déploiement, avec une attention portée à l’accessibilité et à l’écoconception des services numériques.",
            "form-m2i-date": "2025",
            "form-m2i-title": "Consultant Fonctionnel Salesforce",
            "form-m2i-org": "M2i Formation",
            "form-m2i-text": "Formation de consultant fonctionnel Salesforce : analyse des besoins et configuration de la plateforme, avec obtention des certifications Platform Administrator et Agentforce Specialist.",
            "tools-g1": "CRM & support client",
            "tools-g2": "Gestion de projet & collaboration",
            "tools-g3": "IA & no-code (découverte, en autoformation)",
            "tools-g4": "Création & analyse",
            "home-discover-title": "Découvrir mon profil",
                "home-card-qui-title": "<i class=\"fas fa-user mr-2\"></i>Qui suis-je ?",
                "home-card-qui-text": "Mon profil, mon socle projet et mes résultats chiffrés.",
                "home-card-apropos-title": "<i class=\"fas fa-lightbulb mr-2\"></i>À propos",
                "home-card-apropos-text": "Ma vision du numérique au service des usages.",
                "home-card-parcours-title": "<i class=\"fas fa-route mr-2\"></i>Parcours",
                "home-card-parcours-text": "Expériences, certifications et formations.",
                "home-card-projet-title": "<i class=\"fas fa-rocket mr-2\"></i>Projet",
                "home-card-projet-text": "BloomBird, démarré avec Claude et finalisé sur Lovable (SheBuilds).",
                "home-card-competences-title": "<i class=\"fas fa-screwdriver-wrench mr-2\"></i>Compétences",
                "home-card-competences-text": "Langues et outils : CRM, gestion de projet, IA et no-code.",
                "home-card-personnalite-title": "<i class=\"fas fa-heart mr-2\"></i>Personnalité",
                "home-card-personnalite-text": "Soft skills, lectures et réalisations.",
                "cap-title-1": "Projet portfolio :",
            "cap-title-2": "BloomBird",
            "cap-badge": "Démarré avec Claude, finalisé sur Lovable",
            "cap-text-1": "<strong>BloomBird</strong> aide les personnes en reconversion à explorer les métiers du numérique (data, web, cybersécurité, support, cloud, gestion de projet, no-code, médiation numérique...). On décrit son parcours ou on importe son CV, ou on échange avec un conseiller IA, et l'application propose des pistes de métiers à partir des compétences déjà acquises.",
            "cap-text-2": "J'ai démarré le projet avec <strong>Claude</strong> sous le nom <em>Cap vers le Numérique</em>, puis je l'ai finalisé sur <strong>Lovable</strong> dans le cadre de <strong>SheBuilds by Lovable</strong> (Learning Edition, novembre 2026). J'ai défini le besoin, le parcours utilisateur et les règles, puis piloté l'IA pour construire et faire évoluer l'application. Les données sont supprimées à chaque nouvelle recherche, et l'outil oriente vers un conseiller en évolution professionnelle pour aller plus loin.",
            "cap-text-3": "<strong>Objectif :</strong> mettre en pratique le cycle d'un projet numérique, de la compréhension du besoin à l'adoption, avec une application utilisable par tous.",
            "cap-btn-access-label": "Tester BloomBird",
            "cap-access-note": "Accès libre. Pensez à anonymiser votre CV avant de l'importer.",
            "cap-shebuilds-label": "Projet réalisé dans le cadre de",
            "cap-visual-img": "<img src=\"/Profil-No-code-IA/bloombird-shebuilds-fr.webp\" width=\"720\" height=\"720\" loading=\"lazy\" alt=\"Page d'accueil de BloomBird, visuel SheBuilds by Lovable Learning Edition\" class=\"w-full h-auto rounded-xl group-hover:scale-[1.02] transition duration-300\">",
            "cap-video-caption": "Cliquez pour ouvrir l'application, en accès libre"
        }
    };

    function toggleLanguage() {
        const currentLang = document.documentElement.lang;
        const newLang = currentLang === 'fr' ? 'en' : 'fr';
        document.documentElement.lang = newLang;
        try { localStorage.setItem('lang', newLang); } catch (e) {}

        // Mettre à jour les balises meta de description
        const metaDescriptions = {
            'meta-description': translations[newLang]['meta-description'],
            'og-description': translations[newLang]['og-description'],
            'twitter-description': translations[newLang]['twitter-description']
        };

        for (const id in metaDescriptions) {
            const element = document.getElementById(id);
            if (element) {
                element.setAttribute('content', metaDescriptions[id]);
            }
        }

        for (const id in translations[newLang]) {
            const element = document.getElementById(id);
            if (element && !metaDescriptions.hasOwnProperty(id)) { // Ne pas réécrire les metas ici
                element.innerHTML = translations[newLang][id];
            }
        }
        
        // Re-initialize carousels to update content and alt texts
        initializeAllCarousels();

        const flagDesktop = document.getElementById('translate-flag-desktop');
        const flagMobile = document.getElementById('translate-flag-mobile');
        const buttonDesktop = document.getElementById('translate-button-desktop');
        const buttonMobile = document.getElementById('translate-button-mobile');

        if (newLang === 'en') {
            flagDesktop.src = 'https://flagcdn.com/w20/fr.png';
            flagDesktop.alt = 'Drapeau Français';
            flagMobile.src = 'https://flagcdn.com/w20/fr.png';
            flagMobile.alt = 'Drapeau Français';
            buttonDesktop.setAttribute('aria-label', 'Changer la langue en français');
            buttonMobile.setAttribute('aria-label', 'Changer la langue en français');
        } else {
            flagDesktop.src = 'https://flagcdn.com/w20/gb.png';
            flagDesktop.alt = 'English Flag';
            flagMobile.src = 'https://flagcdn.com/w20/gb.png';
            flagMobile.alt = 'English Flag';
            buttonDesktop.setAttribute('aria-label', 'Switch language to English');
            buttonMobile.setAttribute('aria-label', 'Switch language to English');
        }
    }
    
    function initializeAllCarousels() {
         initializeCarousel({
            containerId: 'book-carousel-container',
            prevBtnId: 'book-carousel-prev',
            nextBtnId: 'book-carousel-next',
            dotsId: 'book-dots',
            data: bookData,
            renderItemFn: renderBookItem,
            openModalFn: openBookModal
        });

        initializeCarousel({
            containerId: 'portfolio-carousel-container',
            prevBtnId: 'portfolio-carousel-prev',
            nextBtnId: 'portfolio-carousel-next',
            dotsId: 'portfolio-dots',
            data: portfolioData,
            renderItemFn: renderPortfolioItem,
            openModalFn: openOnboardingModal
        });
    }

    document.addEventListener('DOMContentLoaded', initializeAllCarousels);
    document.getElementById('translate-button-desktop').addEventListener('click', toggleLanguage);
    document.getElementById('translate-button-mobile').addEventListener('click', toggleLanguage);

    const timelineModal = document.getElementById('timeline-modal');
    const closeTimelineModalButton = document.getElementById('close-timeline-modal-button');
    if (timelineModal && closeTimelineModalButton) {
        const closeModal = () => {
            timelineModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        };
        closeTimelineModalButton.addEventListener('click', closeModal);
        timelineModal.addEventListener('click', (e) => {
            if (e.target === timelineModal) closeModal();
        });
    }

    const onboardingStepsModal = document.getElementById('onboarding-steps-modal');
    const closeOnboardingStepsModalButton = document.getElementById('close-onboarding-steps-modal-button');
    if (onboardingStepsModal && closeOnboardingStepsModalButton) {
        const closeModal = () => {
            onboardingStepsModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        };
        closeOnboardingStepsModalButton.addEventListener('click', closeModal);
        onboardingStepsModal.addEventListener('click', (e) => {
            if (e.target === onboardingStepsModal) closeModal();
        });
    }

    const onboardingLowTouchModal = document.getElementById('onboarding-low-touch-modal');
    const closeOnboardingLowTouchModalButton = document.getElementById('close-onboarding-low-touch-modal-button');
    if (onboardingLowTouchModal && closeOnboardingLowTouchModalButton) {
        const closeModal = () => {
            onboardingLowTouchModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        };
        closeOnboardingLowTouchModalButton.addEventListener('click', closeModal);
        onboardingLowTouchModal.addEventListener('click', (e) => {
            if (e.target === onboardingLowTouchModal) closeModal();
        });
    }


// --- MULTIPAGES : langue mémorisée et entrée de menu active ---
(function () {
    let saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) {}
    if (saved === 'en' && document.documentElement.lang === 'fr') toggleLanguage();

    const current = document.body.dataset.page;
    if (current) {
        ['nav-' + current, 'nav-' + current + '-mobile'].forEach(function (id) {
            const link = document.getElementById(id);
            if (!link) return;
            link.setAttribute('aria-current', 'page');
            if (!link.classList.contains('btn-primary')) link.classList.add('nav-active');
        });
    }
})();

// --- ONGLETS DE LA PAGE PARCOURS ---
(function () {
    const tabs = [...document.querySelectorAll('.parcours-tab[data-tab]')];
    if (!tabs.length) return;
    const alias = { reussite: 'experiences' };
    function show(id) {
        tabs.forEach(function (t) {
            const on = t.dataset.tab === id;
            t.setAttribute('aria-selected', on ? 'true' : 'false');
            t.classList.toggle('is-active', on);
            t.tabIndex = on ? 0 : -1;
            const panel = document.getElementById(t.dataset.tab);
            if (panel) panel.hidden = !on;
        });
    }
    tabs.forEach(function (t, i) {
        t.addEventListener('click', function () {
            show(t.dataset.tab);
            try { history.replaceState(null, '', '#' + t.dataset.tab); } catch (e) {}
        });
        t.addEventListener('keydown', function (e) {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
            const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
            show(next.dataset.tab);
            next.focus();
            e.preventDefault();
        });
    });
    function fromHash() {
        const id = alias[location.hash.slice(1)] || location.hash.slice(1);
        if (!id) return;
        const el = document.getElementById(id);
        const panel = el && el.closest('.parcours-block');
        if (!panel) return;
        show(panel.id);
        if (el !== panel) el.scrollIntoView();
    }
    fromHash();
    window.addEventListener('hashchange', fromHash);
})();
