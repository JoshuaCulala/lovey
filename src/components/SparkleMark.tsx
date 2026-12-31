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

/**
 * Delicate symmetrical line-art floral motif with small tulip buds,
 * fine leafy stems, and a tiny centered heart for the Splash Screen header.
 */
export function FloralMotif({ className = 'w-40 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 68"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Fine curving stems radiating symmetrically from the bottom center */}
      <path
        d="M90 50C76 50 58 46 42 36C34 31 28 24 25 18"
        stroke="#6B92B8"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />
      <path
        d="M90 50C104 50 122 46 138 36C146 31 152 24 155 18"
        stroke="#6B92B8"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />

      {/* Delicate inner stems */}
      <path
        d="M90 48C82 40 72 30 62 24"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      <path
        d="M90 48C98 40 108 30 118 24"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />

      {/* Small fine leaves along the left stem */}
      <path
        d="M66 46C61 41 58 37 59 34C63 36 66 41 66 46Z"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill="#DCECFB"
        fillOpacity="0.55"
      />
      <path
        d="M52 41C45 43 40 42 38 39C42 37 47 38 52 41Z"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill="#DCECFB"
        fillOpacity="0.55"
      />
      <path
        d="M36 31C31 27 29 22 31 19C34 22 36 26 36 31Z"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill="#DCECFB"
        fillOpacity="0.45"
      />

      {/* Small fine leaves along the right stem */}
      <path
        d="M114 46C119 41 122 37 121 34C117 36 114 41 114 46Z"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill="#DCECFB"
        fillOpacity="0.55"
      />
      <path
        d="M128 41C135 43 140 42 142 39C138 37 133 38 128 41Z"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill="#DCECFB"
        fillOpacity="0.55"
      />
      <path
        d="M144 31C149 27 151 22 149 19C146 22 144 26 144 31Z"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill="#DCECFB"
        fillOpacity="0.45"
      />

      {/* Left delicate tulip bud */}
      <g transform="translate(22, 16) rotate(-36)">
        <path
          d="M0 3C-3.5 3 -5.2 0.8 -5.2 -2.2C-5.2 -3.8 -4.7 -5.1 -4.1 -5.8C-2.9 -5.3 -1.8 -4.4 -1.1 -3.3C-0.8 -4.6 -0.4 -5.7 0 -6.4C0.4 -5.7 0.8 -4.6 1.1 -3.3C1.8 -4.4 2.9 -5.3 4.1 -5.8C4.7 -5.1 5.2 -3.8 5.2 -2.2C5.2 0.8 3.5 3 0 3Z"
          stroke="#C77492"
          strokeWidth="1.15"
          strokeLinejoin="round"
          fill="#FADCE6"
          fillOpacity="0.7"
        />
      </g>

      {/* Right delicate tulip bud */}
      <g transform="translate(158, 16) rotate(36)">
        <path
          d="M0 3C-3.5 3 -5.2 0.8 -5.2 -2.2C-5.2 -3.8 -4.7 -5.1 -4.1 -5.8C-2.9 -5.3 -1.8 -4.4 -1.1 -3.3C-0.8 -4.6 -0.4 -5.7 0 -6.4C0.4 -5.7 0.8 -4.6 1.1 -3.3C1.8 -4.4 2.9 -5.3 4.1 -5.8C4.7 -5.1 5.2 -3.8 5.2 -2.2C5.2 0.8 3.5 3 0 3Z"
          stroke="#C77492"
          strokeWidth="1.15"
          strokeLinejoin="round"
          fill="#FADCE6"
          fillOpacity="0.7"
        />
      </g>

      {/* Small inner rosebuds / blossoms */}
      <circle
        cx="60"
        cy="22"
        r="3.2"
        stroke="#C77492"
        strokeWidth="1.1"
        fill="#FCEBF1"
      />
      <circle cx="60" cy="22" r="1" fill="#D98DA8" />
      <circle
        cx="120"
        cy="22"
        r="3.2"
        stroke="#C77492"
        strokeWidth="1.1"
        fill="#FCEBF1"
      />
      <circle cx="120" cy="22" r="1" fill="#D98DA8" />

      {/* Tiny accent buds */}
      <circle cx="48" cy="26" r="1.4" fill="#D98DA8" fillOpacity="0.7" />
      <circle cx="132" cy="26" r="1.4" fill="#D98DA8" fillOpacity="0.7" />

      {/* Tiny centered heart */}
      <path
        d="M90 36C90 36 83.2 31.4 83.2 26.8C83.2 24.4 85 22.8 87.2 22.8C88.5 22.8 89.5 23.5 90 24.5C90.5 23.5 91.5 22.8 92.8 22.8C95 22.8 96.8 24.4 96.8 26.8C96.8 31.4 90 36 90 36Z"
        stroke="#C77492"
        strokeWidth="1.25"
        strokeLinejoin="round"
        fill="#F7D4E0"
        fillOpacity="0.82"
      />
    </svg>
  );
}

