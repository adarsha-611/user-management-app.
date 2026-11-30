
import express from "express";

import {
    getUserProfile,
    updateUserProfile,
    changePassword,
    uploadUserProfileImage
} from "../controllers/userController.js";

import { authenticateUser } from "../middlewares/authMiddleware.js";

import {
    validateUpdateProfile,
    validateChangePassword
} from "../validations/authValidation.js";

import {
    uploadProfileImage
} from "../middlewares/uploadMiddleware.js";

const router = express.Router();

// Get user profile
router.get(
    "/profile",
    authenticateUser,
    getUserProfile
);

// Update user profile
router.put(
    "/profile",
    authenticateUser,
    validateUpdateProfile,
    updateUserProfile
);

// Change password
router.patch(
    "/change-password",
    authenticateUser,
    validateChangePassword,
    changePassword
);

// Upload profile image
router.post(
    "/profile/image",
    authenticateUser,
    uploadProfileImage,
    uploadUserProfileImage
);

export default router;
