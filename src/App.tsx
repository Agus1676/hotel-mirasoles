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
