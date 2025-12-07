import likeModel from "../models/like.js";
import mongoose from "mongoose"; let likePost = async (req, res) => {
  try {
    const { post_id_fk } = req.body;
    if (!post_id_fk) {
      return res.status(400).json({ success: false, message: "Post ID is required" });
    }
    const like = await likeModel.create({
      post_id_fk,
      user_id_fk: req.user._id,
    });
    await like.populate("user_id_fk", "name email");
    res.status(201).json({ success: true, message: "Post liked", like });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: "You already liked this post" });
    }
    res.status(500).json({ success: false, message: err.message });
  }
};

let unlikePost = async (req, res) => {
  try {
    const post_id_fk = req.body?.post_id_fk ?? req.query?.postId;
    if (!post_id_fk) {
      return res.status(400).json({ success: false, message: "Post ID is required" });
    }
    const result = await likeModel.findOneAndDelete({
      post_id_fk,
      user_id_fk: req.user._id,
    });
    if (!result) {
      return res.status(404).json({ success: false, message: "You have not liked this post" });
    }
    res.json({ success: true, message: "Post unliked" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

let getLikesByPost = async (req, res) => {
  try {
    const postId = req.params.postId ?? req.params.postid ?? req.query.postId;
    if (!postId) {
      return res.status(400).json({ success: false, message: "postId is required" });
    }
    const queryPostId = mongoose.Types.ObjectId.isValid(postId) ? postId : null;
    const likes = await likeModel
      .find({ post_id_fk: queryPostId })
      .populate("user_id_fk", "name email")
      .sort({ createdAt: -1 });
    res.json({ success: true, likes, totalLikes: likes.length });
  }
  catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export { likePost, unlikePost, getLikesByPost };
