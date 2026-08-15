import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Roadmap from './components/Roadmap';
import Community from './components/Community';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main style={{ backgroundColor: '#000', minHeight: '100vh' }}>
      <Navbar />
      <Hero />
      <About />
      <Gallery />
      <Roadmap />
      <Community />
      <Footer />
    </main>
  );
}
