import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { EventContext } from '../context/EventContext';
import { Link } from 'react-router-dom';

export default function Attendees() {
  const { eventId } = useParams();
  const { fetchBookedUsersForEvent } = useContext(EventContext);

  const [attendees, setAttendees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAttendees = async () => {
      try {
        const users = await fetchBookedUsersForEvent(eventId);
        setAttendees(users);
      } catch (err) {
        setError('Failed to load attendees.');
      } finally {
        setLoading(false);
      }
    };

    if (eventId) {
      fetchAttendees();
    }
  }, [eventId, fetchBookedUsersForEvent]);

  const renderAttendees = (attendees) => {
    if (loading) {
      return <p>Loading attendees...</p>;
    }

    if (error) {
      return <p>{error}</p>;
    }

    return (
      <div className="flex flex-col">
        <table className="w-full center rounded-xl border border-gray-300">
          <thead>
            <tr className="bg-gray-50 center">
              <th scope="col" className="p-5 text-left text-sm leading-6 font-semibold text-gray-900 capitalize rounded-t-xl">First name</th>
              <th scope="col" className="p-5 text-left text-sm leading-6 font-semibold text-gray-900 capitalize rounded-t-xl">Last name</th>
              <th scope="col" className="p-5 text-left text-sm leading-6 font-semibold text-gray-900 capitalize">Email</th>
              <th scope="col" className="p-5 text-left text-sm leading-6 font-semibold text-gray-900 capitalize rounded-t-xl">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-300">
            {Array.isArray(attendees) && attendees.length > 0 ? (
              attendees.map(user => (
                <tr key={user.id}>
                  <td className="p-5 whitespace-nowrap text-sm leading-6 font-medium text-gray-900">{user.firstname}</td>
                  <td className="p-5 whitespace-nowrap text-sm leading-6 font-medium text-gray-900">{user.lastname}</td>
                  <td className="p-5 whitespace-nowrap text-sm leading-6 font-medium text-gray-900">{user.email}</td>
                  <td className="p-5 whitespace-nowrap text-sm leading-6 font-medium text-gray-900">
                    <Link
                      to="/my-events"
                      className="flex items-center text-gray-500 hover:text-gray-700"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
                      </svg>
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              // Render an empty row if there are no attendees
              <tr>
                <td colSpan="4" className="p-5 whitespace-nowrap text-sm leading-6 font-medium text-gray-900 text-center">
                  No attendees to display.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Event Attendees</h2>
      {renderAttendees(attendees)}
    </div>
  );
}
