/** HeliOS eclipse mark. Replace the SVG with your own logo when ready. */
export function HeliosLogo() {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <defs>
        <linearGradient id="helios-ring" x1="4" y1="18" x2="32" y2="18" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffa318" /><stop offset=".52" stopColor="#ffe19b" /><stop offset="1" stopColor="#19c8f5" />
        </linearGradient>
      </defs>
      <circle cx="18" cy="18" r="14.5" fill="#02040c" stroke="url(#helios-ring)" strokeWidth="3" />
    </svg>
  );
}
