export const Ico = ({ d, size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

export const ICONS = {
  home: "M3 12L12 3l9 9 M5 10v10h14V10",
  inbox: "M3 12h6l1 2h4l1-2h6 M3 5l3 7v9h12v-9l3-7H3z",
  briefcase: "M3 7h18v13H3z M8 7V4h8v3 M3 13h18",
  cash: "M12 2v20 M17 7H9.5a2.5 2.5 0 000 5h5a2.5 2.5 0 010 5H6",
  shield: "M12 3l8 3v6c0 5-3.5 8.5-8 9.5-4.5-1-8-4.5-8-9.5V6l8-3z",
  video: "M4 5h12v14H4z M16 9l5-3v12l-5-3",
  spark: "M12 2v6 M12 16v6 M2 12h6 M16 12h6 M5 5l4 4 M15 15l4 4 M19 5l-4 4 M9 15l-5 4",
  calendar: "M3 6h18v15H3z M3 6V3 M21 6V3 M8 3v6 M16 3v6 M3 11h18",
  badge: "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
  user: "M12 12a4 4 0 100-8 4 4 0 000 8z M4 21c1-4 4-6 8-6s7 2 8 6",
  rocket: "M5 19l4-4 M14 6l-9 9v4h4l9-9 M15 5l4 4 M14 6c2-3 5-4 8-4-1 3-2 6-5 8",
  setting: "M12 9a3 3 0 100 6 3 3 0 000-6z M19 12l2-1-1-3-3 1-1-2-3 1-2-2-3 1-1 3 1 2-2 3 1 2 3-1 1 2 3-1 2 2 3-1 1-3-2-2z",
  help: "M12 21a9 9 0 100-18 9 9 0 000 18z M9 9a3 3 0 016 0c0 2-3 2-3 4 M12 17h.01",
  signout: "M9 21H4V3h5 M14 12H3 M11 8l-3 4 3 4",
  bell: "M6 9a6 6 0 1112 0v6l2 2H4l2-2V9z M9 19a3 3 0 006 0",
  search: "M11 18a7 7 0 100-14 7 7 0 000 14z M16 16l5 5",
  upload: "M12 16V4 M6 10l6-6 6 6 M4 20h16",
  check: "M5 12l4 4 10-10",
  x: "M6 6l12 12 M18 6L6 18",
  arrow_r: "M5 12h14 M13 5l7 7-7 7",
  play: "M8 5v14l11-7z",
  star: "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
  cam: "M3 7h13v10H3z M16 11l5-3v8l-5-3",
  pin: "M12 22s8-7 8-13a8 8 0 10-16 0c0 6 8 13 8 13z M12 11a2 2 0 100-4 2 2 0 000 4z",
  truck: "M3 7h12v10H3z M15 11h4l3 3v3h-7 M6 19a2 2 0 100-4 2 2 0 000 4z M18 19a2 2 0 100-4 2 2 0 000 4z",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18z M12 7v5l3 3",
  refresh: "M3 12a9 9 0 1015-7L21 8 M21 3v5h-5",
  lock: "M5 11h14v10H5z M8 11V7a4 4 0 018 0v4",
};
