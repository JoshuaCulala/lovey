export function SparkleBurst({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Main 4-point pastel starburst */}
      <path
        d="M32 4C34.2 21 43 29.8 60 32C43 34.2 34.2 43 32 60C29.8 43 21 34.2 4 32C21 29.8 29.8 21 32 4Z"
        fill="#D98DA8"
      />
      {/* Tiny accent sparkles */}
      <circle cx="14" cy="14" r="2.6" fill="#7FB1DC" />
      <circle cx="50" cy="49" r="2.2" fill="#7FB1DC" />
    </svg>
  );
}

export function VintageFlourish({ className = 'w-44 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 14H86"
        stroke="#7FB1DC"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      <path
        d="M134 14H208"
        stroke="#7FB1DC"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      <path
        d="M110 4C112 10 116 12 122 14C116 16 112 18 110 24C108 18 104 16 98 14C104 12 108 10 110 4Z"
        fill="#D98DA8"
      />
      <circle cx="88" cy="14" r="2.3" fill="#E6AFC3" />
      <circle cx="132" cy="14" r="2.3" fill="#E6AFC3" />
    </svg>
  );
}
