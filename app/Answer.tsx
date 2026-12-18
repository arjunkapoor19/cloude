import type { Topic } from "./conversation";

export const email = "mailto:ak831@snu.edu.in";
export const github = "https://github.com/arjunkapoor19";
export const linkedin = "https://www.linkedin.com/in/arjun-kapoor-8b540914b/";
export const resume = "/Arjun-Kapoor.pdf";
const store = "https://wall-street-posters.vercel.app";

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
        <p>Arjun’s favourite project is <strong>Whyl</strong>. It answers a question that comes up when you’re reading AI-generated code. <em>Why did the agent write this line?</em></p>
        <p>Pick a line and Whyl shows the original prompt, the agent’s edits and the tests it ran. Arjun built it with Python and SQLite so the history stays on your machine.</p>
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
        <p>Three projects give a good picture of what Arjun likes to build.</p>
        <ul>
          <li><a href={github + "/whyl"} target="_blank" rel="noreferrer">Whyl ↗</a> traces AI-written code back to the conversation and tests behind it.</li>
          <li><a href={github + "/terramake"} target="_blank" rel="noreferrer">TerraMake ↗</a> generates and reviews Terraform configurations.</li>
          <li><a href={store} target="_blank" rel="noreferrer">TheWallStreet ↗</a> is a poster store with checkout, inventory tracking and order management.</li>
        </ul>
      </>;
    case "terra":
      return <>
        <p><strong>TerraMake</strong> helps developers write and check Terraform configurations. It scans for security issues and detects drift when deployed infrastructure differs from the configuration.</p>
        <p>Arjun used feedback from users to improve its recommendations, reaching nearly 80% accuracy. <a href={github + "/terramake"} target="_blank" rel="noreferrer">Explore TerraMake ↗</a></p>
      </>;
    case "store":
      return <>
        <p>Arjun built <strong>TheWallStreet</strong> with Next.js, PostgreSQL and Supabase. It handles authentication, inventory, orders and Razorpay payments.</p>
        <p><a href={store} target="_blank" rel="noreferrer">Visit the poster store ↗</a></p>
      </>;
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
