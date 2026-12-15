
const { body, validationResult } = require("express-validator");

const validateUrl = [
    body("originalUrl")
        .trim()
        .notEmpty()
        .withMessage("Original URL is required")
        .isURL({
            protocols: ["http", "https"],
            require_protocol: true
        })
        .withMessage("Please provide a valid HTTP or HTTPS URL"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array().map(error => error.msg)
            });
        }

        next();
    }
];

module.exports = validateUrl;
