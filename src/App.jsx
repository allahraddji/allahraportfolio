import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, BarChart3, Bot, CalendarCheck, CalendarClock, Check, ChevronDown, ChevronLeft, ChevronRight, Clapperboard, ClipboardList, Code2, Compass, Cpu, Factory, Gauge, GraduationCap, Lightbulb, Mail, Menu, MessageCircle, Monitor, Phone, Play, Rocket, Search, Send, SlidersHorizontal, Smartphone, Sparkles, Target, Users, Wallet, X, Zap } from 'lucide-react';
import { aboutStats, categories, diploma, projects, services, stack, stackTiles } from './data.js';
import { CountUp, FloatingContact, ScrollAndCardEffects, ScrollProgress } from './Effects.jsx';
import TechIcon from './TechIcons.jsx';

const ASSET = '/assets/';
const PROJECT = '/projects/';
// Hero portrait: transparent cut-out made with `python scripts/remove-bg.py <your-photo.jpg>`.
// Until public/assets/hero-portrait.webp exists, the reference placeholder is shown instead.
const HERO_PORTRAIT = `${ASSET}hero-portrait.webp`;
const HERO_PORTRAIT_FALLBACK = `${ASSET}h2_person-BC5YbI9a.webp`;
const WHATSAPP_NUMBER = '23566431655';
const WHATSAPP = `https://wa.me/${WHATSAPP_NUMBER}?text=Bonjour%20Allahra%2C%20j%E2%80%99ai%20vu%20ton%20portfolio%20et%20j%E2%80%99ai%20un%20projet%20%C3%A0%20te%20proposer.`;
const PHONE = '+235 66 43 16 55';
const EMAIL = 'allahradionadji@gmail.com';
const PRO_EMAIL = 'gallahra@ebenyx.com';
const BRIEF_PAGE = '/demarrer-un-projet/';
const TALK_PAGE = '/parlons-projet/';

/** Current pathname without the trailing slash, so '/projets/' and '/projets' are one route. */
const currentPath = () => decodeURI(window.location.pathname).replace(/\/+$/, '') || '/';

// Real line icons for each service — matches `iconKey` in data.js. Keep in sync when adding a service.
const SERVICE_ICONS = { monitor: Monitor, smartphone: Smartphone, bot: Bot, clapperboard: Clapperboard, compass: Compass };

function CompetenceIllustration({ kind }) {
  const id = `competence-${kind}`;
  return <svg className={`competence-illustration competence-${kind}`} viewBox="0 0 72 72" role="img" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f8ffe2" /><stop offset="1" stopColor="#a4d83b" /></linearGradient>
      <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#25483d" /><stop offset="1" stopColor="#102822" /></linearGradient>
      <filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="2" floodColor="#061b15" floodOpacity=".35" /></filter>
    </defs>
    <circle cx="36" cy="36" r="34" fill={`url(#${id}-glass)`} />
    <circle cx="36" cy="36" r="33.3" fill="none" stroke="#d4f652" strokeOpacity=".55" />
    {kind === 'automation' && <g filter={`url(#${id}-shadow)`} fill="none" stroke={`url(#${id}-metal)`} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M19 25h13l7 11h14M19 47h12l8-11M51 25v-7M53 47h-8"/><circle cx="18" cy="25" r="4" fill="#d4f652"/><circle cx="18" cy="47" r="4" fill="#d4f652"/><circle cx="55" cy="36" r="5" fill="#d4f652"/><circle cx="51" cy="17" r="3" fill="#d4f652"/><circle cx="53" cy="47" r="3" fill="#d4f652"/><path d="M35 26v20" stroke="#8fcf83" strokeDasharray="2 4"/></g>}
    {kind === 'instrumentation' && <g filter={`url(#${id}-shadow)`} fill="none" stroke={`url(#${id}-metal)`} strokeWidth="3" strokeLinecap="round"><path d="M18 45a18 18 0 1 1 36 0"/><path d="m36 36 10-10"/><circle cx="36" cy="36" r="4" fill="#d4f652"/><path d="M22 44h-3m9-15-2-3m10-4v-4m10 11 3-3m-2 18h5" strokeWidth="2"/><path d="M26 51h20" stroke="#8fcf83" strokeWidth="2"/></g>}
    {kind === 'plc' && <g filter={`url(#${id}-shadow)`} stroke={`url(#${id}-metal)`} strokeWidth="2.4" strokeLinejoin="round"><rect x="19" y="16" width="34" height="40" rx="5" fill="#16372f"/><rect x="24" y="21" width="24" height="12" rx="2" fill="#0b211d"/><path d="M28 27h7m3 0h6" stroke="#b8ef60" strokeLinecap="round"/><circle cx="27" cy="39" r="2" fill="#d4f652"/><circle cx="36" cy="39" r="2" fill="#83d5b0"/><circle cx="45" cy="39" r="2" fill="#d4f652"/><path d="M25 47h22M25 52h22" strokeLinecap="round"/><path d="M24 59v3m8-3v3m8-3v3m8-3v3" stroke="#d4f652" strokeLinecap="round"/></g>}
    {kind === 'software' && <g filter={`url(#${id}-shadow)`} fill="none" stroke={`url(#${id}-metal)`} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><rect x="16" y="19" width="40" height="34" rx="5" fill="#15362e"/><path d="M17 28h38" stroke="#85ba7a" strokeWidth="2"/><circle cx="23" cy="24" r="1.3" fill="#d4f652" stroke="none"/><circle cx="28" cy="24" r="1.3" fill="#b6e895" stroke="none"/><path d="m29 37-6 5 6 5m14-10 6 5-6 5m-4-12-4 14"/><path d="M25 59h22m-11-6v6" stroke="#8fcf83" strokeWidth="2"/></g>}
  </svg>;
}

function SectionTitle({ eyebrow, children, text }) {
  return <div className="section-title" data-reveal>
    <span className="eyebrow"><i />{eyebrow}</span>
    <h2>{children}</h2>
    {text && <p>{text}</p>}
  </div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const path = currentPath();
  const homePath = path === '/' || path === '/index.html';
  const sectionHref = (id) => homePath ? `#${id}` : `/#${id}`;
  // The dark pill follows the page you are on: '/' for Accueil, and any sub-path for the others
  // (so '/services/applications-mobiles' still lights up Services).
  const isAt = (target) => target === '/' ? homePath : path === target || path.startsWith(`${target}/`);
  const mark = (target) => ({ className: isAt(target) ? 'active' : undefined, 'aria-current': isAt(target) ? 'page' : undefined });
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    const onKeyDown = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKeyDown);
    return () => { document.body.classList.remove('menu-open'); window.removeEventListener('keydown', onKeyDown); };
  }, [open]);
  const close = () => setOpen(false);
  return <>
  <header className="site-header">
    <a className="brand" href={sectionHref('top')} aria-label="Allahra Dionadji Gilchrist, accueil">
      <b>AG<span>.</span></b><i /><span><strong>ALLAHRA D. GILCHRIST</strong><small>CONTROL & AUTOMATION ENGINEER</small></span>
    </a>
    <nav className="nav" aria-label="Navigation principale">
      <a {...mark('/')} href={sectionHref('top')}>Accueil</a>
      <a {...mark('/projets')} href="/projets/">Projets</a>
      <div className="nav-dropdown" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
        <button {...mark('/services')} data-magnetic aria-expanded={servicesOpen} onClick={() => setServicesOpen(!servicesOpen)}>Services <ChevronDown size={14} /></button>
        <div className={`services-menu ${servicesOpen ? 'visible' : ''}`}>
          {services.map((service) => <a key={service.slug} href={`/services/${service.slug}/`} onClick={() => setServicesOpen(false)}><span>{service.number}</span>{service.title}<ArrowUpRight size={14} /></a>)}
          <a className="all-services" href="/services/" onClick={() => setServicesOpen(false)}>Tous les services <ArrowRight size={14} /></a>
        </div>
      </div>
      <a {...mark('/boutique')} href="/boutique/">Boutique</a>
      <a {...mark('/ressources')} href="/ressources/">Ressources</a>
      <a {...mark('/apropos')} href="/apropos/">À propos</a>
    </nav>
    <div className="header-actions">
      <a className="nav-contact" data-magnetic href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Discutons</a>
      <button className="menu-toggle" data-magnetic onClick={() => setOpen(!open)} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    </div>
  </header>
  {open && <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Menu principal" onMouseDown={(event) => event.target === event.currentTarget && close()}>
    <div className="menu-glow" />
    <div className="menu-overlay-head"><a className="brand menu-brand" href={sectionHref('top')} onClick={close}><b>AG<span>.</span></b><i /><span><strong>ALLAHRA D. GILCHRIST</strong><small>CONTROL & AUTOMATION ENGINEER</small></span></a><button className="menu-close" onClick={close} aria-label="Fermer le menu"><X /></button></div>
    <nav className="menu-links" aria-label="Menu complet">
      <a {...mark('/')} href={sectionHref('top')} onClick={close}><small>01</small>Accueil</a><a {...mark('/projets')} href="/projets/" onClick={close}><small>02</small>Projets</a>
      <div className="menu-service-group"><a {...mark('/services')} href="/services/" onClick={close}><small>03</small>Services</a><div>{services.map((service) => <a key={service.slug} href={`/services/${service.slug}/`} onClick={close}>{service.title}<ArrowUpRight size={14} /></a>)}</div></div>
      <a {...mark('/boutique')} href="/boutique/" onClick={close}><small>04</small>Boutique</a><a {...mark('/ressources')} href="/ressources/" onClick={close}><small>05</small>Ressources</a><a {...mark('/apropos')} href="/apropos/" onClick={close}><small>06</small>À propos</a><a {...mark('/coaching')} href="/coaching/" onClick={close}><small>07</small>Coaching privé</a><a href={sectionHref('contact')} onClick={close}><small>08</small>Contact</a>
    </nav>
    <div className="menu-overlay-foot"><a className="button primary" href={BRIEF_PAGE} onClick={close}><ArrowUpRight size={17} /> DÉMARRER UN PROJET</a><span>N’DJAMENA, TCHAD · DISPONIBLE</span></div>
  </div>}
  </>;
}

