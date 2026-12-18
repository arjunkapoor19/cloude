export const topics = {
  about: ["About Arjun", "Hey Cloude, tell me about Arjun"],
  whyl: ["Whyl", "Tell me about Arjun’s favourite project"],
  whylHow: ["How it works", "How does it trace a line back to a prompt?"],
  whylExample: ["Example", "Show me a real example"],
  whylGit: ["Git blame", "How is it different from git blame?"],
  whylStack: ["Whyl stack", "What’s Whyl built with?"],
  whylAgents: ["Supported agents", "Which coding agents work with Whyl?"],
  whylPrivacy: ["Local history", "Does my code leave my machine?"],
  whylSetup: ["Setup", "How do I try Whyl?"],
  whylRepo: ["Source code", "Where’s the Whyl repo?"],
  whylLimits: ["Limitations", "What if it can’t trace a line?"],
  whylDemo: ["Demo", "Can I watch the Whyl demo?"],
  whylMore: ["More about Whyl", "What else can I ask about Whyl?"],
  experience: ["Experience", "Tell me about Arjun’s experience"],
  projects: ["Projects", "What else has Arjun built?"],
  skills: ["Technical skills", "What’s in his tech stack?"],
  education: ["Education", "Where does Arjun study?"],
  leadership: ["Leadership", "What does he do outside of coding?"],
  contact: ["Contact", "How can I get in touch with Arjun?"],
  lambda: ["LambdaTest", "What did he do at LambdaTest?"],
  catalyst: ["CatalystIQ", "What did he build at CatalystIQ?"],
  terra: ["TerraMake", "How does TerraMake work?"],
  store: ["TheWallStreet", "Show me his poster store"],
  indorra: ["Indorra", "Tell me about Indorra"],
  dorm: ["DormDeals", "What is DormDeals?"],
  vault: ["VaultScope", "How does VaultScope work?"],
  release: ["ReleasePilot", "What does ReleasePilot do?"],
  flow: ["AgentFlow", "Tell me about AgentFlow"],
  cobi: ["CoBi-Former", "What is CoBi-Former?"],
  compare: ["Agent tools", "Compare Whyl and ReleasePilot"],
  backend: ["Backend", "Would Arjun be a good fit for a backend internship?"],
  thanks: ["Thanks", "Thank you"],
  resume: ["Résumé", "Can I see Arjun’s résumé?"],
  unknown: ["Ask Cloude", "What can I ask you?"],
} as const;

export type Topic = keyof typeof topics;
export type Turn = { topic: Topic; question: string; answer?: string };
export type Chat = Turn[];

export function newChat(): Chat {
  return [{ topic: "about", question: topics.about[1] }];
}

const next: Partial<Record<Topic, Topic[]>> = {
  about: ["whyl", "experience", "skills"],
  whyl: ["whylHow", "whylDemo", "whylGit"],
  whylDemo: ["whylExample", "whylAgents", "whylSetup"],
  whylHow: ["whylExample", "whylLimits", "whylStack"],
  whylSetup: ["whylAgents", "whylPrivacy", "whylRepo"],
  whylExample: ["whylDemo", "whylGit", "whylSetup"],
  experience: ["lambda", "catalyst", "projects"],
  projects: ["whyl", "terra", "store"],
  skills: ["projects", "experience", "education"],
  education: ["leadership", "experience", "skills"],
  leadership: ["education", "projects", "contact"],
  lambda: ["catalyst", "terra", "skills"],
  catalyst: ["lambda", "whyl", "skills"],
  terra: ["lambda", "store", "whyl"],
  store: ["dorm", "indorra", "contact"],
  indorra: ["store", "dorm", "skills"],
  dorm: ["store", "indorra", "skills"],
  vault: ["terra", "release", "skills"],
  release: ["compare", "flow", "whyl"],
  flow: ["release", "whyl", "catalyst"],
  cobi: ["vault", "education", "skills"],
  compare: ["whyl", "release", "flow"],
  backend: ["catalyst", "store", "skills"],
  contact: ["resume", "experience", "projects"],
  unknown: ["about", "whyl", "experience"],
};

