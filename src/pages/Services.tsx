import { Services as ServicesSection } from '../components/Sections';
import { motion } from 'motion/react';

const Services = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <ServicesSection />
    </motion.div>
  );
};

export default Services;
