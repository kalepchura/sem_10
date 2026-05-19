import { ReactNode } from "react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rick and Morty",
  description: "Rick and Morty App",
};

interface Props {
  children: ReactNode;
}

export default function Layout({ children }: Props) {

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-green-900">

      <nav className="bg-black/40 sticky top-0 backdrop-blur z-50">

        <div className="max-w-7xl mx-auto px-4 py-4">

          <Link
            href="/rickandmorty"
            className="text-3xl text-green-400 font-bold"
          >
            Rick and Morty
          </Link>

        </div>

      </nav>

      {children}

    </div>
  );
}