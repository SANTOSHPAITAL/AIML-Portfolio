export const github = "https://github.com/SANTOSHPAITAL";
export const linkedin =
  "https://www.linkedin.com/in/santosh-kumar-paital-21dataanalyst";
export default function Social() {
  return (
    <div className="social">
      <a href={github} aria-label="GitHub">
        <svg viewBox="0 0 24 24">
          <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.25.8-.57v-2.2c-3.34.73-4.04-1.41-4.04-1.41-.54-1.4-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.85 2.81 1.32 3.5 1.01.11-.78.42-1.32.76-1.62-2.66-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.39 1.24-3.23-.12-.31-.54-1.54.12-3.2 0 0 1-.32 3.3 1.23a11.44 11.44 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.89.12 3.2.77.84 1.24 1.91 1.24 3.23 0 4.63-2.81 5.65-5.49 5.95.43.38.82 1.12.82 2.25v3.23c0 .32.21.68.82.57A12 12 0 0 0 12 .5" />
        </svg>
      </a>
      <a aria-label="LinkedIn" href={linkedin}>
        <svg viewBox="0 0 24 24">
          <path
            fillRule="evenodd"
            d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2M5 9v10h3V9zm1.5-5a1.8 1.8 0 1 0 .01 3.6A1.8 1.8 0 0 0 6.5 4M10 9v10h3v-5c0-3.3 3.5-3.4 3.5 0v5h3v-6c0-5-4.5-5-6.5-3V9z"
          />
        </svg>
      </a>
    </div>
  );
}
