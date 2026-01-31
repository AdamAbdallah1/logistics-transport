import { motion } from 'framer-motion';
import { FiMessageCircle } from 'react-icons/fi';

const WhatsAppBubble = () => {
  const phoneNumber = "96170123456"; 
  const message = "Hello CedarsLog team, I have a question regarding your shipping services.";

  const handleChat = () => {
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 2, type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-6 right-6 z-[120]"
    >
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 3, duration: 0.5 }}
        className="absolute right-full mr-4 top-1/2 -translate-y-1/2 hidden md:block"
      >
        <div className="glass px-4 py-2 rounded-full border-white/10 whitespace-nowrap">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-200">
            Need help? <span className="text-primary italic ml-1">Chat now</span>
          </p>
        </div>
      </motion.div>

      <motion.button
        onClick={handleChat}
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-[0_10px_30px_rgba(37,211,102,0.4)] relative group"
      >
        <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 group-hover:hidden" />
        <FiMessageCircle className="text-3xl" />
      </motion.button>
    </motion.div>
  );
};

export default WhatsAppBubble;