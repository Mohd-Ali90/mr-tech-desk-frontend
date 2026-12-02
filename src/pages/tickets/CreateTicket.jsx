import { useState } from 'react'
import { useNavigate } from 'react-router'
import { createTicket } from '../../services/ticketService'

function CreateTicket() {

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    affectedDevice: '',
    severity: 'Low',
    supportingLink: '',
    isApproved: 'Pending',
    status: 'Open'
  })

  const navigate = useNavigate()

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const response = await createTicket(formData)
    navigate('/tickets/mytickets')
  }

  return (
    <div className="create-ticket-container">
      <title>Create A Ticket</title>

      <h1>Create A Ticket</h1>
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
            placeholder="Enter ticket title"
            required
          />
        </div>

        <div className="ticket-form-group">
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your technical issue..."
            rows="5"
            required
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
            placeholder="e.g. Laptop, Printer, Desktop"
            required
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
            placeholder="Optional: Attach a supporting link"
          />
        </div>

        <button type="submit">Create Ticket</button>

      </form>
    </div>
  )
}

export default CreateTicket