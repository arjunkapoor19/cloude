"use client";

import { useEffect, useState } from "react";

const format = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

export default function NoidaTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    let timer: number;
    function update() {
      clearTimeout(timer);
      const now = Date.now();
      setTime(format.format(now));
      timer = window.setTimeout(update, 1000 - now % 1000);
    }
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <span className="local-time">
      <span aria-hidden="true">📍</span> Noida, India · <span>{time || "–:––:––"}</span> IST
    </span>
  );
}
