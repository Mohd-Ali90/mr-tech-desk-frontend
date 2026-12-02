import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { logout, user} = useAuth()
  return (
    <nav>
      <Link to='/'>Homepage</Link> 
      
      {user 
      ? 
      (<>
      <Link to='/tickets/create'>Create A Ticket</Link>
      <button onClick={logout}>Sign Out</button>
      </>) : 
      (<>
        <Link to='/sign-up'>Sign Up</Link>
        <Link to='/sign-in'>Sign In</Link>
      </>)}

     {user?.role === "tech" && <Link to='/tickets/'>List All Tickets</Link>}
     {user?.role === "tech" && <Link to='/tickets/mytickets'>List My Tickets</Link>}
     {user?.role === "customer" && <Link to='/tickets/mytickets'>List My Tickets</Link>}
     {user?.role === "admin" && <Link to='/tickets/mytickets'>List My Tickets</Link>}
     {user?.role === 'admin' ? <><Link to='/admin/allUsers'>Admin Dashboard</Link></> : null}
    </nav>
  )
}

export default Navbar