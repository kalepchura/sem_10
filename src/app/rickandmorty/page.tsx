import Link from "next/link";
import Image from "next/image";
import { IoSearch } from "react-icons/io5";
import {
  Character,
  CharacterResponse,
} from "@/types/rickandmorty";

async function getCharacters(): Promise<Character[]> {

  const res = await fetch(
    "https://rickandmortyapi.com/api/character",
    {
      cache: "force-cache",
    }
  );

  if (!res.ok) {
    throw new Error("Error al cargar personajes");
  }

  const data: CharacterResponse = await res.json();

  return data.results;
}

export default async function RickMortyPage() {

  const characters = await getCharacters();

  return (
    <div className="p-8">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold text-white mb-10">
          Lista de Personajes
        </h1>
        <Link
        href="/rickandmorty/search"
        className="inline-flex items-center gap-2 bg-green-700 text-white px-6 py-3 rounded-xl mb-10"
        >
        <IoSearch />
        Buscar personajes
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {characters.map((character) => (

            <Link
              key={character.id}
              href={`/rickandmorty/${character.id}`}
            >

              <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition">

                <Image
                  src={character.image}
                  alt={character.name}
                  width={500}
                  height={500}
                  className="w-full h-72 object-cover"
                />

                <div className="p-5">

                  <h2 className="text-2xl font-bold text-gray-800">
                    {character.name}
                  </h2>

                  <p className="text-gray-600">
                    {character.status}
                  </p>

                  <p className="text-gray-600">
                    {character.species}
                  </p>

                  <p className="text-gray-600">
                    {character.gender}
                  </p>

                </div>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </div>
  );
}