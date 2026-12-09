const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const helmet = require("helmet");

const authRouter = require("./routes/auth.routes");
const workoutRouter = require("./routes/workout.routes");

const app = express();

const allowedOrigins = (process.env.FRONTEND_ORIGINS || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

if (process.env.NODE_ENV === "production") {
    app.set("trust proxy", 1);
}

app.use(helmet());
app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());
app.use(
    cors({
        origin(origin, callback) {
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error("Origin is not allowed by CORS."));
        },
        credentials: true,
    })
);

app.use("/api/auth", authRouter);
app.use("/api/workout", workoutRouter);

app.use((req, res) => {
    return res.status(404).json({ message: "Route not found." });
});

app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);

    if (err.type === "entity.too.large") {
        return res.status(413).json({ message: "Request body is too large." });
    }
    if (err.message === "Origin is not allowed by CORS.") {
        return res.status(403).json({ message: err.message });
    }

    console.error("Unhandled request error", err);
    return res.status(500).json({ message: "Internal server error." });
});

module.exports = app;
