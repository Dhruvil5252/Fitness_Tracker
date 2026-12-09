const userModel = require("../models/user.model");
const tokenBlacklistModel = require("../models/blacklist.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const TOKEN_LIFETIME_SECONDS = 24 * 60 * 60;
const ALLOWED_GENDERS = ["Male", "Female", "Other"];
const ALLOWED_ACTIVITY_LEVELS = ["sedentary", "light", "moderate", "active", "extreme"];
const ALLOWED_GOALS = ["bulk", "cut", "muscle", "maintain"];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getCookieOptions() {
    const sameSite = (process.env.COOKIE_SAME_SITE || "lax").toLowerCase();
    return {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production" || sameSite === "none",
        sameSite,
        path: "/",
    };
}

function createAuthToken(user) {
    return jwt.sign(
        { id: user._id.toString(), username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: TOKEN_LIFETIME_SECONDS }
    );
}

function setAuthCookie(res, token) {
    res.cookie("token", token, {
        ...getCookieOptions(),
        maxAge: TOKEN_LIFETIME_SECONDS * 1000,
    });
}

function serializeUser(user) {
    return {
        id: user._id.toString(),
        _id: user._id.toString(),
        username: user.username,
        email: user.email,
        age: user.age,
        weight: user.weight,
        height: user.height,
        gender: user.gender,
        activityLevel: user.activityLevel,
        goal: user.goal,
    };
}

async function userRegisterController(req, res) {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        return res.status(400).json({
            message: "Please provide username, email, password, age, weight, height, gender, activityLevel, and goal.",
        });
    }

    const rawUsername = typeof req.body.username === "string" ? req.body.username.trim() : "";
    const rawEmail = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const rawPassword = typeof req.body.password === "string" ? req.body.password : "";
    const age = Number(req.body.age);
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);
    const gender = req.body.gender;
    const activityLevel = req.body.activityLevel || "moderate";
    const goal = req.body.goal || "maintain";

    if (rawUsername.length < 2 || rawUsername.length > 50) {
        return res.status(400).json({
            message: "Name must be between 2 and 50 characters.",
        });
    }

    if (rawEmail.length > 254 || !EMAIL_REGEX.test(rawEmail)) {
        return res.status(400).json({
            message: "Please enter a valid email address.",
        });
    }

    if (rawPassword.length < 6 || rawPassword.length > 72) {
        return res.status(400).json({
            message: "Password must be between 6 and 72 characters.",
        });
    }

    if (!Number.isFinite(age) || age < 13 || age > 120) {
        return res.status(400).json({
            message: "Age must be between 13 and 120.",
        });
    }

    if (!Number.isFinite(weight) || weight < 1 || weight > 500) {
        return res.status(400).json({
            message: "Weight must be between 1 and 500 kg.",
        });
    }

    if (!Number.isFinite(height) || height < 50 || height > 300) {
        return res.status(400).json({
            message: "Height must be between 50 and 300 cm.",
        });
    }

    if (!ALLOWED_GENDERS.includes(gender)) {
        return res.status(400).json({
            message: "Please select a valid gender (Male, Female, or Other).",
        });
    }

    if (!ALLOWED_ACTIVITY_LEVELS.includes(activityLevel)) {
        return res.status(400).json({
            message: "Please select a valid activity level.",
        });
    }

    if (!ALLOWED_GOALS.includes(goal)) {
        return res.status(400).json({
            message: "Please select a valid fitness goal.",
        });
    }

    const registrationFailedMessage =
        "Unable to complete registration. Please check your details or try logging in.";

    try {
        const isUserAlreadyExists = await userModel.findOne({ email: rawEmail });
        if (isUserAlreadyExists) {
            return res.status(400).json({
                message: registrationFailedMessage,
            });
        }

        const passwordHash = await bcrypt.hash(rawPassword, 10);

        const user = await userModel.create({
            email: rawEmail,
            password: passwordHash,
            username: rawUsername,
            age,
            weight,
            height,
            gender,
            activityLevel,
            goal,
        });

        const token = createAuthToken(user);
        setAuthCookie(res, token);

        return res.status(201).json({
            message: "User registered successfully",
            user: serializeUser(user),
        });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({
                message: registrationFailedMessage,
            });
        }
        if (err.name === "ValidationError") {
            return res.status(400).json({
                message: err.message,
            });
        }
        console.error("Registration failed", err);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
}

async function userLoginController(req, res) {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
        return res.status(400).json({
            message: "Invalid email or password",
        });
    }

    const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const password = typeof req.body.password === "string" ? req.body.password : "";

    if (!email || !password) {
        return res.status(400).json({
            message: "Invalid email or password",
        });
    }

    try {
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password",
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({
                message: "Invalid email or password",
            });
        }

        const token = createAuthToken(user);
        setAuthCookie(res, token);

        return res.status(200).json({
            message: "User logged in successfully.",
            user: serializeUser(user),
        });
    } catch (err) {
        console.error("Login failed", err);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
}

async function userLogoutController(req, res) {
    try {
        const token = req.cookies?.token;

        if (token && typeof token === "string") {
            await tokenBlacklistModel.updateOne(
                { token },
                { $setOnInsert: { token } },
                { upsert: true }
            );
        }

        res.clearCookie("token", getCookieOptions());

        return res.status(200).json({
            message: "User logged out successfully",
        });
    } catch (err) {
        console.error("Logout failed", err);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
}

async function getMeController(req, res) {
    try {
        const user = await userModel.findById(req.user.id);
        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        return res.status(200).json({
            message: "User details fetched successfully",
            user: serializeUser(user),
        });
    } catch (err) {
        console.error("Get me failed", err);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
}

module.exports = {
    userRegisterController,
    userLoginController,
    userLogoutController,
    getMeController,
};
