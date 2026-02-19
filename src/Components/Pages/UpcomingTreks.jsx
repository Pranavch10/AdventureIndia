import { useMemo } from 'react';
import { useSelector } from 'react-redux';

export default function UpcomingTreks() {
  const treks = useSelector((state) => state.treks.treks);

  const upcomingTreks = useMemo(() => {
    const monthNames = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December'
    ];
    const currentMonth = new Date().getMonth();
    const nextMonths = [
      monthNames[currentMonth],
      monthNames[(currentMonth + 1) % 12],
      monthNames[(currentMonth + 2) % 12]
    ];

    const filtered = treks.filter((trek) => trek.month.some((m) => nextMonths.includes(m)));
    return filtered.slice(0, 8);
  }, [treks]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">Upcoming Treks</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Handpicked adventures happening over the next few months
          </p>
          <div className="w-24 h-1 bg-linear-to-r from-yellow-400 to-green-500 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingTreks.map((trek) => (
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
                  <button className="px-5 py-2 bg-linear-to-r from-yellow-400 to-green-500 text-white rounded-full font-semibold hover:from-yellow-500 hover:to-green-600">
                    Enquire Now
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
