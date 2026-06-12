"use client";

import { useState, useEffect } from "react";

export default function Clock() {
  const [time, setTime] = useState({ hours: "--", minutes: "--", amPm: "--" });

  useEffect(() => {
    const update = () => {
      const now = new Date();

      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const amPm = now.getHours() >= 12 ? "PM" : "AM";

      setTime({ hours, minutes, amPm });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center leading-none">
      <span className="h-fit">{time.hours}</span>
      <span className="h-fit">{time.minutes}</span>
      <span className="h-fit">{time.amPm}</span>
    </div>
  );
}

