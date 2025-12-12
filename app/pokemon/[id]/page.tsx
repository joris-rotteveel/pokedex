import { notFound } from "next/navigation";
import Link from "next/link";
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
    <div className="">
      <Link href="/">Back</Link>

      <h1 className="text-4xl font-bold capitalize mb-2">{pokemon.name}</h1>
    </div>
  );
}
