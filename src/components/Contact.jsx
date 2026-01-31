import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiMessageCircle } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    service: 'Road Freight',
    message: ''
  });

  const handleWhatsApp = (e) => {
    e.preventDefault();
    
    const phoneNumber = "96170123456"; 
    
    const text = `*New Inquiry via CedarsLog*%0A%0A` +
                 `*Name:* ${formData.name}%0A` +
                 `*Company:* ${formData.company}%0A` +
                 `*Service:* ${formData.service}%0A` +
                 `*Message:* ${formData.message}`;

    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
  };

  const containerVars = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVars = {
    initial: { opacity: 0, x: -20 },
    whileInView: { opacity: 1, x: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          <motion.div 
            variants={containerVars}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <motion.h2 variants={itemVars} className="text-4xl font-bold tracking-tight uppercase italic mb-4">
                Let's Scale Your <br /> <span className="text-primary">Operations.</span>
              </motion.h2>
              <motion.p variants={itemVars} className="text-slate-400 text-sm max-w-sm leading-relaxed">
                Skip the wait. Connect directly with our logistics team via WhatsApp for an instant quote.
              </motion.p>
            </div>

            <div className="space-y-6">
              {[
                { icon: <FiMail />, label: "Email Us", val: "solutions@cedarslog.com" },
                { icon: <FiPhone />, label: "Global Support", val: "+961 01 123 456" },
                { icon: <FiMapPin />, label: "Headquarters", val: "Beirut, Lebanon" }
              ].map((item, i) => (
                <motion.div key={i} variants={itemVars} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
                    <p className="text-sm font-semibold text-slate-200">{item.val}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-2xl border border-white/10 relative"
          >
            <form className="space-y-4" onSubmit={handleWhatsApp}>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full bg-white/[0.02] border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors"
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Company</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Company Name" 
                    className="w-full bg-white/[0.02] border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors"
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Service Required</label>
                <select 
                  className="w-full bg-slate-900 border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors appearance-none"
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                >
                  <option>Road Freight</option>
                  <option>Oceanic Cargo</option>
                  <option>Air Priority</option>
                  <option>Warehousing</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-1">Message</label>
                <textarea 
                  required
                  rows="3" 
                  placeholder="Tell us about your shipment..." 
                  className="w-full bg-white/[0.02] border border-white/5 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors resize-none"
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02, backgroundColor: "#25D366" }} 
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 bg-primary text-white rounded-xl font-bold text-xs uppercase tracking-[0.2em] shadow-lg shadow-primary/20 flex items-center justify-center gap-2 group transition-colors"
              >
                Send via WhatsApp <FiMessageCircle className="text-lg" />
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;