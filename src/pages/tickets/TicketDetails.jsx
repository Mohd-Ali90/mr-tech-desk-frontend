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
    <div className="ticket-details-container">
      <title>Ticket Details</title>
      <h1>Ticket Details</h1>

      {ticket ? (
        <>
          <div className="ticket-details-card">
            <h2>{ticket.title}</h2>

            <b>By: {ticket.author.username}</b>

            {user?.role === "tech" && (
              <Link to={`/admin/${ticket.author._id}`} className="customer-contact-link">
                Customer Contact Details
              </Link>
            )}

            <p className="ticket-description">{ticket.description}</p>

            <a href={ticket.supportingLink} target="_blank" rel="noopener noreferrer">
              View Supporting Link
            </a>

            <div className="ticket-information">
              <p>Severity: <strong>{ticket.severity}</strong></p>
              <p>Approval: <strong>{ticket.isApproved ? "Pending" : "Approved"}</strong></p>
              <p>Status: <strong>{ticket.status}</strong></p>
              <p>Created At: <strong>{ticket.createdAt}</strong></p>
            </div>

            {user._id === ticket.author._id || user.role === "tech" ? (
              <button className="delete-ticket-btn" onClick={handleDeleteTicket}>
                Delete Ticket
              </button>
            ) : null}

            {user?.role === "tech" && (
              <Link className="edit-ticket-link" to={`/tickets/${ticketId}/edit`}>
                Edit Ticket
              </Link>
            )}
          </div>

          <div className="replies-section">
            <h2>Replies</h2>

            <form className="reply-form" onSubmit={handleSubmit}>
              <label htmlFor="text">Write a Reply:</label>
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
              <div className="reply-card" key={oneReply._id}>
                <p>{oneReply.text}</p>
                <p>By: {oneReply.author.username}</p>
                <button type="button" onClick={() => handleDeleteReply(oneReply._id)}>
                  Delete Reply
                </button>
              </div>
            ))}
          </div>
        </>
      ) : null}
    </div>
  )
}

export default TicketDetails
