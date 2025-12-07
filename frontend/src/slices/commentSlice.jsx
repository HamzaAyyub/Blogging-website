import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
const API = "http://localhost:3000/api/v1";
const getTokenFromState = (getState) =>
  getState().auth?.token || localStorage.getItem("token") || null;
export const fetchCommentsByPost = createAsyncThunk(
  "comments/fetchByPost",
  async (postId, { getState, rejectWithValue }) => {
    try {      
      const res = await fetch(`${API}/get/comments?postId=${postId}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to fetch comments");
      return data.comments || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);
export const addComment = createAsyncThunk(
  "comments/add",
  async ({ postId, content }, { getState, rejectWithValue }) => {
    try {
      const token = getTokenFromState(getState);
      const res = await fetch(`${API}/create/comment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ post_id_fk: postId, content }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to add comment");
      return data.comment;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateComment = createAsyncThunk(
  "comments/update",
  async ({ id, content }, { getState, rejectWithValue }) => {
    try {
      const token = getTokenFromState(getState);
      const res = await fetch(`${API}/update/comment/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ content }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update comment");
      return data.comment;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);
export const deleteComment = createAsyncThunk(
  "comments/delete",
  async (id, { getState, rejectWithValue }) => {
    try {
      const token = getTokenFromState(getState);
      const res = await fetch(`${API}/delete/comment/${id}`, {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to delete comment");
      return id;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);
const commentSlice = createSlice({
  name: "comments",
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCommentsByPost.pending, (state) => { state.loading = true; })
      .addCase(fetchCommentsByPost.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCommentsByPost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addComment.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(addComment.rejected, (state, action) => { state.error = action.payload; })
      .addCase(updateComment.fulfilled, (state, action) => {
        const idx = state.items.findIndex(c => c._id === action.payload._id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        state.items = state.items.filter(c => c._id !== action.payload);
      });
  },
});

export default commentSlice.reducer;
