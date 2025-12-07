import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const BASE_URL = "http://localhost:3000/api/v1";
const getTokenFromState = (getState) =>
  getState().auth?.token || localStorage.getItem("token") || null;
const getUserIdFromState = (getState) =>
  getState().auth?.userInfo?.id ?? getState().auth?.userInfo?._id ?? null;
export const fetchLikesByPost = createAsyncThunk(
  "like/fetchLikesByPost",
  async (postId, { rejectWithValue }) => {
    try {
      const { data } = await axios.get(`${BASE_URL}/get/like/${postId}?t=${Date.now()}`);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);
export const likePost = createAsyncThunk(
  "like/likePost",
  async (postId, { getState, rejectWithValue }) => {
    try {
      const token = getTokenFromState(getState);
      const { data } = await axios.post(`${BASE_URL}/create/like`, { post_id_fk: postId }, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);
export const unlikePost = createAsyncThunk(
  "like/unlikePost",
  async (postId, { getState, rejectWithValue }) => {
    try {
      const token = getTokenFromState(getState);
      const { data } = await axios.delete(`${BASE_URL}/delete/like`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        data: { post_id_fk: postId },
      });
      return { ...data, userId: getUserIdFromState(getState) };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);
const likeSlice = createSlice({
  name: "like",
  initialState: { likes: [], totalLikes: 0, loading: false, error: null },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLikesByPost.pending, (state) => { state.loading = true; })
      .addCase(fetchLikesByPost.fulfilled, (state, action) => {
        state.loading = false;
        state.likes = action.payload.likes ?? [];
        state.totalLikes = action.payload.totalLikes ?? (action.payload.likes?.length ?? 0);
        state.error = null;
      })
      .addCase(fetchLikesByPost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(likePost.fulfilled, (state, action) => {
        if (action.payload?.like) {
          state.likes.push(action.payload.like);
          state.totalLikes = state.likes.length;
        }
      })
      .addCase(unlikePost.fulfilled, (state, action) => {
        const userId = action.payload?.userId;
        if (userId) {
          state.likes = state.likes.filter(like => (like.user_id_fk?._id ?? like.user_id_fk) !== userId);
          state.totalLikes = state.likes.length;
        }
        else {
          state.totalLikes = action.payload?.totalLikes ?? state.likes.length;
        }
      });
  },
});
export default likeSlice.reducer;
