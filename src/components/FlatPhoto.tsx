// Placeholder illustration until real flat photos are uploaded to Supabase Storage.
// `hue` picks a palette from the brand colours; `variant` changes the scene so a gallery has variety.

const PALETTES = [
  ["#E3E8E1", "#899681", "#263D32"],
  ["#F1E6D3", "#C6B9A5", "#382C25"],
  ["#EFE5D5", "#B08D57", "#263D32"],
  ["#E5E9E1", "#263D32", "#B08D57"],
];

export function FlatPhoto({ hue = 0, variant = 0, label }: { hue?: number; variant?: number; label: string }) {
  const [bg, mid, dark] = PALETTES[hue % PALETTES.length];
  return (
    <div className="lm-photo">
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
        <rect width="400" height="260" fill={bg} />
        {variant % 3 === 0 && (
          <g>
            {/* Stupa on the skyline */}
            <path d="M0 200 Q100 170 200 185 T400 175 V260 H0Z" fill={mid} opacity=".55" />
            <ellipse cx="290" cy="150" rx="48" ry="22" fill="#FBF8F1" />
            <rect x="280" y="104" width="20" height="30" fill={dark === "#263D32" ? "#B08D57" : dark} />
            <path d="M290 60 L300 104 H280Z" fill="#B08D57" />
            <rect x="60" y="120" width="130" height="110" fill="#FBF8F1" stroke={dark} strokeWidth="2" />
            <path d="M50 124 L125 80 L200 124Z" fill={dark} />
            <rect x="80" y="145" width="30" height="30" fill={mid} />
            <rect x="140" y="145" width="30" height="30" fill={mid} />
            <rect x="110" y="190" width="30" height="40" fill={dark} />
          </g>
        )}
        {variant % 3 === 1 && (
          <g>
            {/* Bedroom */}
            <rect x="0" y="190" width="400" height="70" fill={mid} opacity=".5" />
            <rect x="90" y="140" width="220" height="70" rx="8" fill="#FBF8F1" stroke={dark} strokeWidth="2" />
            <rect x="90" y="110" width="220" height="40" rx="8" fill={dark} />
            <rect x="110" y="150" width="70" height="26" rx="6" fill={mid} />
            <rect x="220" y="150" width="70" height="26" rx="6" fill={mid} />
            <rect x="320" y="60" width="50" height="70" fill="#FBF8F1" stroke={dark} strokeWidth="2" />
          </g>
        )}
        {variant % 3 === 2 && (
          <g>
            {/* Kitchen and living */}
            <rect x="0" y="200" width="400" height="60" fill={mid} opacity=".5" />
            <rect x="40" y="130" width="180" height="70" fill="#FBF8F1" stroke={dark} strokeWidth="2" />
            <rect x="40" y="60" width="180" height="40" fill={dark} opacity=".85" />
            <circle cx="300" cy="170" r="30" fill="#FBF8F1" stroke={dark} strokeWidth="2" />
            <rect x="270" y="200" width="60" height="8" fill={dark} />
            <rect x="260" y="40" width="90" height="60" fill="#FBF8F1" stroke={dark} strokeWidth="2" />
          </g>
        )}
      </svg>
    </div>
  );
}
