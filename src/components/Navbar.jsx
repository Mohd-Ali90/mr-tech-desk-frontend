import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { logout, user } = useAuth()
  return (
    <nav>
      <div id='website-title'><h1>Mr. Tech Desk</h1></div>
      <div id='nav-links'>

        <Link to='/'>Homepage</Link>

        {user
          ?
          (<>
            <Link to='/tickets/create'>Create A Ticket</Link>
            <Link to='/dashboard'>{user.username}_Dashboard</Link>
            {user?.role === "tech" && <Link to='/tickets/'>List All Tickets</Link>}
            {user?.role === "tech" && <Link to='/tickets/mytickets'>List My Tickets</Link>}
            {user?.role === "customer" && <Link to='/tickets/mytickets'>List My Tickets</Link>}
            {user?.role === "admin" && <Link to='/tickets/mytickets'>List My Tickets</Link>}
            {user?.role === 'admin' ? <><Link to='/admin/allUsers'>Admin Dashboard</Link></> : null}
            <button onClick={logout}>Sign Out</button>
          </>) :
          (<>
            <Link to='/sign-up'>Sign Up</Link>
            <Link to='/sign-in'>Sign In</Link>
          </>)}


      </div>
    </nav>
  )
}

export default Navbar