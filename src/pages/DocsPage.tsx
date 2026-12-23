import { useMemo, useState } from 'react';
import { DOCS } from '../data/heliosConfig';
import { CommandBlock } from '../components/CommandBlock';

export function DocsPage() {
  const [query, setQuery] = useState('');
  const found = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return DOCS.filter((d) => {
      const text = JSON.stringify(d).toLowerCase();
      return words.every((w) => text.includes(w));
    });
  }, [query]);

  return (
    <div className="wrap page">
      <h1>Documentation</h1>
      <p className="lead">Everyday tasks, fixes for common problems and quick answers.</p>
      <div className="docs">
        <aside className="side">
          <label htmlFor="docs-search">Search the docs</label>
          <input id="docs-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try: wi-fi or update" />
          <nav aria-label="Topics">
            {found.map((d) => (
              <a key={d.id} href="#docs" onClick={(e) => { e.preventDefault(); document.getElementById(`doc-${d.id}`)?.scrollIntoView({ behavior: 'smooth' }); }}>{d.title}</a>
            ))}
          </nav>
        </aside>
        <div aria-live="polite">
          {found.length === 0 && (
            <div className="note"><p>Nothing matches "{query}". Try a shorter word, or <a href="#report-a-bug">tell us about the problem</a>.</p></div>
          )}
          {found.map((d) => (
            <article className="doc" key={d.id} id={`doc-${d.id}`}>
              <h2>{d.title}</h2>
              {d.blocks.map((b, i) => {
                if (b.type === 'paragraph') return <p key={i}>{b.text}</p>;
                if (b.type === 'command') return <CommandBlock key={i} label={b.label} code={b.code} />;
                if (b.type === 'faq') return <div key={i}><h3>{b.question}</h3><p>{b.answer}</p></div>;
                return <ul key={i}>{b.items.map(([t, x]) => <li key={t}><b>{t}.</b> {x}</li>)}</ul>;
              })}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
