import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWishlist, removeWishlistItem } from "../slices/wishlistSlice";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
export default function WishlistScreen() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: wishlistItems, loading } = useSelector((state) => state.wishlist);
  const { userInfo, token } = useSelector((state) => state.auth);
  const BASE_URL = "http://localhost:3000";
  useEffect(() => {
    if (!token) {
      toast.warning("Please login to see wishlist");
      navigate("/signin");
      return;
    }
    dispatch(fetchWishlist());
  }, [dispatch, token, navigate]);
  const handleRemove = async (postId) => {
    try {
      await dispatch(removeWishlistItem({ wishlistItemId: postId })).unwrap();
      toast.info("Removed from wishlist");
      dispatch(fetchWishlist());
    } catch (err) {
      toast.error(err || "Failed to remove post");
    }
  };
  if (!token)
    return null;
  return (
    <>
      <Navbar />
      <div className="wishlist-container">
        <div className="wishlist-left">
          <div className="left-box">
            <h3>My Wishlist</h3>
            <ul className="toc-list">
              <li>Total Items: {wishlistItems.length}</li>
            </ul>
          </div>
        </div>
        <div className="wishlist-main">
          <div className="detail-title">Saved Blogs</div>
          <div className="wishlist-table">
            {wishlistItems.map((w) => {
              const post = w.post_id_fk;
              return (
                <div className="table-row" key={w._id}>
                  <img src={post?.image ? `${BASE_URL}/images/${post.image}` : "/default-image.png"} alt={post?.title || "Blog"} />
                  <div>
                    <h4>{post?.title || "Untitled"}</h4>
                    <p>{(post?.content || "").slice(0, 100)}...</p>
                  </div>
                  <div className="wishlist-actions">
                    <Link to={`/blog/${post?._id ?? post}`}>Read Post</Link>
                    <button onClick={() => handleRemove(post?._id ?? post)}>Remove</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