function Hero() {
  const [activeSkill, setActiveSkill] = useState(null);
  const skills = [{ kind: 'automation', label: 'Automatisme' }, { kind: 'instrumentation', label: 'Instrumentation' }, { kind: 'plc', label: 'PLC & DCS' }, { kind: 'software', label: 'Logiciel' }];
  // Which hero-art card(s) light up when a competence is clicked.
  const highlightMap = { automation: ['plc'], instrumentation: ['instrumentation'], plc: ['plc', 'dcs'], software: ['software'] };
  const stats = [{ Icon: Code2, value: '7+', label: 'Projets réalisés' }, { Icon: Users, value: '10+', label: 'Clients accompagnés' }, { Icon: Sparkles, value: '3+', label: 'Produits digitaux' }, { Icon: Rocket, value: '100%', label: 'Engagement & qualité' }];
  const expertise = [
    { id: 'plc', project: 'versadrop', image: 'hero-expertise-plc.jpg', kicker: 'AUTOMATISME', title: 'PLC Programming' },
    { id: 'dcs', project: 'workflow-os', image: 'hero-expertise-dcs.jpg', kicker: 'SUPERVISION', title: 'DCS & SCADA' },
    { id: 'instrumentation', project: 'betsafe', image: 'hero-expertise-instrumentation.jpg', kicker: 'MESURE & CONTRÔLE', title: 'Instrumentation' },
    { id: 'robotics', project: 'clipilo', image: 'hero-expertise-robotics.jpg', kicker: 'SYSTÈMES INTELLIGENTS', title: 'Robotique' },
    { id: 'software', project: 'mtpay', image: 'hero-expertise-software.jpg', kicker: 'PRODUITS NUMÉRIQUES', title: 'Software Development' },
  ];
  return <>
  <section className="hero" id="top">
    <div className="hero-copy">
      <div className="pill"><Zap className="pill-bolt" fill="currentColor" strokeWidth={0} /> Ingénieur automaticien <b>•</b> Instrumentation <b>•</b> Développeur</div>
      <h1>Je conçois des<br /><em>systèmes de contrôle</em><br />fiables et performants.</h1>
      <p className="hero-lede">Ingénieur en génie informatique, spécialisé en systèmes de contrôle et d’automatisation : PLC, DCS, instrumentation et développement logiciel pour l’industrie.</p>
      <div className="capabilities">{skills.map(({ kind, label }) => <button type="button" className={`capability ${activeSkill === kind ? 'is-active' : ''}`} key={label} aria-pressed={activeSkill === kind} onClick={() => setActiveSkill((current) => current === kind ? null : kind)}><CompetenceIllustration kind={kind} /><small>{label}</small></button>)}</div>
      <div className="hero-buttons"><a className="button primary" data-magnetic href={WHATSAPP} target="_blank" rel="noreferrer"><ArrowUpRight /> Travailler avec moi</a><a className="button secondary" data-magnetic href="#projets"><span className="play-dot"><Play fill="currentColor" /></span> Voir mes projets</a></div>
      <div className="availability"><CalendarCheck className="availability-cal" /><i /> Disponible pour de nouveaux projets</div>
    </div>
    <div className={`hero-art ${activeSkill ? 'has-active' : ''}`} aria-label="Domaines d’expertise">
      <img className="hero-person" src={`${ASSET}hero-portrait-close.webp`} alt="Allahra Dionadji Gilchrist" onError={(event) => { if (!event.currentTarget.src.endsWith(HERO_PORTRAIT)) event.currentTarget.src = HERO_PORTRAIT; }} />
      {expertise.map((card) => <a href={`/projets/#${card.project}`} aria-label={`${card.title} : voir le projet associé`} className={`hero-expertise-card card-${card.id} ${activeSkill && highlightMap[activeSkill]?.includes(card.id) ? 'is-highlighted' : ''}`} key={card.id}>
        <img className="holo-layer holo-back" src={`${ASSET}${card.image}`} alt="" aria-hidden="true" />
        <img className="holo-layer holo-mid" src={`${ASSET}${card.image}`} alt="" aria-hidden="true" />
        <img className="holo-front" src={`${ASSET}${card.image}`} alt="" />
        <div><small>{card.kicker}</small><strong>{card.title}</strong></div>
        <ArrowUpRight className="hero-card-arrow" aria-hidden="true" />
      </a>)}
      <span className="hero-signature" aria-hidden="true">Allahra</span>
    </div>
  </section>
  <section className="stats-band" aria-label="Chiffres clés">
    <div className="hero-stats">{stats.map(({ Icon, value, label }) => <div key={label}><span><Icon size={26} /></span><CountUp value={value} label={label} /></div>)}</div>
  </section>
  </>;
}

