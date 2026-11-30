// Monochromatic editorial cursor shades (Dark-surface light tones; light-surface adapts automatically)

export const CURSOR_AGENTS = {
  DESIGN_01: { id: 'DESIGN_01', role: 'Frame and Layout', tone: '#F3F2ED', lightTone: '#0D0D0D' },
  LAYOUT_02: { id: 'LAYOUT_02', role: 'Grid Alignment', tone: '#D4D3CD', lightTone: '#1C1C1B' },
  UI_03: { id: 'UI_03', role: 'Component Builder', tone: '#E6E5DF', lightTone: '#141414' },
  ARCH_04: { id: 'ARCH_04', role: 'Topology Architect', tone: '#BEBEB8', lightTone: '#2B2B29' },
  BUILD_05: { id: 'BUILD_05', role: 'System Assembler', tone: '#F8F8F4', lightTone: '#0A0A0A' },
  DATA_06: { id: 'DATA_06', role: 'State and Cache', tone: '#C9C8C2', lightTone: '#232322' },
  SYSTEM_07: { id: 'SYSTEM_07', role: 'Core Orchestrator', tone: '#ECEBE6', lightTone: '#121211' },
  DEV_08: { id: 'DEV_08', role: 'Runtime Engineer', tone: '#B4B3AD', lightTone: '#323230' },
  TYPO_09: { id: 'TYPO_09', role: 'Display Typography', tone: '#E2E1DC', lightTone: '#181817' },
  CONNECT_10: { id: 'CONNECT_10', role: 'Signal Bus', tone: '#CFCFC9', lightTone: '#262624' },
  GUIDE_11: { id: 'GUIDE_11', role: 'Spacing Guides', tone: '#DFDED8', lightTone: '#1E1E1D' },
  SPEC_12: { id: 'SPEC_12', role: 'Spec Annotator', tone: '#B8B8B2', lightTone: '#383836' },
  GRID_13: { id: 'GRID_13', role: 'Viewport Snap', tone: '#EAE9E4', lightTone: '#111110' },
  ORCH_14: { id: 'ORCH_14', role: 'Swarm Coordinator', tone: '#F5F4EF', lightTone: '#0D0D0D' },
};

export const AGENT_ORDER = Object.values(CURSOR_AGENTS);
