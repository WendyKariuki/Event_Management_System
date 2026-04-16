import React, { useContext } from 'react';
import { toast } from 'react-toastify';
import { EventContext } from '../context/EventContext';

export default function RemoveFromWishlist({ eventId, onEventDeleted }) {
    const { removeEventFromWishlist } = useContext(EventContext);

    const handleRemoveFromWishlist = async () => {
        try {
            await removeEventFromWishlist(eventId);
            toast.success("Event removed from wishlist successfully.");
            if (onEventDeleted) {
                onEventDeleted(eventId);
            }
        } catch (error) {
            console.error("Error removing event from wishlist:", error);
            toast.error(error.message || "An unexpected error occurred while removing the event from your wishlist");
        }
    };

    return (
        <div>
            <button
                type="button"
                onClick={handleRemoveFromWishlist}
                className="flex items-center text-red-500 hover:text-red-700"
                aria-label="Remove from wishlist"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
    );
}
