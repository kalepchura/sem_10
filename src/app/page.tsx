import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-8">

      <h1 className="text-6xl font-bold text-center">
        Laboratorio Next.js
      </h1>

      <div className="flex gap-6">

        <Link
          href="/pokemon"
          className="bg-purple-700 px-8 py-4 rounded-xl text-2xl hover:bg-purple-900 transition"
        >
          Pokédex
        </Link>

        <Link
          href="/rickandmorty"
          className="bg-green-700 px-8 py-4 rounded-xl text-2xl hover:bg-green-900 transition"
        >
          Rick and Morty
        </Link>

      </div>

    </main>
  );
}