/* Small original line-icon set (24px grid, stroke = currentColor). */
const PATHS: Record<string, string> = {
  'executive-protection': 'M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z M9 12l2 2 4-4',
  'tour-security': 'M5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z M19 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z M7 17h6a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h6',
  'event-security': 'M3 20h18 M5 20V10l7-5 7 5v10 M9 20v-5h6v5 M12 5V2',
  residential: 'M3 11 12 4l9 7 M5 10v10h14V10 M10 20v-6h4v6',
  dignitary: 'M5 21V4 M5 4h11l-2 4 2 4H5',
  'high-risk': 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M3 12h18 M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z',
}

export default function Icon({ name, size = 24 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[name] ?? PATHS['executive-protection']} />
    </svg>
  )
}
