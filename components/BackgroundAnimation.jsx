'use client';
import { motion, useReducedMotion } from 'framer-motion';

export default function BackgroundAnimation() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1, 1.35, 1],
                x: [0, 120, 0],
                y: [0, 80, 0],
              }
        }
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-1/4 -left-1/4 w-[65%] h-[65%] bg-sky-200/50 rounded-full blur-[110px]"
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1, 1.4, 1],
                x: [0, -120, 0],
                y: [0, -80, 0],
              }
        }
        transition={{
          duration: 17,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-1/4 -right-1/4 w-[70%] h-[70%] bg-indigo-200/45 rounded-full blur-[110px]"
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1, 1.2, 1],
                x: [0, 70, 0],
                y: [0, -70, 0],
              }
        }
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-1/4 left-1/3 w-[40%] h-[40%] bg-emerald-100/50 rounded-full blur-[95px]"
      />
    </div>
  );
}
