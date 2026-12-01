import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CallbackDrawer, DrawerContext } from './components/CallbackDrawer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { PageTransition } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { SpecializationsPage } from './pages/SpecializationsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PageId } from './data/alskyData';

function parseHashToPage(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').split('#')[0].toLowerCase();
  if (hash === 'services') return 'services';
  if (hash === 'specializations') return 'specializations';
  if (hash === 'about') return 'about';
  if (hash === 'contact') return 'contact';
  return 'home';
}

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(parseHashToPage);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerContext, setDrawerContext] = useState<DrawerContext>({ mode: 'employer' });

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseHashToPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId, sectionId?: string) => {
    setCurrentPage(page);
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenCallback = (context?: DrawerContext) => {
    setDrawerContext(context || { mode: 'employer' });
    setDrawerOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#181C22]">
        <Header
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenCallback={handleOpenCallback}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <PageTransition routeKey={currentPage}>
              {currentPage === 'home' && (
                <HomePage onNavigate={handleNavigate} onOpenCallback={handleOpenCallback} />
              )}
              {currentPage === 'services' && <ServicesPage onOpenCallback={handleOpenCallback} />}
              {currentPage === 'specializations' && (
                <SpecializationsPage onOpenCallback={handleOpenCallback} />
              )}
              {currentPage === 'about' && (
                <AboutPage onNavigate={handleNavigate} onOpenCallback={handleOpenCallback} />
              )}
              {currentPage === 'contact' && <ContactPage />}
            </PageTransition>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} onOpenCallback={handleOpenCallback} />

        <CallbackDrawer
          isOpen={drawerOpen}
          context={drawerContext}
          onClose={() => setDrawerOpen(false)}
        />

        <FloatingWhatsApp onOpenCallback={() => handleOpenCallback({ mode: 'employer' })} />
      </div>
    </MotionConfig>
  );
}

export default App;
