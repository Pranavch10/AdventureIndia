import { useMemo } from 'react';
import { useSelector } from 'react-redux';

export default function WinterTreks() {
  const treks = useSelector((state) => state.treks.treks);

  const winterTreks = useMemo(() => {
    const winterMonths = ['December', 'January', 'February'];
    return treks.filter((trek) => trek.month.some((m) => winterMonths.includes(m)));
  }, [treks]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">Winter Treks</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Snowy trails, frozen lakes, and the best of the Himalayas in winter
          </p>
          <div className="w-24 h-1 bg-linear-to-r from-blue-400 to-cyan-500 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {winterTreks.map((trek) => (
            <div
              key={trek.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all"
            >
              <img src={trek.image} alt={trek.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                  {trek.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-2 text-sm">
                  📍 {trek.region} | 🎯 {trek.experience}
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{trek.description}</p>
                <div className="flex justify-between items-center">
                  <button className="px-5 py-2 bg-linear-to-r from-blue-400 to-cyan-500 text-white rounded-full font-semibold hover:from-blue-500 hover:to-cyan-600">
                    View Schedule
                  </button>
                  <span className="text-sm text-gray-500 dark:text-gray-400">{trek.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
