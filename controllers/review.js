import reviewModel from "../models/review.js";
let createReview = async (req, res) => {
    try {
        const { rating, content, post_id_fk } = req.body;
        if (!rating || !post_id_fk) {
            return res.status(400).json({ success: false, message: "Rating and post ID are required" });
        }
        const review = await reviewModel.create({
            rating,
            content,
            post_id_fk,
            user_id_fk: req.user._id,
        });
        res.status(201).json({ success: true, message: "Review added", review });
    }
    catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({ success: false, message: "You have already reviewed this post" });
        }
        res.status(500).json({ success: false, message: err.message });
    }
};
let getReviewsByPost = async (req, res) => {
    try {
        const reviews = await reviewModel.find({ post_id_fk: req.params.postId })
            .populate("user_id_fk", "name email")
            .sort({ createdAt: -1 });
        res.json({ success: true, reviews, totalReviews: reviews.length });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
let updateReview = async (req, res) => {
    try {
        const review = await reviewModel.findById(req.params.id);
        if (!review) {
            return res.status(404).json({ success: false, message: "Review not found" });
        }
        if (review.user_id_fk.toString() !== req.user._id.toString() && req.user.role !== "admin") {
            return res.status(403).json({ success: false, message: "Access denied" });
        }
        const { rating, content } = req.body;
        if (rating)
            review.rating = rating;
        if (content)
            review.content = content;
        await review.save();
        res.json({ success: true, review });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
let deleteReview = async (req, res) => {
    try {
        const review = await reviewModel.findById(req.params.id);
        if (!review) {
            return res.status(404).json({ success: false, message: "Review not found" });
        }
        if (review.user_id_fk.toString() !== req.user._id.toString() && req.user.role !== "admin") {
            return res.status(403).json({ success: false, message: "Access denied" });
        }
        await review.deleteOne();
        res.json({ success: true, message: "Review deleted successfully" });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
export { createReview, getReviewsByPost, updateReview, deleteReview }