import { Search } from 'lucide-react';

export default function SearchBar({ city, setCity, onSearch, loading }) {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8 border border-white/20 mb-4 sm:mb-6">
      <div className="relative max-w-2xl mx-auto">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Search for a city..."
          className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-full bg-white/20 backdrop-blur text-white placeholder-white/60 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 pr-12 sm:pr-14 text-sm sm:text-base"
        />
        <button
          onClick={onSearch}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/40 p-2 sm:p-3 rounded-full transition-all disabled:opacity-50"
          disabled={loading}
        >
          <Search className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        </button>
      </div>
    </div>
  );
}