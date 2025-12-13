"use client";

import { Pokemon } from "@/types/pokemon";
import Link from "next/link";
import Image from "next/image";

interface Props {
  pokemon: Pokemon;
}

// Helper function to get type badge colors (dark theme)
function getTypeColor(type: string): string {
  const typeColors: Record<string, string> = {
    normal: "bg-gray-700/50 text-gray-300",
    fire: "bg-red-900/50 text-red-300",
    water: "bg-blue-900/50 text-blue-300",
    electric: "bg-yellow-900/50 text-yellow-300",
    grass: "bg-green-900/50 text-green-300",
    ice: "bg-cyan-900/50 text-cyan-300",
    fighting: "bg-orange-900/50 text-orange-300",
    poison: "bg-purple-900/50 text-purple-300",
    ground: "bg-amber-900/50 text-amber-300",
    flying: "bg-indigo-900/50 text-indigo-300",
    psychic: "bg-pink-900/50 text-pink-300",
    bug: "bg-lime-900/50 text-lime-300",
    rock: "bg-stone-700/50 text-stone-300",
    ghost: "bg-violet-900/50 text-violet-300",
    dragon: "bg-rose-900/50 text-rose-300",
    dark: "bg-slate-800/50 text-slate-300",
    steel: "bg-zinc-700/50 text-zinc-300",
    fairy: "bg-fuchsia-900/50 text-fuchsia-300",
  };
  return typeColors[type.toLowerCase()] || "bg-gray-700/50 text-gray-300";
}

export default function PokemonCard({ pokemon }: Props) {
  return (
    <Link href={`/pokemon/${pokemon.id}`}>
      <div className="bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 overflow-hidden border border-gray-700 hover:border-blue-500 h-full flex flex-col">
        {/* Pokemon Image */}
        <div className="bg-gray-700/50 p-4 flex items-center justify-center min-h-[200px] sm:min-h-[240px] relative">
          {pokemon.image ? (
            <div className="relative w-full h-full max-h-[180px] sm:max-h-[220px]">
              <Image
                src={pokemon.image}
                alt={pokemon.name}
                fill
                className="object-contain"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          ) : (
            <div className="text-gray-500 text-sm">No image</div>
          )}
        </div>

        {/* Pokemon Info */}
        <div className="p-4 flex flex-col gap-3 flex-grow">
          {/* Number Badge */}
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 bg-gray-700 px-2 py-1 rounded">
              #{String(pokemon.id).padStart(3, "0")}
            </span>
          </div>

          {/* Name */}
          <h2 className="text-xl font-bold capitalize text-white">
            {pokemon.name}
          </h2>

          {/* Types */}
          <div className="flex flex-wrap gap-2">
            {pokemon.types.map((type) => (
              <span
                key={type}
                className={`text-xs font-medium px-2 py-1 rounded-full ${getTypeColor(
                  type
                )}`}
              >
                {type}
              </span>
            ))}
          </div>

          {/* View Details Link */}
          <div className="mt-auto pt-2">
            <span className="text-sm text-blue-400 hover:text-blue-300 font-medium inline-flex items-center">
              View Details
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
