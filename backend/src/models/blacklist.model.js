const mongoose = require("mongoose");

const blacklistTokenSchema = new mongoose.Schema(
    {
        token: {
            type: String,
            required: [true, "Token is required to be added in blacklist"],
            unique: true,
        },
    },
    {
        timestamps: true,
    }
);

// Automatically remove blacklisted tokens after 24h (matching JWT lifetime)
blacklistTokenSchema.index({ createdAt: 1 }, { expireAfterSeconds: 24 * 60 * 60 });

const tokenBlacklistModel = mongoose.model("blacklistToken", blacklistTokenSchema);

module.exports = tokenBlacklistModel;
