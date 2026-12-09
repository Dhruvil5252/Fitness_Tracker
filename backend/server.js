require("dotenv").config();
const app = require("./src/app.js");
const connectToDB = require("./src/config/db.js");

const PORT = Number(process.env.PORT || 5000);
const ALLOWED_SAME_SITE = ["lax", "strict", "none"];

async function start() {
    if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
        throw new Error("JWT_SECRET must be configured with at least 32 characters.");
    }

    if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
        throw new Error("PORT must be a valid TCP port.");
    }

    const cookieSameSite = (process.env.COOKIE_SAME_SITE || "lax").toLowerCase();
    if (!ALLOWED_SAME_SITE.includes(cookieSameSite)) {
        throw new Error("COOKIE_SAME_SITE must be lax, strict, or none.");
    }

    await connectToDB();

    app.listen(PORT, () => {
        console.log(`server running on port ${PORT}`);
    });
}

start().catch((err) => {
    console.error("Server startup failed:", err.message);
    process.exitCode = 1;
});
