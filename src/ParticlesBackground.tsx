import { useEffect, useState } from 'react';
import {
  tsParticles,
  type Container,
  type ISourceOptions,
} from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';

let engineReady: Promise<void> | undefined;
const options: ISourceOptions = {
  fullScreen: { enable: false },
  background: { color: { value: 'transparent' } },
  fpsLimit: 40,
  detectRetina: false,
  pauseOnBlur: true,
  pauseOnOutsideViewport: true,
  particles: {
    number: { value: 64 },
    color: { value: ['#d9ffac', '#a9dbc2', '#c2d2e2'] },
    links: {
      enable: true,
      color: '#b9dba2',
      distance: 170,
      opacity: 0.25,
      width: 0.8,
    },
    move: {
      enable: true,
      speed: 0.45,
      direction: 'none',
      outModes: { default: 'out' },
    },
    opacity: { value: { min: 0.4, max: 0.7 } },
    size: { value: { min: 1.5, max: 3.2 } },
  },
  interactivity: {
    detectsOn: 'window',
    events: {
      onHover: { enable: true, mode: 'grab' },
      onClick: { enable: false },
    },
    modes: { grab: { distance: 170, links: { opacity: 0.4 } } },
  },
};

export default function ParticlesBackground({ paused }: { paused: boolean }) {
  const [container, setContainer] = useState<Container>();
  useEffect(() => {
    let disposed = false;
    let instance: Container | undefined;
    engineReady ??= loadSlim(tsParticles);
    void engineReady
      .then(async () => {
        if (disposed) return;
        instance = await tsParticles.load({
          id: 'ambient-particles',
          options: {
            ...options,
            particles: {
              ...options.particles,
              number: { value: window.innerWidth < 768 ? 26 : 64 },
            },
          },
        });
        if (disposed) instance?.destroy();
        else setContainer(instance);
      })
      .catch(() => {
        /* Decorative effects must not prevent the portfolio from rendering. */
      });
    return () => {
      disposed = true;
      instance?.destroy();
    };
  }, []);
  useEffect(() => {
    if (paused) container?.pause();
    else container?.play();
  }, [container, paused]);
  return (
    <div
      id="ambient-particles"
      className="particle-canvas"
      aria-hidden="true"
    />
  );
}
