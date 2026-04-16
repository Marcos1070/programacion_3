import Link from "next/link";

export default function About() {
  return(
    <section className="min-h-screen bg-gray-900 text-gray-300 flex items-center justify-center">
      <div className="max-w-xl text-center space-y-4">

        <h1 className="text-4xl font-bold">About</h1>
        <p className="text-gray-400">
          Esta es mi primer aplicacion con next.js
        </p>

        <div className="flex gap-4 justify-center mt-6">

          <Link href="/" className="px-3 py-1 bg-gray-700 rounded-lg text-sm">
            Home
          </Link>

          <Link href="/blog" className="px-3 py-1 bg-gray-700 rounded-lg text-sm">
            Blog
          </Link>

          <Link href="/notas" className="px-3 py-1 bg-gray-700 rounded-lg text-sm">
            Notas
          </Link>

        </div>

      </div>
    </section>
  );
}