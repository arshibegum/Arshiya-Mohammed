import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

function getHasFinePointer() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(pointer: fine)').matches;
}

export default function CustomCursor() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [hasFinePointer, setHasFinePointer] = useState(getHasFinePointer);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState({ type: 'default', label: '' });

  const enabled = hasFinePointer && !prefersReducedMotion;

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const targetRef = useRef({ x: -100, y: -100 });
  const currentRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(pointer: fine)');
    const onChange = (e) => setHasFinePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('custom-cursor-active');
      return undefined;
    }

    document.body.classList.add('custom-cursor-active');

    let rafId = null;

    const handleMouseMove = (e) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const interactiveEl =
        e.target && typeof e.target.closest === 'function'
          ? e.target.closest('[data-cursor], a, button, input, textarea, [role="button"]')
          : null;
      if (interactiveEl) {
        const customLabel = interactiveEl.getAttribute('data-cursor');
        if (customLabel) {
          setCursorMode((prev) =>
            prev.type === 'label' && prev.label === customLabel
              ? prev
              : { type: 'label', label: customLabel },
          );
        } else if (interactiveEl.tagName === 'INPUT' || interactiveEl.tagName === 'TEXTAREA') {
          setCursorMode((prev) => (prev.type === 'text' ? prev : { type: 'text', label: '' }));
        } else {
          setCursorMode((prev) => (prev.type === 'hover' ? prev : { type: 'hover', label: '' }));
        }
      } else {
        setCursorMode((prev) => (prev.type === 'default' ? prev : { type: 'default', label: '' }));
      }
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    const animateRing = () => {
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.16;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentRef.current.x}px, ${currentRef.current.y}px, 0)`;
      }
      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    rafId = requestAnimationFrame(animateRing);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isLabel = cursorMode.type === 'label';
  const isHover = cursorMode.type === 'hover';
  const isText = cursorMode.type === 'text';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-200 ease-out ${
            isLabel
              ? 'h-12 w-12 border-[#B8502B] bg-[#141413] text-[#F6F4EF] shadow-md scale-110'
              : isHover
                ? 'h-10 w-10 border-[#B8502B]/80 bg-[#B8502B]/10 scale-110'
                : isText
                  ? 'h-7 w-1 rounded-sm border-transparent bg-[#B8502B]/40'
                  : 'h-8 w-8 border-[#141413]/35 bg-transparent'
          }`}
        >
          {isLabel && (
            <span className="font-mono text-[9px] font-medium tracking-wider uppercase">
              {cursorMode.label}
            </span>
          )}
        </div>
      </div>

      <div
        ref={dotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`rounded-full bg-[#B8502B] transition-all duration-150 ${
            isLabel || isText ? 'h-0 w-0 opacity-0' : isHover ? 'h-1.5 w-1.5 opacity-90' : 'h-1.5 w-1.5 opacity-100'
          }`}
        />
      </div>
    </div>
  );
}
