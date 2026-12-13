import React from 'react';

/**
 * Traditional South Indian Mango Leaf & Marigold Toran (మామిడి తోరణం)
 */
export function MangoLeafToran({ className = '' }: { className?: string }) {
  const leaves = Array.from({ length: 12 });
  return (
    <div className={`w-full overflow-hidden pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-9 md:h-11 object-cover"
        preserveAspectRatio="xMidYMin slice"
      >
        {/* Gold thread */}
        <path
          d="M0 8 Q 150 18, 300 8 T 600 8 T 900 8 T 1200 8"
          stroke="#B68A2D"
          strokeWidth="1.5"
          fill="none"
        />
        {leaves.map((_, idx) => {
          const x = 45 + idx * 100;
          return (
            <g key={idx} transform={`translate(${x}, 6)`}>
              {/* Mango leaf pair */}
              <path
                d="M0 2 C-12 14, -10 34, 0 42 C10 34, 12 14, 0 2 Z"
                fill="#1C4532"
                opacity="0.92"
              />
              <path d="M0 4 L0 39" stroke="#8FBF9F" strokeWidth="0.8" opacity="0.65" />
              {/* Marigold rosette */}
              <circle cx="0" cy="4" r="6" fill="#E39D24" />
              <circle cx="0" cy="4" r="3" fill="#6B1D2F" />
              {/* Side small jasmine buds */}
              <circle cx="32" cy="5" r="2.8" fill="#FFFDF8" stroke="#DFC27D" strokeWidth="0.7" />
              <circle cx="-32" cy="5" r="2.8" fill="#FFFDF8" stroke="#DFC27D" strokeWidth="0.7" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Sacred Lord Ganesha Line-Art Emblem for the Telugu Digital Wedding Invitation
 */
export function GaneshaEmblem({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex flex-col items-center justify-center ${className}`} aria-hidden="true">
      <svg
        width="84"
        height="84"
        viewBox="0 0 96 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="48" cy="48" r="44" stroke="#B68A2D" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx="48" cy="48" r="38" fill="#FAF7F2" stroke="#6B1D2F" strokeWidth="1.2" />
        {/* Mukut (Crown) */}
        <path
          d="M36 28 L42 18 L48 13 L54 18 L60 28 Z"
          fill="#DFC27D"
          stroke="#6B1D2F"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="48" cy="12" r="2.2" fill="#6B1D2F" />
        {/* Ears */}
        <path
          d="M33 34 C22 33, 19 46, 26 53 C30 56, 34 52, 35 47"
          fill="#F3ECE1"
          stroke="#6B1D2F"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M63 34 C74 33, 77 46, 70 53 C66 56, 62 52, 61 47"
          fill="#F3ECE1"
          stroke="#6B1D2F"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Head & Forehead Tilak */}
        <ellipse cx="48" cy="42" rx="14" ry="13" fill="#FFFDF8" stroke="#6B1D2F" strokeWidth="1.5" />
        <path d="M45 33 L48 39 L51 33" stroke="#6B1D2F" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="48" cy="36" r="1.4" fill="#B68A2D" />
        {/* Eyes */}
        <circle cx="42.5" cy="41" r="1.5" fill="#221814" />
        <circle cx="53.5" cy="41" r="1.5" fill="#221814" />
        {/* Curved Trunk */}
        <path
          d="M45 45 C44 54, 43 61, 51 64 C56 65, 59 61, 56 58"
          stroke="#6B1D2F"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Base lotus */}
        <path
          d="M30 72 Q48 64 66 72 Q48 79 30 72 Z"
          fill="#EBD3D3"
          stroke="#6B1D2F"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}

/**
 * Delicate Temple Lotus Section Divider
 */
export function TempleDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 my-3 ${className}`} aria-hidden="true">
      <span className="h-px w-16 md:w-28 bg-gradient-to-r from-transparent to-[#B68A2D]/60" />
      <svg width="26" height="18" viewBox="0 0 26 18" fill="none">
        <path
          d="M13 2 C15.5 7, 17 11, 13 15 C9 11, 10.5 7, 13 2 Z"
          fill="#6B1D2F"
        />
        <path
          d="M13 15 C8 13, 4 10, 2 6 C6 7, 9.5 10, 13 15 Z"
          fill="#B68A2D"
          opacity="0.85"
        />
        <path
          d="M13 15 C18 13, 22 10, 24 6 C20 7, 16.5 10, 13 15 Z"
          fill="#B68A2D"
          opacity="0.85"
        />
      </svg>
      <span className="h-px w-16 md:w-28 bg-gradient-to-l from-transparent to-[#B68A2D]/60" />
    </div>
  );
}

/**
 * Clean Vector UPI QR Code Illustration for Gift Registry
 */
export function UpiQrIllustration() {
  // Deterministic 15x15 QR-style matrix with finder patterns
  const size = 15;
  const cells: { r: number; c: number }[] = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 5 && c < 5;
      const inTopRight = r < 5 && c >= size - 5;
      const inBottomLeft = r >= size - 5 && c < 5;
      if (inTopLeft || inTopRight || inBottomLeft) {
        const lr = r >= size - 5 ? r - (size - 5) : r;
        const lc = c >= size - 5 ? c - (size - 5) : c;
        const isBorder = lr === 0 || lr === 4 || lc === 0 || lc === 4;
        const isCenter = lr === 2 && lc === 2;
        if (isBorder || isCenter) cells.push({ r, c });
      } else if ((r * 7 + c * 11 + r * c) % 3 === 0) {
        cells.push({ r, c });
      }
    }
  }

  return (
    <div className="inline-flex flex-col items-center p-4 bg-white rounded-xl border border-[#B68A2D]/35">
      <svg
        width="148"
        height="148"
        viewBox={`0 0 ${size * 10} ${size * 10}`}
        role="img"
        aria-label="UPI QR Code"
      >
        <rect width={size * 10} height={size * 10} fill="#FFFFFF" />
        {cells.map(({ r, c }) => (
          <rect
            key={`${r}-${c}`}
            x={c * 10 + 1}
            y={r * 10 + 1}
            width="8"
            height="8"
            rx="1.5"
            fill="#221814"
          />
        ))}
      </svg>
      <span className="mt-2 text-xs font-medium text-[#6B1D2F] tracking-wide">BHIM · UPI</span>
    </div>
  );
}
