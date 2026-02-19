import { useState, useMemo } from 'react';
import { useAdventures } from '../../hooks/useAdventures';
import AdventureCard from './AdventureCard';
import FilterBar from './FilterBar';

export default function AdventureSports() {
  // CUSTOM HOOK: Using our custom hook to fetch adventures
  const { adventures, loading } = useAdventures();
  
  // useState: Managing filter state
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  
  // useState: Managing search query
  const [searchQuery, setSearchQuery] = useState('');

  // useMemo: Optimizing filtered results (only recalculates when dependencies change)
  const filteredAdventures = useMemo(() => {
    let filtered = adventures;
    
    // Filter by difficulty
    if (selectedDifficulty !== 'All') {
      filtered = filtered.filter(adv => adv.difficulty === selectedDifficulty);
    }
    
    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(adv => 
        adv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        adv.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    return filtered;
  }, [adventures, selectedDifficulty, searchQuery]);

  // Event Handler: Handle booking (callback prop example)
  const handleBook = (adventure) => {
    alert(`Booking ${adventure.title}! This would open a booking modal in production.`);
    console.log('Booking adventure:', adventure);
  };

  // Conditional Rendering: Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-500 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 dark:text-gray-400">Loading Adventures...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Adventure Sports
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Push your limits and create unforgettable memories
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-green-500 mx-auto mt-4"></div>
        </div>

        {/* Search Bar - Controlled Component */}
        <div className="mb-8 max-w-2xl mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search adventures..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-3 pl-12 rounded-full bg-white dark:bg-gray-800 text-gray-800 dark:text-white border-2 border-gray-300 dark:border-gray-700 focus:border-green-500 dark:focus:border-yellow-400 focus:outline-none transition-colors"
            />
            <svg className="w-5 h-5 absolute left-4 top-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

        {/* Filter Bar - Component with Props */}
        <FilterBar 
          selectedDifficulty={selectedDifficulty}
          onFilterChange={setSelectedDifficulty}
          adventureCount={filteredAdventures.length}
        />

        {/* Conditional Rendering: Show message if no results */}
        {filteredAdventures.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-2xl text-gray-500 dark:text-gray-400">
              No adventures found matching your criteria
            </p>
          </div>
        ) : (
          /* Cards Grid - Using map with key prop */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredAdventures.map((adventure) => (
              <AdventureCard 
                key={adventure.id}
                adventure={adventure}
                onBook={handleBook}
              />
            ))}
          </div>
        )}

        {/* Bottom CTA Section */}
        <div className="mt-16 text-center bg-gradient-to-r from-yellow-400 via-green-400 to-green-600 dark:from-purple-900 dark:via-fuchsia-800 dark:to-pink-900 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready for Your Next Adventure?
          </h2>
          <p className="text-white mb-6 text-lg">
            Contact us today to customize your perfect adventure package
          </p>
          <button className="px-8 py-3 bg-white text-green-600 dark:text-purple-900 font-bold rounded-full hover:bg-gray-100 transform hover:scale-105 transition-all shadow-lg">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
}
