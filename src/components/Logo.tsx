import React from "react";

interface LogoProps {
  className?: string;
  size?: number; // Size of the bounding box
  withText?: boolean; // Whether to include the "ARK DECOR STUDIO" text
  withCircle?: boolean; // Whether to include the circular black filled background
  iconOnly?: boolean; // If true, only render the 3 chevrons
}

export default function Logo({
  className = "",
  size = 120,
  withText = true,
  withCircle = true,
  iconOnly = false,
}: LogoProps) {
  // We use viewBox 0 0 500 500 so everything scales perfectly with any width/height
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 500 500"
      className={`select-none ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Left Side (Light Metallic Bevel) */}
        <linearGradient id="gold-bevel-light" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFF1CC" />
          <stop offset="30%" stopColor="#E0B75E" />
          <stop offset="70%" stopColor="#FAD88A" />
          <stop offset="100%" stopColor="#C99B40" />
        </linearGradient>

        {/* Right Side (Shadow metallic Bevel) */}
        <linearGradient id="gold-bevel-dark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C99B40" />
          <stop offset="40%" stopColor="#8F671E" />
          <stop offset="75%" stopColor="#B38734" />
          <stop offset="100%" stopColor="#735010" />
        </linearGradient>

        {/* Combined Flat Gold for Text/Outline */}
        <linearGradient id="gold-flat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF2D1" />
          <stop offset="35%" stopColor="#E2BA6C" />
          <stop offset="70%" stopColor="#C29849" />
          <stop offset="100%" stopColor="#966E22" />
        </linearGradient>
      </defs>

      {/* Black background circle from original logo */}
      {withCircle && (
        <circle cx="250" cy="250" r="248" fill="#030303" stroke="#0D0D0D" strokeWidth="2" />
      )}

      {/* CHEVRON 1 (Top Rafter) */}
      {/* Left side */}
      <path
        d="M 250,53 L 100,162 L 100,288 L 130,266 L 130,184 L 250,140 Z"
        fill="url(#gold-bevel-light)"
      />
      {/* Right side */}
      <path
        d="M 250,53 L 400,162 L 400,288 L 370,266 L 370,184 L 250,140 Z"
        fill="url(#gold-bevel-dark)"
      />

      {/* CHEVRON 2 (Middle Rafter) */}
      {/* Left side */}
      <path
        d="M 250,165 L 140,245 L 140,320 L 170,298 L 170,267 L 250,225 Z"
        fill="url(#gold-bevel-light)"
      />
      {/* Right side */}
      <path
        d="M 250,165 L 360,245 L 360,320 L 330,298 L 330,267 L 250,225 Z"
        fill="url(#gold-bevel-dark)"
      />

      {/* CHEVRON 3 (Bottom A-frame Peak) */}
      {/* Left side */}
      <path
        d="M 250,250 L 160,325 L 205,325 L 250,285 Z"
        fill="url(#gold-bevel-light)"
      />
      {/* Right side */}
      <path
        d="M 250,250 L 340,325 L 295,325 L 250,285 Z"
        fill="url(#gold-bevel-dark)"
      />

      {!iconOnly && withText && (
        <>
          {/* WORDMARK "ARK" */}
          {/* Letter A */}
          {/* Left Detached Base block */}
          <path
            d="M 97,410 L 121,374 L 131,374 L 107,410 Z"
            fill="url(#gold-flat)"
          />
          {/* Main Upper body */}
          <path
            d="M 127,366 L 149,338 L 151,338 L 201,410 L 177,410 L 157,381 M 157,381 L 139,381 L 127,366 Z"
            fill="url(#gold-flat)"
          />
          {/* Inner Hollow Triangle for A (uses negative area, but since we overlap, we can draw a black mask if circle is active, or we just design the path to skip the center) */}
          <path
            d="M 148,350 L 160,370 L 138,370 Z"
            fill={withCircle ? "#030303" : "#0D0D0D"} // Blends into background to make the stencil look perfect
          />

          {/* Letter R */}
          {/* Left Vertical Column */}
          <path
            d="M 218,338 L 240,338 L 240,410 L 218,410 Z"
            fill="url(#gold-flat)"
          />
          {/* Right curved loop section */}
          <path
            d="M 246,338 L 285,338 C 298,338 305,346 305,356 C 305,366 298,374 285,374 L 246,374 Z M 246,348 L 278,348 C 283,348 286,351 286,356 C 286,361 283,364 278,364 L 246,364 Z"
            fill="url(#gold-flat)"
            fillRule="evenodd"
          />
          {/* Connection leg */}
          <path
            d="M 264,374 L 298,410 L 272,410 L 246,380 L 246,374 Z"
            fill="url(#gold-flat)"
          />

          {/* Letter K */}
          {/* Left Vertical Column */}
          <path
            d="M 322,338 L 344,338 L 344,410 L 322,410 Z"
            fill="url(#gold-flat)"
          />
          {/* Slanted branches */}
          <path
            d="M 349,374 L 388,338 L 413,338 L 369,378 L 415,410 L 388,410 L 349,382 Z"
            fill="url(#gold-flat)"
          />

          {/* TEXT "DECOR STUDIO" */}
          <text
            x="250"
            y="456"
            fill="url(#gold-flat)"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="500"
            fontSize="28"
            letterSpacing="8"
            textAnchor="middle"
          >
            DECOR STUDIO
          </text>
        </>
      )}
    </svg>
  );
}
