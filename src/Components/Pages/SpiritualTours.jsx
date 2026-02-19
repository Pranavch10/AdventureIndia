const spiritualTours = [
  {
    id: 1,
    name: 'Char Dham Yatra',
    description: 'Visit Yamunotri, Gangotri, Kedarnath, and Badrinath.',
    duration: '10 Days'
  },
  {
    id: 2,
    name: 'Varanasi & Sarnath',
    description: 'Experience the spiritual capital of India with Ganga aarti.',
    duration: '4 Days'
  },
  {
    id: 3,
    name: 'Golden Temple Retreat',
    description: 'Amritsar’s spiritual ambience with heritage walk.',
    duration: '3 Days'
  }
];

export default function SpiritualTours() {
  return (
    <div className="min-h-screen bg-amber-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">Spiritual Tours</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Soulful journeys to India’s most sacred destinations
          </p>
          <div className="w-24 h-1 bg-linear-to-r from-amber-400 to-orange-500 mx-auto mt-4"></div>
        </div>

        <div className="grid gap-6">
          {spiritualTours.map((tour) => (
            <div key={tour.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{tour.name}</h3>
                <span className="text-sm text-gray-500 dark:text-gray-400">{tour.duration}</span>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mt-3">{tour.description}</p>
              <div className="mt-4">
                <button className="px-5 py-2 bg-linear-to-r from-amber-400 to-orange-500 text-white rounded-full font-semibold hover:from-amber-500 hover:to-orange-600">
                  Plan Your Trip
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
