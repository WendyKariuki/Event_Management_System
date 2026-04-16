import React, { useContext, useEffect, useState } from 'react';
import { EventContext } from '../context/EventContext';
import Picker from '@slidoapp/emoji-mart-react';
import data from '@slidoapp/emoji-mart-data';

function EventReview({ event_id, canReview, reviewGateMessage }) {
  const { fetchReviews, createReview } = useContext(EventContext);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ comment: '', rating: 5 });
  const [error, setError] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const fetchedReviews = await fetchReviews(event_id);
        setReviews(fetchedReviews);
      } catch (err) {
        setError('Failed to fetch reviews');
      }
    };

    loadReviews();
  }, [event_id, fetchReviews]);

  const handleReviewChange = (e) => {
    const { name, value } = e.target;
    setNewReview((prev) => ({ ...prev, [name]: value }));
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!canReview) {
      setError(reviewGateMessage || 'Reviews are only available after attending this event.');
      return;
    }

    try {
      await createReview(event_id, newReview);
      const updatedReviews = await fetchReviews(event_id);
      setReviews(updatedReviews);
      setNewReview({ comment: '', rating: 5 });
    } catch (err) {
      setError(err.message || 'Failed to submit review');
    }
  };

  const handleEmojiSelect = (emoji) => {
    setNewReview((prev) => ({
      ...prev,
      comment: prev.comment + emoji.native
    }));
    setShowEmojiPicker(false);
  };

  return (
    <div className="mt-8 max-w-5xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Review Form Section */}
        <div className="p-6 bg-gray-50 border border-gray-200 rounded-lg shadow-md relative">
          <h4 className="text-2xl font-semibold text-gray-800 mb-4">Write a Review</h4>
          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          {canReview ? (
            <>
              <form onSubmit={handleReviewSubmit}>
                <textarea
                  name="comment"
                  value={newReview.comment}
                  onChange={handleReviewChange}
                  placeholder="Share your thoughts..."
                  className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
                  rows="4"
                />
                <select
                  name="rating"
                  value={newReview.rating}
                  onChange={handleReviewChange}
                  className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
                >
                  {[1, 2, 3, 4, 5].map((num) => (
                    <option key={num} value={num}>
                      {num} Star{num > 1 && 's'}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="w-full py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition duration-300"
                >
                  Submit Review
                </button>
              </form>
              <button
                type="button"
                onClick={() => setShowEmojiPicker((prev) => !prev)}
                className="absolute top-4 right-4 p-2 text-gray-600"
              >
                😀
              </button>
              {showEmojiPicker && (
                <div className="absolute top-16 right-4 z-10">
                  <Picker data={data} onEmojiSelect={handleEmojiSelect} />
                </div>
              )}
            </>
          ) : (
            <div className="rounded-lg border border-dashed border-gray-300 bg-white p-4 text-sm leading-6 text-gray-600">
              {reviewGateMessage || 'Reviews are only available after you attend this event.'}
            </div>
          )}
        </div>

        {/* Reviews Section */}
        <div className="p-6 bg-gray-50 border border-gray-200 rounded-lg shadow-md">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">Reviews</h3>
          {reviews.length === 0 ? (
            <p className="text-gray-500">No reviews yet.</p>
          ) : (
            <ul className="space-y-4">
              {reviews.map((review) => (
                <li key={review.id} className="border border-gray-200 bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="flex items-center space-x-4">
                    <img 
                      src={review.user_profile_picture || 'https://images.pexels.com/photos/707046/pexels-photo-707046.jpeg?auto=compress&cs=tinysrgb&w=600'} 
                      alt={`${review.user_firstname} ${review.user_lastname}`} 
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-gray-800">{`${review.user_firstname} ${review.user_lastname}`}</p>
                      <p className="mt-1 text-gray-700">{review.comment}</p>
                      <p className="mt-2 text-yellow-500">Rating: {review.rating} / 5</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventReview;