const whylQuestions: Topic[] = [
  "whylHow", "whylExample", "whylAgents", "whylPrivacy", "whylSetup",
  "whylStack", "whylGit", "whylLimits", "whylDemo", "whylRepo",
];

export function suggestions(chat: Chat): Topic[] {
  const latest = chat[chat.length - 1].topic;
  const preferred = next[latest] ?? [];
  const related = latest.startsWith("whyl") ? whylQuestions : [];
  const pool = new Set<Topic>([...preferred, ...related, "whyl", "experience", "projects", "skills",
    "education", "leadership", "contact", "resume", "terra", "store", "lambda", "catalyst",
    "dorm", "vault", "indorra", "release", "flow", "cobi"]);
  const seen = new Set(chat.map(turn => turn.topic));
  const fresh = [...pool].filter(topic => !seen.has(topic));
  const fallback: Topic[] = ["about", "projects", "contact"];
  return fresh.length ? fresh.slice(0, 3) : fallback.filter(topic => topic !== latest);
}

const matches: [Topic, RegExp][] = [
  ["thanks", /^(?:thanks|thank you|thx)(?: cloude)?$/],
  ["indorra", /indorra|enlyn/],
  ["dorm", /dorm ?deals/],
  ["vault", /vault ?scope/],
  ["release", /release ?pilot/],
  ["flow", /agent ?flow/],
  ["cobi", /cobi[ -]?former/],
  ["backend", /backend.*(?:intern|fit|role)|(?:fit|hire).*backend/],
  ["resume", /\b(resume|cv|pdf)\b/],
  ["contact", /contact|e-?mail|reach|connect|in touch|hire|hiring him|linkedin|available|availability|open to work/],
  ["terra", /terra\s?make|drift detection/],
  ["store", /wall\s?street|poster|e-?commerce|\bstore\b|razorpay/],
  ["lambda", /lambda\s?test|testmu|cloudfront|\bdns\b/],
  ["catalyst", /catalyst|recruit|hiring cycle|65%/],
  ["leadership", /leadership|entrepreneur|e-?cell|secretary|tech lead|outside of coding/],
  ["education", /education|college|university|school|graduat|study|studies|studying|degree|gpa|course/],
  ["experience", /experience|career|intern|employment|jobs?|worked|work history|work at|companies|where (?:has |did )?(?:he|arjun) work/],
  ["projects", /project|built|build|portfolio|github|demo|\bwork\b/],
  ["skills", /skills?|languages?|stack|technolog|framework|database|python|typescript|terraform|aws|\bcloud\b|devops|react|tools/],
  ["about", /^(hi|hello|hey|about|arjun)( cloude)?[ !?.]*$|^(?:arjun kapoor|arjun)$|who is (arjun|he)|about (arjun|him)|introduce|background|overview/],
];

