import { motion } from 'framer-motion';

const Process = () => {
  const steps = ["Request Quote", "Pickup", "Transport", "Delivery"];

  return (
    <section id="process" className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-12 relative">
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute top-1/2 left-0 w-full h-0.5 bg-blue-500/20 hidden lg:block origin-left" 
          />
          
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, type: "spring", stiffness: 100 }}
              className="relative z-10 text-center"
            >
              <motion.div 
                whileHover={{ scale: 1.1, backgroundColor: "#3b82f6" }}
                className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg shadow-blue-500/40 transition-colors"
              >
                {idx + 1}
              </motion.div>
              <h3 className="text-xl font-semibold mb-2">{step}</h3>
              <p className="text-slate-400 text-sm">Efficient execution at every stage.</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Process;