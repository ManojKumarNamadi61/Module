import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { HomePage } from './pages/Home';
import { ProjectsPage } from './pages/Projects';
import { ProjectDetailPage } from './pages/ProjectDetail';
import { AboutPage } from './pages/About';
import { ContactPage } from './pages/Contact';
import { NotFoundPage } from './pages/NotFound';
import { projects } from './data/projects';

function RouteEffects() {
  const location = useLocation();
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    const titles: Record<string, string> = {
      '/': 'Module Space Architects — Architecture Beyond Boundaries',
      '/projects': 'Selected Projects — Module Space Architects',
      '/about': 'About the Studio — Module Space Architects',
      '/contact': 'Contact — Module Space Architects',
    };
    const project = location.pathname.startsWith('/projects/')
      ? projects.find((item) => item.slug === location.pathname.slice('/projects/'.length))
      : undefined;
    document.title = titles[location.pathname]
      ?? (project ? `${project.title} — Module Space Architects` : 'Page Not Found — Module Space Architects');
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) {
      description.content = project
        ? `${project.title} — ${project.category}. Project facts and approved imagery are pending from the studio.`
        : 'Thoughtful environments shaped by architectural vision, spatial intelligence and design precision.';
    }
  }, [location.pathname]);
  return null;
}

export function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div id="top" />
      <RouteEffects />
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}
