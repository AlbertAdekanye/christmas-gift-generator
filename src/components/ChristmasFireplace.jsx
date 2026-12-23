
"use client";

import Link from "next/link";
import styles from "./ChristmasFireplace.module.css";

export default function ChristmasFireplace() {
  const snowflakes = Array.from({ length: 45 }, (_, index) => ({
    id: index,
    left: `${(index * 37) % 100}%`,
    delay: `${(index % 12) * -1.3}s`,
    duration: `${8 + (index % 8)}s`,
    size: `${3 + (index % 4)}px`,
  }));

  return (
    <main className={styles.page}>
      {/* Christmas atmosphere */}
      <section className={styles.scene}>
        {/* Falling snow */}
        <div className={styles.snowLayer} aria-hidden="true">
          {snowflakes.map((snowflake) => (
            <span
              key={snowflake.id}
              className={styles.snowflake}
              style={{
                left: snowflake.left,
                animationDelay: snowflake.delay,
                animationDuration: snowflake.duration,
                width: snowflake.size,
                height: snowflake.size,
              }}
            />
          ))}
        </div>

        {/* Header */}
        <header className={styles.header}>
          <Link href="/" className={styles.logo}>
            Merry<span>Made</span>
          </Link>

          <span className={styles.headerLabel}>
            A little Christmas escape
          </span>
        </header>

        {/* Main content */}
        <div className={styles.content}>
          <div className={styles.intro}>
            <span className={styles.eyebrow}>
              ✨ YOUR COSY CHRISTMAS CORNER
            </span>

            <h1>
              Slow down.
              <br />
              <span>Stay awhile.</span>
            </h1>

            <p>
              Let the warmth of the fire and the magic of Christmas
              take you somewhere peaceful.
            </p>
          </div>

          {/* Fireplace */}
          <div
            className={styles.fireplace}
            role="img"
            aria-label="An animated Christmas fireplace with glowing flames"
          >
            {/* Mantel decorations */}
            <div className={styles.garland}>
              <span>✨</span>
              <span>🌿</span>
              <span>🔴</span>
              <span>🌿</span>
              <span>✨</span>
              <span>🌿</span>
              <span>🔴</span>
              <span>🌿</span>
              <span>✨</span>
            </div>

            <div className={styles.mantel}>
              <div className={styles.stockings}>
                <span>🧦</span>
                <span>🧦</span>
                <span>🧦</span>
              </div>
            </div>

            {/* Fireplace opening */}
            <div className={styles.fireplaceBody}>
              <div className={styles.fireplaceOpening}>
                <div className={styles.fireGlow} />

                <div className={styles.flames}>
                  <span className={styles.flameOne} />
                  <span className={styles.flameTwo} />
                  <span className={styles.flameThree} />
                  <span className={styles.flameFour} />
                </div>

                <div className={styles.logs}>
                  <span />
                  <span />
                </div>

                <div className={styles.embers}>
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>

            <div className={styles.hearth} />
          </div>

          {/* Ambient details */}
          <div className={styles.footerMessage}>
            <span>🎄</span>
            <p>A warm fire. A quiet moment. A little Christmas magic.</p>
            <span>✨</span>
          </div>
        </div>

        <footer className={styles.pageFooter}>
          Made with love by MerryMade · © 2026
        </footer>
      </section>
    </main>
  );
}
