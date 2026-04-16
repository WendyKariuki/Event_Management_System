import React, { useState, useContext } from 'react';
import { EventContext } from '../context/EventContext';
import { UserContext } from '../context/UserContext';
import { toast } from 'react-toastify';

function UpdateEvent({ isOpen, onClose, event }) {
  const { update_event } = useContext(EventContext);
  const { currentUser } = useContext(UserContext);

  const [title, setTitle] = useState(event?.title || '');
  const [image, setImage] = useState(event?.image || '');
  const [description, setDescription] = useState(event?.description || '');
  const [start_date, setStartDate] = useState(event?.start_date || '');
  const [end_date, setEndDate] = useState(event?.end_date || '');
  const [location, setLocation] = useState(event?.location || '');
  const [category, setCategory] = useState(event?.category || '');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (currentUser && event) {
      update_event(event.id, title, image, description, start_date, end_date, location, category);
      onClose();
    }
  };

  return (
    isOpen ? (
      <div
        tabIndex="-1"
        aria-hidden="true"
        className="fixed inset-0 z-50 flex justify-center items-center w-full h-full bg-black bg-opacity-50"
      >
        <div className="relative p-4 w-full max-w-md">
          <div className="relative bg-white rounded-lg shadow">
            <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Update your Event
              </h3>
              <button
                type="button"
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center"
                onClick={onClose}
              >
                <svg
                  className="w-3 h-3"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 14"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                  />
                </svg>
                <span className="sr-only">Close modal</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-4 md:p-5">
              <div className="grid gap-4 mb-4 grid-cols-2">
                <div className="col-span-2">
                  <label
                    htmlFor="title"
                    className="block mb-2 text-sm font-medium text-gray-900"
                  >
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                    required
                  />
                </div>

                <div className="col-span-2">
                  <label
                    htmlFor="image"
                    className="block mb-2 text-sm font-medium text-gray-900"
                  >
                    Image URL
                  </label>
                  <input
                    type="url"
                    name="image"
                    id="image"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                    required
                  />
                </div>

                <div className="col-span-2">
                  <label
                    htmlFor="description"
                    className="block mb-2 text-sm font-medium text-gray-900"
                  >
                    Description
                  </label>
                  <textarea
                    name="description"
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                    required
                  />
                </div>

                <div className="col-span-2">
                  <label
                    htmlFor="start_date"
                    className="block mb-2 text-sm font-medium text-gray-900"
                  >
                    Start Date
                  </label>
                  <input
                    type="date"
                    name="start_date"
                    id="start_date"
                    value={start_date}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                    required
                  />
                </div>

                <div className="col-span-2">
                  <label
                    htmlFor="end_date"
                    className="block mb-2 text-sm font-medium text-gray-900"
                  >
                    End Date
                  </label>
                  <input
                    type="date"
                    name="end_date"
                    id="end_date"
                    value={end_date}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                    required
                  />
                </div>

                <div className="col-span-2">
                  <label
                    htmlFor="location"
                    className="block mb-2 text-sm font-medium text-gray-900"
                  >
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                    required
                  />
                </div>

                <div className="col-span-2">
                  <label
                    htmlFor="category"
                    className="block mb-2 text-sm font-medium text-gray-900"
                  >
                    Category
                  </label>
                  <input
                    type="text"
                    name="category"
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="text-white inline-flex items-center bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
              >
                <svg
                  className="me-1 -ms-1 w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                    clipRule="evenodd"
                  ></path>
                </svg>
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    ) : null
  );
}

export default UpdateEvent;



// import React, { useState, useContext, useEffect } from 'react';
// import { EventContext } from '../context/EventContext';
// import { UserContext } from '../context/UserContext';
// import { toast } from 'react-toastify'; // Ensure you have this for notifications

// function UpdateEvent({ isOpen, onClose, event }) {
//   const { update_event } = useContext(EventContext);
//   // const { update_tickets } = useContext(EventContext);
//   const { currentUser } = useContext(UserContext);

