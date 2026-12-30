interface MinistrySealProps {
  stampKey: string;
}

function buildScallopedPath(cx: number, cy: number, outerR: number, innerR: number, points: number): string {
  let d = '';
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI * i) / points - Math.PI / 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)} `;
  }
  return `${d}Z`;
}

export function MinistrySeal({stampKey}: MinistrySealProps) {
  const scalloped = buildScallopedPath(90, 90, 84, 74, 28);

  return (
    <div
      key={stampKey}
      className="animate-seal-stamp relative inline-flex flex-col items-center justify-center select-none shrink-0"
      aria-label="Official Gold Seal: 100% Unbothered. 0% Texted Back."
    >
      {/* Subtle dangling ribbons behind seal */}
      <svg
        width="160"
        height="160"
        viewBox="0 0 180 180"
        className="h-32 w-32 sm:h-36 sm:w-36 overflow-visible"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="goldFoil" cx="35%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#FFF0A6" />
            <stop offset="38%" stopColor="#E6B83A" />
            <stop offset="72%" stopColor="#C49017" />
            <stop offset="100%" stopColor="#8F6507" />
          </radialGradient>
          <radialGradient id="goldInner" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FBE588" />
            <stop offset="100%" stopColor="#B8860B" />
          </radialGradient>
        </defs>

        {/* Serrated gold outer seal */}
        <path
          d={scalloped}
          fill="url(#goldFoil)"
          stroke="#6E4D04"
          strokeWidth="2.5"
        />

        {/* Engraved concentric circles */}
        <circle cx="90" cy="90" r="65" fill="url(#goldInner)" stroke="#5E4003" strokeWidth="1.8" />
        <circle cx="90" cy="90" r="59" fill="none" stroke="#5E4003" strokeWidth="1" strokeDasharray="3 2.5" />

        {/* Tiny top & bottom stars */}
        <text
          x="90"
          y="47"
          textAnchor="middle"
          fill="#4A3202"
          fontSize="10"
          fontWeight="700"
          letterSpacing="1.6"
          fontFamily="Space Mono, ui-monospace, monospace"
        >
          ★ OFFICIAL ★
        </text>

        {/* Main seal quote */}
        <text
          x="90"
          y="78"
          textAnchor="middle"
          fill="#2D1E01"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="Playfair Display, Georgia, serif"
        >
          100% Unbothered.
        </text>
        <line x1="48" y1="88" x2="132" y2="88" stroke="#5E4003" strokeWidth="1" opacity="0.7" />
        <text
          x="90"
          y="107"
          textAnchor="middle"
          fill="#2D1E01"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="Playfair Display, Georgia, serif"
        >
          0% Texted Back.
        </text>

        {/* Bottom archive year */}
        <text
          x="90"
          y="134"
          textAnchor="middle"
          fill="#4A3202"
          fontSize="9"
          fontWeight="700"
          letterSpacing="1.4"
          fontFamily="Space Mono, ui-monospace, monospace"
        >
          EST. 2026
        </text>
      </svg>
    </div>
  );
}
