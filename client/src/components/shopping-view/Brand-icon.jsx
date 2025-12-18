import React from "react";

/* 🔴 H&M Icon */
export const HmIcon = ({ size = 24, color = "currentColor", ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    width={size}
    height={size}
    fill="none"
    {...props}
  >
    <text
      x="6"
      y="42"
      fontSize="28"
      fontWeight="bold"
      fontFamily="sans-serif"
      fill={color}
    >
      H&M
    </text>
  </svg>
);

/* ⚫ Zara Icon */
export const ZaraIcon = ({ size = 24, color = "currentColor", ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    width={size}
    height={size}
    fill="none"
    {...props}
  >
    <text
      x="4"
      y="42"
      fontSize="28"
      fontWeight="600"
      fontFamily="serif"
      fill={color}
    >
      Zara
    </text>
  </svg>
);

/* 🔵 Levi’s Icon */
export const LevisIcon = ({ size = 24, color = "currentColor", ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    width={size}
    height={size}
    fill="none"
    {...props}
  >
    {/* Levi’s curved tab shape */}
    <path
      d="M4 20 C10 12, 54 12, 60 20 L60 44 L4 44 Z"
      fill={color}
    />
    <text
      x="14"
      y="38"
      fontSize="16"
      fontWeight="bold"
      fontFamily="sans-serif"
      fill="white"
    >
      Levi's
    </text>
  </svg>
);
