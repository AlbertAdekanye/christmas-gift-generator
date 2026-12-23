
"use client";

export default function FireplaceScene({ intensity = 70 }) {
  const firePower = Math.max(0, Math.min(100, intensity)) / 100;

  return (
    <div
      className="fireplace-scene relative mx-auto w-full max-w-3xl overflow-hidden rounded-[2rem] border border-[#9b6845]/40 bg-[#211710] p-5 shadow-[0_0_80px_rgba(220,105,35,0.12)] sm:p-8"
      style={{
        "--fire-power": firePower,
        "--fire-glow": `${0.15 + firePower * 0.65}`,
      }}
    >
      {/* Fireplace surround */}
      <div className="relative rounded-t-[1.5rem] border-[10px] border-[#68432e] bg-[#382619] p-5 shadow-inner sm:border-[14px] sm:p-8">
        {/* Inner fireplace */}
        <div className="relative flex h-[260px] items-end justify-center overflow-hidden rounded-t-[1rem] border-4 border-[#8d6040] bg-[#100b08] sm:h-[340px]">

          {/* Breathing fire glow */}
          <div
            className="fire-breath absolute bottom-0 h-full w-full"
            style={{
              opacity: 0.2 + firePower * 0.65,
            }}
          />

          {/* Fire floor glow */}
          <div
            className="absolute bottom-0 h-52 w-full bg-[radial-gradient(ellipse_at_bottom,_rgba(255,100,15,0.5),_transparent_70%)]"
            style={{ opacity: 0.2 + firePower * 0.8 }}
          />

          {/* Flames */}
          <div
            className="relative z-10 mb-5 flex h-48 items-end justify-center gap-1 sm:h-64 sm:gap-3"
            style={{
              opacity: 0.25 + firePower * 0.75,
              filter: `brightness(${0.5 + firePower * 0.8})`,
            }}
          >
            <div className="flame flame-one" />
            <div className="flame flame-two" />
            <div className="flame flame-three" />
            <div className="flame flame-four" />
            <div className="flame flame-five" />
          </div>

          {/* Logs */}
          <div className="absolute bottom-5 z-20 flex items-center justify-center">
            <div className="h-8 w-36 rotate-[12deg] rounded-full border border-[#75452b] bg-gradient-to-b from-[#85502f] to-[#29160d] shadow-xl sm:w-52" />
            <div className="-ml-32 h-8 w-36 -rotate-[12deg] rounded-full border border-[#75452b] bg-gradient-to-b from-[#85502f] to-[#29160d] shadow-xl sm:-ml-48 sm:w-52" />
          </div>

          {/* Embers */}
          <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
            {Array.from({ length: 14 }).map((_, i) => (
              <span
                key={i}
                className="ember"
                style={{
                  left: `${10 + ((i * 17) % 80)}%`,
                  animationDelay: `${(i % 7) * 0.6}s`,
                  animationDuration: `${3 + (i % 4)}s`,
                  opacity: firePower * 0.8,
                }}
              />
            ))}
          </div>
        </div>

        {/* Fireplace base */}
        <div className="h-5 rounded-b-lg border-t border-[#9c704d] bg-gradient-to-b from-[#754d34] to-[#3d281c] shadow-lg sm:h-7" />
      </div>

      {/* Hearth */}
      <div className="mx-auto h-5 w-[90%] rounded-b-2xl bg-gradient-to-b from-[#68432e] to-[#291b13] shadow-2xl" />

      {/* Warm reflection */}
      <div
        className="fire-reflection pointer-events-none mx-auto mt-1 h-8 w-[75%] rounded-full blur-2xl"
        style={{
          opacity: firePower * 0.8,
        }}
      />

      <style jsx>{`
        .fire-breath {
          background: radial-gradient(
            ellipse at 50% 100%,
            rgba(255, 115, 25, 0.45),
            rgba(255, 65, 5, 0.12) 45%,
            transparent 75%
          );
          animation: breathe 3s ease-in-out infinite alternate;
        }

        .flame {
          position: relative;
          width: 34px;
          height: calc(110px * (0.5 + var(--fire-power) * 0.5));
          border-radius: 50% 50% 25% 25%;
          background: linear-gradient(
            to top,
            #ff3d00 0%,
            #ff7b00 35%,
            #ffc247 70%,
            #fff1b0 100%
          );
          transform-origin: bottom center;
          filter: blur(1px);
          animation: dance 1.2s ease-in-out infinite alternate;
          box-shadow: 0 0 calc(25px * (0.3 + var(--fire-power)))
            rgba(255, 100, 0, var(--fire-glow));
        }

        .flame-one {
          height: calc(95px * (0.5 + var(--fire-power) * 0.5));
          animation-delay: 0.1s;
        }

        .flame-two {
          height: calc(155px * (0.5 + var(--fire-power) * 0.5));
          width: 43px;
          animation-delay: 0.4s;
          animation-duration: 1.5s;
        }

        .flame-three {
          height: calc(125px * (0.5 + var(--fire-power) * 0.5));
          width: 40px;
          animation-delay: 0.2s;
          animation-duration: 1.1s;
        }

        .flame-four {
          height: calc(165px * (0.5 + var(--fire-power) * 0.5));
          width: 43px;
          animation-delay: 0.6s;
          animation-duration: 1.4s;
        }

        .flame-five {
          height: calc(100px * (0.5 + var(--fire-power) * 0.5));
          animation-delay: 0.3s;
          animation-duration: 1.3s;
        }

        @keyframes dance {
          0% {
            transform: scaleY(0.85) scaleX(0.9) rotate(-5deg);
            border-radius: 50% 50% 30% 30%;
          }
          100% {
            transform: scaleY(1.1) scaleX(1.08) rotate(5deg);
            border-radius: 45% 55% 25% 25%;
          }
        }

        @keyframes breathe {
          0% {
            opacity: 0.55;
            transform: scale(0.95);
          }
          100% {
            opacity: 1;
            transform: scale(1.08);
          }
        }

        .ember {
          position: absolute;
          bottom: 15%;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #ffb347;
          box-shadow: 0 0 10px #ff6500;
          animation: rise linear infinite;
        }

        @keyframes rise {
          0% {
            transform: translateY(0) scale(0.5);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          100% {
            transform: translateY(-220px) translateX(20px) scale(0);
            opacity: 0;
          }
        }

        .fire-reflection {
          background: radial-gradient(
            ellipse,
            rgba(255, 115, 35, 0.55),
            transparent 70%
          );
          animation: reflection 3s ease-in-out infinite alternate;
        }

        @keyframes reflection {
          from {
            transform: scaleX(0.85);
          }
          to {
            transform: scaleX(1.1);
          }
        }

        @media (max-width: 640px) {
          .flame {
            width: 25px;
          }

          .flame-two,
          .flame-four {
            width: 32px;
          }

          .flame-three {
            width: 30px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .flame,
          .ember,
          .fire-breath,
          .fire-reflection {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
