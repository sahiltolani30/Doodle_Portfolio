import Image from "next/image";
import AutomationDemo from "@/components/AutomationDemo";
import Compare from "@/components/Compare";
import DoodleWall from "@/components/DoodleWall";
import HeroRoom from "@/components/HeroRoom";
import Stills from "@/components/Stills";
import WorkIndex from "@/components/WorkIndex";

export default function Home() {
  return (
    <>
      {/* 1 · Opening */}
      <header className="ts-feature" id="top">
        <nav className="menu" aria-label="Main">
          <a rel="home" href="#top">
            Sahil
          </a>
          <a href="#work">Work</a>
          <a href="#stations">What I make</a>
          <a href="#automation">Automation</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>
        <p className="context">
          I design <strong>websites</strong>, direct <strong>AI films</strong> and build{" "}
          <strong>automations</strong>. Every project starts as a doodle. This one became
          a room.
        </p>
        <div className="action">
          <a className="ts-button" href="#contact">
            Start a project
          </a>
        </div>
        <h1 className="title">SAHIL</h1>
        <HeroRoom />
      </header>

      <main className="ts-flow" id="main">
        {/* 2 · Work index */}
        <section className="piece-2" id="work" aria-labelledby="work-heading">
          <h2 id="work-heading">Work, by name.</h2>
          <p className="lead work-lead">
            One real piece so far: this page. The rest are labelled samples, waiting for
            real projects — no invented clients, no borrowed logos. Move across a title to
            see its picture.
          </p>
          <WorkIndex />
        </section>

        {/* 3 · Moment / decision */}
        <section className="piece-3" aria-label="The decision behind the shot">
          <figure className="work3">
            <Image
              src="/frames/frame_121.webp"
              width={1600}
              height={900}
              sizes="(max-width: 760px) 100vw, 66vw"
              alt="Looking right from the chair: a film camera on a tripod and a glowing network of automation nodes beside a bookshelf."
            />
          </figure>
          <p className="lead">
            One decision holds the whole page together:{" "}
            <strong>only the camera moves.</strong> The room stays frozen like a
            photograph, so the picture never melts, flickers or drifts while you scrub
            back and forth.{" "}
            <span className="hand" style={{ fontSize: "1.5rem" }}>
              that was the hard part
            </span>
          </p>
        </section>

        {/* 4 · What I make */}
        <section className="piece-4" id="stations" aria-labelledby="stations-heading">
          <h2 id="stations-heading">Three stations, one desk.</h2>
          <ul className="records">
            <li>
              <h3>Websites</h3>
              <p>
                Pages like this one: a clear offer in the first screen, one memorable
                picture, and a next step a visitor can actually find. Built as plain, fast
                code.
              </p>
            </li>
            <li>
              <h3>AI films</h3>
              <p>
                Short films directed before they are generated. The camera is rehearsed in
                3D first, so the AI follows a shot instead of inventing one.
              </p>
            </li>
            <li>
              <h3>Automations</h3>
              <p>
                The follow-up work behind the page: new enquiries answered, reminders
                sent, and routine steps handed to a system instead of a person.
              </p>
            </li>
          </ul>
        </section>

        {/* 4b · Automation demo */}
        <section
          className="piece-auto"
          id="automation"
          aria-labelledby="automation-heading"
        >
          <h2 id="automation-heading">Watch an enquiry look after itself.</h2>
          <p className="lead auto-lead">
            This is the third station, drawn the way it starts: boxes and arrows on paper.
            Press play and the sketch lights up, one step at a time — the same path a real
            enquiry would take through a system I build for you.
          </p>
          <AutomationDemo />
        </section>

        {/* 5 · Process: sketch to room */}
        <section className="piece-5" id="process" aria-labelledby="process-heading">
          <h2 id="process-heading">From a doodle to a room.</h2>
          <p className="lead">
            Drag the slider. On one side, the rough sketch of the studio. On the other,
            the finished frame. In between: a low-poly Blender rehearsal for the camera,
            then AI for the light and detail. The drawing never leaves the page — try the
            draw button at the top.
          </p>
          <Compare />
        </section>

        {/* 6 · Film stills */}
        <section className="piece-6" id="film" aria-label="Film stills">
          <Stills />
        </section>

        {/* 7 · Role and credits */}
        <section className="piece-7" aria-labelledby="credits-heading">
          <h2 id="credits-heading">I direct. Tools render.</h2>
          <div className="lead">
            <p>
              My part is the decisions: what the shot is, where the camera sits, what the
              visitor reads first, and what happens after they write to you. The tools
              only execute those decisions.
            </p>
            <p className="credits">
              Sketch and direction — Sahil
              <br />
              Camera rehearsal — Blender
              <br />
              Room finish — AI video
              <br />
              Page, drawing layer and automation — code
            </p>
          </div>
        </section>

        {/* 8 · Contact */}
        <section className="piece-8" id="contact" aria-label="Contact">
          <figure className="work8">
            <Image
              src="/frames/frame_001.webp"
              width={1600}
              height={900}
              sizes="(max-width: 760px) 100vw, 33vw"
              alt="The left side of the studio: plant, window with city lights, and the two monitors."
            />
          </figure>
          <p className="lead">
            Start with a rough sketch of what you need — a page, a film, or the follow-up
            work behind them. I will reply with the first drawing of how it could look.
            Direct contact details are being added; for now, GitHub is the fastest way to
            reach me.
          </p>
          <div className="action8">
            <a className="ts-button" href="https://github.com/sahiltolani30">
              Message me on GitHub
            </a>
          </div>
          <DoodleWall />
        </section>
      </main>

      <footer>
        <span>© Sahil — drawn, filmed and automated by hand.</span>
        <a href="#top">Back to the chair</a>
      </footer>
    </>
  );
}
