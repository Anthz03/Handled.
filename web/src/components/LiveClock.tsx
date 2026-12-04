"use client";
import { useEffect, useState } from "react";

// Manila's time, as local studios show theirs (Nelty, Shortscut, Eightythree). Renders after mount to avoid a
// server/client mismatch; updates every 20s.
const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Manila", hour: "2-digit", minute: "2-digit", hour12: false });
export function LiveClock({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);
  if (!now) return null;
  return (
    <span className={className}>
      Manila <span className="tabular-nums">{now}</span>
    </span>
  );
}
