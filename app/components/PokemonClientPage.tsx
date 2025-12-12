"use client";

import { useEffect } from "react";
import {
  usePokemonState,
  usePokemonDispatch,
  usePokemonActions,
} from "../context/PokemonContext";
import { Pokemon } from "@/types/pokemon";

interface PokemonListProps {
  initialPokemon: Pokemon[];
  initialOffset: number;
  initialLimit: number;
  initialHasMore: boolean;
}

export default function PokemonClientPage({
  initialPokemon,
  initialOffset,
  initialLimit,
  initialHasMore,
}: PokemonListProps) {
  const state = usePokemonState();
  const dispatch = usePokemonDispatch();
  const { loadMore } = usePokemonActions();

  // Set initial Pokemon data on mount, we got those from the serverside
  useEffect(() => {
    dispatch({
      type: "SET_INITIAL_POKEMON",
      payload: {
        pokemon: initialPokemon,
        offset: initialOffset,
        limit: initialLimit,
        hasMore: initialHasMore,
      },
    });
  }, [dispatch, initialPokemon, initialOffset, initialLimit, initialHasMore]);

  return (
    <div className="flex items-center justify-center">
      <main className="flex flex-col items-center gap-6">
        <h1 className="">Pokedex</h1>

        {state.error && <div>Error: {state.error}</div>}

        <div className="grid grid-cols-2 gap-4 w-full">
          {state.pokemon.map((pokemon) => (
            <div key={pokemon.id} className="border rounded-lg p-4">
              <h2>{pokemon.name}</h2>
              <p>#{pokemon.id}</p>
              <p>Types: {pokemon.types.join(", ")}</p>
            </div>
          ))}
        </div>

        {state.hasMore && (
          <button
            onClick={() => loadMore()}
            disabled={state.loading}
            className="mt-8 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {state.loading ? "Loading..." : "Load More"}
          </button>
        )}
      </main>
    </div>
  );
}
