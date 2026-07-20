'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

type MotionRevealProps = Readonly<{
  children: ReactNode;
  delay?: number;
}>;

/** Wrapper mínimo de cliente para animar bloques renderizados en el servidor (RSC + composición). */
export function MotionReveal({ children, delay = 0 }: MotionRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-48px' }}
      transition={{ duration: 0.38, delay }}
    >
      {children}
    </motion.div>
  );
}
