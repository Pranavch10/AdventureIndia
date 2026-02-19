// PROPS: Component receives filter options and handlers as props
export default function FilterBar({ selectedDifficulty, onFilterChange, adventureCount }) {
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  return (
    <div className="mb-8 flex flex-wrap gap-4 items-center justify-between">
      <div className="flex gap-2">
        <span className="text-gray-700 dark:text-gray-300 font-semibold mr-2">Filter by:</span>
        {difficulties.map((difficulty) => (
          <button
            key={difficulty}
            onClick={() => onFilterChange(difficulty)}
            className={`px-4 py-2 rounded-full font-semibold transition-all ${
              selectedDifficulty === difficulty
                ? 'bg-gradient-to-r from-yellow-400 to-green-500 text-white shadow-lg'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {difficulty}
          </button>
        ))}
      </div>
      
      {/* Conditional Rendering: Show count of filtered items */}
      <div className="text-gray-600 dark:text-gray-400">
        Showing <span className="font-bold text-green-600 dark:text-yellow-400">{adventureCount}</span> adventure{adventureCount !== 1 ? 's' : ''}
      </div>
    </div>
  );
}
