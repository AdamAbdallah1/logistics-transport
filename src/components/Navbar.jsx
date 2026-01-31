import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGlobe, FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsOpen(false); 
    }
  };

  const menuVars = {
    initial: { opacity: 0, y: -10 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2, ease: "easeIn" } }
  };

  const linkVars = {
    initial: { opacity: 0, x: -10 },
    animate: (i) => ({
      opacity: 1, 
      x: 0, 
      transition: { delay: i * 0.05, duration: 0.3 }
    })
  };

  const navLinks = [
    { name: 'Services', id: 'services' },
    { name: 'Fleet', id: 'fleet' },
    { name: 'Process', id: 'process' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <nav className={`fixed top-0 w-full z-[110] transition-all duration-500 ${scrolled ? 'py-3' : 'py-6'}`}>
      <div className="container mx-auto px-6">
        <div className={`flex items-center justify-between px-5 py-2.5 rounded-xl transition-all duration-500 ${scrolled ? 'glass border-white/10' : 'bg-transparent border-transparent'}`}>
          
          <div 
            className="flex items-center gap-2 group cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span className="text-lg font-bold tracking-tight uppercase italic">
              Cedars<span className="text-primary font-black">Log</span>
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={`#${link.id}`} 
                onClick={(e) => scrollToSection(e, link.id)}
                className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-primary group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block px-5 py-2 bg-white text-dark rounded-lg font-bold text-[10px] uppercase tracking-widest hover:bg-primary hover:text-white transition-all active:scale-95 shadow-xl">
              Get Quote
            </button>
            
            <motion.button 
              whileTap={{ scale: 0.9 }}
              className="lg:hidden text-2xl text-slate-300 focus:outline-none" 
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <FiX /> : <FiMenu />}
            </motion.button>
          </div>
        </div>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            variants={menuVars}
            initial="initial"
            animate="animate"
            exit="exit"
            className="lg:hidden absolute top-full left-0 w-full px-6 mt-2"
          >
            <div className="glass rounded-2xl p-6 border border-white/10 flex flex-col gap-4 shadow-2xl">
              {navLinks.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  custom={i}
                  variants={linkVars}
                  href={`#${link.id}`} 
                  onClick={(e) => scrollToSection(e, link.id)}
                  className="text-xs font-bold uppercase tracking-[0.3em] text-slate-300 hover:text-primary transition-colors text-center border-b border-white/5 pb-3 last:border-0"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.button 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="w-full py-3 bg-primary text-white rounded-xl font-bold text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-primary/20"
              >
                Track Shipment
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;