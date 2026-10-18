"use client";

import { useEffect, useState } from "react";
import { msUntilNextDraw } from "@/lib/draw";
import styles from "./Countdown.module.css";

type Parts = { days: string; hours: string; minutes: string };

const pad = (n: number) => String(n).padStart(2, "0");

function toParts(ms: number): Parts {
  const minutes = Math.floor(ms / 60_000);
  return {
    days: pad(Math.floor(minutes / 1440)),
    hours: pad(Math.floor(minutes / 60) % 24),
    minutes: pad(minutes % 60),
  };
}

const units: (keyof Parts)[] = ["days", "hours", "minutes"];

/** Live countdown to the next monthly draw (set the date in lib/site.ts). */
export default function Countdown() {
  const [time, setTime] = useState<Parts | null>(null);

  useEffect(() => {
    const update = () => setTime(toParts(msUntilNextDraw()));
    update();
    const timer = window.setInterval(update, 20_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className={styles.countdown} role="timer" aria-label="Time until the next draw">
      {units.map((unit) => (
        <div key={unit} className={styles.tile}>
          <b>{time ? time[unit] : "--"}</b>
          <span>{unit}</span>
        </div>
      ))}
    </div>
  );
}
