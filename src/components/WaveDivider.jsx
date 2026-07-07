export default function WaveDivider({ flip = false, className = '' }) {
  return (
    <div className={`w-full overflow-hidden leading-[0] ${flip ? 'rotate-180' : ''} ${className}`}>
      <svg viewBox="0 0 1440 90" className="w-full h-[60px] md:h-[90px]" preserveAspectRatio="none">
        <path
          d="M0,40 C240,90 480,0 720,30 C960,60 1200,20 1440,50 L1440,90 L0,90 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  )
}
