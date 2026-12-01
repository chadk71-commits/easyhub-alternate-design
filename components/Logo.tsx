// EasyHub mark: rounded square with three lines and a gold arrow, drawn as SVG.
export default function Logo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="15" fill="#006AA6" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6">
        <path stroke="#fff" d="M15 17h28M15 32h8M15 47h28" />
        <path stroke="#FFC20E" d="M31 32h19M42 24l9 8-9 8" />
      </g>
    </svg>
  );
}
