import dotenv from "dotenv";
import express from "express";
import { AppDataSource } from "./config/orm.config.js";
import taskRoutes from "./taskRoutes.js";
import authRoutes from "./authRoutes.js";
import errorHandler from "./errorHandler.js";

dotenv.config();

const app = express();

// Initialize Database
AppDataSource.initialize()
    .then(() => {
        console.log("✅ SQLite3 Database Connected");
    })
    .catch((error) => {
        console.error("❌ Database Connection Error:", error);
        process.exit(1);
    });

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Home Route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to Task Manager API",
        version: "1.0.0",
    });
});

// 404 Route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});

// Error Middleware (Must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
