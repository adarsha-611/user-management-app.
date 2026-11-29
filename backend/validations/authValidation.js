
import Joi from "joi";

// ==========================================
// 1. Registration Validation
// ==========================================

const registerSchema = Joi.object({
    name: Joi.string().trim().min(2).required(),
    email: Joi.string().trim().email().required(),
    password: Joi.string().min(6).required()
});

export const validateRegister = (req, res, next) => {
    const { error, value } = registerSchema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true
    });

    if (error) {
        return res.status(400).json({
            message: "Validation failed",
            errors: error.details.map(detail => detail.message)
        });
    }

    req.body = value;
    next();
};


// ==========================================
// 2. Login Validation
// ==========================================

const loginSchema = Joi.object({
    email: Joi.string().trim().email().required(),
    password: Joi.string().required()
});

export const validateLogin = (req, res, next) => {
    const { error, value } = loginSchema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true
    });

    if (error) {
        return res.status(400).json({
            message: "Validation failed",
            errors: error.details.map(detail => detail.message)
        });
    }

    req.body = value;
    next();
};


// ==========================================
// 3. Update Profile Validation
// ==========================================

const updateProfileSchema = Joi.object({
    name: Joi.string().trim().min(2),
    email: Joi.string().trim().email()
}).min(1);

export const validateUpdateProfile = (req, res, next) => {
    const { error, value } = updateProfileSchema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true
    });

    if (error) {
        return res.status(400).json({
            message: "Validation failed",
            errors: error.details.map(detail => detail.message)
        });
    }

    req.body = value;
    next();
};


// ==========================================
// 4. Change Password Validation
// ==========================================

const changePasswordSchema = Joi.object({
    currentPassword: Joi.string().required(),
    newPassword: Joi.string().min(6).required()
});

export const validateChangePassword = (req, res, next) => {
    const { error, value } = changePasswordSchema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true
    });

    if (error) {
        return res.status(400).json({
            message: "Validation failed",
            errors: error.details.map(detail => detail.message)
        });
    }

    req.body = value;
    next();
};
