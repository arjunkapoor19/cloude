import { Icon } from "./Icon";
import styles from "./ProjectGrid.module.css";

const repositories = [
  {
    name: "DormDeals",
    href: "https://github.com/arjunkapoor19/dormdeals",
    description: "A commission-free marketplace for Shiv Nadar University students.",
    platform: "Next.js",
    tool: "Payload",
    symbol: [
      ".333333333.",
      ".322332233.",
      "33223322333",
      "33223322333",
      ".44.444.44.",
      ".3.......3.",
      ".3.33.44.3.",
      ".3.33.44.3.",
      ".3....44.3.",
      ".444444444.",
      "...........",
    ],
  },
  {
    name: "VaultScope",
    href: "https://github.com/shivansh193/vaultscope",
    description: "AI-powered IPsec VPN security assessment platform featuring packet-level analysis, encrypted traffic classification, and CVE-linked vulnerability detection.",
    platform: "Python",
    tool: "FastAPI",
    symbol: [
      "....343....",
      "..3432343..",
      "43333333334",
      "43222233.34",
      "4322233.334",
      "433.33.3344",
      ".433..3344.",
      ".443333344.",
      "..4433344..",
      "....444....",
      ".....4.....",
    ],
  },
  {
    name: "ReleasePilot",
    href: "https://github.com/arjunkapoor19/ReleasePilot",
    description: "A multi-agent release intelligence system that detects behavioral regressions, simulates runtime failures, and assesses deployment risks in AI agent systems.",
    platform: "Python",
    tool: "Groq",
    symbol: [
      ".......2344",
      "......23334",
      ".....23..34",
      "....23..333",
      "..32223334.",
      ".34322334..",
      "44.432344..",
      "...14344...",
      ".23..44....",
      "23.1.4.....",
      "3..........",
    ],
  },
  {
    name: "AgentFlow",
    href: "https://github.com/arjunkapoor19/agentflow-customer-support",
    description: "A modular multi-agent customer support system that automates intent classification, contextual memory retrieval, issue resolution, and escalation handling.",
    platform: "Python",
    tool: "JSON",
    symbol: [
      "...........",
      "..3333333..",
      ".322222223.",
      "32233333334",
      "323.3.3.334",
      "32333333334",
      ".333333334.",
      "..4444444..",
      "..34.......",
      "..4........",
      "...........",
    ],
  },
  {
    name: "CoBi-Former",
    description: "A transformer-based skin lesion classification architecture exploring context mixing, independent classification heads, and background invariance on DermaMNIST.",
    platform: "Python",
    tool: "DermaMNIST",
    symbol: [
      "...........",
      ".....2.....",
      "..1.....1..",
      "...34443...",
      ".34.343.43.",
      "43.34.43.34",
      ".34.343.43.",
      "...34443...",
      "..1.....1..",
      ".....2.....",
      "...........",
    ],
  },
];

// Each digit sets the shade of a square in the 11 × 11 illustration.
const greens = ["", "#9be9a8", "#40c463", "#289653", "#11683b"];

function PixelArt({ symbol }: { symbol: string[] }) {
  return (
    <div className={styles.art} aria-hidden="true">
      <svg viewBox="0 0 110 110">
        {symbol.map((row, y) => Array.from(row, (cell, x) =>
          cell !== "." && (
            <rect key={y * 11 + x} x={x * 10 + 1} y={y * 10 + 1} width="8" height="8"
              rx="1.6" fill={greens[Number(cell)]} />
          )
        ))}
      </svg>
    </div>
  );
}

export default function ProjectGrid() {
  return (
    <ul className={styles.grid} aria-label="Project repositories">
      {repositories.map(({ name, href, description, platform, tool, symbol }) => {
        const Tile = href ? "a" : "article";
        return (
          <li key={name}>
            <Tile className={styles.tile} href={href}>
              <PixelArt symbol={symbol} />
              <div className={styles.details}>
                <h2>{name}</h2>
                <p>{description}</p>
                <span className={styles.stack} data-platform={platform}>{platform} · {tool}</span>
              </div>
              <span className={styles.status}>
                {href ? <Icon name="external" /> : "Private"}
              </span>
            </Tile>
          </li>
        );
      })}
    </ul>
  );
}
