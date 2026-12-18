"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import Cloude from "./Cloude";
import { Sun } from "./Icon";

const views = ["home", "cloude"] as const;
type View = typeof views[number];
const SelectView = createContext<(view: View) => void>(() => {});

export function ViewSwitch({ current }: { current: View }) {
  const select = useContext(SelectView);
  return (
    <div className="tabs" role="tablist" aria-label="Portfolio"
      onKeyDown={event => {
        const other = current === "home" ? "cloude" : "home";
        const target = event.key === "Home" ? "home" : event.key === "End" ? "cloude"
          : ["ArrowLeft", "ArrowRight"].includes(event.key) ? other : null;
        if (!target) return;
        event.preventDefault();
        select(target);
      }}>
      {views.map(view => (
        <button key={view} role="tab" aria-controls={view}
          aria-selected={current === view} tabIndex={current === view ? 0 : -1}
          onClick={() => select(view)}>
          {view === "home" ? "Home" : <span><Sun />ASK CLOUDE</span>}
        </button>
      ))}
    </div>
  );
}

export default function Tabs({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<View>("home");
  const [switched, setSwitched] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  function select(view: View) {
    if (view === selected) return;
    stage.current?.querySelectorAll("video").forEach(video => video.pause());
    setSwitched(true);
    setSelected(view);
    requestAnimationFrame(() => {
      stage.current?.querySelector<HTMLButtonElement>('[role="tabpanel"]:not([inert]) [aria-selected="true"]')
        ?.focus({ preventScroll: true });
    });
  }

  return (
    <SelectView.Provider value={select}>
      <div ref={stage} className={switched ? "stage switched" : "stage"}>
        {views.map(view => (
          <div key={view} id={view} role="tabpanel" aria-label={view === "home" ? "Home" : "Ask Cloude"}
            inert={selected !== view}>
            {view === "home" ? children : <Cloude switcher={<ViewSwitch current="cloude" />} />}
          </div>
        ))}
      </div>
    </SelectView.Provider>
  );
}
