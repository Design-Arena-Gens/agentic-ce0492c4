import Link from "next/link";

const footerLinks = [
  { href: "https://dribbble.com", label: "Dribbble" },
  { href: "https://behance.net", label: "Behance" },
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://linkedin.com", label: "LinkedIn" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-neutral-600 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-base font-semibold uppercase tracking-[0.3em] text-neutral-500">
            Studio Horizon
          </p>
          <p className="mt-3 max-w-md leading-relaxed text-neutral-500">
            Crafting narrative-driven visual identities and immersive digital
            experiences for design-conscious brands.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-neutral-500">
          {footerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <p className="text-neutral-400">
          © {new Date().getFullYear()} Studio Horizon. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
