import Link from "next/link";

export default function NotFound() {

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">

      <h1 className="text-7xl font-bold">
        404
      </h1>

      <p className="mt-4 mb-6">
        Pokémon no encontrado
      </p>

      <Link
        href="/pokemon"
        className="bg-purple-700 px-6 py-3 rounded-lg"
      >
        Volver
      </Link>

    </div>
  );
}