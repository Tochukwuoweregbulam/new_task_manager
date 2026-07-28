import { AppDataSource } from "../config/orm.config.js";
import { Task } from "../entities/Task.js";

const taskRepository = AppDataSource.getRepository(Task);

// Get all tasks
const getTasks = async (req, res) => {
    try {
        const tasks = await taskRepository.find();

        res.status(200).json({
            success: true,
            data: tasks,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get single task
const getTask = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await taskRepository.findOne({
            where: { id: parseInt(id) },
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found",
            });
        }

        res.status(200).json({
            success: true,
            data: task,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Create task
const createTask = async (req, res) => {
    try {
        const { title, description, status, dueDate, userId } = req.body;

        // Validate required field
        if (!title) {
            return res.status(400).json({
                success: false,
                message: "Title is required",
            });
        }

        // Create new task
        const newTask = taskRepository.create({
            title,
            description: description || null,
            status: status || "Pending",
            dueDate: dueDate ? new Date(dueDate) : null,
            userId: userId || null,
        });

        await taskRepository.save(newTask);

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: newTask,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Update task
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, status, dueDate } = req.body;

        const task = await taskRepository.findOne({
            where: { id: parseInt(id) },
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found",
            });
        }

        // Update fields
        if (title) task.title = title;
        if (description !== undefined) task.description = description;
        if (status) task.status = status;
        if (dueDate) task.dueDate = new Date(dueDate);

        await taskRepository.save(task);

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Delete task
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await taskRepository.findOne({
            where: { id: parseInt(id) },
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found",
            });
        }

        await taskRepository.remove(task);

        res.status(200).json({
            success: true,
            message: "Task deleted successfully",
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export {
    getTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask,
};
