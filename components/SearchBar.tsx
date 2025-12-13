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
    <div className="text-black">
      <label htmlFor="pokemon-search" className="">
        Search Pokemon
      </label>
      <div>
        <input
          className=" border"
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
        <p className="" aria-live="polite">
          Searching...
        </p>
      )}
      {error && debouncedQuery && !loading && (
        <p id="search-error" className="text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
