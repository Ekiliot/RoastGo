import React from "react";

interface RoastLogoProps {
  className?: string;
}

export function RoastLogo({ className = "h-9 w-9" }: RoastLogoProps) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Espresso craft badge */}
      <rect width="44" height="44" rx="12" fill="#231F1E" />
      {/* Subtle warm border */}
      <rect
        x="1"
        y="1"
        width="42"
        height="42"
        rx="11"
        stroke="#C86D3B"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
      {/* To-go coffee cup silhouette */}
      <path
        d="M14.5 18.5H29.5L27.6 33.2C27.45 34.25 26.55 35 25.5 35H18.5C17.45 35 16.55 34.25 16.4 33.2L14.5 18.5Z"
        fill="#F5F2EB"
      />
      {/* Caramel kraft sleeve with forward chevron (Go!) */}
      <path d="M15.3 23.2H28.7L28.1 28.8H15.9L15.3 23.2Z" fill="#C86D3B" />
      <path
        d="M20.6 24.7L22.6 26L20.6 27.3"
        stroke="#231F1E"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Minimalist lid */}
      <path
        d="M13 17C13 15.9 13.9 15 15 15H29C30.1 15 31 15.9 31 17V18.2H13V17Z"
        fill="#F5F2EB"
      />
      {/* Rising roast aroma waves */}
      <path
        d="M18.5 12.2C18.5 10.6 20 10.4 20 8.8"
        stroke="#C86D3B"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M24 12.2C24 10.6 25.5 10.4 25.5 8.8"
        stroke="#C86D3B"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
