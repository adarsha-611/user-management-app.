
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

function RoleBasedRoute({ allowedRoles, children }) {
    const { user, isAuthenticated } = useSelector(
        (state) => state.auth
    );

    // Check whether the user is logged in
    if (!isAuthenticated || !user) {
        return <Navigate to="/login" replace />;
    }

    // Check whether the user's role is allowed
    if (!allowedRoles.includes(user.role)) {
        const redirectPath =
            user.role === "admin"
                ? "/admin/dashboard"
                : "/user/dashboard";

        return <Navigate to={redirectPath} replace />;
    }

    return children;
}

export default RoleBasedRoute;
