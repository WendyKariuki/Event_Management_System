import React, { useContext, useEffect, useState } from 'react';
import { EventContext } from '../context/EventContext';
import { useParams } from 'react-router-dom';

function MyTickets() {
  const { fetchMyTickets } = useContext(EventContext);
  const { userId } = useParams();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getTickets = async () => {
      try {
        const data = await fetchMyTickets(userId);
        if (data) {
          setTickets(data);
        } else {
          setError('No tickets found');
        }
      } catch (err) {
        setError('Error fetching tickets');
      } finally {
        setLoading(false);
      }
    };
    getTickets();
  }, [userId, fetchMyTickets]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="font-sans container mx-auto px-4 py-10">
      <h2 className="text-3xl font-extrabold text-gray-800 mb-6">My Tickets</h2>
      <ul>
        {tickets.map(ticket => (
          <li key={ticket.id} className="my-2 p-3 border rounded-md shadow-md bg-white">
            <p className="text-sm font-medium text-gray-800">Event: {ticket.event_title}</p>
            <p className="text-sm text-gray-600">Type: {ticket.ticket_type}</p>
            <p className="text-sm text-gray-600">Quantity: {ticket.quantity}</p>
            <p className="text-sm text-gray-600">Price: $ {ticket.price}</p>
            <p className="text-sm text-gray-600">Total: $ {ticket.price * ticket.quantity}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MyTickets;
