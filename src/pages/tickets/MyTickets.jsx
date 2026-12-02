import React from 'react'
import { useState, useEffect } from 'react'
import { getMyTickets } from '../../services/ticketService'
import { Link } from 'react-router'

function MyTickets() {

  const [tickets, setTickets] = useState([])

  async function loadTickets() {
    const response = await getMyTickets()
    setTickets(response)
  }

  useEffect(() => { loadTickets() }, [])

  return (
    <div className="my-tickets-container">
      <title>My Tickets</title>
      <h1>My Tickets</h1>

      {tickets.map((oneTicket) =>
        <div className="my-ticket-card" key={oneTicket._id}>
          <h2>{oneTicket.title}</h2>
          <Link to={`/tickets/${oneTicket._id}`}>View Ticket Details →</Link>
        </div>
      )}
    </div>
  )
}

export default MyTickets