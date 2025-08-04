import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

interface SearchSectionProps {
  userLocation: {lat: number, lng: number} | null;
}

export function SearchSection({ userLocation }: SearchSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTrade, setSelectedTrade] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const searchResults = useQuery(api.contractors.searchContractors, {
    query: searchQuery,
    trade: selectedTrade || undefined,
    city: selectedCity || undefined,
  });

  const trades = [
    { id: "painter", name: "Painter", icon: "🎨" },
    { id: "tile_installer", name: "Tile Installer", icon: "🔲" },
    { id: "furniture_maker", name: "Furniture Maker", icon: "🪑" },
    { id: "electrician", name: "Electrician", icon: "⚡" },
    { id: "plumber", name: "Plumber", icon: "🔧" },
    { id: "carpenter", name: "Carpenter", icon: "🔨" },
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search contractors, services..."
          className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-xl border-0 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
        />
        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl">
          🔍
        </span>
      </div>

      {/* Trade Categories */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3">Popular Services</h3>
        <div className="grid grid-cols-3 gap-3">
          {trades.map((trade) => (
            <button
              key={trade.id}
              onClick={() => setSelectedTrade(selectedTrade === trade.id ? "" : trade.id)}
              className={`p-4 rounded-xl border-2 transition-colors ${
                selectedTrade === trade.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <div className="text-2xl mb-2">{trade.icon}</div>
              <div className="text-sm font-medium text-gray-900">{trade.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Location Filter */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3">Filter by City</h3>
        <input
          type="text"
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          placeholder="Enter city name"
          className="w-full px-4 py-3 bg-gray-100 rounded-xl border-0 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
        />
      </div>

      {/* Search Results */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3">
          {searchQuery || selectedTrade || selectedCity ? "Search Results" : "Featured Contractors"}
        </h3>
        
        {!searchResults ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : searchResults.length === 0 ? (
          <div className="text-center py-8">
            <span className="text-4xl mb-2 block">🔍</span>
            <p className="text-gray-600">No contractors found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {searchResults.map((contractor) => (
              <div key={contractor._id} className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-xl overflow-hidden flex-shrink-0">
                    {contractor.profileImageUrl ? (
                      <img
                        src={contractor.profileImageUrl}
                        alt={contractor.businessName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-blue-500 flex items-center justify-center text-white font-semibold">
                        {contractor.businessName.charAt(0)}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900 truncate">
                          {contractor.businessName}
                        </h4>
                        <p className="text-sm text-blue-600 capitalize">
                          {contractor.trade.replace("_", " ")}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          {contractor.location.city}, {contractor.location.state}
                        </p>
                      </div>
                      
                      <div className="text-right flex-shrink-0">
                        <div className="flex items-center space-x-1 mb-1">
                          <span className="text-yellow-400">⭐</span>
                          <span className="text-sm font-medium">{contractor.rating}</span>
                          <span className="text-xs text-gray-500">({contractor.reviewCount})</span>
                        </div>
                        {contractor.isVerified && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                            ✓ Verified
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                      {contractor.description}
                    </p>
                    
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-sm font-medium text-gray-900">
                        {contractor.priceRange}
                      </span>
                      <div className="flex space-x-2">
                        <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                          Contact
                        </button>
                        <button className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors">
                          View Profile
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
