// Tech product illustrations — clean vectors rendered in the product's color.

export const Illustration = {
  keyboard: ({ c, c2 }) => (
    <g transform="translate(8,32) scale(0.84)">
      <ellipse cx="50" cy="44" rx="46" ry="3" fill="rgba(0,0,0,0.16)" />
      <rect x="2" y="6" width="96" height="36" rx="4" fill={c} stroke={c2} strokeWidth="0.6" />
      <rect x="2" y="6" width="96" height="6" rx="4" fill="rgba(255,255,255,0.06)" />
      {Array.from({ length: 3 }).map((_, row) =>
        Array.from({ length: 14 }).map((__, col) => {
          const x = 5 + col * 6.6 + (row === 2 ? 1.5 : 0);
          const y = 14 + row * 8;
          const w = row === 2 && col === 13 ? 14 : 5.5;
          if (row === 2 && col > 13) return null;
          return (
            <rect
              key={row + '-' + col}
              x={x}
              y={y}
              width={w}
              height={6}
              rx="0.8"
              fill={c2}
              opacity={(row + col) % 5 === 0 ? 0.95 : 0.6}
            />
          );
        })
      )}
      <rect x="22" y="38" width="44" height="3.5" rx="0.6" fill={c2} opacity="0.8" />
      <rect x="2" y="42" width="96" height="1.2" fill={c2} opacity="0.9" />
      <rect x="46" y="4" width="8" height="2.4" rx="1" fill={c2} opacity="0.5" />
    </g>
  ),
  mouse: ({ c, c2 }) => (
    <g transform="translate(28,18) scale(1.0)">
      <ellipse cx="22" cy="64" rx="22" ry="2.5" fill="rgba(0,0,0,0.18)" />
      <path d="M22 4 C36 4 40 18 40 34 C40 50 34 62 22 62 C10 62 4 50 4 34 C4 18 8 4 22 4 Z" fill={c} stroke={c2} strokeWidth="0.6" />
      <path d="M22 4 C30 4 36 12 36 18 C30 14 26 12 22 12 C18 12 14 14 8 18 C8 12 14 4 22 4 Z" fill="rgba(255,255,255,0.1)" />
      <path d="M22 4 L22 28" stroke={c2} strokeWidth="0.6" opacity="0.6" />
      <rect x="20" y="14" width="4" height="9" rx="2" fill={c2} opacity="0.85" />
      <line x1="20" y1="16" x2="24" y2="16" stroke={c} strokeWidth="0.5" />
      <line x1="20" y1="19" x2="24" y2="19" stroke={c} strokeWidth="0.5" />
      <rect x="20.5" y="26" width="3" height="2" rx="0.6" fill={c2} opacity="0.5" />
      <path d="M6 50 C12 60 32 60 38 50" fill="none" stroke={c2} strokeWidth="1.2" opacity="0.85" />
      <path d="M5 28 L8 36 L5 44" fill="none" stroke={c2} strokeWidth="0.5" opacity="0.4" />
    </g>
  ),
  headset: ({ c, c2 }) => (
    <g transform="translate(8,14) scale(0.92)">
      <ellipse cx="50" cy="80" rx="40" ry="3" fill="rgba(0,0,0,0.18)" />
      <path d="M14 36 C14 14 38 6 50 6 C62 6 86 14 86 36" stroke={c} strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M14 36 C14 14 38 6 50 6 C62 6 86 14 86 36" stroke={c2} strokeWidth="1.4" strokeLinecap="round" fill="none" opacity="0.4" />
      <rect x="11" y="32" width="6" height="14" rx="1" fill={c2} opacity="0.6" />
      <rect x="83" y="32" width="6" height="14" rx="1" fill={c2} opacity="0.6" />
      <ellipse cx="14" cy="50" rx="14" ry="16" fill={c} stroke={c2} strokeWidth="0.6" />
      <ellipse cx="14" cy="50" rx="9" ry="11" fill={c2} opacity="0.25" />
      <circle cx="14" cy="50" r="2.4" fill={c2} opacity="0.85" />
      <ellipse cx="86" cy="50" rx="14" ry="16" fill={c} stroke={c2} strokeWidth="0.6" />
      <ellipse cx="86" cy="50" rx="9" ry="11" fill={c2} opacity="0.25" />
      <circle cx="86" cy="50" r="2.4" fill={c2} opacity="0.85" />
      <path d="M28 54 C36 60 38 70 36 78" stroke={c2} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <circle cx="36" cy="78" r="2.6" fill={c2} />
    </g>
  ),
  iem: ({ c, c2 }) => (
    <g transform="translate(14,18) scale(0.92)">
      <ellipse cx="40" cy="80" rx="34" ry="3" fill="rgba(0,0,0,0.14)" />
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${i * 44},10)`}>
          <path d="M14 22 C14 10 22 6 28 8 C36 10 38 22 32 30 C32 36 28 38 22 38 C16 38 12 32 14 22 Z" fill={c} stroke={c2} strokeWidth="0.6" />
          <circle cx="22" cy="22" r="6" fill={c2} opacity="0.4" />
          <path d="M22 36 L24 56 L18 56 Z" fill={c} />
          <circle cx="21" cy="56" r="2" fill={c2} />
        </g>
      ))}
    </g>
  ),
  monitor: ({ c, c2 }) => (
    <g transform="translate(6,16) scale(0.92)">
      <ellipse cx="50" cy="84" rx="40" ry="3" fill="rgba(0,0,0,0.16)" />
      <rect x="4" y="4" width="92" height="60" rx="2" fill={c} stroke={c2} strokeWidth="0.6" />
      <rect x="6" y="6" width="88" height="54" fill="#0b0d12" />
      <defs>
        <linearGradient id="screen-g" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor={c2} stopOpacity="0.35" />
          <stop offset="60%" stopColor={c2} stopOpacity="0.1" />
          <stop offset="100%" stopColor={c2} stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="88" height="54" fill="url(#screen-g)" />
      <rect x="12" y="14" width="34" height="3" fill={c2} opacity="0.5" />
      <rect x="12" y="20" width="22" height="2" fill={c2} opacity="0.3" />
      <rect x="52" y="14" width="32" height="22" fill={c2} opacity="0.18" />
      <rect x="12" y="32" width="34" height="22" fill={c2} opacity="0.12" />
      <rect x="52" y="40" width="32" height="14" fill={c2} opacity="0.16" />
      <rect x="48" y="62" width="4" height="1" fill={c2} opacity="0.6" />
      <path d="M40 64 L36 78 L64 78 L60 64 Z" fill={c} stroke={c2} strokeWidth="0.4" />
      <rect x="30" y="78" width="40" height="3" rx="1" fill={c} stroke={c2} strokeWidth="0.4" />
    </g>
  ),
  mic: ({ c, c2 }) => (
    <g transform="translate(28,8) scale(0.92)">
      <ellipse cx="22" cy="86" rx="20" ry="3" fill="rgba(0,0,0,0.14)" />
      <path d="M6 14 L6 50 C6 64 14 70 22 70 C30 70 38 64 38 50 L38 14" stroke={c2} strokeWidth="1.2" fill="none" />
      <line x1="2" y1="14" x2="42" y2="14" stroke={c2} strokeWidth="1.2" />
      <rect x="11" y="20" width="22" height="40" rx="11" fill={c} stroke={c2} strokeWidth="0.6" />
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1="13" y1={26 + i * 5} x2="31" y2={26 + i * 5} stroke={c2} strokeWidth="0.4" opacity="0.7" />
      ))}
      {Array.from({ length: 4 }).map((_, i) => (
        <line key={i} x1={15 + i * 5} y1="22" x2={15 + i * 5} y2="58" stroke={c2} strokeWidth="0.4" opacity="0.7" />
      ))}
      <rect x="17" y="38" width="10" height="6" rx="1" fill={c} opacity="0.95" />
      <line x1="19" y1="41" x2="25" y2="41" stroke={c2} strokeWidth="0.8" />
      <path d="M22 70 L22 80 L8 80" stroke={c2} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </g>
  ),
  mousepad: ({ c, c2 }) => (
    <g transform="translate(4,28) scale(0.88)">
      <rect x="2" y="2" width="100" height="48" rx="2" fill={c} stroke={c2} strokeWidth="0.6" />
      <defs>
        <pattern id="pad-tx" width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="3" height="3" fill={c} />
          <circle cx="1.5" cy="1.5" r="0.3" fill={c2} opacity="0.2" />
        </pattern>
      </defs>
      <rect x="2" y="2" width="100" height="48" rx="2" fill="url(#pad-tx)" />
      <rect x="3" y="3" width="98" height="46" rx="1.5" fill="none" stroke={c2} strokeWidth="0.4" strokeDasharray="0.8 0.8" opacity="0.7" />
      <text x="86" y="44" fontFamily="JetBrains Mono, monospace" fontSize="3.5" fill={c2} opacity="0.85" letterSpacing="0.4">RAYANE</text>
    </g>
  ),
  webcam: ({ c, c2 }) => (
    <g transform="translate(20,22) scale(1.0)">
      <ellipse cx="30" cy="62" rx="26" ry="3" fill="rgba(0,0,0,0.16)" />
      <rect x="2" y="14" width="56" height="30" rx="15" fill={c} stroke={c2} strokeWidth="0.6" />
      <circle cx="30" cy="29" r="11" fill="#0a0d12" stroke={c2} strokeWidth="0.4" />
      <circle cx="30" cy="29" r="7" fill={c2} opacity="0.7" />
      <circle cx="30" cy="29" r="4" fill="#0a0d12" />
      <circle cx="32" cy="27" r="1.2" fill="rgba(255,255,255,0.8)" />
      <circle cx="50" cy="21" r="1.6" fill={c2} />
      <path d="M22 44 L26 56 L34 56 L38 44 Z" fill={c} />
      <rect x="22" y="56" width="16" height="2" rx="1" fill={c} />
    </g>
  ),
  hub: ({ c, c2 }) => (
    <g transform="translate(8,32) scale(0.86)">
      <ellipse cx="50" cy="46" rx="44" ry="3" fill="rgba(0,0,0,0.14)" />
      <rect x="6" y="14" width="88" height="28" rx="3" fill={c} stroke={c2} strokeWidth="0.6" />
      {[10, 22, 34, 46, 58, 70, 80].map((x, i) => (
        <rect key={i} x={x} y="20" width={i === 0 || i === 6 ? 10 : 8} height="3" rx="0.6" fill="#0a0d12" />
      ))}
      <line x1="6" y1="32" x2="94" y2="32" stroke={c2} strokeWidth="0.4" opacity="0.5" />
      <text x="10" y="40" fontFamily="JetBrains Mono, monospace" fontSize="4" fill={c2} opacity="0.8" letterSpacing="0.6">USB-C HUB</text>
      <text x="68" y="40" fontFamily="JetBrains Mono, monospace" fontSize="4" fill={c2} opacity="0.5" letterSpacing="0.4">9-IN-1</text>
      <path d="M50 14 Q56 8 64 8" stroke={c} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <rect x="62" y="6" width="6" height="3.4" rx="0.6" fill={c} stroke={c2} strokeWidth="0.3" />
    </g>
  ),
};
