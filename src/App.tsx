import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import WhyChooseUs from '@/components/WhyChooseUs';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import CtaBanner from '@/components/CtaBanner';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';
import ProductsPage from '@/components/ProductsPage';

export default function App() {
  if (window.location.pathname === '/products' || window.location.pathname.startsWith('/products/')) {
    return <ProductsPage />;
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink font-body text-mist">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Contact />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
