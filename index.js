const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const urlRoutes = require("./routes/urlRoutes");
const { redirectToOriginalUrl } = require("./controllers/urlController");
const errorHandler = require("./middleware/errorHandler");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));


app.use(express.json());



// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "URL Shortener API is running!"
    });
});

app.use("/api/urls", urlRoutes);

app.get("/:shortCode", redirectToOriginalUrl);

// Error handling middleware (must be last)
app.use(errorHandler);

// Server
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();