import express from "express";
import { login, signup } from "../controllers/auth.js";
import { upload } from "../utils/multer.js";
const route = express.Router();
route.post("/register", upload.single("profilePic"), signup);
route.post("/login", login);
export default route;