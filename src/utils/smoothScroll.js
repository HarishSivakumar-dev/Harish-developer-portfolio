import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

let lenisInstance = null;

/**
 * Initializes Lenis buttery smooth scrolling synchronized on the same rAF tick
 * as GSAP ScrollTrigger so cursor swarm reveals and scroll reveals stay frame-locked.
 */
export function initSmoothScroll() {
  if (typeof window === 'undefined') return () => {};

  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    lenisInstance = null;
    return () => {};
  }

  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }

  const lenis = new Lenis({
    lerp: 0.068,
    smoothWheel: true,
    wheelMultiplier: 0.72,
    touchMultiplier: 1.0,
    autoRaf: false,
  });

  lenisInstance = lenis;
  lenis.scrollTo(0, { immediate: true, force: true });

  const onScroll = () => {
    ScrollTrigger.update();
  };
  lenis.on('scroll', onScroll);

  const onBeforeUnload = () => {
    window.scrollTo(0, 0);
  };
  window.addEventListener('beforeunload', onBeforeUnload);

  const tick = (time) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    window.removeEventListener('beforeunload', onBeforeUnload);
    gsap.ticker.remove(tick);
    lenis.off('scroll', onScroll);
    lenis.destroy();
    if (lenisInstance === lenis) {
      lenisInstance = null;
    }
  };
}

export function getLenisScrollY() {
  if (lenisInstance) return lenisInstance.scroll;
  return typeof window !== 'undefined' ? window.scrollY : 0;
}

export function getLenis() {
  return lenisInstance;
}

export function scrollToSectionId(id) {
  const target = document.getElementById(id);
  if (!target) return;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 84);
    window.scrollTo(0, top);
    return;
  }

  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      offset: -84,
      duration: 1.5,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }

  const distance = Math.abs(target.getBoundingClientRect().top - 84);
  const duration = Math.min(2.1, Math.max(1.0, distance / 900));

  gsap.to(window, {
    duration,
    scrollTo: {
      y: target,
      offsetY: 84,
      autoKill: true,
    },
    ease: 'power3.out',
    overwrite: 'auto',
  });
}

export { gsap, ScrollTrigger };
