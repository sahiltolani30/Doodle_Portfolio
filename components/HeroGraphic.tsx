/**
 * Graphic hero (approved exact-match direction, 2026-12-19):
 * peach paper, huge orange type interrupted by black stickers,
 * thick loops drawing in once from the edges, and a pre-rendered
 * ~5s idle loop of the characters + cats walking in place.
 * No mouse or scroll effect — the loop is alive on its own.
 */
export default function HeroGraphic() {
  return (
    <div className="ghero">
      <svg
        className="ghero-loops"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          className="ghero-loop ghero-loop-left"
          d="M-40 620 C 120 560, 210 640, 150 730 C 95 812, -30 800, -60 900"
        />
        <path
          className="ghero-loop ghero-loop-right"
          d="M1480 560 C 1330 500, 1240 590, 1300 685 C 1355 772, 1475 755, 1500 860"
        />
      </svg>

      <nav className="ghero-nav" aria-label="Main">
        <div className="ghero-nav-left">
          <a className="ghero-pill" href="#work">
            Work
          </a>
          <a className="ghero-pill" href="#about">
            About
          </a>
        </div>
        <a className="ghero-wordmark" href="#top" rel="home">
          SAHIL
        </a>
        <div className="ghero-nav-right">
          <span className="ghero-hours">
            AI videos · Websites
            <br />
            Automation · Mockups
          </span>
          <a className="ghero-talk" href="#contact">
            Let&apos;s Talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>

      <div className="ghero-type">
        <h1 className="ghero-headline">
          <span className="ghero-line ghero-line-1">DRAWN BY HAND.</span>
          <span className="ghero-line ghero-line-2">MADE REAL.</span>
        </h1>
        <span className="ghero-sticker ghero-sticker-1">Independent studio</span>
        <span className="ghero-sticker ghero-sticker-2">AI videos &amp; websites</span>
        <span className="ghero-sticker ghero-sticker-3">Automation &amp; mockups</span>
      </div>

      <video
        className="ghero-video"
        src="/hero/hero-loop.mp4"
        poster="/hero/hero-poster.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Illustrated man and woman holding SA and HIL signs, walking in place with two cats at their feet."
      />
    </div>
  );
}
