import React from "react";
import { FaHeart } from "react-icons/fa";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
const BlogCard = ({ blog, wishlistItems, onWishlistClick }) => {
  const { token } = useSelector((state) => state.auth);
  const isInWishlist = wishlistItems?.some(
    (item) => item.blog?._id === blog._id
  );
  const handleClick = () => {
    if (!token) {
      toast.warning("Please login to save post");
      return;
    }
    onWishlistClick(blog);
  };
  return (
    <div className="relative cursor-pointer">
      <img
        src={blog.blogImage}
        alt={blog.title}
        className="w-full h-[250px] rounded"
      />
      <button
        className="absolute top-2 right-2 p-2 rounded-full bg-black/40 hover:bg-red-500 transition-colors duration-300"
        onClick={handleClick}
      >
        <FaHeart
          className={`text-xl transition-colors duration-300 ${isInWishlist ? "text-red-500" : "text-gray-300 hover:text-white"
            }`}
        />
      </button>
      <h2 className="text-xl font-semibold mt-2">{blog.title}</h2>
    </div>
  );
};
export default BlogCard;
