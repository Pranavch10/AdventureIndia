import { NavLink } from 'react-router-dom';

export default function SecondaryNav() {
  return (
    <nav className="md:flex p-[10px] font-bold text-shadow-md hidden bg-gradient-to-r from-green-600 via-green-400 to-yellow-400 dark:bg-gradient-to-r dark:from-purple-900 dark:via-fuchsia-800 dark:to-pink-900 dark:text-white">
      <ul className="md:flex md:justify-around w-full">
        <li className="my-[5px]">
          <NavLink 
            to="/rent-gear"
            className={({ isActive }) => 
              isActive 
                ? "bg-amber-200 dark:bg-gray-700 px-3 py-1 rounded border-b-2 border-green-700 dark:border-green-400" 
                : "hover:bg-amber-100 dark:hover:bg-gray-800 px-3 py-1 rounded transition-all"
            }
          >
            Rent Gear
          </NavLink>
        </li>
        <li className="my-[5px]">
          <NavLink 
            to="/upcoming-treks"
            className={({ isActive }) => 
              isActive 
                ? "bg-amber-200 dark:bg-gray-700 px-3 py-1 rounded border-b-2 border-green-700 dark:border-green-400" 
                : "hover:bg-amber-100 dark:hover:bg-gray-800 px-3 py-1 rounded transition-all"
            }
          >
            Upcoming Treks
          </NavLink>
        </li>
        <li className="my-[5px]">
          <NavLink 
            to="/trekking-courses"
            className={({ isActive }) => 
              isActive 
                ? "bg-amber-200 dark:bg-gray-700 px-3 py-1 rounded border-b-2 border-green-700 dark:border-green-400" 
                : "hover:bg-amber-100 dark:hover:bg-gray-800 px-3 py-1 rounded transition-all"
            }
          >
            Trekking Courses
          </NavLink>
        </li>
        <li className="my-[5px]">
          <NavLink 
            to="/winter-treks"
            className={({ isActive }) => 
              isActive 
                ? "bg-amber-200 dark:bg-gray-700 px-3 py-1 rounded border-b-2 border-green-700 dark:border-green-400" 
                : "hover:bg-amber-100 dark:hover:bg-gray-800 px-3 py-1 rounded transition-all"
            }
          >
            Winter Treks
          </NavLink>
        </li>
        <li className="my-[5px]">
          <NavLink 
            to="/treks"
            className={({ isActive }) => 
              isActive 
                ? "bg-amber-200 dark:bg-gray-700 px-3 py-1 rounded border-b-2 border-green-700 dark:border-green-400" 
                : "hover:bg-amber-100 dark:hover:bg-gray-800 px-3 py-1 rounded transition-all"
            }
          >
            Popular Treks
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
