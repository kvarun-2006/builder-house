"use client";

export function trackEvent(
  eventName: string,
  data?: Record<string, string | number>
) {
  if (typeof window === "undefined") return;

  const event = {
    event: eventName,
    timestamp: new Date().toISOString(),
    page: window.location.pathname,
    device: navigator.userAgent,
    referrer: document.referrer || "direct",
    ...data,
  };

  const events = JSON.parse(localStorage.getItem("analytics") || "[]");
  events.push(event);
  localStorage.setItem("analytics", JSON.stringify(events));
}
