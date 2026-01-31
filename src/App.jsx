import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Process from './components/Process';
import Contact from './components/Contact';
import Fleet from './components/Fleet';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop'
import WhatsAppBubble from './components/WhatsAppBubble';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="relative w-full bg-slate-950">
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[110] origin-left"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <div className="flex flex-col">
        <Hero />
        <SectionWrapper><Services /></SectionWrapper>
        <SectionWrapper><Process /></SectionWrapper>
        <SectionWrapper><Fleet /></SectionWrapper>
                <SectionWrapper><Contact /></SectionWrapper>

        <Footer />
      </div>
      <ScrollToTop />
      <WhatsAppBubble />
    </main>
  );
}

const SectionWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

export default App;