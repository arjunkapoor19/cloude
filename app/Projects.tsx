import { Icon } from "./Icon";
import Image from "next/image";

const projects = [
  {
    name: "TerraMake",
    href: "https://github.com/arjunkapoor19/terramake",
    category: "Infrastructure",
    stack: "Python · Terraform",
    preview: (
      <div className="flex aspect-[4/3] flex-col justify-center gap-3 bg-[#141719] px-5 font-mono text-xs text-white">
        <span className="text-xl text-lime-300">⚡ TerraMake</span>
        <span>$ python main.py review<br />&nbsp; data/sample_input.json</span>
        <span className="text-lime-300">▊</span>
      </div>
    ),
  },
  {
    name: "TheWallStreet",
    href: "https://wall-street-posters.vercel.app",
    category: "E-commerce",
    stack: "Next.js · Supabase",
    preview: <Image src="/wallstreet.png" width={320} height={248} alt="" className="h-auto w-full" />,
  },
];

export default function Projects() {
  return (
    <section id="projects" aria-label="Projects" className="mt-24 scroll-mt-8">
      <article>
        <div className="overflow-hidden bg-linear-to-br from-[#bec6f9] via-[#8e9aec] to-[#4956be] p-[5%] sm:px-[12%] sm:py-[7%]">
          <video
            controls
            playsInline
            preload="none"
            aria-label="Whyl demo tracing a line of Flask code to its original prompt, edit and tests"
            poster="/whyl.png"
            src="/whyl.mp4"
            width="1000"
            height="626"
            className="w-full rounded-md shadow-[0_24px_64px_-16px_#10154b99]"
          />
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-5xl font-medium tracking-[-0.065em] sm:text-7xl">
            <a className="group inline-flex items-center gap-3 hover:text-blue-700" href="https://github.com/arjunkapoor19/whyl">
              Whyl <span className="text-[0.55em] motion-safe:transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"><Icon name="external" /></span>
            </a>
          </h2>
          <p className="text-sm text-zinc-600">Developer tools &nbsp; / &nbsp; Python · SQLite</p>
        </div>
        <p className="mt-3 max-w-xl text-lg tracking-tight text-zinc-600">
          Pick a line of code and see which AI agent wrote it, what you asked for and how the agent tested the change.
        </p>
      </article>

      <h2 className="mt-20 mb-6 text-sm sm:mt-28">( More projects )</h2>
      <ul className="border-b border-black/20">
        {projects.map(({ name, href, category, stack, preview }) => (
          <li key={name} className="border-t border-black/20">
            <a href={href} className="group relative grid grid-cols-[1fr_auto] items-center gap-y-2 py-7 sm:py-10 lg:grid-cols-[1fr_10rem_12rem_auto]">
              <h3 className="text-[clamp(2rem,5vw,3.75rem)] leading-tight font-medium tracking-[-0.065em] motion-safe:transition-transform lg:group-hover:translate-x-3">
                {name}
              </h3>
              <span className="col-start-1 row-start-2 text-sm text-zinc-600 lg:col-auto lg:row-auto">
                {category}<span className="lg:hidden"> &nbsp;/&nbsp; {stack}</span>
              </span>
              <span className="hidden text-sm text-zinc-600 lg:block">{stack}</span>
              <span aria-hidden="true" className="col-start-2 row-start-1 text-3xl motion-safe:transition-transform group-hover:rotate-45 lg:col-auto lg:row-auto"><Icon name="external" /></span>
              <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-[47%] z-10 hidden w-56 -translate-x-1/2 -translate-y-1/2 scale-90 -rotate-6 opacity-0 shadow-xl motion-safe:transition-all motion-safe:duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 lg:block">
                {preview}
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
