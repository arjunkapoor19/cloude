import Tabs, { ViewSwitch } from "./Tabs";
import Projects from "./Projects";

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

function Heading({ number, children }: { number: string; children: string }) {
  return (
    <h2 className="flex items-center gap-4 border-b border-black/15 pb-5 text-2xl font-semibold tracking-tight">
      <span className="font-mono text-xs font-normal tracking-normal text-blue-700">/{number}</span>
      {children}
    </h2>
  );
}

const email = "mailto:ak831@snu.edu.in";
const social = "inline-flex items-center gap-1 font-medium hover:text-blue-700 hover:underline underline-offset-4";

export default function Home() {
  return (
    <Tabs>
      <main id="top">
        <section className="landing" aria-label="Introduction">
          <header className="landing-nav">
            <a href="#top" className="monogram" aria-label="Arjun Kapoor home">
              <svg viewBox="0 0 50 32" width="50" height="32" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M0 32 14 0H21L30 32H23L21 25H10L7 32ZM12.5 19H19.5L16.8 9Z" />
                <path d="M23 16 36 0H44L31 15 50 32H40L24 18Z" />
              </svg>
            </a>
            <ViewSwitch current="home" />
            <nav aria-label="Main">
              <a href="#experience">Experience</a>
              <a href="#projects">Projects</a>
              <a className="resume" href="/Arjun-Kapoor.pdf">Résumé ↗</a>
            </nav>
          </header>

          <div className="intro-wrap">
            <div className="intro">
              <h1>Hi, I’m <span>Arjun Kapoor<svg viewBox="0 0 42 42" aria-hidden="true">
                <path d="M5 22Q7 15 6 6M15 26Q23 15 28 12M21 36Q30 33 39 34" />
              </svg></span></h1>
              <p>I build <a href="#projects">developer tools</a> and <a href="#experience">cloud infrastructure</a>.</p>
              <div className="contact">
                <a href={email}>Email me ↗</a>
                <a href="https://github.com/arjunkapoor19">GitHub ↗</a>
                <a href="https://www.linkedin.com/in/arjun-kapoor-8b540914b/">LinkedIn ↗</a>
              </div>
              <a href={email} className="availability">
                <span aria-hidden="true" />Open to work
              </a>
            </div>
          </div>
          <div className="landing-controls">
            <a href="#experience">Scroll ↓</a>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-6 sm:px-12">
          <section id="experience" className="scroll-mt-8">
            <Heading number="01">Experience</Heading>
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
          <footer className="mt-12 flex flex-wrap justify-between gap-4 border-t border-black/15 py-8 text-sm">
            <a className={social} href={email}>ak831@snu.edu.in ↗</a>
            <a className={social} href="#top">Back to top ↑</a>
          </footer>
        </div>
      </main>
    </Tabs>
  );
}
