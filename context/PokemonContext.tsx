"use client";

import { Pokemon, SortOption, SortDirection } from "@/types/pokemon";
import { sortPokemon } from "@/lib/sorting";
import {
  createContext,
  Dispatch,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
} from "react";

export interface PokemonState {
  // Base data - accumulates all loaded Pokemon
  allPokemon: Pokemon[];
  // Filter/search state - separate concern
  searchQuery: string | null;
  // Pagination state
  offset: number;
  limit: number;
  hasMore: boolean;
  // UI state
  loading: boolean;
  error: string | null;
  // Sorting state
  sortBy: SortOption;
  sortDirection: SortDirection;
  displayedPokemon: Pokemon[];
}

// Action types for the reducer
export type PokemonAction =
  | {
      type: "SET_INITIAL_POKEMON";
      payload: {
        pokemon: Pokemon[];
        offset: number;
        limit: number;
        hasMore: boolean;
      };
    }
  | {
      type: "LOAD_MORE_POKEMON";
      payload: {
        pokemon: Pokemon[];
        offset: number;
        hasMore: boolean;
      };
    }
  | {
      type: "SET_LOADING";
      payload: boolean;
    }
  | {
      type: "SET_ERROR";
      payload: string | null;
    }
  | {
      type: "SET_SORTING";
      payload: {
        sortBy: SortOption;
        sortDirection: SortDirection;
      };
    }
  | {
      type: "SET_SEARCH_QUERY";
      payload: string | null;
    }
  | {
      type: "ADD_POKEMON_TO_COLLECTION";
      payload: Pokemon;
    }
  | {
      type: "CLEAR_SEARCH";
    };

// Initial state
const initialState: PokemonState = {
  allPokemon: [],
  searchQuery: null,
  displayedPokemon: [],
  loading: false,
  error: null,
  offset: 0,
  limit: 20,
  hasMore: true,
  sortBy: "number",
  sortDirection: "asc",
};

// Reducer for updating the pokemon state
function pokemonReducer(
  state: PokemonState,
  action: PokemonAction
): PokemonState {
  switch (action.type) {
    case "SET_INITIAL_POKEMON": {
      return {
        ...state,
        allPokemon: action.payload.pokemon,
        offset: action.payload.offset,
        limit: action.payload.limit,
        hasMore: action.payload.hasMore,
        loading: false,
        error: null,
        searchQuery: null, // Clear search when setting initial Pokemon
      };
    }
    case "LOAD_MORE_POKEMON": {
      // Filter out duplicates by checking if Pokemon with same ID already exists
      // a Set should be mroe performant than an array filter
      const existingIds = new Set(state.allPokemon.map((p) => p.id));
      const newPokemon = action.payload.pokemon.filter(
        (p) => !existingIds.has(p.id)
      );
      const allPokemon = [...state.allPokemon, ...newPokemon];
      return {
        ...state,
        allPokemon,
        offset: action.payload.offset,
        hasMore: action.payload.hasMore,
        loading: false,
        error: null,
      };
    }
    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };
    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
        // TODO:should this be set to false at all?
        loading: action.payload !== null ? false : state.loading,
      };
    case "SET_SORTING":
      return {
        ...state,
        sortBy: action.payload.sortBy,
        sortDirection: action.payload.sortDirection,
      };
    case "SET_SEARCH_QUERY":
      return {
        ...state,
        searchQuery: action.payload,
        loading: false,
        error: null,
      };
    case "ADD_POKEMON_TO_COLLECTION": {
      // Check if Pokemon already exists
      const exists = state.allPokemon.some((p) => p.id === action.payload.id);
      if (exists) {
        return state; // Don't add duplicates
      }
      return {
        ...state,
        allPokemon: [...state.allPokemon, action.payload],
        loading: false,
        error: null,
      };
    }
    case "CLEAR_SEARCH":
      return {
        ...state,
        searchQuery: null,
        error: null,
      };
    default:
      return state;
  }
}

export const PokemonStateContext = createContext<PokemonState | undefined>(
  undefined
);

export const PokemonDispatchContext = createContext<
  Dispatch<PokemonAction> | undefined
>(undefined);

// Provider component
export function PokemonProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(pokemonReducer, initialState);

  // Memoized filtering logic
  const filteredPokemon = useMemo(() => {
    if (!state.searchQuery?.trim()) {
      return state.allPokemon;
    }

    const query = state.searchQuery.toLowerCase().trim();
    const isNumeric = /^\d+$/.test(query);

    return state.allPokemon.filter((pokemon) => {
      if (isNumeric) {
        return pokemon.id === Number(query);
      }
      return pokemon.name.toLowerCase().includes(query);
    });
  }, [state.allPokemon, state.searchQuery]);

  // Memoized sorting - apply sorting to filtered results
  const displayedPokemon = useMemo(() => {
    return sortPokemon(filteredPokemon, state.sortBy, state.sortDirection);
  }, [filteredPokemon, state.sortBy, state.sortDirection]);

  // Enhanced state with computed displayedPokemon
  const enhancedState = useMemo(
    () => ({
      ...state,
      displayedPokemon,
    }),
    [state, displayedPokemon]
  );

  return (
    <PokemonStateContext.Provider value={enhancedState}>
      <PokemonDispatchContext.Provider value={dispatch}>
        {children}
      </PokemonDispatchContext.Provider>
    </PokemonStateContext.Provider>
  );
}

