"use client";

import { useEffect, useRef, useState } from "react";
import ResumeLink from "./ResumeLink";
import Answer, { email, github } from "./Answer";
import { Icon, Sun, type IconName } from "./Icon";
import { streamReply } from "./chatClient";
import { identify, isDirect, newChat, suggestions, topics, type Chat, type Topic } from "./conversation";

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
        chat.every(turn => Object.hasOwn(topics, turn.topic) && typeof turn.question === "string" &&
          (turn.answer === undefined || typeof turn.answer === "string")))) {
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
  const [pending, setPending] = useState<{ question: string; reply: string } | null>(null);
  const active = useRef<AbortController | null>(null);
  const shell = useRef<HTMLDivElement>(null);
  const thread = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const saved = readHistory();
    if (saved) setHistory(saved);
    return () => active.current?.abort();
  }, []);

  useEffect(() => {
    // Mobile Safari can pan the visual viewport without resizing the layout
    // viewport when the keyboard opens. Keep the composer in the visible area.
    const viewport = window.visualViewport;
    const panel = shell.current!;
    if (!viewport) return;
    function fitKeyboard() {
      const { height, offsetTop, scale } = window.visualViewport!;
      const parent = panel.parentElement!.getBoundingClientRect();
      const keyboard = scale === 1 && window.innerHeight - height > 100;
      panel.toggleAttribute("data-keyboard", keyboard);
      panel.style.top = keyboard ? Math.max(0, offsetTop - parent.top) + "px" : "";
      panel.style.bottom = keyboard ? Math.max(0, parent.bottom - offsetTop - height) + "px" : "";
    }
    fitKeyboard();
    viewport.addEventListener("resize", fitKeyboard);
    viewport.addEventListener("scroll", fitKeyboard);
    return () => {
      viewport.removeEventListener("resize", fitKeyboard);
      viewport.removeEventListener("scroll", fitKeyboard);
    };
  }, []);

  useEffect(() => {
    if (chat.length === 1 && !pending) thread.current!.scrollTop = 0;
    else thread.current!.querySelector("article:last-of-type")?.scrollIntoView({ block: "start" });
  }, [chat, pending?.question]);

  useEffect(() => {
    if (drawer) close.current?.focus();
    const media = window.matchMedia("(max-width: 960px)");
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
    active.current?.abort();
    active.current = null;
    setPending(null);
    setHistory(next);
    setDraft("");
    dismiss();
    try { sessionStorage.setItem(storageKey, JSON.stringify(next)); }
    catch { /* The in-memory conversation still works. */ }
  }

  async function submit(question: string) {
    if (!question || active.current) return;
    const topic = identify(question, chat);
    if (isDirect(question, topic)) return ask(topic, question);

    const controller = new AbortController();
    active.current = controller;
    // Include the actual text of rich local answers, in the order the visitor saw.
    const articles = thread.current!.querySelectorAll<HTMLElement>("article .prose");
    const history = chat.slice(-6).map(({ question, answer }, i, turns) => ({
      question,
      answer: (answer ?? articles[articles.length - turns.length + i]?.innerText ?? "").slice(0, 2000),
    }));
    setDraft("");
    setPending({ question, reply: "" });
    const answer = await streamReply(question, history, controller.signal, reply => {
      if (!controller.signal.aborted) setPending({ question, reply });
    }).catch(() => undefined);
    if (!controller.signal.aborted) ask(topic, question, answer);
  }

  function ask(topic: Topic, question: string = topics[topic][1], answer?: string) {
    const updated = [...chats];
    updated[current] = [...chat, { topic, question, answer }];
    show({ current, chats: updated });
  }

  function start() {
    const empty = chats.findIndex(c => c.length === 1);
    show(empty < 0 ? { current: 0, chats: [newChat(), ...chats] } : { current: empty, chats });
  }

  return (
    <div ref={shell} className={`shell ${collapsed ? "collapsed" : ""} ${drawer ? "drawer" : ""}`}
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
        <header className="view-controls">
          <button ref={toggle} className="icon-button open" aria-label="Open sidebar" onClick={() => {
            if (window.matchMedia("(max-width: 960px)").matches) setDrawer(true);
            else setCollapsed(false);
          }}><Icon name="panel" /></button>
          <h1><span className="mobile-brand">Cloude</span><span className="desktop-title">Getting to know Arjun</span></h1>
          {switcher}
          <a className="github" href={github} target="_blank" rel="noreferrer">GitHub <Icon name="external" /></a>
          <ResumeLink />
        </header>

        <div ref={thread} className="thread" role="region" aria-label="Conversation" tabIndex={0}>
          <div className="transcript" key={current} aria-live="polite" aria-relevant="additions">
            {chat.map(({ topic, question, answer }, i) => (
              <article key={i} aria-label={question}>
                <div className="question">{question}</div>
                <div className="answer">
                  <Sun />
                  <div className="prose">{answer
                    ? <p className="whitespace-pre-wrap">{answer}</p>
                    : <Answer topic={topic} />}</div>
                  <CopyAnswer />
                </div>
              </article>
            ))}
            {pending ? (
              <article aria-label={pending.question} aria-busy="true">
                <div className="question">{pending.question}</div>
                <div className="answer">
                  <Sun />
                  <div className="prose whitespace-pre-wrap">{pending.reply || "Thinking…"}</div>
                </div>
              </article>
            ) : <div className="followups" key={chat.length}>
              <h2>Suggested questions</h2>
              {suggestions(chat).map(topic => (
                <button key={topic} onClick={() => ask(topic)}>
                  {topics[topic][1]}<Icon name="arrow" />
                </button>
              ))}
            </div>}
          </div>
        </div>
        <div className="dock">
          <form onSubmit={event => {
            event.preventDefault();
            if (window.matchMedia("(pointer: coarse)").matches) {
              event.currentTarget.querySelector("input")?.blur();
            }
            void submit(draft.trim());
          }}>
            <input enterKeyHint="send" aria-label="Ask about Arjun" placeholder="Ask about Arjun…" autoComplete="off"
              readOnly={!!pending} maxLength={500} value={draft} onChange={event => setDraft(event.target.value)} />
            <button type="submit" disabled={!!pending || !draft.trim()} aria-label="Send message"><Icon name="up" /></button>
          </form>
          <p>Cloude generates content from Arjun's résumé and projects..</p>
        </div>
      </main>
    </div>
  );
}
