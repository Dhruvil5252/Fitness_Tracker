const workoutPlanModel = require("../models/fullWeekPlan.model");

/**
 * Create or save a full week workout plan
 * Route: POST /api/workout/workout-plan
 */
async function workoutPlanController(req, res) {
    try {
        const { planName, days } = req.body || {};

        if (!Array.isArray(days) || days.length === 0) {
            return res.status(400).json({
                message: "Please provide at least one day for the workout plan",
            });
        }

        const newWorkoutPlan = await workoutPlanModel.create({
            user: req.user.id,
            planName,
            days,
        });

        return res.status(201).json({
            message: "Workout plan created successfully",
            plan: newWorkoutPlan,
        });
    } catch (error) {
        return res.status(400).json({
            message: error.message,
        });
    }
}

/**
 * Fetch workout plans for the authenticated user
 * Route: GET /api/workout/workout-plan
 */
async function getWorkoutPlanController(req, res) {
    try {
        const plans = await workoutPlanModel
            .find({ user: req.user.id })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Workout plans retrieved successfully",
            plans,
        });
    } catch (error) {
        console.error("Failed to fetch workout plans", error);
        return res.status(500).json({
            message: "Unable to retrieve workout plans.",
        });
    }
}

module.exports = {
    workoutPlanController,
    getWorkoutPlanController,
};
