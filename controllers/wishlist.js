import wishlistModel from "../models/wishlist.js";
let addToWishlist = async (req, res) => {
  try {
    const { post_id_fk } = req.body;
    if (!post_id_fk)
      return res.status(400).json({ success: false, message: "Post ID is required" });
    let wishlistItem = await wishlistModel.create({
      post_id_fk,
      user_id_fk: req.user._id,
    });
    await wishlistItem.populate("post_id_fk", "title content image");
    res.status(201).json({ success: true, message: "Post added to wishlist", wishlistItem });
  }
  catch (err) {
    if (err.code === 11000)
      return res.status(400).json({ success: false, message: "Post already in wishlist" });
    res.status(500).json({ success: false, message: err.message });
  }
};
let removeFromWishlist = async (req, res) => {
  try {
    const post_id_fk = req.params.id;
    const result = await wishlistModel.findOneAndDelete({
      post_id_fk,
      user_id_fk: req.user._id,
    });
    if (!result) return res.status(404).json({ success: false, message: "Post not in wishlist" });
    res.json({ success: true, message: "Post removed from wishlist" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
let getWishlist = async (req, res) => {
  try {
    const wishlist = await wishlistModel
      .find({ user_id_fk: req.user._id })
      .populate("post_id_fk", "title content image")
      .sort({ createdAt: -1 });

    res.json({ success: true, wishlist, totalItems: wishlist.length });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
export { addToWishlist, removeFromWishlist, getWishlist };
