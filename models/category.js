import mongoose from "mongoose";
let categorySchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true, 
      unique: true 
    },
    description: String,
  },
  { 
    timestamps: true 
  } 
);
let categoryModel=mongoose.model("Category", categorySchema);
export default categoryModel;