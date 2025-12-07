import userModel from "../models/user.js";
import bcrypt from "bcryptjs";
let getUsers = async (req, res) => {
  try {
    const users = await userModel.find().select("-password");
    res.status(200).json({ success: true, users });
  }
  catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
let getUser = async (req, res) => {
  try {
    const user = await userModel.findById(req.params.id).select("-password");
    if (!user)
      return res.status(404).json({ success: false, message: "User not found" });
    res.json({ success: true, user });
  }
  catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
let updateUser = async (req, res) => {
  try {
    const { name, email, contact, password } = req.body;
    const user = await userModel.findById(req.params.id);
    if (!user)
      return res.status(404).json({ success: false, message: "User not found" });
    if (name)
      user.name = name;
    if (email)
      user.email = email;
    if (contact)
      user.contact = contact;
    if (password !== "") {
      user.password = await bcrypt.hash(password, 10);
    }
    if (req.file) {
      user.profilePic = req.file.filename;
    }
    await user.save();
    const safe = user.toObject();
    delete safe.password;
    res.json({ success: true, user: safe });
  }
  catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
let deleteUser = async (req, res) => {
  try {
    await userModel.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "User removed" });
  }
  catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
export { getUsers, getUser, updateUser, deleteUser }