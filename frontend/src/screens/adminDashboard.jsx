import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../components/navbar";
import { fetchAdminDashboard, deleteUser, deleteCategory, createCategory, updateCategory, } from "../slices/adminSlice";
import "../App.css";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);
export default function AdminDashboard() {
    const dispatch = useDispatch();
    const { users = [], posts = [], categories = [], loading, error } = useSelector((state) => state.admin);
    const { userInfo, token } = useSelector((state) => state.auth);
    const [categoryForm, setCategoryForm] = useState({ name: "", description: "" });
    const [editCategoryId, setEditCategoryId] = useState(null);
    useEffect(() => {
        dispatch(fetchAdminDashboard());
    }, [dispatch]);

    const handleDeleteUser = (id) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            dispatch(deleteUser(id));
        }
    };
    const handleRoleChange = (id, newRole) => {
        const updatedUser = { role: newRole };
        dispatch(updateUserRole({ id, updatedUser }));
    };
    const handleCategoryChange = (e) => {
        setCategoryForm({ ...categoryForm, [e.target.name]: e.target.value });
    };
    const handleCategorySubmit = (e) => {
        e.preventDefault();
        if (editCategoryId) {
            dispatch(updateCategory({ id: editCategoryId, category: categoryForm }));
            setEditCategoryId(null);
        } else {
            dispatch(createCategory(categoryForm));
        }
        setCategoryForm({ name: "", description: "" });
    };

    const handleEditCategory = (cat) => {
        setEditCategoryId(cat._id);
        setCategoryForm({ name: cat.name, description: cat.description });
    };
    const handleDeleteCategoryClick = (id) => {
        if (window.confirm("Are you sure you want to delete this category?")) {
            dispatch(deleteCategory(id));
        }
    };
    const userStats = {
        labels: ["Users", "Publishers", "Admins"],
        datasets: [
            {
                label: "Count",
                data: [
                    users.filter(u => u.role === "user").length,
                    users.filter(u => u.role === "publisher").length,
                    users.filter(u => u.role === "admin").length,
                ],
                backgroundColor: ["#36A2EB", "#FFCE56", "#FF6384"],
            },
        ],
    };
    const postStats = {
        labels: categories.map(cat => cat.name),
        datasets: [
            {
                label: "Posts per Category",
                data: categories.map(cat => posts.filter(p => p.category_id_fk?._id === cat._id).length),
                backgroundColor: "#4BC0C0",
            },
        ],
    };
    return (
        <>
            <Navbar />
            <div className="admin-dashboard">
                <div className="admin-dashboard-sidebar">
                    <div className="admin-sidebar-profile">
                        <img
                            src={userInfo?.profilePic ? `http://localhost:3000/images/${userInfo.profilePic}` : "/default-avatar.png"}
                            alt={userInfo?.name || "Admin"}
                        />
                        <h2>{userInfo?.name}</h2>
                        <p>{userInfo?.role}</p>
                    </div>
                    <div className="admin-sidebar-stats">
                        <div className="admin-stat-card"><h3>Total Users - {users.length}</h3></div>
                        <div className="admin-stat-card"><h3>Total Posts - {posts.length}</h3></div>
                        <div className="admin-stat-card"><h3>Total Categories - {categories.length}</h3></div>
                    </div>
                </div>
                <div className="admin-dashboard-main">
                    <h1 className="admin-dashboard-title">Admin Dashboard</h1>
                    <div className="charts-section">
                        <div className="chart-card">
                            <h4>User Distribution</h4>
                            <Bar data={userStats} options={{ responsive: true, plugins: { legend: { display: false } }, height: 150 }} />
                        </div>
                        <div className="chart-card">
                            <h4>Posts per Category</h4>
                            <Bar data={postStats} options={{ responsive: true, plugins: { legend: { display: false } }, height: 150 }} />
                        </div>
                    </div>
                    <h4>Users Management</h4>
                    <div className="admin-posts-sections">
                        <div className="admin-posts-cards-container">
                            {loading ? <p>Loading...</p> : error ? <p className="error-msg">{error}</p> :
                                users.length === 0 ? <p>No users yet.</p> :
                                    users.map(user => (
                                        <div className="admin-post-card" key={user._id}>
                                            <img
                                                src={user.profilePic ? `http://localhost:3000/images/${user.profilePic}` : "/default-avatar.png"}
                                                alt={user.name}
                                                className="admin-post-image"
                                            />
                                            <h5>{user.name}</h5>
                                            <p>Email: {user.email}</p>
                                            <p>
                                                Role: {user.role}
                                            </p>
                                            <div className="admin-post-actions">
                                                <button className="delete-btn" onClick={() => handleDeleteUser(user._id)}>Delete</button>
                                            </div>
                                        </div>
                                    ))
                            }
                        </div>
                    </div>
                    <h4>Categories Management</h4>
                    <div className="admin-posts-section">
                        {categories.map(cat => (
                            <div className="admin-post-card" key={cat._id}>
                                <h4>{cat.name}</h4>
                                <p>{cat.description}</p>
                                <div className="admin-post-actions">
                                    <button className="edit-btn" onClick={() => handleEditCategory(cat)}>Edit</button>
                                    <button className="delete-btn" onClick={() => handleDeleteCategoryClick(cat._id)}>Delete</button>
                                </div>

                            </div>
                        ))}
                    </div>
                    <form onSubmit={handleCategorySubmit} className="admin-blog-form">
                        <input
                            name="name"
                            value={categoryForm.name}
                            onChange={handleCategoryChange}
                            placeholder="Category Name"
                            required
                        />
                        <input
                            name="description"
                            value={categoryForm.description}
                            onChange={handleCategoryChange}
                            placeholder="Description"
                            required
                        />
                        <button type="submit" className="submit-btn">
                            {editCategoryId ? "Update" : "Add"} Category
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}