//   const [title, setTitle] = useState('');
//   const [image, setImage] = useState('');
//   const [description, setDescription] = useState('');
//   const [start_date, setStartDate] = useState('');
//   const [end_date, setEndDate] = useState('');
//   const [location, setLocation] = useState('');
//   const [category, setCategory] = useState('');
//   // const [ticketTypes, setTicketTypes] = useState([]);

//   useEffect(() => {
//     if (event) {
//       setTitle(event.title || '');
//       setImage(event.image || '');
//       setDescription(event.description || '');
//       setStartDate(event.start_date || '');
//       setEndDate(event.end_date || '');
//       setLocation(event.location || '');
//       setCategory(event.category || '');
//       // setTicketTypes(event.tickets || [{ id: 1, ticket_type: '', ticket_price: '' }]);
//     }
//   }, [event]);

//   // const handleTicketTypeChange = (id, field, value) => {
//   //   const newTicketTypes = ticketTypes.map(ticketType =>
//   //     ticketType.id === id ? { ...ticketType, [field]: value } : ticketType
//   //   );
//   //   setTicketTypes(newTicketTypes);
//   // };

//   // const handleAddTicketType = () => {
//   //   const newId = ticketTypes.length ? Math.max(...ticketTypes.map(t => t.id)) + 1 : 1;
//   //   setTicketTypes([...ticketTypes, { id: newId, ticket_type: '', ticket_price: '' }]);
//   // };

//   // const handleRemoveTicketType = (id) => {
//   //   const newTicketTypes = ticketTypes.filter(ticketType => ticketType.id !== id);
//   //   setTicketTypes(newTicketTypes);
//   // };

//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();

//   //   if (currentUser && event) {
//   //     const updatedEvent = {
//   //       id: event.id,
//   //       title,
//   //       image,
//   //       description,
//   //       start_date,
//   //       end_date,
//   //       location,
//   //       category
//   //     };

//   //     try {
//   //       // Update the event details
//   //       const eventResult = await update_event(updatedEvent);
//   //       if (eventResult.success) {
//   //         // Update the tickets
//   //         const ticketResult = await update_tickets(event.id, ticketTypes);
//   //         if (ticketResult.success) {
//   //           toast.success("Event and tickets updated successfully!");
//   //           onClose();
//   //         } else {
//   //           toast.error(ticketResult.error || "Failed to update tickets.");
//   //         }
//   //       } else {
//   //         toast.error(eventResult.error || "Failed to update event.");
//   //       }
//   //     } catch (error) {
//   //       toast.error("An error occurred while updating.");
//   //     }
//   //   }
//   // };

//   return (
//     isOpen ? (
//       <div
//         tabIndex="-1"
//         aria-hidden="true"
//         className="fixed inset-0 z-50 flex justify-center items-center w-full h-full bg-black bg-opacity-50"
//       >
//         <div className="relative p-4 w-full max-w-md">
//           <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
//             <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600">
//               <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
//                 Update your Event
//               </h3>
//               <button
//                 type="button"
//                 className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
//                 onClick={onClose}
//               >
//                 <svg
//                   className="w-3 h-3"
//                   aria-hidden="true"
//                   xmlns="http://www.w3.org/2000/svg"
//                   fill="none"
//                   viewBox="0 0 14 14"
//                 >
//                   <path
//                     stroke="currentColor"
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
//                   />
//                 </svg>
//                 <span className="sr-only">Close modal</span>
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="p-4 md:p-5">
//               <div className="grid gap-4 mb-4 grid-cols-2">
//                 <div className="col-span-2 sm:col-span-1">
//                   <label htmlFor="title" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
//                     Title
//                   </label>
//                   <input
//                     type="text"
//                     name="title"
//                     id="title"
//                     value={title}
//                     onChange={(e) => setTitle(e.target.value)}
//                     className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
//                     required
//                   />
//                 </div>

