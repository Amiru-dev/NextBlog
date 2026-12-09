"use client";

import { useEffect, useState } from "react";

export function CinemaModeToggle() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (active) {
      document.documentElement.dataset.cinemaScreening = "true";
    } else {
      delete document.documentElement.dataset.cinemaScreening;
    }
    return () => {
      delete document.documentElement.dataset.cinemaScreening;
    };
  }, [active]);

  return (
    <button
      type="button"
      className="btn btn--quiet"
      style={{ minHeight: 36, padding: "0 var(--space-sm)", fontSize: "var(--text-sm)" }}
      onClick={() => setActive((v) => !v)}
      aria-pressed={active}
      title="Toggle 2.39:1 letterbox screening mode"
    >
      {active ? "Exit screening" : "Screening mode"}
    </button>
  );
}
