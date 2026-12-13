import React, { useId } from 'react';

interface EarthSphereLogoProps {
  size?: 'sm' | 'md';
}

export const EarthSphereLogo: React.FC<EarthSphereLogoProps> = ({ size = 'md' }) => {
  const isSmall = size === 'sm';
  const uid = useId().replace(/:/g, '');
  const gradId = `earth-leaf-grad-${uid}`;
  const clipId = `earth-globe-clip-${uid}`;

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${
        isSmall ? 'w-7 h-7' : 'w-24 h-24 sm:w-28 sm:h-28'
      }`}
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full drop-shadow-[0_0_16px_rgba(132,204,22,0.35)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="20%" y1="90%" x2="85%" y2="15%">
            <stop offset="0%" stopColor="#a3e635" />
            <stop offset="50%" stopColor="#65a30d" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>

          <clipPath id={clipId}>
            <circle cx="106" cy="96" r="68" />
          </clipPath>
        </defs>

        {/* Subtle dark sphere backdrop so green continents pop cleanly */}
        <circle
          cx="106"
          cy="96"
          r="69"
          fill="#061214"
          fillOpacity="0.65"
        />

        {/* Sweeping cradling crescent hand arc wrapping from top-left around the bottom */}
        <path
          d="M 88 22
             C 42 29, 14 68, 17 112
             C 20 156, 56 184, 101 182
             C 124 181, 142 174, 152 165
             C 155 162, 154 157, 148 157
             C 134 157, 114 166, 95 166
             C 88 166, 84 162, 89 160
             C 96 157, 106 155, 110 151
             C 113 148, 111 144, 104 144
             C 86 144, 62 150, 44 134
             C 27 118, 25 89, 34 67
             C 44 43, 66 28, 89 24
             C 91 23, 90 22, 88 22 Z"
          fill={`url(#${gradId})`}
        />

        {/* Continents clipped to globe sphere */}
        <g clipPath={`url(#${clipId})`} fill={`url(#${gradId})`}>
          {/* North America & Central America (Left side) */}
          <path d="M 30 50 L 56 38 L 76 34 L 78 46 L 68 54 L 74 62 L 64 70 L 72 78 L 62 84 L 68 92 L 58 98 L 49 102 L 48 112 L 55 117 L 52 122 L 60 129 L 70 135 L 78 142 L 66 141 L 56 134 L 46 125 L 36 106 L 30 78 Z" />
          {/* Caribbean islands */}
          <path d="M 55 112 C 62 110, 68 112, 72 116 C 66 117, 60 115, 55 112 Z" />

          {/* Arctic islands & Greenland (Top center) */}
          <path d="M 79 34 L 93 29 L 97 38 L 93 52 L 88 62 L 80 56 L 77 45 Z" />
          <path d="M 60 32 L 73 28 L 75 34 L 64 38 Z" />
          <circle cx="101" cy="46" r="3.4" />

          {/* British Isles */}
          <path d="M 114 48 L 120 46 L 121 56 L 114 57 Z" />
          <path d="M 109 51 L 113 51 L 112 56 L 109 55 Z" />

          {/* Europe & Scandinavia (Upper right) */}
          <path d="M 122 28 L 144 33 L 166 50 L 175 72 L 164 76 L 154 70 L 146 74 L 138 72 L 134 78 L 126 78 L 118 76 L 115 70 L 123 64 L 118 59 L 127 56 L 133 48 L 126 44 L 120 38 Z" />

          {/* Mediterranean cutouts simulated with dark water */}
          <path
            d="M 127 72 L 136 71 L 142 75 L 134 77 Z"
            fill="#061214"
            fillOpacity="0.85"
          />
          <path
            d="M 145 68 L 156 67 L 158 72 L 147 73 Z"
            fill="#061214"
            fillOpacity="0.85"
          />

          {/* Africa & Arabian Peninsula (Lower right) */}
          <path d="M 120 80 L 136 80 L 152 84 L 164 81 L 176 92 L 176 112 L 165 128 L 156 144 L 147 156 L 140 156 L 140 142 L 136 128 L 126 118 L 114 114 L 110 100 L 114 88 Z" />
          {/* Madagascar */}
          <path d="M 164 134 L 168 131 L 167 143 L 162 144 Z" />
        </g>
      </svg>
    </div>
  );
};
