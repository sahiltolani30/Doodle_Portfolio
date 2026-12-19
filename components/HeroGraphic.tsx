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
      {/* Double overlapping circle loops bleeding off both edges,
          like the reference: large, centred on the headline/character
          band. Each ring draws in once, then stays static. */}
      <div className="ghero-loops" aria-hidden="true">
        {["left-a", "left-b", "right-a", "right-b"].map((side) => (
          <svg
            key={side}
            className={`ghero-ring ghero-ring-${side}`}
            viewBox="0 0 100 100"
          >
            <circle cx="50" cy="50" r="46" />
          </svg>
        ))}
      </div>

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
