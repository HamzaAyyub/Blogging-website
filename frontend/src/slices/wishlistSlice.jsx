import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const BASE_URL = import.meta.env.VITE_API_PORT || "http://localhost:3000";
const getAuthToken = (getState) => {
  const state = getState();
  return state?.auth?.token || localStorage.getItem("token");
};
export const fetchWishlist = createAsyncThunk(
  "wishlist/fetchWishlist",
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getAuthToken(getState);
      const response = await axios.get(`${BASE_URL}/api/v1/get/wishlists`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        withCredentials: true,
      });
      return Array.isArray(response.data) ? response.data : response.data?.wishlist || [];
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch wishlist");
    }
  }
);
export const addWishlistItem = createAsyncThunk(
  "wishlist/addWishlistItem",
  async ({ blogId }, { getState, rejectWithValue }) => {
    try {
      const token = getAuthToken(getState);
      const response = await axios.post(
        `${BASE_URL}/api/v1/create/wishlist`,
        { post_id_fk: blogId }, 
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          withCredentials: true,
        }
      );
      return response.data.wishlistItem; 
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to add item");
    }
  }
);
export const removeWishlistItem = createAsyncThunk(
  "wishlist/removeWishlistItem",
  async ({ wishlistItemId }, { getState, rejectWithValue }) => {
    try {
      const token = getAuthToken(getState);
      await axios.delete(`${BASE_URL}/api/v1/delete/wishlist/${wishlistItemId}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        withCredentials: true,
      });
      return { wishlistItemId };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to remove item");
    }
  }
);
const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.items = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(addWishlistItem.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(removeWishlistItem.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (item) => item._id !== action.payload.wishlistItemId
        );
      });
  },
});
export default wishlistSlice.reducer;
