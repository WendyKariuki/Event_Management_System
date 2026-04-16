import React, { useContext, useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { EventContext } from '../context/EventContext';
import CancelEvent from '../Components/CancelEvent';
import { Link } from 'react-router-dom';

function BookedEvents() {
  const { currentUser } = useUser();
  const { fetchBookedEventsByUserId } = useContext(EventContext);
  
  const [bookedEvents, setBookedEvents] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (currentUser && currentUser.id) {
      fetchBookedEventsByUserId(currentUser.id)
        .then(data => {
          if (Array.isArray(data)) {
            setBookedEvents(data);
          } else {
            console.error('Unexpected data format:', data);
            setError('Unexpected data format');
          }
        })
        .catch(error => {
          console.error('Error fetching booked events:', error);
          setError('Error fetching booked events');
        });
    }
  }, [currentUser, fetchBookedEventsByUserId]);

  const renderEvents = (events) => {
    if (!Array.isArray(events) || events.length === 0) {
      return <p>No booked events to display.</p>;
    }

    return (
      <div className="space-y-4"> {/* Added space-y-4 to add vertical spacing between cards */}
        {events.map(eventEntry => {
          const event = eventEntry.event; // Assuming event details are nested under `event`
          return (
            <div key={eventEntry.id} className="relative flex flex-col md:flex-row gap-4 w-[50vw] h-[25vh] mx-auto bg-white rounded-xl shadow-md overflow-hidden">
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
                  <p className="mt-2 text-gray-600">{event.end_date || 'Event Description'}</p>

                  <p className="mt-2 text-gray-800 font-bold">$ {event.price || 'Event Price'}</p>
                </div>
                <div className="absolute top-2 mx-5 mt-5 right-2 flex gap-4"> {/* Positioning container */}
                  <Link to={`/ticketview/${event.id}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                      <path fill-rule="evenodd" d="M1.5 6.375c0-1.036.84-1.875 1.875-1.875h17.25c1.035 0 1.875.84 1.875 1.875v3.026a.75.75 0 0 1-.375.65 2.249 2.249 0 0 0 0 3.898.75.75 0 0 1 .375.65v3.026c0 1.035-.84 1.875-1.875 1.875H3.375A1.875 1.875 0 0 1 1.5 17.625v-3.026a.75.75 0 0 1 .374-.65 2.249 2.249 0 0 0 0-3.898.75.75 0 0 1-.374-.65V6.375Zm15-1.125a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-1.5 0V6a.75.75 0 0 1 .75-.75Zm.75 4.5a.75.75 0 0 0-1.5 0v.75a.75.75 0 0 0 1.5 0v-.75Zm-.75 3a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-1.5 0v-.75a.75.75 0 0 1 .75-.75Zm.75 4.5a.75.75 0 0 0-1.5 0V18a.75.75 0 0 0 1.5 0v-.75ZM6 12a.75.75 0 0 1 .75-.75H12a.75.75 0 0 1 0 1.5H6.75A.75.75 0 0 1 6 12Zm.75 2.25a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Z" clip-rule="evenodd" />
                    </svg>
                  </Link>
                  <CancelEvent bookedEventId={eventEntry.id} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <section className="p-4">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Upcoming Events</h2>
      {error && <p className="text-red-500">{error}</p>}
      {renderEvents(bookedEvents)}
    </section>
  );
}

export default BookedEvents;
