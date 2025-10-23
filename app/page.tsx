import Image from "next/image";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Home() {
  const serverTime = new Date().toISOString();
  const serverNonce = Math.floor(Math.random() * 1000000);

  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="flex flex-col-reverse sm:flex-row items-center gap-8 sm:gap-12">
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight mb-4">
              Build a clean, responsive webpage
            </h1>
            <p className="text-base sm:text-lg opacity-80 mb-6">
              Powered by Next.js App Router and Tailwind CSS. Fast, accessible, and easy to extend.
            </p>

            <div className="rounded-md bg-black/[.03] dark:bg-white/[.03] inline-block p-3 mb-6">
              <p className="text-sm opacity-90">
                Server-rendered at: <span className="font-mono">{serverTime}</span>
              </p>
              <p className="text-sm opacity-80">SSR nonce: <span className="font-mono">{serverNonce}</span></p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center sm:justify-start">
              <Link
                href="/about"
                className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-base h-11 px-6"
              >
                Get Started
              </Link>
              <a
                className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] font-medium text-base h-11 px-6"
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Docs
              </a>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <Image
              className="dark:invert"
              src="/next.svg"
              alt="Next.js logo"
              width={220}
              height={46}
              priority
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-5xl mx-auto px-6 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="rounded-xl border border-black/[.08] dark:border-white/[.145] p-6 transition-colors hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a]">
            <div className="flex items-center gap-3 mb-3">
              <Image aria-hidden src="/file.svg" alt="" width={20} height={20} />
              <h3 className="font-medium">Type-safe by default</h3>
            </div>
            <p className="opacity-80 text-sm">
              Built with modern Next.js and TypeScript-ready setup so you can scale with confidence.
            </p>
          </div>
          <div className="rounded-xl border border-black/[.08] dark:border-white/[.145] p-6 transition-colors hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a]">
            <div className="flex items-center gap-3 mb-3">
              <Image aria-hidden src="/window.svg" alt="" width={20} height={20} />
              <h3 className="font-medium">Responsive UI</h3>
            </div>
            <p className="opacity-80 text-sm">
              Mobile-first components with sensible defaults that adapt smoothly across breakpoints.
            </p>
          </div>
          <div className="rounded-xl border border-black/[.08] dark:border-white/[.145] p-6 transition-colors hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a]">
            <div className="flex items-center gap-3 mb-3">
              <Image aria-hidden src="/globe.svg" alt="" width={20} height={20} />
              <h3 className="font-medium">Fast by design</h3>
            </div>
            <p className="opacity-80 text-sm">
              Optimized rendering, image performance, and best practices out of the box.
            </p>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="max-w-5xl mx-auto px-6 pb-24 sm:pb-28">
        <div className="rounded-2xl border border-black/[.08] dark:border-white/[.145] p-8 sm:p-10 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-3">Ready to ship</h2>
          <p className="opacity-80 mb-6">
            Start from this template and customize it to your needs. Deploy anywhere.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/about"
              className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-base h-11 px-6"
            >
              Explore the project
            </Link>
            <a
              href="https://vercel.com/templates"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] font-medium text-base h-11 px-6"
            >
              Browse templates
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
