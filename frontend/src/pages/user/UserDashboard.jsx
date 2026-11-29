
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function UserDashboard() {
    const { user } = useSelector((state) => state.auth);

    const accountDetails = [
        {
            label: "Full Name",
            value: user?.name || "Not available",
        },
        {
            label: "Email Address",
            value: user?.email || "Not available",
        },
        {
            label: "Account Type",
            value: user?.role || "User",
        },
        {
            label: "Account Status",
            value: "Active",
            status: true,
        },
    ];

    const overviewCards = [
        {
            icon: "U",
            label: "Account Name",
            value: user?.name || "Not available",
            description: "Your registered name",
        },
        {
            icon: "@",
            label: "Email Address",
            value: user?.email || "Not available",
            description: "Your registered email",
        },
        {
            icon: "R",
            label: "Account Role",
            value: user?.role || "User",
            description: "Your access level",
        },
    ];

    return (
        <div className="user-dashboard">

            {/* Welcome Section */}
            <div className="welcome-section">
                <div>
                    <span className="dashboard-eyebrow">
                        USER OVERVIEW
                    </span>

                    <h2>
                        Welcome back, {user?.name || "User"}!
                    </h2>

                    <p>
                        Here's what's happening with your account.
                        Manage your profile and keep your information updated.
                    </p>
                </div>

                <Link
                    to="/user/profile"
                    className="profile-action"
                >
                    Edit Profile <span>→</span>
                </Link>
            </div>

            {/* Overview Cards */}
            <div className="dashboard-cards">
                {overviewCards.map((card, index) => (
                    <div className="overview-card" key={index}>

                        <div className="card-top">
                            <div className="card-icon">
                                {card.icon}
                            </div>

                            <span className="card-indicator">
                                <span></span>
                                Active
                            </span>
                        </div>

                        <p className="card-label">
                            {card.label}
                        </p>

                        <h3 title={card.value}>
                            {card.value}
                        </h3>

                        <span className="card-description">
                            {card.description}
                        </span>

                    </div>
                ))}
            </div>

            {/* Account Information */}
            <div className="account-section">

                <div className="section-heading">
                    <div>
                        <span className="dashboard-eyebrow">
                            PERSONAL INFORMATION
                        </span>

                        <h3>Account Overview</h3>

                        <p>
                            Your personal account information at a glance.
                        </p>
                    </div>

                    <Link
                        to="/user/profile"
                        className="section-link"
                    >
                        Manage Account →
                    </Link>
                </div>

                <div className="account-details">

                    {accountDetails.map((detail, index) => (
                        <div
                            className="detail-row"
                            key={index}
                        >
                            <span>{detail.label}</span>

                            {detail.status ? (
                                <strong className="status-active">
                                    <span></span>
                                    {detail.value}
                                </strong>
                            ) : (
                                <strong>{detail.value}</strong>
                            )}
                        </div>
                    ))}

                </div>
            </div>

            {/* Quick Action */}
            <div className="quick-action-section">

                <div>
                    <span className="dashboard-eyebrow">
                        QUICK ACTION
                    </span>

                    <h3>Keep your profile updated</h3>

                    <p>
                        Make sure your personal information is accurate
                        and your profile is complete.
                    </p>
                </div>

                

            </div>

        </div>
    );
}

export default UserDashboard;
