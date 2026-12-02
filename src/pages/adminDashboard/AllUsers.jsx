import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import * as adminServices from "../../services/adminDashboardService";

const AllUsers = () => {
    const [allUsers, setAllUsers] = useState([]);

    const loadAllUsers = async () => {
        const response = await adminServices.getAllUsers()
        setAllUsers(response)
    }

    useEffect(() => { loadAllUsers() }, [])

    const navigate = useNavigate();

    const handleDelete = async (userId) => {
        const response = await adminServices.deleteUser(userId)
        setAllUsers(allUsers.filter((user) => { return user._id !== userId }))
    }

    const handleNavigation = () => {
        navigate('/admin/allUsers')
    }

    return (
        <>
            <div className="users-dashboard">
                <title>Admin Dashboard</title>
                <div className="users-header">
                    <div>
                        <h1>Users Management</h1>
                        <p>Manage system users, roles, and account details.</p>
                    </div>

                    <Link className="create-user-btn" to="/admin/newUser">
                        + Create New User
                    </Link>
                </div>

                {allUsers.length === 0 ? (
                    <div className="no-users">
                        <h2>No Users Created Yet</h2>
                        <p>Create a new user to get started.</p>
                    </div>
                ) : (
                    <div className="users-table-container">
                        <table className="users-table">
                            <thead>
                                <tr>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Phone Number</th>
                                    <th>Role</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {allUsers.map((user) => (
                                    <tr key={user._id}>
                                        <td>{user.username}</td>
                                        <td>{user.email}</td>
                                        <td>{user.phoneNumber}</td>
                                        <td>
                                            <span className={`user-role ${user.role}`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="user-actions">
                                            <Link to={`/admin/${user._id}/edit`}>Edit</Link>
                                            <Link to={`/admin/${user._id}`}>Details</Link>
                                            <button onClick={() => handleDelete(user._id)}>
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </>
    )
}

export default AllUsers