"use client";

import { useEffect, useState } from "react";

/** Live clock in the given time zone, e.g. "2:14 PM WAT". */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    // Set on the client only, so the server and browser render the same HTML.
    const tick = () => setNow(new Date());
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!now) return <span className="tabular-nums">--:--</span>;

  const time = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short",
  }).format(now);

  return (
    <time dateTime={now.toISOString()} className="tabular-nums">
      {time.replace("GMT+1", "WAT")}
    </time>
  );
}
