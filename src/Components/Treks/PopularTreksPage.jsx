import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setMonthFilter,
  setRegionFilter,
  setExperienceFilter,
  resetFilters
} from '../../store/treksSlice';

export default function PopularTreksPage() {
  const dispatch = useDispatch();
  const treks = useSelector((state) => state.treks.treks);
  const filters = useSelector((state) => state.treks.filters);

  const filteredTreks = useMemo(() => {
    return treks.filter((trek) => {
      const matchesMonth = filters.month === 'All' || trek.month.includes(filters.month);
      const matchesRegion = filters.region === 'All' || trek.region === filters.region;
      const matchesExperience = filters.experience === 'All' || trek.experience === filters.experience;
      return matchesMonth && matchesRegion && matchesExperience;
    });
  }, [treks, filters]);

  const months = [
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

  const regions = ['Himachal', 'Uttrakhand', 'Jammu & Kashmir', 'North-East', 'Nepal'];
  const experiences = ['Adventure Treks', 'Stargazing treks', 'Senior Treks', 'Challenging Treks'];

  const hasActiveFilters =
    filters.month !== 'All' || filters.region !== 'All' || filters.experience !== 'All';

  return (
    <>
      <div className="grid md:grid-cols-4 gap-3">
        <div className="bg-amber-100 p-6 border border-black-700 flex-col hidden md:block dark:bg-blue-950 dark:text-white">
          <div className="mb-6 flex justify-between items-center">
            <h1 className="text-xl font-bold dark:text-yellow-500">Filter by Categories</h1>
            {hasActiveFilters && (
              <button
                onClick={() => dispatch(resetFilters())}
                className="text-xs px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
              >
                Reset
              </button>
            )}
          </div>

          {/* Treks by Month */}
          <div className="mb-6">
            <h1 className="font-semibold mb-3 text-lg">Treks by Month</h1>
            <div className="space-y-2">
              <button
                onClick={() => dispatch(setMonthFilter('All'))}
                className={`w-full text-left px-3 py-2 rounded transition-all duration-200 ${
                  filters.month === 'All'
                    ? 'bg-yellow-300 dark:bg-gray-700 font-bold pl-5'
                    : 'hover:bg-yellow-200 dark:hover:bg-gray-800 hover:pl-5 hover:font-semibold'
                }`}
              >
                All Months
              </button>
              {months.map((month) => (
                <button
                  key={month}
                  onClick={() => dispatch(setMonthFilter(month))}
                  className={`w-full text-left px-3 py-2 rounded transition-all duration-200 ${
                    filters.month === month
                      ? 'bg-yellow-300 dark:bg-gray-700 font-bold pl-5'
                      : 'hover:bg-yellow-200 dark:hover:bg-gray-800 hover:pl-5 hover:font-semibold'
                  }`}
                >
                  {month}
                </button>
              ))}
            </div>
          </div>

          {/* Treks by Region */}
          <div className="mb-6">
            <h1 className="font-semibold mb-3 text-lg">Treks by Region</h1>
            <div className="space-y-2">
              <button
                onClick={() => dispatch(setRegionFilter('All'))}
                className={`w-full text-left px-3 py-2 rounded transition-all duration-200 ${
                  filters.region === 'All'
                    ? 'bg-yellow-300 dark:bg-gray-700 font-bold pl-5'
                    : 'hover:bg-yellow-200 dark:hover:bg-gray-800 hover:pl-5 hover:font-semibold'
                }`}
              >
                All Regions
              </button>
              {regions.map((region) => (
                <button
                  key={region}
                  onClick={() => dispatch(setRegionFilter(region))}
                  className={`w-full text-left px-3 py-2 rounded transition-all duration-200 ${
                    filters.region === region
                      ? 'bg-yellow-300 dark:bg-gray-700 font-bold pl-5'
                      : 'hover:bg-yellow-200 dark:hover:bg-gray-800 hover:pl-5 hover:font-semibold'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>

          {/* Treks by Experience */}
          <div className="mb-6">
            <h1 className="font-semibold mb-3 text-lg">Treks by Experience</h1>
            <div className="space-y-2">
              <button
                onClick={() => dispatch(setExperienceFilter('All'))}
                className={`w-full text-left px-3 py-2 rounded transition-all duration-200 ${
                  filters.experience === 'All'
                    ? 'bg-yellow-300 dark:bg-gray-700 font-bold pl-5'
                    : 'hover:bg-yellow-200 dark:hover:bg-gray-800 hover:pl-5 hover:font-semibold'
                }`}
              >
                All Types
              </button>
              {experiences.map((experience) => (
                <button
                  key={experience}
                  onClick={() => dispatch(setExperienceFilter(experience))}
                  className={`w-full text-left px-3 py-2 rounded transition-all duration-200 ${
                    filters.experience === experience
                      ? 'bg-yellow-300 dark:bg-gray-700 font-bold pl-5'
                      : 'hover:bg-yellow-200 dark:hover:bg-gray-800 hover:pl-5 hover:font-semibold'
                  }`}
                >
                  {experience}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-10 col-span-3 dark:bg-gray-800 dark:text-white">
          <div className="mb-10">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-4xl font-bold">Popular Treks</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Showing {filteredTreks.length} trek{filteredTreks.length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <div className="border border-yellow-500 w-20 mt-4"></div>
          </div>

          {filteredTreks.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl text-gray-500 dark:text-gray-400 mb-4">
                No treks found matching your filters
              </p>
              <button
                onClick={() => dispatch(resetFilters())}
                className="px-6 py-3 bg-linear-to-r from-yellow-400 to-green-500 text-white font-semibold rounded-full hover:from-yellow-500 hover:to-green-600 transition-all"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTreks.map((trek) => (
                <div
                  key={trek.id}
                  className="flex flex-col bg-white dark:bg-gray-700 rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
                >
                  <img src={trek.image} alt={trek.name} className="w-full h-56 object-cover" />
                  <div className="p-5">
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                      {trek.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-2 text-sm">
                      📍 {trek.region} | 🎯 {trek.experience}
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">{trek.description}</p>
                    <div className="flex justify-between items-center">
                      <button className="inline-block px-6 py-2 bg-linear-to-r from-yellow-400 to-green-500 text-white font-semibold rounded-full hover:from-yellow-500 hover:to-green-600 transition-all">
                        View Details
                      </button>
                      <span className="text-sm text-gray-500 dark:text-gray-400">{trek.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Why Choose AdventureIndia Section */}
      <div className="bg-amber-100 dark:bg-blue-950 dark:text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-3xl text-center mb-8 font-bold text-gray-800 dark:text-white">
            Why Choose AdventureIndia
          </p>
          <ul className="grid md:grid-cols-2 gap-8">
            <li className="font-semibold text-lg flex items-center">
              <span className="mr-3 text-2xl">⭐</span>
              5 Star Rating By Customers
            </li>
            <li className="font-semibold text-lg flex items-center">
              <span className="mr-3 text-2xl">💰</span>
              Most Reasonable Prices
            </li>
            <li className="font-semibold text-lg flex items-center">
              <span className="mr-3 text-2xl">🎯</span>
              Experienced Professionals Guidance
            </li>
            <li className="font-semibold text-lg flex items-center">
              <span className="mr-3 text-2xl">🏔️</span>
              Unique Adventure Experiences
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
