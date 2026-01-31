import { motion } from 'framer-motion';

const Footer = () => (
  <motion.footer 
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    className="py-16 border-t border-white/5"
  >
    <div className="container flex flex-col md:flex-row justify-between items-center gap-8">
      <span className="text-xl font-bold uppercase tracking-tighter italic">Cedars<span className="text-primary">Log</span></span>
      <p className="text-[11px] text-slate-500 uppercase tracking-[0.2em] font-bold">© 2026 Cedars Tech Lebanon. Authority in Logistics.</p>
      <div className="flex gap-6 text-[11px] font-bold uppercase tracking-widest">
        <a href="#" className="hover:text-primary transition-colors">Privacy</a>
        <a href="#" className="hover:text-primary transition-colors">Terms</a>
      </div>
    </div>
  </motion.footer>
);
export default Footer;