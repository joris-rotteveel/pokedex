import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { fetchPokemonById } from "@/lib/pokemon";

interface PokemonPageProps {
  params: Promise<{ id: string }>;
}

export default async function PokemonPage({ params }: PokemonPageProps) {
  const { id } = await params;
  const pokemonId = parseInt(id);

  // Validate if the ID
  if (isNaN(pokemonId) || pokemonId < 1) {
    notFound();
  }

  let pokemon;
  try {
    pokemon = await fetchPokemonById(pokemonId);
  } catch (error) {
    console.log("🚀 ~ PokemonPage ~ error:", error);
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium mb-6 transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Pokédex
        </Link>

        {/* Main Content */}
        <div className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 overflow-hidden">
          <div className="md:flex">
            {/* Image Section */}
            <div className="w-full md:w-1/2 bg-gradient-to-br from-gray-700/50 to-gray-800/50 p-8 flex items-center justify-center relative">
              {pokemon.image ? (
                <div className="relative w-full max-w-md aspect-square">
                  <Image
                    src={pokemon.image}
                    alt={pokemon.name}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              ) : (
                <div className="text-gray-500 text-lg">No image available</div>
              )}
            </div>

            {/* Info Section */}
            <div className="w-full md:w-1/2 p-6 sm:p-8">
              {/* Header */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-semibold text-gray-400 bg-gray-700 px-3 py-1 rounded-full">
                    #{String(pokemon.id).padStart(3, "0")}
                  </span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold capitalize text-white mb-4">
                  {pokemon.name}
                </h1>

                {/* Types */}
                <div className="flex flex-wrap gap-2">
                  {pokemon.types.map((type) => {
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
                    return (
                      <span
                        key={type}
                        className={`text-sm font-medium px-3 py-1.5 rounded-full ${
                          typeColors[type.toLowerCase()] ||
                          "bg-gray-700/50 text-gray-300"
                        }`}
                      >
                        {type}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Description */}
              {pokemon.description && (
                <div className="mb-6 p-4 bg-gray-700/50 rounded-lg">
                  <p className="text-gray-300 leading-relaxed">
                    {pokemon.description}
                  </p>
                </div>
              )}

              {/* Physical Attributes */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-700/50 p-4 rounded-lg">
                  <p className="text-sm text-gray-400 mb-1">Height</p>
                  <p className="text-lg font-semibold text-white">
                    {pokemon.height / 10}m
                  </p>
                </div>
                <div className="bg-gray-700/50 p-4 rounded-lg">
                  <p className="text-sm text-gray-400 mb-1">Weight</p>
                  <p className="text-lg font-semibold text-white">
                    {pokemon.weight / 10}kg
                  </p>
                </div>
              </div>

              {/* Abilities */}
              {pokemon.abilities && pokemon.abilities.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-white mb-3">
                    Abilities
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {pokemon.abilities.map((ability) => (
                      <span
                        key={ability}
                        className="px-3 py-1.5 bg-blue-900/50 text-blue-300 rounded-md text-sm font-medium capitalize"
                      >
                        {ability}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Stats */}
              {pokemon.stats && (
                <div>
                  <h2 className="text-lg font-semibold text-white mb-4">
                    Base Stats
                  </h2>
                  <div className="space-y-3">
                    {[
                      { label: "HP", value: pokemon.stats.hp },
                      { label: "Attack", value: pokemon.stats.attack },
                      { label: "Defense", value: pokemon.stats.defense },
                      {
                        label: "Sp. Attack",
                        value: pokemon.stats.specialAttack,
                      },
                      {
                        label: "Sp. Defense",
                        value: pokemon.stats.specialDefense,
                      },
                      { label: "Speed", value: pokemon.stats.speed },
                    ].map((stat) => (
                      <div key={stat.label}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-gray-300">
                            {stat.label}
                          </span>
                          <span className="text-sm font-semibold text-white">
                            {stat.value}
                          </span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full transition-all"
                            style={{
                              width: `${Math.min(
                                (stat.value / 255) * 100,
                                100
                              )}%`,
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
