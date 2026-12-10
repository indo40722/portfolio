import { useEffect, useState } from 'react';
import { useScrollReveal } from './hooks/useScrollReveal';
import { AwardsSection } from './components/AwardsSection';
import { OriginSection } from './components/OriginSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { SiteHeader } from './components/SiteHeader';
import { SkillsSection } from './components/SkillsSection';
import { StrengthsSection } from './components/StrengthsSection';
import { WorksSection } from './components/WorksSection';
import { featuredProjects } from './content/portfolio';

function App() {
  const [activeProjectId, setActiveProjectId] = useState(getProjectIdFromHash);
  const activeProject = featuredProjects.find((project) => project.id === activeProjectId);
  useScrollReveal(activeProject?.id ?? 'home');

  useEffect(() => {
    function handleHashChange() {
      setActiveProjectId(getProjectIdFromHash());
    }

    window.addEventListener('hashchange', handleHashChange);

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (activeProject) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const hash = window.location.hash.slice(1);
    if (hash) {
      const frame = window.requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
      return () => window.cancelAnimationFrame(frame);
    }
  }, [activeProject]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        本文へ移動
      </a>
      <SiteHeader />

      <main id="main-content">
        {activeProject ? (
          <ProjectDetailPage project={activeProject} />
        ) : (
          <>
            <HeroSection />
            <WorksSection />
            <AwardsSection />
            <OriginSection />
            <StrengthsSection />
            <CertificationsSection />
            <SkillsSection />
            <ContactSection />
          </>
        )}
      </main>
    </>
  );
}

function getProjectIdFromHash() {
  const detailPrefix = '#/works/';

  if (!window.location.hash.startsWith(detailPrefix)) {
    return null;
  }

  return decodeURIComponent(window.location.hash.slice(detailPrefix.length));
}

export default App;
