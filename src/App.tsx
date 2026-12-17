/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { ExperienceView } from './components/ExperienceView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ProjectsView } from './components/ProjectsView';
import { ResumeModal } from './components/ResumeModal';
import { PROFILE, type RoutePath } from './data/portfolioData';
import { normalizeRoute } from './utils/portfolioLogic';

const ROUTE_TITLES: Record<RoutePath, string> = {
  '/': `${PROFILE.fullName} — Business Operations, Process Improvement & Compliance`,
  '/experience': `Experience — ${PROFILE.fullName}`,
  '/projects': `Veloce Compliance & Process Improvement — ${PROFILE.fullName}`,
  '/about': `About, Skills & Target Roles — ${PROFILE.fullName}`,
  '/contact': `Contact — ${PROFILE.fullName}`,
};

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RoutePath>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentRoute];
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (route: RoutePath) => {
    if (route !== currentRoute) {
      window.history.pushState({}, '', route);
      setCurrentRoute(route);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="bg-architectural-grid flex min-h-screen flex-col bg-[#070C17] text-slate-100">
      <Header
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="no-print mx-auto w-full max-w-6xl flex-1 px-6">
        {currentRoute === '/' && <HomeView onNavigate={handleNavigate} />}
        {currentRoute === '/experience' && <ExperienceView />}
        {currentRoute === '/projects' && <ProjectsView onNavigate={handleNavigate} />}
        {currentRoute === '/about' && <AboutView />}
        {currentRoute === '/contact' && <ContactView />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
