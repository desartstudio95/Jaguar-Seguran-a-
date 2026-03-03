import { Shield, CheckCircle, Lock, UserCheck, Radio, Car, Users, Zap, Eye, Target, Award, Phone, Mail, MapPin, Menu, X, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef } from 'react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#hero' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/90 backdrop-blur-md border-b border-red-600/20 py-3 md:py-4' : 'bg-transparent py-4 md:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 md:w-8 md:h-8 text-red-600 fill-red-600/20" />
          <span className="text-lg md:text-xl font-bold tracking-tighter text-white">
            JAGUAR <span className="text-red-600">SEGURANÇA</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-medium text-gray-300 hover:text-red-500 transition-colors uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contato"
            className="px-6 py-2 bg-red-600 text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-red-700 transition-colors shadow-[0_0_15px_rgba(220,38,38,0.5)] hover:shadow-[0_0_25px_rgba(220,38,38,0.7)]"
          >
            Fale Conosco
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white hover:text-red-500 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-red-600/20 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4 flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-red-500 font-medium uppercase tracking-wider"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contato"
                className="inline-block text-center px-6 py-3 bg-red-600 text-white font-bold uppercase tracking-wider rounded-full hover:bg-red-700 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Fale Conosco
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-900/20 via-black to-black opacity-20"></div>
        <div className="absolute inset-0 bg-[url('https://i.ibb.co/QFPwbfCv/Screenshot-20260303-191305.jpg')] bg-cover bg-center opacity-90"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-black"></div>
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-red-600/30 bg-red-600/10 mb-8 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="text-red-400 text-[10px] font-bold tracking-widest uppercase">Segurança de Elite</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter mb-8 uppercase leading-tight drop-shadow-2xl">
            Proteção com <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-600 to-red-800">Força</span>. <br />
            Segurança com <span className="text-white relative">
              Precisão
              <svg className="absolute w-full h-2 -bottom-1 left-0 text-red-600 opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            </span>.
          </h1>
          
          <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto mb-12 font-light leading-relaxed drop-shadow-md">
            Soluções completas em segurança privada com tecnologia, estratégia e profissionais altamente treinados para proteger o que é mais importante para você.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contato"
              className="w-full sm:w-auto px-8 py-4 bg-red-600 text-white font-bold uppercase tracking-wider rounded-full hover:bg-red-700 transition-all shadow-[0_0_30px_rgba(220,38,38,0.5)] flex items-center justify-center gap-2 group text-xs md:text-sm border border-red-500"
            >
              Solicitar Orçamento
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/258875880008"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 text-white font-bold uppercase tracking-wider rounded-full hover:bg-white/10 hover:border-red-600 transition-all flex items-center justify-center gap-2 text-xs md:text-sm"
            >
              Fale Conosco
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-red-600 via-red-900 to-transparent opacity-70"></div>
      </motion.div>
    </section>
  );
};

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/258875880008"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(37,211,102,0.5)] hover:shadow-[0_0_30px_rgba(37,211,102,0.7)] transition-all group"
    >
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 rounded-full border-2 border-black"></span>
      <svg 
        className="w-8 h-8 text-white fill-current" 
        viewBox="0 0 24 24" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
      </svg>
    </motion.a>
  );
};