const whylIntents: [Topic, RegExp][] = [
  ["whylGit", /git blame|compare.*git|different.*git|vs git/],
  ["whylPrivacy", /privac|private|local|offline|leave|upload|send|server|api key|external|cloud\b|secure|where.*(?:data|saved|store|history)|llm/],
  ["whylLimits", /limit|untracked|missing|can't trace|cannot trace|no logs|accurate|wrong|reliable|drawback/],
  ["whylAgents", /claude|codex|opencode|which.*agent|what.*agent|supported agents|compatible agents|support.*agent|^agents?$/],
  ["whylSetup", /install|set ?up|get started|\btry\b|run it|how.*use it|requirements|start using/],
  ["whylRepo", /github|\brepo\b|repository|source code|open[- ]source|link|license/],
  ["whylDemo", /demo|video|watch|in action/],
  ["whylExample", /example|flask|walk me through|use case|scenario|show me|\btests?\b/],
  ["whylStack", /stack|technolog|language|(?:built|made|written) (with|in|on|using)|use to build|python|sqlite|database|dependencies/],
  ["whylHow", /how (?:does|do|is|did|it).*?(?:work|build|built|do that)|trace|track|under the hood|technical|architecture|prompt|session|tool call|history|blame|provenance/],
  ["whylGit", /\bwhy\b|problem|useful|point of|motivation|inspiration/],
];

export function identify(question: string, chat: Chat = []): Topic {
  const exact = (Object.keys(topics) as Topic[]).find(key => topics[key][1] === question);
  if (exact) return exact;
  const text = question.trim().toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/’/g, "'").replace(/[?!.]+$/, "");
  const named = /\bwhyl\b|(?:favou?rite|fav|best) (?:personal )?project|proudest|provenance|ai observability|coding agent history/.test(text);
  const general = matches.find(([, pattern]) => pattern.test(text))?.[0];
  const following = chat.at(-1)?.topic.startsWith("whyl");
  if (named && general === "release") return "compare";
  if (general && ["indorra", "dorm", "vault", "release", "flow", "cobi", "thanks", "backend"].includes(general)) return general;
  const last = chat.at(-1);
  const ordinal = /\b(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)\b/.exec(text);
  if (ordinal && last && !last.answer && !named) {
    const list: Topic[] = last.topic === "experience" ? ["lambda", "catalyst"]
      : last.topic === "projects" ? ["whyl", "terra", "store", "indorra", "dorm", "vault", "release", "flow", "cobi"] : [];
    const item = list["first second third fourth fifth sixth seventh eighth ninth".split(" ").indexOf(ordinal[1])];
    if (item) return item;
  }
  if (!named && !following) return general ?? "unknown";

  // Explicit changes of subject take precedence over short project follow-ups.
  if (!named && (general === "resume" || general === "contact" ||
    /tell me about arjun|\bhis\b|projects?|portfolio|experience|internship|education|skills?|lambda ?test|catalyst|terra ?make|wall ?street|poster|what else has he|where.*arjun|who is arjun/.test(text))) {
    return general ?? "unknown";
  }

  const detail = text.replace(/\bwhyl\b/g, "it");
  if (/^(?:tell me more about it|more about it)$/.test(detail)) return "whylHow";
  if (following && /^(?:ok(?:ay)?[,]? )?(?:tell me more|more|go on|go deeper|what else|continue|elaborate|yes|sure)$/.test(detail)) {
    return suggestions(chat).find(topic => topic.startsWith("whyl")) ?? "whylMore";
  }
  const intent = whylIntents.find(([, pattern]) => pattern.test(detail))?.[0];
  if (intent) return intent;
  if (detail === "it" || /what('s| is| exactly is) it|what does it do|tell me about it|explain it|about it|what is this/.test(detail)
    || /favou?rite|proudest|best project|fav project|overview|who built|who made|ai observability/.test(text)) return "whyl";
  return named ? "whylMore" : general ?? "whylMore";
}

// Only bypass the model for explicit, standalone requests. Broad keyword
// matches are useful for suggestions and fallback, not for nuanced questions.
export function isDirect(question: string, topic: Topic) {
  const text = question.toLowerCase().trim().replace(/[.!?]+$/, "");
  if (topic === "unknown" || topic === "whylMore") return false;
  return topics[topic][1].toLowerCase().replace(/[.!?]+$/, "") === text ||
    /^(?:hi|hello|hey|thanks|thank you|thx)(?: cloude)?$/.test(text) ||
    /^(?:(?:show me|tell me about|what is|who is|what are|what's) )?(?:(?:his|arjun['’]s) )?(?:arjun|arjun kapoor|projects|internships|experience|skills|education|contact|email|résumé|resume|cv|whyl|whyl demo|terramake|thewallstreet|wallstreet|indorra|dormdeals|vaultscope|releasepilot|agentflow|cobi-former|lambdatest|catalystiq)$/.test(text);
}
