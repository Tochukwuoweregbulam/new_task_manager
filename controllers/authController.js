import { AppDataSource } from "../config/orm.config.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../entities/User.js";

const userRepository = AppDataSource.getRepository(User);

// Register User
const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Validate required fields
        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Username, email, and password are required",
            });
        }

        // Check if user already exists
        const existingUser = await userRepository.findOne({
            where: { username },
        });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "Username already taken",
            });
        }

        // Check if email already exists
        const existingEmail = await userRepository.findOne({
            where: { email },
        });

        if (existingEmail) {
            return res.status(400).json({
                success: false,
                message: "Email already registered",
            });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new user
        const newUser = userRepository.create({
            username,
            email,
            password: hashedPassword,
        });

        await userRepository.save(newUser);

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: {
                id: newUser.id,
                username: newUser.username,
                email: newUser.email,
            },
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Server error, try again later",
        });
    }
};

// Login User
const loginUser = async (req, res) => {
    try {
        const { email , password } = req.body;

        // Validate required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
        }

        // Find user by email
        const user = await userRepository.findOne({
            where: { email },
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials",
            });
        }

        // Compare passwords
        const isPasswordMatch = await bcrypt.compare(password, user.password);

        if (!isPasswordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials",
            });
        }

        // Generate JWT token
        const accessToken = jwt.sign(
            {
                userId: user.id,
                username: user.username,
                email: user.email,
            },
            process.env.JWT_SECRET_KEY,
            {
                expiresIn: "1h",
            }
        );

        res.status(200).json({
            success: true,
            message: "Logged in successfully",
            accessToken,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
            },
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Server error, try again later",
        });
    }
};

export { registerUser, loginUser };
