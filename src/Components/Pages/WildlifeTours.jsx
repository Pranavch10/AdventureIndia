const wildlifeTours = [
  {
    id: 1,
    name: 'Ranthambore Safari',
    description: 'Spot tigers in the wild with expert naturalists.',
    duration: '2 Days',
    image: 'https://images.pexels.com/photos/1054666/pexels-photo-1054666.jpeg'
  },
  {
    id: 2,
    name: 'Kaziranga Rhino Trail',
    description: 'Explore the UNESCO site famous for one-horned rhinos.',
    duration: '3 Days',
    image: 'https://images.pexels.com/photos/247431/pexels-photo-247431.jpeg'
  },
  {
    id: 3,
    name: 'Jim Corbett Wilderness',
    description: 'Jeep safari and forest lodge stay in Corbett.',
    duration: '3 Days',
    image: 'https://images.pexels.com/photos/247502/pexels-photo-247502.jpeg'
  }
];

export default function WildlifeTours() {
  return (
    <div className="min-h-screen bg-emerald-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">Wildlife Tours</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Guided safaris to the most iconic wildlife reserves in India
          </p>
          <div className="w-24 h-1 bg-linear-to-r from-emerald-400 to-green-500 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wildlifeTours.map((tour) => (
            <div key={tour.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
              <img src={tour.image} alt={tour.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{tour.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{tour.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{tour.duration}</span>
                  <button className="px-5 py-2 bg-linear-to-r from-emerald-400 to-green-500 text-white rounded-full font-semibold hover:from-emerald-500 hover:to-green-600">
                    Book Safari
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
