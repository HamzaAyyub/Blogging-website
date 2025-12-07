import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { fetchLatestPosts } from "../slices/latestSlice";
import { addWishlistItem, removeWishlistItem, fetchWishlist } from "../slices/wishlistSlice";
export default function LatestBlogs() {
  const dispatch = useDispatch();
  const { posts, page: reduxPage, totalPages, loading, error } = useSelector((state) => state.latest);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);
  const { token } = useSelector((state) => state.auth);
  const [currentPage, setCurrentPage] = useState(1);
  const [localSaved, setLocalSaved] = useState({});
  const BASE_URL = "http://localhost:3000";
  useEffect(() => {
    dispatch(fetchLatestPosts({ page: currentPage, limit: 3 }));
  }, [dispatch, currentPage]);
  useEffect(() => {
    if (token) dispatch(fetchWishlist());
  }, [dispatch, token]);
  useEffect(() => {
    const saved = {};
    (wishlistItems || []).forEach((item) => {
      const id = item?.post_id_fk?._id ?? item?.post_id_fk;
      if (id) saved[id] = true;
    });
    setLocalSaved(saved);
  }, [wishlistItems]);
  useEffect(() => {
    if (reduxPage !== currentPage) setCurrentPage(reduxPage);
  }, [reduxPage]);
  const goToPage = (p) => {
    if (p < 1 || p > totalPages) return;
    setCurrentPage(p);
  };
  const handleWishlistClick = async (post) => {
    if (!token) {
      toast.warning("Please login to save post");
      return;
    }
    const postId = post._id;
    const isSaved = !!localSaved[postId];
    setLocalSaved((prev) => ({ ...prev, [postId]: !isSaved }));
    try {
      if (isSaved) {
        await dispatch(removeWishlistItem({ wishlistItemId: postId })).unwrap();
        toast.info("Removed from wishlist");
      } else {
        await dispatch(addWishlistItem({ blogId: postId })).unwrap();
        toast.success("Added to wishlist");
      }
      dispatch(fetchWishlist());
    } catch (err) {
      setLocalSaved((prev) => ({ ...prev, [postId]: isSaved }));
      toast.error(err || "Something went wrong.");
    }
  };
  return (
    <div className="latest-wrapper">
      <div className="latest-header">
        <h2 className="latest-title">Latest Blogs</h2>
        <p className="latest-subtitle">Fresh insights, tutorials & trending reads</p>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="latest-grid">
        {!loading && posts?.length === 0 && <p>No blogs available</p>}
        {posts?.map((blog) => {
          const saved = localSaved[blog._id] ?? false;
          return (
            <div key={blog._id} className="latest-card">
              <div className="blog-img-wrapper" style={{ position: "relative" }}>
                <img
                  src={blog.image ? `${BASE_URL}/images/${blog.image}` : "/default-image.png"}
                  className="blog-img"
                  alt={blog.title}
                />
                <button
                  className="wishlist-btn"
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                  onClick={() => handleWishlistClick(blog)}
                >
                  <i
                    className={saved ? "fas fa-heart saved-heart" : "far fa-heart"}
                    style={{ fontSize: 22, color: saved ? "red" : "#fff" }}
                  />
                </button>
              </div>
              <div className="latest-info">
                <p className="blog-category">{blog.category_id_fk?.name || "No Category"}</p>
                <h3 className="blog-title">{blog.title}</h3>
                <p className="blog-desc">{(blog.content || "").slice(0, 120)}...</p>
                <Link to={`/blog/${blog._id}`} className="read-more">Read More</Link>
              </div>
            </div>
          );
        })}
      </div>
      <nav className="pagination" aria-label="Posts pagination" style={{ marginTop: 20, display: "flex", gap: 8, justifyContent: "center" }}>
        <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>Prev</button>
        {Array.from({ length: Math.max(totalPages, 1) }, (_, i) => i + 1).map(p => (
          <button key={p} onClick={() => goToPage(p)} style={{
            minWidth: 36, height: 36, borderRadius: 6,
            border: p === currentPage ? "2px solid #007bff" : "1px solid #ddd",
            background: p === currentPage ? "#e7f1ff" : "#fff",
            fontWeight: p === currentPage ? "700" : "400", cursor: "pointer"
          }}>
            {p}
          </button>
        ))}
        <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
      </nav>
    </div>
  );
}
