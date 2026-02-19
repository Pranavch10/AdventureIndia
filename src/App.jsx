import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './Components/header.jsx';
import SecondaryNav from './Components/SecondaryNav.jsx';
import Home from './Components/Home.jsx';
import PopularTreksPage from './Components/Treks/PopularTreksPage.jsx';
import AdventureSports from './Components/Adventuresports/adventuresports.jsx';
import RentGear from './Components/RentGear/RentGear.jsx';
import UpcomingTreks from './Components/Pages/UpcomingTreks.jsx';
import TrekkingCourses from './Components/Pages/TrekkingCourses.jsx';
import WinterTreks from './Components/Pages/WinterTreks.jsx';
import WildlifeTours from './Components/Pages/WildlifeTours.jsx';
import SpiritualTours from './Components/Pages/SpiritualTours.jsx';
import OurStory from './Components/Pages/OurStory.jsx';
import Footer from './Components/Footer.jsx';

function App() {
  return (
    <BrowserRouter>
      <div className="dark:bg-gray-900 min-h-screen flex flex-col">
        <Header />
        <SecondaryNav />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/treks" element={<PopularTreksPage />} />
            <Route path="/adventure-sports" element={<AdventureSports />} />
            <Route path="/rent-gear" element={<RentGear />} />
            <Route path="/upcoming-treks" element={<UpcomingTreks />} />
            <Route path="/trekking-courses" element={<TrekkingCourses />} />
            <Route path="/winter-treks" element={<WinterTreks />} />
            <Route path="/wildlife-tours" element={<WildlifeTours />} />
            <Route path="/spiritual-tours" element={<SpiritualTours />} />
            <Route path="/our-story" element={<OurStory />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
