import { Pokemon } from "@/types/pokemon";

export const POKEAPI_BASE = "https://pokeapi.co/api/v2";

export interface FetchPokemonResult {
  pokemon: Pokemon[];
  hasMore: boolean;
  count?: number;
}

// Type for PokeAPI response structure, done with Cursor
export interface PokeApiPokemonResponse {
  id: number;
  name: string;
  types: Array<{ type: { name: string } }>;
  sprites: {
    front_default: string | null;
    other?: {
      "official-artwork"?: {
        front_default: string | null;
      };
    };
  };
  height: number;
  weight: number;
  stats: Array<{
    stat: { name: string };
    base_stat: number;
  }>;
  abilities: Array<{ ability: { name: string } }>;
}

// Helper function to transform API response to Pokemon type
export function transformPokemonData(
  detailData: PokeApiPokemonResponse
): Pokemon {
  return {
    id: detailData.id,
    name: detailData.name,
    types: detailData.types.map((type) => type.type.name),
    image:
      detailData.sprites.other?.["official-artwork"]?.front_default ||
      detailData.sprites.front_default ||
      "",
    height: detailData.height,
    weight: detailData.weight,
    stats: {
      hp:
        detailData.stats.find((stat) => stat.stat.name === "hp")?.base_stat ||
        0,
      attack:
        detailData.stats.find((stat) => stat.stat.name === "attack")
          ?.base_stat || 0,
      defense:
        detailData.stats.find((stat) => stat.stat.name === "defense")
          ?.base_stat || 0,
      specialAttack:
        detailData.stats.find((stat) => stat.stat.name === "special-attack")
          ?.base_stat || 0,
      specialDefense:
        detailData.stats.find((stat) => stat.stat.name === "special-defense")
          ?.base_stat || 0,
      speed:
        detailData.stats.find((stat) => stat.stat.name === "speed")
          ?.base_stat || 0,
    },
    abilities: detailData.abilities.map((ability) => ability.ability.name),
  };
}

export async function fetchPokemon(
  limit: number = 20,
  offset: number = 0
): Promise<FetchPokemonResult> {
  try {
    //TODO: DEV NOTE: used Cursor to parse the response into something useful, probably worth checking later
    // Fetch list of pokemons
    const listResponse = await fetch(
      `${POKEAPI_BASE}/pokemon?limit=${limit}&offset=${offset}`,
      // just n case there will be new pokemons?
      { next: { revalidate: 3600 } }
    );

    if (!listResponse.ok) {
      throw new Error("Failed to fetch Pokemon list");
    }

    const listData = await listResponse.json();

    // Fetch details for each Pokemon
    const pokemonDetails = await Promise.all(
      listData.results.map(async (result: { name: string; url: string }) => {
        const detailResponse = await fetch(result.url, {
          next: { revalidate: 3600 },
        });

        if (!detailResponse.ok) {
          throw new Error(`Failed to fetch details for ${result.name}`);
        }

        const detailData = await detailResponse.json();
        return transformPokemonData(detailData);
      })
    );

    return {
      pokemon: pokemonDetails,
      hasMore: listData.next !== null,
      count: listData.count,
    };
  } catch (error) {
    console.error("Error fetching Pokemon:", error);
    throw error;
  }
}

export async function fetchPokemonById(id: number): Promise<Pokemon> {
  try {
    const response = await fetch(`${POKEAPI_BASE}/pokemon/${id}`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon with id ${id}`);
    }

    const data = await response.json();
    return transformPokemonData(data);
  } catch (error) {
    console.error(`Error fetching Pokemon ${id}:`, error);
    throw error;
  }
}
