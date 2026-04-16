import React, { useState, useContext } from 'react';
import { EventContext } from '../context/EventContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const { fetchByCriteria } = useContext(EventContext);

  const determineCriteria = (query) => {
    // Assuming we have predefined lists or logic to determine the type of input
    const datePattern = /^\d{4}-\d{2}-\d{2}$/; // Simple date pattern check

    if (datePattern.test(query)) {
      return { date: query };
    }
    
    // If the query matches predefined categories
    const categories = [
      'sports', 
      'concerts', 
      'film festivals',
      'dance',
      'science and technology',
      'charity',
      'food festivals',
      'fashion events',
      'art exhibitions',
      'music festivals'

    ]; // Example categories
    if (categories.includes(query.toLowerCase())) {
      return { category: query.toLowerCase() };
    }

    // if (location.includes(query.toLowerCase())) {
    //   return { location: query.toLowerCase() };
    // }

    // If the query doesn't match a date or category, treat it as a title
    return { title: query };
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (query.trim() === '') return;

    try {
      // Determine the criteria based on the query input
      const criteria = determineCriteria(query.toLowerCase());
      const results = await fetchByCriteria(criteria);

      setSearchResults(Array.isArray(results) ? results : [results]);
    } catch (error) {
      console.error('Error fetching search results:', error);
    }
  };

  return (
    <div>
      <form
        className="mt-10 mx-auto max-w-xl py-2 px-6 rounded-full bg-gray-50 border flex focus-within:border-gray-300"
        onSubmit={handleSearch}
      >
        <input
          type="text"
          placeholder="Search by title or category"
          className="bg-transparent w-full focus:outline-none pr-4 font-semibold border-0 focus:ring-0 px-0 py-0"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          name="topic"
        />
        <button
          className="flex flex-row items-center justify-center min-w-[130px] px-4 rounded-full font-medium tracking-wide border disabled:cursor-not-allowed disabled:opacity-50 transition ease-in-out duration-150 text-base bg-black text-white font-medium tracking-wide border-transparent py-1.5 h-[38px] -mr-3"
          type="submit"
        >
          Search
        </button>
      </form>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {searchResults.map((event) => (
          <div key={event.id} className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform transform hover:scale-105">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex justify-between mx-2 items-center mb-2">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{event.title}</h3>
                <FontAwesomeIcon
                  icon={faHeart}
                  className="text-gray-500 border-2 border-black hover:border-red-500 hover:text-red-500 transition duration-300 p-1 rounded-full ml-2"
                  size="1.5x"
                />
              </div>
              <p className="text-gray-600 mb-2">{event.description}</p>
              <p className="text-gray-500 text-sm mb-2">{event.start_date}</p>
              <p className="text-gray-500 text-sm mb-2">{event.end_date}</p>
              <p className="text-gray-500 text-sm">{event.location}</p>
              <Link
                to={`/event/${event.id}`}
                className="mt-4 inline-block bg-yellow-500 text-white px-4 py-2 rounded-full font-medium hover:bg-yellow-400 transition duration-300"
              >
                View Event
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
