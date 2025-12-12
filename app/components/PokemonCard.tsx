"use client";

import { Pokemon } from "@/types/pokemon";

interface Props {
  pokemon: Pokemon;
}

export default function PokemonCard({ pokemon }: Props) {
  return (
    <div className="flex items-center justify-center">
      <h2>{pokemon.name}</h2>
      <p>#{pokemon.id}</p>
      <p>Types: {pokemon.types.join(", ")}</p>
    </div>
  );
}
