import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import UserModel from "../models/user.js";
dotenv.config();
let AuthenticateUser = async (req, res, next) => {
  try {
    if (!req.headers.authorization || !req.headers.authorization.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ success: false, message: "Please login first" });
    }
    const token = req.headers.authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWTSECRET);
    const user = await UserModel.findById(decoded._id);
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "User not found" });
    }
    req.user = user;
    next();
  }
  catch (error) {
    return res
      .status(500)
      .json({ success: false, message: error.message });
  }
};
let AuthorizeRole = (role) => {
  return (req, res, next) => {
    try {
      if (req.user.role !== role) {
        return res.status(403).json({ message: "Access denied" });
      }
      next();
    }
    catch (error) {
      console.error("Error in AuthorizeRole:", error);
    }
  };
};
export { AuthenticateUser, AuthorizeRole }