import ResumeLink from "./ResumeLink";
import MainNav from "./MainNav";
import { Icon } from "./Icon";
import Tabs, { ViewSwitch } from "./Tabs";
import Projects from "./Projects";
import type { CSSProperties } from "react";

const jobs = [
  {
    company: "LambdaTest",
    role: "DevOps Engineer Intern",
    dates: "Dec 2025 — Mar 2026",
    summary: "Brought 23+ CloudFront distributions and S3 resources under Terraform management. Automated DNS changes for the move to TestMuAI.",
  },
  {
    company: "CatalystIQ",
    role: "Software Development Intern",
    dates: "May 2025 — Sep 2025",
    summary: "Built Python services and data pipelines for a recruiting platform, helping cut hiring cycle time by 65%.",
  },
];

const email = "mailto:ak831@snu.edu.in";
const social = "inline-flex items-center gap-1 font-medium hover:text-blue-700 hover:underline underline-offset-4";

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
              <a href="#experience">Experience</a>
              <a href="#projects">Projects</a>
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
              </div>
              <a href={email} className="availability">
                <span aria-hidden="true" />Open to work
              </a>
            </div>
          </div>
          <div className="landing-controls">
            <a href="#experience">Scroll <Icon name="down" /></a>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-6 sm:px-12">
          <section id="experience" className="scroll-mt-8">
            <h2 className="border-b border-black/15 pb-5 text-2xl font-semibold tracking-tight">Experience</h2>
            {jobs.map(job => (
              <article key={job.company} className="grid gap-3 border-b border-black/10 py-7 md:grid-cols-[1fr_2fr_auto] md:gap-7">
                <h3 className="text-xl font-semibold tracking-tight">{job.company}</h3>
                <div>
                  <p className="font-medium">{job.role}</p>
                  <p className="mt-2 leading-relaxed text-zinc-600">{job.summary}</p>
                </div>
                <p className="pt-1 font-mono text-xs text-zinc-600">{job.dates}</p>
              </article>
            ))}
          </section>

          <Projects />
          <footer className="flex flex-wrap justify-between gap-4 py-8 text-sm">
            <a className={social} href={email}>ak831@snu.edu.in <Icon name="external" /></a>
            <a className={social} href="#top">Back to top <Icon name="up" /></a>
          </footer>
        </div>
      </main>
    </Tabs>
  );
}
