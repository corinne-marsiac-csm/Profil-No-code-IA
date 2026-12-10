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
    
    // --- SYSTÈME DE TRADUCTION ---
    const translations = {
        "en": {
            "meta-description": "Corinne Marsiac, 10+ years of experience in B2B SaaS, training as a No Code Product Builder at SJT. Looking for a 140-hour internship: no-code app design, automation, adoption of digital tools and AI.",
            "og-description": "Corinne Marsiac, 10+ years of experience in B2B SaaS, training as a No Code Product Builder at SJT. Looking for a 140-hour internship: no-code app design, automation, adoption of digital tools and AI.",
            "twitter-description": "Corinne Marsiac, 10+ years of experience in B2B SaaS, training as a No Code Product Builder at SJT. Looking for a 140-hour internship: no-code app design, automation, adoption of digital tools and AI.",
            "nav-qui": "My profile",
            "nav-parcours": "Career",
            "nav-projet": "Project",
            "nav-competences": "Skills",
            "nav-personnalite": "Personality",
            "nav-contact": "Contact",
            "nav-qui-mobile": "My profile",
            "nav-parcours-mobile": "Career",
            "nav-projet-mobile": "Project",
            "nav-competences-mobile": "Skills",
            "nav-personnalite-mobile": "Personality",
            "nav-contact-mobile": "Contact",
            "accueil-headline": "Understanding a <span class=\"text-accent-400\">need</span>, designing a <span class=\"text-accent-400\">digital solution</span>, driving its <span class=\"text-accent-400\">adoption</span>.",
            "accueil-subheadline": "<p>With over 10 years of experience in B2B SaaS, working between clients, product and technical teams, I am now training as a <strong class=\"text-ink-200\">No Code Product Builder at SJT</strong>.</p><p>I am looking for a <strong class=\"text-ink-200\">140-hour internship</strong> to help design no-code applications, automate processes or support users in adopting digital tools and AI, with particular attention to accessibility and eco-design.</p><p>My goal: to move into <strong class=\"text-ink-200\">No Code Product Builder</strong> or <strong class=\"text-ink-200\">AI adoption and usage</strong> roles.</p>",
            "accueil-contact-btn": "Discuss an internship opportunity",
            "quisuisje-title": "My profile",
            "quisuisje-p1": "A B2B SaaS professional with over 10 years of experience, I enjoy working at the crossroads of customer relations, product and technology. This bridging role is where my skills come through best: understanding needs, translating them into functional solutions and supporting users, from configuration all the way to adoption.",
            "quisuisje-p2": "I am now completing my background with No-Code Product Builder training, to design AI-powered digital solutions that are useful and suited to real-world use.",
            "quisuisje-conviction": "My conviction: technology only creates value when it meets a real need and its users make it their own.",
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
            "home-discover-title": "Explore",
                "home-card-qui-title": "<i class=\"fas fa-user mr-2\"></i>My profile",
                "home-card-qui-text": "My profile, project background and key results.",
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
            "nav-qui": "Mon profil",
            "nav-parcours": "Parcours",
            "nav-projet": "Projet",
            "nav-competences": "Compétences",
            "nav-personnalite": "Personnalité",
            "nav-contact": "Contact",
            "nav-qui-mobile": "Mon profil",
            "nav-parcours-mobile": "Parcours",
            "nav-projet-mobile": "Projet",
            "nav-competences-mobile": "Compétences",
            "nav-personnalite-mobile": "Personnalité",
            "nav-contact-mobile": "Contact",
            "accueil-headline": "Comprendre un <span class=\"text-accent-400\">besoin</span>, concevoir une <span class=\"text-accent-400\">solution numérique</span>, accompagner son <span class=\"text-accent-400\">adoption</span>.",
            "accueil-subheadline": "<p>Forte de plus de 10 ans d’expérience en SaaS B2B, à l’interface entre clients, produit et équipes techniques, je me forme aujourd’hui au métier de <strong class=\"text-ink-200\">Product Builder No Code chez SJT</strong>.</p><p>Je recherche un <strong class=\"text-ink-200\">stage de 140 heures</strong> pour contribuer à la conception d’applications no code, à l’automatisation de processus ou à l’accompagnement des utilisateurs dans l’appropriation des outils numériques et de l’IA, avec une attention portée à l’accessibilité et à l’écoconception.</p><p>Mon objectif : évoluer vers les métiers de <strong class=\"text-ink-200\">Product Builder no-code</strong> ou de <strong class=\"text-ink-200\">Chargée d’adoption et des usages de l’IA</strong>.</p>",
            "accueil-contact-btn": "Échanger sur une opportunité de stage",
            "quisuisje-title": "Mon profil",
            "quisuisje-p1": "Professionnelle du SaaS B2B avec plus de 10 ans d’expérience, j’aime évoluer à l’interface de la relation client, du produit et de la technologie. C’est dans ce rôle de passerelle que je mobilise le mieux mes compétences : comprendre les besoins, les traduire en solutions fonctionnelles et accompagner les utilisateurs, du paramétrage jusqu’à l’adoption.",
            "quisuisje-p2": "Je complète aujourd’hui mon parcours par une formation de Product Builder no-code afin de concevoir des solutions numériques intégrant l’IA, utiles et adaptées aux usages.",
            "quisuisje-conviction": "Ma conviction : une technologie ne crée de valeur que lorsqu'elle répond à un besoin réel et que ses utilisateurs se l'approprient.",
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
            "home-discover-title": "Explorer",
                "home-card-qui-title": "<i class=\"fas fa-user mr-2\"></i>Mon profil",
                "home-card-qui-text": "Mon profil, mon socle projet et mes résultats chiffrés.",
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
    
    document.getElementById('translate-button-desktop').addEventListener('click', toggleLanguage);
    document.getElementById('translate-button-mobile').addEventListener('click', toggleLanguage);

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
