import mongoose from "mongoose";
let likeSchema = new mongoose.Schema(
  {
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
likeSchema.index({ user_id_fk: 1, post_id_fk: 1 },
  {
    unique: true
  });
let likeModel = mongoose.model("Like", likeSchema);
export default likeModel;