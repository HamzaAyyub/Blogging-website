import mongoose from "mongoose";
let postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: "",
  },
  user_id_fk: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  category_id_fk: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },
},
  {
    timestamps: true
  });
const postModel = mongoose.model("Post", postSchema);
export default postModel;
