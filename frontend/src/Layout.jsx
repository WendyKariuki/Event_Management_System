import React, { useContext, useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import Footer from './Components/Footer/Footer';
import { UserContext } from './context/UserContext';

export default function Layout() {
  // Get the current user from context
  const { currentUser, logout } = useContext(UserContext);

  // State to manage menu visibility
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Toggle menu visibility
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Toggle profile dropdown
  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  return (
    <div>
      <nav className="bg-gradient-to-r from-orange-500 to-orange-600 shadow-lg">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse group">
            <div className="bg-white rounded-full p-2">
              <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12z"/>
                <path d="M10 8a2 2 0 100 4 2 2 0 000-4z"/>
              </svg>
            </div>
            <span className="text-2xl font-bold whitespace-nowrap text-white md:text-3xl group-hover:scale-105 transition-transform">
              Evently
            </span>
          </Link>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-white rounded-lg md:hidden hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-white"
            aria-controls="navbar-default"
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Open main menu</span>
            <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15"/>
            </svg>
          </button>

          {/* Navigation menu */}
          <div className={`w-full md:flex md:w-auto ${isMenuOpen ? '' : 'hidden'} md:block`} id="navbar-default">
            {/* Search bar */}
            <div className="flex-1 mx-4 md:mx-0 mb-4 md:mb-0">
              <div className="relative w-full md:w-96 lg:w-[500px]">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                  </svg>
                </div>
                <input
                  type="search"
                  className="block w-full pl-10 pr-3 py-2 text-gray-900 border-0 rounded-lg bg-white focus:ring-2 focus:ring-orange-300 focus:outline-none"
                  placeholder="Search events..."
                  required
                />
              </div>
            </div>

            <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-orange-400 rounded-lg bg-orange-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-transparent">
              <li>
                <Link
                  to="/findevent"
                  className="block py-2 px-3 text-orange-700 bg-white rounded-lg md:bg-transparent md:text-white md:hover:text-orange-200 md:p-0 md:rounded-none transition-colors"
                  aria-current="page"
                >
                  Find Event
                </Link>
              </li>
              <li>
                <Link 
                  to="createevent"
                  className="block py-2 px-3 text-orange-700 rounded-lg hover:bg-orange-100 md:text-white md:hover:text-orange-200 md:p-0 md:rounded-none transition-colors"
                >
                  Create Event
                </Link>
              </li>
              
              {/* Show Profile only when logged in */}
              {currentUser && (
                <li className="relative">
                  <button
                    onClick={toggleProfile}
                    className="flex items-center space-x-2 py-2 px-3 text-orange-700 rounded-lg hover:bg-orange-100 md:text-white md:hover:text-orange-200 md:p-0 transition-colors"
                  >
                    <span>Profile</span>
                    <svg className={`w-4 h-4 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                    </svg>
                  </button>
                  
                  {/* Profile Dropdown */}
                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-50 md:right-auto md:left-0">
                      <div className="py-1">
                        <div className="px-4 py-3 border-b">
                          <p className="text-sm text-gray-900">{currentUser.name || currentUser.email}</p>
                          <p className="text-xs text-gray-500 truncate">{currentUser.email}</p>
                        </div>
                        <Link
                          to="/profile"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 transition-colors"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          My Profile
                        </Link>
                        <Link
                          to="/my-events"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 transition-colors"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          My Events
                        </Link>
                        <button
                          onClick={() => {
                            logout();
                            setIsProfileOpen(false);
                          }}
                          className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        >
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              )}

              {/* Show Login/Signup only when NOT logged in */}
              {!currentUser && (
                <>
                  <li>
                    <Link
                      to="/login"
                      className="block py-2 px-3 text-orange-700 rounded-lg hover:bg-orange-100 md:bg-white md:text-orange-600 md:hover:bg-orange-50 md:px-4 transition-colors"
                    >
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/signup"
                      className="block py-2 px-3 text-white bg-orange-600 rounded-lg hover:bg-orange-700 md:bg-orange-500 md:hover:bg-orange-600 md:px-4 transition-colors"
                    >
                      Sign Up
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>

      <div className="bg-gradient-to-b from-gray-50 to-gray-100 min-h-[80vh]">
        <div className="container mx-auto px-4 py-6">
          {/* Mobile Search Input - Only show on mobile */}
          <div className="md:hidden mb-6">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </div>
              <input
                type="search"
                className="block w-full pl-10 pr-3 py-2 text-gray-900 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="Search events..."
                required
              />
            </div>
          </div>

          <Outlet />
        </div>
      </div>

      <Footer />
    </div>
  );
}