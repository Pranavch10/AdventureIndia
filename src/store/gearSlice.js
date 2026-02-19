import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [
    {
      id: 1,
      name: "Professional Trekking Backpack",
      description: "60L capacity with rain cover and multiple compartments.",
      image: "https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg",
      pricePerDay: 200,
      category: "Backpacks",
      available: true,
      rating: 4.8
    },
    {
      id: 2,
      name: "4-Season Camping Tent",
      description: "2-person waterproof tent suitable for all weather conditions.",
      image: "https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg",
      pricePerDay: 500,
      category: "Tents",
      available: true,
      rating: 4.9
    },
    {
      id: 3,
      name: "Sleeping Bag (-10°C)",
      description: "Down-filled sleeping bag rated for extreme cold.",
      image: "https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg",
      pricePerDay: 300,
      category: "Sleeping Gear",
      available: true,
      rating: 4.7
    },
    {
      id: 4,
      name: "Trekking Poles (Pair)",
      description: "Adjustable aluminum poles with shock absorption.",
      image: "https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg",
      pricePerDay: 100,
      category: "Trekking Equipment",
      available: true,
      rating: 4.6
    },
    {
      id: 5,
      name: "High-Altitude Boots",
      description: "Insulated waterproof boots for extreme conditions.",
      image: "https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg",
      pricePerDay: 250,
      category: "Footwear",
      available: true,
      rating: 4.8
    },
    {
      id: 6,
      name: "Camping Stove with Gas",
      description: "Portable gas stove with fuel canister included.",
      image: "https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg",
      pricePerDay: 150,
      category: "Cooking Equipment",
      available: true,
      rating: 4.5
    },
    {
      id: 7,
      name: "Headlamp with Extra Batteries",
      description: "LED headlamp with 300 lumens brightness.",
      image: "https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg",
      pricePerDay: 75,
      category: "Lighting",
      available: true,
      rating: 4.7
    },
    {
      id: 8,
      name: "Insulated Jacket",
      description: "Down-filled jacket for high altitude treks.",
      image: "https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg",
      pricePerDay: 200,
      category: "Clothing",
      available: true,
      rating: 4.9
    },
    {
      id: 9,
      name: "Crampons",
      description: "12-point crampons for ice and snow trekking.",
      image: "https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg",
      pricePerDay: 180,
      category: "Trekking Equipment",
      available: true,
      rating: 4.8
    },
    {
      id: 10,
      name: "Sleeping Pad",
      description: "Inflatable insulated sleeping pad for comfort.",
      image: "https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg",
      pricePerDay: 120,
      category: "Sleeping Gear",
      available: true,
      rating: 4.6
    },
    {
      id: 11,
      name: "Water Filtration System",
      description: "Portable water filter for safe drinking water.",
      image: "https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg",
      pricePerDay: 100,
      category: "Accessories",
      available: true,
      rating: 4.7
    },
    {
      id: 12,
      name: "Rain Poncho",
      description: "Lightweight waterproof poncho with backpack cover.",
      image: "https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg",
      pricePerDay: 80,
      category: "Clothing",
      available: true,
      rating: 4.5
    }
  ],
  selectedCategory: 'All',
  searchQuery: '',
  selectedCurrency: 'INR',
  cart: []
};

const gearSlice = createSlice({
  name: 'gear',
  initialState,
  reducers: {
    setCategory(state, action) {
      state.selectedCategory = action.payload;
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setCurrency(state, action) {
      state.selectedCurrency = action.payload;
    },
    addToCart(state, action) {
      state.cart.push(action.payload);
    },
    clearCart(state) {
      state.cart = [];
    },
    resetGearFilters(state) {
      state.selectedCategory = 'All';
      state.searchQuery = '';
    }
  }
});

export const {
  setCategory,
  setSearchQuery,
  setCurrency,
  addToCart,
  clearCart,
  resetGearFilters
} = gearSlice.actions;

export default gearSlice.reducer;
