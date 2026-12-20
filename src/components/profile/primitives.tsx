import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

export function Section({ id, number, label, title, children, className = '', intro }: { id: string; number: string; label: string; title: string; children: ReactNode; className?: string; intro?: string }) {
  return <section id={id} className={`editorial-section ${className}`}><div className="section-inner"><div className="section-heading"><p className="eyebrow">{number} <span>/</span> {label}</p><h2>{title}</h2>{intro && <p className="section-intro">{intro}</p>}</div>{children}</div></section>;
}
export function AnchorButton({ href, children, outline = false }: { href: string; children: ReactNode; outline?: boolean }) {
  return <a className={`button ${outline ? 'button-outline' : 'button-gold'}`} href={href}>{children}<ArrowUpRight size={16}/></a>;
}
export function SurgeryCounter() {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(1050);
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      const start = performance.now();
      const animate = (now: number) => {
        const progress = Math.min((now - start) / 1400, 1);
        setCount(Math.round(1050 * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    });
    observer.observe(element);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);
  return <span ref={ref} aria-label="1,050 plus cardiac surgeries">{count.toLocaleString('en-US')}<span className="counter-plus">+</span></span>;
}
