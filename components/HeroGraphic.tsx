/* Decorative hero graphic: a protective perimeter with an advanced route
   running between checkpoints. Pure inline SVG, no image request. */
export default function HeroGraphic() {
  return (
    <div className="hero__art" aria-hidden="true">
      <svg viewBox="0 0 420 420" role="presentation" focusable="false">
        <defs>
          <radialGradient id="hg-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#3f8f84" stopOpacity="0.55" />
            <stop offset="1" stopColor="#3f8f84" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="210" cy="210" r="200" fill="url(#hg-glow)" />
        <g fill="none" stroke="#9fc7c0" strokeOpacity="0.35">
          <circle cx="210" cy="210" r="180" strokeDasharray="2 8" />
          <circle cx="210" cy="210" r="132" />
          <circle cx="210" cy="210" r="84" strokeDasharray="6 6" />
          <path d="M210 20v380M20 210h380" strokeOpacity="0.2" />
        </g>
        <path
          className="hero__route"
          d="M70 300 C 120 250, 150 300, 190 250 S 260 150, 300 170 S 350 110, 352 92"
          fill="none"
          stroke="#e8a77d"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="8 7"
        />
        <g fill="#0a2b28" stroke="#e8a77d" strokeWidth="3">
          <circle cx="70" cy="300" r="7" />
          <circle cx="190" cy="250" r="7" />
          <circle cx="300" cy="170" r="7" />
        </g>
        <g transform="translate(210 210)">
          <path
            d="M0-58 46-40v34c0 30-20 52-46 60-26-8-46-30-46-60v-34Z"
            fill="#ffffff"
            fillOpacity="0.08"
            stroke="#ffffff"
            strokeWidth="2.5"
          />
          <path d="M-18 0l12 12 24-24" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform="translate(352 92)">
          <circle r="16" fill="#e8a77d" fillOpacity="0.25" className="hero__ping" />
          <circle r="8" fill="#e8a77d" />
        </g>
      </svg>
    </div>
  )
}
