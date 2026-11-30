import { AGENT_ORDER } from './cursorAgents';
import { clamp, lerp, minJerk } from './cursorGeometry';

/**
 * Central Swarm Orchestrator managing section construction plans, bidirectional
 * re-construction when scrolling up/down, multi-agent surveyor cursors, and
 * strict per-element cursor-synced reveals (every component stays hidden until built).
 */
class SwarmOrchestrator {
  constructor() {
    this.sections = new Map();
    this.listeners = new Set();
    this.reducedMotion = false;
    this.compactMode = false;
    this.speedMultiplier = 1;
    this.lastFrameMs = null;
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notifyStatus() {
    const activeCount = this.getActiveAgentCount();
    const summary = {
      activeAgents: activeCount,
      completedSections: Array.from(this.sections.values()).filter((s) => s.state === 'done').length,
      totalSections: this.sections.size,
      speedMultiplier: this.speedMultiplier,
    };
    this.listeners.forEach((fn) => fn(summary));
  }

  setSpeedMultiplier(next) {
    this.speedMultiplier = next;
    this.notifyStatus();
  }

  setEnvironment({ reducedMotion, compactMode }) {
    this.reducedMotion = reducedMotion;
    this.compactMode = compactMode;
    if (reducedMotion) {
      this.sections.forEach((entry) => {
        entry.progress = 1;
        entry.state = 'done';
        this.applyDoneToElement(entry);
      });
    }
  }

  registerSection(id, element, config = {}) {
    if (!element) return () => {};
    const entry = {
      id,
      element,
      seed: config.seed ?? this.sections.size + 1,
      durationSec: config.durationSec ?? 8.2,
      surface: element.getAttribute('data-surface') === 'light' ? 'light' : 'dark',
      progress: this.reducedMotion ? 1 : 0,
      state: this.reducedMotion ? 'done' : 'pending',
      tasks: [],
      tracks: [],
    };
    this.sections.set(id, entry);
    this.measureSection(id);
    if (this.reducedMotion) {
      this.applyDoneToElement(entry);
    } else {
      this.applyPendingToElement(entry);
    }
    this.notifyStatus();

    return () => {
      this.sections.delete(id);
      this.notifyStatus();
    };
  }

  applyPendingToElement(entry) {
    entry.element.classList.remove('swarm-done', 'swarm-building');
    entry.element.classList.add('swarm-pending');
    const nodes = entry.element.querySelectorAll('[data-swarm-node]');
    nodes.forEach((node) => {
      node.setAttribute('data-swarm-built', 'pending');
      node.style.opacity = '';
      node.style.clipPath = '';
      node.style.transform = '';
      this.resetSubDiagramNodes(node, false);
    });
  }

  applyDoneToElement(entry) {
    entry.element.classList.remove('swarm-pending', 'swarm-building');
    entry.element.classList.add('swarm-done');
    const nodes = entry.element.querySelectorAll('[data-swarm-node]');
    nodes.forEach((node) => {
      node.setAttribute('data-swarm-built', 'done');
      node.style.opacity = '';
      node.style.clipPath = '';
      node.style.transform = '';
      this.resetSubDiagramNodes(node, true);
    });
  }

  resetSubDiagramNodes(container, show) {
    const subNodes = container.querySelectorAll('.arch-svg-node, .hero-orch-node');
    subNodes.forEach((n) => {
      n.style.opacity = show ? '' : '0';
    });
    const svgLines = container.querySelectorAll('svg line');
    svgLines.forEach((line) => {
      line.style.opacity = show ? '' : '0';
    });
  }

  /**
   * Measures ALL [data-swarm-node] DOM elements so every component is revealed
   * strictly by the cursor swarm (mobile reduces visible pointer count in renderer, not tasks).
   */
  measureSection(id) {
    const entry = this.sections.get(id);
    if (!entry || !entry.element) return;

    const scrollY = window.scrollY;
    const nodes = Array.from(entry.element.querySelectorAll('[data-swarm-node]'));

    const tasks = [];
    const tracks = [];
    const vw = window.innerWidth;

    const buildTrackForTask = (agent, kind, box, start, end, trackIdx) => {
      const entrySide = trackIdx % 2 === 0 ? -48 : vw + 48;
      const exitSide = trackIdx % 2 === 0 ? vw + 48 : -48;
      const bend = (trackIdx % 2 === 0 ? 1 : -1) * 0.17;
      const frames = [
        { t: Math.max(0, start - 0.08), x: entrySide, y: box.y - 38, bend: bend * 1.1 },
      ];

      if (kind === 'frame') {
        frames.push({ t: start, x: box.x, y: box.y, bend });
        frames.push({
          t: lerp(start, end, 0.58),
          x: box.x + box.w,
          y: box.y + box.h,
          bend: -bend * 0.5,
        });
        frames.push({ t: end, x: box.x + box.w * 0.5, y: box.y + box.h * 0.5, bend: 0 });
      } else if (kind === 'type') {
        frames.push({ t: start, x: box.x, y: box.y + box.h * 0.5, bend });
        frames.push({
          t: lerp(start, end, 0.86),
          x: box.x + box.w,
          y: box.y + box.h * 0.5,
          bend: 0,
        });
      } else if (kind === 'drag') {
        frames.push({ t: start, x: box.x + 28, y: box.y + 18, bend });
        frames.push({ t: lerp(start, end, 0.82), x: box.x, y: box.y, bend: 0 });
      } else {
        frames.push({ t: start, x: box.x, y: box.y + box.h * 0.5, bend });
        frames.push({
          t: lerp(start, end, 0.82),
          x: box.x + box.w,
          y: box.y + box.h * 0.5,
          bend: 0,
        });
      }

      frames.push({
        t: Math.min(1, end + 0.09),
        x: exitSide,
        y: box.y + box.h + 26,
        bend: 0.14,
      });

      return { agent, frames };
    };

    const totalSteps = Math.max(1, nodes.length);
    const stepFraction = 0.72 / totalSteps;

    nodes.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const kind = el.getAttribute('data-swarm-kind') || 'frame';
      const orderAttr = el.getAttribute('data-swarm-order');
      const stepIdx = orderAttr !== null ? Number(orderAttr) : idx;
      const agent = AGENT_ORDER[(idx + entry.seed) % AGENT_ORDER.length];

      const box = {
        x: rect.left,
        y: rect.top + scrollY,
        w: rect.width,
        h: rect.height,
      };

      const start = clamp(0.02 + clamp(stepIdx, 0, totalSteps) * stepFraction * 0.86, 0.01, 0.72);
      const end = clamp(start + Math.max(0.24, stepFraction * 1.48), start + 0.18, 0.92);

      tasks.push({ el, kind, box, agent, start, end });
      tracks.push(buildTrackForTask(agent, kind, box, start, end, idx));
    });

