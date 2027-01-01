import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

// تمرير ناعم وتنقل متدرّج بين الأقسام + ظهور العناوين كلمة كلمة
export function useSiteMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const lenis = new Lenis({ lerp: 0.09 });
    const raf = (time) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(raf);

    // روابط الأقسام: انطلاق هادئ ثم تباطؤ، ومدة الرحلة حسب المسافة
    const onClick = (event) => {
      if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const link = event.target.closest?.('a[href^="#"]');
      const target = link && document.getElementById(link.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      const top = target.id === 'top' ? 0 : target.offsetTop;
      const distance = Math.abs(top - window.scrollY);
      lenis.scrollTo(top, {
        duration: gsap.utils.clamp(1.1, 2.4, 0.9 + distance / 4000),
        easing: (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2),
        force: true,
        onComplete: () => {
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        },
      });
      window.history.pushState(null, '', link.hash);
    };
    document.addEventListener('click', onClick);

    // ارتفاع الصفحة يتغير مع الخطوط والصور: نعيد حساب أماكن الظهور
    const refresh = gsap.delayedCall(0.25, () => ScrollTrigger.refresh()).pause();
    const resized = new ResizeObserver(() => refresh.restart(true));
    resized.observe(document.body);

    let alive = true;
    const context = gsap.context(() => {});
    document.fonts.ready.then(() => {
      if (!alive) return;
      context.add(() => {
        // العناوين تظهر في مكانها: شفافية فقط حتى لا يتحرك الكلام عكس التمرير
        document.querySelectorAll('[data-rise]').forEach((heading) => {
          SplitText.create(heading, {
            type: 'words',
            autoSplit: true,
            onSplit: (split) => gsap.from(split.words, {
              opacity: 0,
              duration: 0.6,
              ease: 'power1.out',
              stagger: 0.05,
              scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
            }),
          });
        });
      });
    });

    return () => {
      alive = false;
      resized.disconnect();
      refresh.kill();
      document.removeEventListener('click', onClick);
      context.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);
}
