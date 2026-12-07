/**
 * The gilded opening "A" of the headline, in the manner of a Book of Hours initial:
 * a raised-gold letter on a star-diapered lapis ground, with a candle flame burning at its apex.
 * Decorative: the heading carries the letter as real text for assistive tech.
 */
export function IlluminatedInitial() {
  return (
    <svg className="initial" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id="initial-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbe7b1" />
          <stop offset=".45" stopColor="#e9bd73" />
          <stop offset="1" stopColor="#b2843f" />
        </linearGradient>
        <linearGradient id="initial-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff8e6" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff8e6" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff8e6" stopOpacity="0" />
        </linearGradient>
        <pattern id="initial-diaper" width="20" height="20" patternUnits="userSpaceOnUse" x="10" y="10">
          <path d="M10 6.2c.3 2.3 1.5 3.5 3.8 3.8-2.3.3-3.5 1.5-3.8 3.8-.3-2.3-1.5-3.5-3.8-3.8 2.3-.3 3.5-1.5 3.8-3.8Z" fill="#e9bd73" fillOpacity=".34" />
          <circle cx="0" cy="0" r=".9" fill="#e9bd73" fillOpacity=".4" />
          <circle cx="20" cy="0" r=".9" fill="#e9bd73" fillOpacity=".4" />
          <circle cx="0" cy="20" r=".9" fill="#e9bd73" fillOpacity=".4" />
          <circle cx="20" cy="20" r=".9" fill="#e9bd73" fillOpacity=".4" />
        </pattern>
        <clipPath id="initial-letter">
          <text x="101" y="174" textAnchor="middle" fontSize="178" fontWeight="800" style={{ fontFamily: "var(--font-display), Georgia, serif" }}>A</text>
        </clipPath>
        <radialGradient id="initial-glow">
          <stop offset="0" stopColor="#f9a91c" stopOpacity=".55" />
          <stop offset="1" stopColor="#f9a91c" stopOpacity="0" />
        </radialGradient>
      </defs>


      <rect x="2" y="2" width="196" height="196" rx="3" fill="none" stroke="url(#initial-gold)" strokeWidth="3" />
      <rect x="10" y="10" width="180" height="180" fill="#1a2142" />
      <rect x="10" y="10" width="180" height="180" fill="url(#initial-diaper)" />
      <rect x="10" y="10" width="180" height="180" fill="none" stroke="#e9bd73" strokeOpacity=".55" strokeWidth=".8" />
      <g fill="url(#initial-gold)">
        <circle cx="6" cy="6" r="2.6" /><circle cx="194" cy="6" r="2.6" /><circle cx="6" cy="194" r="2.6" /><circle cx="194" cy="194" r="2.6" />
      </g>

      <circle className="initial-glow" cx="101" cy="40" r="34" fill="url(#initial-glow)" />
      <text x="101" y="174" textAnchor="middle" fontSize="178" fontWeight="800" fill="url(#initial-gold)" stroke="#7d5a29" strokeWidth="1" paintOrder="stroke" style={{ fontFamily: "var(--font-display), Georgia, serif" }}>A</text>
      <g clipPath="url(#initial-letter)">
        <rect className="initial-sheen" x="-60" y="0" width="60" height="200" fill="url(#initial-sheen)" />
      </g>

      <path d="M101 52c-.8 2.2-.8 4.2 0 6" stroke="#2c2017" strokeWidth="1.7" strokeLinecap="round" fill="none" />
      <g className="initial-flame">
        <path d="M101 20c4.6 7 8 12.6 8 18.7a8 8 0 0 1-16 0c0-6.1 3.4-11.7 8-18.7Z" fill="#ea7419" />
        <path d="M101 27.5c3.1 4.8 5.1 8.4 5.1 12.2a5.1 5.1 0 0 1-10.2 0c0-3.8 2-7.4 5.1-12.2Z" fill="#f9a91c" />
        <path d="M101 33.5c1.7 2.6 2.7 4.5 2.7 6.5a2.7 2.7 0 0 1-5.4 0c0-2 1-3.9 2.7-6.5Z" fill="#fde9b5" />
      </g>
    </svg>
  );
}
