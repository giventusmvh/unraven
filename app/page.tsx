import GridBackground from '@/components/GridBackground';
import GlowLayer from '@/components/GlowLayer';
import ScrollBackground from '@/components/ScrollBackground';
import ProgressBar from '@/components/ProgressBar';
import DraggableLogo from '@/components/DraggableLogo';
import Cursor from '@/components/Cursor';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Stats from '@/components/Stats';
import Process from '@/components/Process';
import About from '@/components/About';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <GridBackground />
      <GlowLayer />
      <ScrollBackground />
      <ProgressBar />
      <Cursor />
      <DraggableLogo />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 10 }}>
        <Hero />
        <Marquee />
        <Stats />
        <Process />
        <About />
        <Services />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
