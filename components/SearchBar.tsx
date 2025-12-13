"use client";

import { useState, useEffect, useRef } from "react";
import { usePokemonState, usePokemonActions } from "../context/PokemonContext";

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default function SearchBar() {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery, 300);
  const abortControllerRef = useRef<AbortController | null>(null);
  const { searchPokemon, clearSearch } = usePokemonActions(); // Add clearSearch
  const { loading, error, searchQuery: stateSearchQuery } = usePokemonState();
  console.log("🚀 ~ SearchBar ~ stateSearchQuery:", stateSearchQuery);

  useEffect(() => {
    // Cancel previous request if user is still typing
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    if (debouncedQuery.trim()) {
      const abortController = new AbortController();
      abortControllerRef.current = abortController;
      searchPokemon(debouncedQuery, abortController.signal);
    } else {
      clearSearch();
    }

    return () => {
      // Cleanup: cancel request if component unmounts or query changes
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [debouncedQuery, searchPokemon, clearSearch]);

  return (
    <div className="w-full">
      <label
        htmlFor="pokemon-search"
        className="block text-sm font-medium text-gray-300 mb-2"
      >
        Search Pokémon
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg
            className="h-5 w-5 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <input
          className="w-full pl-10 pr-4 py-2.5 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-white placeholder-gray-500"
          id="pokemon-search"
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by name or number..."
          aria-label="Search Pokemon by name or number"
          aria-describedby={error ? "search-error" : undefined}
        />
      </div>
      {loading && debouncedQuery && (
        <p
          className="mt-2 text-sm text-gray-400 flex items-center gap-2"
          aria-live="polite"
        >
          <svg
            className="animate-spin h-4 w-4 text-blue-500"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          Searching...
        </p>
      )}
      {error && debouncedQuery && !loading && (
        <p
          id="search-error"
          className="mt-2 text-sm text-red-400 font-medium"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}
