import { motion } from 'framer-motion';

const Fleet = () => (
  <section id="fleet" className="py-24 bg-white/[0.02]">
    <div className="container grid md:grid-cols-2 gap-16 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="order-2 md:order-1"
      >
        <motion.img 
          whileHover={{ scale: 1.02 }}
          src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=800" 
          className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl" 
        />
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="space-y-6 order-1 md:order-2"
      >
        <h2 className="text-4xl font-bold tracking-tight uppercase">Modern Fleet</h2>
        <p className="text-slate-400 text-sm italic">Equipped with IoT sensors for precision monitoring.</p>
        <div className="grid grid-cols-2 gap-4 pt-4">
          <div className="border-l border-primary pl-4">
            <p className="text-2xl font-bold">450+</p>
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Global Carriers</p>
          </div>
          <div className="border-l border-primary pl-4">
            <p className="text-2xl font-bold">24/7</p>
            <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Active Ops</p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);
export default Fleet;