    // Collaborative auxiliary surveyor cursors on desktop (brings active swarm up to 11-12 agents)
    if (!this.compactMode && tasks.length > 0) {
      const targetSwarmSize = Math.min(12, AGENT_ORDER.length);
      const extraNeeded = Math.max(0, targetSwarmSize - tracks.length);
      for (let e = 0; e < extraNeeded; e++) {
        const refTask = tasks[e % tasks.length];
        const agent = AGENT_ORDER[(tracks.length + entry.seed + e) % AGENT_ORDER.length];
        const start = clamp(0.05 + (e / Math.max(1, extraNeeded)) * 0.56, 0.04, 0.65);
        const end = clamp(start + 0.28, start + 0.2, 0.93);
        const auxBox = {
          x: refTask.box.x + (e % 2 === 0 ? 12 : refTask.box.w * 0.45),
          y: refTask.box.y + (e % 3) * 14,
          w: Math.max(72, refTask.box.w * 0.42),
          h: Math.max(28, refTask.box.h * 0.45),
        };
        const auxKind = e % 2 === 0 ? 'frame' : 'connect';
        tasks.push({ el: null, kind: auxKind, box: auxBox, agent, start, end });
        tracks.push(buildTrackForTask(agent, auxKind, auxBox, start, end, tracks.length));
      }
    }

