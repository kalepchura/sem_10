import Link from "next/link";
import Image from "next/image";
import { IoMdList } from "react-icons/io";
import {
  PokemonListResponse,
  SimplePokemon,
} from "@/types/pokemon";

async function getPokemons(): Promise<SimplePokemon[]> {

  const res = await fetch(
    "https://pokeapi.co/api/v2/pokemon?limit=151",
    {
      next: {
        revalidate: 86400,
      },
    }
  );

  if (!res.ok) {
    throw new Error("Error al cargar pokémons");
  }

  const data: PokemonListResponse = await res.json();

  return data.results.map((pokemon, index) => ({
    name: pokemon.name,
    id: index + 1,
  }));
}

export default async function PokemonPage() {

  const pokemons = await getPokemons();

  return (
    <div className="p-8">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold text-white mb-10">
          <IoMdList className="inline-block" />
          {" "}Lista de Pokémons
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {pokemons.map((pokemon) => (

            <Link
              key={pokemon.id}
              href={`/pokemon/${pokemon.name}`}
              className="hover:scale-105 transition"
            >

              <div className="bg-white rounded-xl p-6 shadow-xl">

                <Image
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${pokemon.id}.svg`}
                  alt={pokemon.name}
                  width={150}
                  height={150}
                  className="mx-auto h-32"
                />

                <h2 className="text-center text-2xl capitalize font-bold mt-4 text-gray-700">
                  {pokemon.name}
                </h2>

                <p className="text-center text-gray-500">
                  #{pokemon.id.toString().padStart(3, "0")}
                </p>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </div>
  );
}