//                 <div className="col-span-2">
//                   <label htmlFor="image" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
//                     Image URL
//                   </label>
//                   <input
//                     type="url"
//                     name="image"
//                     id="image"
//                     value={image}
//                     onChange={(e) => setImage(e.target.value)}
//                     className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
//                     required
//                   />
//                 </div>
//                 <div className="col-span-2">
//                   <label htmlFor="description" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
//                     Description
//                   </label>
//                   <textarea
//                     name="description"
//                     id="description"
//                     value={description}
//                     onChange={(e) => setDescription(e.target.value)}
//                     className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
//                     required
//                   />
//                 </div>
//                 <div className="col-span-2">
//                   <label htmlFor="start_date" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
//                     Start Date
//                   </label>
//                   <input
//                     type="date"
//                     name="start_date"
//                     id="start_date"
//                     value={start_date}
//                     onChange={(e) => setStartDate(e.target.value)}
//                     className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
//                     required
//                   />
//                 </div>
//                 <div className="col-span-2">
//                   <label htmlFor="end_date" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
//                     End Date
//                   </label>
//                   <input
//                     type="date"
//                     name="end_date"
//                     id="end_date"
//                     value={end_date}
//                     onChange={(e) => setEndDate(e.target.value)}
//                     className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
//                     required
//                   />
//                 </div>
//                 <div className="col-span-2">
//                   <label htmlFor="location" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
//                     Location
//                   </label>
//                   <input
//                     type="text"
//                     name="location"
//                     id="location"
//                     value={location}
//                     onChange={(e) => setLocation(e.target.value)}
//                     className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
//                     required
//                   />
//                 </div>
//                 <div className="col-span-2">
//                   <label htmlFor="category" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
//                     Category
//                   </label>
//                   <input
//                     type="text"
//                     name="category"
//                     id="category"
//                     value={category}
//                     onChange={(e) => setCategory(e.target.value)}
//                     className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
//                     required
//                   />
//                 </div>

//                 {/* Ticket Types
//                 {ticketTypes.map((ticketType, index) => (
//                     <div key={ticketType.id} className="space-y-2">
//                         <div>
//                             <label htmlFor={`ticket_type_${index}`} className="block text-sm font-medium text-gray-900 mb-2">
//                                 Ticket Type
//                             </label>
//                             <input
//                                 type="text"
//                                 id={`ticket_type_${index}`}
//                                 name={`ticket_type_${index}`}
//                                 value={ticketType.ticket_type}
//                                 onChange={(e) => handleTicketTypeChange(ticketType.id, 'ticket_type', e.target.value)}
//                                 className="block w-full border-2 border-gray-400 rounded-lg p-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                                 placeholder="VIP, Regular, etc."
//                                 required
//                             />
//                         </div>

//                         <div>
//                             <label htmlFor={`price_${index}`} className="block text-sm font-medium text-gray-900 mb-2">
//                                 Price
//                             </label>
//                             <input
//                                 type="number"
//                                 id={`price_${index}`}
//                                 name={`price_${index}`}
//                                 value={ticketType.ticket_price}
//                                 onChange={(e) => handleTicketTypeChange(ticketType.id, 'ticket_price', e.target.value)}
//                                 className="block w-full border-2 border-gray-400 rounded-lg p-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
//                                 placeholder="e.g., 900"
//                                 step="0.01"
//                                 min="0"
//                                 required
//                             />
//                         </div>

//                         {ticketTypes.length > 1 && (
//                             <button
//                                 type="button"
//                                 onClick={() => handleRemoveTicketType(ticketType.id)}
//                                 className="text-red-600 hover:text-red-800"
//                             >
//                                 Remove
//                             </button>
//                         )}
//                     </div>
//                 ))}

//                 <button
//                     type="button"
//                     onClick={handleAddTicketType}
//                     className="text-blue-600 hover:text-blue-800"
//                 >
//                     Add Ticket Type
//                 </button> */}
//               </div>
//               <button
//                 type="submit"
//                 className="text-white inline-flex items-center bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
//               >
//                 <svg
//                   className="me-1 -ms-1 w-5 h-5"
//                   fill="currentColor"
//                   viewBox="0 0 20 20"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <path
//                     fillRule="evenodd"
//                     d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
//                     clipRule="evenodd"
//                   ></path>
//                 </svg>
//                 Submit
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     ) : null
//   );
// }

// export default UpdateEvent;



// // https://meet.google.com/ukw-tufn-qjx
