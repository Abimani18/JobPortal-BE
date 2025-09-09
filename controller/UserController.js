const User = require("../model/UserModel");
const bcrypt = require("bcrypt");
const JWT = require("jsonwebtoken");
const Config = require("../utils/Config");

const UserController = {
   register:async(req,res)=>{
    try {
      const {email, name, password, role } = req.body;
      if (!email || !password || !name) {
        return res.status(400).json({ message: "missing required feilds" });
      }
      const user = await User.findOne({email});
      if (user) {
        return res.status(409).json({ message: "user already exists" });
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = new User({
        email,
        name,
        password:hashedPassword,
        role:role || "user"
      });
      await newUser.save();
      res.status(201).json({ message: "user created successfully", newUser });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
   },
   login:async(req,res)=>{
     try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found!" });

    // Check role
    if (user.role !== "admin") {
      return res.status(403).json({ message: "Access denied: Not an admin" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Generate token
    const token = JWT.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || "yourSecretKey",
      { expiresIn: "1h" }
    );

    res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
   },
  
}

module.exports = UserController;