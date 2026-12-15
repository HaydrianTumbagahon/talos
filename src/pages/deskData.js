export const validDeskSlugs = ['ai', 'web', 'apps', 'jobs', 'audio', 'gaming'];

const deskConfigs = {
  ai: {
    numeral: 'AI',
    ring: 'MODELS *** POLICY *** TOOLS',
    statement: 'MODELS ARE LEARNING. TRUST STILL NEEDS AN EDITOR.',
  },
  web: {
    numeral: 'WEB',
    ring: 'BROWSER *** PLATFORM *** STACK',
    statement: 'THE STACK CHANGES. THE PAGE STILL HAS TO LOAD.',
  },
  apps: {
    numeral: 'APP',
    ring: 'DESKTOP *** MOBILE *** TOOLING',
    statement: 'PLATFORMS PROMISE LESS FRICTION. USERS ASK FOR OWNERSHIP.',
  },
  jobs: {
    numeral: '26',
    ring: 'WORK *** SAMPLE *** 2026',
    statement: 'THE JOB SAMPLE IS A SAMPLE, NOT THE MARKET.',
  },
  audio: {
    numeral: 'AUDIO',
    ring: 'DAC *** IEM *** PHONES',
    statement: 'SOUND QUALITY LIVES IN THE SMALL DIFFERENCES.',
  },
  gaming: {
    numeral: 'GPU',
    ring: 'FPS *** INPUT *** DISPLAY',
    statement: 'FRAME RATES END. GOOD INPUT FEELS IMMEDIATE.',
  },
};

export const mediaItems = {
  audio: [
    {
      id: 'over-ear',
      caption: 'OVER-EAR HEADPHONES',
      alt: 'Grayscale over-ear headphones category',
      seed: 'talos-over-ear',
      width: 800,
      height: 800,
      aspect: '1:1',
    },
    {
      id: 'iem',
      caption: 'IN-EAR MONITOR',
      alt: 'Grayscale in-ear monitor category',
      seed: 'talos-iem',
      width: 800,
      height: 1200,
      aspect: '2:3',
    },
    {
      id: 'dac',
      caption: 'DESKTOP DAC',
      alt: 'Grayscale desktop DAC category',
      seed: 'talos-dac',
      width: 1200,
      height: 675,
      aspect: '16:9',
    },
  ],
  gaming: [
    {
      id: 'gpu',
      caption: 'GRAPHICS CARD',
      alt: 'Grayscale graphics card category',
      seed: 'talos-gpu',
      width: 800,
      height: 800,
      aspect: '1:1',
    },
    {
      id: 'monitor',
      caption: 'GAMING MONITOR',
      alt: 'Grayscale gaming monitor category',
      seed: 'talos-gaming-monitor',
      width: 1200,
      height: 675,
      aspect: '16:9',
    },
    {
      id: 'handheld',
      caption: 'HANDHELD CONSOLE',
      alt: 'Grayscale handheld console category',
      seed: 'talos-handheld',
      width: 800,
      height: 1200,
      aspect: '2:3',
    },
  ],
};

export function getDeskConfig(slug) {
  return deskConfigs[slug];
}
