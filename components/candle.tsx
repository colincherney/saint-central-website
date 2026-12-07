/** The Saint Central candle, drawn after the app icon. `lit` adds the flicker and glow. */
export function Candle({ className = "", lit = false }: { className?: string; lit?: boolean }) {
  return (
    <svg className={`candle${lit ? " candle-lit" : ""} ${className}`} viewBox="0 0 40 96" aria-hidden="true">
      {lit && <circle className="candle-glow" cx="20" cy="25" r="15" />}
      <g className="candle-flame">
        <path d="M20 7c4.6 7 8 12.6 8 18.7a8 8 0 0 1-16 0C12 19.6 15.4 14 20 7Z" fill="#ea7419" />
        <path d="M20 14.5c3.1 4.8 5.1 8.4 5.1 12.2a5.1 5.1 0 0 1-10.2 0c0-3.8 2-7.4 5.1-12.2Z" fill="#f9a91c" />
        <path d="M20 20.5c1.7 2.6 2.7 4.5 2.7 6.5a2.7 2.7 0 0 1-5.4 0c0-2 1-3.9 2.7-6.5Z" fill="#fde9b5" />
      </g>
      <path d="M20 35c-.9 2.6-.9 5 0 8" stroke="#2c2017" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <rect x="8" y="43" width="24" height="49" rx="4" fill="#efe6d2" />
      <rect x="25.5" y="46" width="4" height="43" rx="2" fill="#d9ccb0" />
      <rect x="11" y="46" width="3.4" height="43" rx="1.7" fill="#f8f2e5" />
    </svg>
  );
}
