import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'
import { getTicketById, updateTicketById } from '../../services/ticketService'

function EditTicket() {

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    affectedDevice: "",
    supportingLink: "",
    severity: "",
    isApproved: "",
    status: ""
  })

  const navigate = useNavigate();
  const { ticketId } = useParams();

  async function loadTicket() {
    const response = await getTicketById(ticketId);
    setFormData(response.ticket);
  }

  useEffect(() => {
    loadTicket();
  }, []);

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const response = await updateTicketById(ticketId, formData);
    navigate("/tickets");
  }

  return (
    <div className="create-ticket-container">
      <title>Edit Ticket</title>
      <h1>Edit Ticket</h1>

      <p className="form-subtitle">Please provide details about your technical issue.</p>
      <form onSubmit={handleSubmit}>

        <div className="ticket-form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        <div className="ticket-form-group">
          <label htmlFor="description">Description:</label>
          <input
            type="text"
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="ticket-form-group">
          <label htmlFor="affectedDevice">Affected Device:</label>
          <input
            type="text"
            id="affectedDevice"
            name="affectedDevice"
            value={formData.affectedDevice}
            onChange={handleChange}
          />
        </div>

        <div className="ticket-form-group">
          <label htmlFor="supportingLink">Supporting Link:</label>
          <input
            type="text"
            id="supportingLink"
            name="supportingLink"
            value={formData.supportingLink}
            onChange={handleChange}
          />
        </div>

        <div className="ticket-form-group">
          <label htmlFor="severity">Severity:</label>
          <select value={formData.severity} required onChange={handleChange} name="severity" id="severity">
            <option value="Low">Low</option>
            <option value="Moderate">Moderate</option>
            <option value="High">High</option>
          </select>
        </div>

        <div className="ticket-form-group">
          <label htmlFor="isApproved">Approval:</label>
          <select value={formData.isApproved} required onChange={handleChange} name="isApproved" id="isApproved">
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="ticket-form-group">
          <label htmlFor="status">Status:</label>
          <select value={formData.status} required onChange={handleChange} name="status" id="status">
            <option value="Open">Open</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        <button>Update Ticket</button>
      </form>

    </div>
  )
}


export default EditTicket