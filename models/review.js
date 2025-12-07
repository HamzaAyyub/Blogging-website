import mongoose from "mongoose";
let reviewSchema = new mongoose.Schema(
    {
        rating: {
            type: Number,
            min: 1,
            max: 5,
            required: true,
        },
        content: {
            type: String,
            maxlength: 500,
        },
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
reviewSchema.index(
    {
        user_id_fk: 1,
        post_id_fk: 1
    },
    {
        unique: true
    }
);
let reviewModel = mongoose.model("Review", reviewSchema);
export default reviewModel;
