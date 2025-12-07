import postModel from "../models/post.js";
let createPost = async (req, res) => {
    try {
        const { title, content, category_id_fk } = req.body;
        if (!title || !content || !category_id_fk) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }
        const post = await postModel.create({
            title,
            content,
            category_id_fk,
            user_id_fk: req.user._id,
            image: req.file ? req.file.filename : "",
        });
        res.status(201).json({ success: true, post });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
let getAllPosts = async (req, res) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 3;
        const skip = (page - 1) * limit;
        const total = await postModel.countDocuments();
        const totalPages = Math.ceil(total / limit);
        const posts = await postModel.find()
            .populate("user_id_fk", "name email role profilePic")
            .populate("category_id_fk", "name")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);
        res.json({
            success: true,
            posts,
            page,
            limit,
            total,
            totalPages
        });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
let getPostById = async (req, res) => {
    try {
        const post = await postModel.findById(req.params.id)
            .populate("user_id_fk", "name email role")
            .populate("category_id_fk", "name");
        if (!post)
            return res.status(404).json({ success: false, message: "Post not found" });
        res.json({ success: true, post });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
let updatePost = async (req, res) => {
    try {
        const post = await postModel.findById(req.params.id);
        if (!post)
            return res.status(404).json({ success: false, message: "Post not found" });
        if (post.user_id_fk.toString() !== req.user._id.toString() && req.user.role !== "admin") {
            return res.status(403).json({ success: false, message: "Access denied" });
        }
        const { title, content, category_id_fk, isPublished } = req.body;
        if (title)
            post.title = title;
        if (content)
            post.content = content;
        if (category_id_fk)
            post.category_id_fk = category_id_fk;
        if (req.file) post.image = req.file.filename;
        await post.save();
        res.json({ success: true, post });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
let deletePost = async (req, res) => {
    try {
        const post = await postModel.findById(req.params.id);
        if (!post)
            return res.status(404).json({ success: false, message: "Post not found" });
        if (post.user_id_fk.toString() !== req.user._id.toString() && req.user.role !== "admin") {
            return res.status(403).json({ success: false, message: "Access denied" });
        }
        await post.deleteOne();
        res.json({ success: true, message: "Post deleted successfully" });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
export { createPost, getAllPosts, getPostById, updatePost, deletePost }