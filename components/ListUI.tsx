"use client";

import { SortOption, SortDirection } from "@/types/pokemon";
import { usePokemonState, usePokemonActions } from "../context/PokemonContext";
import SearchBar from "./SearchBar";

export default function ListUI() {
  const state = usePokemonState();
  const { setSorting } = usePokemonActions();

  const handleSortByChange = (sortBy: SortOption) => {
    setSorting(sortBy, state.sortDirection);
  };

  const handleSortDirectionChange = (sortDirection: SortDirection) => {
    setSorting(state.sortBy, sortDirection);
  };

  return (
    <div className="flex flex-col gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
      <SearchBar />
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700">Sort By</label>
        <div className="flex gap-2">
          <button
            onClick={() => handleSortByChange("number")}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              state.sortBy === "number"
                ? "bg-blue-500 text-white"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            Number
          </button>
          <button
            onClick={() => handleSortByChange("name")}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              state.sortBy === "name"
                ? "bg-blue-500 text-white"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            Name
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700">Direction</label>
        <div className="flex gap-2">
          <button
            onClick={() => handleSortDirectionChange("asc")}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              state.sortDirection === "asc"
                ? "bg-blue-500 text-white"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            Ascending
          </button>
          <button
            onClick={() => handleSortDirectionChange("desc")}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              state.sortDirection === "desc"
                ? "bg-blue-500 text-white"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            Descending
          </button>
        </div>
      </div>
    </div>
  );
}
