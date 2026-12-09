const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        // Register or Login requirements
        username: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            minlength: [2, "Name must be at least 2 characters"],
            maxlength: [50, "Name cannot exceed 50 characters"],
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
            maxlength: [254, "Email cannot exceed 254 characters"],
        },
        password: {
            type: String,
            required: [true, "Password is required"],
        },

        // Profile or fitness attributes
        age: {
            type: Number,
            required: [true, "Age is required"],
            min: [13, "Age must be at least 13"],
            max: [120, "Age cannot exceed 120"],
        },
        weight: {
            type: Number, // kg
            required: [true, "Weight is required"],
            min: [1, "Weight must be at least 1 kg"],
            max: [500, "Weight cannot exceed 500 kg"],
        },
        height: {
            type: Number, // cm
            required: [true, "Height is required"],
            min: [50, "Height must be at least 50 cm"],
            max: [300, "Height cannot exceed 300 cm"],
        },
        gender: {
            type: String,
            enum: ["Male", "Female", "Other"],
            required: [true, "Gender is required"],
            default: "Male",
        },
        activityLevel: {
            type: String,
            enum: ["sedentary", "light", "moderate", "active", "extreme"],
            default: "moderate",
        },
        goal: {
            type: String,
            enum: ["bulk", "cut", "muscle", "maintain"],
            default: "maintain",
        },
    },
    {
        timestamps: true,
    }
);

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
