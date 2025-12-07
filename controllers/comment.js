import commentModel from "../models/comment.js";
import mongoose from "mongoose";
let createComment = async (req, res) => {
  try {
    let { content, post_id_fk } = req.body;
    if (!content || !post_id_fk) {
      return res.status(400).json({ success: false, message: "Content and post ID are required" });
    }
    let comment = await commentModel.create({
      content,
      post_id_fk,
      user_id_fk: req.user._id,
    });
    await comment.populate("user_id_fk", "name email");
    res.status(201).json({ success: true, comment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

let getCommentsByPost = async (req, res) => {
  try {
    const postId = req.params.postId ?? req.params.postid ?? req.query.postId;
    if (!postId) {
      return res.status(400).json({ success: false, message: "postId is required" });
    }

    const queryPostId = mongoose.Types.ObjectId.isValid(postId) ? postId : null;
    let comments = await commentModel
      .find({ post_id_fk: queryPostId })
      .populate("user_id_fk", "name email")
      .sort({ createdAt: -1 });

    res.json({ success: true, comments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

let deleteComment = async (req, res) => {
  try {
    let comment = await commentModel.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ success: false, message: "Comment not found" });
    }
    if (comment.user_id_fk.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied" });
    }
    await comment.deleteOne();
    res.json({ success: true, message: "Comment deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

let updateComment = async (req, res) => {
  try {
    const comment = await commentModel.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ success: false, message: "Comment not found" });
    }
    const { content } = req.body;
    if (!content) {
      return res.status(400).json({ success: false, message: "Content is required" });
    }
    comment.content = content;
    await comment.save();
    res.json({ success: true, comment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export { createComment, getCommentsByPost, deleteComment, updateComment };
