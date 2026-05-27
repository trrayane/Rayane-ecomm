export function Logo() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M7 17 L7 8 L12 8 C14 8 15 9.2 15 11 C15 13 14 14 12 14 L9 14 L14 17"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="17.5" cy="6.5" r="1.2" fill="var(--accent)" />
    </svg>
  );
}
