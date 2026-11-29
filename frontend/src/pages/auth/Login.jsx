
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import {
    loginUser,
    clearAuthError
} from "../../features/auth/authSlice";

function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { user, isAuthenticated, loading, error } = useSelector(
        (state) => state.auth
    );

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    useEffect(() => {
        if (isAuthenticated && user) {
            navigate(
                user.role === "admin"
                    ? "/admin/dashboard"
                    : "/user/dashboard",
                { replace: true }
            );
        }
    }, [isAuthenticated, user, navigate]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        if (error) {
            dispatch(clearAuthError());
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const result = await dispatch(loginUser(formData));

        if (loginUser.fulfilled.match(result)) {
            const loggedInUser = result.payload.user;

            navigate(
                loggedInUser.role === "admin"
                    ? "/admin/dashboard"
                    : "/user/dashboard",
                { replace: true }
            );
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">

                <div className="auth-brand">
                    <h1>USER MANAGEMENT</h1>
                    <p>WELCOME BACK</p>
                </div>

                <div className="auth-card">

                    <h2>Sign in</h2>

                    <p className="auth-description">
                        Enter your account details to continue.
                    </p>

                    {error && (
                        <div className="auth-error">
                            {error}
                        </div>
                    )}

                    <form
                        className="auth-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="form-group">
                            <label>Email Address</label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>

                            <input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="auth-button"
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </button>

                    </form>

                    <div className="auth-footer">
                        Don't have an account?{" "}
                        <Link to="/register" className="auth-link">
                            Create Account
                        </Link>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default Login;
