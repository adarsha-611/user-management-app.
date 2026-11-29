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

const router = express.Router();

router.get(
    "/profile",
    authenticateUser,
    getUserProfile
);

router.put(
    "/profile",
    authenticateUser,
    validateUpdateProfile,
    updateUserProfile
);

router.patch(
    "/change-password",
    authenticateUser,
    validateChangePassword,
    changePassword
);

export default router;