import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  Pokemon,
  PokemonListResponse,
} from "@/types/pokemon";

interface Props {
  params: Promise<{
    name: string;
  }>;
}

async function getPokemon(name: string): Promise<Pokemon> {

  const res = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${name}`,
    {
      next: {
        revalidate: 86400,
      },
    }
  );

  if (!res.ok) {
    notFound();
  }

  return res.json();
}

export async function generateStaticParams() {

  const res = await fetch(
    "https://pokeapi.co/api/v2/pokemon?limit=151"
  );

  const data: PokemonListResponse = await res.json();

  return data.results.map((pokemon) => ({
    name: pokemon.name,
  }));
}

export default async function PokemonDetail({
  params,
}: Props) {

  const { name } = await params;

  const pokemon = await getPokemon(name);

  return (
    <div className="p-8">

      <div className="max-w-4xl mx-auto bg-white rounded-2xl overflow-hidden shadow-2xl">

        <div className="bg-gradient-to-r from-black to-purple-800 p-8">

          <h1 className="text-5xl text-white text-center capitalize font-bold">
            {pokemon.name}
          </h1>

        </div>

        <div className="p-8">

          <div className="grid md:grid-cols-2 gap-10">

            <div className="flex justify-center">

              <Image
                src={
                  pokemon.sprites.other["official-artwork"]
                    .front_default
                }
                alt={pokemon.name}
                width={300}
                height={300}
              />

            </div>

            <div className="space-y-4 text-gray-700">

              <p>
                <strong>ID:</strong> {pokemon.id}
              </p>

              <p>
                <strong>Altura:</strong> {pokemon.height / 10} m
              </p>

              <p>
                <strong>Peso:</strong> {pokemon.weight / 10} kg
              </p>

              <div>

                <strong>Tipos:</strong>

                <div className="flex gap-2 mt-2">

                  {pokemon.types.map((type) => (
                    <span
                      key={type.type.name}
                      className="bg-purple-700 text-white px-3 py-1 rounded-full capitalize"
                    >
                      {type.type.name}
                    </span>
                  ))}

                </div>

              </div>

            </div>

          </div>

        </div>

        <div className="p-8 bg-gray-100">

          <Link
            href="/pokemon"
            className="bg-black text-white px-6 py-3 rounded-lg"
          >
            Volver
          </Link>

        </div>

      </div>

    </div>
  );
}