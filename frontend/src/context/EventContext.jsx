import { createContext, useState, useContext, useEffect } from 'react';
import { UserContext } from './UserContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import {server_url} from '../../config.json';

// 1. Create EventContext
export const EventContext = createContext();

// 2. Create EventProvider component
export const EventProvider = ({ children }) => {
  const nav = useNavigate();
  const { auth_token } = useContext(UserContext);
  const [events, setEvents] = useState([]);

  // const server_url = "http://127.0.0.1:5000";

  useEffect(() => {
    if (auth_token) {
      fetch(`${server_url}/events`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${auth_token}`
        }
      })
      .then(res => res.json())
      .then(response => setEvents(response))
      .catch(error => console.error("Error fetching events:", error));
    }
  }, [auth_token]);

  // Create event
const create_event = async (title, image, description, location, start_date, end_date, category) => {
  if (!auth_token) {
      nav("/login");
      return { success: false, error: "Unauthorized" };
  }
  try {
    const response = await fetch(`${server_url}/events`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            "Authorization": `Bearer ${auth_token}`,
        },
        body: JSON.stringify({
            title,
            image,
            description,
            location,
            start_date,
            end_date,
            category
        }),
    });

    const result = await response.json();
    if (response.ok) {
        toast.success("Event created successfully!");
        return { success: true, event_id: result.event_id };
    } else {
        console.error("Validation error:", result.error);
        toast.error(result.error || "Failed to create event.");
        return { success: false, error: result.error };
    }
} catch (error) {
    console.error("Error:", error);
    toast.error("An error occurred while creating the event.");
    return { success: false, error: "An error occurred" };
}
};



// Create tickets
const create_tickets = async (event_id, tickets) => {
  if (!auth_token) {
    nav("/login");
    return { success: false, error: "Unauthorized" };
  }

  try {
    const response = await fetch(`${server_url}/tickets`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        "Authorization": `Bearer ${auth_token}`,
      },
      body: JSON.stringify({
        event_id,
        tickets
      }),
    });

    if (!response.ok) {
      // Log response text for debugging
      const errorText = await response.text();
      console.error("Server responded with:", errorText);

      // Attempt to parse JSON response
      let result;
      try {
        result = JSON.parse(errorText);
      } catch {
        result = { error: "Unexpected server response" };
      }

      toast.error(result.error || "Failed to create tickets.");
      return { success: false, error: result.error };
    }

    const result = await response.json();
    toast.success("Tickets created successfully!");
    return { success: true };
  } catch (error) {
    console.error("Error:", error);
    toast.error("An error occurred while creating tickets.");
    return { success: false, error: "An error occurred" };
  }
};

  // update event
  const update_event  = async (event_id, title, image, description, start_date, end_date, location, category) => {
    try {
      const response = await fetch(`${server_url}/events/${event_id}`, {
      method: 'PUT',
      body: JSON.stringify({
        title,
        image,
        description,
        start_date,
        end_date,
        location,
        category
      }),
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${auth_token}`  
      },
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "An unexpected error occurred");
      }

      toast.success(data.success || "Event updated successfully");
      nav(`/event/${event_id}`);
      return data;
    } catch (error) {
      toast.error(error.message || "An unexpected error occurred");
      throw error;
    }
  };
  
  
  // book event
  const bookEvent = async (event_id, ticketSelections, paymentMethod) => {
    try {
      const response = await fetch(`${server_url}/events/${event_id}/book`, {
        method: 'POST',
        body: JSON.stringify({
          ticket_selections: ticketSelections,
          payment_method: paymentMethod,
        }),
        headers: {
          'Content-type': 'application/json',
          "Authorization": `Bearer ${auth_token}`
        },
      });
  
      const result = await response.json();
      
      if (response.ok) {
        toast.success("Event booked successfully");
        return result;
      } else {
        throw new Error(result.error || "An error occurred");
      }
    } catch (error) {
      console.error("Error booking event:", error);
      toast.error(error.message || "An error occurred while booking the event");
      throw error;
    }
  };
  

  const fetchEventById = async (id) => {
    try {
      const response = await fetch(`${server_url}/events/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${auth_token}`
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching event:", error);
      return null;
    }
  };
  
  // delete event
  const delete_event = async (event_id) => {
    try {
      const response = await fetch(`${server_url}/events/${event_id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${auth_token}`,
        },
      });

      if (response.ok) {
        toast.success('Event deleted successfully!');
      } else {
        const data = await response.json();
        toast.error(data.error || "An error occurred");
      }
  
      // if (!response.ok) {
      //   const data = await response.json();
      //   throw new Error(data.error || 'Failed to delete event');
      // }
  
      // Notify the user about successful deletion
      
      
      return await response.json(); 
    } catch (error) {
      // Notify the user about the error
      toast.error(`Error: ${error.message}`);
    }
  };


  // fetch events by user_id
  const fetchEventsByUserId = async (user_id) => {
    try {
      const response = await fetch(`${server_url}/users/${user_id}/events`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${auth_token}`
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching events by user:", error);
      return null;
    }
  };

  // fetch booked events by user_id users/<int:user_id>
  const fetchBookedEventsByUserId = async (user_id) => {
    try {
      const response = await fetch(`${server_url}/users/${user_id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${auth_token}`
        }
      });
  
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
  
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching booked events by user:", error);
      return [];
    }
  };

  // cancel event
  const cancelEvent = async (booked_event_id) => {
    try {
      const response = await fetch(`${server_url}/booked_events/${booked_event_id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${auth_token}`
        },
      });
  
      if (!response.ok) {
        const responseText = await response.text();
        console.error('Error response:', responseText);
        throw new Error('Failed to cancel event. Please try again.');
      }
  
      const result = await response.json();
      return result.success || 'Event cancelled successfully';
    } catch (error) {
      console.error('Error cancelling event:', error);
      throw new Error(error.message || 'An error occurred while cancelling the event');
    }
  };

  // create review
  const createReview = async (event_id, { comment, rating }) => {
    try {
      const response = await fetch(`${server_url}/events/${event_id}/reviews`, {
        method: 'POST',
        body: JSON.stringify({ comment, rating }),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${auth_token}`
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to create review. Please try again.');
      }

      return result.success || 'Review created successfully';
    } catch (error) {
      console.error('Error creating review:', error);
      throw new Error(error.message || 'An error occurred while creating the review');
    }
  };

  // fetch reviews for an event
  const fetchReviews = async (eventId) => {
    try {
      const response = await fetch(`${server_url}/events/${eventId}/reviews`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      if (!response.ok) {
        throw new Error('Failed to fetch reviews');
      }
      const reviews = await response.json();
      console.log("Reviews Data:", reviews); // Add this line
      return reviews;
    } catch (error) {
      console.error('Error fetching reviews:', error);
      throw error;
    }
  };
  
  // add event to wishlist
  const addEventToWishlist = async (event_id) => {
    if (!auth_token) {
      toast.error("User not authenticated");
      return;
    }
  
    try {
      const response = await fetch(`${server_url}/events/${event_id}/wishlist`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${auth_token}`
        }
      });
  
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to add event to wishlist");
      }
  
      const result = await response.json();
      toast.success(result.message || "Event added to wishlist");
    } catch (error) {
      console.error("Error adding event to wishlist:", error);
      toast.error(error.message || "Error adding event to wishlist");
    }
  };
  
// fetch wishlist and notifications
  const fetchWishlistAndNotifications = async (user_id) => {
    try {
      const response = await fetch(`${server_url}/users/${user_id}/wish_list_and_notifications`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${auth_token}`
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Wishlist and notifications data:", data); 
      return data
    } catch (error) {
      console.error("Error fetching wishlist and notifications:", error);
      return [];
    }
  };   
  
   // remove event from wishlist
   const removeEventFromWishlist = async (eventId) => {
    const response = await fetch(`${server_url}/wish_list_and_notifications/event/${eventId}`, {

        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${auth_token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Failed to remove event from wishlist");
    }

    return data;}

  // GET PAST EVENTS
  const fetchPastEvents = async () => {
    try {
        const response = await fetch(`${server_url}/events/past`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${auth_token}` },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch past events');
        }

        const data = await response.json();
        const events = data.events || []; // Handle case where `events` might not be present
        setEvents(events);
        return events;
    } catch (error) {
        console.error('Error fetching past events:', error);
        throw error;
    }
};
// fetch event by criteria
const fetchByCriteria = async (criteria) => {
  const { title, category, location, date } = criteria;

  // Construct the query parameters
  const params = new URLSearchParams();
  if (title) params.append('title', title);
  if (category) params.append('category', category);
  if (location) params.append('location', location);
  if (date) params.append('date', date);

  try {
      const response = await fetch(`${server_url}/events/search?${params.toString()}`);
      if (!response.ok) {
          throw new Error('Failed to fetch events');
      }
      const events = await response.json(); // Expecting an array of event objects
      
      // Log the fetched data to the console
      console.log('Fetched event data:', events);
      
      return events;
  } catch (error) {
      console.error('Error fetching events:', error);
      throw error;
  }
};

// Get all users for an event
const fetchBookedUsersForEvent = async (event_id) => {
  try {
    const response = await fetch(`${server_url}/event/${event_id}/booked_users`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${auth_token}`
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const users = await response.json();
    
    // Log the fetched data to the console
    console.log(`Booked users for event ${event_id}:`, users);

    return users; // returns the list of users who booked the event
  } catch (error) {
    console.error("Error fetching booked users for event:", error);
    return [];
  }
};

  // Function to book a ticket
  const bookTicket = async (eventId, ticketId, quantity) => {
    try {
      const response = await fetch(`${server_url}/book_ticket`, {
        method: 'POST',
        body: JSON.stringify({ event_id: eventId, ticket_id: ticketId, quantity }),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${auth_token}`
        },
      });
      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Failed to book ticket:", error);
      throw error;
    }
  };

  // Function to fetch booked tickets for an event
  const fetchTicketsByEventId = async (event_id) => {
    try {
      const response = await fetch(`${server_url}/events/${event_id}/booked-tickets`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${auth_token}` // Ensure auth_token is defined and valid
        }
      });
  
      if (!response.ok) {
        if (response.status === 404) {
          console.warn(`No tickets booked or resource not found for event ID: ${event_id}`);
          return null;
        } else {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
      }
  
      const data = await response.json();
      console.log("Fetched booked tickets data:", data);
  
      return data;
    } catch (error) {
      console.error("Error fetching booked tickets:", error);
      return null;
    }
  };
  
  
  

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
}

  // update
  return (
    <EventContext.Provider value={{ events, create_event,create_tickets, bookTicket,formatDate, cancelEvent, createReview, update_event, delete_event, fetchEventById, bookEvent, fetchEventsByUserId, fetchBookedEventsByUserId, fetchWishlistAndNotifications, addEventToWishlist, fetchReviews,fetchPastEvents, removeEventFromWishlist, fetchByCriteria, fetchBookedUsersForEvent, fetchTicketsByEventId }}>
      {children}
    </EventContext.Provider>
  );
};

export default EventContext;
