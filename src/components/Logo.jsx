export default function Logo() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <defs><linearGradient id="wf-logo-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFB020" /><stop offset=".5" stopColor="#FF5A6E" /><stop offset="1" stopColor="#8A5CFF" /></linearGradient></defs>
      <path d="M5 11V5h6M21 5h6v6M27 21v6h-6M11 27H5v-6" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M9 22l5-8 3 4 2-3 4 7z" fill="url(#wf-logo-grad)" />
    </svg>
  )
}
