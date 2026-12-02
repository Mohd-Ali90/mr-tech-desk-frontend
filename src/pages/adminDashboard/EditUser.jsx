import * as adminServices from '../../services/adminDashboardService'
import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router'

const EditUser = () => {
    const [formData, setFormData] = useState({
        username: "",
        password: "",
        email: "",
        phoneNumber: 0,
        role: "customer"
    })

    const { userId } = useParams();
    const navigate = useNavigate();

    const loadUserDetails = async () => {
        const response = await adminServices.getUserDetails(userId)
        setFormData({
            username: response.foundUser.username,
            password: "",
            email: response.foundUser.email,
            phoneNumber: response.foundUser.phoneNumber,
            role: response.foundUser.role
        })
    }

    useEffect(() => { loadUserDetails() }, [])

    const handleChange = (event) => {
        setFormData({ ...formData, [event.target.name]: event.target.value })
    }

    async function handleSubmit(event) {
        event.preventDefault()
        const response = await adminServices.editUser(userId, formData)
        console.log(response)
        navigate('/admin/allUsers')
    }

    return (
        <>
            <div className="create-user-container">
                <title>Edit User</title>
                <div className="create-user-card">

                    <h1>Edit User</h1>
                    <form onSubmit={handleSubmit}>
                        <div className="create-user-group">
                            <label htmlFor="username">Username : </label>
                            <input type="text" name="username" id="username" value={formData.username} onChange={handleChange} />
                        </div>

                        <div className="create-user-group">
                            <label htmlFor="password">Password : </label>
                            <input type="text" name="password" id="password" value={formData.password} onChange={handleChange} />
                        </div>

                        <div className="create-user-group">
                            <label htmlFor="email">Email : </label>
                            <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} />
                        </div>

                        <div className="create-user-group">
                            <label htmlFor="phoneNumber">Phone Number : </label>
                            <input type="number" name="phoneNumber" id="phoneNumber" value={formData.phoneNumber} onChange={handleChange} />
                        </div>

                        <div className="create-user-group">
                            <label htmlFor="role">Role : </label>
                            <select name="role" id="role" value={formData.role} onChange={handleChange}>
                                <option value="customer">Customer</option>
                                <option value="tech">Tech</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                        <button>Edit User</button>
                    </form>
                </div>

            </div>
        </>
    )
}

export default EditUser