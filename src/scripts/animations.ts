import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let animationContext: gsap.Context | undefined;

function cleanupAnimations() {
  animationContext?.revert();
  animationContext = undefined;
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

function initializeAnimations() {
  cleanupAnimations();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  animationContext = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
      gsap.fromTo(
        element,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        },
      );
    });
  });
}

document.addEventListener('astro:before-swap', cleanupAnimations);
document.addEventListener('astro:page-load', initializeAnimations);
initializeAnimations();
