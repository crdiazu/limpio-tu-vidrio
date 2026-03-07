import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent, useMotionValue, animate } from 'framer-motion';

/**
 * WorkerScroller Component
 * 
 * Anima los 7 frames del operario reaccionando al scroll de la página.
 * Ocultamiento rápido lateral durante las transiciones para esconder cambios de frame.
 * Escala un 50% menor y movimiento interactivo tope 25% hacia la derecha.
 */
const WorkerScroller = () => {
  // --- SCROLL ANIMATION PARA FRAMES ---
  const { scrollYProgress } = useScroll();
  
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 35,
    restDelta: 0.001
  });

  // Movimiento en Y: comienza cerca del top y baja
  const scrollYPos = useTransform(smoothScroll, [0, 1], ['5vh', '70vh']);
  
  // Mapeamos el progreso del scroll a índice de los 7 frames
  const frameIndex = useTransform(smoothScroll, [0, 1], [1, 7]);
  
  const [currentFrame, setCurrentFrame] = useState(1);
  // Controlamos un offset temporal extra para "sacar" al personaje durante el cambio
  const transitionOffsetX = useMotionValue(0);
  
  useMotionValueEvent(frameIndex, "change", (latest) => {
    const frame = Math.max(1, Math.min(7, Math.round(latest)));
    if (frame !== currentFrame) {
      // Cuando hay un cambio de frame, hacemos una animación rápida:
      // Salimos hacia la izquierda de la pantalla rápidamente, 
      // cambiamos el frame (ya en render), y volvemos.
      
      const whipOut = async () => {
        // Latigazo hacia afuera rápida (ej -200px)
        await animate(transitionOffsetX, -200, { duration: 0.15, ease: "easeIn" });
        // En este punto (afuera) se asienta el update de setState
        setCurrentFrame(frame);
        // Volver suavemente
        await animate(transitionOffsetX, 0, { duration: 0.4, type: "spring", bounce: 0.3 });
      };
      
      whipOut();
    }
  });

  // --- MOUSE ANIMATION ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    mouseX.set(window.innerWidth / 2);
    mouseY.set(window.innerHeight / 2);

    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  // Springs más libres para un balanceo
  const smoothMouseX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  // Efecto X topeado a 25% de la pantalla
  const maxTravel = (windowSize.width || 1000) * 0.25;
  // Ratón a la izquierda mueve operario al centro/derecha.
  // Pero lo limitamos a maxTravel.
  const mouseXOffset = useTransform(smoothMouseX, [0, windowSize.width || 1000], [-30, maxTravel]);
  const mouseYOffset = useTransform(smoothMouseY, [0, windowSize.height || 1000], [30, -30]);
  
  // Rotación
  const rotate = useTransform(smoothMouseX, [0, windowSize.width || 1000], [-8, 12]);
  
  // Combinamos la posición x del mouse interactivo con el offset temporal de salida/latigazo (transitionOffsetX)
  const combinedX = useTransform(
    [mouseXOffset, transitionOffsetX], 
    ([mouseOffset, transitionOffset]) => (mouseOffset as number) + (transitionOffset as number)
  );

  return (
    <motion.div
      // Pegado a la izquierda
      className="fixed -left-4 md:left-2 lg:left-4 z-50 pointer-events-none"
      style={{
        top: scrollYPos,
        x: combinedX,
        y: mouseYOffset,
        rotate: rotate,
      }}
    >
      <div className="relative flex flex-col items-center drop-shadow-[0_15px_15px_rgba(0,0,0,0.5)]">
        {/*
          CUERDAS DE SUSPENSIÓN - Proporciones a la mitad (3px)
        */}
        <div 
          className="absolute bottom-[92%] left-[45%] w-[3px] h-[200vh] rounded-full" 
          style={{
            background: "repeating-linear-gradient(-45deg, #64748b, #64748b 3px, #334155 3px, #334155 6px)",
            boxShadow: "inset 1px 0px 2px rgba(0,0,0,0.6)"
          }}
        />
        <div 
          className="absolute bottom-[92%] left-[55%] w-[2px] h-[200vh] rounded-full" 
          style={{
            background: "repeating-linear-gradient(-45deg, #475569, #475569 2px, #1e293b 2px, #1e293b 4px)",
            boxShadow: "inset 1px 0px 2px rgba(0,0,0,0.6)"
          }}
        />

        {/* 
          ZONA DE IMAGEN DEL OPERARIO (Mitad de tamaño)
          Anterior: w-40 h-72 md:w-64 md:h-[28rem]
          Nuevo: w-20 h-36 md:w-32 md:h-56
        */}
        <div className="w-20 h-36 md:w-32 md:h-56 relative">
          <img 
            src={currentFrame === 1 ? `/operario_frames/Background.png` : `/operario_frames/Background${currentFrame}.png`}
            alt="Operario"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default WorkerScroller;
