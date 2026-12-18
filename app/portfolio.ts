export const email = "mailto:ak831@snu.edu.in";
export const github = "https://github.com/arjunkapoor19";
export const linkedin = "https://www.linkedin.com/in/arjun-kapoor-8b540914b/";
export const resume = "/Arjun-Kapoor.pdf";

export const projects = {
  whyl: {
    name: "Whyl", url: github + "/whyl",
    summary: "Arjun’s favourite project traces a line of AI-generated code back to its prompt, agent session, edits, tool calls and tests. Python and SQLite keep the history local.",
  },
  terra: {
    name: "TerraMake", url: github + "/terramake",
    summary: "A Python assistant that generates and reviews Terraform, scans for security issues and detects drift between configuration and deployment. Iterative user feedback helped it reach nearly 80% recommendation accuracy.",
  },
  store: {
    name: "TheWallStreet", url: "https://wall-street-posters.vercel.app",
    summary: "A premium poster shop built with Next.js, Zustand, Tailwind CSS and Supabase (PostgreSQL). It handles authentication, inventory, orders and Razorpay payments.",
  },
  indorra: {
    name: "Indorra", url: github + "/enlyn",
    summary: "A bottled water brand site that uses Three.js and GSAP for 3D product views and scroll animations. Businesses can submit white-label enquiries.",
  },
  dorm: {
    name: "DormDeals", url: github + "/dormdeals",
    summary: "A commission-free marketplace for Shiv Nadar University students built with Next.js, Payload and MongoDB.",
  },
  vault: {
    name: "VaultScope", url: "https://github.com/shivansh193/vaultscope",
    summary: "A Python and FastAPI platform for assessing IPsec VPN security. It reconstructs sessions from packets, classifies encrypted traffic and checks configurations against CVE-linked rules.",
  },
  release: {
    name: "ReleasePilot", url: github + "/ReleasePilot",
    summary: "A Python and Groq multi-agent system that checks deployment risk before releasing changes to AI agents. It detects behavioral regressions, including prompt drift and tool contract changes, and simulates runtime failures.",
  },
  flow: {
    name: "AgentFlow", url: github + "/agentflow-customer-support",
    summary: "A modular Python and JSON customer support system. Agents classify intent, retrieve relevant context from memory, resolve issues and handle escalations.",
  },
  cobi: {
    name: "CoBi-Former", url: null,
    summary: "A Python research project exploring transformer-based skin lesion classification on DermaMNIST, with context mixing, independent classification heads and background invariance.",
  },
} as const;
