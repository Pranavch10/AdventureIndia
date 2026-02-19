import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addToCart,
  resetGearFilters,
  setCategory,
  setCurrency,
  setSearchQuery
} from '../../store/gearSlice';

export default function RentGear() {
  const dispatch = useDispatch();
  const gearItems = useSelector((state) => state.gear.items);
  const selectedCategory = useSelector((state) => state.gear.selectedCategory);
  const searchQuery = useSelector((state) => state.gear.searchQuery);
  const selectedCurrency = useSelector((state) => state.gear.selectedCurrency);
  const cart = useSelector((state) => state.gear.cart);

  // Currency state
  const [exchangeRates, setExchangeRates] = useState({});
  const [loading, setLoading] = useState(true);

  // Available currencies
  const currencies = [
    { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
    { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
    { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham' },
    { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' }
  ];

  // Fetch exchange rates from API
  useEffect(() => {
    const fetchExchangeRates = async () => {
      try {
        setLoading(true);
        // Using exchangerate-api.com (free tier)
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/INR');
        const data = await response.json();
        setExchangeRates(data.rates);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching exchange rates:', error);
        // Fallback exchange rates if API fails
        setExchangeRates({
          INR: 1,
          USD: 0.012,
          EUR: 0.011,
          GBP: 0.0095,
          AUD: 0.018,
          CAD: 0.016,
          JPY: 1.79,
          CNY: 0.086,
          AED: 0.044,
          SGD: 0.016
        });
        setLoading(false);
      }
    };

    fetchExchangeRates();
  }, []);

  // Convert price to selected currency
  const convertPrice = (priceInINR) => {
    if (!exchangeRates[selectedCurrency]) return priceInINR;
    const convertedPrice = priceInINR * exchangeRates[selectedCurrency];
    return Math.round(convertedPrice);
  };

  // Get currency symbol
  const getCurrencySymbol = () => {
    const currency = currencies.find(c => c.code === selectedCurrency);
    return currency ? currency.symbol : '₹';
  };

  // Gear data from Redux store
  const allGear = gearItems;

  // Filter gear based on category and search
  const filteredGear = useMemo(() => {
    return allGear.filter(gear => {
      const matchesCategory = selectedCategory === 'All' || gear.category === selectedCategory;
      const matchesSearch = gear.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           gear.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [allGear, selectedCategory, searchQuery]);

  // Get unique categories
  const categories = ['All', ...new Set(allGear.map(gear => gear.category))];

  const handleAddToCart = (gear) => {
    dispatch(addToCart(gear));
    alert(`${gear.name} added to cart!`);
  };

  // Calculate cart total
  const cartTotal = cart.reduce((sum, item) => sum + item.pricePerDay, 0);

  // Show loading if exchange rates are being fetched
  if (loading) {
    return (
  <div className="min-h-screen bg-linear-to-br from-blue-50 via-green-50 to-yellow-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-500 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 dark:text-gray-400">Loading Gear & Exchange Rates...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Rent Adventure Gear
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-2">
            Premium quality equipment for your next adventure
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Affordable daily rentals • Free pickup & delivery • Sanitized equipment
          </p>
          <div className="w-24 h-1 bg-linear-to-r from-yellow-400 to-green-500 mx-auto mt-4"></div>
        </div>

        {/* Currency Selector */}
        <div className="mb-8 flex justify-center items-center gap-4 flex-wrap">
          <label className="text-gray-800 dark:text-gray-200 font-semibold text-lg">
            Select Currency:
          </label>
          <div className="relative">
            <select
              value={selectedCurrency}
              onChange={(e) => dispatch(setCurrency(e.target.value))}
              className="px-6 py-3 pr-10 rounded-full bg-white dark:bg-gray-800 text-gray-800 dark:text-white border-2 border-gray-300 dark:border-gray-600 focus:border-green-500 dark:focus:border-yellow-400 focus:outline-none transition-colors appearance-none cursor-pointer font-semibold shadow-md"
            >
              {currencies.map((currency) => (
                <option key={currency.code} value={currency.code} className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                  {currency.symbol} {currency.code} - {currency.name}
                </option>
              ))}
            </select>
            <svg className="w-5 h-5 absolute right-3 top-4 text-gray-600 dark:text-gray-300 pointer-events-none" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
          {selectedCurrency !== 'INR' && (
            <span className="text-sm text-gray-600 dark:text-gray-300 bg-yellow-100 dark:bg-gray-800 px-3 py-1 rounded-full">
              1 INR = {exchangeRates[selectedCurrency]?.toFixed(4)} {selectedCurrency}
            </span>
          )}
        </div>

        {/* Search Bar */}
        <div className="mb-8 max-w-2xl mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for gear..."
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              className="w-full px-6 py-3 pl-12 rounded-full bg-white dark:bg-gray-800 text-gray-800 dark:text-white border-2 border-gray-300 dark:border-gray-700 focus:border-green-500 dark:focus:border-yellow-400 focus:outline-none transition-colors"
            />
            <svg className="w-5 h-5 absolute left-4 top-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap gap-3 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => dispatch(setCategory(category))}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-linear-to-r from-yellow-400 to-green-500 text-white shadow-lg scale-105'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="mb-8 bg-green-100 dark:bg-green-900 p-4 rounded-lg text-center">
            <p className="text-lg font-semibold text-gray-800 dark:text-white">
              🛒 Cart: {cart.length} item{cart.length > 1 ? 's' : ''} | Total: {getCurrencySymbol()}{convertPrice(cartTotal)}/day
            </p>
          </div>
        )}

        {/* Results Count */}
        <div className="mb-6 text-center text-gray-700 dark:text-gray-300 font-semibold">
          Showing <span className="font-bold text-green-600 dark:text-yellow-400 text-xl">{filteredGear.length}</span> product{filteredGear.length !== 1 ? 's' : ''}
        </div>

        {/* Gear Grid */}
        {filteredGear.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-600 dark:text-gray-300 mb-4">No gear found matching your criteria</p>
            <button 
              onClick={() => dispatch(resetGearFilters())}
              className="px-6 py-3 bg-linear-to-r from-yellow-400 to-green-500 text-white font-semibold rounded-full hover:from-yellow-500 hover:to-green-600 transition-all shadow-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredGear.map((gear) => (
              <div
                key={gear.id}
                className="group bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={gear.image}
                    alt={gear.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {gear.available && (
                    <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Available
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="mb-2">
                    <span className="text-xs font-semibold text-green-700 dark:text-yellow-300 bg-green-100 dark:bg-gray-700 px-2 py-1 rounded">
                      {gear.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 group-hover:text-green-600 dark:group-hover:text-yellow-400 transition-colors">
                    {gear.name}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-3 text-sm line-clamp-2">
                    {gear.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center mb-3">
                    <span className="text-yellow-500 mr-1">⭐</span>
                    <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                      {gear.rating}
                    </span>
                  </div>

                  {/* Price and Button */}
                  <div className="flex justify-between items-center pt-3 border-t border-gray-200 dark:border-gray-700">
                    <div>
                      <p className="text-2xl font-bold text-green-600 dark:text-yellow-400">
                        {getCurrencySymbol()}{convertPrice(gear.pricePerDay)}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-300">per day</p>
                      {selectedCurrency !== 'INR' && (
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          (₹{gear.pricePerDay})
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => handleAddToCart(gear)}
                      className="px-4 py-2 bg-linear-to-r from-yellow-400 to-green-500 text-white font-semibold rounded-full hover:from-yellow-500 hover:to-green-600 transform hover:scale-105 transition-all text-sm"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Info Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center border border-gray-200 dark:border-gray-700">
            <div className="text-4xl mb-3">🚚</div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Free Delivery</h3>
            <p className="text-gray-600 dark:text-gray-300">We deliver and pick up from your doorstep</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center border border-gray-200 dark:border-gray-700">
            <div className="text-4xl mb-3">✨</div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Sanitized Gear</h3>
            <p className="text-gray-600 dark:text-gray-300">All equipment thoroughly cleaned & sanitized</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center border border-gray-200 dark:border-gray-700">
            <div className="text-4xl mb-3">💰</div>
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Best Prices</h3>
            <p className="text-gray-600 dark:text-gray-300">Affordable rates with no hidden charges</p>
          </div>
        </div>

        {/* CTA Section */}
  <div className="mt-16 text-center bg-linear-to-r from-yellow-400 via-green-400 to-green-600 dark:from-purple-900 dark:via-fuchsia-800 dark:to-pink-900 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Need Help Choosing Gear?
          </h2>
          <p className="text-white mb-6 text-lg">
            Our experts are here to help you select the perfect equipment for your adventure
          </p>
          <button className="px-8 py-3 bg-white text-green-600 dark:text-purple-900 font-bold rounded-full hover:bg-gray-100 transform hover:scale-105 transition-all shadow-lg">
            Contact Expert
          </button>
        </div>
      </div>
    </div>
  );
}
