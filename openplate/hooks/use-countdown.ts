"use client";

import { useEffect, useState } from "react";

export function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState<number>(
    targetDate.getTime() - Date.now()
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(targetDate.getTime() - Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return timeLeft;
}
