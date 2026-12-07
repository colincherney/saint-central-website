type GlyphName = "arrow-up-right" | "arrow-down" | "arrow-up" | "star" | "check" | "heart" | "lock";

/** The site's interface glyphs: one 24px grid, one 1.6 stroke. The star is the four-point sparkle from the app. */
export function Glyph({ name, className }: { name: GlyphName; className?: string }) {
  if (name === "star") {
    return (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.5c.75 5.6 3.9 8.75 9.5 9.5-5.6.75-8.75 3.9-9.5 9.5-.75-5.6-3.9-8.75-9.5-9.5 5.6-.75 8.75-3.9 9.5-9.5Z" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "arrow-up-right" && <path d="M7 17 17 7M8.5 7H17v8.5" />}
      {name === "arrow-down" && <path d="M12 4.5v15M6 13.5l6 6 6-6" />}
      {name === "arrow-up" && <path d="M12 19.5v-15M6 10.5l6-6 6 6" />}
      {name === "check" && <path d="m5 12.5 4.5 4.5L19 7.5" />}
      {name === "heart" && <path d="M20.2 5.6a5 5 0 0 0-7.1 0L12 6.7l-1.1-1.1a5 5 0 0 0-7.1 7.1L12 20.5l8.2-7.8a5 5 0 0 0 0-7.1Z" />}
      {name === "lock" && <><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" /></>}
    </svg>
  );
}
