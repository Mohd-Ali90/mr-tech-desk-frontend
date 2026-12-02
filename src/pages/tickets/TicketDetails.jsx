import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router'
import { getTicketById, deleteTicketById, createReply, deleteReply } from '../../services/ticketService'
import { useAuth } from '../../context/AuthContext'

function TicketDetails() {
  const [ticket, setTicket] = useState(null)
  const [replies, setReplies] = useState([])
  const [formData, setFormData] = useState({ text: '' })
  const navigate = useNavigate()
  const { user } = useAuth()
  const { ticketId } = useParams()

  async function loadTicket() {
    const response = await getTicketById(ticketId)
    setTicket(response.ticket)
    setReplies(response.replies)
  }

  useEffect(() => {
    loadTicket()
  }, [ticketId]) // Fixed: Changed from [replies] to [ticketId]

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    await createReply(ticketId, formData)
    loadTicket()
    setFormData({ text: '' })
  }

  async function handleDeleteTicket() {
    await deleteTicketById(ticketId)
    navigate('/tickets/mytickets') // Added: Redirects user after deletion
  }

  async function handleDeleteReply(replyId) {
    await deleteReply(ticketId, replyId)
    loadTicket() // Added: Refreshes the list after deleting a reply
  }

  return (
    <div>
      <h1>Ticket Details</h1>
      {ticket ? (
        <>
          <h2>{ticket.title}</h2>
          <b>By: {ticket.author.username}</b>
          {user?.role === "tech" && <Link to={`/admin/${ticket.author._id}`}>Customer Contact Details</Link>}
          <p>{ticket.description}</p>
          <a href={ticket.supportingLink} target="_blank" rel="noopener noreferrer">
            link
          </a>
          <p>Severity : {ticket.severity}</p>
          <p>Approval: {ticket.isApproved}</p>
          <p>Status: {ticket.status}</p>
          <p>Created At: {ticket.createdAt}</p>
          {user._id === ticket.author._id || user.role==="tech" ? (
            <>
              <button onClick={handleDeleteTicket}>Delete Ticket</button>
            </>
          ) : null}

          {user?.role === "tech" && <Link to={`/tickets/${ticketId}/edit`}>Edit Ticket</Link>}

          <h2>Replies</h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="text">Text:</label>
            <input
              type="text"
              id="text"
              name="text"
              value={formData.text}
              onChange={handleChange}
            />
            <button>Create Reply</button>
          </form>

          {replies.map((oneReply) => (
            <div key={oneReply._id}>
              <p>{oneReply.text}</p>
              <p>By: {oneReply.author.username}</p>
              <button type="button" onClick={() => handleDeleteReply(oneReply._id)}>
                Delete Reply
              </button>
            </div>
          ))}
        </>
      ) : null}
    </div>
  )
}

export default TicketDetails
