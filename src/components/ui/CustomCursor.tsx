import React, { useEffect, useRef } from 'react';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
    };

    const onEnter = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      if (target.dataset.hover) el.classList.add('hov');
    };
    const onLeave = () => el.classList.remove('hov');

    const attachHover = () => {
      document.querySelectorAll<HTMLElement>('[data-hover]').forEach(el => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', () => el.classList.add('off'));
    window.addEventListener('mouseenter', () => el.classList.remove('off'));

    attachHover();
    const interval = setInterval(attachHover, 2000);

    return () => {
      window.removeEventListener('mousemove', onMove);
      clearInterval(interval);
    };
  }, []);

  return <div ref={cursorRef} className="cursor" aria-hidden="true" />;
};

export default CustomCursor;
