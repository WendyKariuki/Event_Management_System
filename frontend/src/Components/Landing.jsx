import React, { useContext } from 'react';
import Categories from './Categories';
import { Link } from 'react-router-dom';
import { EventContext } from '../context/EventContext';
import banner from '../assets/banner.webp';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';

function Landing() {
  const { events, addEventToWishlist, removeEventFromWishlist } = useContext(EventContext);

  const handleWishlistToggle = (event) => {
    if (event.inWishlist) {
      removeEventFromWishlist(event.wishlistAndNotificationId, event.id);
    } else {
      addEventToWishlist(event.id);
    }
  };

  return (
    <div>
      <div className="relative w-full h-[400px]" id="home">
        <div className="absolute inset-0 mt-5">
          <img
            src={banner}
            alt="Evently Banner"
            className="object-cover object-center w-full h-full"
          />
        </div>
        <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-between p-8">
          <div className="md:w-1/2 md:mb-0">
            <h1 className="text-grey-700 text-orange-500 font-medium text-4xl md:text-5xl leading-tight mb-2">
              Evently
            </h1>
            <p className="font-regular text-xl mb-8 mt-4">
              Transforming Moments into Memories. Effortlessly
            </p>
            <Link
              to="/findevent"
              className="bg-orange-500 px-6 py-3 text-white font-medium rounded-full hover:bg-[#c09858] transition duration-200"
            >
              Find Event
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <Categories />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events && events.map((event) => (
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
                  className={`cursor-pointer p-1 rounded-full ml-2 ${
                    event.inWishlist ? 'text-red-500' : 'text-gray-500'
                  } hover:text-red-500 transition duration-300`}
                  size="1.5x"
                  onClick={() => handleWishlistToggle(event)}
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

export default Landing;
