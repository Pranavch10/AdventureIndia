import { useState } from 'react';

// PROPS: This component receives adventure data as props
export default function AdventureCard({ adventure, onBook }) {
  // useState: Managing local state for liked/favorite status
  const [isLiked, setIsLiked] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  // Event Handler: Toggle like status
  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  // Event Handler: Handle booking click (demonstrates callback props)
  const handleBookClick = () => {
    onBook(adventure);
  };

  // Conditional Rendering: Different badge colors based on difficulty
  const getDifficultyBadgeColor = () => {
    switch (adventure.difficulty) {
      case 'Beginner':
        return 'bg-green-500 text-white';
      case 'Intermediate':
        return 'bg-yellow-500 text-white';
      case 'Advanced':
        return 'bg-red-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300">
      {/* Image Container with Gradient Overlay */}
      <div className="relative h-56 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50 z-10"></div>
        
        {/* Conditional Rendering: Show loading spinner until image loads */}
        {!isImageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-200 dark:bg-gray-700">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
          </div>
        )}
        
        <img
          src={adventure.image}
          alt={adventure.title}
          className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${
            isImageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setIsImageLoaded(true)}
        />
        
        {/* Difficulty Badge - Uses conditional function */}
        <div className="absolute top-4 right-4 z-20">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyBadgeColor()}`}>
            {adventure.difficulty}
          </span>
        </div>

        {/* Like Button - useState example */}
        <button
          onClick={handleLike}
          className="absolute top-4 left-4 z-20 bg-white/80 dark:bg-gray-800/80 p-2 rounded-full hover:bg-white dark:hover:bg-gray-700 transition-all"
        >
          <svg
            className={`w-5 h-5 ${isLiked ? 'fill-red-500' : 'fill-gray-400'} transition-colors`}
            viewBox="0 0 20 20"
          >
            <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
          </svg>
        </button>
      </div>

      {/* Card Content */}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3 group-hover:text-green-600 dark:group-hover:text-yellow-400 transition-colors">
          {adventure.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
          {adventure.description}
        </p>
        
        {/* Footer */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            {adventure.duration}
          </div>
          <button 
            onClick={handleBookClick}
            className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-green-500 text-white font-semibold rounded-full hover:from-yellow-500 hover:to-green-600 transform hover:scale-105 transition-all text-sm"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
