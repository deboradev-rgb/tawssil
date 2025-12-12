import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface MotionSectionProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
}

const container = (stagger = 0.08) => ({
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: stagger, when: 'beforeChildren' }
  },
  exit: { opacity: 0, y: -8, transition: { duration: 0.25 } }
});

export default function MotionSection({ children, className = '', stagger = 0.08 }: MotionSectionProps) {
  return (
    <motion.section
      className={className}
      initial="hidden"
      animate="show"
      exit="exit"
      variants={container(stagger)}
    >
      {children}
    </motion.section>
  );
}
