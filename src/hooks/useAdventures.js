import { useState, useEffect } from 'react';

// CUSTOM HOOK: Demonstrates creating reusable logic
export function useAdventures() {
  const [adventures, setAdventures] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect: Simulates fetching data (could be API call)
  useEffect(() => {
    // Simulate API delay
    const fetchAdventures = () => {
      setTimeout(() => {
        const adventureData = [
          {
            id: 1,
            title: "Paragliding",
            description: "Soar through the skies and experience the thrill of flying over scenic valleys.",
            image: "https://images.pexels.com/photos/6147968/pexels-photo-6147968.jpeg",
            duration: "30-45 mins",
            difficulty: "Beginner"
          },
          {
            id: 2,
            title: "River Rafting",
            description: "Navigate through rapids and experience the power of wild rivers.",
            image: "https://images.pexels.com/photos/10719718/pexels-photo-10719718.jpeg",
            duration: "2-3 hours",
            difficulty: "Intermediate"
          },
          {
            id: 3,
            title: "Bungee Jumping",
            description: "Take the ultimate leap of faith from India's highest bungee platform.",
            image: "https://images.pexels.com/photos/1486036/pexels-photo-1486036.jpeg",
            duration: "15 mins",
            difficulty: "Advanced"
          },
          {
            id: 4,
            title: "Rock Climbing",
            description: "Challenge yourself on natural rock faces with expert guidance.",
            image: "https://images.pexels.com/photos/1574216/pexels-photo-1574216.jpeg",
            duration: "3-4 hours",
            difficulty: "Intermediate"
          },
          {
            id: 5,
            title: "Zip Lining",
            description: "Glide across valleys and forests on India's longest zip lines.",
            image: "https://images.pexels.com/photos/15621376/pexels-photo-15621376.jpeg",
            duration: "1 hour",
            difficulty: "Beginner"
          },
          {
            id: 6,
            title: "Scuba Diving",
            description: "Explore underwater worlds and discover marine life in crystal clear waters.",
            image: "https://images.pexels.com/photos/4766819/pexels-photo-4766819.jpeg",
            duration: "4-5 hours",
            difficulty: "Intermediate"
          },
          {
            id: 7,
            title: "Skiing",
            description: "Carve through pristine snow in the Himalayan ski resorts.",
            image: "https://images.pexels.com/photos/8404254/pexels-photo-8404254.jpeg",
            duration: "Full Day",
            difficulty: "Advanced"
          },
          {
            id: 8,
            title: "Mountain Biking",
            description: "Ride through challenging terrains and scenic mountain trails.",
            image: "https://images.pexels.com/photos/34377587/pexels-photo-34377587.jpeg",
            duration: "2-3 hours",
            difficulty: "Intermediate"
          }
        ];
        
        setAdventures(adventureData);
        setLoading(false);
      }, 500); // Simulated delay
    };

    fetchAdventures();
  }, []); // Empty dependency array - runs once on mount

  return { adventures, loading };
}
