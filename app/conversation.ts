export const topics = {
  about: ["About Arjun", "Hey Cloude, tell me about Arjun"],
  whyl: ["Whyl", "Tell me about Arjun’s favourite project"],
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
  resume: ["Résumé", "Can I see Arjun’s résumé?"],
  unknown: ["Ask Cloude", "What can I ask you?"],
} as const;

export type Topic = keyof typeof topics;
export type Turn = { topic: Topic; question: string };
export type Chat = Turn[];

export function newChat(): Chat {
  return [{ topic: "about", question: topics.about[1] }];
}

const next: Partial<Record<Topic, Topic[]>> = {
  about: ["whyl", "experience", "skills"],
  whyl: ["experience", "projects", "skills"],
  experience: ["lambda", "catalyst", "projects"],
  projects: ["whyl", "terra", "store"],
  skills: ["projects", "experience", "education"],
  education: ["leadership", "experience", "skills"],
  leadership: ["education", "projects", "contact"],
  lambda: ["catalyst", "terra", "skills"],
  catalyst: ["lambda", "whyl", "skills"],
  terra: ["lambda", "store", "whyl"],
  store: ["terra", "whyl", "contact"],
  contact: ["resume", "experience", "projects"],
  unknown: ["about", "whyl", "experience"],
};

export function suggestions(chat: Chat): Topic[] {
  const latest = chat[chat.length - 1].topic;
  const preferred = next[latest] ?? [];
  const pool = new Set<Topic>([...preferred, "whyl", "experience", "projects", "skills",
    "education", "leadership", "contact", "resume", "terra", "store", "lambda", "catalyst"]);
  const seen = new Set(chat.map(turn => turn.topic));
  const fresh = [...pool].filter(topic => !seen.has(topic));
  const fallback: Topic[] = ["about", "projects", "contact"];
  return fresh.length ? fresh.slice(0, 3) : fallback.filter(topic => topic !== latest);
}

const matches: [Topic, RegExp][] = [
  ["resume", /\b(resume|cv|pdf)\b/],
  ["contact", /contact|e-?mail|reach|connect|in touch|hire|hiring him|linkedin|available|availability|open to work/],
  ["whyl", /whyl|(?:favou?rite|fav|best) (?:personal )?project|proudest|agent|provenance/],
  ["terra", /terra\s?make|drift detection/],
  ["store", /wall\s?street|poster|e-?commerce|store|razorpay/],
  ["lambda", /lambda\s?test|testmu|cloudfront|\bdns\b/],
  ["catalyst", /catalyst|recruit|hiring cycle|65%/],
  ["leadership", /leadership|entrepreneur|e-?cell|secretary|tech lead|outside of coding/],
  ["education", /education|college|university|school|graduat|study|studies|studying|degree|gpa|course/],
  ["experience", /experience|career|intern|employment|jobs?|worked|work history|work at|companies|where (?:has |did )?(?:he|arjun) work/],
  ["projects", /project|built|build|portfolio|github|demo|\bwork\b/],
  ["skills", /skills?|languages?|stack|technolog|framework|database|python|typescript|terraform|aws|\bcloud\b|devops|react|tools/],
  ["about", /^(hi|hello|hey|about|arjun)( cloude)?[ !?.]*$|who is (arjun|he)|about (arjun|him)|introduce|background|overview/],
];

export function identify(question: string): Topic {
  const exact = (Object.keys(topics) as Topic[]).find(key => topics[key][1] === question);
  if (exact) return exact;
  const text = question.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return matches.find(([, pattern]) => pattern.test(text))?.[0] ?? "unknown";
}
