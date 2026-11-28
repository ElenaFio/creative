"use client";

import Link from "next/link";
import { useSite } from "./Providers";

export function Logo({ className = "" }: { className?: string }) {
  const { t } = useSite();
  return (
    <Link href="/" className={`site-logo ${className}`.trim()} aria-label={t("Creative, a creative agency — home", "Creative, una agencia creativa — inicio")}>
      <span className="site-logo-word">
        Creative<span className="site-logo-dot" aria-hidden="true" />
      </span>
      <span className="site-logo-sub">{t("A creative agency", "Una agencia creativa")}</span>
    </Link>
  );
}

export function GiantWordmark({
  className = "",
  caption = true,
}: {
  className?: string;
  caption?: boolean;
}) {
  const { t } = useSite();
  return (
    <div className={`giant-wordmark ${className}`.trim()} role="img" aria-label={t("Creative", "Creative")}>
      {caption ? (
        <span className="giant-wordmark-caption">{t("A creative agency", "Una agencia creativa")}</span>
      ) : null}
      <span className="giant-wordmark-row">
        <span className="giant-wordmark-text">Creative</span>
        <span className="giant-wordmark-badge" aria-hidden="true">
          B
        </span>
      </span>
    </div>
  );
}
