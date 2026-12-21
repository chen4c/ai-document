export type IconName =
  | 'arrow'
  | 'align-center'
  | 'align-justify'
  | 'align-left'
  | 'align-right'
  | 'bell'
  | 'bold'
  | 'check'
  | 'chevron'
  | 'clear-format'
  | 'clock'
  | 'comment'
  | 'file'
  | 'highlight'
  | 'horizontal-rule'
  | 'italic'
  | 'link'
  | 'list'
  | 'menu'
  | 'more'
  | 'ordered-list'
  | 'quote'
  | 'redo'
  | 'search'
  | 'share'
  | 'sparkles'
  | 'strike'
  | 'subscript'
  | 'superscript'
  | 'undo'
  | 'underline'

export function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, string> = {
    arrow: 'M5 12h14M13 6l6 6-6 6',
    'align-center': 'M4 6h16M7 10h10M4 14h16M7 18h10',
    'align-justify': 'M4 6h16M4 10h16M4 14h16M4 18h16',
    'align-left': 'M4 6h16M4 10h10M4 14h16M4 18h10',
    'align-right': 'M4 6h16M10 10h10M4 14h16M10 18h10',
    bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-8 12h4',
    bold: 'M6 4h7a4 4 0 0 1 0 8H6zm0 8h8a4 4 0 0 1 0 8H6z',
    check: 'm5 12 4 4L19 6',
    chevron: 'm9 18 6-6-6-6',
    'clear-format': 'm4 7 8-4 8 4M7 7l5 14m5-14-5 14m-7-5h10',
    clock: 'M12 8v4l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
    comment: 'M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z',
    file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm0 0v6h6M8 13h8m-8 4h8',
    highlight: 'm9 11 4 4m-9 5h14m-3-3-8-8 5-5 8 8-5 5',
    'horizontal-rule': 'M4 12h16M7 6h10M7 18h10',
    italic: 'M19 4h-9m4 16H5m10-16L9 20',
    link: 'M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7m2.7 6.4a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7',
    list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
    menu: 'M4 6h16M4 12h16M4 18h16',
    more: 'M5 12h.01M12 12h.01M19 12h.01',
    'ordered-list': 'M10 6h10M10 12h10M10 18h10M4 6h1v3m-1 0h2m-2 4h2l-2 3h2m-2 4h2',
    quote: 'M3 21c3 0 7-2 7-8V5H3v8h4c0 3-1 5-4 8m11 0c3 0 7-2 7-8V5h-7v8h4c0 3-1 5-4 8',
    redo: 'M3 7v6h6m12 4v-6h-6m6 0a9 9 0 0 0-15-3L3 13m18-2-3 5a9 9 0 0 1-15 0',
    search: 'm20 20-4.5-4.5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z',
    share: 'M12 16V4m-5 5 5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5',
    sparkles: 'm12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Zm7 11 1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14Z',
    strike: 'M4 12h16M6 6c1-3 11-3 12 0M6 18c1 3 11 3 12 0',
    subscript: 'M4 5l8 10m0-10L4 15m11 5h5m-4-3h4l-3 3',
    superscript: 'M4 5l8 10m0-10L4 15m11-6 3-3 3 3m-3-3v5',
    undo: 'M3 7v6h6m12 4v-6h-6m-6 4a9 9 0 0 0 15 3l3-6M3 11l3-5a9 9 0 0 1 15 0',
    underline: 'M6 4v7a6 6 0 0 0 12 0V4M4 21h16',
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
