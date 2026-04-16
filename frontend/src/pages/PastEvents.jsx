import React, { useContext, useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { EventContext } from '../context/EventContext';
import CancelEvent from '../Components/CancelEvent';

function PastEvents() {
  const { currentUser } = useUser();
  const { fetchPastEvents } = useContext(EventContext);
  
  const [pastEvents, setPastEvents] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (currentUser && currentUser.id) {
      fetchPastEvents()
        .then(data => {
            console.log(data);
            
          if (Array.isArray(data.events)) {
            setPastEvents(data.events);
          } else {
            console.error('Unexpected data format:', data);
            // setError('Unexpected data format');
          }
        })
        .catch(error => {
          console.error('Error fetching booked events:', error);
          // setError('Error fetching booked events');
        });
    }
  }, [currentUser, fetchPastEvents]);

  const renderEvents = (events) => {
    if (!Array.isArray(events) || events.length === 0) {
      return <p>No events to display.</p>;
    }

    return (
      <div className="space-y-4">
        {events.map(event => (
          <div key={event.id} className="relative flex flex-col md:flex-row gap-4 w-[50vw] h-[25vh] mx-auto bg-white rounded-xl shadow-md overflow-hidden">
            <div className="flex-shrink-0">
              <img
                className="w-full h-48 object-cover md:h-full md:w-48"
                src={event.image || "https://loremflickr.com/g/320/240/team"}
                alt={event.title || "Event image"}
              />
            </div>
            <div className="p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-lg font-semibold text-orange-500">
                  {event.title || 'Event Title'}
                </h2>
                <a href="#" className="block mt-1 text-xl font-medium text-black hover:underline">
                  {event.location || 'Event Location'}
                </a>
                <p className="mt-2 text-gray-600">{event.description || 'Event Description'}</p>
                <p className="mt-2 text-gray-800 font-bold">{event.price || 'Event Price'}</p>
              </div>
              <div className="absolute top-2 mx-5 mt-5 right-2">
                <CancelEvent bookedEventId={event.id} />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <section className="p-4">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Past Events</h2>
      {error && <p className="text-red-500">{error}</p>}
      {renderEvents(pastEvents)}
    </section>
  );
}

export default PastEvents;
