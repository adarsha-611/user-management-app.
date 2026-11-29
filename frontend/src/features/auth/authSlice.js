
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api.js";

// Login API request
export const loginUser = createAsyncThunk(
    "auth/login",
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await api.post("/auth/login", credentials);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Login failed"
            );
        }
    }
);

// Registration API request
export const registerUser = createAsyncThunk(
    "auth/register",
    async (userData, { rejectWithValue }) => {
        try {
            const response = await api.post("/auth/register", userData);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Registration failed"
            );
        }
    }
);

// Get previously saved authentication information
const savedToken = localStorage.getItem("token");
const savedUser = localStorage.getItem("user");

const initialState = {
    user: savedUser ? JSON.parse(savedUser) : null,
    token: savedToken || null,
    isAuthenticated: Boolean(savedToken),
    loading: false,
    error: null
};

// Create authentication slice
const authSlice = createSlice({
    name: "auth",

    initialState,

    reducers: {
        // Update logged-in user information
        setUser: (state, action) => {
            state.user = action.payload;
        },

        // Logout
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;

            localStorage.removeItem("token");
            localStorage.removeItem("user");
        },

        // Clear authentication errors
        clearAuthError: (state) => {
            state.error = null;
        }
    },

    extraReducers: (builder) => {
        builder

            // Login pending
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            // Login successful
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;

                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isAuthenticated = true;

                localStorage.setItem("token", action.payload.token);
                localStorage.setItem(
                    "user",
                    JSON.stringify(action.payload.user)
                );
            })

            // Login failed
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Registration pending
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            // Registration successful
            .addCase(registerUser.fulfilled, (state) => {
                state.loading = false;
            })

            // Registration failed
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

// Export Redux actions
export const {
    logout,
    clearAuthError,
    setUser
} = authSlice.actions;

export default authSlice.reducer;
