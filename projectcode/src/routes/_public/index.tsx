import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_public/")({ component: Landing });

function Landing() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white dark:from-neutral-950 dark:to-neutral-900">
      <div className="mx-auto max-w-2xl px-8 py-20 space-y-8">
        <div className="space-y-3 text-center">
          <span className="inline-block rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-sm font-medium px-3 py-1">
            📚 Never miss a deadline
          </span>
          <h1 className="text-5xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Assignment Tracker
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-300">
            Keep track of all your assignment deadlines in one place, so
            nothing slips through the cracks.
          </p>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            "Add assignments with due dates",
            "See what's due next at a glance",
            "Check things off as you finish them",
            "Stay ahead of every deadline",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-3 text-sm text-neutral-700 dark:text-neutral-200"
            >
              <span className="text-blue-600 dark:text-blue-400">✓</span>
              {item}
            </li>
          ))}
        </ul>

        <div className="flex justify-center gap-3 pt-4">
          <Link
            to="/register"
            className="rounded-md bg-blue-600 px-5 py-2.5 text-white font-medium hover:bg-blue-700 transition-colors"
          >
            Sign up
          </Link>
          <Link
            to="/login"
            className="rounded-md border border-neutral-300 dark:border-neutral-700 px-5 py-2.5 font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            Log in
          </Link>
        </div>
      </div>
    </main>
  );
}
