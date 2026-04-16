import { createContext, useEffect, useState, useContext } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {server_url} from '../../config.json';


export const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(null);
  const [auth_token, setAuth_token] = useState(() => localStorage.getItem("access_token") || null);

  // const server_url = "http://127.0.0.1:5000";

  // REGISTER USER
  const register_user = async (firstname, lastname, email, password) => {
    try {
      const response = await fetch(`${server_url}/register`, {
        method: 'POST',
        body: JSON.stringify({ firstname, lastname, email, password }),
        headers: { 'Content-Type': 'application/json' },
      });
      const res = await response.json();
      if (res.success) {
        toast.success(res.success);
        navigate("/login");
      } else {
        toast.error(res.error || "An error occurred");
      }
    } catch (error) {
      toast.error("An error occurred");
    }
  };

  // LOGIN USER
  const login_user = async (email, password) => {
    try {
      const response = await fetch(`${server_url}/login`, {
        method: 'POST',
        body: JSON.stringify({ email, password }),
        headers: { 'Content-Type': 'application/json' },
      });
      const res = await response.json();
      if (res.access_token) {
        setAuth_token(res.access_token);
        localStorage.setItem("access_token", res.access_token);
        toast.success("Logged in Successfully!");
        navigate("/findevent");
      } else {
        toast.error(res.error || "An error occurred");
      }
    } catch (error) {
      toast.error("An error occurred");
    }
  };

  // UPDATE USER
  const update_user = async (user_id, firstname, lastname, email, password) => {
    try {
      const response = await fetch(`${server_url}/users/${user_id}`, {
        method: 'PUT',
        body: JSON.stringify({ firstname, lastname, email, password}),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${auth_token}`
        },
      });
      const res = await response.json();
      if (res.success) {
        toast.success(res.success);
      } else {
        toast.error(res.error || "An error occurred");
      }
    } catch (error) {
      toast.error("An error occurred");
    }
  };

  
// 
// logout
  const logout = async () => {
    try {
      const response = await fetch(`${server_url}/logout`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${auth_token}`
        },
      });
      
      const res = await response.json();
      
      if (response.ok && res.success) {
        localStorage.removeItem("access_token");
        setCurrentUser(null);
        setAuth_token(null);
        toast.success(res.success);
        navigate("/");
      } else {
        toast.error(res.error || "An error occurred");
      }
    } catch (error) {
      toast.error("An error occurred");
    }
  };

    // FORGOT PASSWORD
  const forgotPassword = async (email) => {
      try {
          const response = await fetch(`${server_url}/request-reset-password`, {
              method: 'POST',
              body: JSON.stringify({ email }),
              headers: { 'Content-Type': 'application/json' },
          });
          const res = await response.json();
          if (response.ok) {
              toast.success(res.message || "If the account exists, a reset link has been sent.");
              navigate("/login");
          } else {
              toast.error(res.error || "An error occurred");
          }
      } catch (error) {
          toast.error("An error occurred");
      }
  };

  // RESET PASSWORD
const resetPassword = async (token, new_password) => {
  try {
    const response = await fetch(`${server_url}/reset_password/${token}`, {
      method: 'POST' ,
      body: JSON.stringify({ new_password: new_password }),
      headers: { 'Content-Type': 'application/json' },
    });
    const res = await response.json();

    if (!response.ok) {
      throw new Error(res.error || res.message || "An error occurred");
    }

    toast.success(res.message || "Password reset successfully");
    navigate("/login");
    return res;
  } catch (error) {
    toast.error(error.message || "An error occurred");
    throw error;
  }
};


  useEffect(() => {
    if (auth_token) {
      const fetchCurrentUser = async () => {
        try {
          const response = await fetch(`${server_url}/current_user`, {
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${auth_token}`
            }
          });
          const data = await response.json();
          if (data.email) {
            setCurrentUser(data);
          } else {
            localStorage.removeItem("access_token");
            setCurrentUser(null);
            setAuth_token(null);
            navigate("/login");
          }
        } catch (error) {
          localStorage.removeItem("access_token");
          setCurrentUser(null);
          setAuth_token(null);
          navigate("/login");
        }
      };

      fetchCurrentUser();
    }
  }, [auth_token, navigate]);

  const contextData = {
    auth_token,
    currentUser,
    setCurrentUser,
    register_user,
    login_user,
    update_user,
    forgotPassword,
    resetPassword, 
    logout
  };

  return (
    <UserContext.Provider value={contextData}>
      {children}
    </UserContext.Provider>
  );
};
