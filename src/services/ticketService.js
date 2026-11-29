import api from "./api";

export async function createTicket(ticketBody){
 const response = await api.post('/tickets', ticketBody)
 return response.data
}

export async function getAllTickets(){
    const response = await api.get('/tickets')
    return response.data
}

