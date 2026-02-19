import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Home() {
  const treks = useSelector((state) => state.treks.treks);
  const gear = useSelector((state) => state.gear.items);

  const featuredTreks = useMemo(() => treks.slice(0, 3), [treks]);
  const featuredGear = useMemo(() => gear.slice(0, 4), [gear]);

  return (
    <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/691668/pexels-photo-691668.jpeg')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
              🌄 India’s #1 Adventure Marketplace
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Discover Treks, Tours, and Gear that turn journeys into legends.
            </h1>
            <p className="text-lg md:text-xl text-white/90 mt-6">
              Curated expeditions, trusted guides, and rental gear — everything you need to plan the perfect Himalayan escape.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/treks"
                className="px-6 py-3 bg-linear-to-r from-yellow-400 to-green-500 text-white font-semibold rounded-full hover:from-yellow-500 hover:to-green-600 transition-all"
              >
                Explore Treks
              </Link>
              <Link
                to="/rent-gear"
                className="px-6 py-3 bg-white/10 text-white font-semibold rounded-full border border-white/30 hover:bg-white/20 transition-all"
              >
                Rent Gear
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              { label: 'Treks curated', value: '120+' },
              { label: 'Happy explorers', value: '10K+' },
              { label: 'Expert guides', value: '500+' }
            ].map((stat) => (
              <div key={stat.label} className="bg-white/10 backdrop-blur-md rounded-xl p-6 text-white">
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-white/80 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Categories */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Choose your adventure</h2>
          <p className="text-gray-600 dark:text-gray-300 mt-3">
            From snow trails to sacred journeys, find the perfect experience.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Trekking Expeditions',
              desc: 'High-altitude trails, scenic valleys, and summit thrills.',
              link: '/treks'
            },
            {
              title: 'Adventure Sports',
              desc: 'Paragliding, rafting, bungee jumping and more.',
              link: '/adventure-sports'
            },
            {
              title: 'Rent Gear',
              desc: 'Premium equipment delivered to your doorstep.',
              link: '/rent-gear'
            }
          ].map((card) => (
            <Link
              key={card.title}
              to={card.link}
              className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all"
            >
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white group-hover:text-green-600 dark:group-hover:text-yellow-400">
                {card.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mt-3">{card.desc}</p>
              <p className="text-sm text-green-600 dark:text-yellow-400 mt-4 font-semibold">Explore →</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Treks */}
      <section className="bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">Featured Treks</h2>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                Signature experiences curated by our expedition experts.
              </p>
            </div>
            <Link
              to="/treks"
              className="px-5 py-2 bg-linear-to-r from-yellow-400 to-green-500 text-white rounded-full font-semibold hover:from-yellow-500 hover:to-green-600"
            >
              View all treks
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredTreks.map((trek) => (
              <div key={trek.id} className="bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg">
                <img src={trek.image} alt={trek.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{trek.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                    📍 {trek.region} • 🎯 {trek.experience}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 mt-3">{trek.description}</p>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-sm text-gray-500 dark:text-gray-400">{trek.duration}</span>
                    <Link
                      to="/treks"
                      className="text-sm font-semibold text-green-600 dark:text-yellow-400"
                    >
                      Explore
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gear Highlights */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Gear up for the journey</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Rent premium gear that’s trail-tested and expedition ready.
            </p>
          </div>
          <Link
            to="/rent-gear"
            className="px-5 py-2 bg-linear-to-r from-yellow-400 to-green-500 text-white rounded-full font-semibold hover:from-yellow-500 hover:to-green-600"
          >
            Browse rental gear
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredGear.map((item) => (
            <div key={item.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
              <img src={item.image} alt={item.name} className="w-full h-40 object-cover" />
              <div className="p-5">
                <span className="text-xs font-semibold text-green-600 dark:text-yellow-300">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mt-2">{item.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-100 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Loved by explorers</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-3">
              Stories from trekkers who turned their bucket list into reality.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Aarav Mehta',
                text: 'The Hampta Pass trek was perfectly organized. The guides were supportive and the gear rental saved me time.'
              },
              {
                name: 'Priya Sharma',
                text: 'Loved the attention to safety and the custom itinerary. Sunrise at Kedarkantha was unforgettable!'
              },
              {
                name: 'Ritwik Das',
                text: 'Seamless booking, clean gear, and fantastic trek leaders. AdventureIndia is now my go-to.'
              }
            ].map((review) => (
              <div key={review.name} className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6">
                <p className="text-gray-600 dark:text-gray-300">“{review.text}”</p>
                <p className="mt-4 font-semibold text-gray-800 dark:text-white">— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-linear-to-r from-yellow-400 via-green-400 to-green-600 dark:from-purple-900 dark:via-fuchsia-800 dark:to-pink-900 rounded-3xl p-10 md:p-14 text-white">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">Ready to plan your next adventure?</h2>
              <p className="text-white/90 mt-3">
                Get personalized recommendations and exclusive trail updates.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/upcoming-treks"
                className="px-6 py-3 bg-white text-green-700 font-semibold rounded-full hover:bg-white/90"
              >
                See upcoming treks
              </Link>
              <Link
                to="/our-story"
                className="px-6 py-3 border border-white/50 text-white font-semibold rounded-full hover:bg-white/10"
              >
                Meet our team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
