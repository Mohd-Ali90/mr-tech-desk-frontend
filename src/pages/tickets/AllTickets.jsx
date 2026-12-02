import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getAllTickets } from '../../services/ticketService'

function AllTickets() {

  const [tickets, setTickets] = useState([])

  async function loadTickets() {
    const response = await getAllTickets()
    setTickets(response)
  }

  useEffect(() => {
    loadTickets()
  }, [])

  return (
    <>
      <div className="ticket-list-container">
        <title>All Tickets</title>

        <h1>Ticket List</h1>
        <p className="ticket-list-subtitle">Browse and manage submitted support tickets.</p>

        <div className="tickets-grid">
          {tickets.map((oneTicket) =>
            <div className="ticket-card" key={oneTicket._id}>

              <h2>{oneTicket.title}</h2>

              <p>Submitted by: <strong>{oneTicket.author.username}</strong></p>

              <Link to={`/tickets/${oneTicket._id}`}>
                View Ticket Details →
              </Link>

            </div>
          )}
        </div>

      </div>
    </>
  )
}

export default AllTickets