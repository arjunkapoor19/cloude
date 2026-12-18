import GameFooter from "./GameFooter";
import NoidaTime from "./NoidaTime";
import WorkHeading from "./WorkHeading";
import Experience from "./Experience";
import ResumeLink from "./ResumeLink";
import MainNav from "./MainNav";
import { Icon } from "./Icon";
import Tabs, { ViewSwitch } from "./Tabs";
import Projects from "./Projects";
import type { CSSProperties } from "react";

const email = "mailto:ak831@snu.edu.in";
function Greeting() {
  const intro = "Hi, I'm";
  const name = "Arjun Kapoor";
  let elapsed = 0;
  let previous = "";

  function letters(text: string) {
    return Array.from(text, (letter, index) => {
      const duration = !previous ? 300 : previous === "," ? 280 : 85;
      const timing = { "--start": `${elapsed}ms`, "--duration": `${duration}ms` };
      elapsed += duration;
      previous = letter;
      return <span key={index} className="letter" style={timing as CSSProperties}>{letter}</span>;
    });
  }

  const opening = letters(intro);
  const signature = letters(name);
  return (
    <h1 aria-label={`${intro} ${name}`} style={{ "--typed": `${elapsed}ms` } as CSSProperties}>
      <span aria-hidden="true">{opening}</span>{" "}
      <span aria-hidden="true" className="signature">
        {signature}
        <svg viewBox="0 0 42 42">
          <path d="M5 22Q7 15 6 6M15 26Q23 15 28 12M21 36Q30 33 39 34" />
        </svg>
      </span>
    </h1>
  );
}

export default function Home() {
  return (
    <Tabs>
      <main id="top">
        <section className="landing" aria-label="Introduction">
          <div className="view-controls">
            <MainNav>
              <a href="#projects">Projects</a>
              <a href="#experience">Experience</a>
            </MainNav>
            <ViewSwitch current="home" />
            <ResumeLink />
          </div>

          <div className="intro-wrap">
            <div className="intro">
              <Greeting />
              <p>I build <a href="#projects">developer tools</a> and <a href="#experience">cloud infrastructure</a>.</p>
              <div className="contact">
                <a href={email}>Email me <Icon name="external" /></a>
                <a href="https://github.com/arjunkapoor19">GitHub <Icon name="external" /></a>
                <a href="https://www.linkedin.com/in/arjun-kapoor-8b540914b/">LinkedIn <Icon name="external" /></a>
                <NoidaTime />
              </div>
              <a href={email} className="availability">
                <span aria-hidden="true" />Open to work
              </a>
            </div>
          </div>
          <div className="landing-controls">
            <a href="#projects">Scroll <Icon name="down" /></a>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-6 sm:px-12">
          <section id="projects" aria-label="Projects" className="scroll-mt-8">
            <Projects />
          </section>
          <section id="experience" className="mt-24 scroll-mt-8 sm:mt-32">
            <WorkHeading title="Experience" count={2} />
            <Experience />
          </section>
        </div>
        <GameFooter />
      </main>
    </Tabs>
  );
}
