import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';

const ScrollToTop = () => {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [100, 300], [0, 1]);
  const scale = useTransform(scrollY, [100, 300], [0.8, 1]);

  return (
    <motion.button
      style={{ opacity, scale }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-[5.5rem] right-8 z-[110] w-10 h-10 glass rounded-full flex items-center justify-center text-primary border-primary/20 hover:bg-primary hover:text-white transition-colors"
    >
      <FiArrowUp />
    </motion.button>
  );
};

export default ScrollToTop;