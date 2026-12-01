import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function ProtectedRouteByAdmin({ children }) {
    const { user } = useAuth()

    if (!user.role !== 'admin') {
        return <Navigate to="/unAuthorizedAccess" />;
    }

    return children;
}


export default ProtectedRouteByAdmin;