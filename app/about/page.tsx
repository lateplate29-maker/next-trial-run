import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const serverTime = new Date().toISOString();
  const visitorsToday = Math.floor(Math.random() * 500) + 1; // example server-side value

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 sm:py-20">
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4">About this project</h1>
      <p className="opacity-80 mb-6">
        This website demonstrates a clean, accessible, and responsive setup using the Next.js App Router and Tailwind CSS. It includes a global header and footer, a landing page with a hero and features, and this informational page.
      </p>

      <div className="rounded-md bg-black/[.03] dark:bg-white/[.03] p-4 mb-6">
        <p className="text-sm opacity-90">Server-rendered at: <span className="font-mono">{serverTime}</span></p>
        <p className="text-sm opacity-80">Visitors (simulated today): <strong>{visitorsToday}</strong></p>
      </div>

      <ul className="list-disc pl-6 space-y-2 mb-8 opacity-90">
        <li>Responsive layout that works across mobile, tablet, and desktop.</li>
        <li>Semantic HTML for improved accessibility.</li>
        <li>Light and dark mode friendly using CSS variables.</li>
      </ul>
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] h-10 px-5 flex items-center"
        >
          Back to home
        </Link>
        <a
          href="https://nextjs.org/learn"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] h-10 px-5"
        >
          Learn Next.js
        </a>
      </div>
    </div>
  );
}
