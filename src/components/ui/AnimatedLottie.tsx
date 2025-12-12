import { useEffect, useState } from 'react';
import Lottie from 'lottie-react';

interface AnimatedLottieProps {
  src: string; // URL to lottie JSON
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
}

export default function AnimatedLottie({ src, className = '', loop = true, autoplay = true }: AnimatedLottieProps) {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    let mounted = true;
    fetch(src)
      .then((res) => res.json())
      .then((json) => { if (mounted) setData(json); })
      .catch(() => { if (mounted) setData(null); });
    return () => { mounted = false; };
  }, [src]);

  if (!data) return null;

  return (
    <div className={className}>
      <Lottie animationData={data} loop={loop} autoplay={autoplay} />
    </div>
  );
}
