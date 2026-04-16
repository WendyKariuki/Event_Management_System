import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { EventContext } from '../context/EventContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faCalendarAlt, faMapMarkerAlt, faClock, faFilter, faSearch, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { faHeart as faHeartRegular } from '@fortawesome/free-regular-svg-icons';
import SearchBar from '../Components/SearchBar';

function FindEvent() {
  const { events, addEventToWishlist, removeEventFromWishlist } = useContext(EventContext);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  const handleWishlistToggle = (event) => {
    if (event.inWishlist) {
      removeEventFromWishlist(event.id);
    } else {
      addEventToWishlist(event.id);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Date TBA';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Sample categories for filtering (you can replace with actual event categories)
  const categories = ['all', 'Concerts', 'Film Festivals', 'Sports', 'Dance', 'Music Festivals', 'Art Exhibitions'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-amber-50/30">
      {/* Hero Section - Redesigned with modern gradient overlay */}
      <div className="relative w-full min-h-[500px] overflow-hidden" id="findevent">
        {/* Background Image with Parallax effect */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1472584069410-35e46830b642?w=1600&auto=format&fit=crop&q=80"
            alt="Vibrant event atmosphere"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 min-h-[500px] flex items-center">
          <div className="max-w-3xl text-white">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-sm font-medium">1,200+ Events This Month</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight tracking-tight mb-6">
              Discover Amazing
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                Events Worldwide
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 leading-relaxed mb-8 max-w-2xl">
              Whether you're a local, new in town, or just cruising through, we've got loads of great tips and events. 
              Find your next unforgettable experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="#events"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-4 text-white font-bold rounded-full hover:from-amber-600 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Explore Events
                <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" />
              </Link>
              <Link
                to="/create-event"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 px-8 py-4 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300"
              >
                Host an Event
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative bottom curve */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 75C480 70 600 80 720 85C840 90 960 90 1080 85C1200 80 1320 70 1380 65L1440 60V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="url(#gradient)" />
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f9fafb" />
                <stop offset="100%" stopColor="#f9fafb" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Main Content Section */}
      <section className="py-12 sm:py-16" id="events">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header with Stats */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-10 gap-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-amber-600 mb-2">Curated Collection</p>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
                Trending Events
                <span className="block text-amber-500">Worldwide</span>
              </h2>
              <p className="text-gray-600 mt-2 max-w-2xl">
                Discover the most exciting events happening around the city. From concerts to art exhibitions, find what moves you.
              </p>
            </div>

            {/* Stats Cards */}
            <div className="flex gap-6">
              <div className="text-center">
                <p className="text-2xl font-black text-gray-900">{events?.length || 0}</p>
                <p className="text-xs text-gray-500 font-medium">Live Events</p>
              </div>
              <div className="w-px bg-gray-200"></div>
              <div className="text-center">
                <p className="text-2xl font-black text-gray-900">15+</p>
                <p className="text-xs text-gray-500 font-medium">Categories</p>
              </div>
              <div className="w-px bg-gray-200"></div>
              <div className="text-center">
                <p className="text-2xl font-black text-gray-900">50k+</p>
                <p className="text-xs text-gray-500 font-medium">Attendees</p>
              </div>
            </div>
          </div>

          {/* Search and Filter Bar - Enhanced */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4 mb-10">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <SearchBar />
              </div>
              <button
                onClick={() => setFilterOpen(!filterOpen)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl font-medium text-gray-700 transition-all duration-200"
              >
                <FontAwesomeIcon icon={faFilter} className="w-4 h-4" />
                Filters
                <svg className={`w-4 h-4 transition-transform ${filterOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            {/* Expandable Filters */}
            {filterOpen && (
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 px-4 py-2.5 focus:border-amber-400 focus:ring-4 focus:ring-amber-100 outline-none"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat === 'all' ? 'All Categories' : cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Price Range</label>
                    <select
                      value={priceRange}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 px-4 py-2.5 focus:border-amber-400 focus:ring-4 focus:ring-amber-100 outline-none"
                    >
                      <option value="all">All Prices</option>
                      <option value="free">Free Events</option>
                      <option value="under1000">Under $ 10</option>
                      <option value="1000-5000">$ 10- 50</option>
                      <option value="5000+">$ 50+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Sort By</label>
                    <select className="w-full rounded-xl border border-gray-200 px-4 py-2.5 focus:border-amber-400 focus:ring-4 focus:ring-amber-100 outline-none">
                      <option>Date (Upcoming)</option>
                      <option>Popularity</option>
                      <option>Price (Low to High)</option>
                      <option>Price (High to Low)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Events Grid - Redesigned Cards */}
          {events && events.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((event, index) => (
                <div
                  key={event.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Image Container with Overlay */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={event.image || "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&auto=format&fit=crop&q=80"}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Wishlist Button */}
                    <button
                      onClick={() => handleWishlistToggle(event)}
                      className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2.5 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
                    >
                      <FontAwesomeIcon
                        icon={event.inWishlist ? faHeart : faHeartRegular}
                        className={`w-5 h-5 ${event.inWishlist ? 'text-red-500' : 'text-gray-600'}`}
                      />
                    </button>

                    {/* Category Badge */}
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                        {event.category || 'Upcoming'}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-black text-gray-900 mb-3 line-clamp-1 group-hover:text-amber-600 transition-colors">
                      {event.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                      {event.description || "Experience an unforgettable event filled with amazing moments, great company, and lasting memories."}
                    </p>

                    {/* Event Details */}
                    <div className="space-y-2 mb-5">
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <FontAwesomeIcon icon={faCalendarAlt} className="w-3.5 h-3.5 text-amber-500" />
                        <span>{formatDate(event.start_date)}</span>
                        {event.end_date && event.end_date !== event.start_date && (
                          <span> - {formatDate(event.end_date)}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <FontAwesomeIcon icon={faMapMarkerAlt} className="w-3.5 h-3.5 text-amber-500" />
                        <span className="line-clamp-1">{event.location || 'Location TBA'}</span>
                      </div>
                      {event.ticket_price && (
                        <div className="flex items-center gap-2 text-gray-500 text-sm">
                          <FontAwesomeIcon icon={faClock} className="w-3.5 h-3.5 text-amber-500" />
                          <span className="font-semibold text-amber-600">
                            From $ {parseFloat(event.ticket_price).toLocaleString()}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Action Button */}
                    <Link
                      to={`/event/${event.id}`}
                      className="inline-flex items-center justify-between w-full gap-2 bg-gradient-to-r from-gray-900 to-gray-800 text-white px-5 py-3 rounded-xl font-semibold hover:from-amber-500 hover:to-orange-500 transition-all duration-300 group/btn"
                    >
                      <span>View Event Details</span>
                      <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Empty State - Enhanced
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-amber-100 rounded-full mb-6">
                <svg className="w-10 h-10 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-2">No events found</h3>
              <p className="text-gray-500 mb-6">Be the first to create an event and start the excitement!</p>
              <Link
                to="/create-event"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Create Your First Event
                <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}

export default FindEvent;