import express from "express";
import { addToWishlist, removeFromWishlist, getWishlist } from "../controllers/wishlist.js";
import { AuthenticateUser } from "../middleware/middleware.js";
const routes = express.Router();
routes.post("/create/wishlist", AuthenticateUser, addToWishlist);
routes.delete("/delete/wishlist/:id", AuthenticateUser, removeFromWishlist);
routes.get("/get/wishlists", AuthenticateUser, getWishlist);
export default routes;
