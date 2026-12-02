import { useAuth } from "../context/AuthContext"
import { Link } from "react-router"

function Dashboard({ }) {
  const { user } = useAuth()
  return (
    <div>
      <title>Dashboard</title>
      <div className="dashboard-container">

        <div className="dashboard-header">
          <h1>Welcome, {user.username} </h1>
          <p>Welcome to Mr. Tech IT Help Desk. How can we help you today?</p>
        </div>

        <div className="dashboard-cards">

          <div className="dashboard-card">
            <h2>🎫 Create a Ticket</h2>
            <p>Experiencing a technical issue? Submit a new ticket and let our technicians assist you.</p>
            <Link to="/tickets/create">Create Ticket →</Link>
          </div>

          <div className="dashboard-card">
            <h2>📋 My Tickets</h2>
            <p>Track your submitted tickets and check their current status.</p>
            <Link to="/tickets/mytickets">View My Tickets →</Link>
          </div>

          <div className="dashboard-card">
            <h2>💻 Technical Support</h2>
            <p>Our technicians are here to help you resolve your technical issues.</p>
          </div>

        </div>

        <div className="dashboard-info">
          <h2>Need Assistance?</h2>
          <p>
            When submitting a ticket, provide a clear title and detailed
            description of your issue. Include the affected device and
            any relevant supporting information.
          </p>
          <p>
            Our technicians will review your request and get back to you
            within 24–48 hours.
          </p>
        </div>

      </div>
    </div>


  )
}

export default Dashboard