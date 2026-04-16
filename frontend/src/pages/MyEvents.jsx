import React, { useState, useEffect, useContext } from 'react';
import { useUser } from '../context/UserContext';
import { EventContext } from '../context/EventContext';
import UpdateEvent from './UpdateEvent';
import DeleteEvent from './DeleteEvent';
import { Link } from 'react-router-dom';
import { PencilIcon, EyeIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

const truncateTitle = (text, numWords) => {
  const words = text.split(' ');
  return words.length > numWords ? `${words.slice(0, numWords).join(' ')}...` : text;
};

// Function to truncate text to a certain number of words
const truncateWords = (text, numWords) => {
  const words = text.split(' ');
  return words.length > numWords ? `${words.slice(0, numWords).join(' ')}...` : text;
};

function MyEvents() {
  const { currentUser } = useUser();
  const { fetchEventsByUserId } = useContext(EventContext);
  
  const [myEvents, setMyEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null); 
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (currentUser && currentUser.id) {
      fetchEventsByUserId(currentUser.id)
        .then(data => {
          if (data && data.events) {
            setMyEvents(data.events);
          } else {
            console.error('Unexpected data format:', data);
          }
        })
        .catch(error => console.error('Error fetching my events:', error));
    }
  }, [currentUser, fetchEventsByUserId]);

  const handleEditClick = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  const renderEvents = (events) => {
    if (!Array.isArray(events)) {
      console.error('Expected events to be an array but got:', events);
      return <p>No events to display.</p>;
    }

    return (
      <div className="flex flex-col">
        <table className="min-w-full rounded-xl border border-gray-300">
          <thead>
            <tr className="bg-gray-50">
              <th scope="col" className="p-5 text-left text-sm leading-6 font-semibold text-gray-900 capitalize rounded-t-xl">Title</th>
              {/* <th scope="col" className="p-5 text-left text-sm leading-6 font-semibold text-gray-900 capitalize">Price</th> */}
              <th scope="col" className="p-5 text-left text-sm leading-6 font-semibold text-gray-900 capitalize">Description</th>
              <th scope="col" className="p-5 text-left text-sm leading-6 font-semibold text-gray-900 capitalize">Location</th>
              <th scope="col" className="p-5 text-left text-sm leading-6 font-semibold text-gray-900 capitalize">Category</th>
              <th scope="col" className="p-5 text-left text-sm leading-6 font-semibold text-gray-900 capitalize rounded-t-xl">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-300">
            {events.map(event => (
              <tr key={event.id}>
                <td className="p-5 whitespace-nowrap text-sm leading-6 font-medium text-gray-900">
                  <div className="flex items-center gap-4">
                    <img src={event.image || "https://pagedone.io/asset/uploads/1697620805.png"} alt={event.title} className="w-16 h-16 object-cover rounded" />
                    <span>{event.title.split(' ')[0]}</span>
                  </div>
                </td>
                <td className="p-5 whitespace-nowrap text-sm leading-6 font-medium text-gray-900">
                  <div className="relative group">
                    <p className="truncate text-gray-700 group-hover:hidden"
                       style={{
                         display: '-webkit-box',
                         WebkitBoxOrient: 'vertical',
                         WebkitLineClamp: 2,
                         overflow: 'hidden',
                       }}>
                      {truncateWords(event.description, 7)}
                    </p>
                    <div className="absolute left-0 top-full mt-2 bg-white text-black border border-gray-300 p-4 rounded shadow-lg hidden group-hover:block"
                         style={{
                           width: '300px', // Adjust width as needed
                           maxWidth: '100%', // Ensure it doesn't overflow the container
                           maxHeight: 'none', // Allow the pop-up to expand
                           whiteSpace: 'normal', // Allow text wrapping
                           overflow: 'hidden', // Hide overflow
                           zIndex: 10 // Ensure the tooltip is on top
                         }}>
                      {event.description}
                    </div>
                  </div>
                </td>
                <td className="p-5 whitespace-nowrap text-sm leading-6 font-medium text-gray-900">{event.location}</td>
                <td className="p-5 whitespace-nowrap text-sm leading-6 font-medium text-gray-900">{event.category}</td>
                <td className="p-5 whitespace-nowrap text-sm leading-6 font-medium text-gray-900">
                  <div className="flex gap-4 mt-4">
                    <Link
                      to="/profile"
                      className="flex items-center text-gray-500 hover:text-gray-700"
                    >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
                    </svg>
                    </Link>
                    <Link
                      to={`/event/${event.id}`}
                      className="flex items-center text-gray-500 hover:text-gray-700"
                    >
                      <EyeIcon className="h-6 w-6" />
                    </Link>
                    <Link
                      to={`/attendees/${event.id}`}
                      className="flex items-center text-gray-500 hover:text-gray-700"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" color="#000000" fill="none">
                          <path d="M11 5.5L21 5.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                          <path d="M5.4 16.8926C6.46667 17.607 7 17.9642 7 18.5C7 19.0358 6.46667 19.393 5.4 20.1074C4.33333 20.8218 3.8 21.1789 3.4 20.9111C3 20.6432 3 19.9288 3 18.5C3 17.0712 3 16.3568 3.4 16.0889C3.8 15.8211 4.33333 16.1782 5.4 16.8926Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                          <path d="M5.4 3.89263C6.46667 4.60702 7 4.96421 7 5.5C7 6.03579 6.46667 6.39298 5.4 7.10737C4.33333 7.82176 3.8 8.17895 3.4 7.91105C3 7.64316 3 6.92877 3 5.5C3 4.07123 3 3.35684 3.4 3.08895C3.8 2.82105 4.33333 3.17824 5.4 3.89263Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                          <path d="M11 12L21 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                          <path d="M11 18.5L21 18.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
                      </svg>
                    </Link>
                    <button
                      onClick={() => handleEditClick(event)}
                      className="flex items-center text-blue-500 hover:text-blue-700"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                      </svg>

                    </button>
                    <DeleteEvent eventId={event.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">My Events</h2>
      {renderEvents(myEvents)}

      {isModalOpen && selectedEvent && (
        <UpdateEvent
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          event={selectedEvent}
        />
      )}
    </div>
  );
}

export default MyEvents;
