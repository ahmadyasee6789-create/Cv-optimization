"use client";

import { useEffect, useState } from "react";

interface WelcomeBannerProps {
  user?: {
    name?: string;
    full_name?: string;
  };
}

export default function WelcomeBanner({ user }: WelcomeBannerProps) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hour = now.getHours();

  const greeting =
    hour < 12
      ? "Good morning"
      : hour < 18
        ? "Good afternoon"
        : "Good evening";

  const firstName =
    user?.name?.trim().split(/\s+/)[0] ||
    user?.full_name?.trim().split(/\s+/)[0] ||
    "there";

  const date = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const time = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className="mt-8 h-40 rounded-2xl bg-gradient-to-r from-[#0288d1] to-[#0277bd] px-6 py-5 text-white shadow-sm">
      <div className="flex h-full items-center justify-between">
        {/* Left */}
        <div>
          <p className="text-sm font-medium text-blue-100">
            {greeting}
          </p>

          <h2 className="mt-1 text-2xl font-semibold">
            Welcome back, {firstName} 👋
          </h2>

          <p className="mt-1 text-sm text-blue-100">
            Here's what's happening with your recruitment activity.
          </p>
        </div>

        {/* Right */}
        <div className="text-right">
          <p className="text-sm font-medium">
            {date}
          </p>

          <p className="mt-1 text-sm text-blue-100">
            {time}
          </p>
        </div>
      </div>
    </div>
  );
}