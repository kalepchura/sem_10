import { ReactNode } from "react";
import Link from "next/link";
import { Metadata } from "next";
import { IoGameController } from "react-icons/io5";

export const metadata: Metadata = {
  title: "Pokédex",
  description: "Pokédex Next.js",
};

interface Props {
  children: ReactNode;
}

export default function PokemonLayout({ children }: Props) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-purple-900">
      <nav className="bg-black/30 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link
            href="/pokemon"
            className="text-white text-2xl font-bold hover:text-purple-400 transition"
          >
            <IoGameController className="inline-block" size={30} />
            {" "}Pokédex Next.js
          </Link>
        </div>
      </nav>

      {children}
    </div>
  );
}