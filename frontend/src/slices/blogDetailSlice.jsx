import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const API = "http://localhost:3000/api/v1";
const getAuthToken = (getState) => {
  const stateToken = getState().auth?.token;
  const storageToken = localStorage.getItem("token");
  return stateToken || storageToken;
};
export const fetchBlogDetail = createAsyncThunk(
  "blogDetail/fetchBlogDetail",
  async (id, { getState, rejectWithValue }) => {
    try {
      const token = getAuthToken(getState);
      const { data } = await axios.get(`${API}/get/post/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data.post;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch blog detail");
    }
  }
);
const blogDetailSlice = createSlice({
  name: "blogDetail",
  initialState: { blog: null, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBlogDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.blog = action.payload;
      })
      .addCase(fetchBlogDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export default blogDetailSlice.reducer;
