"use client";

import { useEffect, useRef, useState } from "react";
import Answer, { email, github, resume } from "./Answer";
import { Icon, Sun, type IconName } from "./Icon";
import { identify, newChat, suggestions, topics, type Chat, type Topic } from "./conversation";

const explore: [Topic, IconName][] = [
  ["projects", "folder"], ["experience", "briefcase"], ["skills", "code"],
  ["education", "school"], ["contact", "mail"],
];
const storageKey = "cloude.sessions.v1";
type History = { chats: Chat[]; current: number };

function readHistory(): History | null {
  try {
    const value = JSON.parse(sessionStorage.getItem(storageKey) ?? "null") as History;
    if (Array.isArray(value?.chats) && Number.isInteger(value.current) && value.chats[value.current]
      && value.chats.every(chat => Array.isArray(chat) && chat.length > 0 &&
        chat.every(turn => Object.hasOwn(topics, turn.topic) && typeof turn.question === "string"))) {
      return value;
    }
  } catch { /* Storage is optional in private browsing. */ }
  return null;
}

function CopyAnswer() {
  const [status, setStatus] = useState("Copy answer");
  useEffect(() => {
    if (status === "Copy answer") return;
    const timer = setTimeout(() => setStatus("Copy answer"), 1800);
    return () => clearTimeout(timer);
  }, [status]);
  return (
    <button className="copy" title={status} aria-label={status} onClick={async event => {
      const content = event.currentTarget.closest("article")!.querySelector<HTMLElement>(".prose")!;
      try {
        await navigator.clipboard.writeText(content.innerText);
        setStatus("Copied");
      } catch { setStatus("Select the text to copy"); }
    }}>
      <Icon name={status === "Copied" ? "check" : "copy"} />
      {status !== "Copy answer" && <span role="status">{status}</span>}
    </button>
  );
}

export default function Cloude({ switcher }: { switcher: React.ReactNode }) {
  const [history, setHistory] = useState<History>(() => ({ chats: [newChat()], current: 0 }));
  const { current, chats } = history;
  const chat = chats[current];
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [draft, setDraft] = useState("");
  const thread = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const saved = readHistory();
    if (saved) setHistory(saved);
  }, []);

  useEffect(() => {
    if (chat.length === 1) thread.current!.scrollTop = 0;
    else thread.current!.querySelector("article:last-of-type")?.scrollIntoView({ block: "start" });
  }, [chat]);

  useEffect(() => {
    if (drawer) close.current?.focus();
    const media = window.matchMedia("(max-width: 800px)");
    const reset = () => setDrawer(false);
    media.addEventListener("change", reset);
    return () => media.removeEventListener("change", reset);
  }, [drawer]);

  function dismiss() {
    if (drawer) {
      setDrawer(false);
      requestAnimationFrame(() => toggle.current?.focus());
    }
  }

  function show(next: History) {
    setHistory(next);
    setDraft("");
    dismiss();
    try { sessionStorage.setItem(storageKey, JSON.stringify(next)); }
    catch { /* The in-memory conversation still works. */ }
  }

  function ask(topic: Topic, question: string = topics[topic][1]) {
    const updated = [...chats];
    updated[current] = [...chat, { topic, question }];
    show({ current, chats: updated });
  }

  function start() {
    const empty = chats.findIndex(c => c.length === 1);
    show(empty < 0 ? { current: 0, chats: [newChat(), ...chats] } : { current: empty, chats });
  }

  return (
    <div className={`shell ${collapsed ? "collapsed" : ""} ${drawer ? "drawer" : ""}`}
      onKeyDown={event => { if (event.key === "Escape") dismiss(); }}>
      {drawer && <div className="scrim" onClick={dismiss} />}
      <aside aria-label="Chat navigation">
        <div className="brand">
          <Sun />Cloude
          <button ref={close} className="icon-button" aria-label="Close sidebar"
            onClick={() => drawer ? dismiss() : setCollapsed(true)}>
            <Icon name={drawer ? "close" : "panel"} />
          </button>
        </div>
        <button className="nav-row new" onClick={start}><span><Icon name="plus" /></span>New chat</button>
        <div className="side-scroll">
          <h2>Explore</h2>
          {explore.map(([topic, icon]) => (
            <button className="nav-row" key={topic} onClick={() => ask(topic)}>
              <Icon name={icon} />{topics[topic][0]}
            </button>
          ))}
          <h2>Recent chats</h2>
          {chats.map((c, i) => (
            <button key={i} className="nav-row recent" aria-current={i === current ? "true" : undefined}
              onClick={() => show({ current: i, chats })}>
              <Icon name="chat" /><span>{c[1]?.question ?? "Getting to know Arjun"}</span>
            </button>
          ))}
        </div>
        <a className="profile" href={email}>
          <span className="avatar">AK</span>
          <span>Arjun Kapoor<small>Open to work</small></span>
          <Icon name="external" />
        </a>
      </aside>

      <main inert={drawer}>
        <header>
          <button ref={toggle} className="icon-button open" aria-label="Open sidebar" onClick={() => {
            if (window.matchMedia("(max-width: 800px)").matches) setDrawer(true);
            else setCollapsed(false);
          }}><Icon name="panel" /></button>
          <h1><span className="mobile-brand">Cloude</span><span className="desktop-title">Getting to know Arjun</span></h1>
          {switcher}
          <a className="github" href={github} target="_blank" rel="noreferrer">GitHub <Icon name="external" /></a>
          <a className="resume" href={resume} target="_blank" rel="noreferrer"><Icon name="file" />Résumé</a>
        </header>

        <div ref={thread} className="thread" role="region" aria-label="Conversation" tabIndex={0}>
          <div className="transcript" key={current} aria-live="polite" aria-relevant="additions">
            {chat.map(({ topic, question }, i) => (
              <article key={i} aria-label={question}>
                <div className="question">{question}</div>
                <div className="answer">
                  <Sun />
                  <div className="prose"><Answer topic={topic} /></div>
                  <CopyAnswer />
                </div>
              </article>
            ))}
            <div className="followups" key={chat.length}>
              <h2>Suggested questions</h2>
              {suggestions(chat).map(topic => (
                <button key={topic} onClick={() => ask(topic)}>
                  {topics[topic][1]}<Icon name="arrow" />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="dock">
          <form onSubmit={event => {
            event.preventDefault();
            const text = draft.trim();
            if (text) ask(identify(text), text);
          }}>
            <input aria-label="Ask about Arjun" placeholder="Ask about Arjun…" autoComplete="off"
              maxLength={500} value={draft} onChange={event => setDraft(event.target.value)} />
            <button type="submit" disabled={!draft.trim()} aria-label="Send message"><Icon name="up" /></button>
          </form>
          <p>Cloude uses prepared answers from Arjun’s résumé and projects.</p>
        </div>
      </main>
    </div>
  );
}
