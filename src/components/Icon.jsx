const paths = {
  arrow: <path d="M3 12h17m-6-6 6 6-6 6" />,
  back: <path d="M21 12H4m6-6-6 6 6 6" />,
  external: <path d="M6 18 18 6M8 6h10v10" />,
  play: <path d="m9 5 11 7-11 7Z" fill="currentColor" strokeWidth="0" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>,
  moon: <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5 8.5 8.5 0 1 0 20.5 14.6Z" />,
  drop: <path d="M12 2c-2 4-7 8-7 13a7 7 0 0 0 14 0c0-5-5-9-7-13Zm-3.5 13a3.5 3.5 0 0 0 2 3.1" />,
  signal: <path d="M2 12h4l2.5-6L12 18l3-9 2 3h5" />,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/></>,
  code: <path d="m7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18" />,
  reset: <path d="M4 12a8 8 0 1 1 2 5.3M4 6v6h6" />,
};

export default function Icon({ name, size = 20 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {paths[name]}
  </svg>;
}
