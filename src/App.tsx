import { BrowserRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar } from '@/src/components/layout/Navbar';
import { Footer } from '@/src/components/layout/Footer';
import Home from '@/src/pages/Home';
import Shop from '@/src/pages/Shop';
import HowItWorks from '@/src/pages/HowItWorks';
import About from '@/src/pages/About';
import Support from '@/src/pages/Support';
import Blog from '@/src/pages/Blog';
import { Button } from '@/src/components/ui/Button';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const NotFound = () => (
  <div className="pt-40 pb-20 px-6 text-center min-h-screen flex flex-col items-center justify-center">
    <h1 className="text-9xl font-display font-black text-slate-100 mb-4">404</h1>
    <h2 className="text-4xl font-display font-bold mb-6">Page not found</h2>
    <p className="text-xl text-slate-600 max-w-md mx-auto mb-10">The page you're looking for doesn't exist or has been moved.</p>
    <Link to="/">
      <Button size="lg">Back to Home</Button>
    </Link>
  </div>
);

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/about" element={<About />} />
            <Route path="/support" element={<Support />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
