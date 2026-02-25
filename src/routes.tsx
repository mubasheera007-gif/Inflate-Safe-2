import Home from './pages/Home';
import Features from './pages/Features';
import Technology from './pages/Technology';
import Pricing from './pages/Pricing';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';
import Blog from './pages/Blog';
import LegalPage from './pages/legal/LegalPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Home',
    path: '/',
    element: <Home />
  },
  {
    name: 'Features',
    path: '/features',
    element: <Features />
  },
  {
    name: 'Technology',
    path: '/technology',
    element: <Technology />
  },
  {
    name: 'Pricing',
    path: '/pricing',
    element: <Pricing />
  },
  {
    name: 'FAQ',
    path: '/faq',
    element: <FAQ />
  },
  {
    name: 'Contact',
    path: '/contact',
    element: <Contact />
  },
  {
    name: 'Checkout',
    path: '/checkout',
    element: <Checkout />
  },
  {
    name: 'Blog',
    path: '/blog',
    element: <Blog />
  },
  {
    name: 'Privacy',
    path: '/privacy',
    element: <LegalPage title="Privacy Policy" />
  },
  {
    name: 'ToS',
    path: '/tos',
    element: <LegalPage title="Terms of Service" />
  },
  {
    name: 'Warranty',
    path: '/warranty',
    element: <LegalPage title="Warranty Information" />
  },
  {
    name: 'Shipping',
    path: '/shipping',
    element: <LegalPage title="Shipping & Returns" />
  }
];

export default routes;
