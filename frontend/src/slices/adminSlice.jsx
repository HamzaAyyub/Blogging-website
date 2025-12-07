import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const BASE_URL = "http://localhost:3000/api/v1";
export const fetchAdminDashboard = createAsyncThunk(
  "admin/fetchDashboard",
  async (_, { getState, rejectWithValue }) => {
    try {
      const { auth } = getState();
      const token = auth.token;
      const usersRes = await axios.get(`${BASE_URL}/get/users`, { headers: { Authorization: `Bearer ${token}` } });
      const postsRes = await axios.get(`${BASE_URL}/get/posts`);
      const categoriesRes = await axios.get(`${BASE_URL}/get/category`);
      return {
        users: usersRes.data.users,
        posts: postsRes.data.posts,
        categories: categoriesRes.data.categories,
      };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);
export const deleteUser = createAsyncThunk(
  "admin/deleteUser",
  async (id, { getState, rejectWithValue, dispatch }) => {
    try {
      const { auth } = getState();
      const token = auth.token;
      await axios.delete(`${BASE_URL}/delete/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      dispatch(fetchAdminDashboard());
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);
export const deleteCategory = createAsyncThunk(
  "admin/deleteCategory",
  async (id, { getState, rejectWithValue, dispatch }) => {
    try {
      const { auth } = getState();
      const token = auth.token;
      await axios.delete(`${BASE_URL}/delete/category/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      dispatch(fetchAdminDashboard());
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);
export const createCategory = createAsyncThunk(
  "admin/createCategory",
  async (category, { getState, rejectWithValue, dispatch }) => {
    try {
      const { auth } = getState();
      const token = auth.token;
      await axios.post(`${BASE_URL}/create/category`, category, { headers: { Authorization: `Bearer ${token}` } });
      dispatch(fetchAdminDashboard());
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);
export const updateCategory = createAsyncThunk(
  "admin/updateCategory",
  async ({ id, category }, { getState, rejectWithValue, dispatch }) => {
    try {
      const { auth } = getState();
      const token = auth.token;
      await axios.put(`${BASE_URL}/update/category/${id}`, category, { headers: { Authorization: `Bearer ${token}` } });
      dispatch(fetchAdminDashboard());
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);
const adminSlice = createSlice({
  name: "admin",
  initialState: {
    users: [],
    posts: [],
    categories: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminDashboard.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchAdminDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload.users;
        state.posts = action.payload.posts;
        state.categories = action.payload.categories;
      })
      .addCase(fetchAdminDashboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(deleteUser.fulfilled, (state) => { state.loading = false; })
      .addCase(deleteUser.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(deleteCategory.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(deleteCategory.fulfilled, (state) => { state.loading = false; })
      .addCase(deleteCategory.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(createCategory.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(createCategory.fulfilled, (state) => { state.loading = false; })
      .addCase(createCategory.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(updateCategory.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(updateCategory.fulfilled, (state) => { state.loading = false; })
      .addCase(updateCategory.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});
export default adminSlice.reducer;
