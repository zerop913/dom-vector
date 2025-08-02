import React from "react";

export const Logo = ({ size = 48 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="12" y="32" width="40" height="20" rx="4" fill="#1B3A2B" />
    <path d="M8 32 L32 12 L56 32 L48 32 L32 20 L16 32 Z" fill="#F2C14E" />
    <path
      d="M40 24 L48 20 L44 16 M48 20 L44 24"
      stroke="#1B3A2B"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect x="20" y="38" width="6" height="8" rx="1" fill="#F2C14E" />
    <rect x="38" y="38" width="6" height="8" rx="1" fill="#F2C14E" />
    <rect x="28" y="40" width="8" height="12" rx="2" fill="#fff" />
  </svg>
);
