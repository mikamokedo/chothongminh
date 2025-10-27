import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image className="dark:invert" src="/next.svg" alt="Next.js logo" width={100} height={20} priority />

        {/* Color Demo Section */}
        <div className="w-full my-8 p-6 bg-gray-50 dark:bg-gray-900 rounded-lg">
          <h2 className="text-2xl font-bold mb-6 text-black dark:text-white">Custom Color Palette Demo</h2>

          {/* Primary Colors */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3 text-gray-700 dark:text-gray-300">Primary Colors</h3>
            <div className="flex gap-4 flex-wrap">
              <div className="w-20 h-20 bg-primary-40 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">50</span>
              </div>
              <div className="w-20 h-20 bg-primary-50 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">50</span>
              </div>
              <div className="w-20 h-20 bg-primary-70 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">70</span>
              </div>
              <div className="w-20 h-20 bg-primary-100 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">100</span>
              </div>
            </div>
          </div>

          {/* Secondary Colors */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3 text-gray-700 dark:text-gray-300">Secondary Colors</h3>
            <div className="flex gap-4 flex-wrap">
              <div className="w-20 h-20 bg-secondary-50 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">50</span>
              </div>
              <div className="w-20 h-20 bg-secondary-70 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">70</span>
              </div>
              <div className="w-20 h-20 bg-secondary-100 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">100</span>
              </div>
            </div>
          </div>

          {/* Accent Colors */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3 text-gray-700 dark:text-gray-300">Accent Colors</h3>
            <div className="flex gap-4 flex-wrap">
              <div className="w-20 h-20 bg-accent-50 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">50</span>
              </div>
              <div className="w-20 h-20 bg-accent-70 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">70</span>
              </div>
              <div className="w-20 h-20 bg-accent-100 rounded-lg flex items-center justify-center">
                <span className="text-white text-xs font-bold">100</span>
              </div>
            </div>
          </div>
          <div>
            <div className="w-20 h-20 bg-accent-70 rounded-lg flex items-center justify-center">
              <span className="text-xs font-bold text-accent-70">70</span>
            </div>
            <div className="w-20 h-20 bg-accent-100 rounded-lg flex items-center justify-center">
              <span className="text-xs font-bold text-accent-100">100</span>
            </div>
          </div>
        </div>

        {/* Usage Examples */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-3 text-gray-700 dark:text-gray-300">Usage Examples</h3>
          <div className="space-y-3">
            <button className="px-6 py-3 bg-primary-50 hover:bg-primary-70 text-secondary-70 rounded-lg font-medium transition-colors">
              Primary Button
            </button>
            <button className="px-6 py-3 bg-secondary-50 hover:bg-secondary-70 text-white rounded-lg font-medium transition-colors ml-3">
              Secondary Button
            </button>
            <div className="p-4 border-l-4 border-accent-50 bg-accent-50/10 rounded">
              <p className="text-accent-100 font-medium">This is an alert using accent colors!</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Theme-Aware Color System Ready!
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Try switching between light and dark mode to see how the colors automatically adapt.{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image className="dark:invert" src="/vercel.svg" alt="Vercel logomark" width={16} height={16} />
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
