import { motion } from 'framer-motion';
import AnimatedLottie from './AnimatedLottie';

interface GlobalLoaderProps {
  visible: boolean;
}

export default function GlobalLoader({ visible }: GlobalLoaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.25 }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 backdrop-blur-sm"
    >
      <div className="w-36 h-36">
        {/* Use a public Lottie animation for loader */}
        <AnimatedLottie src="https://assets8.lottiefiles.com/packages/lf20_usmfx6bp.json" />
      </div>
    </motion.div>
  );
}
