import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, useMotionValue, animate } from 'framer-motion';

/**
 * WorkerScroller Component
 * 
 * Físicas reales de péndulo: el ancla ("la cuerda de arriba") está estática top-0, left-12%.
 * Todo el contenedor oscila desde ese eje. El operario se desliza por su propia cuerda (scroll en Y).
 */
const WorkerScroller = () => {
  // --- SCROLL ANIMATION PARA FRAMES Y ALTURA ---
  const { scrollYProgress } = useScroll();
  
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 35,
    restDelta: 0.001
  });

  // Movimiento en Y: se desliza por la cuerda (el eje dentro del péndulo)
  const scrollYPos = useTransform(smoothScroll, [0, 1], ['5vh', '75vh']);
  
  // Mapeamos el progreso del scroll a índice de los 7 frames
  const frameIndex = useTransform(smoothScroll, [0, 1], [1, 7]);
  
  const [currentFrame, setCurrentFrame] = useState(1);

  // Controlamos un offset temporal extra para "sacar" al personaje durante el cambio
  const transitionOffsetX = useMotionValue(0);
  
  useMotionValueEvent(frameIndex, "change", (latest) => {
    const frame = Math.max(1, Math.min(7, Math.round(latest)));
    if (frame !== currentFrame) {
      const whipOut = async () => {
        // En celulares no hacemos el latigazo lateral para no obstruir
        const isMobile = window.innerWidth < 768;
        if (!isMobile) {
          // Latigazo rápido del ancla entera moviéndose fuera de pantalla
          await animate(transitionOffsetX, -250, { duration: 0.15, ease: "easeIn" });
        }
        
        setCurrentFrame(frame);
        
        if (!isMobile) {
          // Volver suavemente
          await animate(transitionOffsetX, 0, { duration: 0.4, type: "spring", bounce: 0.3 });
        }
      };
      
      whipOut();
    }
  });

  // --- MOUSE ANIMATION (PÉNDULO) ---
  const mouseX = useMotionValue(0);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    mouseX.set(window.innerWidth / 2);

    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    const handleMouseMove = (e: MouseEvent) => {
      // Usamos solo X para calcular el empuje transversal
      mouseX.set(e.clientX);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX]);

  // Spring libre para un balanceo natural
  const smoothMouseX = useSpring(mouseX, { stiffness: 40, damping: 20 });

  // PÉNDULO PURO: si el ratón va a la izq (0), rota a la derecha (12deg). 
  // La cuerda NO se mueve en X lateralmente de forma forzada, orbita su eje (originY: 0)
  const isMobileSize = windowSize.width < 768;
  const maxAngle = isMobileSize ? 5 : 12; // Menos ángulo en celular para no tapar contenido
  const rotate = useTransform(smoothMouseX, [0, windowSize.width || 1000], [maxAngle, -maxAngle]);

  return (
    <motion.div
      // Contenedor ancla: Fijo, Ancho 0, alineado justo bajo el Logo, punto de rotación el borde superior.
      // Se mueve enteramente en X en caso de la salida (whipOut) pero por lo demás es estático en X.
      className="fixed top-0 left-[8%] md:left-[12%] z-50 pointer-events-none flex justify-center w-0 h-screen"
      style={{
        originY: 0, 
        rotate: rotate,
        x: transitionOffsetX,
      }}
    >
      <motion.div
        className="relative flex flex-col items-center drop-shadow-[0_15px_15px_rgba(0,0,0,0.5)]"
        style={{
          y: scrollYPos,
        }}
      >
        {/*
          CUERDAS DE SUSPENSIÓN - Dibujadas HACIA ARRIBA (bottom full o extendiéndose).
          Dado que el ancestro y este `y` definen dónde está el operario, 
          hacemos que crucen el pivotal Top 0 dibujándose muuuuuucho (300vh).
        */}
        <div 
          className="absolute bottom-[92%] left-[48%] w-[1.5px] md:w-[3px] h-[300vh] rounded-full" 
          style={{
            background: "repeating-linear-gradient(-45deg, #64748b, #64748b 3px, #334155 3px, #334155 6px)",
            boxShadow: "inset 1px 0px 2px rgba(0,0,0,0.6)"
          }}
        />
        <div 
          className="absolute bottom-[92%] left-[52%] w-[1px] md:w-[2px] h-[300vh] rounded-full" 
          style={{
            background: "repeating-linear-gradient(-45deg, #475569, #475569 2px, #1e293b 2px, #1e293b 4px)",
            boxShadow: "inset 1px 0px 2px rgba(0,0,0,0.6)"
          }}
        />

        {/* 
          ZONA DE IMAGEN DEL OPERARIO 
        */}
        <div className="w-14 h-24 md:w-32 md:h-56 relative opacity-90 md:opacity-100">
          <img 
            src={currentFrame === 1 ? `/operario_frames/Background.png` : `/operario_frames/Background${currentFrame}.png`}
            alt="Operario"
            className="w-full h-full object-contain"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default WorkerScroller;
