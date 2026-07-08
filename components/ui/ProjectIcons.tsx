type IconProps = { className?: string };

export function WeatherIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 200 140" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="70" cy="55" r="26" stroke="#e3b341" strokeWidth="2" />
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const x1 = 70 + Math.cos(angle) * 34;
        const y1 = 55 + Math.sin(angle) * 34;
        const x2 = 70 + Math.cos(angle) * 42;
        const y2 = 55 + Math.sin(angle) * 42;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e3b341" strokeWidth="2" strokeLinecap="round" />;
      })}
      <path
        d="M60 95h70a20 20 0 0 0 2-40 28 28 0 0 0-53-9 22 22 0 0 0-19 49z"
        stroke="#58a6ff"
        strokeWidth="2.5"
        fill="#161b22"
      />
      <line x1="85" y1="112" x2="80" y2="124" stroke="#58a6ff" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="105" y1="112" x2="100" y2="126" stroke="#58a6ff" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="125" y1="112" x2="120" y2="124" stroke="#58a6ff" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function VoiceIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 200 140" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="86" y="30" width="28" height="56" rx="14" stroke="#bc8cff" strokeWidth="2.5" />
      <path d="M68 70a32 32 0 0 0 64 0" stroke="#bc8cff" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="100" y1="102" x2="100" y2="116" stroke="#bc8cff" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="80" y1="116" x2="120" y2="116" stroke="#bc8cff" strokeWidth="2.5" strokeLinecap="round" />
      {[16, 28, 40, 52].map((h, i) => (
        <rect key={i} x={30 + i * 12} y={70 - h / 2} width="5" height={h} rx="2.5" fill="#58a6ff" opacity={0.8 - i * 0.15} />
      ))}
      {[16, 28, 40, 52].map((h, i) => (
        <rect key={`r-${i}`} x={148 + i * 12} y={70 - h / 2} width="5" height={h} rx="2.5" fill="#58a6ff" opacity={0.8 - i * 0.15} />
      ))}
    </svg>
  );
}

export function LeetcodeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 200 140" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="40" y1="100" x2="160" y2="100" stroke="#21262d" strokeWidth="2" />
      <rect x="52" y="60" width="20" height="40" rx="3" fill="#3fb950" opacity="0.85" />
      <rect x="90" y="40" width="20" height="60" rx="3" fill="#e3b341" opacity="0.9" />
      <rect x="128" y="20" width="20" height="80" rx="3" fill="#f0836c" opacity="0.9" />
      <circle cx="62" cy="52" r="3" fill="#3fb950" />
      <circle cx="100" cy="32" r="3" fill="#e3b341" />
      <circle cx="138" cy="12" r="3" fill="#f0836c" />
    </svg>
  );
}

export function HotelIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 200 140" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="56" y="30" width="88" height="80" rx="2" stroke="#58a6ff" strokeWidth="2.5" />
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={70 + col * 24}
            y={44 + row * 20}
            width="12"
            height="12"
            fill={row === 1 && col === 1 ? '#e3b341' : '#21262d'}
          />
        ))
      )}
      <line x1="30" y1="110" x2="170" y2="110" stroke="#21262d" strokeWidth="2.5" />
    </svg>
  );
}

export function TicTacToeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 200 140" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="80" y1="25" x2="80" y2="115" stroke="#21262d" strokeWidth="2.5" />
      <line x1="120" y1="25" x2="120" y2="115" stroke="#21262d" strokeWidth="2.5" />
      <line x1="45" y1="55" x2="155" y2="55" stroke="#21262d" strokeWidth="2.5" />
      <line x1="45" y1="85" x2="155" y2="85" stroke="#21262d" strokeWidth="2.5" />
      {/* X */}
      <line x1="52" y1="32" x2="72" y2="48" stroke="#f0836c" strokeWidth="3" strokeLinecap="round" />
      <line x1="72" y1="32" x2="52" y2="48" stroke="#f0836c" strokeWidth="3" strokeLinecap="round" />
      {/* O */}
      <circle cx="100" cy="70" r="12" stroke="#58a6ff" strokeWidth="3" />
      {/* X */}
      <line x1="128" y1="92" x2="148" y2="108" stroke="#f0836c" strokeWidth="3" strokeLinecap="round" />
      <line x1="148" y1="92" x2="128" y2="108" stroke="#f0836c" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export const projectIconMap = {
  weather: WeatherIcon,
  voice: VoiceIcon,
  leetcode: LeetcodeIcon,
  hotel: HotelIcon,
  tictactoe: TicTacToeIcon,
} as const;
