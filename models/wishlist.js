import mongoose from "mongoose";
const wishlistSchema = new mongoose.Schema(
    {
        user_id_fk: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        post_id_fk: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Post",
            required: true,
        },
    },
    {
        timestamps: true
    }
);
wishlistSchema.index(
    {
        user_id_fk: 1,
        post_id_fk: 1
    },
    {
        unique: true
    }
);
let wishlistModel = mongoose.model("Wishlist", wishlistSchema);
export default wishlistModel;