function FeaturedProjects() {
  const rail = useRef(null);
  const move = (direction) => rail.current?.scrollBy({ left: direction * 360, behavior: 'smooth' });
  return <section className="section featured" id="projets">
    <div className="featured-heading">
      <SectionTitle eyebrow="02 · MES PROJETS EN VEDETTE" text="Applications, plateformes et solutions intelligentes que j’ai conçues pour résoudre de vrais problèmes.">Des projets qui<br />créent de la valeur.</SectionTitle>
      <div className="rail-buttons"><button data-magnetic aria-label="Projet précédent" onClick={() => move(-1)}><ChevronLeft /></button><button data-magnetic aria-label="Projet suivant" onClick={() => move(1)}><ChevronRight /></button></div>
    </div>
    <div className="featured-rail" ref={rail}>{projects.slice(0, 5).map((project, index) => <a className="featured-card spotlight-card" data-cursor="hover" href={project.href} target="_blank" rel="noreferrer" key={project.name}>
      <img src={`${PROJECT}${project.image}`} alt={project.name} /><span className="feature-index">0{index + 1} <ArrowUpRight size={15} /></span>
      <div><small>{project.type}</small><h3>{project.name}</h3><p>{project.desc}</p></div>
    </a>)}</div>
    <div className="rail-note"><span>01 / 05</span><span>GLISSEZ POUR EXPLORER <ArrowRight size={14} /></span></div>
    <a className="featured-viewall" data-magnetic href="/projets/">Voir tous mes projets <ArrowRight size={14} /></a>
  </section>;
}

function MarqueeBand() {
  // Icons are lucide — a hand-drawn open-source set on a strict 24px grid — shown as clean line
  // marks on the band instead of filled blobs, so they read as signage at every size.
  const phrases = [
    { label: 'CONTRÔLE', Icon: SlidersHorizontal },
    { label: 'AUTOMATISATION', Icon: Cpu },
    { label: 'INSTRUMENTATION', Icon: Gauge },
    { label: 'SOFTWARE', Icon: Code2 },
    { label: 'INDUSTRIE', Icon: Factory },
  ];
  return <div className="marquee-band" aria-label="Contrôle, automatisation, instrumentation, logiciel et industrie">
    <div className="marquee-track" aria-hidden="true">{[...phrases, ...phrases].map(({ label, Icon }, index) => <span key={`${label}-${index}`}>{label}<Icon className="marquee-icon" strokeWidth={1.5} absoluteStrokeWidth /></span>)}</div>
  </div>;
}

const slugify = (name) => name.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function ProjectArchive() {
  const [filter, setFilter] = useState('Tous');
  // Arriving from a hero card (/projets/#slug): scroll to that project and flash it.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id && document.getElementById(id);
    if (!target) return undefined;
    const timer = setTimeout(() => { target.scrollIntoView({ block: 'center', behavior: 'smooth' }); target.classList.add('is-targeted'); }, 350);
    return () => clearTimeout(timer);
  }, []);
  const visibleProjects = useMemo(() => filter === 'Tous' ? projects : projects.filter((project) => project.category === filter), [filter]);
  return <section className="section archive" id="archive">
    <SectionTitle eyebrow="01 · TOUS MES PROJETS">9 produits en ligne.<br />Testez-les vous-même.</SectionTitle>
    <div className="filter-row" aria-label="Filtrer les projets">{categories.map((category) => <button key={category} className={filter === category ? 'filter active' : 'filter'} onClick={() => setFilter(category)} aria-pressed={filter === category}>{category}<span>{category === 'Tous' ? projects.length : projects.filter((project) => project.category === category).length}</span></button>)}</div>
    <div className="project-grid">{visibleProjects.map((project, index) => <a className="project-card spotlight-card" id={slugify(project.name)} data-cursor="hover" href={project.href} target="_blank" rel="noreferrer" key={project.name}>
      <div className="project-image"><img src={`${PROJECT}${project.image}`} alt={`Capture du site ${project.name}`} /><span><ArrowUpRight /></span></div>
      <div className="project-meta"><span>{project.category}</span><span>{String(index + 1).padStart(2, '0')}</span></div>
      <h3>{project.name}</h3><p>{project.desc}</p><small>{project.tech}</small>
    </a>)}</div>
  </section>;
}

