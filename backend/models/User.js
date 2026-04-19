const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true, // no duplicate emails
            lowercase: true,
            trim: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ["user", "admin"], // only "user" or "admin"
            default: "user",
        },
    },
    { timestamps: true } // automatically adds createdAt & updatedAt
);

const User = mongoose.model("User", userSchema);

module.exports = User;