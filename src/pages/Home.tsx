import { Hero, VideoIntro, Clients, MissionVisionValues, About, Services, Differentials, Contact } from '../components/Sections';
import { motion } from 'motion/react';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <About />
      <Services />
      <VideoIntro />
      <Differentials />
      <Clients />
      <MissionVisionValues />
      <Contact />
    </motion.div>
  );
};

export default Home;
