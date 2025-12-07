import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../components/navbar";
import axios from "axios";
import { Editor } from "@tinymce/tinymce-react";
import { fetchPublisherPosts, createPublisherPost, updatePublisherPost, deletePublisherPost, } from "../slices/blogSlice";
import "../App.css";
export default function PublisherDashboard() {
  const dispatch = useDispatch();
  const { posts = [], loading, error } = useSelector((state) => state.publisherPosts);
  const { userInfo, token } = useSelector((state) => state.auth);
  const [form, setForm] = useState({
    title: "",
    content: "",
    category_id_fk: "",
    image: null,
  });
  const [editId, setEditId] = useState(null);
  const [categories, setCategories] = useState([]);
  const [preview, setPreview] = useState(null);
  const BASE_URL = "http://localhost:3000";
  useEffect(() => {
    if (userInfo?.role === "publisher") dispatch(fetchPublisherPosts());
  }, [dispatch, userInfo]);
  useEffect(() => {
    if (!token) return;
    axios
      .get(`${BASE_URL}/api/v1/get/category`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setCategories(res.data.categories || []))
      .catch(() => setCategories([]));
  }, [token]);
  const handleChange = (e) => {
    if (e.target.name === "image") {
      const file = e.target.files[0];
      setForm({ ...form, image: file });
      setPreview(URL.createObjectURL(file));
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("content", form.content);
    formData.append("category_id_fk", form.category_id_fk);
    if (form.image) formData.append("image", form.image);

    if (editId) {
      await dispatch(updatePublisherPost({ id: editId, formData }));
      setEditId(null);
    } else {
      await dispatch(createPublisherPost({ formData }));
    }

    setForm({ title: "", content: "", category_id_fk: "", image: null });
    setPreview(null);
  };

  const handleEdit = (post) => {
    setEditId(post._id);
    setForm({
      title: post.title,
      content: post.content,
      category_id_fk: post.category_id_fk?._id || "",
      image: null,
    });
    setPreview(post.image ? `${BASE_URL}/images/${post.image}` : null);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this blog?")) {
      await dispatch(deletePublisherPost(id));
    }
  };
  return (
    <>
      <Navbar />
      <div className="publisher-dashboard">
        <div className="dashboard-sidebar">
          <div className="sidebar-profile">
            <img
              src={
                userInfo?.profilePic
                  ? `${BASE_URL}/images/${userInfo.profilePic}`
                  : "/default-avatar.png"
              }
              alt={userInfo?.name || "Publisher"}
            />
            <h2>{userInfo?.name}</h2>
            <p>{userInfo?.role}</p>
          </div>
          <div className="sidebar-stats">
            <div className="stat-card">
              <h3>Total Posts - {posts.length}</h3>
            </div>
            <div className="stat-card">
              <h3>
                Total Likes - {posts.reduce((sum, p) => sum + (p.likes || 0), 0)}
              </h3>
            </div>
            <div className="stat-card">
              <h3>
                Total Comments -{" "}
                {posts.reduce((sum, p) => sum + (p.comments?.length || 0), 0)}
              </h3>
            </div>
          </div>
        </div>
        <div className="dashboard-main">
          <h1 className="dashboard-title">Your Posts</h1>
          <div className="posts-section">
            {loading ? (
              <p>Loading...</p>
            ) : error ? (
              <p className="error-msg">{error}</p>
            ) : posts.length === 0 ? (
              <p>No posts yet.</p>
            ) : (
              posts.map((post) => (
                <div className="post-card" key={post._id}>
                  {post.image && (
                    <img
                      src={`${BASE_URL}/images/${post.image}`}
                      alt={post.title}
                      className="post-image"
                    />
                  )}
                  <h4>{post.title}</h4>
                  <div
                    className="post-content-preview"
                    dangerouslySetInnerHTML={{
                      __html:
                        post.content.length > 100
                          ? post.content.substring(0, 100) + "..."
                          : post.content,
                    }}
                  ></div>

                  <div className="post-stats">
                    <span> {post.likes || 0} Likes</span>
                    <span>{post.comments?.length || 0} Comments</span>
                  </div>
                  <div className="post-actions">
                    <button className="edit-btn" onClick={() => handleEdit(post)}>
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(post._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
          <form className="blog-form" onSubmit={handleSubmit}>
            <h3>{editId ? "Edit Blog" : "Add New Blog"}</h3>
            <input
              className="form-input"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Blog Title"
              required
            />
            <div
              style={{
                margin: "0 2px",
                borderRadius: "8px",
                padding: "10px",
              }}>
              <Editor
                apiKey="29e25a97c887hbtn7ny259xkubvx4knvfatj6uqkbtehr1no"
                value={form.content}
                onEditorChange={(content) => setForm({ ...form, content })}
                init={{
                  height: 250,
                  menubar: false,
                  branding: false,
                  statusbar: false,
                  forced_root_block: "",

                  plugins: [
                    "advlist autolink lists link image charmap print preview anchor",
                    "searchreplace visualblocks code fullscreen",
                    "insertdatetime media table paste code help wordcount",
                  ],
                  toolbar:
                    "undo redo | formatselect | bold italic backcolor | " +
                    "alignleft aligncenter alignright alignjustify | " +
                    "bullist numlist outdent indent | removeformat | help",
                }}
              />
            </div>
            <select className="form-input" name="category_id_fk" value={form.category_id_fk} onChange={handleChange} required >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
            <input type="file" accept="image/*" name="image" onChange={handleChange} className="form-input" />
            {preview && <img src={preview} alt="Preview" className="preview-image" />}
            <button className="publisher-submit-btn" type="submit">
              {editId ? "Update" : "Add"} Blog
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
