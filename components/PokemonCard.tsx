"use client";

import { Pokemon } from "@/types/pokemon";
import Link from "next/link";

interface Props {
  pokemon: Pokemon;
}

export default function PokemonCard({ pokemon }: Props) {
  return (
    <div className="flex items-center justify-center">
      <h2>{pokemon.name}</h2>
      <p>#{pokemon.id}</p>
      <p>Types: {pokemon.types.join(", ")}</p>
      <Link href={`/pokemon/${pokemon.id}`}>View Details</Link>
    </div>
  );
}
