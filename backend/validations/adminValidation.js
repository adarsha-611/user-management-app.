import Joi from "joi";

// Add user validation
const addUserSchema = Joi.object({
    name: Joi.string().trim().min(2).required(),
    email: Joi.string().trim().email().required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid("user", "admin").default("user")
});

// Update user validation
const updateUserSchema = Joi.object({
    name: Joi.string().trim().min(2),
    email: Joi.string().trim().email(),
    role: Joi.string().valid("user", "admin")
}).min(1);

export const validateAddUser = (req, res, next) => {
    const { error, value } = addUserSchema.validate(req.body, {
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

export const validateUpdateUser = (req, res, next) => {
    const { error, value } = updateUserSchema.validate(req.body, {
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