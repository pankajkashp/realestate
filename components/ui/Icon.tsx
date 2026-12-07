export const paths = {
  phone: "M5 4h3l1.5 4-2 1.2a11 11 0 0 0 5.3 5.3l1.2-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z",
  chat: "M4 5h16v11H9l-5 4V5Z",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  send: "M4 12h14M13 6l6 6-6 6",
  close: "M6 6l12 12M18 6 6 18",
  train: "M7 3h10a2 2 0 0 1 2 2v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2ZM5 10h14M9 14h.01M15 14h.01M8 17l-2 4M16 17l2 4",
  school: "M2 9l10-5 10 5-10 5-10-5ZM6 11v5c2 2 10 2 12 0v-5M22 9v6",
  cross: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z",
  bag: "M5 8h14l-1 13H6L5 8ZM9 8V6a3 3 0 0 1 6 0v2",
  road: "M8 3 4 21M16 3l4 18M12 4v3M12 11v3M12 18v2",
  building: "M8 21V4h8v17M5 21h14M10 7h1M13 7h1M10 10h1M13 10h1M10 13h1M13 13h1M10 16h1M13 16h1",
  spark: "M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7Z",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
