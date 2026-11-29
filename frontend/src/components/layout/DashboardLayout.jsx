
import Sidebar from "./Sidebar";
import Header from "./Header";

function DashboardLayout({ title, children }) {
    return (
        <div className="dashboard-layout">

            <Sidebar />

            <div className="dashboard-main">

                <Header title={title} />

                <main className="dashboard-content">
                    {children}
                </main>

            </div>

        </div>
    );
}

export default DashboardLayout;
