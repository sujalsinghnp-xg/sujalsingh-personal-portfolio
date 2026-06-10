import { Routes, Route } from 'react-router';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import { useScrollToTop } from '@/hooks/useScrollToTop';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Projects from '@/pages/Projects';
import Thoughts from '@/pages/Thoughts';
import BlogPost from '@/pages/BlogPost';
import Contact from '@/pages/Contact';

function App() {
  useScrollToTop();

  return (
    <div className="min-h-[100dvh] bg-[#1d1d1d]">
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/thoughts" element={<Thoughts />} />
        <Route path="/thoughts/:slug" element={<BlogPost />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