    entry.tasks = tasks;
    entry.tracks = tracks;
  }

  measureAll() {
    this.sections.forEach((_, id) => this.measureSection(id));
  }

  triggerSection(id) {
    const entry = this.sections.get(id);
    if (!entry) return;

    if (this.reducedMotion) {
      entry.progress = 1;
      entry.state = 'done';
      this.applyDoneToElement(entry);
      this.notifyStatus();
      return;
    }

    if (entry.state === 'building' || entry.state === 'done') return;

    this.measureSection(id);
    entry.progress = 0.01;
    entry.state = 'building';
    this.applyPendingToElement(entry);
    entry.element.classList.remove('swarm-pending', 'swarm-done');
    entry.element.classList.add('swarm-building');
    this.notifyStatus();
  }

  resetSection(id) {
    const entry = this.sections.get(id);
    if (!entry || this.reducedMotion) return;
    if (entry.state === 'pending') return;

    entry.progress = 0;
    entry.state = 'pending';
    this.applyPendingToElement(entry);
    this.notifyStatus();
  }

  replayAll() {
    this.sections.forEach((entry) => {
      if (this.reducedMotion) return;
      entry.progress = 0;
      entry.state = 'pending';
      this.applyPendingToElement(entry);
    });
    this.triggerSection('hero');
    this.notifyStatus();
  }

  syncTaskElements(entry) {
    const p = entry.progress;

    entry.tasks.forEach((task) => {
      const { el, kind, start, end } = task;
      if (!el) return;

      if (p < start) {
        if (el.getAttribute('data-swarm-built') !== 'pending') {
          el.setAttribute('data-swarm-built', 'pending');
          el.style.opacity = '';
          el.style.clipPath = '';
          el.style.transform = '';
          this.resetSubDiagramNodes(el, false);
        }
        return;
      }

      if (p >= end) {
        if (el.getAttribute('data-swarm-built') !== 'done') {
          el.setAttribute('data-swarm-built', 'done');
          el.style.opacity = '';
          el.style.clipPath = '';
          el.style.transform = '';
          this.resetSubDiagramNodes(el, true);
        }
        return;
      }

      const localT = clamp((p - start) / Math.max(end - start, 0.01), 0, 1);
      el.setAttribute('data-swarm-built', 'active');

      if (kind === 'type') {
        const wipeP = clamp(localT / 0.85, 0, 1);
        el.style.opacity = String(lerp(0.15, 1, Math.min(1, wipeP * 2.2)));
        el.style.clipPath = `inset(0 ${((1 - wipeP) * 100).toFixed(1)}% 0 0)`;
      } else if (kind === 'drag') {
        const moveP = minJerk(clamp(localT / 0.8, 0, 1));
        el.style.opacity = String(lerp(0.05, 1, moveP));
        const dx = lerp(26, 0, moveP).toFixed(1);
        const dy = lerp(18, 0, moveP).toFixed(1);
        const sc = lerp(0.96, 1, moveP).toFixed(3);
        el.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sc})`;
      } else if (kind === 'frame') {
        const frameP = minJerk(clamp(localT / 0.76, 0, 1));
        el.style.opacity = String(lerp(0.04, 1, frameP));
      } else {
        const connP = minJerk(clamp(localT / 0.85, 0, 1));
        el.style.opacity = String(lerp(0.08, 1, connP));
        el.style.transform = `scale(${lerp(0.97, 1, connP).toFixed(3)})`;

        // Progressively assemble individual architecture nodes & SVG edges
        const subNodes = el.querySelectorAll('.arch-svg-node, .hero-orch-node');
        if (subNodes.length > 0) {
          subNodes.forEach((n, idx) => {
            const threshold = (idx / subNodes.length) * 0.72;
            const nodeAlpha = clamp((connP - threshold) / 0.25, 0, 1);
            n.style.opacity = String(nodeAlpha);
          });
        }
        const svgLines = el.querySelectorAll('svg line');
        if (svgLines.length > 0) {
          svgLines.forEach((line, idx) => {
            const threshold = 0.2 + (idx / svgLines.length) * 0.6;
            line.style.opacity = String(clamp((connP - threshold) / 0.2, 0, 1));
          });
        }
      }
    });
  }

  step(nowMs) {
    if (this.lastFrameMs === null) {
      this.lastFrameMs = nowMs;
      return;
    }
    const dt = Math.min((nowMs - this.lastFrameMs) / 1000, 0.06);
    this.lastFrameMs = nowMs;

    let anyCompleted = false;

    this.sections.forEach((entry) => {
      if (entry.state !== 'building') return;

      const pace = this.compactMode ? this.speedMultiplier * 1.15 : this.speedMultiplier;
      entry.progress = clamp(entry.progress + (dt * pace) / entry.durationSec, 0, 1);

      this.syncTaskElements(entry);

      if (entry.progress >= 0.995) {
        entry.progress = 1;
        entry.state = 'done';
        this.applyDoneToElement(entry);
        anyCompleted = true;
      }
    });

    if (anyCompleted) {
      this.notifyStatus();
    }
  }

  getActivePlans() {
    const list = [];
    this.sections.forEach((entry) => {
      if (entry.state === 'building' && entry.progress > 0.005 && entry.progress < 0.995) {
        list.push(entry);
      }
    });
    return list;
  }

  getActiveAgentCount() {
    let count = 0;
    this.sections.forEach((entry) => {
      if (entry.state === 'building') {
        count += this.compactMode ? Math.min(3, entry.tracks.length) : entry.tracks.length;
      }
    });
    return count;
  }
}

export const swarmOrchestrator = new SwarmOrchestrator();
