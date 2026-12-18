export default function RouteMap() {
  return (
    <svg
      viewBox="0 0 640 440"
      role="img"
      aria-label="Схема пути от метро Китай-город по Маросейке и Покровке. Открыть карту."
    >
      <g
        fill="none"
        stroke="#faf9f6"
        strokeWidth="14"
        transform="rotate(-18 320 220)"
      >
        <path d="M-50 24H700M-50 117H377V24M451 105H700M-50 353H170V435H460M-50 560H490M365 341H730M90 -118V267M246 -18V353M492 -18V550M315 267V600M416 267V435M574 267V540M563 -50V100M18 84V440M126 265V353" />
        <path strokeWidth="28" d="M-72 265H730M175 -20V265M616 -160V580" />
        <path stroke="#d7d6cf" strokeWidth="48" d="M616 -160V580" />
        <path strokeWidth="12" d="M586 -160V580M646 -160V580" />
        <path
          d="M47 265H508V221"
          stroke="#f65c24"
          strokeDasharray="1 17"
          strokeLinecap="round"
          strokeWidth="9"
        />
      </g>
      <g fill="#191919" fontSize="22" fontWeight="750">
        <text x="88" y="376">
          Китай-город
        </text>
        <text transform="translate(137 302) rotate(-18)" fill="#64635c">
          Маросейка
        </text>
        <text transform="translate(339 236) rotate(-18)" fill="#64635c">
          Покровка
        </text>
        <text
          transform="translate(550 104) rotate(72)"
          fill="#64635c"
          fontSize="18"
        >
          Чистопрудный бульвар
        </text>
        <circle cx="74" cy="347" r="23" />
        <text x="74" y="355" textAnchor="middle" fill="#faf9f6">
          М
        </text>
        <rect x="348" y="61" width="172" height="56" rx="28" />
        <text x="434" y="97" textAnchor="middle" fill="#faf9f6" fontSize="26">
          Полдень
        </text>
        <path d="M428 114h14l-2 12z" />
        <image href="assets/sun.svg" x="416" y="130" width="48" height="48" />
      </g>
    </svg>
  );
}
