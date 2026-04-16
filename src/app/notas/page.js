import Link from "next/link";

export default function Notas() {
  return(
    <section className="min-h-screen bg-gray-900 text-gray-300 flex items-center justify-center">
      <div className="max-w-xl text-center space-y-4">

        <h1 className="text-4xl font-bold">Notas</h1>
        <p>
          En esta seccion apareceran las notas
        </p>

        <div className="flex gap-4 justify-center mt-6">

          <Link href="/" className="px-3 py-1 bg-gray-700 rounded-lg text-sm">
            Home 
          </Link>

          <Link href="/about" className="px-3 py-1 bg-gray-700 rounded-lg text-sm">
            About
          </Link>

          <Link href="/blog" className="px-3 py-1 bg-gray-700 rounded-lg text-sm">
            Blog
          </Link>

          <Link href="/notas/nueva" className="px-3 py-1 bg-gray-700 rounded-lg text-sm">
            Nueva Nota
          </Link>

        </div>

      </div>
    </section>
  );
}