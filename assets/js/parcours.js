// Page Parcours : contenu des onglets en français et en anglais, et modale du cas détaillé.
// Traductions écrites à la main avec les termes métier anglais standard
// (go-live, UAT, regression testing, steering committee, QBR, upsell/cross-sell, MRR...).
const ADP_CTX = {
    fr: 'Leader mondial des solutions de gestion de la paie et des ressources humaines, ADP accompagne plus de 1 million de clients dans plus de 140 pays, de la PME aux grandes entreprises internationales.',
    en: 'Global leader in payroll and human capital management solutions, ADP serves more than 1 million clients in over 140 countries, from SMBs to large multinational companies.'
};
// Outils déjà pratiqués (en couleur) en premier, puis outils à découvrir (grisés, couleur au survol)
const ALEGRIA_TOOLS = ['Airtable', 'Make', 'Lovable', 'ChatGPT', 'Claude', 'Miro', 'Softr', 'Chatbase', 'Jotform', 'Figma', 'Webflow'];
const ALEGRIA_TODO = ['Softr', 'Chatbase', 'Jotform', 'Figma', 'Webflow'];
const UPSKILL_ORGS = ['Google', 'Coursera', 'Social Builder', 'Edflex', 'IBM SkillsBuild', 'Kokoroe', 'SheBuilds'];
const SJT_LINK = 'https://www.sjt-formation.com/formations/product-builder-no-code#programme';
const TRAILBLAZER_LINK = 'https://www.salesforce.com/trailblazer/corinne-marsiac';
const RNCP_LINK = 'https://www.francecompetences.fr/recherche/rncp/41705/';

