import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';

export default function Layout() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-dark min-h-screen flex flex-col relative overflow-hidden">
      <div 
        className="ambient-glow" 
        style={{ transform: `translateY(${scrollY * 0.1}px)` }} 
      />
      <div className="relative z-10 flex flex-col min-h-screen w-full">
        <ScrollToTop />
        <Header />
        <main className="flex-1" id="main-content">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
