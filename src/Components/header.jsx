import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <nav className="flex justify-between bg-gradient-to-r from-yellow-400 via-green-400 to-green-600 p-[10px] font-bold text-shadow-md dark:bg-gradient-to-r dark:from-purple-900 dark:via-fuchsia-800 dark:to-pink-900 dark:text-white">
  <div>
    <NavLink 
      to="/"
      className={({ isActive }) => 
        isActive 
          ? "mx-[15px] my-[5px] block bg-amber-200 dark:bg-gray-800 px-3 py-1 rounded border-b-2 border-yellow-600 dark:border-yellow-400" 
          : "mx-[15px] my-[5px] block hover:bg-amber-100 dark:hover:bg-black px-3 py-1 rounded transition-all hover:text-white dark:hover:text-yellow-400"
      }
    >
      <h1>AdventureIndia</h1>
    </NavLink>
  </div>
  <ul className="md:flex hidden ">
    <li className="mx-[20px] my-[5px]">
      <NavLink 
        to="/adventure-sports" 
        className={({ isActive }) => 
          isActive 
            ? "bg-amber-200 dark:bg-gray-800 px-2 py-1 rounded border-b-2 border-yellow-600 dark:border-yellow-400" 
            : "hover:bg-amber-100 dark:hover:bg-black px-2 py-1 rounded transition-all"
        }
      >
        Adventure Sports
      </NavLink>
    </li>
    <li className="mx-[20px] my-[5px]">
      <NavLink 
        to="/treks" 
        className={({ isActive }) => 
          isActive 
            ? "bg-amber-200 dark:bg-gray-800 px-2 py-1 rounded border-b-2 border-yellow-600 dark:border-yellow-400" 
            : "hover:bg-amber-100 dark:hover:bg-black px-2 py-1 rounded transition-all"
        }
      >
        Treks
      </NavLink>
    </li>
    <li className="mx-[20px] my-[5px]">
      <NavLink 
        to="/wildlife-tours" 
        className={({ isActive }) => 
          isActive 
            ? "bg-amber-200 dark:bg-gray-800 px-2 py-1 rounded border-b-2 border-yellow-600 dark:border-yellow-400" 
            : "hover:bg-amber-100 dark:hover:bg-black px-2 py-1 rounded transition-all"
        }
      >
        Wildlife Tours
      </NavLink>
    </li>
    <li className="mx-[20px] my-[5px]">
      <NavLink 
        to="/spiritual-tours" 
        className={({ isActive }) => 
          isActive 
            ? "bg-amber-200 dark:bg-gray-800 px-2 py-1 rounded border-b-2 border-yellow-600 dark:border-yellow-400" 
            : "hover:bg-amber-100 dark:hover:bg-black px-2 py-1 rounded transition-all"
        }
      >
        Spiritual Tours
      </NavLink>
    </li>
    <li className="mx-[20px] my-[5px]">
      <NavLink 
        to="/our-story" 
        className={({ isActive }) => 
          isActive 
            ? "bg-amber-200 dark:bg-gray-800 px-2 py-1 rounded border-b-2 border-yellow-600 dark:border-yellow-400" 
            : "hover:bg-amber-100 dark:hover:bg-black px-2 py-1 rounded transition-all"
        }
      >
        Our Story
      </NavLink>
    </li>
  </ul>
</nav>
  )
}

