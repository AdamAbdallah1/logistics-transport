import { motion } from 'framer-motion';
import { FiArrowRight, FiPlay } from 'react-icons/fi';

const Hero = () => {
  const container = {
    animate: { transition: { staggerChildren: 0.1 } }
  };

  const item = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section className="relative pt-40 pb-20 overflow-hidden min-h-[90vh] flex items-center">
      <div className="container grid lg:grid-cols-2 gap-12 items-center">
        <motion.div variants={container} initial="initial" animate="animate" className="space-y-6">
          <motion.div variants={item} className="inline-block px-3 py-1 rounded border border-primary/30 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest">
            Enterprise Logistics
          </motion.div>
          
          <motion.h1 variants={item} className="text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight text-white">
            Precision Global <br /> <span className="text-gradient italic">Supply Chain.</span>
          </motion.h1>

          <motion.p variants={item} className="text-slate-400 text-base max-w-md leading-relaxed">
            Streamline operations with our AI-driven freight network. Reliable, fast, and fully transparent.
          </motion.p>

          <motion.div variants={item} className="flex items-center gap-4 pt-4">
            <button className="px-7 py-3.5 bg-primary text-white rounded-lg font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-105 transition-all active:scale-95">
              Start Shipping
            </button>
            <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-300 hover:text-white transition-colors">
              <span className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center"><FiPlay className="ml-1"/></span>
              Watch Demo
            </button>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 40, scale: 0.9 }} 
          animate={{ opacity: 1, x: 0, scale: 1 }} 
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="relative"
        >
          <div className="glass p-2 rounded-2xl rotate-2">
            <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200" className="rounded-xl grayscale opacity-80" alt="Logistics" />
          </div>
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 glass p-5 rounded-xl hidden md:block"
          >
            <p className="text-[10px] text-primary font-bold uppercase tracking-widest mb-1">Live Status</p>
            <p className="text-sm font-bold italic">98% Shipments On-Time</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
export default Hero;