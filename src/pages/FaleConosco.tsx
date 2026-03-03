import { Contact as ContactSection } from '../components/Sections';
import { motion } from 'motion/react';

const FaleConosco = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <ContactSection />
    </motion.div>
  );
};

export default FaleConosco;
