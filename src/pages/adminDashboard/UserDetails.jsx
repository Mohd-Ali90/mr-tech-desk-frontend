import * as adminServices from '../../services/adminDashboardService'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import { useAuth } from '../../context/AuthContext'

const UserDetails = () => {
    const [oneUser, setOneUser] = useState()

    const { userId } = useParams();

    const { user } = useAuth();

    const getOneUser = async () => {
        const response = await adminServices.getUserDetails(userId);
        setOneUser(response.foundUser)
    }

    useEffect(() => { getOneUser() }, [])

    return (
        <div className="user-details-container">
            <title>User Details</title>
            <h1>User Details</h1>

            {oneUser ? (
                <div className="user-details-card">

                    <div className="user-profile-header">
                        <h2>{oneUser.username}</h2>
                        <span className={`user-role ${oneUser.role}`}>
                            {oneUser.role}
                        </span>
                    </div>

                    <div className="user-details-info">
                        <p><strong>Username:</strong> {oneUser.username}</p>
                        <p><strong>Email:</strong> {oneUser.email}</p>
                        <p><strong>Phone Number:</strong> {oneUser.phoneNumber}</p>
                    </div>

                    {user.role === 'admin' ? (
                        <div className="admin-user-info">
                            <h3>Administrator Information</h3>

                            <div className="verification-info">
                                <label htmlFor="isVerified">Account Verified:</label>
                                <input
                                    type="checkbox"
                                    name="isVerified"
                                    id="isVerified"
                                    checked={oneUser.isVerified}
                                    readOnly
                                />
                            </div>

                            <label htmlFor="pToken">Reset Password Token:</label>
                            <textarea
                                id="pToken"
                                name="pToken"
                                value={oneUser.resetPasswordToken || ""}
                                readOnly
                            />

                            <p><strong>Reset Password Expires:</strong> {oneUser.resetPasswordExpires || "N/A"}</p>
                            <p><strong>Role:</strong> {oneUser.role}</p>
                        </div>
                    ) : null}

                </div>
            ) : (
                <div className="user-not-found">
                    <h2>User Not Found</h2>
                    <p>The requested user account could not be found.</p>
                </div>
            )}
        </div>
    )
}

export default UserDetails