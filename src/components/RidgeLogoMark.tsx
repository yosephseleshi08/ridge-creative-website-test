import React from 'react';

interface RidgeLogoMarkProps {
  className?: string;
  strokeColor?: string;
}

export function RidgeLogoMark({
  className = 'w-7 h-7',
  strokeColor = '#10b981',
}: RidgeLogoMarkProps) {
  return (
    <svg
      viewBox="0 0 36 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 24L13.5 6.5L20 17.5L25 10.5L33 24"
        stroke={strokeColor}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 24H29"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
