import Image from "next/image";
import AutomationDemo from "@/components/AutomationDemo";
import Compare from "@/components/Compare";
import DoodleWall from "@/components/DoodleWall";
import FilmPosters from "@/components/FilmPosters";
import HeroRoom from "@/components/HeroRoom";
import Reveal from "@/components/Reveal";
import WorkIndex from "@/components/WorkIndex";

export default function Home() {
  return (
    <>
      {/* Opening shot: paper doodle → low-poly room → cinematic room */}
      <header className="hero-shell" id="top">
        <nav className="menu" aria-label="Main">
          <a rel="home" href="#top">
            Sahil
          </a>
          <a href="#work">Work</a>
          <a href="#films">AI Films</a>
          <a href="#automation">Automation</a>
          <a href="#process">How I Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <HeroRoom />
      </header>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <span key={copy}>
              Websites <i>✎</i> AI Films <i>✎</i> Automations <i>✎</i> Drawn to Life{" "}
              <i>✎</i>{" "}
            </span>
          ))}
        </div>
      </div>

      <main id="main">
        {/* My Work */}
        <section className="scene" id="work" aria-labelledby="work-heading">
          <Reveal>
            <p className="scene-mark hand">scene two — the work</p>
            <h2 id="work-heading">
              My Work<span className="amber-dot">.</span>
            </h2>
            <p className="lead">
              One real piece so far: this page, which started as the doodle you just
              watched. The rest are labelled samples waiting for real projects — no
              invented clients, no borrowed logos. Move across a name to see its picture.
            </p>
          </Reveal>
          <WorkIndex />
        </section>

        {/* AI Films */}
        <section className="scene scene-films" id="films" aria-labelledby="films-heading">
          <Reveal>
            <p className="scene-mark hand">posters on the studio wall</p>
            <h2 id="films-heading">
              AI Films<span className="amber-dot">.</span>
            </h2>
            <p className="lead">
              Short films directed before they are generated. The camera is rehearsed in
              3D first, so the AI follows a shot instead of inventing one. Open a poster
              to see the still.
            </p>
          </Reveal>
          <FilmPosters />
        </section>

        {/* Automation */}
        <section className="scene" id="automation" aria-labelledby="automation-heading">
          <Reveal>
            <p className="scene-mark hand">the part that runs itself</p>
            <h2 id="automation-heading">
              Automation<span className="amber-dot">.</span>
            </h2>
            <p className="lead">
              A demo, drawn the way it starts: boxes and arrows. A new lead arrives, gets
              a WhatsApp reply, is saved in a sheet, and is followed up until a call is
              booked. Press play and watch the sketch light up.
            </p>
          </Reveal>
          <AutomationDemo />
        </section>

        {/* How I Work */}
        <section
          className="scene scene-process"
          id="process"
          aria-labelledby="process-heading"
        >
          <Reveal>
            <p className="scene-mark hand">same drawing, three lives</p>
            <h2 id="process-heading">
              How I Work<span className="amber-dot">.</span>
            </h2>
            <p className="lead">
              Every project starts as a doodle. Then it becomes a scene I can rehearse — a
              website wireframe, a Blender blockout, a flowchart — and only then the
              finished thing. One decision holds it together:{" "}
              <strong>only the camera moves.</strong>
            </p>
          </Reveal>

          <div className="triptych">
            <figure className="trip trip-doodle">
              <div className="trip-paper" aria-hidden="true">
                <svg
                  viewBox="0 0 800 500"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M60 70 L740 55 L750 440 L50 455 Z" />
                  <path d="M130 150 h230 v170 h-230 Z M390 145 h220 v175 h-220 Z" />
                  <path d="M90 375 h620 M620 375 q-5 -95 55 -140 M655 215 l60 38 -75 22 Z" />
                  <path d="M340 490 v-120 q0 -24 28 -25 h120 q28 1 28 25 v120" />
                  <circle cx={665} cy={150} r={20} />
                  <circle cx={720} cy={105} r={15} />
                  <path d="M665 150 L720 105" />
                </svg>
              </div>
              <figcaption>
                <span className="hand">1 — the doodle</span>
                Pencil first. What is the shot, what does the visitor read, what happens
                next?
              </figcaption>
            </figure>
            <figure className="trip">
              <Image
                src="/studio/blockout-wide.jpg"
                width={768}
                height={432}
                sizes="(max-width: 760px) 100vw, 31vw"
                alt="The studio as a low-poly Blender blockout: flat colours, simple shapes, camera rehearsed before any AI generation."
              />
              <figcaption>
                <span className="hand">2 — the rehearsal</span>A low-poly Blender room.
                Camera, timing and geography locked before a single AI frame exists.
              </figcaption>
            </figure>
            <figure className="trip">
              <Image
                src="/frames/frame_061.webp"
                width={1600}
                height={900}
                sizes="(max-width: 760px) 100vw, 31vw"
                alt="The finished cinematic studio at night, seen from the chair."
              />
              <figcaption>
                <span className="hand">3 — the film</span>
                AI for light and detail, following the rehearsal. The drawing never leaves
                the page.
              </figcaption>
            </figure>
          </div>

          <Reveal className="compare-block">
            <p className="lead">
              Drag the slider: sketch on one side, finished frame on the other.
            </p>
            <Compare />
          </Reveal>
        </section>

        {/* About */}
        <section className="scene" id="about" aria-labelledby="about-heading">
          <div className="about-grid">
            <Reveal>
              <p className="scene-mark hand">the person in the chair</p>
              <h2 id="about-heading">
                I direct.
                <br />
                Tools render<span className="amber-dot">.</span>
              </h2>
              <p className="lead">
                I&apos;m Sahil. I design websites, direct AI films and build the
                automations that follow up after them. My part is the decisions: what the
                shot is, where the camera sits, what a visitor reads first, and what
                happens after they write to you.
              </p>
              <ul className="tool-list" aria-label="What I work with">
                <li>Web design</li>
                <li>AI film direction</li>
                <li>Blender camera rehearsal</li>
                <li>Automation systems</li>
                <li>Next.js</li>
              </ul>
            </Reveal>
            <figure className="about-photo">
              <div className="about-paper" aria-hidden="true">
                <svg viewBox="0 0 400 500" fill="none" strokeLinecap="round">
                  <circle cx={200} cy={165} r={72} />
                  <path d="M70 470 q10 -150 130 -155 q120 5 130 155" />
                  <path d="M150 150 q50 -42 100 0" />
                </svg>
                <p className="hand">photo goes here</p>
              </div>
              <figcaption>
                A real photo of Sahil belongs in this frame — it is being added, not faked
                with a stock face.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Contact */}
        <section
          className="scene scene-contact"
          id="contact"
          aria-labelledby="contact-heading"
        >
          <Reveal>
            <p className="scene-mark hand">final scene — yours</p>
            <h2 id="contact-heading" className="contact-title">
              Your project is
              <br />
              the next scene<span className="amber-dot">.</span>
            </h2>
            <p className="lead">
              Start with a rough sketch of what you need — a page, a film, or the
              follow-up work behind them. Direct WhatsApp and email buttons are being
              added with Sahil&apos;s real details; until then, GitHub is the fastest way
              to reach him. Or leave a doodle below.
            </p>
            <div className="hero-actions">
              <a className="btn btn-amber" href="https://github.com/sahiltolani30">
                Message me on GitHub
              </a>
              <a className="btn btn-ghost" href="#top">
                Back to the chair
              </a>
            </div>
          </Reveal>
          <DoodleWall />
        </section>
      </main>

      <footer>
        <span>© Sahil — drawn, filmed and automated by hand.</span>
        <span className="hand footer-note">first, a doodle</span>
        <a href="#top">Back to the top</a>
      </footer>
    </>
  );
}
