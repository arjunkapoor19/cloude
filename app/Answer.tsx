import type { Topic } from "./conversation";

import { email, github, linkedin, projects, resume } from "./portfolio";
export { email, github, linkedin, resume } from "./portfolio";

function Lambda() {
  return <section>
    <h3>LambdaTest</h3>
    <small>DevOps Engineer Intern · Dec 2025 – Mar 2026</small>
    <p>Arjun brought 23+ CloudFront distributions and S3 resources under Terraform management. He also automated DNS changes for the migration to TestMuAI and worked on the AWS infrastructure behind LambdaTest’s AI agent.</p>
  </section>;
}

function Catalyst() {
  return <section>
    <h3>CatalystIQ</h3>
    <small>Software Development Intern · May – Sep 2025</small>
    <p>He built Python backend services, integrated APIs and improved data pipelines for a recruiting platform. That work helped reduce hiring cycle time by <strong>65%</strong>.</p>
  </section>;
}

export default function Answer({ topic }: { topic: Topic }) {
  switch (topic) {
    case "about":
      return <>
        <p><strong>Arjun Kapoor</strong> is a computer science student at Shiv Nadar University. He builds developer tools and cloud infrastructure.</p>
        <p>He’s worked on AWS infrastructure at <strong>LambdaTest</strong> and recruiting software at <strong>CatalystIQ</strong>. His favourite project is <strong>Whyl</strong>, a tool that lets you pick a line of AI-written code and see the prompt that led to it.</p>
      </>;
    case "whyl":
      return <>
        <p><strong>Whyl</strong> is Arjun’s favourite project. Ever found a strange line of AI-generated code and wondered what you asked for that made the agent write it?</p>
        <p>Pick that line and Whyl takes you back to the original prompt, the edit, and the tests the agent ran. You can follow the whole session without digging through old chats.</p>
      </>;
    case "whylHow":
      return <>
        <p>Whyl reads the session logs your coding agents already keep. It turns prompts, edits, tool calls, and test runs into a shared timeline, then matches the edits against the file you have now.</p>
        <p>Run <code>whyl blame shop.py:18</code> and you’ll see the turn that wrote line 18. Prefer clicking around? <code>whyl view</code> opens the same history in your browser.</p>
      </>;
    case "whylExample":
      return <>
        <p>In the Flask demo, one line replaces certain config values with <code>*****</code>. Why hide them?</p>
        <p>Whyl traces that line to a request to stop secrets from appearing in logs. You can see opencode edit the file, add a test, and run the suite. All 23 tests passed.</p>
      </>;
    case "whylGit":
      return <p><code>git blame</code> tells you which commit last changed a line. If you committed edits from three agents together, you’ll see your name on all of them. <strong>Whyl</strong> lets you look inside that commit and find the specific agent, prompt, and test run behind each recorded edit.</p>;
    case "whylStack":
      return <p>Arjun built Whyl in <strong>Python</strong> with <strong>SQLite</strong> for local history. Each agent has its own log format, so a small adapter translates it into the same set of events. That lets one viewer show sessions from several agents side by side.</p>;
    case "whylAgents":
      return <p>Whyl supports <strong>Claude Code, Codex, and opencode</strong>. You can use all three in the same file. Run <code>whyl blame shop.py</code> to see which agent wrote each line.</p>;
    case "whylPrivacy":
      return <p>Tracing works offline. Whyl stores history on your machine in <code>~/.whyl/history.db</code>. The optional <code>whyl explain</code> command asks your existing agent CLI for a summary, so that step can send data to its provider. You can skip it and still see the original records.</p>;
    case "whylSetup":
      return <>
        <p>With Python 3.9+ and uv installed, run these commands in your terminal.</p>
        <p><code className="break-all">uv tool install git+https://github.com/arjunkapoor19/whyl</code><br /><code>whyl setup</code></p>
        <p>Setup adds hooks to capture edits made through shell commands. Then work with your agent as usual and run <code>whyl view</code> in the project to explore the changes.</p>
      </>;
    case "whylRepo":
      return <p>Here’s <a href={github + "/whyl"} target="_blank" rel="noreferrer">Whyl on GitHub ↗</a>. It’s MIT-licensed. The README walks through a real Flask edit and shows how to run it locally.</p>;
    case "whylLimits":
      return <p>Whyl can only trace what the session records capture. If it can’t match a line, it marks it as <strong>untracked</strong>. Even with a match, the timeline shows what happened around the edit. You still have to judge whether the change made sense.</p>;
    case "whylMore":
      return <p>I don’t have that detail about Whyl. I can walk you through a real edit, explain how it tracks changes, or show you <a href={github + "/whyl"} target="_blank" rel="noreferrer">the source ↗</a>.</p>;
    case "whylDemo":
      return <>
        <p>Here’s Whyl tracing a change in Flask back to the agent session that made it.</p>
        <figure>
          <video controls playsInline preload="none" poster="/whyl.png" src="/whyl.mp4"
            width={1000} height={626} aria-label="Whyl demo tracing a Flask change to its original prompt and tests" />
          <figcaption>Whyl · Project demo <a href={github + "/whyl"} target="_blank" rel="noreferrer">View on GitHub ↗</a></figcaption>
        </figure>
      </>;
    case "experience":
      return <>
        <p>Arjun has done two engineering internships, one in cloud infrastructure and one in backend development.</p>
        <Lambda /><Catalyst />
      </>;
    case "lambda": return <Lambda />;
    case "catalyst": return <Catalyst />;
    case "projects":
      return <>
        <p>Here are nine projects from Arjun’s portfolio. Pick one and I can tell you more about it.</p>
        <ul>
          {Object.values(projects).map(({ name, url, summary }) => (
            <li key={name}>
              {url ? <a href={url} target="_blank" rel="noreferrer">{name} ↗</a> : <strong>{name}</strong>}
              {" · "}{summary.split(". ")[0].replace(/\.$/, "")}.
            </li>
          ))}
        </ul>
      </>;
    case "terra":
    case "store":
    case "indorra":
    case "dorm":
    case "vault":
    case "release":
    case "flow":
    case "cobi": {
      const { name, summary, url } = projects[topic];
      return <>
        <p><strong>{name}</strong></p>
        <p>{summary}</p>
        {url && <p><a href={url} target="_blank" rel="noreferrer">Explore {name} ↗</a></p>}
      </>;
    }
    case "compare":
      return <p><strong>Whyl</strong> helps developers investigate an edit that already happened. <strong>ReleasePilot</strong> helps teams decide whether to ship an agent change by checking for regressions and simulating failures.</p>;
    case "backend":
      return <p>Arjun has relevant backend experience. At CatalystIQ he built Python services, integrated APIs and improved data pipelines. For a concrete example of his project work, TheWallStreet handles inventory, orders and payments with Supabase and Razorpay.</p>;
    case "thanks":
      return <p>You’re welcome! If you’d like to follow up with Arjun, here’s <a href={email}>his email</a>.</p>;
    case "skills":
      return <>
        <p>Arjun uses Python for backend services and developer tools, TypeScript for web apps, and Terraform for cloud infrastructure.</p>
        <ul>
          <li><strong>Languages</strong> — Python, Java, C, JavaScript, TypeScript and SQL</li>
          <li><strong>Web</strong> — React, Next.js, Node.js, Express, tRPC and Tailwind CSS</li>
          <li><strong>Cloud and DevOps</strong> — AWS, Terraform, Docker, Jenkins and Linux</li>
          <li><strong>Data</strong> — PostgreSQL, MongoDB, Supabase, Firestore, NumPy and Pandas</li>
        </ul>
      </>;
    case "education":
      return <p>Arjun is pursuing a <strong>B.Tech in Computer Science</strong> at Shiv Nadar University in Greater Noida. He expects to graduate in May 2028. His GPA is 7.78, and his coursework includes data structures and algorithms, object-oriented programming and cloud computing.</p>;
    case "leadership":
      return <p>Arjun is the <strong>secretary of Shiv Nadar University’s Entrepreneurship Cell</strong> for the April 2026 – April 2027 term. Before that, he was the cell’s tech lead from August 2025 to April 2026.</p>;
    case "contact":
      return <>
        <p>Arjun is open to work. You can email him at <a href={email}>ak831@snu.edu.in</a> or connect on <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>.</p>
        <p>You can also browse his code on <a href={github} target="_blank" rel="noreferrer">GitHub ↗</a>.</p>
      </>;
    case "resume":
      return <p>Here’s <a href={resume} target="_blank" rel="noreferrer">Arjun’s one-page résumé ↗</a> with his experience, education, technical skills, projects and leadership roles.</p>;
    case "unknown":
      return <p>I don’t have a prepared answer for that. I can walk you through Arjun’s projects, experience, education and skills, or share <a href={email}>his email</a> so you can ask him directly.</p>;
  }
}
