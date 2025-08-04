'use client';

import type React from 'react';
import { type PropsWithChildren, useRef, useState } from 'react';

import { Card } from '@/components/ui/card';

interface MousePosition {
  x: number;
  y: number;
}

type AnimatedCardProps = {
  className?: string;
} & PropsWithChildren;

export function AnimatedCard({ children, className }: AnimatedCardProps) {
  const [mousePosition, setMousePosition] = useState<MousePosition>({
    x: 0,
    y: 0,
  });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) {
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePosition({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div
      className="rounded-xl p-[1px]"
      style={{
        background: isHovered
          ? `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px,
            rgba(59, 130, 246, 0.7) 0%,
            rgba(59, 130, 246, 0.5) 25%,
            rgba(59, 130, 246, 0.2) 50%,
            transparent 70%)`
          : undefined,
      }}
    >
      <Card
        className={className}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        ref={cardRef}
      >
        {children}
      </Card>
    </div>
  );
}
