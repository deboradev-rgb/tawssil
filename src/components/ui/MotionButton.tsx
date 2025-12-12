import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface MotionButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export default function MotionButton({ children, className = '', onClick, type = 'button' }: MotionButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}
