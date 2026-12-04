import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

/** Desktop pointer: the outer ring tracks immediately; the small dot follows with easing. */
export function CustomCursor() {
  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches) return undefined;

    const ring = document.querySelector('.custom-cursor-ring');
    const dot = document.querySelector('.custom-cursor-dot');
    if (!ring || !dot) return undefined;

    document.documentElement.classList.add('has-cursor');
    const target = { x: -100, y: -100 };
    const lagged = { x: -100, y: -100 };
    let raf = 0;
    const onPointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      target.x = event.clientX;
      target.y = event.clientY;
    };
    const animate = () => {
      lagged.x += (target.x - lagged.x) * (reducedMotion.matches ? 1 : 0.16);
      lagged.y += (target.y - lagged.y) * (reducedMotion.matches ? 1 : 0.16);
      ring.style.transform = `translate3d(${target.x}px,${target.y}px,0) translate(-50%,-50%)`;
      dot.style.transform = `translate3d(${lagged.x}px,${lagged.y}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(animate);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    raf = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-cursor');
    };
  }, []);

  return <><span className="custom-cursor-ring" aria-hidden="true" /><span className="custom-cursor-dot" aria-hidden="true" /></>;
}

/** Reveal sections as they enter view and add pointer-following tilt/spotlight to cards. */
export function ScrollAndCardEffects() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealTargets = '[data-reveal],.project-card,.featured-card,.service-card,.cert-grid article,.process-grid article,.interior-details article';
    const allTargets = document.querySelectorAll(revealTargets);
    if (reduce || !('IntersectionObserver' in window)) {
      allTargets.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }
    document.documentElement.classList.add('reveal-ready');
    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        reveal.unobserve(entry.target);
      }
    }), { threshold: 0.01, rootMargin: '0px' });
    const observeNew = (root = document) => root.querySelectorAll?.(revealTargets).forEach((element, index) => {
      if (!element.classList.contains('is-visible')) {
        element.style.setProperty('--reveal-delay', `${Math.min(index % 5, 4) * 75}ms`);
        reveal.observe(element);
      }
    });
    observeNew();
    const mutations = new MutationObserver((records) => records.forEach((record) => record.addedNodes.forEach((node) => {
      if (node.nodeType === 1) {
        if (node.matches?.(revealTargets)) observeNew({ querySelectorAll: () => [node] });
        observeNew(node);
      }
    })));
    mutations.observe(document.body, { childList: true, subtree: true });

    const onPointerMove = (event) => {
      if (reduce || event.pointerType !== 'mouse') return;
      const magnet = event.target.closest?.('[data-magnetic],.button,.nav-contact,.menu-close');
      if (magnet) {
        const box = magnet.getBoundingClientRect();
        const dx = event.clientX - (box.left + box.width / 2);
        const dy = event.clientY - (box.top + box.height / 2);
        magnet.style.transform = `translate3d(${dx * 0.12}px,${dy * 0.16}px,0)`;
      }
      const card = event.target.closest('.spotlight-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rx = (y / rect.height - 0.5) * -5;
      const ry = (x / rect.width - 0.5) * 6;
      card.style.setProperty('--spot-x', `${x}px`);
      card.style.setProperty('--spot-y', `${y}px`);
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    };
    const onPointerOut = (event) => {
      const magnet = event.target.closest?.('[data-magnetic],.button,.nav-contact,.menu-close');
      if (magnet && !magnet.contains(event.relatedTarget)) magnet.style.transform = '';
      const card = event.target.closest?.('.spotlight-card');
      if (card && !card.contains(event.relatedTarget)) card.style.transform = '';
    };
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerout', onPointerOut);
    return () => {
      reveal.disconnect();
      mutations.disconnect();
      document.documentElement.classList.remove('reveal-ready');
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerout', onPointerOut);
    };
  }, []);
  return null;
}

export function FloatingContact({ href }) {
  const [shown, setShown] = useState(false);
  const [launching, setLaunching] = useState(false);
  useEffect(() => {
    const update = () => setShown(window.scrollY > Math.min(560, window.innerHeight * 0.7));
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  /** The arrow slides out to the right and a fresh one follows it in, then the page opens. */
  const launch = (event) => {
    if (launching) return event.preventDefault();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    event.preventDefault();
    setLaunching(true);
    window.setTimeout(() => { window.location.href = href; }, 520);
    return undefined;
  };

  return <a className={`floating-contact ${shown ? 'shown' : ''} ${launching ? 'is-launching' : ''}`} href={href} onClick={launch} aria-hidden={!shown} tabIndex={shown ? 0 : -1}>
    <span className="floating-contact-pulse">
      <ArrowRight className="fc-arrow fc-arrow-out" size={17} />
      <ArrowRight className="fc-arrow fc-arrow-in" size={17} aria-hidden="true" />
    </span>
    <span>Parlons de votre projet</span>
    <ArrowRight className="fc-trail" size={16} aria-hidden="true" />
  </a>;
}

export function ScrollProgress() {
  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? window.scrollY / max : 0;
        document.documentElement.style.setProperty('--scroll-progress', String(progress));
        document.querySelector('.site-header')?.classList.toggle('is-scrolled', window.scrollY > 18);
        const hero = document.querySelector('.hero-person');
        if (hero) hero.style.setProperty('--scroll-shift', `${Math.min(window.scrollY * 0.01, 8)}px`);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return <div className="scroll-progress" aria-hidden="true" />;
}

export function CountUp({ value, label }) {
  const [display, setDisplay] = useState('0');
  const node = useRef(null);
  useEffect(() => {
    const numeric = Number.parseInt(value, 10);
    const suffix = value.replace(String(numeric), '');
    if (!node.current) return undefined;
    if (!('IntersectionObserver' in window)) {
      setDisplay(value);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const start = performance.now();
      const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1600;
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - progress) ** 4;
        setDisplay(`${Math.round(numeric * eased)}${suffix}`);
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.disconnect();
    }, { threshold: 0.2 });
    observer.observe(node.current);
    return () => observer.disconnect();
  }, [value, label]);
  return <div className="count-stat" ref={node}><b>{display}</b><small>{label}</small></div>;
}
