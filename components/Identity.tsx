export default function Identity() {
  return (
    <svg aria-hidden="true" className="identity" viewBox="-150 -150 300 300">
      <defs>
        <linearGradient id="ink" x2="1" y2="1">
          <stop stopColor="#91ffff" />
          <stop offset=".5" stopColor="#459afa" />
          <stop offset="1" stopColor="#a569ff" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#ink)">
        {Array.from({ length: 32 }, (_, i) => {
          const r = 8 + i * 3.5;
          return (
            <ellipse
              key={i}
              cx={7 * Math.sin(i / 6)}
              cy={i * 0.35}
              rx={r * 0.83}
              ry={r}
              transform={"rotate(" + (i * 2 - 44) + ")"}
              strokeDasharray={r * 2 + " 10 " + r * 3 + " 7"}
              strokeWidth={1.65}
              style={{ animationDelay: -i * 0.27 + "s" }}
            />
          );
        })}
        <circle r="144" strokeDasharray="1 6" />
      </g>
    </svg>
  );
}
