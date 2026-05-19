"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { Character } from "@/types/rickandmorty";

export default function SearchPage() {

  const [characters, setCharacters] = useState<Character[]>([]);

  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [gender, setGender] = useState("");

  async function fetchCharacters() {

    let url = `https://rickandmortyapi.com/api/character/?`;

    if (name) {
      url += `name=${name}&`;
    }

    if (status) {
      url += `status=${status}&`;
    }

    if (gender) {
      url += `gender=${gender}&`;
    }

    try {

      const res = await fetch(url);

      const data = await res.json();

      setCharacters(data.results || []);

    } catch {

      setCharacters([]);

    }
  }

  useEffect(() => {

    fetchCharacters();

  }, [name, status, gender]);

  return (
    <div className="p-8">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold text-white mb-10">
          Búsqueda CSR
        </h1>

        <div className="grid md:grid-cols-3 gap-4 mb-10">

          <input
            type="text"
            placeholder="Buscar por nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-4 rounded-lg bg-white"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="p-4 rounded-lg bg-white"
          >

            <option value="">
              Todos los estados
            </option>

            <option value="alive">
              Alive
            </option>

            <option value="dead">
              Dead
            </option>

            <option value="unknown">
              Unknown
            </option>

          </select>

          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="p-4 rounded-lg bg-white"
          >

            <option value="">
              Todos los géneros
            </option>

            <option value="male">
              Male
            </option>

            <option value="female">
              Female
            </option>

            <option value="genderless">
              Genderless
            </option>

            <option value="unknown">
              Unknown
            </option>

          </select>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {characters.map((character) => (

            <Link
              href={`/rickandmorty/${character.id}`}
              key={character.id}
            >

              <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition">

                <Image
                  src={character.image}
                  alt={character.name}
                  width={500}
                  height={500}
                  className="w-full h-72 object-cover"
                />

                <div className="p-4">

                  <h2 className="text-2xl font-bold text-gray-800">
                    {character.name}
                  </h2>

                  <p className="text-gray-600">
                    {character.status}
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