import React, { useState, useEffect, useContext } from 'react';
import QRCode from 'qrcode.react';
import { EventContext } from '../context/EventContext';
import { useParams } from 'react-router-dom';

export default function TicketView() {
  const { fetchTicketsByEventId } = useContext(EventContext);
  const { eventId } = useParams();
  const [eventData, setEventData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTickets = async () => {
      const data = await fetchTicketsByEventId(eventId);
      if (!data) {
        setError('No booked tickets found for this event.');
        return;
      }

      setEventData(data);
    };

    fetchTickets();
  }, [eventId, fetchTicketsByEventId]);

  if (error) {
    return <div className="py-10 text-center text-gray-600">{error}</div>;
  }

  if (!eventData) {
    return <div className='flex justify-center items-center mx-auto '><svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24"><circle cx="4" cy="12" r="3" fill="#f9a006"><animate id="svgSpinners3DotsScale0" attributeName="r" begin="0;svgSpinners3DotsScale1.end-0.25s" dur="0.75s" values="3;.2;3"/></circle><circle cx="12" cy="12" r="3" fill="#f9a006"><animate attributeName="r" begin="svgSpinners3DotsScale0.end-0.6s" dur="0.75s" values="3;.2;3"/></circle><circle cx="20" cy="12" r="3" fill="#f9a006"><animate id="svgSpinners3DotsScale1" attributeName="r" begin="svgSpinners3DotsScale0.end-0.45s" dur="0.75s" values="3;.2;3"/></circle></svg></div>;
  }

  return (
    <div>
      <div className="space-y-4">
        {eventData.booked_tickets.map((ticket) => (
          <div key={ticket.ticket_id} className="relative flex flex-col md:flex-row gap-4 w-[50vw] h-[25vh] mx-auto bg-white rounded-xl shadow-md overflow-hidden">
            <div className="flex-shrink-0">
              <img
                className="w-full h-48 object-cover md:h-full md:w-48"
                src="https://images.unsplash.com/photo-1518930259200-3e5b29f42096?q=80&w=1164&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Event image"
              />
            </div>
            <div className="p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-lg font-semibold text-orange-500">
                  {eventData.event_title}
                </h2>
                <a href="#" className="block mt-1 text-xl font-medium text-black hover:underline">
                  Nairobi {/* Assuming the event location is static for now */}
                </a>
                <p className="mt-2 text-gray-600">Ticket Type: {ticket.ticket_type}</p>
                <p className="mt-2 text-gray-600">Quantity: {ticket.quantity}</p>
                <p className="mt-2 text-gray-800 font-bold">$ {ticket.ticket_price}</p>
              </div>
              <div className="absolute top-2 mx-5 mt-5 right-2">
                <QRCode value={`ticket-${ticket.ticket_id}`} size={64} level="H" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
