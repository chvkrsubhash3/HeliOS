import { useCallback, useEffect, useState } from 'react';
import { NAV_ITEMS, PageId } from './data/heliosConfig';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { DownloadPage } from './pages/DownloadPage';
import { InstallPage } from './pages/InstallPage';
import { DocsPage } from './pages/DocsPage';
import { ReleasesPage } from './pages/ReleasesPage';
import { ReportBugPage } from './pages/ReportBugPage';

function pageFromHash(): PageId {
  const id = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return NAV_ITEMS.find((n) => n.id === id)?.id ?? 'home';
}

export default function App() {
  const [page, setPage] = useState<PageId>(pageFromHash);

  useEffect(() => {
    const sync = () => {
      setPage(pageFromHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => {
    const label = NAV_ITEMS.find((n) => n.id === page)?.label;
    document.title = page === 'home' ? 'HeliOS 1.0 Eclipse | AkashaVyom Labs' : `${label} | HeliOS`;
  }, [page]);

  const openSearch = useCallback(() => {
    window.location.hash = 'docs';
    window.setTimeout(() => document.getElementById('docs-search')?.focus(), 80);
  }, []);

  return (
    <Layout page={page} onSearch={openSearch}>
      {page === 'home' && <HomePage />}
      {page === 'download' && <DownloadPage />}
      {page === 'install' && <InstallPage />}
      {page === 'docs' && <DocsPage />}
      {page === 'releases' && <ReleasesPage />}
      {page === 'report-a-bug' && <ReportBugPage />}
    </Layout>
  );
}