const PARCOURS = {
    fr: {
        ui: { trailblazer: 'Voir mon profil Trailblazer', badgeAlt: 'Badge Salesforce Agentblazer Legend 2026', stack: 'Future stack d’outils', rncp: 'Voir la fiche France Compétences', program: 'Voir le programme', results: 'Résultats', caseBtn: 'Voir le cas détaillé : un déploiement SaaS de bout en bout', orgs: 'Organismes', tools: 'Outils', toolsNote: 'En couleur : déjà pratiqués. En gris : à découvrir.', used: '(déjà pratiqué)', expandAll: 'Tout déplier', collapseAll: 'Tout replier' },
        tabs: [
            { id: 'formations', label: 'Formations' },
            { id: 'experiences', label: 'Expériences' },
            { id: 'certifications', label: 'Certifications' },
            { id: 'apprentissages', label: 'Apprentissages complémentaires' }
        ],
        formations: [
            { d: '2026–2027 · En cours', t: 'Product Builder No-Code', o: 'SJT, Colombes', current: true, orgLogo: 'SJT', rncp: RNCP_LINK, link: SJT_LINK, stack: 'future-stack/index.html', p: 'Formation préparant à une certification de niveau 6 (Bac+3/Bac+4).\nConception d’applications no-code, automatisation et intégration de l’IA, de l’analyse du besoin au déploiement, avec une attention portée à l’accessibilité et à l’écoconception des services numériques.' },
            { d: '2025', t: 'Consultant Fonctionnel Salesforce', o: 'M2i Formation, La Défense', p: 'Formation assurée par EI-Technologies de Cognizant. Analyse des besoins et configuration de la plateforme, avec obtention des certifications Platform Administrator et Agentforce Specialist.' },
            { d: '2024', t: 'Stratégie digitale', o: 'Online Sales Success', p: 'Marketing digital, E-commerce, ROI, forecast, SEO, Google Ads, Expérience utilisateur.' },
            { d: '2013', t: 'Formation de Gestionnaire Paie', o: 'IFOCOP, Cergy-Pontoise', p: 'Paie, administration du personnel, Droit social, masse salariale, GPEC, veille paie/RH.' },
            { d: '2010', t: 'Master 2 Management', o: 'Université de Reims', p: 'Marketing, techniques de vente, outils qualité, amélioration continue, Supply chain management, analyse de données.' }
        ],
        experiences: [
            { d: '01/2024 - 07/2026', t: 'Entrepreneuse', o: 'EXAE3, Rueil-Malmaison', items: ['Projet entrepreneurial : création d’une marque d’accessoires éco-responsables pour femmes', 'Analyse de la faisabilité du projet et définition de la stratégie commerciale', 'Conception des designs, choix des matériaux, recherche de fournisseurs et prototypage', 'Formation en stratégie digitale (SEO/SEA, Google Ads, site WordPress) et Online Sales Success (2024)'] },
            { d: '02/2022 - 11/2023', t: 'Payroll Implementation Project Manager', o: 'ADP France, Nanterre', ctx: ADP_CTX.fr, items: ['Analyse des besoins des clients', 'Rédaction des spécifications techniques', 'Animation de comités de projet', 'Paramétrage des portails clients', 'Testing, mise en production, suivi post-déploiement', 'Onboarding des utilisateurs, formations à distance', 'Gestion du backlog client suivant le SLA'], result: '90% des projets livrés dans les délais, CSAT de 70% (Périmètre France)', caseStudy: true },
            { d: '09/2014 - 01/2022', t: 'Local Payroll Account Manager', o: 'ADP France, Nanterre', ctx: ADP_CTX.fr, items: ['Production mensuelle de 400 paies multi-conventions', 'Onboarding des utilisateurs', 'Support expert et customer care', 'Suivi proactif clients via des monthly review et QBR', 'Upsell/cross-sell => MRR', 'Prestations add-ons/out-of-scope => MRR'], result: 'Transformation d\'un détracteur en promoteur, 100k€ de crédits URSSAF récupérés.' },
            { d: '09/2013 - 08/2014', t: 'Gestionnaire paie', o: 'Nibelis (Ex-Meilleure-Gestion), Levallois-Perret', ctx: 'Éditeur français de solutions SaaS dédiées à la gestion de la paie et des RH, Nibelis accompagne plusieurs milliers d’entreprises dans la digitalisation et la conformité de leurs processus RH.', items: ['Gestion d’un portefeuille de 300 paies', 'Customer care et support de premier niveau auprès des clients', 'Vulgarisation des sujets réglementaires auprès d’interlocuteurs non spécialistes', 'Suivi proactif des demandes clients', 'Remontée des feedbacks', 'Paramétrage de base et mise à jour de la solution'] },
            { d: '04/2013 - 07/2013', t: 'Assistante RH', o: 'Groupe Bovis (Marchal Levage), Conflans-Sainte-Honorine', ctx: 'Entreprise spécialisée dans le levage, la manutention lourde et le transport exceptionnel, intégrée au Groupe Bovis, acteur majeur du déménagement industriel et de la logistique technique en France et en Europe.', items: ['Recueil, fiabilisation et transmission de données sociales', 'Suivi individualisé des collaborateurs', 'Collaboration transversale avec le Directeur de site, la DAF, la Paie et la Comptabilité'] },
            { d: '09/2011 - 06/2012', t: 'Conseillère bancaire à distance', o: 'Crédit Agricole Nord Est, Reims', ctx: 'Banque coopérative régionale, filiale du groupe Crédit Agricole, le CANE compte plus de 4000 collaborateurs et accompagne particuliers, professionnels et entreprises sur l’ensemble des besoins bancaires et financiers.', items: ['Traitement des demandes des clients', 'Conseil et vente de produits bancaires', 'Détection d’opportunités de cross-sell et d’upsell', 'Contrôle des pièces pour conformité', 'Suivi administratif et mise à jour des dossiers clients'] },
            { d: '07/2011 - 09/2011', t: 'Conseillère clientèle à distance', o: 'Konecta (Ex-CCA International), Reims', ctx: 'Gestion de la relation client à distance pour le service de renseignements téléphoniques 118 218, au sein d’Intra Call Center (CCA International, aujourd’hui intégré au groupe Konecta).', items: ['Gestion des appels entrants des particuliers et des professionnels', 'Qualification des demandes et identification des besoins des interlocuteurs', 'Recherche et vérification des informations dans les bases de données internes', 'Transmission de renseignements précis et adaptés aux demandes des clients', 'Traitement des demandes en temps réel, dans le respect des procédures et des standards de qualité de service'] }
        ],
        certifications: [
            { d: '2026', t: 'Google AI Essentials & Google AI', o: 'Google', items: ['IA générative et prompting', 'Utilisation responsable de l\'IA', 'Gains de productivité au quotidien'] },
            { d: '2026', t: 'Digital Customer Success & AI Generalist', o: 'Generation France', items: ['Customer care digital', 'Customer Success 2.0', 'Management de la relation client', 'Utilisation de l’IA en contexte professionnel'] },
            { d: '2026', t: 'Le RGPD et ses notions clés', o: 'CNIL', items: ['Évolution de la protection des données personnelles', 'Traitement des données à caractère personnel', 'Champ d’application du RGPD', 'Attestation de suivi du MOOC L’Atelier RGPD'] },
            { d: '2025', t: 'Salesforce Certified Agentforce Specialist', o: 'Salesforce', link: TRAILBLAZER_LINK, badge: 'agentblazer-legend-2026.webp', items: ['Agents IA et IA générative dans Salesforce', 'Prompt Builder et cas d\'usage', 'Confiance et usage responsable de l\'IA'] },
            { d: '2025', t: 'Salesforce Certified Platform Administrator', o: 'Salesforce', items: ['Configuration et administration de la plateforme CRM', 'Objets, champs, sécurité et accès', 'Automatisation des processus', 'Rapports et tableaux de bord'] },
            { d: '2025', t: 'Customer Success Manager Bootcamp', o: 'Kare School', items: ['Stratégies d’onboarding, d’adoption, de rétention et d’expansion', 'Suivi et analyse des KPIs : NPS, CSAT, TTV, DAU/WAU, Churn, MRR/ARR, NRR', 'Identification et activation des leviers de croissance : upsell, cross-sell, renouvellement, parrainage', 'Outils opérationnels : personas, Customer Journey Maps, Health Scores et playbooks', 'Workflows d’automatisation pour améliorer l’efficacité et l’expérience client'] },
            { d: '2025', t: 'Certified Customer Success Manager Level 1', o: 'SuccessHacker', items: ['Structuration du rôle de CSM dans l\'organisation', 'Mise en place d\'un onboarding client efficace', 'Prévention du churn & gestion des risques', 'Création de plan de succès client et suivi de l\'adoption'] },
            { d: '2025', t: 'Certification au logiciel Service Hub', o: 'HubSpot Academy', items: ['Utilisation du logiciel Service Hub pour le service client', 'Gestion des pipelines', 'Mesure de la satisfaction client (CSAT)', 'Obtenue en août 2025, valable jusqu’en septembre 2026'] },
            { d: '2025', t: 'Intercom Fundamentals – Support Agents & Managers', o: 'Intercom Academy', note: '2 formations', items: ['Gestion du support client', 'Communication client multicanale', 'Chatbots et automatisation via macros', 'Gestion des SLA', 'Priorisation de la charge de travail', 'Optimisation de l’efficacité opérationnelle'] },
            { d: '2022', t: 'Certificat de Gestion de projet', o: 'UNOW', items: ['Planification', 'Gestion des risques', 'Prévisions', 'SWOT', 'PDCA', 'Matrice RACI'] }
        ],
        apprentissages: [
            {
                d: '12/2026 - à ce jour', t: 'AI & NoCode Success Program', o: 'Alegria.academy', orgLogo: 'Alegria.academy', level: 'En cours',
                intro: 'Formation pratique à la conception de solutions No-Code, à l’intelligence artificielle générative et à l’automatisation des processus métier.',
                itemsTitle: 'Principaux domaines abordés',
                items: ['Identification et priorisation des cas d’usage IA en entreprise', 'Prompt engineering et conception d’assistants IA', 'Modélisation de bases de données et création de CRM', 'Automatisation de workflows et intégration d’API', 'Conception d’agents IA autonomes, orchestration multi-agents et MCP', 'Product Building, Design Thinking, UX/UI et accessibilité numérique', 'Sécurité des données, RGPD et usages responsables de l’IA', 'Création et déploiement d’applications web'],
                tools: ALEGRIA_TOOLS, todo: ALEGRIA_TODO,
                outro: 'Approche pédagogique fondée sur des mises en pratique et des projets fil rouge répondant à des problématiques métier.'
            },
            {
                d: '06/2026 - à ce jour', t: 'Montée en compétences vers les métiers du numérique', o: 'Autoformation et ateliers',
                items: ['IA générative et prompting : parcours Google AI (Coursera)', 'Bases en cybersécurité : Google Cybersecurity Certificate (en cours)', 'Ateliers et parcours : Social Builder, Edflex, IBM SkillsBuild, Kokoroe, SheBuilds', 'Prise en main des outils no-code (Lovable) et de l\'automatisation', 'Veille technologique IA et no-code'],
                orgs: UPSKILL_ORGS, tools: ['Lovable', 'Claude Code']
            }
        ]
    },
    en: {
        ui: { trailblazer: 'See my Trailblazer profile', badgeAlt: 'Salesforce Agentblazer Legend 2026 badge', stack: 'Future tool stack', rncp: 'See the France Compétences listing (in French)', program: 'See the program', results: 'Results', caseBtn: 'See the detailed case study: an end-to-end SaaS implementation', orgs: 'Organizations', tools: 'Tools', toolsNote: 'In colour: already used. In grey: still to explore.', used: '(already used)', expandAll: 'Expand all', collapseAll: 'Collapse all' },
        tabs: [
            { id: 'formations', label: 'Education' },
            { id: 'experiences', label: 'Experience' },
            { id: 'certifications', label: 'Certifications' },
            { id: 'apprentissages', label: 'Additional learning' }
        ],
        formations: [
            { d: '2026–2027 · In progress', t: 'Product Builder No-Code', o: 'SJT, Colombes (France)', current: true, orgLogo: 'SJT', rncp: RNCP_LINK, link: SJT_LINK, stack: 'future-stack/index.html', p: 'Training program leading to a French Level 6 certification (bachelor’s degree level).\nNo-code application design, automation and AI integration, from requirements analysis to deployment, with a focus on accessibility and eco-design of digital services.' },
            { d: '2025', t: 'Salesforce Functional Consultant', o: 'M2i Formation, La Défense', p: 'Training delivered by EI-Technologies (Cognizant). Requirements analysis and platform configuration, leading to the Platform Administrator and Agentforce Specialist certifications.' },
            { d: '2024', t: 'Digital Strategy', o: 'Online Sales Success', p: 'Digital marketing, e-commerce, ROI, forecasting, SEO, Google Ads, user experience.' },
            { d: '2013', t: 'Payroll Specialist Training', o: 'IFOCOP, Cergy-Pontoise', p: 'Payroll, HR administration, French labor law, payroll cost management, strategic workforce planning (GPEC), payroll & HR regulatory monitoring.' },
            { d: '2010', t: 'Master’s Degree in Management', o: 'University of Reims (France)', p: 'Marketing, sales techniques, quality tools, continuous improvement, supply chain management, data analysis.' }
        ],
        experiences: [
            { d: '01/2024 - 07/2026', t: 'Entrepreneur', o: 'EXAE3, Rueil-Malmaison', items: ['Entrepreneurial project: creating an eco-friendly accessories brand for women', 'Feasibility study and go-to-market strategy', 'Product design, material selection, supplier sourcing and prototyping', 'Digital strategy training (SEO/SEA, Google Ads, WordPress website) and Online Sales Success (2024)'] },
            { d: '02/2022 - 11/2023', t: 'Payroll Implementation Project Manager', o: 'ADP France, Nanterre', ctx: ADP_CTX.en, items: ['Client requirements analysis', 'Writing technical specifications', 'Running project committees', 'Client portal configuration', 'Testing, go-live and post-go-live support', 'User onboarding and remote training', 'Client backlog management in line with SLAs'], result: '90% of projects delivered on time, 70% CSAT (France scope)', caseStudy: true },
            { d: '09/2014 - 01/2022', t: 'Local Payroll Account Manager', o: 'ADP France, Nanterre', ctx: ADP_CTX.en, items: ['Monthly processing of 400 payslips across multiple collective agreements', 'User onboarding', 'Expert support and customer care', 'Proactive account management through monthly reviews and QBRs', 'Upsell/cross-sell => MRR', 'Add-on and out-of-scope services => MRR'], result: 'Turned a detractor into a promoter; €100k in URSSAF (social security) credits recovered.' },
            { d: '09/2013 - 08/2014', t: 'Payroll Specialist', o: 'Nibelis (Ex-Meilleure-Gestion), Levallois-Perret', ctx: 'French SaaS publisher of payroll and HR solutions, Nibelis helps several thousand companies digitize their HR processes and keep them compliant.', items: ['Managing a portfolio of 300 payslips', 'Customer care and tier-1 customer support', 'Explaining regulatory topics to non-specialist stakeholders', 'Proactive follow-up of customer requests', 'Sharing customer feedback with internal teams', 'Basic configuration and solution updates'] },
            { d: '04/2013 - 07/2013', t: 'HR Assistant', o: 'Groupe Bovis (Marchal Levage), Conflans-Sainte-Honorine', ctx: 'Company specializing in lifting, heavy handling and oversize transport, part of Groupe Bovis, a major player in industrial relocation and technical logistics in France and Europe.', items: ['Collecting, validating and transmitting HR and payroll data', 'Individual employee follow-up', 'Cross-functional collaboration with the Site Director, Finance, Payroll and Accounting'] },
            { d: '09/2011 - 06/2012', t: 'Remote Banking Advisor', o: 'Crédit Agricole Nord Est, Reims', ctx: 'Regional cooperative bank within the Crédit Agricole group, CANE has more than 4,000 employees and serves individuals, professionals and businesses across all their banking and financial needs.', items: ['Handling customer requests', 'Advising on and selling banking products', 'Identifying cross-sell and upsell opportunities', 'Compliance checks on supporting documents', 'Administrative follow-up and customer file updates'] },
            { d: '07/2011 - 09/2011', t: 'Remote Customer Service Advisor', o: 'Konecta (Ex-CCA International), Reims', ctx: 'Remote customer service for the 118 218 directory enquiries service, at Intra Call Center (CCA International, now part of the Konecta group).', items: ['Handling inbound calls from individuals and businesses', 'Qualifying requests and identifying callers’ needs', 'Searching for and checking information in internal databases', 'Providing accurate information tailored to customer requests', 'Processing requests in real time, in line with procedures and service quality standards'] }
        ],
        certifications: [
            { d: '2026', t: 'Google AI Essentials & Google AI', o: 'Google', items: ['Generative AI and prompting', 'Responsible AI use', 'Everyday productivity gains'] },
            { d: '2026', t: 'Digital Customer Success & AI Generalist', o: 'Generation France', items: ['Digital customer care', 'Customer Success 2.0', 'Customer relationship management', 'Using AI in a professional context'] },
            { d: '2026', t: 'GDPR and its key concepts', o: 'CNIL', items: ['Evolution of personal data protection', 'Processing of personal data', 'Scope of the GDPR', 'Certificate of completion, L’Atelier RGPD MOOC'] },
            { d: '2025', t: 'Salesforce Certified Agentforce Specialist', o: 'Salesforce', link: TRAILBLAZER_LINK, badge: 'agentblazer-legend-2026.webp', items: ['AI agents and generative AI in Salesforce', 'Prompt Builder and use cases', 'Trust and responsible AI use'] },
            { d: '2025', t: 'Salesforce Certified Platform Administrator', o: 'Salesforce', items: ['CRM platform configuration and administration', 'Objects, fields, security and access', 'Process automation', 'Reports and dashboards'] },
            { d: '2025', t: 'Customer Success Manager Bootcamp', o: 'Kare School', items: ['Onboarding, adoption, retention and expansion strategies', 'KPI tracking and analysis: NPS, CSAT, TTV, DAU/WAU, Churn, MRR/ARR, NRR', 'Identifying and activating growth levers: upsell, cross-sell, renewals, referrals', 'Operational tools: personas, Customer Journey Maps, Health Scores and playbooks', 'Automation workflows to improve efficiency and customer experience'] },
            { d: '2025', t: 'Certified Customer Success Manager Level 1', o: 'SuccessHacker', items: ['Structuring the CSM role within the organization', 'Setting up effective customer onboarding', 'Churn prevention & risk management', 'Building customer success plans and tracking adoption'] },
            { d: '2025', t: 'Service Hub Software Certification', o: 'HubSpot Academy', items: ['Using Service Hub software for customer service', 'Pipeline management', 'Measuring customer satisfaction (CSAT)', 'Earned in August 2025, valid until September 2026'] },
            { d: '2025', t: 'Intercom Fundamentals – Support Agents & Managers', o: 'Intercom Academy', note: '2 courses', items: ['Customer support management', 'Multichannel customer communication', 'Chatbots and automation with macros', 'SLA management', 'Workload prioritization', 'Improving operational efficiency'] },
            { d: '2022', t: 'Project Management Certificate', o: 'UNOW', items: ['Planning', 'Risk management', 'Forecasting', 'SWOT', 'PDCA', 'RACI matrix'] }
        ],
        apprentissages: [
            {
                d: '12/2026 - present', t: 'AI & NoCode Success Program', o: 'Alegria.academy', orgLogo: 'Alegria.academy', level: 'In progress',
                intro: 'Hands-on training in No-Code solution design, generative artificial intelligence and business process automation.',
                itemsTitle: 'Key topics covered',
                items: ['Identifying and prioritizing AI use cases in the enterprise', 'Prompt engineering and AI assistant design', 'Database modeling and CRM building', 'Workflow automation and API integration', 'Autonomous AI agent design, multi-agent orchestration and MCP', 'Product Building, Design Thinking, UX/UI and digital accessibility', 'Data security, GDPR and responsible AI use', 'Building and deploying web applications'],
                tools: ALEGRIA_TOOLS, todo: ALEGRIA_TODO,
                outro: 'Learning approach based on hands-on practice and capstone projects addressing real business challenges.'
            },
            {
                d: '06/2026 - present', t: 'Upskilling for digital careers', o: 'Self-directed learning and workshops',
                items: ['Generative AI and prompting: Google AI learning path (Coursera)', 'Cybersecurity fundamentals: Google Cybersecurity Certificate (in progress)', 'Workshops and programs: Social Builder, Edflex, IBM SkillsBuild, Kokoroe, SheBuilds', 'Getting hands-on with no-code tools (Lovable) and automation', 'AI and no-code technology watch'],
                orgs: UPSKILL_ORGS, tools: ['Lovable', 'Claude Code']
            }
        ]
    }
};

