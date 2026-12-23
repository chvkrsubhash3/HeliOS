import { KeyboardEvent, useState } from 'react';
import { HardDrive, Monitor, TriangleAlert } from 'lucide-react';
import { REAL_PC_STEPS, VIRTUALBOX_STEPS } from '../data/heliosConfig';

const TABS = [
  { id: 'vm', label: 'Virtual machine', Icon: Monitor, steps: VIRTUALBOX_STEPS },
  { id: 'pc', label: 'Real computer', Icon: HardDrive, steps: REAL_PC_STEPS },
];

export function InstallPage() {
  const [i, setI] = useState(0);
  const tab = TABS[i];
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    setI(1 - i);
    document.getElementById(`tab-${TABS[1 - i].id}`)?.focus();
  };
  return (
    <div className="wrap page">
      <h1>Install HeliOS</h1>
      <p className="lead">Try it in a virtual machine first. It is free, and your own files stay untouched.</p>
      <div className="tabs" role="tablist" aria-label="Where to install" onKeyDown={onKey}>
        {TABS.map(({ id, label, Icon }, n) => (
          <button key={id} id={`tab-${id}`} type="button" role="tab" aria-selected={n === i} aria-controls="steps" tabIndex={n === i ? 0 : -1} onClick={() => setI(n)}><Icon aria-hidden />{label}</button>
        ))}
      </div>
      <section id="steps" role="tabpanel" aria-labelledby={`tab-${tab.id}`}>
        {tab.id === 'pc' && (
          <div className="warn"><TriangleAlert aria-hidden /><p><strong>This can delete everything on your computer</strong>"Use entire disk" permanently deletes everything on that disk, including Windows. Back up first, and check the disk name and size before you continue.</p></div>
        )}
        <ol className="steps">{tab.steps.map(([title, text]) => <li key={title}><div><strong>{title}</strong><span>{text}</span></div></li>)}</ol>
      </section>
      <section className="block">
        <h2>Stuck on a step?</h2>
        <p className="muted">Slow downloads, black screens and lost internet are covered in the docs.</p>
        <a className="arrow" href="#docs">Open troubleshooting →</a>
      </section>
    </div>
  );
}
