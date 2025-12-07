import express from "express";
import { createReview, getReviewsByPost, updateReview, deleteReview } from "../controllers/review.js";
import { AuthenticateUser } from "../middleware/middleware.js";
const routes = express.Router();
routes.post("/create/review", AuthenticateUser, createReview);
routes.get("/get/review/:postid", getReviewsByPost);
routes.put("/update/review/:id", AuthenticateUser, updateReview);
routes.delete("/delete/review/:id", AuthenticateUser, deleteReview);
export default routes;