import { NextResponse } from "next/server";
import { fetchPokemon } from "@/lib/pokemon";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get("limit") || "20");
  const offset = parseInt(searchParams.get("offset") || "0");

  try {
    const result = await fetchPokemon(limit, offset);

    return NextResponse.json({
      pokemon: result.pokemon,
      hasMore: result.hasMore,
      count: result.count,
    });
  } catch (error) {
    console.error("Error fetching Pokemon:", error);
    return NextResponse.json(
      { error: "Failed to fetch Pokemon data" },
      { status: 500 }
    );
  }
}
