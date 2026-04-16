import React, { useContext, useEffect, useState } from 'react';
import { EventContext } from '../context/EventContext';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Payment from './Payment';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTicket, 
  faTrash, 
  faArrowLeft, 
  faShoppingCart, 
  faCreditCard,
  faPlus,
  faMinus,
  faCalendarAlt,
  faMapMarkerAlt,
  faClock,
  faTag,
  faWallet,
  faShieldAlt,
  faCheckCircle
} from '@fortawesome/free-solid-svg-icons';

function Tickets() {
  const { fetchEventById, bookEvent } = useContext(EventContext);
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTickets, setSelectedTickets] = useState([]);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTicketType, setActiveTicketType] = useState(null);

  useEffect(() => {
    const getEvent = async () => {
      try {
        const data = await fetchEventById(eventId);
        if (data) {
          setEvent(data);
        } else {
          setError('Event not found');
        }
      } catch (err) {
        setError('Error fetching event');
      } finally {
        setLoading(false);
      }
    };
    getEvent();
  }, [eventId, fetchEventById]);

  const handleSelectTicket = (ticket) => {
    setSelectedTickets((prevSelected) => {
      const existingTicket = prevSelected.find(t => t.id === ticket.id);
      if (existingTicket) {
        return prevSelected.map(t =>
          t.id === ticket.id ? { ...t, quantity: t.quantity + 1 } : t
        );
      } else {
        return [...prevSelected, { ...ticket, quantity: 1 }];
      }
    });
    toast.success(`${ticket.ticket_type} added to cart!`);
  };

  const handleQuantityChange = (ticketId, newQuantity) => {
    if (newQuantity < 1) return;
    setSelectedTickets((prevSelected) =>
      prevSelected.map((ticket) =>
        ticket.id === ticketId ? { ...ticket, quantity: newQuantity } : ticket
      )
    );
  };

  const handleRemoveTicket = (ticketId) => {
    const removedTicket = selectedTickets.find(t => t.id === ticketId);
    setSelectedTickets((prevSelected) =>
      prevSelected.filter((ticket) => ticket.id !== ticketId)
    );
    toast.info(`${removedTicket?.ticket_type} removed from cart`);
  };

  const handleButtonClick = async () => {
    if (selectedTickets.length === 0) {
      toast.error('Please select at least one ticket to continue.');
      return;
    }
    setIsPaymentModalOpen(true);
  };

  const handleConfirmBooking = async (paymentMethod) => {
    try {
      setIsSubmitting(true);
      const ticketSelections = selectedTickets.map(ticket => ({
        ticket_id: ticket.id,
        quantity: ticket.quantity,
      }));

      await bookEvent(eventId, ticketSelections, paymentMethod);
      setIsPaymentModalOpen(false);
      setSelectedTickets([]);
      toast.success('Booking confirmed! Check your email for details.');
      navigate('/booked-events');
    } catch (err) {
      toast.error('Failed to book tickets. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getTotalPrice = () => {
    return selectedTickets.reduce(
      (total, ticket) => total + parseFloat(ticket.ticket_price) * ticket.quantity,
      0
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Date TBA';
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-amber-500 border-t-transparent"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading ticket options...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Something went wrong</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => navigate('/findevent')}
            className="inline-flex items-center gap-2 bg-amber-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-amber-600 transition"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
            Back to Events
          </button>
        </div>
      </div>
    );
  }

  if (!event) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-amber-50/30">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(`/event/${eventId}`)}
              className="flex items-center gap-2 text-gray-600 hover:text-amber-600 transition-colors font-medium group"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="group-hover:-translate-x-1 transition-transform" />
              Back to Event
            </button>
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faTicket} className="text-amber-500" />
              <span className="font-semibold text-gray-700">Ticket Selection</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Event Info Banner */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-6 mb-8 text-white">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-black">{event.title}</h1>
              <div className="flex flex-wrap gap-4 mt-2 text-white/90 text-sm">
                <span className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faCalendarAlt} className="w-3.5 h-3.5" />
                  {formatDate(event.start_date)}
                </span>
                <span className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="w-3.5 h-3.5" />
                  {event.location || 'Location TBA'}
                </span>
              </div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 text-center">
              <p className="text-xs font-semibold uppercase tracking-wide">Secure Booking</p>
              <p className="text-sm font-medium">Powered by EventHub</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Available Tickets Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <FontAwesomeIcon icon={faTag} className="text-amber-500" />
                  Available Ticket Types
                </h2>
                <p className="text-sm text-gray-500 mt-1">Select the ticket type that works best for you</p>
              </div>
              
              <div className="divide-y divide-gray-100">
                {event.tickets && event.tickets.length > 0 ? (
                  event.tickets.map((ticket) => (
                    <div key={ticket.id} className="p-6 hover:bg-gray-50/50 transition group">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <h3 className="text-lg font-bold text-gray-900">{ticket.ticket_type}</h3>
                          </div>
                          <p className="text-sm text-gray-500">Standard admission • Includes full event access</p>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="text-2xl font-black text-amber-600">
                              $ {parseFloat(ticket.ticket_price).toLocaleString()}
                            </span>
                            <span className="text-xs text-gray-400">per person</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleSelectTicket(ticket)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all hover:scale-105"
                        >
                          <FontAwesomeIcon icon={faPlus} className="w-3.5 h-3.5" />
                          Select Ticket
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-12 text-center">
                    <div className="text-5xl mb-4">🎫</div>
                    <p className="text-gray-500">No tickets available for this event yet.</p>
                    <p className="text-sm text-gray-400 mt-1">Check back later for ticket options.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Booking Tips */}
            <div className="mt-6 bg-amber-50 rounded-xl p-4 border border-amber-100">
              <div className="flex gap-3">
                <FontAwesomeIcon icon={faShieldAlt} className="text-amber-600 w-5 h-5 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Secure Booking Guarantee</p>
                  <p className="text-xs text-gray-600 mt-0.5">Your payment is secure and encrypted. E-tickets will be sent to your email immediately after booking.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Shopping Cart Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 sticky top-24">
              <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white rounded-t-2xl">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <FontAwesomeIcon icon={faShoppingCart} className="text-amber-500" />
                  Your Cart
                  {selectedTickets.length > 0 && (
                    <span className="ml-auto bg-amber-100 text-amber-700 text-xs font-bold px-2 py-1 rounded-full">
                      {selectedTickets.reduce((sum, t) => sum + t.quantity, 0)} items
                    </span>
                  )}
                </h3>
              </div>

              {selectedTickets.length === 0 ? (
                <div className="p-8 text-center">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FontAwesomeIcon icon={faTicket} className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-500 font-medium">Your cart is empty</p>
                  <p className="text-xs text-gray-400 mt-1">Select tickets to get started</p>
                </div>
              ) : (
                <>
                  <div className="max-h-96 overflow-y-auto">
                    {selectedTickets.map((ticket) => (
                      <div key={ticket.id} className="p-4 border-b border-gray-100 hover:bg-gray-50 transition">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-semibold text-gray-800 text-sm">{ticket.ticket_type}</p>
                            <p className="text-xs text-gray-500">$ {parseFloat(ticket.ticket_price).toLocaleString()} each</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveTicket(ticket.id)}
                            className="text-red-500 hover:text-red-700 transition p-1"
                          >
                            <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 border rounded-lg px-2 py-1 bg-white">
                            <button
                              type="button"
                              onClick={() => handleQuantityChange(ticket.id, ticket.quantity - 1)}
                              className="w-6 h-6 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded transition"
                            >
                              <FontAwesomeIcon icon={faMinus} className="w-2.5 h-2.5" />
                            </button>
                            <span className="w-8 text-center font-semibold text-sm">{ticket.quantity}</span>
                            <button
                              type="button"
                              onClick={() => handleQuantityChange(ticket.id, ticket.quantity + 1)}
                              className="w-6 h-6 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded transition"
                            >
                              <FontAwesomeIcon icon={faPlus} className="w-2.5 h-2.5" />
                            </button>
                          </div>
                          <p className="font-bold text-gray-800 text-sm">
                            $ {(parseFloat(ticket.ticket_price) * ticket.quantity).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Summary */}
                  <div className="p-5 bg-gray-50 border-t border-gray-100">
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-semibold">$ {getTotalPrice().toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Booking Fee</span>
                        <span className="text-green-600">Free</span>
                      </div>
                      <div className="border-t border-gray-200 pt-2 mt-2">
                        <div className="flex justify-between">
                          <span className="font-bold text-gray-900">Total</span>
                          <span className="text-xl font-black text-amber-600">
                            $ {getTotalPrice().toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleButtonClick}
                      className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-3.5 rounded-xl font-bold text-lg hover:shadow-lg transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
                    >
                      <FontAwesomeIcon icon={faCreditCard} className="w-4 h-4" />
                      Proceed to Checkout
                    </button>

                    <p className="text-xs text-center text-gray-400 mt-3">
                      Secure checkout • Instant confirmation
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {isPaymentModalOpen && (
        <Payment
          onClose={() => setIsPaymentModalOpen(false)}
          onConfirm={handleConfirmBooking}
          selectedTickets={selectedTickets}
          totalPrice={getTotalPrice()}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
}

export default Tickets;