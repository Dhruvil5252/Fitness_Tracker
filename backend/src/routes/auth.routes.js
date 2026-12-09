const express = require("express");
const rateLimit = require("express-rate-limit");
const authController = require("../controller/auth.controller.js");
const authMiddleware = require("../middlewares/auth.middleware.js");

const router = express.Router();

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        message: "Too many authentication attempts. Please try again later.",
    },
});

/* POST /api/auth/register */
router.post("/register", authLimiter, authController.userRegisterController);

/* POST /api/auth/login */
router.post("/login", authLimiter, authController.userLoginController);

/* POST /api/auth/logout */
router.post("/logout", authController.userLogoutController);

/* GET /api/auth/get-me */
router.get("/get-me", authMiddleware.authUser, authController.getMeController);

module.exports = router;
