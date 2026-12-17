import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { getHotelContent, fetchHotelContentFromServer, HotelContent } from './data/hotelContent';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { RoomsPage } from './pages/RoomsPage';
import { ServicesPage } from './pages/ServicesPage';
import { BookingPage } from './pages/BookingPage';
import { AdminPage } from './pages/AdminPage';

const ROUTE_SEO: Record<
  string,
  { title: string; description: string; canonical: string; robots: string }
> = {
  '/': {
    title: 'Hotel Los Mirasoles · Necochea | Hotel cerca de la playa con Desayuno',
    description:
      'Hotel Los Mirasoles en Necochea, Buenos Aires. A 250 metros del mar y cerca del Parque Miguel Lillo. Desayuno Buffet continental incluido, cocheras y recepción 24 hs.',
    canonical: 'https://hotellosmirasoles.com.ar/',
    robots: 'index, follow, max-image-preview:large',
  },
  '/habitaciones': {
    title: 'Habitaciones & Tarifas | Hotel Los Mirasoles Necochea',
    description:
      'Conocé nuestras habitaciones Doble Matrimonial, Triple Familiar y Cuádruple en Hotel Los Mirasoles, Necochea. Todas incluyen Desayuno Buffet y servicio diario de mucama.',
    canonical: 'https://hotellosmirasoles.com.ar/habitaciones',
    robots: 'index, follow, max-image-preview:large',
  },
  '/servicios': {
    title: 'Servicios & Desayuno Buffet | Hotel Los Mirasoles Necochea',
    description:
      'Desayuno buffet continental incluido con opciones sin TACC, cocheras propias, recepción 24 horas y ubicación estratégica a 250m de la playa en Necochea.',
    canonical: 'https://hotellosmirasoles.com.ar/servicios',
    robots: 'index, follow, max-image-preview:large',
  },
  '/reservas': {
    title: 'Cotizar Estadía y Reservas Directas | Hotel Los Mirasoles Necochea',
    description:
      'Cotizá tu estadía en Hotel Los Mirasoles, Necochea, y consultá disponibilidad directa por WhatsApp sin comisiones de intermediarios.',
    canonical: 'https://hotellosmirasoles.com.ar/reservas',
    robots: 'index, follow, max-image-preview:large',
  },
  '/admin': {
    title: 'Panel CMS | Hotel Los Mirasoles',
    description: 'Panel interno de administración de contenido.',
    canonical: 'https://hotellosmirasoles.com.ar/admin',
    robots: 'noindex, nofollow',
  },
};

function RouteSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const seo = ROUTE_SEO[pathname] || ROUTE_SEO['/'];
    document.title = seo.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', seo.description);

    const robotsTag = document.querySelector('meta[name="robots"]');
    if (robotsTag) robotsTag.setAttribute('content', seo.robots);

    const canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag) canonicalTag.setAttribute('href', seo.canonical);
  }, [pathname]);
  return null;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  const [content, setContent] = useState<HotelContent>(() => getHotelContent());

  useEffect(() => {
    fetchHotelContentFromServer().then((serverContent) => {
      if (serverContent) setContent(serverContent);
    });
    const handler = (e: Event) => {
      const custom = e as CustomEvent<HotelContent>;
      if (custom.detail) setContent(custom.detail);
    };
    window.addEventListener('hotelContentUpdated', handler);
    return () => window.removeEventListener('hotelContentUpdated', handler);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div aria-hidden="true" className="fixed inset-0 z-[5] grain-overlay" />
        <RouteSeo />
        <ScrollToTop />
        <Navbar content={content} />
        <Routes>
          <Route path="/" element={<HomePage content={content} />} />
          <Route path="/habitaciones" element={<RoomsPage content={content} />} />
          <Route path="/servicios" element={<ServicesPage content={content} />} />
          <Route path="/reservas" element={<BookingPage content={content} />} />
          <Route path="/admin" element={<AdminPage content={content} onUpdate={setContent} />} />
          <Route path="*" element={<HomePage content={content} />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
