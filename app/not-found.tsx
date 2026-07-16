import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center">

        <h1 className="text-8xl font-bold">
          404
        </h1>

        <p className="mt-4 text-slate-600">
          Page not found
        </p>

        <Link
          href="/"
          className="inline-block mt-8 px-6 py-3 bg-blue-600 text-white rounded-xl"
        >
          Back Home
        </Link>

      </div>
    </main>
  );
}