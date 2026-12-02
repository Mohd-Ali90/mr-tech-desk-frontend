import { useState } from "react";
import { useNavigate } from "react-router";
import { signUp } from "../../services/authService";

const CreateUser = () => {
    const [formData, setFormData] = useState({
        username: "",
        password: "",
        email: "",
        phoneNumber: 0,
        role: "customer"
    })

    const navigate = useNavigate()

    function handleChange(event) {
        setFormData({ ...formData, [event.target.name]: event.target.value })
    }

    async function handleSubmit(event) {
        event.preventDefault()
        const response = await signUp(formData)
        navigate('/admin/allUsers')
    }


    return (
        <>
            <div className="create-user-container">
                <title>Create A User</title>
                <div className="create-user-card">
                    <h1>Create New User</h1>
                    <p className="create-user-subtitle">Add a new account to the system.</p>

                    <form onSubmit={handleSubmit}>
                        <div className="create-user-group">
                            <label htmlFor="username">Username:</label>
                            <input type="text" name="username" id="username" value={formData.username} onChange={handleChange} />
                        </div>

                        <div className="create-user-group">
                            <label htmlFor="password">Password:</label>
                            <input type="password" name="password" id="password" value={formData.password} onChange={handleChange} />
                        </div>

                        <div className="create-user-group">
                            <label htmlFor="email">Email:</label>
                            <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} />
                        </div>

                        <div className="create-user-group">
                            <label htmlFor="phoneNumber">Phone Number:</label>
                            <input type="tel" name="phoneNumber" id="phoneNumber" value={formData.phoneNumber} onChange={handleChange} />
                        </div>

                        <div className="create-user-group">
                            <label htmlFor="role">Role:</label>
                            <select name="role" id="role" value={formData.role} onChange={handleChange}>
                                <option value="customer">Customer</option>
                                <option value="tech">Tech</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>

                        <button type="submit" className="create-user-submit">Create User</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default CreateUser