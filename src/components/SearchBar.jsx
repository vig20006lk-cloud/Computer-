import React from 'react';
import { Search, X } from 'lucide-react';

const SearchBar = ({ searchTerm, setSearchTerm, placeholder = "Search for food or restaurants...", onSearchSubmit }) => {
  const handleClear = () => {
    setSearchTerm('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(searchTerm);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full relative">
      <div className="relative flex items-center bg-white rounded-2xl shadow-lg border border-gray-100 p-2 transition-all focus-within:ring-2 focus-within:ring-orange-500/20 focus-within:border-orange-500">
        <div className="pl-3 pr-2 text-gray-400">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-gray-800 text-sm md:text-base font-medium placeholder-gray-400 focus:outline-none pr-2 py-2"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={handleClear}
            className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 mr-2 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          type="submit"
          className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm rounded-xl shadow-md shadow-orange-200 transition-all hover:scale-[1.02] shrink-0"
        >
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
