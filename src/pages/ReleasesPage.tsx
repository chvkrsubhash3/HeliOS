import { Download } from 'lucide-react';
import { BASE_SUPPORT, RELEASES, SITE, STATUS_TEXT, VERSIONS } from '../data/heliosConfig';
import { CopyButton } from '../components/CommandBlock';

const DOT = { planned: 'state wait', testing: 'state wait', supported: 'state', security: 'state sec', ended: 'state end' };

function DownloadLink({ url }: { url?: string }) {
  if (!url) return <span className="muted">Coming soon</span>;
  return <a className="dl" href={url}><Download size={17} aria-hidden /> Download</a>;
}

export function ReleasesPage() {
  const showNotes = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
    el?.focus({ preventScroll: true });
  };
  return (
    <div className="wrap page">
      <h1>Releases</h1>
      <p className="lead">Every HeliOS version, with what changed and what we know still needs fixing.</p>

      <section className="block">
        <h2>HeliOS versions</h2>
        <table className="ver">
          <thead><tr><th scope="col">Version</th><th scope="col">Status</th><th scope="col">Download</th><th scope="col">First released</th><th scope="col">End of support</th><th scope="col">Based on</th></tr></thead>
          <tbody>
            {VERSIONS.map((v) => (
              <tr key={v.version}>
                <th scope="row">{v.version} {v.codename}</th>
                <td data-l="Status"><span className={DOT[v.status]}>{STATUS_TEXT[v.status]}</span></td>
                <td data-l="Download"><DownloadLink url={RELEASES.find((r) => r.version === v.version || r.version.startsWith(`${v.version}.`))?.isoUrl} /></td>
                <td data-l="First released">{v.firstReleased || 'Not yet'}</td>
                <td data-l="End of support">{v.endOfSupport || 'To be announced'}</td>
                <td data-l="Based on">{v.base}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted small">{BASE_SUPPORT.text} <a href={BASE_SUPPORT.link}>See the Debian page</a></p>
      </section>

      <section className="block">
        <h2>All releases</h2>
        <table className="ver">
          <thead><tr><th scope="col">Release</th><th scope="col">Release date</th><th scope="col">Size</th><th scope="col">Download</th><th scope="col">Click for more</th></tr></thead>
          <tbody>
            {RELEASES.map((r) => (
              <tr key={r.id}>
                <th scope="row">HeliOS {r.version}</th>
                <td data-l="Release date">{r.date || 'Not released yet'}</td>
                <td data-l="Size">{r.size}</td>
                <td data-l="Download"><DownloadLink url={r.isoUrl} /></td>
                <td data-l="More"><button type="button" className="linkish" onClick={() => showNotes(r.id)} aria-label={`Release notes for HeliOS ${r.version}`}>Release notes</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {RELEASES.map((r) => (
        <article className="block" key={r.id} id={r.id} tabIndex={-1}>
          <h2>{r.name}{r.latest && <span className="tag">Latest</span>}</h2>
          <dl className="spec">
            <div><dt>Status</dt><dd>{r.isoUrl ? <span className="state">Available</span> : <span className="state wait">In testing</span>}</dd></div>
            {r.date && <div><dt>Released</dt><dd>{r.date}</dd></div>}
            <div><dt>Base</dt><dd>{r.base}, {r.desktop} desktop</dd></div>
            <div><dt>File</dt><dd>{r.size}, 64-bit ({r.arch})</dd></div>
            <div><dt>SHA256</dt><dd>{r.sha256 ? <><code>{r.sha256}</code> <CopyButton value={r.sha256} /></> : 'Published together with the download'}</dd></div>
          </dl>
          {r.isoUrl && <a className="btn primary" href={r.isoUrl}><Download size={18} aria-hidden /> Download</a>}
          <div className="two">
            <div><h3>What's new</h3><ul>{r.whatsNew.map((x) => <li key={x}>{x}</li>)}</ul></div>
            <div><h3>Known issues</h3><ul>{r.knownIssues.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
        </article>
      ))}
      {SITE.planned.length > 0 && <section className="block"><h2>Planned</h2><ul>{SITE.planned.map((x) => <li key={x}>{x}</li>)}</ul></section>}
      <section className="block">
        <h2>How version numbers work</h2>
        <dl className="spec">
          <div><dt>1.0.1</dt><dd>Fixes only</dd></div>
          <div><dt>1.1</dt><dd>New features</dd></div>
          <div><dt>2.0</dt><dd>Major release</dd></div>
        </dl>
      </section>
    </div>
  );
}
