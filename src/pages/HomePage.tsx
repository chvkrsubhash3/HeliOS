import { CSSProperties, useEffect, useRef, useState } from 'react';
import { ArrowRight, AudioLines, BookOpen, Bug, Code, Download, HardDrive, Layers, LogIn, Monitor, Sparkles, Tag } from 'lucide-react';
import eclipse from '../assets/images/eclipse.jpg';
import { APPS, FEATURES, LATEST, SHOTS, STATS } from '../data/heliosConfig';

const ICONS = { layers: Layers, monitor: Monitor, login: LogIn, disk: HardDrive, wave: AudioLines, code: Code } as Record<string, typeof Layers>;

const NODES = [
  { label: 'Download', href: '#download', x: 32, y: 13, tone: 'warm', Icon: Download },
  { label: 'Install guide', href: '#install', x: 70, y: 13, tone: 'cool', Icon: Monitor },
  { label: "What's inside", href: '#inside', x: 10, y: 47, tone: 'warm', Icon: Sparkles },
  { label: 'Docs', href: '#docs', x: 91, y: 47, tone: 'cool', Icon: BookOpen },
  { label: 'Releases', href: '#releases', x: 32, y: 84, tone: 'warm', Icon: Tag },
  { label: 'Report a bug', href: '#report-a-bug', x: 70, y: 84, tone: 'cool', Icon: Bug },
];

// Two tilted orbits, drawn in a 600 x 600 box
const ORBIT_A = 'M54.5 430.5 A278 128 -28 0 1 545.5 169.5 A278 128 -28 0 1 54.5 430.5';
const ORBIT_B = 'M77.8 161.2 A262 150 32 0 1 522.2 438.8 A262 150 32 0 1 77.8 161.2';

export function HomePage() {
  const [shot, setShot] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const step = (by: number) => setShot((s) => (s === null ? s : (s + by + SHOTS.length) % SHOTS.length));

  useEffect(() => {
    if (shot !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [shot]);

  const goInside = (e: React.MouseEvent, href: string) => {
    if (href !== '#inside') return;
    e.preventDefault();
    document.getElementById('inside')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <h1><span>HeliOS 1.0</span><span>Eclipse.</span></h1>
            <p>A free desktop operating system from AkashaVyom Labs, based on Debian 13 with the lightweight XFCE desktop and an eclipse design from boot to login.</p>
            <div className="acts">
              <a className="btn primary" href="#download">Get HeliOS <ArrowRight size={18} aria-hidden /></a>
              <a className="btn ghost" href="#install">How to install</a>
              <a className="text" href="#docs">Read the docs →</a>
            </div>
          </div>
          <div className="orbit">
            <img src={eclipse} alt="" />
            <svg viewBox="0 0 600 600" aria-hidden="true">
              <defs>
                <radialGradient id="glow"><stop stopColor="#fff" /><stop offset=".22" stopColor="#8fd8ff" /><stop offset="1" stopColor="#19c8f5" stopOpacity="0" /></radialGradient>
                <radialGradient id="glow2"><stop stopColor="#fff" /><stop offset=".22" stopColor="#ffd089" /><stop offset="1" stopColor="#ffa318" stopOpacity="0" /></radialGradient>
                <linearGradient id="oa"><stop stopColor="#ffa318" stopOpacity=".85" /><stop offset="1" stopColor="#8fd8ff" stopOpacity=".5" /></linearGradient>
              </defs>
              <path d={ORBIT_A} fill="none" stroke="url(#oa)" strokeWidth="1.2" />
              <path d={ORBIT_B} fill="none" stroke="#6d86b3" strokeOpacity=".5" strokeWidth="1" strokeDasharray="2 5" />
              <circle className="sat" r="17" fill="url(#glow2)" style={{ offsetPath: `path("${ORBIT_A}")` } as CSSProperties} />
              <circle className="sat" r="12" fill="url(#glow)" style={{ offsetPath: `path("${ORBIT_A}")`, animationDelay: '-20s' } as CSSProperties} />
              <circle className="sat" r="11" fill="url(#glow)" style={{ offsetPath: `path("${ORBIT_B}")`, animationDuration: '54s', animationDelay: '-9s' } as CSSProperties} />
            </svg>
            {NODES.map(({ label, href, x, y, tone, Icon }) => (
              <a key={label} className={`node ${tone}`} href={href} style={{ left: `${x}%`, top: `${y}%` }} onClick={(e) => goInside(e, href)}>
                <i><Icon aria-hidden /></i>{label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="inside">
        <div className="wrap">
          <h2>What's inside HeliOS</h2>
          <p className="lead">A complete desktop with one look, from the first boot menu to the wallpaper.</p>
          <dl className="stats">{STATS.map((s) => <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>)}</dl>
          <div className="rules">
            {FEATURES.map((f) => {
              const Icon = ICONS[f.icon];
              return <article key={f.title} className={`rule ${f.tone}`}><Icon aria-hidden /><h3>{f.title}</h3><p>{f.text}</p></article>;
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>On your desktop from day one</h2>
          {APPS.map((a) => {
            const Icon = ICONS[a.icon];
            return (
              <article className="prod" key={a.name}>
                <div>
                  <span className="state">Included</span>
                  <h3>{a.name}</h3>
                  <p className="muted">{a.text}</p>
                  {a.link && <a className="arrow" href={a.link}>{a.linkText} →</a>}
                </div>
                <div className={`panel ${a.tone}`}><Icon aria-hidden /><ul>{a.points.map((p) => <li key={p}>{p}</li>)}</ul></div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <h2>See it for yourself</h2>
          <p className="lead">Real HeliOS 1.0 screens. Select one to see it larger.</p>
          <div className="shots">
            {SHOTS.map((s, i) => (
              <button key={s.title} type="button" className={i === 0 ? 'shot big' : 'shot'} onClick={() => setShot(i)}>
                <img src={s.src} alt={s.alt} loading="lazy" /><strong>{s.title}</strong><span>{s.text}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Four steps to HeliOS</h2>
          <ol className="quick">
            <li><strong>Download the ISO</strong>One {LATEST.size} file for 64-bit PCs.</li>
            <li><strong>Prepare it</strong>Write it to a USB drive, or add it to a virtual machine.</li>
            <li><strong>Start from it</strong>Choose "Install HeliOS" in the boot menu.</li>
            <li><strong>Follow the installer</strong>Pick your language, user and disk, then restart.</li>
          </ol>
          <a className="arrow" href="#install">Open the full install guide →</a>
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <h2>Found a problem?</h2>
          <p className="lead">Tell us what happened. The report page helps you collect the right details.</p>
          <a className="arrow" href="#report-a-bug">Report a bug →</a>
        </div>
      </section>

      <dialog ref={dialog} aria-label="Screenshot" onClose={() => setShot(null)} onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
        {shot !== null && (
          <>
            <header><strong>{SHOTS[shot].title}</strong><button type="button" className="plain" onClick={() => dialog.current?.close()}>Close</button></header>
            <img src={SHOTS[shot].src} alt={SHOTS[shot].alt} />
            <footer><button type="button" className="plain" onClick={() => step(-1)}>Previous</button><span>{shot + 1} of {SHOTS.length}</span><button type="button" className="plain" onClick={() => step(1)}>Next</button></footer>
          </>
        )}
      </dialog>
    </>
  );
}
