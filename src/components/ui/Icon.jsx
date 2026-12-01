const iconPaths = {
  arrowRight: (
    <>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="8" r="6" />
      <path d="m8.2 13.2-1 7.3 4.8-2.7 4.8 2.7-1-7.3" />
      <path d="m12 4.5 1 2 2.2.3-1.6 1.6.4 2.2-2-1-2 1 .4-2.2-1.6-1.6 2.2-.3z" />
    </>
  ),
  bag: (
    <>
      <path d="M5 8h14l1 13H4L5 8Z" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" />
    </>
  ),
  balance: (
    <>
      <path d="M12 3v18" />
      <path d="M5 7h14" />
      <path d="m5 7-3 6h6L5 7Z" />
      <path d="m19 7-3 6h6l-3-6Z" />
      <path d="M7 21h10" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12M18 6 6 18" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  minus: (
    <>
      <path d="M5 12h14" />
    </>
  ),
  package: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="M3 8v9l9 5 9-5V8" />
      <path d="M12 13v9M7.5 5.5l9 5" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  star: (
    <>
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
    </>
  ),
  support: (
    <>
      <path d="M3 13v-2a9 9 0 0 1 18 0v2" />
      <path d="M5 13h2v6H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2ZM19 13h-2v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2ZM17 19a5 5 0 0 1-5 3h-1" />
    </>
  ),
  truck: (
    <>
      <path d="M3 6h12v11H3zM15 10h4l3 3v4h-7z" />
      <circle cx="7.5" cy="19" r="2" />
      <circle cx="18.5" cy="19" r="2" />
    </>
  ),
  verified: (
    <>
      <path d="m12 3 2.1 1.4 2.5-.1 1.1 2.2 2.2 1.1-.1 2.5L21 12l-1.4 2.1.1 2.5-2.2 1.1-1.1 2.2-2.5-.1L12 21l-2.1-1.4-2.5.1-1.1-2.2-2.2-1.1.1-2.5L3 12l1.4-2.1-.1-2.5 2.2-1.1 1.1-2.2 2.5.1L12 3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
};

export function Icon({ name, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {iconPaths[name]}
    </svg>
  );
}
