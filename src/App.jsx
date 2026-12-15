import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Grain } from './components/motifs/index.js';
import Preloader from './components/motion/Preloader.jsx';
import { Footer } from './components/ui/Footer.jsx';
import { Nav } from './components/ui/Nav.jsx';
import { Skeleton } from './components/ui/Skeleton.jsx';

const Home = lazy(() => import('./pages/Home.jsx'));
const Journal = lazy(() => import('./pages/Journal.jsx'));
const Reader = lazy(() => import('./pages/Reader.jsx'));
const Desk = lazy(() => import('./pages/Desk.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function RouteFallback() {
  return (
    <div className="route-fallback" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading page</span>
      <Skeleton variant="reader" surface="black" />
      <div className="route-fallback__grid">
        <Skeleton variant="card-black" surface="black" />
        <Skeleton variant="card-spec" surface="black" />
      </div>
    </div>
  );
}

function App({ routerLocation }) {
  return (
    <>
      <Preloader />
      <Grain />
      <div className="app-shell">
        <Nav />
        <Suspense fallback={<RouteFallback />}>
          <Routes key={routerLocation.key} location={routerLocation}>
            <Route path="/" element={<Home />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/journal/:id" element={<Reader />} />
            <Route path="/desk/:slug" element={<Desk />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <Footer />
      </div>
    </>
  );
}

export default App;
