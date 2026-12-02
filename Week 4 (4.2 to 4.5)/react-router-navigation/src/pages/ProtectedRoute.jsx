import { NavLink } from 'react-router-dom';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({isAuthenticated, children}) {
    if (!isAuthenticated) {
        return <Navigate to="/denied" />
    }
    return children;
}

export default ProtectedRoute;