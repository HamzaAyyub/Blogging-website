import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userModel from "../models/user.js";
import dotenv from "dotenv";
dotenv.config();
let signup = async (req, res) => {
  try {
    const { name, email, password, contact, role } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields required" });
    const existed = await userModel.findOne({ email });
    if (existed)
      return res.status(400).json({ message: "Email already exists" });
    if (!["reader", "publisher"].includes(role))
      return res.status(400).json({ message: "Invalid role" });
    const hashed = await bcrypt.hash(password, 10);
    const user = await userModel.create({ name, email, password: hashed, contact, role, profilePic: req.file ? req.file.filename : "default.png", });
    const token = jwt.sign(
      { _id: user._id, role: user.role },
      process.env.JWTSECRET,
      { expiresIn: "1h" }
    );
    return res.status(201).json({
      success: true,
      message: "User created",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profilePic: user.profilePic,
      },
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
let login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "All fields required" });
    const user = await userModel.findOne({ email });
    if (!user)
      return res.status(404).json({ message: "User not found" });
    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(401).json({ message: "Wrong credentials" });
    const token = jwt.sign(
      { _id: user._id, role: user.role },
      process.env.JWTSECRET,
      { expiresIn: "1h" }
    );
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: { _id: user._id, name: user.name, email: user.email, role: user.role, profilePic: user.profilePic, },
    });
  }
  catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
export { login, signup }