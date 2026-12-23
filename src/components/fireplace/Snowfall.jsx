
"use client";

export default function Snowfall({ intensity = 45 }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {Array.from({ length: intensity }).map((_, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `${(i * 0.37) % 12}s`,
            animationDuration: `${8 + ((i * 13) % 10)}s`,
            opacity: 0.25 + ((i * 7) % 7) / 10,
            width: `${2 + (i % 3)}px`,
            height: `${2 + (i % 3)}px`,
          }}
        />
      ))}

      <style jsx>{`
        .snowflake {
          position: absolute;
          top: -12px;
          border-radius: 50%;
          background: white;
          box-shadow: 0 0 6px rgba(255, 255, 255, 0.5);
          animation-name: snowfall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        @keyframes snowfall {
          0% {
            transform: translate3d(0, -10px, 0);
          }
          50% {
            transform: translate3d(30px, 50vh, 0);
          }
          100% {
            transform: translate3d(-20px, 105vh, 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .snowflake {
            animation: none;
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