const About = () => {
  const features = [
    { icon: <Users className="w-5 h-5" />, text: "Equipe treinada e certificada" },
    { icon: <Eye className="w-5 h-5" />, text: "Monitoramento estratégico" },
    { icon: <CheckCircle className="w-5 h-5" />, text: "Atendimento 24h" },
    { icon: <Zap className="w-5 h-5" />, text: "Tecnologia aplicada à segurança" },
    { icon: <Shield className="w-5 h-5" />, text: "Atuação preventiva" },
  ];

  return (
    <section id="sobre" className="py-16 md:py-24 bg-neutral-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-red-900/5 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative group">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-red-600/50 transition-all duration-500 group-hover:w-32 group-hover:h-32"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-red-600/50 transition-all duration-500 group-hover:w-32 group-hover:h-32"></div>
              <div className="relative overflow-hidden rounded-sm shadow-2xl">
                <div className="absolute inset-0 bg-red-600/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                <img 
                  src="https://i.ibb.co/qznbLBy/Screenshot-20260303-191331.jpg" 
                  alt="Security Team" 
                  className="w-full h-[250px] sm:h-[300px] lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0, x: 50 },
              visible: { 
                opacity: 1, 
                x: 0,
                transition: { 
                  duration: 0.8, 
                  ease: [0.22, 1, 0.36, 1],
                  staggerChildren: 0.15 
                }
              }
            }}
          >
            <motion.h2 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }}
              className="text-red-600 font-bold tracking-widest uppercase mb-2 text-[10px]"
            >
              Quem Somos
            </motion.h2>
            <motion.h3 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }}
              className="text-2xl font-black text-white mb-6 uppercase"
            >
              Sobre a Jaguar Segurança
            </motion.h3>
            <motion.p 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }}
              className="text-gray-400 text-sm mb-8 leading-relaxed"
            >
              A Jaguar Segurança atua com excelência no setor de segurança privada, oferecendo soluções personalizadas para empresas, eventos e proteção pessoal. Nossa missão é garantir tranquilidade através de planejamento estratégico, equipe qualificada e atuação preventiva.
            </motion.p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div 
                  key={index} 
                  variants={{ hidden: { opacity: 0, x: 20 }, visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded bg-neutral-900 flex items-center justify-center text-red-600 border border-neutral-800 group-hover:border-red-600/50 transition-all duration-300 group-hover:bg-red-600 group-hover:text-white group-hover:scale-110">
                    {feature.icon}
                  </div>
                  <span className="text-gray-300 text-sm font-medium group-hover:text-white transition-colors">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const services = [
    {
      icon: <Lock className="w-8 h-8" />,
      title: "Segurança Patrimonial",
      description: "Proteção completa para empresas, indústrias e condomínios com controle de acesso rigoroso.",
      image: "https://images.unsplash.com/photo-1605806616949-1e87b487bc2a?q=80&w=800&auto=format&fit=crop"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Segurança Armada",
      description: "Profissionais altamente capacitados e armados para situações de alto risco e proteção crítica.",
      image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=800&auto=format&fit=crop"
    },
    {
      icon: <UserCheck className="w-8 h-8" />,
      title: "Segurança Pessoal (VIP)",
      description: "Acompanhamento discreto e eficiente para executivos, autoridades e personalidades.",
      image: "https://images.unsplash.com/photo-1616431189370-1345999e2358?q=80&w=800&auto=format&fit=crop"
    },
    {
      icon: <Radio className="w-8 h-8" />,
      title: "Segurança para Eventos",
      description: "Gestão de multidões e controle de acesso para eventos corporativos e sociais de grande porte.",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop"
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: "Escolta Armada",
      description: "Acompanhamento tático de cargas valiosas e deslocamentos sensíveis com frota rastreada.",
      image: "https://images.unsplash.com/photo-1626027879803-c5914c622247?q=80&w=800&auto=format&fit=crop"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Monitoramento",
      description: "Central de controle 24/7 com tecnologia de ponta para vigilância remota e resposta rápida.",
      image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=800&auto=format&fit=crop"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } 
    }
  };

  return (
    <section id="servicos" className="py-16 md:py-24 bg-black relative overflow-hidden">
      {/* Tech Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-red-600 font-bold tracking-widest uppercase mb-2 text-[10px] font-sans">O Que Fazemos</h2>
          <h3 className="text-2xl font-black text-white uppercase font-serif">Nossos Serviços</h3>
          <div className="w-24 h-1 bg-red-600 mx-auto mt-6"></div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              onClick={() => setActiveCard(activeCard === index ? null : index)}
              className={`group relative bg-neutral-900 border transition-all duration-300 overflow-hidden cursor-pointer flex flex-col ${
                activeCard === index 
                  ? 'border-red-600 scale-105 shadow-[0_0_30px_rgba(220,38,38,0.3)] z-10' 
                  : 'border-neutral-800 hover:border-red-600/50 hover:scale-[1.02]'
              }`}
            >
              <div className={`absolute top-0 left-0 w-1 h-0 bg-red-600 transition-all duration-300 ${activeCard === index ? 'h-full' : 'group-hover:h-full'}`}></div>
              
              <div className="p-6 md:p-8 flex-grow relative z-10">
                <div className={`mb-6 text-red-600 transition-transform duration-300 origin-left ${activeCard === index ? 'scale-110' : 'group-hover:scale-110'}`}>
                  {service.icon}
                </div>
                
                <h4 className={`text-base font-bold text-white mb-4 uppercase transition-colors font-serif ${activeCard === index ? 'text-red-500' : 'group-hover:text-red-500'}`}>
                  {service.title}
                </h4>
                
                <p className={`text-gray-400 leading-relaxed text-[10px] transition-all duration-300 font-sans ${
                  activeCard === index ? 'text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]' : ''
                }`}>
                  {service.description}
                </p>
              </div>

              {/* Image at the bottom */}
              <div className="h-48 w-full overflow-hidden relative mt-auto">
                <div className={`absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 transition-opacity duration-300 ${activeCard === index ? 'opacity-40' : 'opacity-80'}`}></div>
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className={`w-full h-full object-cover transition-transform duration-700 ${activeCard === index ? 'scale-110' : 'scale-100'}`}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Differentials = () => {
  const items = [
    { title: "Estratégia Personalizada", desc: "Análise de risco detalhada para cada cliente." },
    { title: "Alta Performance", desc: "Profissionais rigorosamente selecionados e treinados." },
    { title: "Resposta Rápida", desc: "Protocolos de emergência ágeis e eficientes." },
    { title: "Discrição Total", desc: "Postura ética e sigilo absoluto em todas as operações." },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
    }
  };

  return (
    <section id="diferenciais" className="py-16 md:py-24 bg-neutral-950 border-y border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-red-600 font-bold tracking-widest uppercase mb-2 text-[10px]">Por que nós?</h2>
            <h3 className="text-2xl font-black text-white mb-8 uppercase leading-tight">
              Por que escolher a <br/>
              <span className="text-red-600">Jaguar Segurança?</span>
            </h3>
            <p className="text-gray-400 mb-8 text-sm">
              Não vendemos apenas segurança, entregamos tranquilidade. Nossa metodologia combina inteligência tática com força operacional para garantir resultados superiores.
            </p>
            <motion.a 
              whileHover={{ scale: 1.05, backgroundColor: "#e5e5e5" }}
              whileTap={{ scale: 0.95 }}
              href="#contato" 
              className="px-8 py-3 bg-white text-black font-bold uppercase tracking-wider transition-colors inline-block"
            >
              Falar com Especialista
            </motion.a>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {items.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-black p-6 border border-neutral-800 hover:border-red-600/30 transition-colors group"
              >
                <div className="w-2 h-2 bg-red-600 mb-4 group-hover:scale-150 transition-transform duration-300"></div>
                <h4 className="text-white text-sm font-bold uppercase mb-2 group-hover:text-red-500 transition-colors">{item.title}</h4>
                <p className="text-gray-500 text-xs group-hover:text-gray-400 transition-colors">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const MissionVisionValues = () => {
  return (
    <section className="py-16 md:py-20 bg-black text-center relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-900/50 via-black to-black opacity-40 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x divide-neutral-800">
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-6 md:p-8 group transition-all duration-300 hover:bg-neutral-900/30 rounded-lg md:rounded-none"
          >
            <div className="w-16 h-16 bg-neutral-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-red-600/10 transition-colors border border-neutral-800 group-hover:border-red-600/30">
              <Target className="w-8 h-8 text-red-600 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="text-lg font-bold text-white uppercase mb-3 tracking-wider group-hover:text-red-500 transition-colors">Missão</h3>
            <p className="text-gray-400 text-xs leading-relaxed group-hover:text-gray-300 transition-colors">Garantir proteção eficiente com responsabilidade e precisão para todos os nossos clientes.</p>
          </motion.div>
          
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-6 md:p-8 group transition-all duration-300 hover:bg-neutral-900/30 rounded-lg md:rounded-none"
          >
            <div className="w-16 h-16 bg-neutral-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-red-600/10 transition-colors border border-neutral-800 group-hover:border-red-600/30">
              <Eye className="w-8 h-8 text-red-600 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="text-lg font-bold text-white uppercase mb-3 tracking-wider group-hover:text-red-500 transition-colors">Visão</h3>
            <p className="text-gray-400 text-xs leading-relaxed group-hover:text-gray-300 transition-colors">Ser referência absoluta em segurança privada na região, reconhecida pela excelência.</p>
          </motion.div>
          
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-6 md:p-8 group transition-all duration-300 hover:bg-neutral-900/30 rounded-lg md:rounded-none"
          >
            <div className="w-16 h-16 bg-neutral-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-red-600/10 transition-colors border border-neutral-800 group-hover:border-red-600/30">
              <Award className="w-8 h-8 text-red-600 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h3 className="text-lg font-bold text-white uppercase mb-3 tracking-wider group-hover:text-red-500 transition-colors">Valores</h3>
            <p className="text-gray-400 text-xs leading-relaxed group-hover:text-gray-300 transition-colors">Ética, disciplina, comprometimento, agilidade e confiança inabalável.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contato" className="py-16 md:py-24 bg-neutral-900 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent"></div>
        
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <h2 className="text-red-600 font-bold tracking-widest uppercase mb-2 text-[10px]">Contato</h2>
            <h3 className="text-2xl font-black text-white mb-6 uppercase">Solicite uma Proposta</h3>
            <p className="text-gray-400 mb-10 text-xs">
              Preencha o formulário abaixo e nossa equipe de especialistas entrará em contato para desenvolver um plano de segurança sob medida para você.
            </p>

            <div className="space-y-6">
              <a href="https://wa.me/258875880008" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-black flex items-center justify-center text-red-600 rounded border border-neutral-800 group-hover:border-red-600 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase text-xs group-hover:text-red-500 transition-colors">Telefone / WhatsApp</h4>
                  <p className="text-gray-400 text-sm">+258 87 588 0008</p>
                </div>
              </a>
              
              <a href="mailto:geral@jaguarseguranca.co.mz" className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-black flex items-center justify-center text-red-600 rounded border border-neutral-800 group-hover:border-red-600 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase text-xs group-hover:text-red-500 transition-colors">Email</h4>
                  <p className="text-gray-400 text-sm">geral@jaguarseguranca.co.mz</p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-black flex items-center justify-center text-red-600 rounded border border-neutral-800">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase text-xs">Localização</h4>
                  <p className="text-gray-400 text-sm">Maputo, Moçambique</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-black p-6 md:p-8 border border-neutral-800 shadow-2xl">
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">Nome</label>
                  <input type="text" className="w-full bg-neutral-900 border border-neutral-800 text-white px-4 py-3 focus:outline-none focus:border-red-600 transition-colors text-sm" placeholder="Seu nome" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">Telefone</label>
                  <input type="tel" className="w-full bg-neutral-900 border border-neutral-800 text-white px-4 py-3 focus:outline-none focus:border-red-600 transition-colors text-sm" placeholder="(00) 00000-0000" />
                </div>
              </div>
              
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">Email</label>
                <input type="email" className="w-full bg-neutral-900 border border-neutral-800 text-white px-4 py-3 focus:outline-none focus:border-red-600 transition-colors text-sm" placeholder="seu@email.com" />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">Tipo de Serviço</label>
                <select className="w-full bg-neutral-900 border border-neutral-800 text-white px-4 py-3 focus:outline-none focus:border-red-600 transition-colors appearance-none text-sm">
                  <option>Selecione uma opção</option>
                  <option>Segurança Patrimonial</option>
                  <option>Segurança Armada</option>
                  <option>Segurança Pessoal</option>
                  <option>Eventos</option>
                  <option>Outros</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase">Mensagem</label>
                <textarea rows={4} className="w-full bg-neutral-900 border border-neutral-800 text-white px-4 py-3 focus:outline-none focus:border-red-600 transition-colors text-sm" placeholder="Como podemos ajudar?"></textarea>
              </div>

              <button type="submit" className="w-full bg-red-600 text-white font-bold uppercase py-4 hover:bg-red-700 transition-colors shadow-[0_4px_14px_0_rgba(220,38,38,0.39)]">
                Enviar Solicitação
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const VideoIntro = () => {
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.pause();
      } else {
        audioRef.current.volume = 0.5;
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
    }
  }, [isMuted]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Audio Element */}
      <audio ref={audioRef} loop>
        <source src="https://cdn.pixabay.com/audio/2022/01/18/audio_d0a13f69d0.mp3" type="audio/mp3" />
      </audio>

      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          className="w-full h-full object-cover opacity-60"
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2600&auto=format&fit=crop"
        >
          <source src="https://cdn.pixabay.com/video/2023/10/15/185094-874636366_large.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80"></div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-white uppercase tracking-tighter mb-6 drop-shadow-2xl">
            Tecnologia de <span className="text-red-600">Ponta</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-200 font-light mb-10 max-w-2xl mx-auto drop-shadow-lg">
            Monitoramento inteligente e resposta tática em tempo real. A segurança do futuro, hoje.
          </p>
          
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#servicos"
            className="inline-flex items-center gap-3 px-8 py-4 md:px-10 md:py-5 bg-red-600 text-white font-bold uppercase tracking-widest rounded-full hover:bg-red-700 transition-all shadow-[0_0_30px_rgba(220,38,38,0.6)] text-xs md:text-sm"
          >
            Saiba Mais
            <ChevronRight className="w-5 h-5" />
          </motion.a>
        </motion.div>

        {/* Sound Toggle */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="absolute bottom-4 right-4 md:bottom-10 md:right-10 p-3 md:p-4 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-red-600 transition-colors border border-white/10"
        >
          {isMuted ? <VolumeX className="w-5 h-5 md:w-6 md:h-6" /> : <Volume2 className="w-5 h-5 md:w-6 md:h-6" />}
        </button>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black border-t border-neutral-900 pt-12 md:pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="flex items-center gap-2 mb-6 md:mb-0">
            <Shield className="w-6 h-6 md:w-8 md:h-8 text-red-600" />
            <span className="text-lg md:text-xl font-bold tracking-tighter text-white">
              JAGUAR <span className="text-red-600">SEGURANÇA</span>
            </span>
          </div>
          
          <div className="flex gap-6">
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center text-gray-400 hover:text-white hover:bg-red-600 transition-all">
              <span className="sr-only">Facebook</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="https://www.instagram.com/jaguar_seguranca_mz" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center text-gray-400 hover:text-white hover:bg-red-600 transition-all">
              <span className="sr-only">Instagram</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
          </div>
        </div>

        <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <p>&copy; {new Date().getFullYear()} Jaguar Segurança. Todos os direitos reservados.</p>
            <a href="/politica-privacidade" className="hover:text-red-500 transition-colors">Política de Privacidade</a>
          </div>
          <p className="mt-2 md:mt-0 font-medium text-red-900">Força e Proteção em Cada Detalhe.</p>
        </div>
      </div>
    </footer>
  );
};

const Clients = () => {
  const clients = [
    { name: "Empresa Alpha", logo: "https://placehold.co/200x80/1a1a1a/ffffff?text=ALPHA" },
    { name: "Grupo Beta", logo: "https://placehold.co/200x80/1a1a1a/ffffff?text=BETA" },
    { name: "Indústrias Gamma", logo: "https://placehold.co/200x80/1a1a1a/ffffff?text=GAMMA" },
    { name: "Delta Corp", logo: "https://placehold.co/200x80/1a1a1a/ffffff?text=DELTA" },
    { name: "Epsilon Ltda", logo: "https://placehold.co/200x80/1a1a1a/ffffff?text=EPSILON" },
    { name: "Zeta Global", logo: "https://placehold.co/200x80/1a1a1a/ffffff?text=ZETA" },
    { name: "Eta Solutions", logo: "https://placehold.co/200x80/1a1a1a/ffffff?text=ETA" },
    { name: "Theta Inc", logo: "https://placehold.co/200x80/1a1a1a/ffffff?text=THETA" },
  ];

  return (
    <section className="py-12 md:py-16 bg-neutral-950 border-t border-neutral-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <h3 className="text-base md:text-lg font-bold text-gray-500 uppercase tracking-widest">Empresas que confiam na Jaguar</h3>
      </div>
      
      <div className="relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 w-16 md:w-32 h-full bg-gradient-to-r from-neutral-950 to-transparent z-10"></div>
        <div className="absolute right-0 top-0 w-16 md:w-32 h-full bg-gradient-to-l from-neutral-950 to-transparent z-10"></div>
        
        <div className="animate-marquee flex items-center gap-8 md:gap-16 py-4">
          {/* First set of logos */}
          {clients.map((client, index) => (
            <div key={`client-1-${index}`} className="flex items-center justify-center min-w-[150px] opacity-50 hover:opacity-100 transition-opacity duration-300">
              <img src={client.logo} alt={client.name} className="h-12 object-contain" />
            </div>
          ))}
          
          {/* Duplicate set for seamless loop */}
          {clients.map((client, index) => (
            <div key={`client-2-${index}`} className="flex items-center justify-center min-w-[150px] opacity-50 hover:opacity-100 transition-opacity duration-300">
              <img src={client.logo} alt={client.name} className="h-12 object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { Navbar, Hero, VideoIntro, About, Services, Differentials, MissionVisionValues, Clients, Contact, Footer, WhatsAppButton };
