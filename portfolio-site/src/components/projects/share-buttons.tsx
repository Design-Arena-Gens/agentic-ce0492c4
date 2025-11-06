"use client";

import { useCallback } from "react";

type ShareButtonsProps = {
  title: string;
  url: string;
};

const shareTargets = [
  {
    name: "X",
    href: (params: URLSearchParams) =>
      `https://twitter.com/intent/tweet?${params.toString()}`,
  },
  {
    name: "LinkedIn",
    href: (params: URLSearchParams) =>
      `https://www.linkedin.com/sharing/share-offsite/?${params.toString()}`,
  },
  {
    name: "Pinterest",
    href: (params: URLSearchParams) =>
      `https://pinterest.com/pin/create/button/?${params.toString()}`,
  },
];

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const share = useCallback(async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch (error) {
        if (process.env.NODE_ENV !== "production") {
          console.warn("Share cancelled or failed", error);
        }
      }
    }
  }, [title, url]);

  const params = new URLSearchParams({ text: title, url });

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={share}
        className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-600 transition hover:border-[color:var(--accent)] hover:text-[color:var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2"
      >
        Share Project
      </button>

      <ul className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
        {shareTargets.map((target) => (
          <li key={target.name}>
            <a
              href={target.href(params)}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full border border-transparent px-3 py-2 transition hover:border-neutral-300 hover:text-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2"
            >
              {target.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
