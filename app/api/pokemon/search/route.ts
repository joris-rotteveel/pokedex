import {
  POKEAPI_BASE,
  PokeApiPokemonResponse,
  transformPokemonData,
} from "@/lib/pokemon";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query");

  if (!query) {
    return NextResponse.json(
      { error: "Query parameter is required" },
      { status: 400 }
    );
  }

  // Add validation/safety
  const trimmedQuery = query.trim();

  if (trimmedQuery.length === 0) {
    return NextResponse.json(
      { error: "Query cannot be empty" },
      { status: 400 }
    );
  }

  try {
    // TODO: this APi only returns the pokemon that 100% matches the query - no partials
    // potential use of AI could help here
    const searchParam = trimmedQuery.toLowerCase();
    const response = await fetch(`${POKEAPI_BASE}/pokemon/${searchParam}`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json(
          { error: `Pokemon "${query}" not found` },
          { status: 404 }
        );
      }
      throw new Error(`Failed to fetch Pokemon: ${response.statusText}`);
    }

    const data: PokeApiPokemonResponse = await response.json();
    const pokemon = transformPokemonData(data);

    return NextResponse.json({ pokemon });
  } catch (error) {
    console.error("Error searching Pokemon:", error);
    return NextResponse.json(
      { error: `Pokemon "${query}" not found` },
      { status: 404 }
    );
  }
}
