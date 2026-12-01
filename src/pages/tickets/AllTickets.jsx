import {useEffect, useState} from 'react'
import {Link} from 'react-router'
import { getAllTickets } from '../../services/ticketService'

function AllTickets() {
   
  const [tickets , setTickets] = useState ([])

  async function loadTickets(){
    const response = await getAllTickets()
    setTickets(response)
  }

  useEffect(()=>{
    loadTickets()
  },[])

  return (
    <div>
      <h1>Ticket List</h1>

       {tickets.map((oneTicket)=>
      <div key={oneTicket._id}>
        <h2>{`${oneTicket.title} By ${oneTicket.author.username}`}</h2>
        <Link to={`/tickets/${oneTicket._id}`}>View Ticket Details</Link>
      </div>
      )}
    </div>
  )
}

export default AllTickets