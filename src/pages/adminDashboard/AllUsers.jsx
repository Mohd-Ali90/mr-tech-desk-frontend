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
            <div>
                <h1>Users List</h1>

                <Link to={'/admin/newUser'}>Create New User</Link>
                {allUsers.length === 0 ? <><div>No User Created Uet</div></> : <table>
                    <tr><th>UserName</th><th>email</th><th>phoneNumber</th><th>Role</th><th>Action</th></tr>

                    {allUsers.map((user) =>
                        <>
                            <tr><td>{user.username}</td><td>{user.email}</td><td>{user.phoneNumber}</td><td>{user.role}</td><td><Link to={`/admin/${user._id}/edit`}>edit</Link>, <button onClick={() => { handleDelete(user._id) }}>delete</button>, <Link to={`/admin/${user._id}`}>see_details</Link></td></tr>
                        </>
                    )}

                </table>}

            </div>
        </>
    )
}

export default AllUsers
