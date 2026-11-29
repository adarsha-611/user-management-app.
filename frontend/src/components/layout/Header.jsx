
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../features/auth/authSlice";

function Header({ title }) {
    const { user } = useSelector((state) => state.auth);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <header className="dashboard-header">
            <div>
                <h2>{title}</h2>
                <p>Welcome back, {user?.name || "User"}</p>
            </div>

            <div className="header-user">
                <div className="user-avatar">
                    {user?.name?.charAt(0).toUpperCase() || "U"}
                </div>

                <div className="header-user-info">
                    <strong>{user?.name}</strong>
                    <span>{user?.role}</span>
                </div>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>
        </header>
    );
}

export default Header;
