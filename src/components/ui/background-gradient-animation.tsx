import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

// Add custom animations
const animationStyles = `
  @keyframes float {
    0%, 100% { transform: translateY(0px) translateX(0px); }
    25% { transform: translateY(-20px) translateX(10px); }
    50% { transform: translateY(-10px) translateX(-15px); }
    75% { transform: translateY(-25px) translateX(5px); }
  }

  @keyframes floatReverse {
    0%, 100% { transform: translateY(0px) translateX(0px); }
    25% { transform: translateY(15px) translateX(-10px); }
    50% { transform: translateY(25px) translateX(20px); }
    75% { transform: translateY(10px) translateX(-5px); }
  }

  @keyframes rotate {
    0% { transform: translateX(-50%) translateY(-50%) rotate(0deg); }
    100% { transform: translateX(-50%) translateY(-50%) rotate(360deg); }
  }

  @keyframes glow {
    0%, 100% { opacity: 0.6; filter: blur(3rem); }
    50% { opacity: 0.8; filter: blur(2rem); }
  }

  @keyframes breathe {
    0%, 100% { transform: translateX(-50%) translateY(-50%) scale(1); }
    50% { transform: translateX(-50%) translateY(-50%) scale(1.1); }
  }
`;

interface BackgroundGradientAnimationProps {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  size?: "small" | "medium" | "large";
  blendingValue?: "hard-light" | "overlay" | "normal";
  interactive?: boolean;
}

export const BackgroundGradientAnimation: React.FC<BackgroundGradientAnimationProps> = ({
  children,
  className,
  containerClassName,
  size = "large",
  blendingValue = "hard-light",
  interactive = true,
}) => {
  const interactiveRef = useRef<HTMLDivElement>(null);

  const sizeVariants = {
    small: "h-32 w-32",
    medium: "h-48 w-48", 
    large: "h-96 w-96"
  };

  // Inject custom styles
  useEffect(() => {
    const styleId = 'background-gradient-animations';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = animationStyles;
      document.head.appendChild(style);
    }
  }, []);

  return (
    <div
      ref={interactiveRef}
      className={cn(
        "relative overflow-hidden",
        containerClassName
      )}
    >
      <div className="absolute inset-0">
        {/* Primary gradient orb - floating and pulsing */}
        <div 
          className={cn(
            "absolute rounded-full opacity-70",
            sizeVariants[size],
            "bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500",
            "blur-3xl",
            "top-1/4 left-1/4"
          )}
          style={{
            animation: "float 6s ease-in-out infinite, pulse 3s ease-in-out infinite"
          }}
        />

        {/* Secondary gradient orb - slower float, different direction */}
        <div 
          className={cn(
            "absolute rounded-full opacity-60",
            sizeVariants[size],
            "bg-gradient-to-r from-pink-500 via-blue-400 to-indigo-500",
            "blur-3xl",
            "bottom-1/4 right-1/4"
          )}
          style={{
            animation: "floatReverse 8s ease-in-out infinite 1s, glow 4s ease-in-out infinite"
          }}
        />

        {/* Tertiary gradient orb - rotating movement */}
        <div 
          className={cn(
            "absolute rounded-full opacity-50",
            sizeVariants[size],
            "bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600",
            "blur-3xl",
            "top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          )}
          style={{
            animation: "rotate 12s linear infinite, breathe 5s ease-in-out infinite 2s"
          }}
        />

        {/* Interactive gradient (mouse follower) */}
        {interactive && (
          <div 
            className={cn(
              "absolute rounded-full opacity-30 pointer-events-none",
              "w-32 h-32",
              "bg-gradient-to-r from-blue-400 to-purple-500",
              "blur-2xl",
              "transition-all duration-300 ease-out"
            )}
            style={{
              left: 'var(--mouse-x, 50%)',
              top: 'var(--mouse-y, 50%)',
              transform: 'translate(-50%, -50%)',
              mixBlendMode: blendingValue
            }}
          />
        )}

        {/* Overlay for blending */}
        <div 
          className="absolute inset-0 bg-background/20"
          style={{ mixBlendMode: blendingValue }}
        />
      </div>

      <div className={cn("relative z-10", className)}>
        {children}
      </div>
    </div>
  );
};