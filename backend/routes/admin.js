const bcrypt = require("bcrypt");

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