import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { UserContext } from '../context/UserContext'

const LoginForm = () => {
  const server_url = 'http://localhost:5000'; 


  const {login_user} = useContext(UserContext)

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState("");
  const [forgotPasswordSuccess, setForgotPasswordSuccess] = useState(false);
  const [forgotPasswordError, setForgotPasswordError] = useState(null);

  

  function handleSubmit(e) {
    e.preventDefault();
    login_user(email, password)


    setEmail("")
    setPassword("")
  }

  function handleForgotPasswordClick() {
    setShowForgotPassword(true);
  }

  function handleForgotPasswordSubmit(e) {
    e.preventDefault();
  
    fetch(`${server_url}/request-reset-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email: forgotPasswordEmail }),
    })
    .then(response => {
      if (response.ok) {
        return response.json(); 
      } else {
        return response.text().then(text => {
          try {
            const data = JSON.parse(text);
            throw new Error(data.error || 'Failed to send reset email');
          } catch {
            throw new Error('Failed to send reset email');
          }
        });
      }
    })
    .then(data => {
      // Handle the success response here
      setForgotPasswordSuccess(true);
      console.log(data);
      
    })
    .catch(error => {
      console.error(error);
      setForgotPasswordError(error.message);
    })
    .finally(() => {
      setShowForgotPassword(false);
      setForgotPasswordEmail("");
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center w-full bg-gray-50">
      <div className="bg-white shadow-md rounded-lg px-8 py-6 max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4 text-gray-900">Welcome Back!</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="shadow-sm rounded-md w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="your@email.com"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="shadow-sm rounded-md w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter your password"
              required
            />
            <a
              href="#"
              onClick={handleForgotPasswordClick}
              className="text-xs text-gray-600 hover:text-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Forgot Password?
            </a>
          </div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="remember"
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 focus:outline-none"
              />
              <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                Remember me
              </label>
            </div>
            <Link
              to="/signup"
              className="text-xs text-indigo-500 hover:text-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Create Account
            </Link>
          </div>
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Login
          </button>
        </form>

        {/* Forgot Password Popup */}
        {showForgotPassword && (
          <div className="mt-4">
            <form onSubmit={handleForgotPasswordSubmit}>
              <label htmlFor="forgotPasswordEmail" className="block text-sm font-medium text-gray-700 mb-2">
                Enter your email to reset password
              </label>
              <input
                type="email"
                id="forgotPasswordEmail"
                value={forgotPasswordEmail}
                onChange={(e) => setForgotPasswordEmail(e.target.value)}
                className="shadow-sm rounded-md w-full px-3 py-2 border border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="your@email.com"
                required
              />
              <div className="flex justify-between mt-4">
                <button
                  type="submit"
                  className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Send Reset Email
                </button>
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(false)}
                  className="ml-2 w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Forgot Password Success/Error Message */}
        {forgotPasswordSuccess && (
          <p className="text-green-600 mt-2">Password reset email sent successfully!</p>
        )}
        {forgotPasswordError && (
          <p className="text-red-600 mt-2">{forgotPasswordError}</p>
        )}

      </div>
    </div>
  );
};

export default LoginForm;
