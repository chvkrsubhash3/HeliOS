import { FormEvent, useMemo, useState } from 'react';
import { ExternalLink, TriangleAlert } from 'lucide-react';
import { BUG_REPORT_COMMANDS, LAB, RELEASES, SITE } from '../data/heliosConfig';
import { CommandBlock, CopyButton } from '../components/CommandBlock';

const EMPTY = { title: '', version: RELEASES[0].name, where: 'Virtual machine', model: '', ram: '', happened: '', expected: '', steps: '', logs: '' };
// Very long web addresses are refused, so long logs are pasted by hand
const MAX_URL = 7000;

export function ReportBugPage() {
  const [f, setF] = useState(EMPTY);
  const [notice, setNotice] = useState('');
  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  const report = (logs: string) => [
    `**HeliOS version:** ${f.version}`,
    `**Running on:** ${f.where}`,
    `**Computer model:** ${f.model || 'Not given'}`,
    `**Memory:** ${f.ram || 'Not given'}`,
    '', '### What happened', f.happened,
    '', '### What I expected', f.expected || 'Not given',
    '', '### Steps to repeat', f.steps || 'Not given',
    '', '### Log', '```text', logs || 'Not given', '```',
  ].join('\n');

  const full = useMemo(() => `# ${f.title || 'Bug report'}\n\n${report(f.logs)}`, [f]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!SITE.github) return;
    const link = (logs: string) => `${SITE.github.replace(/\/+$/, '')}/issues/new?${new URLSearchParams({ title: f.title, body: report(logs) })}`;
    let url = link(f.logs);
    const cut = url.length > MAX_URL;
    if (cut) url = link('(Paste the log here)');
    window.open(url, '_blank', 'noopener');
    setNotice(cut ? 'GitHub opened in a new tab. Your log was too long to send along, so paste it there yourself. Nothing is posted until you submit it on GitHub.' : 'GitHub opened in a new tab. Nothing is posted until you submit it there.');
  };

  return (
    <div className="wrap page">
      <h1>Report a bug</h1>
      <p className="lead">
        First check the <a href="#releases">known issues</a>{SITE.github && <> and the <a href={`${SITE.github.replace(/\/+$/, '')}/issues`}>existing reports</a></>}. Then tell us what happened.
      </p>
      <div className="warn"><TriangleAlert aria-hidden /><p><strong>Reports are public</strong>Remove passwords, Wi-Fi names and personal details from your text and logs.</p></div>

      <section className="block">
        <h2>Collect the details</h2>
        <p className="muted">Run these in a HeliOS terminal and copy the results into the log box below.</p>
        {BUG_REPORT_COMMANDS.map((c) => <CommandBlock key={c.code} {...c} />)}
      </section>

      <section className="block">
        <h2>Write the report</h2>
        <form onSubmit={submit}>
          <label className="w" htmlFor="b-title">Title<input id="b-title" required value={f.title} onChange={set('title')} placeholder="A short summary of the problem" /></label>
          <label htmlFor="b-version">HeliOS version<select id="b-version" value={f.version} onChange={set('version')}>{RELEASES.map((r) => <option key={r.id}>{r.name}</option>)}</select></label>
          <label htmlFor="b-where">Running on<select id="b-where" value={f.where} onChange={set('where')}><option>Virtual machine</option><option>Real computer</option></select></label>
          <label htmlFor="b-model">Computer model<input id="b-model" value={f.model} onChange={set('model')} placeholder="Laptop model or VirtualBox version" /></label>
          <label htmlFor="b-ram">Memory<input id="b-ram" value={f.ram} onChange={set('ram')} placeholder="For example, 4 GB" /></label>
          <label className="w" htmlFor="b-happened">What happened<textarea id="b-happened" required rows={3} value={f.happened} onChange={set('happened')} /></label>
          <label className="w" htmlFor="b-expected">What you expected<textarea id="b-expected" rows={2} value={f.expected} onChange={set('expected')} /></label>
          <label className="w" htmlFor="b-steps">Steps to repeat it<textarea id="b-steps" rows={3} value={f.steps} onChange={set('steps')} /></label>
          <label className="w" htmlFor="b-logs">Log text<textarea id="b-logs" rows={5} value={f.logs} onChange={set('logs')} style={{ fontFamily: 'var(--mono)' }} /></label>
          <div className="w acts" style={{ marginTop: 4 }}>
            {SITE.github && <button className="btn primary" type="submit">Continue on GitHub <ExternalLink size={18} aria-hidden /></button>}
            <CopyButton value={full} label="Copy report" />
          </div>
          {!SITE.github && <p className="w note">Online reports are not open yet. Use "Copy report" to keep your text and send it once they open.</p>}
          <div className="w" role="status">{notice && <p className="note">{notice}</p>}</div>
        </form>
      </section>

      <section className="block">
        <h2>Security problems</h2>
        <p className="muted">
          Do not post these publicly. {SITE.securityEmail ? <>Email <a href={`mailto:${SITE.securityEmail}`}>{SITE.securityEmail}</a>.</> : <>See the <a href={`${LAB}/security/`}>AkashaVyom Labs Security Centre</a> for how to report them.</>}
        </p>
      </section>
    </div>
  );
}
