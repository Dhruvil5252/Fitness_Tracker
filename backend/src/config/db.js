const mongoose = require("mongoose");

async function connectToDB() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI must be configured.");
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB connected successfully");
    } catch (err) {
        console.log("DB connection error", err);
        throw err;
    }
}

module.exports = connectToDB;
