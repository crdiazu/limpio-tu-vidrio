import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, useMotionValue } from 'framer-motion';

/**
 * WorkerScroller Component
 * 
 * Físicas completas de Péndulo Perfecto con tamaño de frames estandarizados.
 */

// Eliminamos los frames desproporcionados (1 y 3) para mantener la estabilidad visual
const VALID_FRAMES = [2, 4, 5, 6, 7];

const WorkerScroller = () => {
  // --- SCROLL ANIMATION PARA Y (Deslizar por la cuerda) ---
  const { scrollYProgress } = useScroll();
  
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 35,
    restDelta: 0.001
  });

  // Movimiento en Y del operario a lo largo de la cuerda
  const scrollYPos = useTransform(smoothScroll, [0, 1], ['5vh', '75vh']);
  
  // Mapeamos el progreso del scroll al índice del arreglo VALID_FRAMES
  const frameIndex = useTransform(smoothScroll, [0, 1], [0, VALID_FRAMES.length - 1]);
  const [currentFrame, setCurrentFrame] = useState(VALID_FRAMES[0]);
  
  // Actualizamos la foto según el índice de nuestros frames válidos
  useMotionValueEvent(frameIndex, "change", (latest) => {
    const index = Math.max(0, Math.min(VALID_FRAMES.length - 1, Math.round(latest)));
    const frame = VALID_FRAMES[index];
    if (frame !== currentFrame) {
      setCurrentFrame(frame);
    }
  });

  // --- MOUSE ANIMATION (PÉNDULO ROOT) ---
  const mouseX = useMotionValue(0);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    mouseX.set(window.innerWidth / 2);

    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX]);

  const smoothMouseX = useSpring(mouseX, { stiffness: 40, damping: 20 });

  // PÉNDULO ANCLA RÍGIDA EN TECHO (originY: 0)
  const isMobileSize = windowSize.width < 768;
  const maxAngle = isMobileSize ? 5 : 12; 
  const rotate = useTransform(smoothMouseX, [0, windowSize.width || 1000], [maxAngle, -maxAngle]);

  return (
    <motion.div
      // PÉNDULO ANCLA: Siempre fijo en top-0. Cero traslación X, todo es solo ROTACIÓN base Techo.
      className="fixed top-0 left-[10%] md:left-[15%] z-50 pointer-events-none flex flex-col justify-start items-center w-0 h-[200vh]"
      style={{
        originY: 0, 
        rotate: rotate,
      }}
    >
      {/* CUERDAS RÍGIDAS (Ancladas al techo) */}
      <div 
        className="absolute top-0 left-[-2px] w-[1.5px] md:w-[3px] h-[200vh] rounded-full" 
        style={{
          background: "repeating-linear-gradient(-45deg, #64748b, #64748b 3px, #334155 3px, #334155 6px)",
          boxShadow: "inset 1px 0px 2px rgba(0,0,0,0.6)"
        }}
      />
      <div 
        className="absolute top-0 left-[2px] w-[1px] md:w-[2px] h-[200vh] rounded-full" 
        style={{
          background: "repeating-linear-gradient(-45deg, #475569, #475569 2px, #1e293b 2px, #1e293b 4px)",
          boxShadow: "inset 1px 0px 2px rgba(0,0,0,0.6)"
        }}
      />

      {/* OPERARIO DESLIZANTE EN Y */}
      <motion.div
        className="relative flex flex-col items-center drop-shadow-[0_15px_15px_rgba(0,0,0,0.5)]"
        style={{
          y: scrollYPos,
        }}
      >
        <div className="w-14 h-24 md:w-32 md:h-56 relative opacity-90 md:opacity-100 mt-20 md:mt-0">
          {/* CARGAMOS SOLO LOS FRAMES VALIDOS Y USAMOS CROSSFADE */}
          {VALID_FRAMES.map((frameNumber) => {
             const imgSrc = frameNumber === 1 
               ? `/operario_frames/Background.png` 
               : `/operario_frames/Background${frameNumber}.png`;
               
             return (
               <img 
                 key={frameNumber}
                 src={imgSrc} 
                 alt={`Operario fotograma ${frameNumber}`}
                 className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-300 ease-in-out ${
                   currentFrame === frameNumber ? 'opacity-100 z-10' : 'opacity-0 z-0'
                 }`} 
               />
             );
           })}
        </div>
      </motion.div>

    </motion.div>
  );
};

export default WorkerScroller;
