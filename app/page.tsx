import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 text-center">
        <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">
          WorkSpeak
        </h1>
        <p className="mt-4 text-lg font-medium text-zinc-700 dark:text-zinc-300 sm:text-xl">
          Practice Business English for Real Work Situations
        </p>
        <p className="mt-6 max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-400 sm:text-lg sm:leading-8">
          Build confidence for meetings, presentations, interviews, and everyday
          workplace conversations with short, realistic practice scenarios.
        </p>
        <Link
          href="/practice"
          className="mt-10 inline-flex items-center justify-center rounded-xl bg-blue-600 px-8 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Start Practice
        </Link>
      </div>
    </main>
  );
}

