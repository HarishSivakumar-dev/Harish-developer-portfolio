import { useEffect } from 'react';
import { ScrollTrigger } from '../utils/smoothScroll';
import { swarmOrchestrator } from './SwarmOrchestrator';

/**
 * Connects a section to SwarmOrchestrator via GSAP ScrollTrigger.
 * Triggers construction when scrolling down (onEnter) OR scrolling back up (onEnterBack),
 * and resets cleanly when scrolled out of view so re-entering rebuilds it.
 */
export function useSectionSwarm(id, ref, options = {}) {
  const { durationSec = 8.0, seed = 1, autoTrigger = false } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const unregister = swarmOrchestrator.registerSection(id, el, {
      durationSec,
      seed,
    });

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      end: 'bottom 12%',
      onEnter: () => swarmOrchestrator.triggerSection(id),
      onEnterBack: () => swarmOrchestrator.triggerSection(id),
      onLeave: () => swarmOrchestrator.resetSection(id),
      onLeaveBack: () => swarmOrchestrator.resetSection(id),
    });

    let initTimer;
    if (autoTrigger) {
      initTimer = setTimeout(() => {
        swarmOrchestrator.triggerSection(id);
      }, 100);
    }

    return () => {
      if (initTimer) clearTimeout(initTimer);
      st.kill();
      unregister();
    };
  }, [id, ref, durationSec, seed, autoTrigger]);
}
