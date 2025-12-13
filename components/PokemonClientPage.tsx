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
    <div className="min-h-screen bg-gray-900">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">
            Pokédex
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            Discover and explore the world of Pokémon
          </p>
        </div>

        {/* Search and Sort Controls */}
        <div className="mb-8">
          <ListUI />
        </div>

        {/* Error Message */}
        {state.error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-700 rounded-lg">
            <p className="text-red-300 font-medium">Error: {state.error}</p>
          </div>
        )}

        {/* Pokemon Grid */}
        {state.displayedPokemon.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
            {state.displayedPokemon.map((pokemon) => (
              <PokemonCard key={pokemon.id} pokemon={pokemon} />
            ))}
          </div>
        ) : (
          !state.loading && (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No Pokémon found</p>
            </div>
          )
        )}

        {/* Loading State */}
        {state.loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <p className="mt-4 text-gray-400">Loading Pokémon...</p>
          </div>
        )}

        {/* Load More Button */}
        {state.hasMore && !state.searchQuery && !state.loading && (
          <div className="text-center mt-8">
            <button
              onClick={() => loadMore()}
              disabled={state.loading}
              className="px-8 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed font-medium transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              {state.loading ? "Loading..." : "Load More"}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
