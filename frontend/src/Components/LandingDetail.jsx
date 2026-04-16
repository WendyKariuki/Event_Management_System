import React from 'react';
import { useParams } from 'react-router-dom';

const LandingDetail = () => {
  const { id } = useParams();

  // Sample events data
  const events = [
    {
      id: 1,
      title: 'Music Concert',
      date: '2023-08-15',
      location: 'New York',
      description: 'A great music concert with famous artists.',
      image: 'https://images.pexels.com/photos/2034851/pexels-photo-2034851.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    // Add more event objects as needed
  ];

  const event = events.find(e => e.id === parseInt(id));

  if (!event) {
    return <div className="text-center mt-20 text-xl text-gray-600">Event not found</div>;
  }

  return (
    <div className="p-6 md:p-12">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        <img src={event.image} alt={event.title} className="w-full h-64 object-cover" />
        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-800">{event.title}</h1>
          <p className="text-gray-600 mt-2">{event.date}</p>
          <p className="text-gray-600">{event.location}</p>
          <p className="mt-4 text-gray-700 leading-relaxed">{event.description}</p>
        </div>
      </div>
    </div>
  );
};

export default LandingDetail;
