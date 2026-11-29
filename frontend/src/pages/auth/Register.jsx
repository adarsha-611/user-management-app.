
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import {
    registerUser,
    clearAuthError
} from "../../features/auth/authSlice";

function Register() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error } = useSelector(
        (state) => state.auth
    );

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [validationError, setValidationError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        setValidationError("");

        if (error) {
            dispatch(clearAuthError());
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Check whether passwords match
        if (formData.password !== formData.confirmPassword) {
            setValidationError("Passwords do not match");
            return;
        }

        // Send only the fields required by the backend
        const userData = {
            name: formData.name,
            email: formData.email,
            password: formData.password
        };

        const result = await dispatch(registerUser(userData));

        if (registerUser.fulfilled.match(result)) {
            navigate("/login", { replace: true });
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container register-container">

                <div className="auth-brand">
                    <h1>USER MANAGEMENT</h1>
                    <p>CREATE YOUR ACCOUNT</p>
                </div>

                <div className="auth-card">
                    <h2>Create Account</h2>

                    <p className="auth-description">
                        Enter your details to get started.
                    </p>

                    {validationError && (
                        <div className="auth-error">
                            {validationError}
                        </div>
                    )}

                    {error && (
                        <div className="auth-error">
                            {error}
                        </div>
                    )}

                    <form
    className="auth-form register-form"
    onSubmit={handleSubmit}
>
                        <div className="form-group">
                            <label>Full Name</label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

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
                                placeholder="Create a password"
                                value={formData.password}
                                onChange={handleChange}
                                minLength={6}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Confirm Password</label>

                            <input
                                type="password"
                                name="confirmPassword"
                                placeholder="Re-enter your password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                minLength={6}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="auth-button"
                            disabled={loading}
                        >
                            {loading
                                ? "Creating Account..."
                                : "Create Account"}
                        </button>
                    </form>

                    <div className="auth-footer">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="auth-link"
                        >
                            Sign In
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;
