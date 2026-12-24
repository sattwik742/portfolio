"use client";

interface SpotlightProps {
  className?: string;
}

/** Aceternity-inspired angled SVG light beam */
export function Spotlight({ className = "" }: SpotlightProps) {
  return (
    <svg
      aria-hidden="true"
      className={`animate-spotlight pointer-events-none absolute z-0 h-[155%] w-[135%] opacity-0 lg:w-[85%] ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 3787 2842"
      fill="none"
    >
      <g filter="url(#aceternity-spotlight-blur)">
        <ellipse
          cx="1924.71"
          cy="273.501"
          rx="1924.71"
          ry="273.501"
          transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
          fill="var(--spotlight-fill)"
        />
      </g>
      <defs>
        <filter
          id="aceternity-spotlight-blur"
          x="0.860352"
          y="0.838989"
          width="3785.16"
          height="2840.26"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="151"
            result="effect1_foregroundBlur_spotlight"
          />
        </filter>
      </defs>
    </svg>
  );
}
