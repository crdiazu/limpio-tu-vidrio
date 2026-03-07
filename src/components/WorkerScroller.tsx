import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * WorkerScroller Component
 * 
 * Este componente crea el efecto premium de un operario "limpiando" 
 * o bajando a través de la pantalla mientras el usuario hace scroll.
 */
const WorkerScroller = () => {
  // Rastrea el progreso del scroll de la página (de 0 a 1)
  const { scrollYProgress } = useScroll();
  
  // Añadimos un spring (efecto rebote/suavizado) para que el movimiento sea fluido y no rígido
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Mapeamos el progreso del scroll a la posición vertical (Y)
  // Comienza en el tope de la pantalla (0vh) y baja hasta casi el final (85vh)
  const yPos = useTransform(smoothProgress, [0, 1], ['5vh', '85vh']);
  
  // Podemos añadir una leve rotación simulando balanceo del arnés
  const rotate = useTransform(
    smoothProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [0, 3, -2, 4, 0] // Grados de rotación
  );

  return (
    <motion.div
      className="fixed left-4 md:left-12 lg:left-24 z-40 block"
      style={{
        y: yPos,
        rotate: rotate,
      }}
    >
      <div className="relative group cursor-pointer drop-shadow-2xl">
        {/*
          ZONA DE IMAGEN DEL OPERARIO
          Aquí irá la imagen PNG sin fondo que el usuario proporcione.
          Por ahora, mostraremos un placeholder estructurado.
        */}
        <div className="w-24 h-48 md:w-32 md:h-64 rounded-full flex flex-col items-center justify-center relative transition-transform group-hover:scale-105 duration-300">
           {/* Cuerdas (simulando que cuelga desde arriba) */}
           <div className="absolute -top-screen left-1/2 w-0.5 bg-gray-400 h-[200vh] -translate-x-1/2 -z-10 shadow-sm" />
           <div className="absolute -top-screen left-1/2 ml-2 w-px bg-gray-500 h-[200vh] -translate-x-1/2 -z-10 opacity-50" />
           
           {/* Placeholder Operario (Se reemplazará por la imagen real) */}
           <div className="bg-brand-orange w-16 h-16 rounded-full flex items-center justify-center text-white mb-2 shadow-lg border-2 border-brand-blue">
             Operario
           </div>
           <div className="bg-brand-blue w-20 h-24 rounded-lg shadow-xl relative overflow-hidden">
             {/* Reflejo simulado del vidrio en el traje */}
             <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -skew-x-12 translate-x-full animate-[shimmer_3s_infinite]" />
           </div>

           {/* Limpiacristales simulado */}
           <div className="absolute top-1/2 -right-8 w-16 h-2 bg-gray-300 rotate-45 rounded shadow-sm" />
           <div className="absolute top-1/2 -right-6 w-12 h-4 bg-brand-light-blue rotate-45 rounded-sm opacity-50" />
           
           {/* Efecto de gotas cayendo (puramente visual) */}
           <div className="absolute -bottom-8 left-1/2 w-1 h-3 bg-blue-300/60 rounded-full animate-bounce delay-75" />
           <div className="absolute -bottom-12 left-1/3 w-1 h-2 bg-blue-300/40 rounded-full animate-bounce delay-150" />
        </div>
        
        {/* Tooltip on Hover */}
        <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-brand-blue font-medium text-sm border border-gray-100 pointer-events-none">
          Limpiando tus vistas...
        </div>
      </div>
    </motion.div>
  );
};

export default WorkerScroller;
