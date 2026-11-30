import { useEffect, useState } from "react";
import api from "../../services/api";
import "../../styles/admin.css";

function AdminDashboard() {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const response = await api.get("/admin/dashboard");

                setDashboardData(response.data);

            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load dashboard data"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return <div className="admin-loading">Loading dashboard...</div>;
    }

    if (error) {
        return <div className="admin-error">{error}</div>;
    }

    const stats = dashboardData?.stats;
    const recentUsers = dashboardData?.recentUsers || [];

    return (
        <div className="admin-dashboard">

            {/* Welcome Section */}
            <div className="admin-welcome">
                <div>
                    <span className="admin-eyebrow">
                        ADMINISTRATION
                    </span>

                    <h1>Admin Dashboard</h1>

                    <p>
                        Manage your platform and monitor user activity
                        from one place.
                    </p>
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="admin-stats-grid">

                <div className="admin-stat-card">
                    <div className="admin-stat-icon">U</div>
                    <div>
                        <p>Total Users</p>
                        <h2>{stats?.totalUsers ?? 0}</h2>
                    </div>
                </div>

                <div className="admin-stat-card">
                    <div className="admin-stat-icon">M</div>
                    <div>
                        <p>Regular Users</p>
                        <h2>{stats?.regularUsers ?? 0}</h2>
                    </div>
                </div>

                <div className="admin-stat-card">
                    <div className="admin-stat-icon">A</div>
                    <div>
                        <p>Administrators</p>
                        <h2>{stats?.admins ?? 0}</h2>
                    </div>
                </div>

            </div>

            {/* Recent Users */}
            <div className="recent-users-section">

                <div className="section-heading">
                    <div>
                        <h2>Recently Registered Users</h2>
                        <p>Latest users who joined the platform</p>
                    </div>
                </div>

                {recentUsers.length === 0 ? (
                    <div className="admin-empty">
                        No users registered yet.
                    </div>
                ) : (
                    <div className="admin-table-wrapper">
                        <table className="admin-users-table">
                            <thead>
                                <tr>
                                    <th>USER</th>
                                    <th>EMAIL</th>
                                    <th>ROLE</th>
                                    <th>JOINED DATE</th>
                                </tr>
                            </thead>

                            <tbody>
                                {recentUsers.map((user) => (
                                    <tr key={user._id}>
                                        <td>
                                            <div className="admin-table-user">
                                                <div className="admin-table-avatar">
                                                    {user.name
                                                        ?.charAt(0)
                                                        .toUpperCase()}
                                                </div>

                                                <strong>{user.name}</strong>
                                            </div>
                                        </td>

                                        <td>{user.email}</td>

                                        <td>
                                            <span className={`admin-role ${user.role}`}>
                                                {user.role}
                                            </span>
                                        </td>

                                        <td>
                                            {new Date(user.createdAt).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

            </div>

        </div>
    );
}

export default AdminDashboard;