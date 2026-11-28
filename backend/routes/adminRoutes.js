import express from "express";

import {
    getAdminDashboard,
    getAllUsers,
    addUser,
    updateUser,
    deleteUser
} from "../controllers/adminController.js";

import { authenticateUser } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";

import {
    validateAddUser,
    validateUpdateUser
} from "../validations/adminValidation.js";

const router = express.Router();

// All routes below require admin authentication
router.use(authenticateUser, authorizeRoles("admin"));

// Admin dashboard
router.get("/dashboard", getAdminDashboard);

// View all users and search users
router.get("/users", getAllUsers);

// Add user
router.post("/users", validateAddUser, addUser);

// Edit user
router.put("/users/:id", validateUpdateUser, updateUser);

// Delete user
router.delete("/users/:id", deleteUser);

export default router;