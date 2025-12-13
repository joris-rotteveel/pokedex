import { Pokemon, SortOption, SortDirection } from "@/types/pokemon";

export function sortPokemon(
  pokemon: Pokemon[],
  sortBy: SortOption,
  direction: SortDirection
): Pokemon[] {
  const sorted = [...pokemon].sort((a, b) => {
    let comparison = 0;

    if (sortBy === "number") {
      comparison = a.id - b.id;
    } else if (sortBy === "name") {
      comparison = a.name.localeCompare(b.name);
    }

    return direction === "asc" ? comparison : -comparison;
  });

  return sorted;
}