// Custom hooks
export function usePokemonState() {
  const context = useContext(PokemonStateContext);
  if (context === undefined) {
    throw new Error("usePokemonState must be used within a PokemonProvider");
  }
  return context;
}

export function usePokemonDispatch(): Dispatch<PokemonAction> {
  const context = useContext(PokemonDispatchContext);
  if (context === undefined) {
    throw new Error("usePokemonDispatch must be used within a PokemonProvider");
  }
  return context;
}

// hook that exposes some functions
export function usePokemonActions() {
  const dispatch = usePokemonDispatch();
  const state = usePokemonState();
  //TODO: Using a ref here to access the latest state value, this is maybe a pre-emptive optimisation
  const stateRef = useRef(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const loadMore = useCallback(
    async (options?: { limit?: number; offset?: number }) => {
      const currentState = stateRef.current;
      // bail out when we are already loading or we don't have more pokemon to load
      if (currentState.loading || !currentState.hasMore) return;

      dispatch({ type: "SET_LOADING", payload: true });
      dispatch({ type: "SET_ERROR", payload: null });

      try {
        const limit = options?.limit ?? currentState.limit;
        const offset =
          options?.offset ?? currentState.offset + currentState.limit;
        const response = await fetch(
          `/api/pokemon?limit=${limit}&offset=${offset}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch Pokemon");
        }

        const data = await response.json();

        dispatch({
          type: "LOAD_MORE_POKEMON",
          payload: {
            pokemon: data.pokemon,
            offset: offset,
            hasMore: data.hasMore,
          },
        });
      } catch (error) {
        dispatch({
          type: "SET_ERROR",
          payload: error instanceof Error ? error.message : "Unknown error",
        });
      }
    },
    [dispatch]
  );

  const setSorting = useCallback(
    (sortBy: SortOption, sortDirection: SortDirection) => {
      dispatch({
        type: "SET_SORTING",
        payload: { sortBy, sortDirection },
      });
    },
    [dispatch]
  );

  const searchPokemon = useCallback(
    async (query: string, signal?: AbortSignal) => {
      const currentState = stateRef.current;

      // Bail out if already loading
      if (currentState.loading) return;

      const trimmedQuery = query.trim();

      // Add minimum query length validation
      if (!trimmedQuery) {
        dispatch({ type: "CLEAR_SEARCH" });
        return;
      }

      // Minimum query length (e.g., 2 characters for names, 1 for numbers)
      const isNumeric = /^\d+$/.test(trimmedQuery);
      const minLength = isNumeric ? 1 : 2;

      if (trimmedQuery.length < minLength) {
        // Don't search for very short queries
        return;
      }

      // First, check if Pokemon exists in already-loaded Pokemon (client-side filtering)
      const queryLower = trimmedQuery.toLowerCase();
      const foundLocally = currentState.allPokemon.find((pokemon) => {
        if (isNumeric) {
          return pokemon.id === Number(trimmedQuery);
        }
        return pokemon.name.toLowerCase().includes(queryLower);
      });

      // Set search query - this will trigger client-side filtering automatically
      dispatch({ type: "SET_SEARCH_QUERY", payload: trimmedQuery });

      // If found locally, we're done - filtering will handle the display
      if (foundLocally) {
        return;
      }

      // Not found locally, query API
      dispatch({ type: "SET_LOADING", payload: true });
      dispatch({ type: "SET_ERROR", payload: null });

      try {
        const response = await fetch(
          `/api/pokemon/search?query=${encodeURIComponent(trimmedQuery)}`,
          {
            signal,
          }
        );

        // Check if request was aborted
        if (signal?.aborted) {
          dispatch({ type: "SET_LOADING", payload: false });
          return;
        }

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || "Failed to search Pokemon");
        }

        const data = await response.json();

        // Check again if request was aborted before dispatching
        if (signal?.aborted) {
          dispatch({ type: "SET_LOADING", payload: false });
          return;
        }

        // Add the Pokemon to the collection - filtering will automatically show it
        dispatch({
          type: "ADD_POKEMON_TO_COLLECTION",
          payload: data.pokemon,
        });
      } catch (error) {
        // Check for AbortError FIRST - this is the most common case
        if (error instanceof Error && error.name === "AbortError") {
          dispatch({ type: "SET_LOADING", payload: false });
          return;
        }

        // Also check if signal was aborted (double check)
        if (signal?.aborted) {
          dispatch({ type: "SET_LOADING", payload: false });
          return;
        }

        // Only dispatch error for actual errors, not aborted requests
        dispatch({ type: "SET_LOADING", payload: false });
        dispatch({
          type: "SET_ERROR",
          payload:
            error instanceof Error ? error.message : "Something went wrong",
        });
      }
    },
    [dispatch]
  );

  const clearSearch = useCallback(() => {
    console.log("Clearing search");
    dispatch({ type: "CLEAR_SEARCH" });
  }, [dispatch]);

  return { loadMore, setSorting, searchPokemon, clearSearch };
}
