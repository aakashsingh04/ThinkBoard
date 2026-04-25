import { Navigate } from "react-router";
import { getToken } from "../lib/auth";

const ProtectedRoute = ({ children }) => {
    const token = getToken();
    if (!token) {
        return <Navigate to="/auth" replace />;
    }
    return children;
};

export default ProtectedRoute;
