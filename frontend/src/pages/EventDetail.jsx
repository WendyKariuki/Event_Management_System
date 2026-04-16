import React, { useContext, useEffect, useState } from 'react';
import { EventContext } from '../context/EventContext';
import { UserContext } from '../context/UserContext';
import { useParams, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faCalendarAlt, faMapMarkerAlt, faClock, faTicket, faShareAlt, faStar, faUserGroup, faTag, faChevronRight, faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { faHeart as faHeartRegular, faCalendar as faCalendarRegular, faClock as faClockRegular } from '@fortawesome/free-regular-svg-icons';
import EventReview from './EventReview';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function EventDetail() {
  const { fetchEventById, addEventToWishlist, fetchBookedEventsByUserId } = useContext(EventContext);
  const { currentUser } = useContext(UserContext);
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [canReview, setCanReview] = useState(false);
  const [reviewGateMessage, setReviewGateMessage] = useState('Log in, book this event, and come back after it ends to leave a review.');
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  const shareLink = `${window.location.origin}/event/${eventId}`;

  const handleAddToWishlist = async () => {
    if (!currentUser) {
      toast.error('Please log in to add events to your wishlist.');
      return;
    }
    try {
      await addEventToWishlist(eventId);
      setIsWishlisted(true);
      toast.success('Event added to your wishlist!');
    } catch (err) {
      toast.error('Failed to add event to wishlist.');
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

  useEffect(() => {
    const checkReviewEligibility = async () => {
      if (!event) return;

      if (!currentUser) {
        setCanReview(false);
        setReviewGateMessage('Log in, book this event, and come back after it ends to leave a review.');
        return;
      }

      const eventEndDate = new Date(event.end_date);
      const hasEventEnded = !Number.isNaN(eventEndDate.getTime()) && eventEndDate < new Date();

      if (!hasEventEnded) {
        setCanReview(false);
        setReviewGateMessage('Reviews open after the event has ended.');
        return;
      }

      try {
        const bookedEvents = await fetchBookedEventsByUserId(currentUser.id);
        const hasAttendedEvent = bookedEvents.some(
          (entry) => Number(entry.event?.id) === Number(eventId)
        );

        if (hasAttendedEvent) {
          setCanReview(true);
          setReviewGateMessage('');
        } else {
          setCanReview(false);
          setReviewGateMessage('Only attendees can review this event after it ends.');
        }
      } catch (err) {
        setCanReview(false);
        setReviewGateMessage('Unable to confirm review access right now.');
      }
    };

    checkReviewEligibility();
  }, [currentUser, event, eventId, fetchBookedEventsByUserId]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareLink);
    toast.success('Link copied to clipboard!');
    setShowShareMenu(false);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Date TBA';
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatTime = (dateString) => {
    if (!dateString) return 'Time TBA';
    const options = { hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleTimeString(undefined, options);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-amber-500 border-t-transparent"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading event details...</p>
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

  const averageRating = event.reviews?.length > 0
    ? (event.reviews.reduce((sum, r) => sum + r.rating, 0) / event.reviews.length).toFixed(1)
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-amber-50/20">
      {/* Back Button */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <button
          onClick={() => navigate('/findevent')}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-amber-600 transition-colors font-medium group"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="group-hover:-translate-x-1 transition-transform" />
          Back to all events
        </button>
      </div>

      {/* Hero Image Section */}
      <div className="relative w-full h-[50vh] md:h-[60vh] lg:h-[70vh] overflow-hidden mt-4">
        <img
          src={event.image || "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1600&auto=format&fit=crop&q=80"}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        
        {/* Wishlist Button Overlay */}
        <button
          onClick={handleAddToWishlist}
          className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:scale-110 transition-transform duration-300"
        >
          <FontAwesomeIcon
            icon={isWishlisted ? faHeart : faHeartRegular}
            className={`w-6 h-6 ${isWishlisted ? 'text-red-500' : 'text-gray-700'}`}
          />
        </button>

        {/* Event Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  {event.category || 'Event'}
                </span>
                {event.tickets?.length > 0 && (
                  <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    {event.tickets.length} Ticket Types
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight">
                {event.title}
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Rating Summary */}
            {averageRating && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-2">
                    <div className="text-4xl font-black text-gray-900">{averageRating}</div>
                    <div className="text-yellow-500 text-lg">★</div>
                    <div className="text-gray-500">/ 5.0</div>
                  </div>
                  <div className="w-px h-8 bg-gray-200"></div>
                  <div className="text-gray-600">
                    Based on {event.reviews?.length || 0} {event.reviews?.length === 1 ? 'review' : 'reviews'}
                  </div>
                </div>
              </div>
            )}

            {/* Event Details Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-start gap-4">
                <div className="bg-amber-100 rounded-xl p-3">
                  <FontAwesomeIcon icon={faCalendarAlt} className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Date</p>
                  <p className="font-semibold text-gray-800">{formatDate(event.start_date)}</p>
                  {event.end_date && event.end_date !== event.start_date && (
                    <p className="text-sm text-gray-500 mt-1">to {formatDate(event.end_date)}</p>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-start gap-4">
                <div className="bg-amber-100 rounded-xl p-3">
                  <FontAwesomeIcon icon={faClock} className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Time</p>
                  <p className="font-semibold text-gray-800">{formatTime(event.start_date)}</p>
                  {event.end_date && (
                    <p className="text-sm text-gray-500">Until {formatTime(event.end_date)}</p>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-start gap-4">
                <div className="bg-amber-100 rounded-xl p-3">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Location</p>
                  <p className="font-semibold text-gray-800">{event.location || 'Location TBA'}</p>
                  <button className="text-amber-600 text-sm font-medium mt-1 hover:underline">
                    Get Directions
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-start gap-4">
                <div className="bg-amber-100 rounded-xl p-3">
                  <FontAwesomeIcon icon={faUserGroup} className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Organizer</p>
                  <p className="font-semibold text-gray-800">{event.organizer || 'Event Organizer'}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">About This Event</h2>
              <div className="prose prose-amber max-w-none">
                <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                  {event.description || "No description provided for this event. Check back later for more details!"}
                </p>
              </div>
            </div>

            {/* Ticket Types Section */}
            {event.tickets?.length > 0 && (
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-amber-100 rounded-xl p-2.5">
                    <FontAwesomeIcon icon={faTicket} className="w-5 h-5 text-amber-600" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-bold text-gray-900">Ticket Options</h2>
                </div>

                <div className="space-y-4">
                  {event.tickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className={`rounded-xl border-2 p-5 transition-all cursor-pointer ${
                        selectedTicket?.id === ticket.id
                          ? 'border-amber-500 bg-amber-50/30 shadow-md'
                          : 'border-gray-200 hover:border-amber-300 hover:shadow-md'
                      }`}
                      onClick={() => setSelectedTicket(ticket)}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <FontAwesomeIcon icon={faTag} className="w-4 h-4 text-amber-500" />
                            <h3 className="text-lg font-bold text-gray-900">{ticket.ticket_type}</h3>
                          </div>
                          <p className="text-sm text-gray-500">Standard admission ticket</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-black text-amber-600">
                            $ {parseFloat(ticket.ticket_price).toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-400">per person</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => {
                    if (!selectedTicket) {
                      toast.warning('Please select a ticket type first');
                      return;
                    }
                    navigate(`/event/${eventId}/tickets`, { state: { selectedTicket } });
                  }}
                  className="w-full mt-6 bg-gradient-to-r from-amber-500 to-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:from-amber-600 hover:to-orange-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Get Tickets
                  <FontAwesomeIcon icon={faChevronRight} className="ml-2 w-4 h-4" />
                </button>
              </div>
            )}

            {/* Reviews Section */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-amber-100 rounded-xl p-2.5">
                  <FontAwesomeIcon icon={faStar} className="w-5 h-5 text-amber-600" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">Reviews</h2>
              </div>
              <EventReview event_id={eventId} canReview={canReview} reviewGateMessage={reviewGateMessage} />
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Action Card */}
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100">
                  <h3 className="font-black text-gray-900 text-lg">Ready to join?</h3>
                  <p className="text-sm text-gray-600 mt-1">Secure your spot now</p>
                </div>
                <div className="p-6 space-y-4">
                  {event.tickets?.length > 0 ? (
                    <>
                      <div className="text-center pb-2 border-b border-gray-100">
                        <p className="text-3xl font-black text-amber-600">
                          $ {Math.min(...event.tickets.map(t => parseFloat(t.ticket_price))).toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-500">starting from</p>
                      </div>
                      <button
                        onClick={() => navigate(`/event/${eventId}/tickets`)}
                        className="w-full bg-amber-500 text-white py-3 rounded-xl font-bold hover:bg-amber-600 transition shadow-md"
                      >
                        Book Now
                      </button>
                    </>
                  ) : (
                    <button className="w-full bg-gray-400 text-white py-3 rounded-xl font-bold cursor-not-allowed" disabled>
                      Tickets Coming Soon
                    </button>
                  )}
                  
                  <button
                    onClick={handleAddToWishlist}
                    className={`w-full py-3 rounded-xl font-semibold transition border-2 ${
                      isWishlisted
                        ? 'border-red-300 bg-red-50 text-red-600'
                        : 'border-gray-200 hover:border-amber-300 text-gray-700 hover:bg-amber-50'
                    }`}
                  >
                    <FontAwesomeIcon icon={isWishlisted ? faHeart : faHeartRegular} className="mr-2" />
                    {isWishlisted ? 'Added to Wishlist' : 'Add to Wishlist'}
                  </button>
                </div>
              </div>

              {/* Share Card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <FontAwesomeIcon icon={faShareAlt} className="text-amber-500" />
                  Share this event
                </h3>
                <div className="flex gap-3 justify-around">
                  <button
                    onClick={copyToClipboard}
                    className="flex flex-col items-center gap-2 text-gray-600 hover:text-amber-600 transition group"
                  >
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-amber-100 transition">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <span className="text-xs">Copy Link</span>
                  </button>
                  
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareLink)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 text-gray-600 hover:text-blue-600 transition group"
                  >
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-blue-100 transition">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                      </svg>
                    </div>
                    <span className="text-xs">Facebook</span>
                  </a>

                  <a
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareLink)}&text=${encodeURIComponent(event.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 text-gray-600 hover:text-black transition group"
                  >
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-gray-200 transition">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    </div>
                    <span className="text-xs">Twitter</span>
                  </a>

                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`${event.title} - ${shareLink}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 text-gray-600 hover:text-green-600 transition group"
                  >
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-green-100 transition">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.032 1.964c-5.523 0-10 4.477-10 10 0 1.763.457 3.423 1.258 4.86l-1.277 4.23 4.313-1.212c1.37.774 2.93 1.197 4.591 1.197 5.523 0 10-4.477 10-10s-4.477-10-10-10zm0 18.091c-1.48 0-2.882-.381-4.103-1.058l-4.483 1.257 1.281-4.225c-.752-1.23-1.184-2.645-1.184-4.124 0-4.478 3.642-8.12 8.12-8.12 4.478 0 8.12 3.642 8.12 8.12 0 4.477-3.642 8.119-8.12 8.119z"/>
                        <path d="M16.982 13.969c-.275-.137-1.623-.8-1.874-.892-.251-.092-.434-.137-.617.137-.183.275-.708.892-.868 1.075-.16.183-.32.206-.595.069-.275-.137-1.16-.428-2.21-1.363-.817-.726-1.368-1.624-1.528-1.898-.16-.275-.017-.424.12-.56.123-.123.274-.32.411-.48.137-.16.183-.275.274-.458.092-.183.046-.343-.023-.48-.069-.137-.617-1.485-.846-2.034-.222-.531-.447-.459-.617-.468-.16-.008-.343-.008-.525-.008-.183 0-.48.069-.732.343-.251.275-.96.938-.96 2.288 0 1.35.983 2.655 1.12 2.838.137.183 1.934 2.953 4.685 4.141.654.283 1.165.452 1.564.579.657.206 1.254.176 1.727.107.527-.078 1.623-.663 1.852-1.303.229-.64.229-1.189.16-1.303-.069-.114-.251-.183-.526-.32z"/>
                      </svg>
                    </div>
                    <span className="text-xs">WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Organizer Card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3">Organized by</h3>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {event.organizer?.[0] || 'E'}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{event.organizer || 'Event Organizer'}</p>
                    <p className="text-xs text-gray-500">Since 2024</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer position="bottom-right" />
    </div>
  );
}

export default EventDetail;