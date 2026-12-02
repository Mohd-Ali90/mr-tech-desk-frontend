import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import SignupPage from "./pages/auth/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import CreateTicket from "./pages/tickets/CreateTicket";
import AllTickets from "./pages/tickets/AllTickets";
import TicketDetails from "./pages/tickets/TicketDetails";
import EditTicket from "./pages/tickets/EditTicket";
import MyTickets from "./pages/tickets/MyTickets";
import AllUsers from "./pages/adminDashboard/AllUsers";
import CreateUser from "./pages/adminDashboard/CreateUser";
import EditUser from "./pages/adminDashboard/EditUser";
import UserDetails from "./pages/adminDashboard/UserDetails";
import UnAuthorizedPage from "./pages/UnAuthorizedPage";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/tickets/create" element={<ProtectedRoute><CreateTicket /></ProtectedRoute>} />
        <Route path='/tickets' element={<AllTickets />}></Route>
        <Route path="/tickets/:ticketId" element={<ProtectedRoute><TicketDetails /></ProtectedRoute>} />
        <Route path="/tickets/:ticketId/edit" element={<ProtectedRoute><EditTicket /></ProtectedRoute>} />
        <Route path="/tickets/mytickets" element={<ProtectedRoute><MyTickets /></ProtectedRoute>} />

        <Route path="/admin/allUsers" element={<ProtectedRoute><AllUsers></AllUsers></ProtectedRoute>}></Route>
        <Route path="/admin/newUser" element={<ProtectedRoute><CreateUser></CreateUser></ProtectedRoute>}></Route>
        <Route path="/admin/:userId" element={<ProtectedRoute><UserDetails></UserDetails></ProtectedRoute>}></Route>
        <Route path="/admin/:userId/edit" element={<ProtectedRoute><EditUser></EditUser></ProtectedRoute>}></Route>

        <Route path="/*" element={<UnAuthorizedPage></UnAuthorizedPage>}></Route>
      </Routes>
    </div>
  );
}

export default App;
