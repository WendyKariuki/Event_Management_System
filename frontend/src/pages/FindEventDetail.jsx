import { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { EventContext } from '../context/EventContext';

const FindEventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fetchEventById } = useContext(EventContext);
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadEvent = async () => {
      const data = await fetchEventById(id);
      if (!data) {
        setError('Event not found');
      } else {
        setEvent(data);
      }
      setLoading(false);
    };

    loadEvent();
  }, [fetchEventById, id]);

  if (loading) {
    return <div className="py-10 text-center text-gray-600">Loading event...</div>;
  }

  if (error || !event) {
    return <div className="py-10 text-center text-gray-600">{error || 'Event not found'}</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="overflow-hidden rounded-lg bg-white shadow-lg">
        <img
          src={event.image}
          alt={event.title}
          className="h-64 w-full object-cover"
        />
        <div className="p-6">
          <h1 className="mb-2 text-3xl font-bold text-gray-800">{event.title}</h1>
          <p className="mb-2 text-gray-600">{new Date(event.start_date).toLocaleString()}</p>
          <p className="mb-4 text-gray-600">{event.location}</p>
          <p className="mb-6 leading-relaxed text-gray-700">{event.description}</p>
          <div className="flex gap-4">
            <button
              onClick={() => window.history.back()}
              className="rounded-full bg-orange-500 px-6 py-3 text-white transition duration-300 hover:bg-orange-600"
            >
              Back to Events
            </button>
            <button
              onClick={() => navigate(`/event/${event.id}/tickets`)}
              className="rounded-full bg-green-500 px-6 py-3 text-white transition duration-300 hover:bg-green-600"
            >
              View Tickets
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FindEventDetail;