function SignatureArrow() {
  return <svg className="about-sign-arrow" viewBox="0 0 90 120" fill="none" aria-hidden="true">
    <path d="M78 6C84 38 76 72 50 94c-9 8-20 14-31 18" stroke="#1b1b17" strokeWidth="2.1" strokeLinecap="round" />
    <path d="M28 96l-9 17 19 3" stroke="#1b1b17" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

function About() {
  const pillars = [
    { Icon: Lightbulb, title: 'IDÉES', text: 'Analyser les opportunités' },
    { Icon: Code2, title: 'DÉVELOPPER', text: 'Construire des solutions solides' },
    { Icon: ArrowUpRight, title: 'IMPACT', text: 'Créer de la valeur réelle' },
  ];
  return <section className="about-page" id="apropos">
    <div className="about-left" data-reveal>
      <div className="about-eyebrow"><b>01</b><i /><span>À PROPOS DE MOI</span></div>
      <div className="about-tags">
        <span className="about-chip"><i />INGÉNIEUR AUTOMATICIEN</span>
        <span className="about-route">N’DJAMENA <ArrowRight size={13} /> MONDE</span>
      </div>
      <h1>Le même esprit derrière chaque <em>projet.</em></h1>
      <p className="about-lede">Je suis Allahra Dionadji Gilchrist, ingénieur basé à N’Djamena, Tchad. Diplômé d’un B.Eng en génie informatique (systèmes de contrôle et d’automatisation), j’aide les industries et les entreprises à fiabiliser leurs procédés et à transformer leurs idées en produits concrets — du PLC au logiciel.</p>
      <div className="about-pillars">{pillars.map(({ Icon, title, text }) => <div key={title}><span><Icon size={17} /></span><div><b>{title}</b><small>{text}</small></div></div>)}</div>
      <a className="about-cta" data-magnetic href="/ressources/"><span><ArrowUpRight size={19} /></span>PLUS SUR MON PARCOURS</a>
    </div>

    <div className="about-figure" data-reveal>
      <img className="about-person" src={HERO_PORTRAIT} alt="Allahra Dionadji Gilchrist" onError={(event) => { if (!event.currentTarget.src.endsWith(HERO_PORTRAIT_FALLBACK)) event.currentTarget.src = HERO_PORTRAIT_FALLBACK; }} />
      <div className="about-sign" aria-hidden="true"><span>Allahra</span><SignatureArrow /></div>
      <div className="about-xp"><div><b>2+ ans</b><small>d’expérience<br />en automatisme</small></div><BarChart3 size={30} /></div>
    </div>

    <div className="about-cards">
      <div className="about-stats" data-reveal>{aboutStats.map(({ value, label }) => <div key={label}><b>{value}</b><small>{label}</small></div>)}</div>
      <div className="about-stack" data-reveal>
        <div className="about-card-head"><span>MON STACK PRINCIPAL</span><ArrowUpRight size={18} /></div>
        <div className="stack-grid">{stackTiles.map(({ slug, label }) => <div key={slug}><TechIcon slug={slug} /><small>{label}</small></div>)}</div>
      </div>
      <a className="about-degree" data-reveal href="/ressources/">
        <div className="about-card-head"><span className="degree-mark"><GraduationCap size={19} /></span><div className="degree-title"><strong>{diploma.title}</strong><small>{diploma.subtitle}</small></div><ArrowUpRight size={18} /></div>
        <p>{diploma.text}</p>
      </a>
    </div>
  </section>;
}

function Process() {
  const steps = [
    { number: '01', title: 'Comprendre', text: 'J’analyse le besoin, le marché et les opportunités.', Icon: Search },
    { number: '02', title: 'Concevoir', text: 'Je propose une solution adaptée et un plan clair.', Icon: Lightbulb },
    { number: '03', title: 'Développer', text: 'Je construis, teste et affine jusqu’à un produit solide.', Icon: Code2 },
    { number: '04', title: 'Lancer & optimiser', text: 'Je vous accompagne jusqu’à l’impact et l’amélioration.', Icon: BarChart3 },
  ];
  const trail = ['IDÉES', 'PRODUITS', 'IMPACT'];
  return <section className="process-band" data-reveal>
    <div className="process-glow" aria-hidden="true" />
    <div className="process-band-top">
      <span className="process-eyebrow"><b>03</b><i className="process-rule" />MA FAÇON DE TRAVAILLER<i className="process-dot" /></span>
      <nav className="process-trail" aria-hidden="true">{trail.map((word, index) => <span key={word}>{index > 0 && <ArrowRight size={11} />}{word}</span>)}</nav>
    </div>
    <div className="process-band-body">
      <div className="process-intro"><h2>De l’idée<br />au <em>produit.</em></h2><p>Un processus simple, efficace et orienté résultats.</p></div>
      <div className="process-cards">{steps.map(({ number, title, text, Icon }) => <article key={number}>
        <div className="process-card-top"><span className="process-icon"><Icon size={16} /></span><ArrowRight className="process-arrow" size={15} /></div>
        <b>{number}</b><h3>{title}</h3><p>{text}</p>
      </article>)}</div>
    </div>
  </section>;
}

function Certifications() {
  const items = [['G', 'GOOGLE', 'Certifications Google', 'Compétences numériques & technologies Google.'], ['M', 'MICROSOFT', 'Certifications Microsoft', 'Parcours Microsoft Learn validés.'], ['S', 'SKILL UP', 'Certifications Skill Up', 'Formations pratiques certifiantes.'], ['+', 'ET BIEN D’AUTRES', 'Apprentissage continu', 'De nouvelles certifications chaque année.']];
  return <section className="section certs" id="certifications"><SectionTitle eyebrow="01 · CERTIFICATIONS &amp; RESSOURCES" text="Des compétences validées par des acteurs majeurs de la tech — et une curiosité qui ne s’arrête jamais.">Certifié par les plus grands.</SectionTitle><div className="cert-grid">{items.map(([mark, eyebrow, title, description]) => <article key={title}><span className="cert-mark">{mark}</span><small>{eyebrow}</small><h3>{title}</h3><p>{description}</p></article>)}</div></section>;
}

function Services() {
  const pillars = [
    { Icon: MessageCircle, title: 'ÉCOUTE', text: 'Comprendre vos besoins' },
    { Icon: Zap, title: 'SOLUTIONS', text: 'Des solutions adaptées' },
    { Icon: BarChart3, title: 'RÉSULTATS', text: 'Un impact mesurable' },
  ];
  const trail = ['IDÉES', 'DÉVELOPPEMENT', 'LANCEMENT', 'CROISSANCE'];
  return <section className="section services" id="services">
    <div className="services-top">
      <span className="about-eyebrow"><b>01</b><i /><span>MES SERVICES</span></span>
      <nav className="services-trail" aria-hidden="true">{trail.map((word, index) => <span key={word}>{index > 0 && <ArrowRight size={11} />}{word}</span>)}</nav>
    </div>
    <div className="services-layout">
      <div className="services-intro" data-reveal>
        <h2>Des services pour transformer<br />vos idées en <em>produits réels.</em></h2>
        <p>Applications web et mobiles, plateformes SaaS, automatisation et IA — avec un focus sur la performance et l’impact réel.</p>
        <div className="services-pillars">{pillars.map(({ Icon, title, text }) => <div key={title}><span><Icon size={16} /></span><div><b>{title}</b><small>{text}</small></div></div>)}</div>
        <div className="services-cta-row">
          <a className="about-cta" data-magnetic href={TALK_PAGE}><span><ArrowUpRight size={19} /></span>DISCUTONS DE VOTRE PROJET</a>
          <a className="services-link" href="/projets/">Voir tous les projets <ArrowRight size={14} /></a>
        </div>
      </div>
      <div className="service-grid">
        {services.map((service, index) => {
          const Icon = SERVICE_ICONS[service.iconKey] ?? Monitor;
          const dark = (Math.floor(index / 2) + (index % 2)) % 2 === 1;
          const wide = index === services.length - 1 && services.length % 2 === 1;
          return <article className={`service-card spotlight-card ${dark ? 'is-dark' : ''} ${wide ? 'service-card-wide' : ''}`} data-cursor="hover" key={service.slug}>
            <img src={`${ASSET}${service.image}`} alt="" />
            <div className="service-content">
              <span className="service-icon"><Icon size={20} /></span>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <ul>{service.tags.map((tag) => <li key={tag}><span className="service-check"><Check size={10} /></span>{tag}</li>)}</ul>
              <a className="service-link" href={`/services/${service.slug}/`}><span className="service-link-arrow"><ArrowUpRight size={16} /></span><span className="service-link-text">Tout ce que<br /><b>je propose</b></span></a>
            </div>
          </article>;
        })}
      </div>
    </div>
  </section>;
}

function Contact() {
  return <>
    <section className="cta"><div><span className="eyebrow">04 · UN PROJET EN TÊTE ?</span><h2>Construisons ensemble quelque chose d’exceptionnel.</h2><p>Vous avez une idée, un besoin ou un projet ? Parlons-en et faisons-en une réalité.</p><ul><li>Échange rapide et gratuit</li><li>Solutions adaptées à vos besoins</li><li>Accompagnement de A à Z</li><li>Focus sur les résultats</li></ul><a className="button primary" href={WHATSAPP} target="_blank" rel="noreferrer">Discutons maintenant <ArrowUpRight size={17} /></a></div><div className="cta-media"><img src={`${ASSET}cta_photo-DjH8LqDc.jpg`} alt="Bureau d’Allahra Dionadji Gilchrist" /></div></section>
    <section className="contact section" id="contact"><div><span className="eyebrow">05 · CONTACT</span><h2>Parlons de votre projet.</h2><p>SaaS, application mobile, automatisation ou vidéo motion design : dites-moi ce que vous voulez construire.</p><a className="button primary" href={BRIEF_PAGE}>Démarrer un projet <ArrowUpRight size={17} /></a></div><div className="socials"><a href={WHATSAPP} target="_blank" rel="noreferrer"><span className="social-icon"><MessageCircle /></span><b>WhatsApp</b><span className="social-detail">{PHONE}</span></a><a href={`tel:${PHONE.replace(/\s/g, '')}`}><span className="social-icon"><Phone /></span><b>Téléphone</b><span className="social-detail">{PHONE}</span></a><a href={`mailto:${EMAIL}`}><span className="social-icon"><Mail /></span><b>Email</b><span className="social-detail">{EMAIL}</span></a><a href={`mailto:${PRO_EMAIL}`}><span className="social-icon"><Mail /></span><b>Email pro</b><span className="social-detail">{PRO_EMAIL}</span></a></div></section>
  </>;
}

/* ---------------------------------------------------------------------------
   Project forms
   The site is a static front-end, so nothing is posted to a server: the answers
   are assembled into one readable message that the visitor sends through
   WhatsApp (instant) or their mail client. Nothing is stored or sent without
   the visitor pressing a button.
--------------------------------------------------------------------------- */

function buildMessage(title, entries) {
  const lines = entries.filter(([, value]) => value && String(value).trim().length).map(([label, value]) => `• ${label} : ${Array.isArray(value) ? value.join(', ') : value}`);
  return `${title}\n\n${lines.join('\n')}`;
}

function Field({ label, hint, required, children }) {
  return <label className="field">
    <span className="field-label">{label}{required && <i aria-hidden="true">*</i>}</span>
    {hint && <span className="field-hint">{hint}</span>}
    {children}
  </label>;
}

function ChipGroup({ options, value, onChange, multiple = false, name }) {
  const selected = multiple ? value : [value].filter(Boolean);
  const toggle = (option) => {
    if (!multiple) return onChange(value === option ? '' : option);
    return onChange(selected.includes(option) ? selected.filter((item) => item !== option) : [...selected, option]);
  };
  return <div className="chip-group" role="group" aria-label={name}>
    {options.map((option) => <button type="button" key={option} className={`chip ${selected.includes(option) ? 'is-on' : ''}`} aria-pressed={selected.includes(option)} onClick={() => toggle(option)}>{option}</button>)}
  </div>;
}

/** The two send buttons + the guard that keeps someone from sending an empty brief. */
function FormActions({ title, entries, missing }) {
  const [tried, setTried] = useState(false);
  const message = buildMessage(title, entries);
  const blocked = missing.length > 0;
  const guard = (event) => {
    if (!blocked) return;
    event.preventDefault();
    setTried(true);
    document.querySelector('.field-missing')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };
  const whatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  const mail = `mailto:${PRO_EMAIL}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(message)}`;
  return <div className="form-actions">
    {tried && blocked && <p className="form-error" role="alert">Encore un instant : {missing.join(', ')}.</p>}
    <div className="form-buttons">
      <a className="button primary" href={whatsapp} target="_blank" rel="noreferrer" onClick={guard}><MessageCircle size={17} /> Envoyer sur WhatsApp</a>
      <a className="button secondary" href={mail} onClick={guard}><Mail size={17} /> Envoyer par email</a>
    </div>
    <p className="form-note">Vos réponses partent dans un message que vous relisez avant l’envoi — rien n’est enregistré sur ce site.</p>
  </div>;
}

function FormHero({ eyebrow, title, lede, steps }) {
  return <section className="form-hero">
    <a className="form-back" href="/"><ArrowLeft size={15} /> Retour à l’accueil</a>
    <span className="eyebrow"><i />{eyebrow}</span>
    <h1>{title}</h1>
    <p>{lede}</p>
    <ul className="form-steps">{steps.map((step, index) => <li key={step}><b>{String(index + 1).padStart(2, '0')}</b>{step}</li>)}</ul>
  </section>;
}

const PROJECT_TYPES = ['Site web / vitrine', 'Boutique en ligne', 'Application mobile', 'Plateforme SaaS', 'Automatisation & IA', 'Système de contrôle (PLC / DCS / SCADA)', 'Instrumentation & mesure', 'Autre'];
const BUDGETS = ['< 500 000 FCFA', '500 000 – 1,5 M FCFA', '1,5 – 5 M FCFA', '> 5 M FCFA', 'À définir ensemble'];
const DEADLINES = ['Urgent — moins d’un mois', '1 à 3 mois', '3 à 6 mois', 'Flexible'];

function ProjectBriefPage() {
  const [form, setForm] = useState({ name: '', company: '', contact: '', types: [], goal: '', problem: '', audience: '', features: '', existing: '', budget: '', deadline: '', success: '', extra: '' });
  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
  const setValue = (key) => (value) => setForm((current) => ({ ...current, [key]: value }));
  const missing = [
    !form.name.trim() && 'votre nom',
    !form.contact.trim() && 'un moyen de vous répondre',
    !form.goal.trim() && 'l’objectif du projet',
  ].filter(Boolean);
  const entries = [
    ['Nom', form.name], ['Entreprise', form.company], ['Contact', form.contact],
    ['Type de projet', form.types], ['Objectif principal', form.goal], ['Problème actuel', form.problem],
    ['Utilisateurs visés', form.audience], ['Fonctionnalités attendues', form.features], ['Existant', form.existing],
    ['Budget', form.budget], ['Délai', form.deadline], ['Mesure du succès', form.success], ['Précisions', form.extra],
  ];
  return <><Header /><main className="form-page">
    <FormHero
      eyebrow="DÉMARRER UN PROJET"
      title="Le brief qui met votre projet sur de bons rails."
      lede="Douze questions, cinq minutes. Elles couvrent tout ce dont j’ai besoin pour comprendre votre besoin, estimer le travail et vous répondre avec une proposition précise plutôt qu’un devis au hasard."
      steps={['Vous', 'Votre projet', 'Cadre & budget']}
    />

    <form className="form-body" onSubmit={(event) => event.preventDefault()}>
      <fieldset className="form-block">
        <legend><Users size={16} /> 01 · Vous</legend>
        <div className="field-row">
          <Field label="Votre nom" required><input className={missing.length && !form.name.trim() ? 'field-missing' : ''} value={form.name} onChange={set('name')} placeholder="Prénom et nom" autoComplete="name" /></Field>
          <Field label="Entreprise / organisation" hint="Laissez vide si c’est un projet personnel."><input value={form.company} onChange={set('company')} placeholder="Nom de la structure" autoComplete="organization" /></Field>
        </div>
        <Field label="Comment vous répondre" hint="Email ou numéro WhatsApp — le plus simple pour vous." required>
          <input className={missing.length && !form.contact.trim() ? 'field-missing' : ''} value={form.contact} onChange={set('contact')} placeholder="email@exemple.com ou +235 ..." />
        </Field>
      </fieldset>

      <fieldset className="form-block">
        <legend><Target size={16} /> 02 · Votre projet</legend>
        <Field label="De quel type de projet s’agit-il ?" hint="Plusieurs choix possibles.">
          <ChipGroup name="types" multiple options={PROJECT_TYPES} value={form.types} onChange={setValue('types')} />
        </Field>
        <Field label="Qu’est-ce que ce projet doit accomplir ?" hint="L’objectif en une ou deux phrases, vu du résultat attendu." required>
          <textarea className={missing.length && !form.goal.trim() ? 'field-missing' : ''} rows={3} value={form.goal} onChange={set('goal')} placeholder="Ex. : permettre à mes clients de commander et payer en ligne sans passer par WhatsApp." />
        </Field>
        <Field label="Qu’est-ce qui ne fonctionne pas aujourd’hui ?" hint="Le problème concret, les pertes de temps, les erreurs, les coûts.">
          <textarea rows={3} value={form.problem} onChange={set('problem')} placeholder="Ex. : les commandes se perdent, la saisie est manuelle, l’arrêt machine n’est pas tracé…" />
        </Field>
        <div className="field-row">
          <Field label="Qui va l’utiliser ?" hint="Clients, opérateurs, équipe interne…"><input value={form.audience} onChange={set('audience')} placeholder="Ex. : 12 opérateurs + 2 superviseurs" /></Field>
          <Field label="Ce qui existe déjà" hint="Outils, machines, site, API, fichiers Excel…"><input value={form.existing} onChange={set('existing')} placeholder="Ex. : automate Siemens S7-1200, site WordPress" /></Field>
        </div>
        <Field label="Les fonctions indispensables" hint="Ce sans quoi le projet n’a pas d’intérêt pour vous.">
          <textarea rows={3} value={form.features} onChange={set('features')} placeholder="Ex. : paiement Mobile Money, supervision temps réel, export mensuel…" />
        </Field>
      </fieldset>

      <fieldset className="form-block">
        <legend><Wallet size={16} /> 03 · Cadre &amp; budget</legend>
        <Field label="Budget envisagé" hint="Une fourchette suffit : elle oriente la solution, elle ne la limite pas.">
          <ChipGroup name="budget" options={BUDGETS} value={form.budget} onChange={setValue('budget')} />
        </Field>
        <Field label="Pour quand ?"><ChipGroup name="deadline" options={DEADLINES} value={form.deadline} onChange={setValue('deadline')} /></Field>
        <Field label="À quoi saurez-vous que c’est réussi ?" hint="Le critère que vous regarderez dans trois mois.">
          <textarea rows={2} value={form.success} onChange={set('success')} placeholder="Ex. : 30 % de commandes en plus, zéro saisie manuelle, arrêts divisés par deux." />
        </Field>
        <Field label="Autre chose à savoir ?"><textarea rows={2} value={form.extra} onChange={set('extra')} placeholder="Contraintes, site à visiter, personnes à impliquer…" /></Field>
      </fieldset>

      <FormActions title="Nouveau brief projet — portfolio Allahra D. Gilchrist" entries={entries} missing={missing} />
    </form>

    <section className="form-switch"><p>Vous préférez d’abord m’expliquer l’idée avec vos mots ?</p><a href={TALK_PAGE}>Parlons de votre projet <ArrowRight size={15} /></a></section>
  </main><Footer /></>;
}

const TALK_PROMPTS = ['Je veux automatiser une tâche répétitive', 'Je veux vendre en ligne', 'Je veux superviser mes équipements', 'J’ai une idée, je ne sais pas par où commencer'];
const TALK_STAGES = ['Simple idée', 'Projet défini', 'Déjà commencé', 'À reprendre / corriger'];

function TalkProjectPage() {
  const [form, setForm] = useState({ name: '', contact: '', stage: '', story: '' });
  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
  const missing = [!form.story.trim() && 'quelques mots sur votre projet', !form.contact.trim() && 'un moyen de vous répondre'].filter(Boolean);
  const entries = [['Nom', form.name], ['Contact', form.contact], ['Où en est le projet', form.stage], ['Ce qu’il veut accomplir', form.story]];
  return <><Header /><main className="form-page talk-page">
    <FormHero
      eyebrow="PARLONS DE VOTRE PROJET"
      title="Racontez-moi ce que vous voulez accomplir."
      lede="Pas de formulaire interminable ici : écrivez-le comme vous le diriez à voix haute. Je lis tout, et je reviens vers vous avec une première piste concrète."
      steps={['Votre idée', 'Votre contact', 'Ma réponse']}
    />
    <form className="form-body" onSubmit={(event) => event.preventDefault()}>
      <fieldset className="form-block">
        <legend><MessageCircle size={16} /> Votre projet, avec vos mots</legend>
        <Field label="Qu’essayez-vous d’accomplir ?" hint="Le contexte, ce qui vous bloque, ce que vous imaginez. Aucune mise en forme attendue." required>
          <textarea className={`talk-textarea ${missing.length && !form.story.trim() ? 'field-missing' : ''}`} rows={8} value={form.story} onChange={set('story')} placeholder="Écrivez ici…" />
        </Field>
        <div className="talk-prompts">
          <span>Besoin d’un point de départ ?</span>
          {TALK_PROMPTS.map((prompt) => <button type="button" key={prompt} onClick={() => setForm((current) => ({ ...current, story: current.story ? `${current.story.trim()}\n${prompt} : ` : `${prompt} : ` }))}>{prompt}</button>)}
        </div>
        <Field label="Où en êtes-vous ?"><ChipGroup name="stage" options={TALK_STAGES} value={form.stage} onChange={(value) => setForm((current) => ({ ...current, stage: value }))} /></Field>
      </fieldset>
      <fieldset className="form-block">
        <legend><Send size={16} /> Pour vous répondre</legend>
        <div className="field-row">
          <Field label="Votre nom"><input value={form.name} onChange={set('name')} placeholder="Prénom et nom" autoComplete="name" /></Field>
          <Field label="Email ou WhatsApp" required><input className={missing.length && !form.contact.trim() ? 'field-missing' : ''} value={form.contact} onChange={set('contact')} placeholder="email@exemple.com ou +235 ..." /></Field>
        </div>
      </fieldset>
      <FormActions title="Parlons de votre projet — portfolio Allahra D. Gilchrist" entries={entries} missing={missing} />
    </form>
    <section className="form-switch"><p>Votre projet est déjà cadré et vous voulez une proposition chiffrée ?</p><a href={BRIEF_PAGE}><ClipboardList size={15} /> Remplir le brief complet <ArrowRight size={15} /></a></section>
  </main><Footer /></>;
}

function Footer() {
  const root = window.location.pathname === '/' ? '' : '/';
  return <footer className="footer">
    <a className="brand" href={`${root}#top`}><b>AG<span>.</span></b><i /><span><strong>ALLAHRA D. GILCHRIST</strong><small>CONTROL & AUTOMATION ENGINEER</small></span></a>
    <span>Basé à N’Djamena, Tchad · Disponible dans le monde entier</span>
    <small>© 2026 Allahra Dionadji Gilchrist. Tous droits réservés.</small>
    <nav className="footer-links" aria-label="Liens du pied de page"><a href="/projets/">Projets</a><a href="/services/">Services</a><a href="/boutique/">Boutique</a><a href="/ressources/">Ressources</a><a href="/apropos/">À propos</a><a href="/coaching/">Coaching privé</a><a href={`${root}#contact`}>Contact</a></nav>
    <nav className="footer-legal" aria-label="Informations légales"><a href="/mentions-legales/">Mentions légales</a><a href="/cgv/">CGV</a><a href="/confidentialite/">Confidentialité</a></nav>
  </footer>;
}

/** Each service's own page: its real inclusions (not a reused placeholder), its tools, and a
    cross-link to the other services — reached by clicking its card on /services/. */
function ServiceDetailPage({ service }) {
  const Icon = SERVICE_ICONS[service.iconKey] ?? Monitor;
  const others = services.filter((item) => item.slug !== service.slug);
  return <><Header /><main className="interior-page">
    <section className="interior-hero">
      <div>
        <span className="eyebrow"><i />{service.number} · MES SERVICES</span>
        <h1>{service.title}</h1>
        <p>{service.desc}</p>
        <div className="service-detail-tools">{service.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
        <a className="button primary" href={TALK_PAGE}><Icon size={16} /> Parlons de votre besoin</a>
      </div>
      <img src={`${ASSET}${service.image}`} alt="" />
    </section>

    <section className="section interior-details">
      <span className="eyebrow">CE QUI EST INCLUS</span>
      <div>{service.deliverables.map((item, index) => <article className="spotlight-card" data-cursor="hover" key={item.title}><small>0{index + 1}</small><h2>{item.title}</h2><p>{item.text}</p></article>)}</div>
    </section>

    <section className="section service-detail-others">
      <span className="eyebrow">LES AUTRES SERVICES</span>
      <div className="service-detail-others-grid">{others.map((item) => {
        const OtherIcon = SERVICE_ICONS[item.iconKey] ?? Monitor;
        return <a key={item.slug} href={`/services/${item.slug}/`}><span><OtherIcon size={16} /></span>{item.title}<ArrowUpRight size={14} /></a>;
      })}</div>
    </section>

    <section className="interior-cta"><h2>Vous voulez en discuter ?</h2><p>Décrivez-moi votre besoin et nous définirons ensemble la prochaine étape.</p><a className="button primary" href={BRIEF_PAGE}>Démarrer un projet <ArrowUpRight size={16} /></a></section>
  </main><Footer /></>;
}

function InteriorPage({ title, eyebrow, intro, image, bullets = [], legal = false }) {
  return <><Header /><main className="interior-page">
    <section className="interior-hero">
      <div><span className="eyebrow"><i />{eyebrow}</span><h1>{title}</h1><p>{intro}</p>{!legal && <a className="button primary" href={WHATSAPP} target="_blank" rel="noreferrer">Parlons de votre besoin <ArrowUpRight size={16} /></a>}</div>
      {image && <img src={`${ASSET}${image}`} alt="" />}
    </section>
    {bullets.length > 0 && <section className="section interior-details"><span className="eyebrow">CE QUE VOUS TROUVEREZ ICI</span><div>{bullets.map((bullet, index) => <article className="spotlight-card" key={bullet}><small>0{index + 1}</small><h2>{bullet}</h2><p>Une approche adaptée à vos objectifs, avec un accompagnement clair et des résultats concrets.</p></article>)}</div></section>}
    <section className="interior-cta"><h2>Vous voulez en discuter ?</h2><p>Décrivez-moi votre besoin et nous définirons ensemble la prochaine étape.</p><a className="button primary" href={WHATSAPP} target="_blank" rel="noreferrer">Me contacter <ArrowUpRight size={16} /></a></section>
  </main><Footer /></>;
}

function RoutedPage() {
  const path = decodeURI(window.location.pathname).replace(/\/+$/, '') || '/';
  const service = services.find((item) => path === `/services/${item.slug}`);
  if (service) return <ServiceDetailPage service={service} />;
  // These three sections used to live on the homepage; they now each get their own page,
  // reached from the matching nav item, with their original design, reveal animation and motion untouched.
  if (path === '/projets') return <><Header /><main><ProjectArchive /></main><Footer /></>;
  if (path === '/apropos') return <><Header /><main className="apropos-main"><About /></main><Footer /></>;
  if (path === '/services') return <><Header /><main><Services /></main><Footer /></>;
  if (path === '/ressources') return <><Header /><main><Certifications /></main><Footer /></>;
  if (path === '/demarrer-un-projet') return <ProjectBriefPage />;
  if (path === '/parlons-projet') return <TalkProjectPage />;
  const routes = {
    '/boutique': { title: 'Boutique', eyebrow: 'PROJETS & RESSOURCES', intro: 'Découvrez les outils, projets et ressources conçus autour du contrôle, de l’automatisation et du logiciel.', image: 'proj_scene-B-s9EZqM.jpg', bullets: ['Projets récents', 'Outils et ressources', 'Parlons de votre besoin'] },
    '/coaching': { title: 'Coaching privé', eyebrow: 'ACCOMPAGNEMENT', intro: 'Un accompagnement personnalisé pour structurer votre projet technique, progresser et passer à la réalisation.', image: 'about_photo-7TvEqA2a.webp', bullets: ['Clarifier votre objectif', 'Construire un plan d’action', 'Avancer avec un suivi personnalisé'] },
    '/mentions-legales': { title: 'Mentions légales', eyebrow: 'INFORMATIONS', intro: 'Informations relatives à l’édition et à l’hébergement de ce portfolio.', legal: true },
    '/cgv': { title: 'Conditions générales de vente', eyebrow: 'INFORMATIONS', intro: 'Les conditions d’une prestation sont définies dans un devis ou contrat validé avant le démarrage des travaux.', legal: true },
    '/confidentialite': { title: 'Confidentialité', eyebrow: 'INFORMATIONS', intro: 'Les informations transmises via les liens de contact servent uniquement à répondre à votre demande.', legal: true },
  };
  const page = routes[path];
  if (page) return <InteriorPage {...page} />;
  return <InteriorPage title="Page introuvable" eyebrow="404" intro="Cette page n’existe pas ou a été déplacée. Vous pouvez revenir à l’accueil et poursuivre votre visite." bullets={['Retour à l’accueil']} />;
}

const PAGE_TITLES = { '/projets': 'Projets', '/apropos': 'À propos', '/services': 'Services', '/ressources': 'Ressources', '/demarrer-un-projet': 'Démarrer un projet', '/parlons-projet': 'Parlons de votre projet' };

export default function App() {
  const home = window.location.pathname === '/' || window.location.pathname === '/index.html';
  const route = decodeURI(window.location.pathname).replace(/\/+$/, '') || '/';
  const service = services.find((item) => route === `/services/${item.slug}`);
  const pageTitle = service?.title ?? PAGE_TITLES[route] ?? 'Portfolio';
  useEffect(() => { document.title = home ? 'Allahra Dionadji Gilchrist — Control & Automation Engineer' : `${pageTitle} — Allahra Dionadji Gilchrist`; }, [home, pageTitle]);
  if (!home) return <><ScrollAndCardEffects /><RoutedPage /><ScrollProgress /><FloatingContact href={TALK_PAGE} /></>;
  return <><ScrollAndCardEffects /><Header /><main><Hero /><FeaturedProjects /><MarqueeBand /><Process /><Contact /></main><Footer /><ScrollProgress /><FloatingContact href={TALK_PAGE} /><a className="back-top" href="#top" aria-label="Retour en haut"><ArrowDownIcon /></a></>;
}

function ArrowDownIcon() { return <span aria-hidden="true">↑</span>; }
