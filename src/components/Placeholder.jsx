// Fotoğraf yerine kullanılan, koddan üretilmiş minimalist geometrik yer tutucu.
// variant sayısına göre farklı bir kompozisyon seçilir (sayı taşarsa başa döner).
// Renkler tailwind.config.js'deki tasarım token'larından gelir.
const compositions = [
  {
    bg: 'bg-[#EAF6FE]',
    shapes: [
      <circle key="a" cx="62" cy="42" r="26" className="fill-primary" />,
      <circle key="b" cx="30" cy="74" r="10" className="fill-accent-purple" />,
      <rect key="c" x="0" y="86" width="100" height="14" className="fill-text-dark" />,
    ],
  },
  {
    bg: 'bg-[#F1EDFE]',
    shapes: [
      <path key="a" d="M0 100 A50 50 0 0 1 100 100 Z" className="fill-accent-purple" />,
      <circle key="b" cx="74" cy="24" r="9" className="fill-star" />,
      <rect key="c" x="14" y="22" width="26" height="26" className="fill-white" />,
    ],
  },
  {
    bg: 'bg-[#E8F5F1]',
    shapes: [
      <polygon key="a" points="50,14 92,86 8,86" className="fill-success" />,
      <circle key="b" cx="50" cy="60" r="12" className="fill-white" />,
      <circle key="c" cx="82" cy="20" r="6" className="fill-alert" />,
    ],
  },
  {
    bg: 'bg-[#FDF0E8]',
    shapes: [
      <rect key="a" x="18" y="18" width="64" height="64" rx="32" className="fill-alert" />,
      <rect key="b" x="18" y="50" width="64" height="32" className="fill-text-dark" />,
      <circle key="c" cx="50" cy="34" r="8" className="fill-white" />,
    ],
  },
  {
    bg: 'bg-[#FAFAFA]',
    shapes: [
      <circle key="a" cx="36" cy="50" r="28" className="fill-primary" />,
      <circle key="b" cx="64" cy="50" r="28" className="fill-accent-purple opacity-70" />,
      <rect key="c" x="0" y="92" width="100" height="8" className="fill-star" />,
    ],
  },
]

function Placeholder({ variant = 0, label, className = '' }) {
  const composition = compositions[Math.abs(variant) % compositions.length]

  return (
    <div className={`flex overflow-hidden ${composition.bg} ${className}`}>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        className="w-full h-full"
      >
        {composition.shapes}
      </svg>
    </div>
  )
}

export default Placeholder
