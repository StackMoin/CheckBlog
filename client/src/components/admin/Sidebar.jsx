import React from 'react';
import { NavLink } from 'react-router-dom';
import { assets } from '../../assets/assets';

const Sidebar = () => {
  return (
    <div className="flex flex-col w-16 md:w-64 min-h-full bg-gradient-to-b from-green-100 to-white text-gray-800 shadow-lg pt-6 transition-all duration-300">
      <div className="flex items-center justify-center mb-8 px-3">
        <h1 className="hidden md:block text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-teal-500">
          Admin Panel
        </h1>
      </div>

      <NavLink
        end={true}
        to="/admin"
        className={({ isActive }) =>
          `flex items-center gap-4 py-3 px-4 m-1 rounded-lg transition-all duration-200 hover:bg-green-200/50 hover:scale-105 ${
            isActive ? 'bg-green-200/70 border-l-4 border-green-500 text-green-700' : 'text-gray-600'
          }`
        }
      >
        <img src={assets.home_icon} alt="Dashboard" className="w-6 h-6 transition-transform duration-200 hover:rotate-12" />
        <p className="hidden md:inline-block font-medium">Dashboard</p>
      </NavLink>

      <NavLink
        to="/admin/addBlog"
        className={({ isActive }) =>
          `flex items-center gap-4 py-3 px-4 m-1 rounded-lg transition-all duration-200 hover:bg-green-200/50 hover:scale-105 ${
            isActive ? 'bg-green-200/70 border-l-4 border-green-500 text-green-700' : 'text-gray-600'
          }`
        }
      >
        <img src={assets.add_icon} alt="Add Blogs" className="w-6 h-6 transition-transform duration-200 hover:rotate-12" />
        <p className="hidden md:inline-block font-medium">Add Blogs</p>
      </NavLink>

      <NavLink
        to="/admin/listblog"
        className={({ isActive }) =>
          `flex items-center gap-4 py-3 px-4 m-1 rounded-lg transition-all duration-200 hover:bg-green-200/50 hover:scale-105 ${
            isActive ? 'bg-green-200/70 border-l-4 border-green-500 text-green-700' : 'text-gray-600'
          }`
        }
      >
        <img src={assets.list_icon} alt="Blog Lists" className="w-6 h-6 transition-transform duration-200 hover:rotate-12" />
        <p className="hidden md:inline-block font-medium">Blog Lists</p>
      </NavLink>

      <NavLink
        to="/admin/comments"
        className={({ isActive }) =>
          `flex items-center gap-4 py-3 px-4 m-1 rounded-lg transition-all duration-200 hover:bg-green-200/50 hover:scale-105 ${
            isActive ? 'bg-green-200/70 border-l-4 border-green-500 text-green-700' : 'text-gray-600'
          }`
        }
      >
        <img src={assets.comment_icon} alt="Comments" className="w-6 h-6 transition-transform duration-200 hover:rotate-12" />
        <p className="hidden md:inline-block font-medium">Comments</p>
      </NavLink>
    </div>
  );
};

export default Sidebar;