/**
 * Two delicate branching leaf sprigs flanking a small centered heart
 * for the Splash Screen divider above "2027".
 */
export function BotanicalDivider({ className = 'w-48 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Left branching leaf sprig */}
      <path
        d="M94 16C74 16 50 16 20 15.5"
        stroke="#6B92B8"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />
      <path
        d="M78 16C73 11 69 9.5 66 9.5C68 12.5 72 15.2 78 16Z"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill="#DCECFB"
        fillOpacity="0.55"
      />
      <path
        d="M78 16C73 21 69 22.5 66 22.5C68 19.5 72 16.8 78 16Z"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill="#DCECFB"
        fillOpacity="0.55"
      />
      <path
        d="M54 15.8C49 11 45 9.8 42 10C44 12.8 48 15.2 54 15.8Z"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill="#DCECFB"
        fillOpacity="0.48"
      />
      <path
        d="M54 15.8C49 20.6 45 21.8 42 21.6C44 18.8 48 16.4 54 15.8Z"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill="#DCECFB"
        fillOpacity="0.48"
      />
      <path
        d="M29 15.6C24 12.6 19 13 15 15.5C19 18 24 18.6 29 15.6Z"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill="#DCECFB"
        fillOpacity="0.45"
      />
      <circle cx="88" cy="11.5" r="1.4" fill="#D98DA8" fillOpacity="0.72" />

      {/* Right branching leaf sprig (mirrored) */}
      <path
        d="M126 16C146 16 170 16 200 15.5"
        stroke="#6B92B8"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.82"
      />
      <path
        d="M142 16C147 11 151 9.5 154 9.5C152 12.5 148 15.2 142 16Z"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill="#DCECFB"
        fillOpacity="0.55"
      />
      <path
        d="M142 16C147 21 151 22.5 154 22.5C152 19.5 148 16.8 142 16Z"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill="#DCECFB"
        fillOpacity="0.55"
      />
      <path
        d="M166 15.8C171 11 175 9.8 178 10C176 12.8 172 15.2 166 15.8Z"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill="#DCECFB"
        fillOpacity="0.48"
      />
      <path
        d="M166 15.8C171 20.6 175 21.8 178 21.6C176 18.8 172 16.4 166 15.8Z"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill="#DCECFB"
        fillOpacity="0.48"
      />
      <path
        d="M191 15.6C196 12.6 201 13 205 15.5C201 18 196 18.6 191 15.6Z"
        stroke="#6B92B8"
        strokeWidth="1.05"
        strokeLinejoin="round"
        fill="#DCECFB"
        fillOpacity="0.45"
      />
      <circle cx="132" cy="11.5" r="1.4" fill="#D98DA8" fillOpacity="0.72" />

      {/* Centered delicate heart */}
      <path
        d="M110 22.5C110 22.5 103.5 18.2 103.5 13.7C103.5 11.4 105.2 9.8 107.3 9.8C108.6 9.8 109.5 10.5 110 11.4C110.5 10.5 111.4 9.8 112.7 9.8C114.8 9.8 116.5 11.4 116.5 13.7C116.5 18.2 110 22.5 110 22.5Z"
        stroke="#C77492"
        strokeWidth="1.25"
        strokeLinejoin="round"
        fill="#F7D4E0"
        fillOpacity="0.88"
      />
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
