
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

function Sidebar() {
    const { user } = useSelector((state) => state.auth);

    const isAdmin = user?.role === "admin";

    const menuItems = isAdmin
        ? [
            { name: "Dashboard", path: "/admin/dashboard" },
            { name: "Manage Users", path: "/admin/users" }
        ]
        : [
            { name: "Dashboard", path: "/user/dashboard" },
            { name: "My Profile", path: "/user/profile" }
        ];

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <h2>USER<span>MANAGEMENT</span></h2>
            </div>

            <p className="sidebar-label">MAIN MENU</p>

            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            isActive ? "nav-link active" : "nav-link"
                        }
                    >
                        {item.name}
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-bottom">
                <p>{isAdmin ? "Administrator" : "User"} Account</p>
            </div>
        </aside>
    );
}

export default Sidebar;
