import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navigation } from '@/data/profile';
import { ThemeToggle } from '@/components/profile/theme-toggle';

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('overview');
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-15% 0px -65% 0px' });
    navigation.forEach(([, id]) => { const element = document.getElementById(id); if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  return <header className="site-header"><a className="wordmark" href="#overview" aria-label="Dr. Fekede Agwar Debel — home"><span>Dr. Fekede Agwar Debel<span className="wordmark-dot">.</span></span><small>CARDIOTHORACIC SURGEON</small></a>
    <div className="header-controls">
      <nav aria-label="Main navigation" className="desktop-nav">{navigation.map(([name, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{name}</a>)}</nav>
      <ThemeToggle />
      {ready && <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button>}
    </div>
    {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-nav">{navigation.map(([name, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined}>{name}</a>)}</nav>}
  </header>;
}
