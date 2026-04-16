import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Homepage from './pages/Homepage';
import Layout from './Layout';
import LoginForm from './pages/LoginForm';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
// import Event from './pages/Event';
// import EventDetail from './pages/EventDetail';
import FindEvent from './pages/FindEvent';
import FindEventDetail from './pages/FindEventDetail';
import CreateEvent from './pages/CreateEvent';
import Attendees from './pages/Attendees';

// import BookEvent from './pages/BookEvent';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ResetPassword from './pages/ResetPassword';

// contexts
import { UserProvider } from './context/UserContext'
import { EventProvider } from './context/EventContext'

import MyEvents from './pages/MyEvents';
import BookedEvents from './pages/BookedEvents';
import WishList from './pages/WishList';
import EventReview from './pages/EventReview';
import PastEvents from './pages/PastEvents';
// import TicketList from './pages/Tickets';
import Tickets from './pages/Tickets';
import EventDetail from './pages/EventDetail';
import TicketView from './pages/TicketView';

function App() {
  return (
    <BrowserRouter>
    <UserProvider>
      <EventProvider>
      <Routes>
        {/* Main routes with Layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Homepage />} />
          <Route path="profile" element={<Profile />} />
          <Route path="my-events" element={<MyEvents />} />
          <Route path="booked-events" element={<BookedEvents />} />
          <Route path="past-events" element={<PastEvents />} />
          <Route path="wishlist" element={<WishList />} />
          <Route path="event/:eventId" element={<EventDetail />} />
          <Route path="findevent" element={<FindEvent />} />
          <Route path="event/:eventId/tickets" element={<Tickets />} />
          <Route path="findevent/:id" element={<FindEventDetail />} />
          <Route path="createevent" element={<CreateEvent />} />
          <Route path="attendees/:eventId" element={<Attendees />} />
          <Route path="ticketview/:eventId" element={<TicketView />} />
          <Route path="login" element={<LoginForm />} />
          <Route path="signup" element={<Signup />} />
          <Route path="/events/:event_id/review" element={<EventReview/>} />
          <Route path="reset_password/:token" element={<ResetPassword />} />
          {/* <Route path="bookevent/:id" element={<BookEvent />} /> */}
        </Route>

          {/* <Route path="somepage" element={<SomePage />} /> */}
      
      </Routes>
      <ToastContainer />
      </EventProvider>
    </UserProvider>

    </BrowserRouter>
  );
}

export default App;
