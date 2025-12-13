"use client";

import { Pokemon } from "@/types/pokemon";
import { useEffect } from "react";
import {
  usePokemonActions,
  usePokemonDispatch,
  usePokemonState,
} from "../context/PokemonContext";
import PokemonCard from "./PokemonCard";
import ListUI from "./ListUI";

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
    if (state.searchQuery) return;
    dispatch({
      type: "SET_INITIAL_POKEMON",
      payload: {
        pokemon: initialPokemon,
        offset: initialOffset,
        limit: initialLimit,
        hasMore: initialHasMore,
      },
    });
  }, [
    dispatch,
    initialPokemon,
    initialOffset,
    initialLimit,
    initialHasMore,
    state.searchQuery,
  ]);

  return (
    <div className="flex items-center justify-center">
      <main className="flex flex-col items-center gap-6">
        <h1 className="">Pokedex</h1>

        <div>
          <ListUI />
        </div>
        {state.error && <div>Error: {state.error}</div>}

        <div className="grid grid-cols-2 gap-4 w-full">
          {state.displayedPokemon.map((pokemon) => (
            <div key={pokemon.id} className="">
              <PokemonCard pokemon={pokemon} />
            </div>
          ))}
        </div>

        {state.hasMore && !state.searchQuery && (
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
