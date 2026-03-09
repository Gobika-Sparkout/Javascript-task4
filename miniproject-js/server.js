const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); 
app.use(bodyParser.json()); 

// In-memory user storage
let users = [];

// POST API for signup
app.post("/api/signup", (req, res) => {
    const { name, email, password } = req.body;

    // Backend validation
    if(!name || !email || !password){
        return res.status(400).json({ message: "All fields are required" });
    }

    if(password.length < 6){
        return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    // Check if email already exists
    const userExists = users.find(user => user.email === email);
    if(userExists){
        return res.status(400).json({ message: "Email already registered" });
    }

    // Save user in memory
    users.push({ name, email, password });

    // Return success message
    res.status(200).json({ message: "User registered successfully" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});