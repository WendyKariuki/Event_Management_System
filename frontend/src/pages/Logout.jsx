import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';

function Logout() {
  // Get logout function from UserContext
  const { logout } = useContext(UserContext);

  return (
    <div>
      <button 
        onClick={() => logout()} 
        type="button" 
        className="flex items-center text-red-500 hover:text-red-700 bg-transparent border border-red-500 hover:bg-red-500 hover:text-white font-medium rounded-lg px-4 py-2 transition-shadow duration-300 hover:shadow-lg"
      >
        Logout
      </button>
    </div>
  );
}

export default Logout;
