import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | undefined;
let tickerCallback: ((time: number) => void) | undefined;

function cleanupLenis() {
  if (tickerCallback) gsap.ticker.remove(tickerCallback);
  tickerCallback = undefined;
  lenis?.destroy();
  lenis = undefined;
}

function initializeLenis() {
  cleanupLenis();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  lenis = new Lenis({
    autoRaf: false,
    smoothWheel: true,
    syncTouch: false,
  });
  lenis.on('scroll', ScrollTrigger.update);
  tickerCallback = (time) => lenis?.raf(time * 1000);
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);
}

document.addEventListener('astro:before-swap', cleanupLenis);
document.addEventListener('astro:page-load', initializeLenis);
initializeLenis();
