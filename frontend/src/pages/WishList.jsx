import React, { useState, useEffect, useContext } from 'react';
import { useUser } from '../context/UserContext';
import { EventContext } from '../context/EventContext';
import { Link } from 'react-router-dom';
import RemoveFromWishlist from '../Components/RemoveFromWishlist';
import { EyeIcon } from '@heroicons/react/24/outline';

function Wishlist() {
    const { currentUser } = useUser();
    const { fetchWishlistAndNotifications } = useContext(EventContext);
    const [wishListAndNotifications, setWishListAndNotifications] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (currentUser && currentUser.id) {
            const fetchWishlist = async () => {
                try {
                    const wishlistAndNotifications = await fetchWishlistAndNotifications(currentUser.id);
                    console.log("Fetched wishlist and notifications:", wishlistAndNotifications);
                    setWishListAndNotifications(wishlistAndNotifications);
                } catch (error) {
                    console.error("Error fetching wishlist and notifications:", error);
                    setError("Error fetching wishlist and notifications");
                }
            };
            

            fetchWishlist();
        }
    }, [currentUser, fetchWishlistAndNotifications]);

    const handleEventDeleted = (id) => {
        setWishListAndNotifications(wishListAndNotifications.filter(item => item.id !== id));
    };

    return (
        <div className="p-8 bg-gray-100 min-h-screen">
            <h2 className='text-4xl font-bold text-gray-900 mb-12 text-center'>My Wishlist</h2>
            {error && <p className="text-red-500">{error}</p>}

            <div className="space-y-4">
                {wishListAndNotifications?.length>0 && wishListAndNotifications?.map(event => (
                    <div key={event.id} className="relative flex flex-col md:flex-row gap-4 bg-white rounded-xl shadow-md overflow-hidden">
                        <div className="flex-shrink-0">
                            <img
                                className="w-full h-48 object-cover md:h-full md:w-48"
                                src={event.image || "https://loremflickr.com/g/320/240/team"}
                                alt={event.title || "Event image"}
                            />
                        </div>
                        <div className="p-6 flex flex-col justify-between">
                            <div>
                                <h2 className="text-lg font-semibold text-orange-500">
                                    {event.title || 'Event Title'}
                                </h2>
                                <p className="mt-2 text-gray-600">{event.description || 'Event Description'}</p>
                                <p className="mt-2 text-gray-600">Location: {event.location || 'Event Location'}</p>
                                <p className="mt-2 text-gray-600">Starting date: {new Date(event.start_date).toLocaleDateString()}</p>
                                <p className="mt-2 text-gray-600">Ending date: {new Date(event.end_date).toLocaleDateString()}</p>
                                <p className="mt-2 text-gray-600">{event.notification_message || 'Notification Message'}</p>
                            </div>
                            <div className="absolute top-2 mx-5 mt-5 right-2 flex gap-4">
                                <Link
                                    to={`/event/${event.id}`}
                                    className="flex items-center text-gray-500 hover:text-gray-700"
                                >
                                    <EyeIcon className="h-6 w-6" />
                                </Link>
                                <RemoveFromWishlist 
                                    eventId={event.id} 
                                    onEventDeleted={handleEventDeleted} 
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {/* {renderWishlist(wishListAndNotifications)} */}
        </div>
    );
}

export default Wishlist;


