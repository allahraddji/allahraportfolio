// Page content lives here so you can change copy, images, categories and links
// without editing the layout components in App.jsx.
export const projects = [
  { name: 'MTPay', category: 'Fintech', type: 'Fintech · Paiements', desc: 'Créez un lien, partagez-le, recevez vos paiements Mobile Money. Commission seulement sur les paiements réussis.', tech: 'Next.js · Supabase · Mobile Money', image: 'mtpay.jpg', href: 'https://www.mt-pay.app' },
  { name: 'ELEFAN Supermarché', category: 'E-commerce', type: 'E-commerce · Retail', desc: 'Supermarché en ligne : catalogue par rayons, promotions, précommandes et livraison.', tech: 'Next.js · E-commerce', image: 'elefan.jpg', href: 'https://www.supermarcheelefan.com' },
  { name: 'Clipilo', category: 'IA', type: 'IA · Automatisation', desc: 'Le copilote vidéo de Claude pour TikTok : brouillons, publication et programmation automatiques.', tech: 'Next.js · MCP · API TikTok', image: 'clipilo.jpg', href: 'https://clipilo.vercel.app' },
  { name: 'BetSafe', category: 'SaaS', type: 'SaaS · Data sportive', desc: 'Opportunités d’arbitrage sportif vérifiées, calcul des mises et résultats publiés en transparence.', tech: 'Next.js · Data · Mobile Money', image: 'betsafe.jpg', href: 'https://www.bet-safe.site' },
  { name: 'Mira’s Knit', category: 'E-commerce', type: 'E-commerce · Artisanat', desc: 'Boutique de créations crochetées à la main au Bénin, avec paiement Mobile Money sécurisé.', tech: 'Next.js · Paiements', image: 'miras.jpg', href: 'https://miras-knit.vercel.app' },
  { name: 'VersaDrop', category: 'E-commerce', type: 'E-commerce · Logistique', desc: 'Achats internationaux assistés et livraison à domicile au Bénin.', tech: 'Next.js · Logistique', image: 'versadrop.jpg', href: 'https://versadrop.vercel.app' },
  { name: 'FreeSub', category: 'SaaS', type: 'SaaS · Ressources', desc: 'Le hub qui centralise les meilleurs outils gratuits et Premium du web.', tech: 'Next.js · Supabase', image: 'freesub.jpg', href: 'https://freesub.io' },
  { name: 'WorkFlow OS', category: 'SaaS', type: 'SaaS · Productivité', desc: 'Présence, tâches, projets et objectifs d’équipe dans un seul espace.', tech: 'React · Supabase · Realtime', image: 'workflow.jpg', href: 'https://app-sooty-kappa-75.vercel.app' },
  { name: 'Morgan Training', category: 'Vitrine', type: 'Vitrine · Conseil', desc: 'Cabinet-conseil : coaching anglais & français, traduction, géopolitique et digital.', tech: 'Next.js', image: 'morgan.jpg', href: 'https://morgantraining.bj' },
];

export const categories = ['Tous', 'Fintech', 'E-commerce', 'SaaS', 'IA', 'Vitrine'];

