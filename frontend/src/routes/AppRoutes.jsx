
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import UserDashboard from "../pages/user/UserDashboard";
import UserProfile from "../pages/user/UserProfile";

import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageUsers from "../pages/admin/ManageUsers";

import RoleBasedRoute from "./RoleBasedRoute";
import DashboardLayout from "../components/layout/DashboardLayout";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Navigate to="/login" replace />} />

                {/* Authentication Pages */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* User Pages */}
                <Route
                    path="/user/dashboard"
                    element={
                        <RoleBasedRoute allowedRoles={["user"]}>
                            <DashboardLayout title="User Dashboard">
                                <UserDashboard />
                            </DashboardLayout>
                        </RoleBasedRoute>
                    }
                />

                <Route
                    path="/user/profile"
                    element={
                        <RoleBasedRoute allowedRoles={["user"]}>
                            <DashboardLayout title="My Profile">
                                <UserProfile />
                            </DashboardLayout>
                        </RoleBasedRoute>
                    }
                />

                {/* Admin Pages */}
                <Route
                    path="/admin/dashboard"
                    element={
                        <RoleBasedRoute allowedRoles={["admin"]}>
                            <DashboardLayout title="Admin Dashboard">
                                <AdminDashboard />
                            </DashboardLayout>
                        </RoleBasedRoute>
                    }
                />

                <Route
                    path="/admin/users"
                    element={
                        <RoleBasedRoute allowedRoles={["admin"]}>
                            <DashboardLayout title="Manage Users">
                                <ManageUsers />
                            </DashboardLayout>
                        </RoleBasedRoute>
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;