function Parcours() {
    return {
        tab: 'formations',
        caseOpen: false,
        lastFocus: null,
        // Accordéon : seule la formation en cours (SJT) est ouverte au chargement
        open: { 'formations-0': true },
        // Écoconception : le contenu d'une carte n'est créé qu'à sa première ouverture
        seen: { 'formations-0': true },
        isOpen(key) { return !!this.open[key]; },
        wasOpened(key) { return !!this.seen[key]; },
        toggle(key) { if (!this.open[key]) this.seen[key] = true; this.open[key] = !this.open[key]; this.$nextTick(() => window.refreshIcons && window.refreshIcons()); },
        setAll(value) {
            const list = this[this.tab] || [];
            list.forEach((_, i) => { this.open[this.tab + '-' + i] = value; if (value) this.seen[this.tab + '-' + i] = true; });
            this.$nextTick(() => window.refreshIcons && window.refreshIcons());
        },
        lang: window.siteLang ? window.siteLang() : 'fr',
        get d() { return PARCOURS[this.lang] || PARCOURS.fr; },
        get ui() { return this.d.ui; },
        get tabs() { return this.d.tabs; },
        get formations() { return this.d.formations; },
        get experiences() { return this.d.experiences; },
        get certifications() { return this.d.certifications; },
        get apprentissages() { return this.d.apprentissages; },
        // Logos : ceux de la page Compétences, sinon l'icône officielle du site de l'organisme ou de l'outil
        logo(name) {
            const alias = { 'Intercom Academy': 'Intercom', 'HubSpot Academy': 'HubSpot', 'Claude Code': 'Claude' };
            name = alias[name] || name;
            const own = (window.TOOL_LOGOS || {})[name];
            if (own) return own;
            if (name === 'CNIL') return '../assets/logos/cnil.webp';
            if (name === 'Generation France') return '../assets/logos/generation.svg';
            if (name === 'SheBuilds') return 'https://corinne-marsiac-csm.github.io/Profil-No-code-IA/shebuilds-logo.webp';
            if (name === 'SJT') return 'https://corinne-marsiac-csm.github.io/Profil-No-code-IA/sjt-logo.webp';
            if (name === 'Alegria.academy') return '../assets/logos/fav-alegria.png';
            const domains = { 'Alegria.academy': 'alegria.academy', 'Google': 'google.com', 'Coursera': 'coursera.org', 'Social Builder': 'socialbuilder.org', 'Edflex': 'edflex.com', 'IBM SkillsBuild': 'skillsbuild.org', 'Kokoroe': 'kokoroe.co', 'Softr': 'softr.io', 'Chatbase': 'chatbase.co', 'Jotform': 'jotform.com', 'Figma': 'figma.com', 'Webflow': 'webflow.com', 'Generation France': 'generation.org', 'Kare School': 'kare.school', 'SuccessHacker': 'successhacker.co', 'UNOW': 'unow.fr' };
            return domains[name] ? 'https://www.google.com/s2/favicons?domain=' + domains[name] + '&sz=128' : '';
        },
        openCase() {
            this.lastFocus = document.activeElement;
            this.caseOpen = true;
            document.body.classList.add('overflow-hidden');
            this.$nextTick(() => { window.refreshIcons && window.refreshIcons(); this.$refs.caseClose && this.$refs.caseClose.focus({ preventScroll: true }); });
        },
        closeCase() {
            if (!this.caseOpen) return;
            this.caseOpen = false;
            document.body.classList.remove('overflow-hidden');
            this.lastFocus && this.lastFocus.focus && this.lastFocus.focus();
        }
    };
}
