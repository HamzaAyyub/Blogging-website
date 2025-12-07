import express from "express";
import bodyparser from "body-parser";
import morgan from "morgan";
import cors from "cors";
import connectDB from "./config/connection.js";
import userRoutes from "./routes/user.js";
import postRoutes from "./routes/post.js";
import authRoutes from "./routes/auth.js";
import categoryRoutes from "./routes/category.js";
import commentRoutes from "./routes/comment.js";
import likeRoutes from "./routes/like.js";
import reviewRoutes from "./routes/review.js";
import wishlistRoutes from "./routes/wishlist.js";
import path from "path";
import { fileURLToPath } from "url";
const app = express();
const allowedOrigins = ["http://localhost:5173"];
app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));
app.use(express.json());
app.use(morgan("dev"));
app.use(bodyparser.urlencoded({ extended: true }));
app.use(bodyparser.json());
app.use('/api/v1', userRoutes);
app.use('/api/v1', postRoutes);
app.use('/api/v1', authRoutes);
app.use('/api/v1', categoryRoutes);
app.use('/api/v1', commentRoutes);
app.use('/api/v1', likeRoutes);
app.use('/api/v1', reviewRoutes);
app.use('/api/v1', wishlistRoutes);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/images", express.static(path.resolve("images")));
app.get("/server", (req, res) => {
  res.send("Hello World");
});
connectDB();
let port = 3000;
app.listen(port, () => {
  console.log(`Server is running on this ${port}`);
})