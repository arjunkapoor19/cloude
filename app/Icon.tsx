const paths = {
  panel: "M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM9 4v16",
  plus: "M12 5v14M5 12h14",
  briefcase: "M9 7V5q0-2 2-2h2q2 0 2 2v2M4 7h16q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM2 12q10 4 20 0M12 13v3",
  folder: "M3 6a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  code: "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
  school: "m2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v7",
  mail: "M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2Zm-2 2 10 7L22 7",
  chat: "M21 11.5a9 8.5 0 0 1-12.5 8L3 21l1.4-5A9 8.5 0 1 1 21 11.5Z",
  file: "M14 2H6a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7zM14 2v6h5M9 12h6m-6 4h5",
  down: "M12 4v16m-7-7 7 7 7-7",
  up: "M12 20V4m-7 7 7-7 7 7",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  external: "M6 18 18 6H7m11 0v11",
  copy: "M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM4 16q-1 0-1-2V5q0-2 2-2h9q2 0 2 1",
  check: "m4 13 5 5L20 6",
  close: "m6 6 12 12M6 18 18 6",
};

export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" aria-hidden="true" width="19" height="19" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

export function Sun() {
  return (
    <svg className="sun" width="28" height="28" viewBox="0 0 40 40" aria-hidden="true" fill="currentColor">
      {Array.from({ length: 14 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 360 / 14} 20 20)`}
          d={i % 2 ? "M19 20 17 3 20 2 21 20Z" : "M19 20 19 0 23 1 21 20Z"} />
      ))}
      <circle cx="20" cy="20" r="5" />
    </svg>
  );
}
