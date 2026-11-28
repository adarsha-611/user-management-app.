import express from "express";

import {
    getUserProfile,
    updateUserProfile,
    changePassword
} from "../controllers/userController.js";

import { authenticateUser } from "../middlewares/authMiddleware.js";

import {
    validateUpdateProfile,
    validateChangePassword
} from "../validations/authValidation.js";

import {
    getUserProfile,
    updateUserProfile,
    changePassword,
    uploadUserProfileImage
} from "../controllers/userController.js";

const router = express.Router();

// Get logged-in user profile
router.get(
    "/profile",
    authenticateUser,
    getUserProfile
);

// Update logged-in user profile
router.put(
    "/profile",
    authenticateUser,
    validateUpdateProfile,
    updateUserProfile
);

// Change logged-in user password
router.patch(
    "/change-password",
    authenticateUser,
    validateChangePassword,
    changePassword
);

export default router;