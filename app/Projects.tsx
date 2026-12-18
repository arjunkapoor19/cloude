import ProjectGrid from "./ProjectGrid";
import { Icon } from "./Icon";
import Image from "next/image";

const projects = [
  {
    name: "TerraMake",
    href: "https://github.com/arjunkapoor19/terramake",
    category: "Infrastructure",
    description: "Tool which automatically generates, reviews, and optimizes Terraform infrastructure through an adaptive feedback loop.",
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
    description: "Full-stack e-commerce platform for posters, built with Next.js, Supabase, Zustand, and Tailwind CSS.",
    stack: "Next.js · Tailwind · Supabase · Zustand · Typescript",
    preview: <Image src="/wallstreet.png" width={320} height={248} alt="" className="h-auto w-full" />,
  },
  {
    name: "Indorra",
    href: "https://github.com/arjunkapoor19/enlyn",
    category: "3D web",
    stack: "Three.js · GSAP",
    description: "(Under Construction) Bottled water brand website for a client, featuring a 3D GSAP model.",
    preview: (
      <Image src="/indorra-logo.png" width={224} height={168} alt="" unoptimized
        className="aspect-[4/3] w-full bg-white object-cover" />
    ),
  },
];

export default function Projects() {
  return (
    <>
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
          Know why each line was written. A local-first observability tool for agentic coding that traces individual lines of AI-generated code back to agent sessions, prompts, tool calls, and execution history.
        </p>
      </article>

      <p className="mt-20 mb-6 text-sm sm:mt-28">( More projects )</p>
      <ProjectList />
      <ProjectGrid />
    </>
  );
}

function ProjectList() {
  return (
    <ul className="border-b border-black/20">
      {projects.map(({ name, href, category, stack, description, preview }) => (
        <li key={name} className="border-t border-black/20">
          <a href={href} className="group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-y-2 py-7 sm:py-10 lg:grid-cols-[1fr_10rem_12rem_auto]">
            <h2 className="text-[clamp(1.75rem,5vw,3.25rem)] leading-tight font-medium tracking-[-0.065em] motion-safe:transition-transform lg:group-hover:translate-x-3">
              {name}
            </h2>
            <span className="col-start-1 row-start-2 text-sm text-zinc-600 lg:col-auto lg:row-auto">
              {category}<span className="lg:hidden"> &nbsp;/&nbsp; {stack}</span>
            </span>
            <span className="hidden text-sm text-zinc-600 lg:block">{stack}</span>
            <span aria-hidden="true" className="col-start-2 row-start-1 lg:col-auto lg:row-auto">
              <span className="inline-block text-3xl motion-safe:transition-transform group-hover:rotate-45"><Icon name="external" /></span>
            </span>
            <p className="col-span-full max-w-2xl text-[15px] leading-relaxed text-zinc-600 sm:text-base">{description}</p>
            {preview && <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-[47%] z-10 hidden w-56 -translate-x-1/2 -translate-y-1/2 scale-90 -rotate-6 overflow-hidden rounded-2xl opacity-0 shadow-xl motion-safe:transition-all motion-safe:duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 lg:block">
              {preview}
            </div>}
          </a>
        </li>
      ))}
    </ul>
  );
}
