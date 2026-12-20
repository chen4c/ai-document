export type IconName =
  | 'arrow'
  | 'bell'
  | 'bold'
  | 'check'
  | 'chevron'
  | 'clock'
  | 'comment'
  | 'file'
  | 'italic'
  | 'list'
  | 'more'
  | 'redo'
  | 'search'
  | 'share'
  | 'undo'

export function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, string> = {
    arrow: 'M5 12h14M13 6l6 6-6 6',
    bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4',
    bold: 'M6 4h7a4 4 0 0 1 0 8H6zm0 8h8a4 4 0 0 1 0 8H6z',
    check: 'm5 12 4 4L19 6',
    chevron: 'm9 18 6-6-6-6',
    clock: 'M12 8v4l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
    comment: 'M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z',
    file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm0 0v6h6M8 13h8m-8 4h8',
    italic: 'M19 4h-9m4 16H5m10-16L9 20',
    list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
    more: 'M5 12h.01M12 12h.01M19 12h.01',
    redo: 'M3 7v6h6m12 4v-6h-6m6 0a9 9 0 0 0-15-3L3 13m18-2-3 5a9 9 0 0 1-15 0',
    search: 'm20 20-4.5-4.5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z',
    share: 'M12 16V4m-5 5 5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5',
    undo: 'M3 7v6h6m12 4v-6h-6m-6 4a9 9 0 0 0 15 3l3-6M3 11l3-5a9 9 0 0 1 15 0',
  }

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
