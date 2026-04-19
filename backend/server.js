const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
app.use("/api", authRoutes); // <-- add this before other routes
const userRoutes = require("./routes/userRoutes");


app.use("/api/users", userRoutes);

connectDB();

app.get("/", (req, res) => {
    res.send("API is running...");
});

const User = require("./models/User");

app.get("/test-user", async (req, res) => {
    try {
        const user = new User({
            name: "Novanya",
            email: "novanya@example.com",
            password: "test123",
        });

        await user.save();
        console.log(`${user.name} created successfully!`); // ✅ log here
        res.send(user);
    } catch (error) {
        res.status(400).send(error.message);
    }
});


// Admin registration
app.post("/register-admin", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // 1️⃣ Check if admin already exists
        const existingAdmin = await User.findOne({ email });
        if (existingAdmin) {
            return res.status(400).json({ message: "Email already registered!" });
        }

        // 2️⃣ Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3️⃣ Create admin
        const admin = new User({
            name,
            email,
            password: hashedPassword,
            role: "admin", // explicitly set role
        });

        // 4️⃣ Save to DB
        await admin.save();

        res.status(201).json({ message: "Admin registered successfully!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post("/login-admin", async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1️⃣ Check if admin exists
        const admin = await User.findOne({ email, role: "admin" });
        if (!admin) {
            return res.status(400).json({ message: "Admin not found!" });
        }

        // 2️⃣ Compare password
        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password!" });
        }

        // 3️⃣ Generate JWT
        const token = jwt.sign(
            { id: admin._id, role: admin.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        // 4️⃣ Send response with token
        res.json({ token, message: "Admin logged in successfully!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});