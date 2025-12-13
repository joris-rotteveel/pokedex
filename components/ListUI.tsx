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
    <div className="flex flex-col gap-6 p-4 sm:p-6 bg-gray-800 rounded-lg border border-gray-700 shadow-sm">
      <SearchBar />

      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
        {/* Sort By Section */}
        <div className="flex flex-col gap-2 flex-1">
          <label className="text-sm font-medium text-gray-300">Sort By</label>
          <div className="flex gap-2">
            <button
              onClick={() => handleSortByChange("number")}
              className={`flex-1 px-4 py-2 rounded-md font-medium transition-colors ${
                state.sortBy === "number"
                  ? "bg-blue-500 text-white shadow-md"
                  : "bg-gray-700 text-gray-300 border border-gray-600 hover:bg-gray-600"
              }`}
            >
              Number
            </button>
            <button
              onClick={() => handleSortByChange("name")}
              className={`flex-1 px-4 py-2 rounded-md font-medium transition-colors ${
                state.sortBy === "name"
                  ? "bg-blue-500 text-white shadow-md"
                  : "bg-gray-700 text-gray-300 border border-gray-600 hover:bg-gray-600"
              }`}
            >
              Name
            </button>
          </div>
        </div>

        {/* Direction Section */}
        <div className="flex flex-col gap-2 flex-1">
          <label className="text-sm font-medium text-gray-300">Direction</label>
          <div className="flex gap-2">
            <button
              onClick={() => handleSortDirectionChange("asc")}
              className={`flex-1 px-4 py-2 rounded-md font-medium transition-colors ${
                state.sortDirection === "asc"
                  ? "bg-blue-500 text-white shadow-md"
                  : "bg-gray-700 text-gray-300 border border-gray-600 hover:bg-gray-600"
              }`}
            >
              Ascending
            </button>
            <button
              onClick={() => handleSortDirectionChange("desc")}
              className={`flex-1 px-4 py-2 rounded-md font-medium transition-colors ${
                state.sortDirection === "desc"
                  ? "bg-blue-500 text-white shadow-md"
                  : "bg-gray-700 text-gray-300 border border-gray-600 hover:bg-gray-600"
              }`}
            >
              Descending
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
