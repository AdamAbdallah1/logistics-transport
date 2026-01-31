import { motion } from 'framer-motion';
import { FiTruck, FiAnchor, FiAirplay, FiBox } from 'react-icons/fi';

const Services = () => {
  const items = [
    { icon: <FiTruck />, title: "Road Express", desc: "Express cargo tracking." },
    { icon: <FiAnchor />, title: "Maritime", desc: "Global ocean freight." },
    { icon: <FiAirplay />, title: "Air Priority", desc: "Next flight out service." },
    { icon: <FiBox />, title: "Smart Store", desc: "Automated warehousing." }
  ];

  return (
    <section id="services" className="py-24">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-between items-end mb-12"
        >
          <div>
            <h2 className="text-3xl font-bold tracking-tight uppercase italic">Our Solutions</h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 48 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="h-1 bg-primary mt-2" 
            />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-4">
          {items.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="glass p-6 rounded-xl border border-white/5 hover:border-primary/50 transition-colors cursor-pointer group"
            >
              <div className="text-2xl text-primary mb-4 group-hover:scale-110 transition-transform">{s.icon}</div>
              <h3 className="text-lg font-bold mb-2 uppercase tracking-tight">{s.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Services;