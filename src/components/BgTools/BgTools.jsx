import styles from './BgTools.module.css'

/**
 * Background decorative SVG silhouettes of wrap/print tools.
 * variant: 'light' (ink on cream) | 'dark' (white on ink)
 * seed: number 0–3 to shift which tools appear more prominently
 */
export default function BgTools({ variant = 'light', seed = 0 }) {
  return (
    <svg
      className={`${styles.bg} ${styles[variant]}`}
      viewBox={`${seed * 180} ${seed * 60} 1400 1000`}
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* ── SQUEEGEE (T-shape) — large, bottom-left ── */}
      <g transform="translate(60, 720) rotate(-16)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="0" y="48" width="320" height="22" rx="4"/>
        <rect x="133" y="20" width="54" height="32" rx="5"/>
        <rect x="147" y="0" width="26" height="48" rx="7"/>
        <line x1="12" y1="48" x2="12" y2="70"/>
        <line x1="308" y1="48" x2="308" y2="70"/>
      </g>

      {/* ── HEAT GUN — top-right ── */}
      <g transform="translate(980, 48) rotate(10)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="10" y="18" width="175" height="68" rx="14"/>
        <rect x="178" y="32" width="95" height="38" rx="6"/>
        <rect x="58" y="82" width="50" height="105" rx="9"/>
        <line x1="62" y1="28" x2="62" y2="82"/>
        <line x1="88" y1="28" x2="88" y2="82"/>
        <line x1="114" y1="28" x2="114" y2="82"/>
        <ellipse cx="268" cy="51" rx="7" ry="15"/>
        <line x1="35" y1="50" x2="55" y2="50" opacity="0.5"/>
      </g>

      {/* ── UTILITY KNIFE — lower-center ── */}
      <g transform="translate(495, 795) rotate(-24)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="0" y="8" width="195" height="32" rx="5"/>
        <polygon points="192,8 258,0 258,48 192,40"/>
        <rect x="154" y="4" width="10" height="40" rx="3"/>
        <line x1="28" y1="10" x2="28" y2="38"/>
        <line x1="55" y1="10" x2="55" y2="38"/>
        <line x1="82" y1="10" x2="82" y2="38"/>
        <line x1="109" y1="10" x2="109" y2="38"/>
      </g>

      {/* ── VINYL ROLL — bottom-right ── */}
      <g transform="translate(1110, 580)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <line x1="0" y1="55" x2="0" y2="255"/>
        <line x1="115" y1="55" x2="115" y2="255"/>
        <ellipse cx="58" cy="55" rx="58" ry="23"/>
        <ellipse cx="58" cy="255" rx="58" ry="23"/>
        <ellipse cx="58" cy="55" rx="19" ry="8"/>
        <ellipse cx="58" cy="255" rx="19" ry="8"/>
        <line x1="39" y1="55" x2="39" y2="255"/>
        <line x1="77" y1="55" x2="77" y2="255"/>
        <ellipse cx="58" cy="155" rx="58" ry="10" opacity="0.45"/>
      </g>

      {/* ── SPRAY BOTTLE — top-left ── */}
      <g transform="translate(25, 55)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="18" y="120" width="88" height="178" rx="13"/>
        <path d="M18 120 Q15 75 48 70 L72 70 Q102 75 106 120"/>
        <rect x="40" y="36" width="42" height="40" rx="5"/>
        <rect x="28" y="18" width="66" height="24" rx="6"/>
        <path d="M94 28 Q144 36 140 74 L106 74"/>
        <line x1="94" y1="22" x2="148" y2="16"/>
        <ellipse cx="62" cy="210" rx="24" ry="24"/>
      </g>

      {/* ── SQUEEGEE CARD / PPF TOOL — upper-center ── */}
      <g transform="translate(580, 95) rotate(14)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="0" y="0" width="150" height="82" rx="8"/>
        <line x1="22" y1="10" x2="22" y2="72"/>
        <line x1="46" y1="10" x2="46" y2="72"/>
        <line x1="70" y1="10" x2="70" y2="72"/>
        <line x1="94" y1="10" x2="94" y2="72"/>
        <line x1="118" y1="10" x2="118" y2="72"/>
        <rect x="10" y="30" width="130" height="22" rx="3" opacity="0.4"/>
      </g>

      {/* ── TAPE MEASURE — mid-right ── */}
      <g transform="translate(1230, 300) rotate(-6)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="0" y="0" width="95" height="95" rx="13"/>
        <rect x="12" y="12" width="71" height="71" rx="9"/>
        <circle cx="47" cy="47" r="16"/>
        <circle cx="47" cy="47" r="6"/>
        <line x1="47" y1="0" x2="47" y2="12"/>
        <line x1="0" y1="47" x2="12" y2="47"/>
        <line x1="83" y1="47" x2="95" y2="47"/>
        <line x1="47" y1="83" x2="47" y2="95"/>
        <path d="M95 28 Q122 28 128 58 L128 82 Q128 104 105 108 L0 108" strokeDasharray="5 3"/>
      </g>

      {/* ── SCISSORS — mid-left ── */}
      <g transform="translate(155, 380) rotate(30)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="22" cy="22" r="18"/>
        <circle cx="22" cy="22" r="7"/>
        <circle cx="62" cy="22" r="18"/>
        <circle cx="62" cy="22" r="7"/>
        <line x1="34" y1="32" x2="130" y2="90"/>
        <line x1="50" y1="32" x2="130" y2="60"/>
        <line x1="34" y1="12" x2="130" y2="60" opacity="0.5"/>
      </g>

      {/* ── RULER / STRAIGHT EDGE — bottom-center ── */}
      <g transform="translate(320, 870) rotate(5)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="0" y="0" width="480" height="32" rx="4"/>
        {[...Array(24)].map((_, i) => (
          <line
            key={i}
            x1={20 + i * 19}
            y1="0"
            x2={20 + i * 19}
            y2={i % 4 === 0 ? 20 : i % 2 === 0 ? 14 : 9}
          />
        ))}
      </g>

      {/* ── SECOND VINYL ROLL (smaller) — top-right corner ── */}
      <g transform="translate(1280, 65) rotate(-8)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="0" y1="35" x2="0" y2="165"/>
        <line x1="72" y1="35" x2="72" y2="165"/>
        <ellipse cx="36" cy="35" rx="36" ry="14"/>
        <ellipse cx="36" cy="165" rx="36" ry="14"/>
        <ellipse cx="36" cy="35" rx="12" ry="5"/>
        <ellipse cx="36" cy="165" rx="12" ry="5"/>
        <line x1="24" y1="35" x2="24" y2="165"/>
        <line x1="48" y1="35" x2="48" y2="165"/>
      </g>

      {/* ── HEAT GUN SMALL — bottom-right area ── */}
      <g transform="translate(820, 810) rotate(12)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="14" width="120" height="48" rx="10"/>
        <rect x="122" y="24" width="64" height="26" rx="5"/>
        <rect x="40" y="58" width="36" height="72" rx="7"/>
        <line x1="44" y1="22" x2="44" y2="58"/>
        <line x1="64" y1="22" x2="64" y2="58"/>
        <line x1="84" y1="22" x2="84" y2="58"/>
      </g>

      {/* ── SQUEEGEE HANDLE ONLY — upper-left area ── */}
      <g transform="translate(230, 120) rotate(-8)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="0" y="38" width="210" height="16" rx="3"/>
        <rect x="88" y="16" width="34" height="26" rx="4"/>
        <rect x="98" y="0" width="14" height="34" rx="5"/>
      </g>
    </svg>
  )
}
