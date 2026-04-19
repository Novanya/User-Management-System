const mongoose = require("mongoose");
const User = require("./models/User");
const bcrypt = require("bcrypt");

mongoose.connect("mongodb://127.0.0.1:27017/userManagementDB"); // <-- remove useNewUrlParser/useUnifiedTopology

async function createAdmin() {
    try {

        const hashedPassword = await bcrypt.hash("yourpassword", 10);

        const admin = new User({
            name: "Stella",
            email: "admin@example.com",
            password: hashedPassword,
            role: "admin",
        });

        await admin.save();
        console.log("Admin created successfully!");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

createAdmin();