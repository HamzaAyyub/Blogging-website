import mongoose from "mongoose";
let userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: [true, "Email already exists"],
    },
    password: {
      type: String,
      required: true,
      minlength: [8, "Password must be at least 8 characters long"],
    },
    contact: { type: String },
    profilePic: {
      type: String,
      default: "default.png",
    },
    role: {
      type: String,
      enum: ["reader", "publisher", "admin"],
      default: "reader",
    },
  },
  {
    timestamps: true
  }
);
let userModel = mongoose.model("User", userSchema);
export default userModel;
