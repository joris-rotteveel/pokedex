import { Suspense } from "react";
import PokemonClientPage from "../components/PokemonClientPage";
import { fetchPokemon } from "@/lib/pokemon";

interface HomeProps {
  searchParams: Promise<{ limit?: string; offset?: string }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const limit = parseInt(params.limit || "20");
  const offset = parseInt(params.offset || "0");

  // Fetch directly server-side
  const { pokemon, hasMore } = await fetchPokemon(limit, offset);

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PokemonClientPage
        initialPokemon={pokemon}
        initialOffset={offset}
        initialLimit={limit}
        initialHasMore={hasMore}
      />
    </Suspense>
  );
}
