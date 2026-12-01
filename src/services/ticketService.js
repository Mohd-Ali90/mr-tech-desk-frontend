import api from "./api";

export async function createTicket(ticketBody){
 const response = await api.post('/tickets', ticketBody)
 return response.data
}

export async function getMyTickets(){
    const response = await api.get('/tickets/mytickets')
    return response.data
}

export async function getAllTickets(){
    const response = await api.get('/tickets')
    return response.data
}

export async function getTicketById(ticketId){
const response = await api.get(`/tickets/${ticketId}`)
return response.data
}

export async function deleteTicketById(ticketId){
const response = await api.delete(`tickets/${ticketId}`)
}

export async function createReply(ticketId, replyBody){
    const response = await api.post(`/tickets/${ticketId}/replies`,replyBody)
    return response.data
}

export async function deleteReply(ticketId, replyId){
    const response = await api.delete(`/tickets/${ticketId}/replies/${replyId}`)
}

export async function updateTicketById(ticketId, ticketBody){
    const response = await api.put(`/tickets/${ticketId}`,ticketBody)
    return response.data
}


