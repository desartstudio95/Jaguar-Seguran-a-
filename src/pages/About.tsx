import { About as AboutSection } from '../components/Sections';
import { motion } from 'motion/react';

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <AboutSection />
    </motion.div>
  );
};

export default About;
