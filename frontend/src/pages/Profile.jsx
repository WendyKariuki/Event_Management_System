import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import UpdateProfile from './UpdateProfile';
import Logout from './Logout';
import { useUser } from '../context/UserContext';
import { EventContext } from '../context/EventContext';
import { UserContext } from '../context/UserContext';
import dp from '../assets/dp.jpg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUser, 
  faEnvelope, 
  faCalendarAlt, 
  faTicket, 
  faHeart, 
  faPen, 
  faSignOutAlt,
  faChartLine,
  faCog,
  faBell,
  faShieldAlt,
  faUserCircle,
  faCalendarCheck,
  faClock,
  faStar,
  faMapMarkerAlt,
  faPhone,
  faGlobe,
  faBriefcase
} from '@fortawesome/free-solid-svg-icons';

const Profile = () => {
  const { currentUser } = useUser();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('overview');

  const user = currentUser || {
    firstname: 'John',
    lastname: 'Doe',
    bio: 'A passionate event-goer who loves discovering new experiences, meeting amazing people, and creating unforgettable memories. Always on the lookout for the next great adventure!',
    profilePicture: dp,
    email: 'john.doe@gmail.com',
    phone: '+254 712 345 678',
    location: 'Nairobi, Kenya',
    occupation: 'Event Enthusiast',
    joinedDate: 'January 2024',
    socialLinks: {
      instagram: '@johndoe',
      twitter: '@johndoe'
    }
  };

  const stats = [
    { label: 'Events Created', value: '12', icon: faCalendarAlt, color: 'from-blue-500 to-blue-600' },
    { label: 'Tickets Booked', value: '28', icon: faTicket, color: 'from-green-500 to-green-600' },
    { label: 'Wishlisted', value: '15', icon: faHeart, color: 'from-red-500 to-red-600' },
    { label: 'Events Attended', value: '19', icon: faStar, color: 'from-purple-500 to-purple-600' },
  ];

  const upcomingEvents = [
    { id: 1, title: 'Nairobi Jazz Festival', date: 'Dec 15, 2024', location: 'Uhuru Gardens', status: 'Confirmed' },
    { id: 2, title: 'Tech Summit 2024', date: 'Jan 20, 2025', location: 'KICC', status: 'Pending' },
  ];

  const quickActions = [
    { label: 'Create Event', path: '/create-event', icon: faCalendarAlt, color: 'bg-gradient-to-r from-amber-500 to-orange-500' },
    { label: 'Browse Events', path: '/findevent', icon: faTicket, color: 'bg-gradient-to-r from-blue-500 to-cyan-500' },
    { label: 'View Wishlist', path: '/wishlist', icon: faHeart, color: 'bg-gradient-to-r from-pink-500 to-rose-500' },
    { label: 'Settings', path: '/settings', icon: faCog, color: 'bg-gradient-to-r from-gray-600 to-gray-700' },
  ];

  const navItems = [
    { id: 'overview', label: 'Overview', icon: faUserCircle, path: '/profile' },
    { id: 'my-events', label: 'My Events', icon: faCalendarAlt, path: '/my-events' },
    { id: 'booked', label: 'Booked Events', icon: faTicket, path: '/booked-events' },
    { id: 'past', label: 'Past Events', icon: faClock, path: '/past-events' },
    { id: 'wishlist', label: 'Wishlist', icon: faHeart, path: '/wishlist' },
  ];

  const handleNavClick = (item) => {
    setActiveTab(item.id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-amber-50/30">
      {/* Hero Section with Cover Photo */}
      <div className="relative h-64 md:h-80 lg:h-96 bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1600&auto=format')] bg-cover bg-center mix-blend-overlay opacity-20"></div>
        
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-end pb-8">
          <div className="text-white">
            <h1 className="text-3xl md:text-4xl font-black">My Profile</h1>
            <p className="text-white/80 mt-1">Manage your account and events</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-20 pb-12">
        {/* Main Profile Card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          {/* Profile Header */}
          <div className="relative px-6 pt-20 pb-8 md:px-8 lg:px-10">
            {/* Profile Picture */}
            <div className="absolute -top-16 left-6 md:left-8 lg:left-10">
              <div className="relative">
                <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 p-1 shadow-xl">
                  <img 
                    src={user.profilePicture || dp} 
                    alt="Profile" 
                    className="w-full h-full rounded-2xl object-cover border-4 border-white"
                  />
                </div>
                <button className="absolute bottom-1 right-1 bg-white rounded-full p-1.5 shadow-md hover:shadow-lg transition">
                  <FontAwesomeIcon icon={faPen} className="w-3 h-3 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3">
              <UpdateProfile />
              <Logout />
            </div>

            {/* User Info */}
            <div className="mt-12 md:mt-8">
              <h2 className="text-2xl md:text-3xl font-black text-gray-900">
                {user.firstname} {user.lastname}
              </h2>
              <div className="flex flex-wrap gap-4 mt-2 text-gray-500 text-sm">
                <span className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faEnvelope} className="w-3.5 h-3.5" />
                  {user.email}
                </span>
                {user.phone && (
                  <span className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faPhone} className="w-3.5 h-3.5" />
                    {user.phone}
                  </span>
                )}
                {user.location && (
                  <span className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="w-3.5 h-3.5" />
                    {user.location}
                  </span>
                )}
              </div>
            </div>

            {/* Bio */}
            <div className="mt-4 max-w-2xl">
              <p className="text-gray-600 leading-relaxed">
                {user.bio}
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6 py-6 bg-gradient-to-r from-amber-50/50 to-orange-50/50 border-y border-gray-100">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-r ${stat.color} text-white shadow-md mb-2`}>
                  <FontAwesomeIcon icon={stat.icon} className="w-4 h-4" />
                </div>
                <p className="text-2xl font-black text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Navigation Tabs - Modern Design */}
          <div className="px-6 pt-6 border-b border-gray-100">
            <div className="flex flex-wrap gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => handleNavClick(item)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <FontAwesomeIcon icon={item.icon} className="w-4 h-4" />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="p-6 md:p-8">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Quick Actions */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <div className="w-1 h-6 bg-gradient-to-b from-amber-500 to-orange-500 rounded-full"></div>
                    Quick Actions
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {quickActions.map((action, index) => (
                      <Link
                        key={index}
                        to={action.path}
                        className={`${action.color} p-4 rounded-xl text-white text-center transition-all hover:scale-105 hover:shadow-lg`}
                      >
                        <FontAwesomeIcon icon={action.icon} className="w-6 h-6 mb-2" />
                        <p className="text-xs font-semibold">{action.label}</p>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Upcoming Events Preview */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                      <div className="w-1 h-6 bg-gradient-to-b from-amber-500 to-orange-500 rounded-full"></div>
                      Upcoming Events
                    </h3>
                    <Link to="/booked-events" className="text-sm text-amber-600 hover:text-amber-700 font-medium">
                      View All →
                    </Link>
                  </div>
                  <div className="space-y-3">
                    {upcomingEvents.map((event) => (
                      <div key={event.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-md transition">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center text-white font-bold">
                            {event.date.slice(0, 3)}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{event.title}</p>
                            <p className="text-xs text-gray-500">{event.location}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-700">{event.date}</p>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            event.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {event.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Account Settings Links */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <div className="w-1 h-6 bg-gradient-to-b from-amber-500 to-orange-500 rounded-full"></div>
                    Account Settings
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:border-amber-200 hover:bg-amber-50/30 transition group">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-amber-100 transition">
                        <FontAwesomeIcon icon={faBell} className="w-4 h-4 text-gray-600 group-hover:text-amber-600" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-gray-800 text-sm">Notifications</p>
                        <p className="text-xs text-gray-500">Manage your email preferences</p>
                      </div>
                    </button>
                    <button className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:border-amber-200 hover:bg-amber-50/30 transition group">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-amber-100 transition">
                        <FontAwesomeIcon icon={faShieldAlt} className="w-4 h-4 text-gray-600 group-hover:text-amber-600" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-gray-800 text-sm">Privacy & Security</p>
                        <p className="text-xs text-gray-500">Manage your account security</p>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;