import React, { useContext } from 'react';
import { toast } from 'react-toastify';
import { EventContext } from '../context/EventContext';
import { UserContext } from '../context/UserContext';

function CancelEvent({ bookedEventId, onEventDeleted }) {
  const { cancelEvent } = useContext(EventContext);
  const { auth_token } = useContext(UserContext);

  const handleCancelEvent = async () => {
    if (!auth_token) {
      toast.error("You need to be logged in to cancel an event.");
      return;
    }

    try {
      const successMessage = await cancelEvent(bookedEventId);
      toast.success(successMessage);
      if (onEventDeleted) {
        onEventDeleted(bookedEventId);
      }
    } catch (error) {
      console.error("Error cancelling event:", error);
      toast.error(error.message || "An unexpected error occurred while cancelling the event");
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleCancelEvent}
        className="flex items-center text-red-500 hover:text-red-700"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
        </svg>

      </button>
    </div>
  );
}

export default CancelEvent;