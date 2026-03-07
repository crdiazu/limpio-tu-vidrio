import { ChevronDown, ShieldCheck, Clock, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      
      {/* Subtle overlay over the background for better text readability */}
      <div className="absolute inset-0 z-0 bg-brand-blue/30 backdrop-blur-[2px]"></div>
      
      {/* Background with abstract graphic elements evoking tall buildings */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-32 h-[120vh] bg-gradient-to-b from-brand-light/40 to-transparent skew-x-12" />
        <div className="absolute top-0 right-1/4 w-48 h-[120vh] bg-gradient-to-b from-brand-orange/20 to-transparent -skew-x-12" />
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-brand-blue/90 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
        {/* Animated Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-brand-light/10 backdrop-blur-md border border-brand-light/20 px-3 py-1.5 md:px-4 md:py-2 rounded-full mb-6 md:mb-8 transition-all"
        >
          <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-brand-orange animate-pulse" />
          <span className="text-xs md:text-sm font-medium text-brand-light tracking-wide uppercase">Ingeniería en Altura</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-brand-light tracking-tighter leading-tight mb-4 md:mb-6 drop-shadow-2xl transition-all"
        >
          LIMPIO TU <span className="text-brand-orange block md:inline">VIDRIO</span>
        </motion.h1>

        {/* Slogan */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-2xl text-brand-light/90 max-w-2xl font-light mb-8 md:mb-12 px-4 md:px-0 transition-all"
        >
          Desafiamos la gravedad con seguridad, profesionalismo y tecnología para resultados impecables.
        </motion.p>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 w-full md:w-auto px-6 md:px-0"
        >
          <button className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-brand-orange text-white font-bold rounded-lg shadow-[0_0_20px_rgba(255,107,53,0.4)] hover:shadow-[0_0_30px_rgba(255,107,53,0.6)] hover:-translate-y-1 transition-all duration-300">
            Cotizar Servicio
          </button>
          <button className="w-full sm:w-auto px-6 md:px-8 py-3 md:py-4 bg-transparent border-2 border-brand-light text-brand-light font-bold rounded-lg hover:bg-brand-light hover:text-brand-blue transition-all duration-300">
            Ver Proyectos
          </button>
        </motion.div>

        {/* Features / Trust indicators */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl"
        >
          <div className="flex flex-col items-center bg-black/20 p-6 rounded-2xl backdrop-blur-sm border border-brand-light/10">
            <ShieldCheck className="w-10 h-10 text-brand-orange mb-3" />
            <h3 className="text-brand-light font-semibold text-lg">Certificación OHSAS</h3>
            <p className="text-brand-light/60 text-sm mt-2">Seguridad 100% garantizada en cada descenso.</p>
          </div>
          <div className="flex flex-col items-center bg-black/20 p-6 rounded-2xl backdrop-blur-sm border border-brand-light/10">
            <Clock className="w-10 h-10 text-brand-orange mb-3" />
            <h3 className="text-brand-light font-semibold text-lg">Rapidez y Eficiencia</h3>
            <p className="text-brand-light/60 text-sm mt-2">Equipos listos para operaciones inmediatas.</p>
          </div>
          <div className="flex flex-col items-center bg-black/20 p-6 rounded-2xl backdrop-blur-sm border border-brand-light/10">
            <Award className="w-10 h-10 text-brand-orange mb-3" />
            <h3 className="text-brand-light font-semibold text-lg">Calidad Premium</h3>
            <p className="text-brand-light/60 text-sm mt-2">Fórmulas especializadas antimanchas.</p>
          </div>
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce"
      >
        <span className="text-brand-light/60 text-xs tracking-widest uppercase mb-2">Desliza</span>
        <ChevronDown className="text-brand-orange" />
      </motion.div>
    </section>
  );
};

export default Hero;
