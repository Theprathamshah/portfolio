import { lazy, type ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/layout/Layout';

const Hero = lazy(() => import('./components/sections/Hero').then((m) => ({ default: m.Hero })));
const Projects = lazy(() => import('./components/sections/Projects').then((m) => ({ default: m.Projects })));
const Experience = lazy(() => import('./components/sections/Experience').then((m) => ({ default: m.Experience })));
const TechStack = lazy(() => import('./components/sections/TechStack').then((m) => ({ default: m.TechStack })));
const Profiles = lazy(() => import('./components/sections/Profiles').then((m) => ({ default: m.Profiles })));
const Contact = lazy(() => import('./components/sections/Contact').then((m) => ({ default: m.Contact })));
const BlogIndex = lazy(() => import('./components/sections/BlogIndex').then((m) => ({ default: m.BlogIndex })));
const BlogPost = lazy(() => import('./components/sections/BlogPost').then((m) => ({ default: m.BlogPost })));
const NotFound = lazy(() => import('./components/sections/NotFound').then((m) => ({ default: m.NotFound })));

const Page = ({ children, wide = false }: { children: ReactNode; wide?: boolean }) => (
  <div className={`flex-grow flex flex-col items-center justify-center py-6 w-full mx-auto ${wide ? 'max-w-7xl' : 'max-w-6xl'}`}>
    <div className="w-full">{children}</div>
  </div>
);

/**
 * The router is supplied by the caller: BrowserRouter in main.tsx, StaticRouter in entry-server.tsx.
 * Route paths must stay in sync with src/data/seo.ts, which drives pre-rendering and the sitemap.
 */
function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Page wide><Hero /></Page>} />
            <Route path="projects" element={<Page><Projects /></Page>} />
            <Route path="experience" element={<Page><Experience /></Page>} />
            <Route path="tech" element={<Page><TechStack /></Page>} />
            <Route path="achievements" element={<Page><Profiles /></Page>} />
            <Route path="contact" element={<Page><Contact /></Page>} />
            <Route path="blog" element={<Page><BlogIndex /></Page>} />
            <Route path="blog/:slug" element={<Page><BlogPost /></Page>} />
            <Route path="*" element={<Page><NotFound /></Page>} />
          </Route>
        </Routes>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
