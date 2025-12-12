"use client";

import { Pokemon } from "@/types/pokemon";
import {
  createContext,
  Dispatch,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useRef,
} from "react";

export interface PokemonState {
  pokemon: Pokemon[];
  loading: boolean;
  error: string | null;
  // lets keep offset and limit in state, we can expose this to an UI element?
  offset: number;
  limit: number;
  hasMore: boolean;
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
    };

// Initial state
const initialState: PokemonState = {
  pokemon: [],
  loading: false,
  error: null,
  offset: 0,
  limit: 20,
  hasMore: true,
};

// Reducer for updating the pokemon state
function pokemonReducer(
  state: PokemonState,
  action: PokemonAction
): PokemonState {
  switch (action.type) {
    case "SET_INITIAL_POKEMON":
      return {
        ...state,
        pokemon: action.payload.pokemon,
        offset: action.payload.offset,
        limit: action.payload.limit,
        hasMore: action.payload.hasMore,
        loading: false,
        error: null,
      };
    case "LOAD_MORE_POKEMON":
      return {
        ...state,
        pokemon: [...state.pokemon, ...action.payload.pokemon],
        offset: action.payload.offset,
        hasMore: action.payload.hasMore,
        loading: false,
        error: null,
      };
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

  return (
    <PokemonStateContext.Provider value={state}>
      <PokemonDispatchContext.Provider value={dispatch}>
        {children}
      </PokemonDispatchContext.Provider>
    </PokemonStateContext.Provider>
  );
}

// Custom hooks
export function usePokemonState(): PokemonState {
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

  return { loadMore };
}
