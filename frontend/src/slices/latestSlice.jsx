import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const API = "http://localhost:3000/api/v1";
export const fetchLatestPosts = createAsyncThunk(
  "latest/fetchLatestPosts",
  async ({ page = 1, limit = 3 } = {}, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`${API}/get/posts?page=${page}&limit=${limit}`);
      return data;
    }
    catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to load latest blogs");
    }
  }
);
const latestSlice = createSlice({
  name: "latest",
  initialState: {
    posts: [],
    page: 1,
    totalPages: 1,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLatestPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLatestPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload.posts || [];
        state.page = action.payload.page || 1;
        state.totalPages = action.payload.totalPages || 1;
      })
      .addCase(fetchLatestPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Error fetching posts";
      });
  },
});
export default latestSlice.reducer;
