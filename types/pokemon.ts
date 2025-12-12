export interface Pokemon {
  id: number;
  name: string;
  types: string[];
  image: string;
  height: number;
  weight: number;
  stats: {
    hp: number;
    attack: number;
    defense: number;
    specialAttack: number;
    specialDefense: number;
    speed: number;
  };
  abilities: string[];
  description?: string;
}

export type SortOption = "number" | "name";
export type SortDirection = "asc" | "desc";
