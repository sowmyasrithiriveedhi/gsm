import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrandIntroOverlay } from './components/BrandIntroOverlay';
import { Layout, type AppRoute } from './components/Layout';
import type { CatalogueCategory } from './data/products';
import { AboutUsPage } from './pages/AboutUsPage';
import { AllProductsPage } from './pages/AllProductsPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { HomePage } from './pages/HomePage';
import { MachineGuidePage } from './pages/MachineGuidePage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { ServicesPage } from './pages/ServicesPage';

function parseHashRoute(): AppRoute {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/' || raw === '/home') {
    return { page: 'home' };
  }

  const [pathPart, queryPart = ''] = raw.split('?');
  const params = new URLSearchParams(queryPart);

  if (pathPart === '/products') {
    const category = (params.get('category') as CatalogueCategory | null) || undefined;
    const brand = params.get('brand') || undefined;
    const q = params.get('q') || undefined;
    const sort = params.get('sort') || undefined;
    return { page: 'products', category, brand, q, sort };
  }

  if (pathPart.startsWith('/products/')) {
    const slug = decodeURIComponent(pathPart.slice('/products/'.length)).replace(/\/+$/, '');
    if (slug) return { page: 'product', slug };
  }

  // Backwards compatibility for legacy #/product/:id links
  if (pathPart.startsWith('/product/')) {
    const slug = decodeURIComponent(pathPart.slice('/product/'.length)).replace(/\/+$/, '');
    if (slug) return { page: 'product', slug };
  }

  if (pathPart === '/guide') return { page: 'guide' };
  if (pathPart === '/services') return { page: 'services' };
  if (pathPart === '/about') return { page: 'about' };
  if (pathPart === '/contact') return { page: 'contact' };

  return { page: 'home' };
}

function serializeRoute(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'products': {
      const params = new URLSearchParams();
      if (route.category && route.category !== 'All') params.set('category', route.category);
      if (route.brand && route.brand !== 'All') params.set('brand', route.brand);
      if (route.q) params.set('q', route.q);
      if (route.sort) params.set('sort', route.sort);
      const qs = params.toString();
      return qs ? `#/products?${qs}` : '#/products';
    }
    case 'product':
      return `#/products/${encodeURIComponent(route.slug)}`;
    case 'guide':
      return '#/guide';
    case 'services':
      return '#/services';
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
  }
}

function shouldPlayIntroOnLoad(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('intro') === '1') return true;
  try {
    return sessionStorage.getItem('gsm_intro_played') !== '1';
  } catch {
    return true;
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseHashRoute() : { page: 'home' }
  );
  const [showIntro, setShowIntro] = useState<boolean>(shouldPlayIntroOnLoad);
  const [introReplayKey, setIntroReplayKey] = useState(0);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const forceReplay = params.get('intro') === '1';

    if (showIntro || forceReplay) {
      try {
        sessionStorage.setItem('gsm_intro_played', '1');
      } catch {
        // Ignore storage errors in sandboxed iframes
      }
    }

    if (forceReplay && window.history && window.history.replaceState) {
      try {
        window.history.replaceState({}, '', window.location.pathname + window.location.hash);
      } catch {
        // Ignore history errors
      }
    }
    // Only record session flag and clean query param on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleNavigate = useCallback((next: AppRoute) => {
    setRoute(next);
    const nextHash = serializeRoute(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleReplayIntro = useCallback(() => {
    setIntroReplayKey((prev) => prev + 1);
    setShowIntro(true);
  }, []);

  const handleCloseIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Layout
        route={route}
        onNavigate={handleNavigate}
        onReplayIntro={handleReplayIntro}
      >
        {route.page === 'home' && <HomePage onNavigate={handleNavigate} />}
        {route.page === 'products' && (
          <AllProductsPage
            initialCategory={route.category}
            initialBrand={route.brand}
            initialQuery={route.q}
            initialSort={route.sort}
            onNavigate={handleNavigate}
          />
        )}
        {route.page === 'product' && (
          <ProductDetailsPage slug={route.slug} onNavigate={handleNavigate} />
        )}
        {route.page === 'guide' && <MachineGuidePage onNavigate={handleNavigate} />}
        {route.page === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {route.page === 'about' && <AboutUsPage onNavigate={handleNavigate} />}
        {route.page === 'contact' && <ContactUsPage onNavigate={handleNavigate} />}
      </Layout>

      <BrandIntroOverlay
        visible={showIntro}
        replayKey={introReplayKey}
        onClose={handleCloseIntro}
      />
    </MotionConfig>
  );
}
