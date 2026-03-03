import { Differentials as DifferentialsSection } from '../components/Sections';
import { motion } from 'motion/react';

const Differentials = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <DifferentialsSection />
    </motion.div>
  );
};

export default Differentials;
