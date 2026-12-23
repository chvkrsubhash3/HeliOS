import { ReactNode, useEffect, useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { LAB, NAV_ITEMS, PageId, SITE } from '../data/heliosConfig';
import { HeliosLogo } from './HeliosLogo';

interface Props { page: PageId; onSearch: () => void; children: ReactNode }

export function Layout({ page, onSearch, children }: Props) {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');

  useEffect(() => setOpen(false), [page]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleTheme = () => {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('helios-theme', next); } catch { /* private window */ }
    setDark(!dark);
  };

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <header className="head">
        <div className="wrap">
          <a className="brand" href="#home">
            <HeliosLogo />
            <span>{SITE.name}<small>by {SITE.maker}</small></span>
          </a>
          <nav id="nav" className={open ? 'nav open' : 'nav'} aria-label="Main">
            {NAV_ITEMS.map((n) => (
              <a key={n.id} href={n.href} aria-current={page === n.id ? 'page' : undefined} onClick={() => setOpen(false)}>{n.label}</a>
            ))}
          </nav>
          <div className="icons">
            <button className="icon" type="button" onClick={onSearch} aria-label="Search the docs"><Search /></button>
            <button className="icon" type="button" onClick={toggleTheme} aria-label={dark ? 'Use light theme' : 'Use dark theme'}>{dark ? <Sun /> : <Moon />}</button>
            <button className="icon burger" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav" aria-label="Menu">{open ? <X /> : <Menu />}</button>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} style={{ outline: 0 }}>{children}</main>

      <footer className="foot">
        <div className="wrap">
          <div className="cols">
            <div><strong>HeliOS</strong>{NAV_ITEMS.slice(1, 4).map((n) => <a key={n.id} href={n.href}>{n.label}</a>)}</div>
            <div>
              <strong>Support</strong>
              <a href="#releases">Releases</a>
              <a href="#report-a-bug">Report a bug</a>
              {SITE.github && <a href={SITE.github}>GitHub</a>}
              {SITE.contactEmail && <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>}
            </div>
            <div>
              <strong>{SITE.maker}</strong>
              <a href={LAB}>Main website</a>
              <a href={`${LAB}/products/`}>Products</a>
              <a href={`${LAB}/research/`}>Research</a>
              <a href={`${LAB}/about/`}>About us</a>
            </div>
            <div>
              <strong>Legal &amp; Trust</strong>
              <a href={`${LAB}/privacy/`}>Privacy Policy</a>
              <a href={`${LAB}/terms/`}>Terms and Conditions</a>
              <a href={`${LAB}/security/`}>Security Centre</a>
            </div>
          </div>
          <div className="legal">
            <p>{SITE.disclaimer}</p>
            <p>© 2026 {SITE.maker}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
