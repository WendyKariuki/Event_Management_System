import React from 'react';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
  return (
    <div key={event.id} className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105">
      <img src={event.image} alt={event.title} className="w-full h-48 object-cover" />
      <div className="p-6 text-left">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
        <p className="text-gray-600">{event.date}</p>
        <p className="text-gray-600 mb-4">{event.location}</p>
        <Link
          to={`/findevent/${event.id}`}
          className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition duration-200"
        >
          View Event
        </Link>
      </div>
    </div>
  );
};

export default EventCard;
