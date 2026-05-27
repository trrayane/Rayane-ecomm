export function Icon({ name, size = 18, stroke = 1.6 }) {
  const paths = {
    cart: (
      <>
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="17" cy="20" r="1.5" />
        <path d="M3 4h2l2.5 12.5a1 1 0 0 0 1 .8H18" />
        <path d="M6 7h15l-2 8H7.5" />
      </>
    ),
    search: (<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>),
    user: (<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>),
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    close: <path d="M5 5l14 14M19 5L5 19" />,
    heart: <path d="M12 21s-7-4.5-9.5-9C.5 8 3 4 7 4c2 0 3.5 1.5 5 3 1.5-1.5 3-3 5-3 4 0 6.5 4 4.5 8C19 16.5 12 21 12 21z" />,
    arrow: <path d="M5 12h14M13 5l7 7-7 7" />,
    arrowL: <path d="M19 12H5M11 19l-7-7 7-7" />,
    truck: (
      <>
        <path d="M3 7h12v9H3zM15 10h4l3 3v3h-7" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </>
    ),
    wallet: (
      <>
        <path d="M3 6h15v12H3z" />
        <path d="M16 11h5v4h-5z" />
        <circle cx="18" cy="13" r="1" fill="currentColor" />
      </>
    ),
    shield: (<><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" /><path d="m9 12 2 2 4-4" /></>),
    chat: <path d="M21 12a8 8 0 1 1-3.5-6.6L21 4l-1 4.5A8 8 0 0 1 21 12z" />,
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </>
    ),
    facebook: <path d="M14 7h2V3h-2c-2 0-4 2-4 4v3H7v4h3v8h4v-8h3l1-4h-4V7c0-.5.5-1 1-1z" />,
    youtube: (<><rect x="2" y="6" width="20" height="12" rx="3" /><path d="m10 9 6 3-6 3z" fill="currentColor" /></>),
    star: <path d="m12 3 2.6 6 6.4.5-4.8 4.4 1.5 6.5L12 17l-5.7 3.4 1.5-6.5L3 9.5 9.4 9 12 3z" />,
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    filter: <path d="M4 5h16M7 12h10M10 19h4" />,
    sparkle: <path d="M12 3v6m0 6v6M3 12h6m6 0h6M5.5 5.5l4 4m5 5 4 4M5.5 18.5l4-4m5-5 4-4" />,
    check: <path d="m5 12 5 5L20 7" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </>
    ),
    moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
    bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />,
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </>
    ),
    list: <path d="M4 6h16M4 12h16M4 18h16" />,
    chip: (<><rect x="6" y="6" width="12" height="12" rx="1" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></>),
    package: (
      <>
        <path d="m3 7 9-4 9 4-9 4-9-4z" />
        <path d="M3 7v10l9 4 9-4V7" />
        <path d="M12 11v10" />
      </>
    ),
    compare: (<><path d="M3 6h6v12H3zM15 6h6v12h-6z" /><path d="M9 12h6" /></>),
    headset: (
      <>
        <path d="M4 16v-4a8 8 0 0 1 16 0v4" />
        <rect x="2" y="14" width="5" height="6" rx="1" />
        <rect x="17" y="14" width="5" height="6" rx="1" />
      </>
    ),
    keyboard: (<><rect x="2" y="6" width="20" height="12" rx="2" /><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10" /></>),
    mouse: (<><rect x="7" y="3" width="10" height="18" rx="5" /><path d="M12 7v4" /></>),
    monitor: (<><rect x="2" y="4" width="20" height="13" rx="1" /><path d="M9 21h6M12 17v4" /></>),
    mic: (<><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>),
    webcam: (<><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /></>),
    hub: (<><rect x="3" y="9" width="18" height="8" rx="1" /><path d="M7 13h1M11 13h1M15 13h1" /></>),
    mousepad: <rect x="2" y="6" width="20" height="12" rx="1" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
