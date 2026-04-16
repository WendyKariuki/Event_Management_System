import React from "react";

/**
 * BasicInfo component for entering basic event information.
 * 
 * @param {Object} props
 * @param {Object} props.event - The event data.
 * @param {Function} props.setEvent - Function to update event data.
 * @param {Function} props.setEventTitle - Function to set event title.
 * @returns {React.FC}
 */
const BasicInfo = ({ event, setEvent, setEventTitle }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEvent((prevEvent) => ({
      ...prevEvent,
      basic_info: {
        ...prevEvent.basic_info,
        [name]: value,
      },
    }));
    if (name === "title") setEventTitle(value);
  };

  return (
    <div>
      <h3>Basic Information</h3>
      <form>
        <div>
          <label>Title:</label>
          <input
            type="text"
            name="title"
            value={event.basic_info.title}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Organizer:</label>
          <input
            type="text"
            name="organizer"
            value={event.basic_info.organizer}
            onChange={handleChange}
          />
        </div>
        {/* Add other basic info fields here */}
      </form>
    </div>
  );
};

export default BasicInfo;
