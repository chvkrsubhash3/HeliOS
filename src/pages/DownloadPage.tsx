import { Download } from 'lucide-react';
import { LATEST, REQUIREMENTS } from '../data/heliosConfig';
import { CommandBlock, CopyButton } from '../components/CommandBlock';

export function DownloadPage() {
  return (
    <div className="wrap page">
      <h1>Download HeliOS</h1>
      <p className="lead">{LATEST.name} for 64-bit Intel and AMD computers.</p>

      <section className="file" aria-label="ISO file">
        <div>
          <span className={LATEST.isoUrl ? 'state' : 'state wait'}>{LATEST.isoUrl ? 'Available' : 'In testing'}</span>
          <h2>{LATEST.filename}</h2>
          <p>{LATEST.size}, {LATEST.base}, {LATEST.desktop} desktop. Internet is needed during installation.</p>
        </div>
        {LATEST.isoUrl
          ? <a className="btn primary" href={LATEST.isoUrl}><Download size={18} aria-hidden /> Download ISO</a>
          : <span className="btn" aria-disabled="true">Download coming soon</span>}
        <div className="full">
          <strong>SHA256 checksum</strong>
          {LATEST.sha256
            ? <p><code>{LATEST.sha256}</code> <CopyButton value={LATEST.sha256} label="Copy checksum" /></p>
            : <p>Published together with the download.</p>}
        </div>
      </section>

      <section className="block">
        <h2>Check your download</h2>
        <p className="muted">Run one of these in the folder with the ISO. The result must match the checksum above exactly.</p>
        <CommandBlock label="Windows" code={`certutil -hashfile ${LATEST.filename} SHA256`} />
        <CommandBlock label="Linux" code={`sha256sum ${LATEST.filename}`} />
      </section>

      <section className="block">
        <h2>What your computer needs</h2>
        <dl className="spec">{REQUIREMENTS.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}</dl>
        <a className="arrow" href="#install">Next: install HeliOS →</a>
      </section>
    </div>
  );
}
