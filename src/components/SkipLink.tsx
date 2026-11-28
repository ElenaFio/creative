"use client";

import { useEffect, useState } from "react";

export function SkipLink() {
  const [label, setLabel] = useState("Skip to content");

  useEffect(() => {
    const update = () => setLabel(document.documentElement.lang === "es" ? "Saltar al contenido" : "Skip to content");
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    return () => observer.disconnect();
  }, []);

  return (
    <a href="#main" className="skip-link">
      {label}
    </a>
  );
}