// `iconKey` picks the icon in App.jsx's SERVICE_ICONS map (real lucide line icons, no emoji/glyphs).
// `tags` are the short bullets shown on the service card; `deliverables` are the longer, specific
// write-ups shown on that service's own page (one real sentence each, not a reused placeholder);
// `tools` is the short stack chip row on that same page.
export const services = [
  {
    number: '01', slug: 'developpement-web-saas', iconKey: 'monitor', title: 'Développement Web & SaaS',
    desc: 'Sites, boutiques et plateformes SaaS qui transforment vos visiteurs en clients.',
    tags: ['Sites & landing pages', 'Boutiques en ligne', 'Plateformes SaaS'], image: 'svc_web-DMPu6LEY.jpg',
    deliverables: [
      { title: 'Site ou landing page', text: 'Un site rapide, responsive et pensé pour convertir, du premier scroll jusqu’au clic final.' },
      { title: 'Boutique en ligne', text: 'Catalogue, panier et paiement Mobile Money intégrés — prête à encaisser dès la mise en ligne.' },
      { title: 'Plateforme SaaS', text: 'Comptes utilisateurs, abonnements et tableau de bord pour un produit qui se vend en continu.' },
    ],
    tools: ['Next.js', 'React', 'Supabase', 'Tailwind', 'Mobile Money'],
  },
  {
    number: '02', slug: 'applications-mobiles', iconKey: 'smartphone', title: 'Applications mobiles',
    desc: 'Votre business dans la poche de vos clients, sur Android et iOS.',
    tags: ['Android & iOS', 'Paiement intégré', 'Publication sur les stores'], image: 'svc_mobile-SycZHBbg.jpg',
    deliverables: [
      { title: 'Application Android & iOS', text: 'Une seule base de code pour les deux plateformes, pensée pour une connexion mobile parfois lente.' },
      { title: 'Paiement intégré', text: 'Mobile Money et carte directement dans l’app, sans renvoyer vos clients vers un site tiers.' },
      { title: 'Publication sur les stores', text: 'Je gère la soumission, les visuels et les mises à jour sur Google Play et l’App Store.' },
    ],
    tools: ['React Native', 'Expo', 'Supabase', 'Mobile Money'],
  },
  {
    number: '03', slug: 'ia-automatisation', iconKey: 'bot', title: 'IA & Automatisation',
    desc: 'Des agents IA et des automatisations qui travaillent à votre place, 24h/24.',
    tags: ['Chatbots & agents IA', 'Automatisations', 'IA dans vos outils'], image: 'svc_ia-CjHd3g_0.jpg',
    deliverables: [
      { title: 'Chatbot ou agent IA', text: 'Répond à vos clients, qualifie les demandes et prend des rendez-vous, même la nuit.' },
      { title: 'Automatisations métier', text: 'Les tâches répétitives — relances, rapports, saisie — tournent seules, sans intervention.' },
      { title: 'IA dans vos outils existants', text: 'Je branche l’IA sur ce que vous utilisez déjà : WhatsApp, Excel, votre CRM.' },
    ],
    tools: ['n8n', 'OpenAI / Claude', 'Python', 'API WhatsApp'],
  },
  {
    number: '04', slug: 'motion-design-strategie', iconKey: 'clapperboard', title: 'Motion Design & Stratégie',
    desc: 'Des vidéos animées qui arrêtent le scroll et font vendre.',
    tags: ['Vidéos publicitaires', 'Reels & TikTok', 'Stratégie de contenu'], image: 'svc_conseil-DqopXzCO.jpg',
    deliverables: [
      { title: 'Vidéos publicitaires', text: 'Un message clair, un rythme qui retient l’attention, un appel à l’action net.' },
      { title: 'Reels & TikTok', text: 'Des formats courts calibrés pour les habitudes de chaque plateforme.' },
      { title: 'Stratégie de contenu', text: 'Un calendrier et une ligne éditoriale pour publier sans improviser chaque semaine.' },
    ],
    tools: ['After Effects', 'Premiere Pro', 'CapCut'],
  },
  {
    number: '05', slug: 'coaching-prive', iconKey: 'compass', title: 'Coaching privé',
    desc: 'Un accompagnement personnalisé pour structurer votre projet et passer à l’action.',
    tags: ['Clarifier votre objectif', 'Plan d’action concret', 'Suivi personnalisé'], image: 'cta_photo-DjH8LqDc.jpg',
    deliverables: [
      { title: 'Clarifier votre objectif', text: 'On part de votre idée pour définir un objectif précis, atteignable et mesurable.' },
      { title: 'Plan d’action concret', text: 'Les étapes, les priorités et les outils pour avancer sans vous disperser.' },
      { title: 'Suivi personnalisé', text: 'Des points réguliers pour ajuster le plan au fil de votre progression.' },
    ],
    tools: ['Appels vidéo', 'Suivi écrit', 'Ressources sur mesure'],
  },
];

export const stack = ['PLC', 'DCS', 'Instrumentation', 'Contrôle-commande', 'Automatisme industriel', 'Développement logiciel'];

// À propos — the stack grid. `slug` picks the icon in TechIcons.jsx:
// react, nextjs, nodejs, typescript, python, supabase, siemens, arduino  → the real brand logo
// plc, dcs, scada, instrumentation, automation, robotics, ai, electrical → a drawn line glyph
// Add, remove or reorder freely; the grid reflows on its own.
export const stackTiles = [
  { slug: 'plc', label: 'PLC' },
  { slug: 'dcs', label: 'DCS' },
  { slug: 'scada', label: 'SCADA' },
  { slug: 'instrumentation', label: 'Instrumentation' },
  { slug: 'automation', label: 'Automatisme' },
  { slug: 'react', label: 'React' },
  { slug: 'nextjs', label: 'Next.js' },
  { slug: 'nodejs', label: 'Node.js' },
  { slug: 'supabase', label: 'Supabase' },
  { slug: 'python', label: 'Python' },
];

// À propos — the three numbers in the stats card.
export const aboutStats = [
  { value: '7+', label: 'Projets réalisés' },
  { value: '2+', label: 'Années d’expérience' },
  { value: '100%', label: 'Passion & Impact' },
];

// À propos — the diploma card.
export const diploma = {
  title: 'B.ENG · GÉNIE INFORMATIQUE',
  subtitle: 'Diplômé · Systèmes de contrôle & automatisation',
  text: 'Une rigueur d’ingénieur au service du logiciel : je relie le matériel, les données et le code pour résoudre des problèmes réels.',
};
