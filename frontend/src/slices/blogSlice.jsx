import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const API = "http://localhost:3000/api/v1";
const getAuthToken = (getState) => {
  const stateToken = getState().auth.token;
  const storageToken = localStorage.getItem("token");
  return stateToken || storageToken;
};
export const fetchPublisherPosts = createAsyncThunk(
  "posts/fetchPublisherPosts",
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getAuthToken(getState);
      const { data } = await axios.get(`${API}/get/posts`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data.posts;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch posts");
    }
  }
);
export const createPublisherPost = createAsyncThunk(
  "posts/createPublisherPost",
  async ({ formData }, { getState, rejectWithValue }) => {
    try {
      const token = getAuthToken(getState);
      const { data } = await axios.post(`${API}/create/post`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      return data.post;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to create post");
    }
  }
);
export const updatePublisherPost = createAsyncThunk(
  "posts/updatePublisherPost",
  async ({ id, formData }, { getState, rejectWithValue }) => {
    try {
      const token = getAuthToken(getState);
      const { data } = await axios.put(`${API}/update/post/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      return data.post;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to update post");
    }
  }
);
export const deletePublisherPost = createAsyncThunk(
  "posts/deletePublisherPost",
  async (id, { getState, rejectWithValue }) => {
    try {
      const token = getAuthToken(getState);
      await axios.delete(`${API}/delete/post/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to delete post");
    }
  }
);
const blogSlice = createSlice({
  name: "publisherPosts",
  initialState: { posts: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPublisherPosts.pending, 
      (state) => { state.loading = true; })
      .addCase(fetchPublisherPosts.fulfilled, 
      (state, action) => { state.loading = false; state.posts = action.payload; })
      .addCase(fetchPublisherPosts.rejected, 
      (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(createPublisherPost.fulfilled, 
      (state, action) => { state.posts.push(action.payload); })
      .addCase(updatePublisherPost.fulfilled, 
      (state, action) => { const index = state.posts.findIndex(p => p._id === action.payload._id);
        if (index !== -1) state.posts[index] = action.payload;
      })
      .addCase(deletePublisherPost.fulfilled, (state, action) => {
        state.posts = state.posts.filter(p => p._id !== action.payload);
      });
  },
});
export default blogSlice.reducer;