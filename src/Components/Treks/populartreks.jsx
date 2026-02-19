import { useState, useMemo } from 'react';

export default function PopularTreks() {
  // useState: Managing filter state
  const [selectedMonth, setSelectedMonth] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedExperience, setSelectedExperience] = useState('All');

  // Trek data with filter properties
  const allTreks = [
    {
      id: 1,
      name: "Hampta Pass Trek",
      description: "Scenic Himalayan trek connecting Kullu and Lahaul valleys.",
      image: "https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg",
      duration: "5 Days",
      region: "Himachal",
      month: ["May", "June", "July", "August", "September"],
      experience: "Adventure Treks"
    },
    {
      id: 2,
      name: "Kedarkantha Trek",
      description: "Winter wonderland trek with stunning summit views.",
      image: "https://images.pexels.com/photos/3408354/pexels-photo-3408354.jpeg",
      duration: "6 Days",
      region: "Uttrakhand",
      month: ["December", "January", "February", "March", "April"],
      experience: "Adventure Treks"
    },
    {
      id: 3,
      name: "Valley of Flowers Trek",
      description: "UNESCO World Heritage site with alpine flowers and meadows.",
      image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      duration: "7 Days",
      region: "Uttrakhand",
      month: ["July", "August", "September"],
      experience: "Stargazing treks"
    },
    {
      id: 4,
      name: "Chadar Trek",
      description: "Walk on the frozen Zanskar River in extreme conditions.",
      image: "https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg",
      duration: "9 Days",
      region: "Jammu & Kashmir",
      month: ["January", "February"],
      experience: "Challenging Treks"
    },
    {
      id: 5,
      name: "Triund Trek",
      description: "Easy trek with panoramic views of Dhauladhar ranges.",
      image: "https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg",
      duration: "2 Days",
      region: "Himachal",
      month: ["March", "April", "May", "June", "September", "October", "November"],
      experience: "Senior Treks"
    },
    {
      id: 6,
      name: "Sandakphu Trek",
      description: "Highest peak in West Bengal with views of four 8000m peaks.",
      image: "https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg",
      duration: "6 Days",
      region: "North-East",
      month: ["April", "May", "October", "November"],
      experience: "Adventure Treks"
    },
    {
      id: 7,
      name: "Everest Base Camp Trek",
      description: "Iconic trek to the base of world's highest mountain.",
      image: "https://images.pexels.com/photos/2259232/pexels-photo-2259232.jpeg",
      duration: "12 Days",
      region: "Nepal",
      month: ["March", "April", "May", "September", "October", "November"],
      experience: "Challenging Treks"
    },
    {
      id: 8,
      name: "Roopkund Trek",
      description: "Mystery lake trek with skeletal remains and stunning views.",
      image: "https://images.pexels.com/photos/2325446/pexels-photo-2325446.jpeg",
      duration: "8 Days",
      region: "Uttrakhand",
      month: ["May", "June", "September", "October"],
      experience: "Adventure Treks"
    },
    {
      id: 9,
      name: "Kashmir Great Lakes Trek",
      description: "Alpine lakes trek through meadows and mountain passes.",
      image: "https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg",
      duration: "8 Days",
      region: "Jammu & Kashmir",
      month: ["July", "August", "September"],
      experience: "Stargazing treks"
    },
    {
      id: 10,
      name: "Pin Parvati Pass Trek",
      description: "High altitude challenging trek connecting Kullu and Spiti valleys.",
      image: "https://images.pexels.com/photos/2440024/pexels-photo-2440024.jpeg",
      duration: "11 Days",
      region: "Himachal",
      month: ["July", "August", "September"],
      experience: "Challenging Treks"
    },
    {
      id: 11,
      name: "Beas Kund Trek",
      description: "Scenic trek to the source of Beas River with mountain views.",
      image: "https://images.pexels.com/photos/2259232/pexels-photo-2259232.jpeg",
      duration: "4 Days",
      region: "Himachal",
      month: ["May", "June", "July", "August", "September", "October"],
      experience: "Senior Treks"
    },
    {
      id: 12,
      name: "Tarsar Marsar Trek",
      description: "Twin alpine lakes trek in Kashmir with pristine beauty.",
      image: "https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg",
      duration: "8 Days",
      region: "Jammu & Kashmir",
      month: ["June", "July", "August", "September"],
      experience: "Adventure Treks"
    },
    {
      id: 13,
      name: "Bali Pass Trek",
      description: "Challenging pass trek connecting Yamunotri and Har ki Dun.",
      image: "https://images.pexels.com/photos/2325446/pexels-photo-2325446.jpeg",
      duration: "8 Days",
      region: "Uttrakhand",
      month: ["May", "June", "September", "October"],
      experience: "Challenging Treks"
    },
    {
      id: 14,
      name: "Rupin Pass Trek",
      description: "Diverse terrain trek with waterfalls, meadows, and snow.",
      image: "https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg",
      duration: "8 Days",
      region: "Uttrakhand",
      month: ["May", "June", "September", "October"],
      experience: "Adventure Treks"
    },
    {
      id: 15,
      name: "Ali Bedni Bugyal Trek",
      description: "Beautiful meadows trek with panoramic Himalayan views.",
      image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      duration: "6 Days",
      region: "Uttrakhand",
      month: ["May", "June", "September", "October"],
      experience: "Senior Treks"
    },
    {
      id: 16,
      name: "Kuari Pass Trek",
      description: "Lord Curzon's trail with spectacular views of Nanda Devi.",
      image: "https://images.pexels.com/photos/3408354/pexels-photo-3408354.jpeg",
      duration: "6 Days",
      region: "Uttrakhand",
      month: ["April", "May", "September", "October", "November"],
      experience: "Adventure Treks"
    },
    {
      id: 17,
      name: "Pin Bhaba Pass Trek",
      description: "Cross-over trek from Kinnaur to Spiti with diverse landscapes.",
      image: "https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg",
      duration: "9 Days",
      region: "Himachal",
      month: ["June", "July", "August", "September"],
      experience: "Challenging Treks"
    },
    {
      id: 18,
      name: "Chhattisgarh Jungle Trek",
      description: "Unique jungle trekking experience through tribal villages.",
      image: "https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg",
      duration: "5 Days",
      region: "North-East",
      month: ["October", "November", "December", "January", "February"],
      experience: "Adventure Treks"
    },
    {
      id: 19,
      name: "Chandratal Trek",
      description: "Stargazing paradise with crystal clear moon lake in Spiti.",
      image: "https://images.pexels.com/photos/1624438/pexels-photo-1624438.jpeg",
      duration: "5 Days",
      region: "Himachal",
      month: ["June", "July", "August", "September"],
      experience: "Stargazing treks"
    },
    {
      id: 20,
      name: "Bhrigu Lake Trek",
      description: "Sacred high altitude lake trek with stunning alpine scenery.",
      image: "https://images.pexels.com/photos/2325446/pexels-photo-2325446.jpeg",
      duration: "4 Days",
      region: "Himachal",
      month: ["May", "June", "July", "August", "September", "October"],
      experience: "Senior Treks"
    },
    {
      id: 21,
      name: "Zanskar Trek",
      description: "Remote Buddhist monasteries and dramatic canyon landscapes.",
      image: "https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg",
      duration: "10 Days",
      region: "Jammu & Kashmir",
      month: ["July", "August", "September"],
      experience: "Challenging Treks"
    },
    {
      id: 22,
      name: "Brahma Taal Trek",
      description: "Sacred high altitude lake surrounded by snow peaks.",
      image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      duration: "7 Days",
      region: "Uttrakhand",
      month: ["May", "June", "September", "October"],
      experience: "Adventure Treks"
    },
    {
      id: 23,
      name: "Pir Panjal Trek",
      description: "Cross the Pir Panjal range with spectacular valley views.",
      image: "https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg",
      duration: "9 Days",
      region: "Jammu & Kashmir",
      month: ["June", "July", "August", "September"],
      experience: "Challenging Treks"
    },
    {
      id: 24,
      name: "Har Ki Dun Trek",
      description: "Valley of Gods trek with ancient villages and rich flora.",
      image: "https://images.pexels.com/photos/3408354/pexels-photo-3408354.jpeg",
      duration: "7 Days",
      region: "Uttrakhand",
      month: ["April", "May", "June", "September", "October"],
      experience: "Adventure Treks"
    }
  ];

  // useMemo: Filter treks based on selected filters
  const filteredTreks = useMemo(() => {
    return allTreks.filter(trek => {
      const matchesMonth = selectedMonth === 'All' || trek.month.includes(selectedMonth);
      const matchesRegion = selectedRegion === 'All' || trek.region === selectedRegion;
      const matchesExperience = selectedExperience === 'All' || trek.experience === selectedExperience;
      return matchesMonth && matchesRegion && matchesExperience;
    });
  }, [selectedMonth, selectedRegion, selectedExperience]);

  // Reset all filters
  const resetFilters = () => {
    setSelectedMonth('All');
    setSelectedRegion('All');
    setSelectedExperience('All');
  };

  return(
    <>
     <div className=" grid md:grid-cols-4 gap-3">
  <div className="bg-amber-100 p-6 border border-black-700 flex-col hidden md:block dark:bg-blue-950 dark:text-white">
   <div className="mb-6 flex justify-between items-center">
     <h1 className="text-xl font-bold dark:text-yellow-500">Filter by Categories</h1>
     {(selectedMonth !== 'All' || selectedRegion !== 'All' || selectedExperience !== 'All') && (
       <button 
         onClick={resetFilters}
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
         onClick={() => setSelectedMonth('All')}
         className={`w-full text-left px-3 py-2 rounded transition-all duration-200 ${
           selectedMonth === 'All' 
             ? 'bg-yellow-300 dark:bg-gray-700 font-bold pl-5' 
             : 'hover:bg-yellow-200 dark:hover:bg-gray-800 hover:pl-5 hover:font-semibold'
         }`}
       >
         All Months
       </button>
       {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((month) => (
         <button 
           key={month}
           onClick={() => setSelectedMonth(month)}
           className={`w-full text-left px-3 py-2 rounded transition-all duration-200 ${
             selectedMonth === month 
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
         onClick={() => setSelectedRegion('All')}
         className={`w-full text-left px-3 py-2 rounded transition-all duration-200 ${
           selectedRegion === 'All' 
             ? 'bg-yellow-300 dark:bg-gray-700 font-bold pl-5' 
             : 'hover:bg-yellow-200 dark:hover:bg-gray-800 hover:pl-5 hover:font-semibold'
         }`}
       >
         All Regions
       </button>
       {['Himachal', 'Uttrakhand', 'Jammu & Kashmir', 'North-East', 'Nepal'].map((region) => (
         <button 
           key={region}
           onClick={() => setSelectedRegion(region)}
           className={`w-full text-left px-3 py-2 rounded transition-all duration-200 ${
             selectedRegion === region 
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
         onClick={() => setSelectedExperience('All')}
         className={`w-full text-left px-3 py-2 rounded transition-all duration-200 ${
           selectedExperience === 'All' 
             ? 'bg-yellow-300 dark:bg-gray-700 font-bold pl-5' 
             : 'hover:bg-yellow-200 dark:hover:bg-gray-800 hover:pl-5 hover:font-semibold'
         }`}
       >
         All Types
       </button>
       {['Adventure Treks', 'Stargazing treks', 'Senior Treks', 'Challenging Treks'].map((experience) => (
         <button 
           key={experience}
           onClick={() => setSelectedExperience(experience)}
           className={`w-full text-left px-3 py-2 rounded transition-all duration-200 ${
             selectedExperience === experience 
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
      <div className="border border-3 border-black w-50 border-yellow-500 mt-4"></div>
    </div>

    {/* Conditional Rendering: Show message if no treks match filters */}
    {filteredTreks.length === 0 ? (
      <div className="text-center py-20">
        <p className="text-2xl text-gray-500 dark:text-gray-400 mb-4">No treks found matching your filters</p>
        <button 
          onClick={resetFilters}
          className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-green-500 text-white font-semibold rounded-full hover:from-yellow-500 hover:to-green-600 transition-all"
        >
          Reset Filters
        </button>
      </div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTreks.map((trek) => (
          <div key={trek.id} className="flex flex-col bg-white dark:bg-gray-700 rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <img src={trek.image} alt={trek.name} className="w-full h-56 object-cover" />
            <div className="p-5">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{trek.name}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-2 text-sm">
                📍 {trek.region} | 🎯 {trek.experience}
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{trek.description}</p>
              <div className="flex justify-between items-center">
                <a href="#" className="inline-block px-6 py-2 bg-gradient-to-r from-yellow-400 to-green-500 text-white font-semibold rounded-full hover:from-yellow-500 hover:to-green-600 transition-all">
                  View Details
                </a>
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