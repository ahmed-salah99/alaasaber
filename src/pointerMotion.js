import { useEffect } from 'react';
import gsap from 'gsap';

const allowed = () => window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches;

// الزر ينجذب للمؤشر كالمغناطيس (فكرة Magnet من React Bits)
export function useMagnet(ref, pull = 0.25) {
  useEffect(() => {
    const node = ref.current;
    if (!node || !allowed()) return undefined;
    const x = gsap.quickTo(node, 'x', { duration: 0.5, ease: 'power3' });
    const y = gsap.quickTo(node, 'y', { duration: 0.5, ease: 'power3' });
    const move = (event) => {
      const box = node.getBoundingClientRect();
      x((event.clientX - box.left - box.width / 2) * pull);
      y((event.clientY - box.top - box.height / 2) * pull);
    };
    const leave = () => { x(0); y(0); };
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', leave);
    return () => {
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', leave);
      gsap.killTweensOf(node);
      gsap.set(node, { clearProps: 'transform' });
    };
  }, [ref, pull]);
}

// البطاقة تميل نحو المؤشر ويتحرك فوقها الضوء (فكرة Tilted Card من React Bits)
export function useTilt(ref, selector, max = 9) {
  useEffect(() => {
    const root = ref.current;
    if (!root || !allowed()) return undefined;
    let card = null;
    const rest = () => {
      if (card) gsap.to(card, { rotationX: 0, rotationY: 0, '--shine': 0, duration: 0.6, ease: 'power3', overwrite: true });
      card = null;
    };
    const move = (event) => {
      const next = event.target.closest?.(selector);
      if (next !== card) rest();
      if (!next || event.buttons) return;
      card = next;
      const box = card.parentElement.getBoundingClientRect();
      const px = (event.clientX - box.left) / box.width;
      const py = (event.clientY - box.top) / box.height;
      gsap.to(card, {
        rotationY: (px - 0.5) * 2 * max,
        rotationX: (0.5 - py) * 2 * max,
        transformPerspective: 900,
        '--shine': 1,
        '--sx': `${px * 100}%`,
        '--sy': `${py * 100}%`,
        duration: 0.4,
        ease: 'power3',
        overwrite: true,
      });
    };
    root.addEventListener('pointermove', move);
    root.addEventListener('pointerleave', rest);
    return () => {
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerleave', rest);
      gsap.killTweensOf(root.querySelectorAll(selector));
    };
  }, [ref, selector, max]);
}
