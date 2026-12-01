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
        <div>
            <h1>User Details</h1>
            {oneUser ? <>
                <div>
                    <label>Username : {oneUser?.username}</label>
                    <br />
                    <label>Email : {oneUser.email}</label>
                    <br />
                    <label>Phone Number : {oneUser.phoneNumber}</label>
                    <br />
                    {user.role === 'admin' ? <>
                        <label>Is User Account Verified ? : </label> <input type="checkbox" name="isVerified" id="isVerified" checked={oneUser.isVerified} />
                        <br />
                        <label htmlFor='pToken'>Reset Password Token : </label>
                        <textarea id='pToken' name='pToken' value={oneUser.resetPasswordToken}></textarea>
                        <br />
                        <label> Reset Password Expires : {oneUser.resetPasswordExpires}</label>
                        <br />
                        <label> Role : {oneUser.role}</label></> : null}



                </div>
            </> : <><div>user not found</div></>}

        </div>
    )
}

export default UserDetails