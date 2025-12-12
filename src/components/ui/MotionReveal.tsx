import { ReactNode } from 'react';
import { motion, MotionProps, Variants } from 'framer-motion';

interface MotionRevealProps extends MotionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const variants: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.996 },
  show: (i = 0) => ({ opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: 'easeOut', delay: i } }),
};

export default function MotionReveal({ children, className = '', delay = 0, ...rest }: MotionRevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={variants}
      custom={delay}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
