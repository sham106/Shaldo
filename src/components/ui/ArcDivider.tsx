import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

interface ArcDividerProps {
  accent?: 'navy' | 'healthcare' | 'gold';
  variant?: 'section' | 'hero';
  className?: string;
}

function HeroArcs({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 600 600"
        fill="none"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M 110 470 A 230 230 0 0 1 390 88"
          className="stroke-white/30"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M 134 484 A 212 212 0 0 1 435 106"
          className="stroke-white/22"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M 488 180 A 226 226 0 0 1 200 518"
          className="stroke-white/26"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function StaticSectionArcs({
  accentStrokeColor,
  strokeColor,
  className = '',
}: {
  accentStrokeColor: string;
  strokeColor: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto w-full max-w-[1240px] px-4 py-4 sm:px-6 lg:px-8 ${className}`}
    >
      <svg
        viewBox="0 0 1200 130"
        fill="none"
        className="mx-auto h-20 w-full max-w-[1100px] sm:h-24"
        preserveAspectRatio="xMidYMid meet"
      >
        <line
          x1="0"
          y1="118"
          x2="490"
          y2="118"
          className="stroke-hairline"
          strokeWidth="1"
        />
        <line
          x1="710"
          y1="118"
          x2="1200"
          y2="118"
          className="stroke-hairline"
          strokeWidth="1"
        />
        <path
          d="M 490 118 A 110 110 0 0 1 710 118"
          className={accentStrokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 514 118 A 86 86 0 0 1 686 118"
          className={strokeColor}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M 538 118 A 62 62 0 0 1 662 118"
          className={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function AnimatedSectionArcs({
  accentStrokeColor,
  strokeColor,
  className = '',
}: {
  accentStrokeColor: string;
  strokeColor: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 92%', 'end 30%'],
  });

  const outerLength = useTransform(scrollYProgress, [0, 0.75], [0.15, 1]);
  const innerLength = useTransform(scrollYProgress, [0.12, 0.9], [0.1, 1]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`mx-auto w-full max-w-[1240px] px-4 py-4 sm:px-6 lg:px-8 ${className}`}
    >
      <svg
        viewBox="0 0 1200 130"
        fill="none"
        className="mx-auto h-20 w-full max-w-[1100px] sm:h-24"
        preserveAspectRatio="xMidYMid meet"
      >
        <line
          x1="0"
          y1="118"
          x2="490"
          y2="118"
          className="stroke-hairline"
          strokeWidth="1"
        />
        <line
          x1="710"
          y1="118"
          x2="1200"
          y2="118"
          className="stroke-hairline"
          strokeWidth="1"
        />
        <motion.path
          d="M 490 118 A 110 110 0 0 1 710 118"
          className={accentStrokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          style={{ pathLength: outerLength }}
        />
        <motion.path
          d="M 514 118 A 86 86 0 0 1 686 118"
          className={strokeColor}
          strokeWidth="1.75"
          strokeLinecap="round"
          style={{ pathLength: innerLength }}
        />
        <motion.path
          d="M 538 118 A 62 62 0 0 1 662 118"
          className={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{ pathLength: innerLength }}
        />
      </svg>
    </div>
  );
}

export function ArcDivider({
  accent = 'navy',
  variant = 'section',
  className = '',
}: ArcDividerProps) {
  const shouldReduceMotion = useReducedMotion();

  if (variant === 'hero') {
    return <HeroArcs className={className} />;
  }

  const strokeColor =
    accent === 'healthcare'
      ? 'stroke-healthcare/35'
      : accent === 'gold'
        ? 'stroke-gold/45'
        : 'stroke-navy/25';

  const accentStrokeColor =
    accent === 'healthcare'
      ? 'stroke-healthcare/55'
      : accent === 'gold'
        ? 'stroke-gold/65'
        : 'stroke-navy/40';

  if (shouldReduceMotion) {
    return (
      <StaticSectionArcs
        accentStrokeColor={accentStrokeColor}
        strokeColor={strokeColor}
        className={className}
      />
    );
  }

  return (
    <AnimatedSectionArcs
      accentStrokeColor={accentStrokeColor}
      strokeColor={strokeColor}
      className={className}
    />
  );
}
