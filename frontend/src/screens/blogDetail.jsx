import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { fetchBlogDetail } from "../slices/blogDetailSlice";
import { fetchLikesByPost, likePost, unlikePost } from "../slices/likeSlice";
import {
  fetchCommentsByPost,
  addComment,
  deleteComment,
} from "../slices/commentSlice";
import "../App.css";
export default function BlogDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { blog, loading, error } = useSelector((state) => state.blogDetail);
  const { likes, totalLikes } = useSelector((state) => state.like);
  const { items: comments } = useSelector((state) => state.comments);
  const { userInfo, token } = useSelector((state) => state.auth);
  const [comment, setComment] = useState("");
  const BASE_URL = "http://localhost:3000";
  useEffect(() => {
    dispatch(fetchBlogDetail(id));
    dispatch(fetchLikesByPost(id));
    dispatch(fetchCommentsByPost(id));
  }, [dispatch, id]);
  const handleLikeClick = async () => {
    if (!token)
      return toast.warning("Please login to like this post");
    const hasLiked = likes.some(
      (like) => (like.user_id_fk?._id ?? like.user_id_fk) === userInfo._id
    );
    try {
      if (hasLiked) {
        await dispatch(unlikePost(id)).unwrap();
        toast.info("Post unliked");
      } else {
        await dispatch(likePost(id)).unwrap();
        toast.success("Post liked");
      }
    } catch (err) {
      toast.error(err || "Something went wrong");
    }
  };
  const handleCommentSubmit = async () => {
    if (!token) return toast.warning("Please login to comment");
    if (!comment.trim()) return toast.warning("Comment cannot be empty");
    try {
      await dispatch(addComment({ postId: id, content: comment })).unwrap();
      setComment("");
      toast.success("Comment submitted");
    } catch (err) {
      toast.error(err || "Failed to submit comment");
    }
  };
  const handleDeleteComment = async (commentId) => {
    try {
      await dispatch(deleteComment(commentId)).unwrap();
      toast.info("Comment deleted");
    } catch (err) {
      toast.error(err || "Failed to delete comment");
    }
  };
  if (loading)
    return <p className="detail-loading">Loading...</p>;
  if (error)
    return <p className="detail-error">{error}</p>;
  if (!blog)
    return <p className="detail-error">Blog not found</p>;
  const userHasLiked = likes.some(
    (like) => (like.user_id_fk?._id ?? like.user_id_fk) === userInfo?._id
  );
  return (
    <>
      <Navbar />
      <div className="detail-container">
        <aside className="detail-left">
          <div className="left-box">
            <h3>Blog Info</h3>
            <p><strong>Category:</strong> {blog.category_id_fk?.name}</p>
            <p><strong>Published:</strong> {new Date(blog.createdAt).toLocaleDateString()}</p>
          </div>
          <div className="left-box engagement">
            <h3>User Engagement</h3>
            <button
              className={`like-btn ${userHasLiked ? "liked" : ""}`}
              onClick={handleLikeClick}
            >
              {userHasLiked ? "Liked" : "Like"} ({totalLikes})
            </button>
            <textarea
              className="comment-input"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write a comment..."
              rows={3}
            />
            <button className="submit-comment-btn" onClick={handleCommentSubmit}>
              Submit Comment
            </button>
            <div className="comments-list">
              <h4>Comments ({comments.length})</h4>
              {comments.map((c) => {
                const commentOwnerId = c.user_id_fk?._id || c.user_id_fk;
                const currentUserId = userInfo?._id || userInfo?.id;
                return (
                  <div key={c._id} className="comment-item">
                    <div className="comment-left">

                      <div className="comment-body">
                        <div className="comment-header">
                          <p>{c.content} ({c.user_id_fk?.name || "User"}) </p>
                        </div>
                      </div>
                    </div>
                    {currentUserId && currentUserId === commentOwnerId && (
                      <button
                        className="delete-comment-btn"
                        onClick={() => handleDeleteComment(c._id)}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        <div className="detail-wrapper">
          <h1 className="detail-title">{blog.title}</h1>
          {blog.image && (
            <img
              src={`${BASE_URL}/images/${blog.image}`}
              className="detail-main-img"
              alt={blog.title}
            />
          )}
          <div className="detail-content">
            <h2 id="intro" className="content-heading">Introduction</h2>
            <p className="detail-para">{blog.content}</p>

            <h2 id="discussion" className="content-heading">Main Discussion</h2>
            <p className="detail-para">
              In this section, we explore the key ideas behind the topic,
              discussing advantages, challenges, and real-world examples.
            </p>

            <h2 id="insights" className="content-heading">Trends & Insights</h2>
            <p className="detail-para">
              Here, we highlight emerging trends and insights, analyzing data and expert opinions to provide actionable takeaways.
            </p>
            <h2 id="conclusion" className="content-heading">Conclusion</h2>
            <p className="detail-para">
              We summarize the main points, reiterate the importance of the topic, and leave readers with final recommendations or questions.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
