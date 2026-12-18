"use client";

import { useEffect, useRef, useState } from "react";
import { email, github, linkedin, resume } from "./Answer";
import styles from "./GameFooter.module.css";

type Phase = "ready" | "playing" | "paused" | "lost";

// Positions and velocities are fractions of the court so resizing preserves a rally.
function serve() {
  return { x: .5, y: .72, vx: .33, vy: -.7, paddle: .5, saves: 0 };
}

const clamp = (x: number, edge: number) => Math.max(edge, Math.min(1 - edge, x));

export default function GameFooter() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const game = useRef(serve());
  const court = useRef<HTMLDivElement>(null);
  const paddle = useRef<HTMLDivElement>(null);
  const ball = useRef<HTMLDivElement>(null);
  const playing = phase === "playing";

  function play() {
    if (phase !== "paused") {
      game.current = serve();
      setScore(0);
    }
    court.current?.scrollIntoView({ block: "end", behavior: "instant" });
    court.current?.focus({ preventScroll: true });
    setPhase("playing");
  }

  useEffect(() => {
    if (!playing) return;
    const area = court.current!;
    const bat = paddle.current!;
    const orb = ball.current!;
    const state = game.current;
    const keys = new Set<string>();
    let frame: number;
    let last = performance.now();
    let halfWidth: number, radiusX: number, radiusY: number, contact: number;
    function measure() {
      halfWidth = bat.offsetWidth / (2 * area.clientWidth);
      radiusX = orb.offsetWidth / (2 * area.clientWidth);
      radiusY = orb.offsetHeight / (2 * area.clientHeight);
      contact = bat.offsetTop / area.clientHeight - radiusY;
    }
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(area);

    function tick(now: number) {
      const dt = Math.min(.035, (now - last) / 1000);
      last = now;
      const direction = Number(keys.has("ArrowRight")) - Number(keys.has("ArrowLeft"));
      state.paddle = clamp(state.paddle + direction * dt * .95, halfWidth);
      state.x += state.vx * dt;
      state.y += state.vy * dt;
      if (state.x < radiusX || state.x > 1 - radiusX) {
        state.x = clamp(state.x, radiusX);
        state.vx *= -1;
      }
      if (state.y < radiusY) {
        state.y = radiusY;
        state.vy = Math.abs(state.vy);
      }
      // Intersect the paddle once on the way down. Edge hits steer the return.
      const offset = (state.x - state.paddle) / halfWidth;
      if (state.vy > 0 && state.y >= contact && state.y - state.vy * dt < contact &&
          Math.abs(offset) <= 1 + radiusX / halfWidth) {
        state.saves++;
        state.y = contact;
        const speed = Math.min(1.65, .7 + state.saves * .065);
        state.vy = -speed;
        state.vx = (Math.abs(offset) < .18 ? Math.sign(state.vx) * .18 : offset * .55) * speed;
        setScore(state.saves);
      }
      bat.style.left = state.paddle * 100 + "%";
      orb.style.left = state.x * 100 + "%";
      orb.style.top = state.y * 100 + "%";
      if (state.y >= 1 - radiusY) {
        setBest(previous => Math.max(previous, state.saves));
        setPhase("lost");
        return;
      }
      frame = requestAnimationFrame(tick);
    }
    function pause() { setPhase(current => current === "playing" ? "paused" : current); }
    function keyDown(event: KeyboardEvent) {
      if (event.key === "Escape") pause();
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        keys.add(event.key);
      }
    }
    function keyUp(event: KeyboardEvent) { keys.delete(event.key); }
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .65) pause();
    }, { threshold: .65 });
    visibility.observe(area);
    window.addEventListener("blur", pause);
    window.addEventListener("keydown", keyDown);
    window.addEventListener("keyup", keyUp);
    document.addEventListener("visibilitychange", pause);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      window.removeEventListener("blur", pause);
      window.removeEventListener("keydown", keyDown);
      window.removeEventListener("keyup", keyUp);
      document.removeEventListener("visibilitychange", pause);
    };
  }, [playing]);

  function move(clientX: number) {
    const area = court.current!.getBoundingClientRect();
    game.current.paddle = (clientX - area.left) / area.width;
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.contact}>
        <div>
          <h2>Let’s build something great together.</h2>
          <p id="game-controls">Keep the ball up with your mouse, arrow keys or a swipe. One point per save.</p>
        </div>
        <nav aria-label="Get in touch">
          <a href={email}>Email</a>
          <a href={linkedin}>LinkedIn</a>
          <a href={github}>GitHub</a>
        </nav>
        <nav aria-label="Explore portfolio">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href={resume} target="_blank" rel="noreferrer">Résumé</a>
          <a href="#top">Back to top</a>
        </nav>
      </div>

      <div className={styles.game} data-phase={phase}>
        <div className={styles.court} ref={court} tabIndex={-1} role="group" aria-label="Keep the ball up"
          aria-describedby="game-controls"
          onPointerDown={event => {
            if (!playing) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            move(event.clientX);
          }}
          onPointerMove={event => { if (playing) move(event.clientX); }}>
          <div className={styles.ball} ref={ball} />
          <div className={styles.paddle} ref={paddle} />
        </div>
        <span className={styles.score} role="status">
          {phase === "lost" && <span className="sr-only">Game over. </span>}
          Score: {score}{phase === "lost" && ` · Best: ${best}`}
        </span>
        {playing ? (
          <button className={styles.pause} onClick={() => setPhase("paused")}>Pause</button>
        ) : (
          <button className={styles.play} onClick={play} aria-describedby="game-controls">
            {phase === "lost" ? (
              <svg aria-hidden="true" viewBox="0 0 16 16" width="15" height="15" fill="none"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2v4H9M13 6a5.5 5.5 0 1 0 .4 3" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 12 14" width="12" height="14"><path fill="currentColor" d="M1 1v12l10-6Z" /></svg>
            )}
            {phase === "lost" ? "Play again" : phase === "paused" ? "Resume" : "Play"}
          </button>
        )}
      </div>
    </footer>
  );
}
