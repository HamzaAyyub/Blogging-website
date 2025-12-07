import mongoose from "mongoose";
let commentSchema = new mongoose.Schema(
  {
    content: { 
      type: String, 
      required: true 
  },
    post_id_fk: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
      required: true,
    },
    user_id_fk: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { 
    timestamps: true 
  }
);
let commentModel= mongoose.model("Comment", commentSchema);
export default commentModel;
