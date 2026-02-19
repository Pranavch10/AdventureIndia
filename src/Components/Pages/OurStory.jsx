export default function OurStory() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">Our Story</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Building India’s most trusted adventure and trekking community
          </p>
          <div className="w-24 h-1 bg-linear-to-r from-yellow-400 to-green-500 mx-auto mt-4"></div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 space-y-6">
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            AdventureIndia started with a simple goal: make the Himalayas accessible, safe, and unforgettable for every explorer.
            From weekend treks to high-altitude expeditions, we curate experiences led by certified guides and local experts.
          </p>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            We partner with local communities to create sustainable travel while ensuring that every itinerary is adventure-ready,
            comfortable, and culturally enriching. Over the years, thousands of travelers have joined us for treks, safaris,
            spiritual journeys, and gear rentals.
          </p>
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">10K+</h3>
              <p className="text-gray-600 dark:text-gray-300">Happy Trekkers</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">120+</h3>
              <p className="text-gray-600 dark:text-gray-300">Curated Routes</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">50+</h3>
              <p className="text-gray-600 dark:text-gray-300">Expert Guides</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
