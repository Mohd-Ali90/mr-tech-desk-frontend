import React from 'react'
import {useState, useEffect} from 'react'
import { getMyTickets } from '../../services/ticketService'

function MyTickets() {

    const [tickets , setTickets] = useState([])

   async function loadTickets(){
     const response = await getMyTickets()
     setTickets(response)
   }

   useEffect(()=>{loadTickets()},[])

  return (
    <div>
        <h1>My Tickets</h1>
     {tickets.map((oneTicket)=><div key={oneTicket._id}>{oneTicket.title}</div>)}

    </div>
  )
}

export default MyTickets