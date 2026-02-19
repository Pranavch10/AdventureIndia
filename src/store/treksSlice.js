import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  treks: [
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
  ],
  filters: {
    month: 'All',
    region: 'All',
    experience: 'All'
  }
};

const treksSlice = createSlice({
  name: 'treks',
  initialState,
  reducers: {
    setMonthFilter(state, action) {
      state.filters.month = action.payload;
    },
    setRegionFilter(state, action) {
      state.filters.region = action.payload;
    },
    setExperienceFilter(state, action) {
      state.filters.experience = action.payload;
    },
    resetFilters(state) {
      state.filters = { month: 'All', region: 'All', experience: 'All' };
    }
  }
});

export const {
  setMonthFilter,
  setRegionFilter,
  setExperienceFilter,
  resetFilters
} = treksSlice.actions;

export default treksSlice.reducer;
