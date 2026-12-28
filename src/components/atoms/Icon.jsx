const paths = {
  grid: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>,
  ticket: <><path d="M4 6.5h16v4a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z" /><path d="M12 7v2m0 3v2m0 3v1" /></>,
  gift: <><rect x="3.5" y="10" width="17" height="10.5" rx="1.5" /><path d="M2.5 7h19v3h-19zM12 7v13.5" /><path d="M12 7H8.7a2.1 2.1 0 1 1 2.1-2.1C10.8 6.1 12 7 12 7Zm0 0h3.3a2.1 2.1 0 1 0-2.1-2.1C13.2 6.1 12 7 12 7Z" /></>,
  shuffle: <><path d="m16 3 4 4-4 4" /><path d="M4 7h2.5a5 5 0 0 1 4.2 2.3l2.6 4.4a5 5 0 0 0 4.2 2.3H20" /><path d="m16 13 4 4-4 4" /><path d="M4 17h2.5a5 5 0 0 0 3.2-1.2M14.3 8.2A5 5 0 0 1 17.5 7H20" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.1.9-1.3 2.2-1.4-.5a7.8 7.8 0 0 1-1.5.9l-.2 1.5h-2.6l-.3-1.5a7.8 7.8 0 0 1-1.6-.7l-1.3.6-1.4-2.2 1.1-1a7.6 7.6 0 0 1 0-1.8l-1.1-.9 1.3-2.3 1.4.5a7.8 7.8 0 0 1 1.5-.8l.2-1.5h2.6l.3 1.5a7.8 7.8 0 0 1 1.6.7l1.3-.6 1.4 2.2-1.1 1a7.6 7.6 0 0 1 0 1.7Z" transform="translate(-1.5 -1.5)" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  users: <><path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20" /><circle cx="10" cy="7.5" r="3.5" /><path d="M17 4.5a3.5 3.5 0 0 1 0 6.8M20 20v-1.5a3.5 3.5 0 0 0-2.5-3.4" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
  bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  check: <path d="m5 12 4.2 4.2L19 6.5" />,
  arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  chevron: <path d="m7 10 5 5 5-5" />,
  spark: <><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></>,
}

function Icon({ name, size = 18 }) {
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
    >
      {paths[name] || paths.spark}
    </svg>
  )
}

export default Icon
