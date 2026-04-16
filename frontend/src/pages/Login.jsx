import React, { useContext, useEffect, useState } from 'react';
import { EventContext } from '../context/EventContext';
import { useParams } from 'react-router-dom';
import Payment from './Payment';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawebookEventsome/free-solid-svg-icons';
import EventReview from './EventReview';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function EventDetail() {
  const { fetchEventById, bookEvent, addEventToWishlist } = useContext(EventContext);
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false); 

  const shareLink = `${window.location.origin}/events/${eventId}`;

  const handleBookEvent = async (e) => {
    e.preventDefault();
    try {
      await bookEvent(eventId);
      setIsPaymentModalOpen(true);
    } catch (err) {
      alert('Failed to book event. Please try again.');
    }
  };

  const handleAddToWishlist = async () => {
    try {
      await addEventToWishlist(eventId); 
      setIsWishlisted(true);
    } catch (err) {
      console.error('Failed to add event to wishlist:', err);
    }
  };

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

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareLink);
    toast.success("Link copied to clipboard!");
};

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!event) return <p>No event details available.</p>;

  return (
    <div className="font-sans container mx-auto px-4 py-10">
      {/* Full-width image */}
      <div className="w-full mb-10">
        <img
          src={event.image || "https://readymadeui.com/images/product6.webp"}
          alt={event.title}
          className="w-full h-[70vh] object-cover"
        />
      </div>

      <hr />

      <div className="flex flex-col lg:flex-row lg:space-x-8 mx-10 mt-12">
        {/* Details on the left */}
        <div className="lg:w-2/3">
          <h2 className="text-3xl font-extrabold text-gray-800">{event.title}</h2>
          <p className="text-sm text-gray-400 mt-2">{event.category}</p>

          <div className="flex space-x-1 mt-4">
            {/* Stars rating */}
            {[...Array(5)].map((_, i) => (
              <FontAwesomeIcon
                key={i}
                icon={faHeart}
                className={`text-yellow-500 ${i < 4 ? 'text-yellow-500' : 'text-gray-300'}`}
              />
            ))}
            <button type="button" className="ml-4 px-2.5 py-1.5 bg-gray-100 text-xs text-gray-800 rounded-md flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3 mr-1" fill="currentColor" viewBox="0 0 32 32">
                <path d="M14.236 21.954h-3.6c-.91 0-1.65-.74-1.65-1.65v-7.201c0-.91.74-1.65 1.65-1.65h3.6a.75.75 0 0 1 .75.75v9.001a.75.75 0 0 1-.75.75zm-3.6-9.001a.15.15 0 0 0-.15.15v7.2a.15.15 0 0 0 .15.151h2.85v-7.501z" />
                <path d="M20.52 21.954h-6.284a.75.75 0 0 1-.75-.75v-9.001c0-.257.132-.495.348-.633.017-.011 1.717-1.118 2.037-3.25.18-1.184 1.118-2.089 2.28-2.201a2.557 2.557 0 0 1 2.17.868c.489.56.71 1.305.609 2.042a9.468 9.468 0 0 1-.678 2.424h.943a2.56 2.56 0 0 1 1.918.862c.483.547.708 1.279.617 2.006l-.675 5.401a2.565 2.565 0 0 1-2.535 2.232zm-5.534-1.5h5.533a1.06 1.06 0 0 0 1.048-.922l.675-5.397a1.046 1.046 0 0 0-1.047-1.182h-2.16a.751.751 0 0 1-.648-1.13 8.147 8.147 0 0 0 1.057-3 1.059 1.059 0 0 0-.254-.852 1.057 1.057 0 0 0-.795-.365c-.577.052-.964.435-1.04.938-.326 2.163-1.71 3.507-2.369 4.036v7.874z" />
                <path d="M4 31.75a.75.75 0 0 1-.612-1.184c1.014-1.428 1.643-2.999 1.869-4.667.032-.241.055-.485.07-.719A14.701 14.701 0 0 1 1.25 15C1.25 6.867 7.867.25 16 .25S30.75 6.867 30.75 15 24.133 29.75 16 29.75a14.57 14.57 0 0 1-5.594-1.101c-2.179 2.045-4.61 2.81-6.281 3.09A.774.774 0 0 1 4 31.75zm12-30C8.694 1.75 2.75 7.694 2.75 15c0 3.52 1.375 6.845 3.872 9.362a.75.75 0 0 1 .217.55c-.01.373-.042.78-.095 1.186A11.715 11.715 0 0 1 5.58 29.83a10.387 10.387 0 0 0 3.898-2.37l.231-.23a.75.75 0 0 1 .84-.153A13.072 13.072 0 0 0 16 28.25c7.306 0 13.25-5.944 13.25-13.25S23.306 1.75 16 1.75z" />
              </svg>
              87 Reviews
            </button>
          </div>

          <div className="my-10">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Tickets</h3>
            <ul>
              {Array.isArray(event.tickets) && event.tickets.length > 0 ? (
                event.tickets.map(ticket => (
                  <li
                    key={ticket.id}
                    className="my-2 p-3 border rounded-md shadow-md bg-white hover:bg-blue-600 hover:text-white transition-all duration-300"
                  >
                    <p className="text-sm font-medium text-gray-800">Type: {ticket.ticket_type}</p>
                    <p className="text-sm font-medium text-green-500 hover:text-yellow-300 transition-colors duration-300">
                      Price: ${ticket.ticket_price.toFixed(2)}
                    </p>
                  </li>
                ))
              ) : (
                <li className="p-3 text-gray-600">No tickets available.</li>
              )}
            </ul>
          </div>





          <div className="mt-8">
            <h3 className="text-xl font-bold text-gray-800">Event Description</h3>
            <p className="text-sm text-gray-800 mt-4">{event.description}</p>
          </div>
        </div>

        {/* Buttons on the right */}
        <div className="lg:w-1/3 flex flex-col space-y-4 lg:pl-8">
        <div>
          <p className="mb-2">Share this event:</p>
          <div className="flex space-x-4">
            {/* Copy Link */}
            <div
              onClick={copyToClipboard}
              className="text-gray-800 hover:text-blue-600 transition-colors duration-300 cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" />
              </svg>
            </div>

            {/* Facebook Share */}
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareLink)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 transition-colors duration-300 cursor-pointer"
            >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" color="#212bd3" fill="none">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M6.18182 10.3333C5.20406 10.3333 5 10.5252 5 11.4444V13.1111C5 14.0304 5.20406 14.2222 6.18182 14.2222H8.54545V20.8889C8.54545 21.8081 8.74951 22 9.72727 22H12.0909C13.0687 22 13.2727 21.8081 13.2727 20.8889V14.2222H15.9267C16.6683 14.2222 16.8594 14.0867 17.0631 13.4164L17.5696 11.7497C17.9185 10.6014 17.7035 10.3333 16.4332 10.3333H13.2727V7.55556C13.2727 6.94191 13.8018 6.44444 14.4545 6.44444H17.8182C18.7959 6.44444 19 6.25259 19 5.33333V3.11111C19 2.19185 18.7959 2 17.8182 2H14.4545C11.191 2 8.54545 4.48731 8.54545 7.55556V10.3333H6.18182Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
          </svg>
            </a>

            {/* Twitter Share */}
            <a
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareLink)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-600 transition-colors duration-300 cursor-pointer"
            >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" color="#000000" fill="none">
                <path d="M3 21L10.5484 13.4516M21 3L13.4516 10.5484M13.4516 10.5484L8 3H3L10.5484 13.4516M13.4516 10.5484L21 21H16L10.5484 13.4516" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            </a>

            {/* LinkedIn Share */}
            <a
              href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareLink)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-800 hover:text-blue-900 transition-colors duration-300 cursor-pointer"
            >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" color="#4a7be2" fill="none">
                <path d="M4.5 9.5H4C3.05719 9.5 2.58579 9.5 2.29289 9.79289C2 10.0858 2 10.5572 2 11.5V20C2 20.9428 2 21.4142 2.29289 21.7071C2.58579 22 3.05719 22 4 22H4.5C5.44281 22 5.91421 22 6.20711 21.7071C6.5 21.4142 6.5 20.9428 6.5 20V11.5C6.5 10.5572 6.5 10.0858 6.20711 9.79289C5.91421 9.5 5.44281 9.5 4.5 9.5Z" stroke="currentColor" stroke-width="1.5" />
                <path d="M6.5 4.25C6.5 5.49264 5.49264 6.5 4.25 6.5C3.00736 6.5 2 5.49264 2 4.25C2 3.00736 3.00736 2 4.25 2C5.49264 2 6.5 3.00736 6.5 4.25Z" stroke="currentColor" stroke-width="1.5" />
                <path d="M12.326 9.5H11.5C10.5572 9.5 10.0858 9.5 9.79289 9.79289C9.5 10.0858 9.5 10.5572 9.5 11.5V20C9.5 20.9428 9.5 21.4142 9.79289 21.7071C10.0858 22 10.5572 22 11.5 22H12C12.9428 22 13.4142 22 13.7071 21.7071C14 21.4142 14 20.9428 14 20L14.0001 16.5001C14.0001 14.8433 14.5281 13.5001 16.0879 13.5001C16.8677 13.5001 17.5 14.1717 17.5 15.0001V19.5001C17.5 20.4429 17.5 20.9143 17.7929 21.2072C18.0857 21.5001 18.5572 21.5001 19.5 21.5001H19.9987C20.9413 21.5001 21.4126 21.5001 21.7055 21.2073C21.9984 20.9145 21.9985 20.4432 21.9987 19.5006L22.0001 14.0002C22.0001 11.515 19.6364 9.50024 17.2968 9.50024C15.9649 9.50024 14.7767 10.1531 14.0001 11.174C14 10.5439 14 10.2289 13.8632 9.995C13.7765 9.84686 13.6531 9.72353 13.505 9.63687C13.2711 9.5 12.9561 9.5 12.326 9.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
            </svg>
            </a>

            {/* WhatsApp Share */}
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareLink)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:text-green-700 transition-colors duration-300 cursor-pointer"
            >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" color="#46b153" fill="none">
              <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 13.3789 2.27907 14.6926 2.78382 15.8877C3.06278 16.5481 3.20226 16.8784 3.21953 17.128C3.2368 17.3776 3.16334 17.6521 3.01642 18.2012L2 22L5.79877 20.9836C6.34788 20.8367 6.62244 20.7632 6.87202 20.7805C7.12161 20.7977 7.45185 20.9372 8.11235 21.2162C9.30745 21.7209 10.6211 22 12 22Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
              <path d="M8.58815 12.3773L9.45909 11.2956C9.82616 10.8397 10.2799 10.4153 10.3155 9.80826C10.3244 9.65494 10.2166 8.96657 10.0008 7.58986C9.91601 7.04881 9.41086 7 8.97332 7C8.40314 7 8.11805 7 7.83495 7.12931C7.47714 7.29275 7.10979 7.75231 7.02917 8.13733C6.96539 8.44196 7.01279 8.65187 7.10759 9.07169C7.51023 10.8548 8.45481 12.6158 9.91948 14.0805C11.3842 15.5452 13.1452 16.4898 14.9283 16.8924C15.3481 16.9872 15.558 17.0346 15.8627 16.9708C16.2477 16.8902 16.7072 16.5229 16.8707 16.165C17 15.8819 17 15.5969 17 15.0267C17 14.5891 16.9512 14.084 16.4101 13.9992C15.0334 13.7834 14.3451 13.6756 14.1917 13.6845C13.5847 13.7201 13.1603 14.1738 12.7044 14.5409L11.6227 15.4118" stroke="currentColor" stroke-width="1.5" />
          </svg>
            </a>
          </div>
        </div>

          <button
            type="button"
            className="w-full px-4 py-3 bg-gray-800 hover:bg-gray-900 text-white text-sm font-semibold rounded-md"
            onClick={handleBookEvent}
          >
            Book Event
          </button>
          {isPaymentModalOpen && <Payment onClose={() => setIsPaymentModalOpen(false)} />}

          <button onClick={() => window.history.back()}>
          </button>
          <button
            type="button"
            onClick={handleAddToWishlist}
            className={`w-full px-4 py-3 text-white text-sm font-semibold rounded-md ${isWishlisted ? 'bg-gray-500' : 'bg-red-500 hover:bg-red-600'}`}
          >
            {isWishlisted ? 'Added to Wishlist' : 'Add to Wishlist'}
          </button>
        </div>
      </div>
      <ToastContainer />

      <hr />

      <EventReview event_id={eventId} />

      {/* Payment Modal */}

      
    </div>
  );
}

export default EventDetail;