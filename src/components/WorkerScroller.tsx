import { useState, useEffect, useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useVelocity,
  useMotionValueEvent,
  useMotionValue,
} from 'framer-motion';

/**
 * WorkerScroller Component
 *
 * Simulación física realista de operario en altura:
 * - Péndulo anclado al techo que responde al cursor y a la inercia del scroll.
 * - Brisa ambiental suave cuando está suspendido (también visible en móvil).
 * - Cambio dinámico de postura según dirección:
 *   - Bajando (rappel): Frame 4
 *   - Subiendo (ascenso por cuerda): Frame 3
 *   - Detenido (trabajando en reposo): Frame 6
 * - Efecto de tensión en las cuerdas y micro-rebote elástico al frenar.
 */

const FRAME_UP = 3;
const FRAME_DOWN = 4;
const FRAME_IDLE = 6;
const ACTIVE_FRAMES = [FRAME_UP, FRAME_DOWN, FRAME_IDLE];

const getFrameSrc = (frameNumber: number) =>
  frameNumber === 1
    ? '/operario_frames/Background.png'
    : `/operario_frames/Background${frameNumber}.png`;

const WorkerScroller = () => {
  // --- 1. PROGRESO Y VELOCIDAD DE SCROLL ---
  const { scrollYProgress, scrollY } = useScroll();

  // Resorte principal para el desplazamiento vertical (sensación de peso real en la cuerda)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    mass: 1.15,
    restDelta: 0.0005,
  });

  // Posición vertical en pantalla (5vh arriba hasta 72vh abajo)
  const workerY = useTransform(smoothProgress, [0, 1], ['5vh', '72vh']);

  // Velocidad del scroll para físicas de inercia (inclinación y estiramiento de cuerda)
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 120,
    damping: 26,
    mass: 0.8,
  });

  // Inclinación reactiva al acelerar o frenar el descenso/ascenso
  const velocityTilt = useTransform(smoothVelocity, [-2500, 0, 2500], [-6, 0, 6]);
  // Sutil efecto elástico en la cuerda (squash & stretch realista)
  const velocityStretchY = useTransform(smoothVelocity, [-3000, 0, 3000], [0.97, 1, 1.035]);
  // Desplazamiento sutil de textura de la cuerda al deslizar
  const ropeTextureY = useTransform(smoothProgress, [0, 1], ['0px', '-24px']);

  // --- 2. ESTADO DE POSTURA (SUBIENDO / BAJANDO / REPOSO) ---
  const [currentFrame, setCurrentFrame] = useState<number>(FRAME_IDLE);
  const idleTimeoutRef = useRef<number | null>(null);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? latest;
    const diff = latest - previous;

    if (Math.abs(diff) > 1.5) {
      setCurrentFrame(diff > 0 ? FRAME_DOWN : FRAME_UP);

      if (idleTimeoutRef.current !== null) {
        window.clearTimeout(idleTimeoutRef.current);
      }
      // Al detener el scroll, vuelve suavemente a postura neutra de trabajo
      idleTimeoutRef.current = window.setTimeout(() => {
        setCurrentFrame(FRAME_IDLE);
      }, 380);
    }
  });

  useEffect(() => {
    return () => {
      if (idleTimeoutRef.current !== null) {
        window.clearTimeout(idleTimeoutRef.current);
      }
    };
  }, []);

  // --- 3. PÉNDULO ANCLADO AL TECHO (CURSOR + RESPONSIVE) ---
  const mouseX = useMotionValue(0);
  const [windowWidth, setWindowWidth] = useState<number>(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );

  useEffect(() => {
    const updateSize = () => setWindowWidth(window.innerWidth);
    updateSize();
    mouseX.set(window.innerWidth / 2);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
    };

    window.addEventListener('resize', updateSize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX]);

  const smoothMouseX = useSpring(mouseX, {
    stiffness: 35,
    damping: 18,
    mass: 1.2,
  });

  const isMobile = windowWidth < 768;
  const maxAngle = isMobile ? 4 : 9;
  const pendulumRotate = useTransform(
    smoothMouseX,
    [0, windowWidth || 1200],
    [maxAngle, -maxAngle]
  );

  return (
    <motion.div
      // Péndulo principal anclado al techo (originY: 0)
      className="fixed top-0 left-[6%] md:left-[12%] z-40 pointer-events-none flex flex-col justify-start items-center w-0 h-[200vh]"
      style={{
        originY: 0,
        rotate: pendulumRotate,
      }}
    >
      {/* Balanceo ambiental continuo (brisa en altura, activo también en móvil) */}
      <motion.div
        className="relative flex flex-col justify-start items-center w-0 h-[200vh]"
        style={{ originY: 0 }}
        animate={{ rotate: [-1.1, 1.1, -1.1] }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* Anclaje superior metálico */}
        <div className="absolute top-[74px] w-3 h-3 rounded-full border-2 border-slate-400 bg-slate-800 shadow-md z-20" />
        {/* Cuerda principal y línea de vida */}
        <motion.div
          className="worker-rope-primary absolute top-0 left-[-2px] w-[1.5px] md:w-[3px] h-[200vh] rounded-full"
          style={{ y: ropeTextureY }}
        />
        <motion.div
          className="worker-rope-secondary absolute top-0 left-[2px] w-[1px] md:w-[2px] h-[200vh] rounded-full"
          style={{ y: ropeTextureY }}
        />

        {/* Operario deslizante en eje Y con inercia de scroll */}
        <motion.div
          className="relative flex flex-col items-center drop-shadow-[0_18px_18px_rgba(0,0,0,0.45)]"
          style={{
            y: workerY,
            rotate: velocityTilt,
            scaleY: velocityStretchY,
            originY: 0.15,
          }}
        >
          {/* Micro-flotación orgánica en suspensión */}
          <motion.div
            className="w-16 h-28 md:w-32 md:h-56 relative opacity-95 md:opacity-100 mt-16 md:mt-0"
            animate={{ y: [0, -4, 0] }}
            transition={{
              duration: 3.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {ACTIVE_FRAMES.map((frameNumber) => {
              const isActive = currentFrame === frameNumber;
              return (
                <motion.img
                  key={frameNumber}
                  src={getFrameSrc(frameNumber)}
                  alt={`Operario en altura fotograma ${frameNumber}`}
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    scale: isActive ? 1 : 0.97,
                  }}
                  transition={{
                    duration: 0.22,
                    ease: 'easeOut',
                  }}
                  className={`absolute inset-0 w-full h-full object-contain select-none ${
                    isActive ? 'z-10' : 'z-0'
                  }`}
                />
              );
            })}
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default WorkerScroller;
