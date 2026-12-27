'use client';
// Motion effects: magnetic pull, 3D tilt, scroll reveal, counter, cursor glow
import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useMotionTemplate } from 'motion/react';

// The child moves a little towards the mouse, like a magnet
export function Magnetic({ children, strength = 0.3, className = '' }) {
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });
  const reduce = useReducedMotion();

  function move(event) {
    if (reduce || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * strength);
    y.set((event.clientY - box.top - box.height / 2) * strength);
  }
  return (
    <motion.span className={`inline-block ${className}`} style={{ x, y }} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.span>
  );
}

// Card tilts in 3D following the mouse
export function Tilt({ children, className = '' }) {
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });
  const reduce = useReducedMotion();

  function move(event) {
    if (reduce || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    ry.set(((event.clientX - box.left) / box.width - 0.5) * 9);
    rx.set(-((event.clientY - box.top) / box.height - 0.5) * 9);
  }
  return (
    <motion.div className={className} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} onPointerMove={move} onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      {children}
    </motion.div>
  );
}

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.5, delay }}>
      {children}
    </motion.div>
  );
}

export function CountUp({ value, format = (n) => n.toLocaleString('en-IN') }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const controls = animate(0, value || 0, { duration: 1.1, onUpdate: (n) => setShown(Math.round(n)) });
    return () => controls.stop();
  }, [seen, value]);
  return <span ref={ref}>{format(shown)}</span>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-primary via-secondary to-accent" style={{ scaleX: scrollYProgress }} />;
}

export function CursorGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const background = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, color-mix(in oklab, var(--color-accent) 14%, transparent), transparent 70%)`;
  useEffect(() => {
    const move = (event) => { x.set(event.clientX); y.set(event.clientY); };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [x, y]);
  return <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-30 hidden md:block" style={{ background }} />;
}
