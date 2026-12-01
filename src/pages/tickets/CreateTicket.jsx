import {useState} from 'react'
import {useNavigate} from 'react-router'
import { createTicket } from '../../services/ticketService'

function CreateTicket() {
  
  const [formData, setFormData] = useState({
    title: '',
    description:'',
    affectedDevice:'',
    severity:'Low',
    supportingLink:'',
    isApproved:'Pending',
    status:'Open'
  })

  const navigate = useNavigate()

   function handleChange(event){
  setFormData({...formData, [event.target.name]:event.target.value})
  }

   async function handleSubmit(event){
    event.preventDefault()
    const response = await createTicket(formData)
    navigate('/tickets/mytickets')
  }

  return (
    <div>
      <h1>Create A Ticket</h1>
       
       <form onSubmit={handleSubmit}>

        <label htmlFor="title">Title:</label>
        <input 
        type="text" 
        id="title"
        name="title"
        value={formData.title}
        onChange={handleChange}
        />

        <label htmlFor="description">Description:</label>
        <input 
        type="text" 
        id="description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        />

        <label htmlFor="affectedDevice">Affected Device:</label>
        <input 
        type="text" 
        id="affectedDevice"
        name="affectedDevice"
        value={formData.affectedDevice}
        onChange={handleChange}
        />

        <label htmlFor="supportingLink">Supporting Link:</label>
        <input 
        type="text" 
        id="supportingLink"
        name="supportingLink"
        value={formData.supportingLink}
        onChange={handleChange}
        />


        <button>Create Ticket</button>
      </form>
    </div>
  )
}

export default CreateTicket