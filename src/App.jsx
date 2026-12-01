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
function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/tickets/create" element={<ProtectedRoute><CreateTicket/></ProtectedRoute>} />
        <Route path='/tickets' element={<AllTickets/>}></Route>
        <Route path="/tickets/:ticketId" element={<ProtectedRoute><TicketDetails/></ProtectedRoute>} />
        <Route path="/tickets/:ticketId/edit" element={<ProtectedRoute><EditTicket/></ProtectedRoute>} />
        <Route path="/tickets/mytickets" element={<ProtectedRoute><MyTickets/></ProtectedRoute>} />
      </Routes>
    </div>
  );
}

export default App;
