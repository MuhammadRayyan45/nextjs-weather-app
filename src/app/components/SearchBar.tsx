"use client";

import { useState } from "react";
import { Search, MapPin } from "lucide-react";

type SearchBarProps = {
  onSearch: (city: string) => void;
  onCurrentLocation: () => void;
};

const SearchBar = ({
  onSearch,
  onCurrentLocation,
}: SearchBarProps) => {
  const [input, setInput] = useState("");

  const handleSearch = () => {
    const city = input.trim();

    if (!city) return;

    onSearch(city);
    setInput("");
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="mx-auto mt-10 flex max-w-2xl items-center gap-2 rounded-2xl border border-white/20 bg-white/10 p-2 shadow-xl backdrop-blur-xl">

      {/* Search Icon */}
      <Search className="ml-3 text-gray-300" size={22} />

      {/* Input */}
      <input
        type="text"
        placeholder="Search city..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        className="w-full bg-transparent px-2 py-3 text-white placeholder:text-gray-400 outline-none"
      />

      {/* Search Button */}
      <button
        onClick={handleSearch}
        disabled={!input.trim()}
        className="rounded-xl bg-sky-500 px-5 py-3 font-semibold text-white transition-all duration-300 hover:bg-sky-600 disabled:cursor-not-allowed disabled:bg-slate-600"
      >
        Search
      </button>

      {/* Current Location Button */}
      <button
        onClick={onCurrentLocation}
        className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500 text-white transition-all duration-300 hover:bg-emerald-600"
        title="Use Current Location"
      >
        <MapPin size={22} />
      </button>

    </div>
  );
};

export default SearchBar;