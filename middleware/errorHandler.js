
const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    // Default server error
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    // MongoDB duplicate key error
    if (err.code === 11000) {
        statusCode = 409;
        message = "This resource already exists";
    }

    // Mongoose validation error
    if (err.name === "ValidationError") {
        statusCode = 400;
        message = Object.values(err.errors)
            .map(error => error.message)
            .join(", ");
    }

    return res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = errorHandler;
