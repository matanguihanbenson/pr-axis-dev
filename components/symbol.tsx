const strokes = {
  up: "M5 19 19 5M6 5h13v13",
  right: "M4 12h16m-7-7 7 7-7 7",
  down: "M12 3v18M5 14l7 7 7-7",
  phone: "M4 3h4l2 5-2 2q2 4 6 6l2-2 5 2v4c-9 4-21-9-17-17Z",
  signal: "M4 19v-3m5 3v-7m5 7V8m5 11V4",
  check: "m4 12 5 5L20 6",
  missed:
    "M3 4h5M3 4v5m0-5 8 7 8-8M2 17q10-8 20 0l-1.7 3.5-5-1.2v-2.4h-6.6v2.4l-5 1.2Z",
  calendar:
    "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM3 10h18M8 3v4m8-4v4m-7 8 2 2 4-4",
  chat: "M8 18 3 21V6q0-2 2-2h14q2 0 2 2v10q0 2-2 2H8ZM7 9h10m-10 4h6",
  user: "M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0",
  flow: "M3 5h18M3 5v14m6-9v9m6-9v5m6-5v3",
  time: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 6v6l4 2",
  layers: "M2 7 12 2l10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5",
  bolt: "M14 2 4 14h7l-1 8 10-12h-7Z",
  reports: "M4 19V9m5 10V5m6 14v-6m5 6V3",
  review: "m12 2 3 6 7 1-5 5 1.2 7L12 18l-6.2 3L7 14 2 9l7-1Z",
  plus: "M4 12h16M12 4v16",
  send: "m3 3 18 9-18 9 4-9Zm4 9h14",
  inbox: "M2 13 6 4h12l4 9v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1ZM2 13h6l2 3h4l2-3h6",
  target: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM1 12h6m10 0h6M12 1v6m0 10v6",
  menu: "M3 8h18M3 16h18",
  close: "M5 5l14 14M19 5 5 19",
};
export type Glyph = keyof typeof strokes;
export function Icon({ name, size = 20 }: { name: Glyph; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={strokes[name]} />
    </svg>
  );
}
