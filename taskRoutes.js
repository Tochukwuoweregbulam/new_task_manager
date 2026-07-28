import express from "express";
import {
    getTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask,
} from "./controllers/taskController.js";

const router = express.Router();

// GET /api/tasks - Get all tasks
router.get("/", getTasks);

// GET /api/tasks/:id - Get single task
router.get("/:id", getTask);

// POST /api/tasks - Create a task
router.post("/", createTask);

// PUT /api/tasks/:id - Update a task
router.put("/:id", updateTask);

// DELETE /api/tasks/:id - Delete a task
router.delete("/:id", deleteTask);

export default router;
