import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
const API = "http://localhost:3000/api/v1";
const getUserId = () => {
  const storedUser = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;
  return storedUser?._id || storedUser?.id;
};
export const loadUser = createAsyncThunk(
  "profile/load",
  async (_, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const userId = getUserId();
      if (!userId) throw new Error("User ID not found. Please login again.");

      const res = await fetch(`${API}/get/user/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      return data.user;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);
export const updateProfile = createAsyncThunk(
  "profile/update",
  async (formData, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const userId = getUserId();
      if (!userId)
        throw new Error("User ID not found. Please login again.");
      const res = await fetch(`${API}/update/${userId}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      return data.user;
    }
    catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);
export const deleteAccount = createAsyncThunk(
  "profile/delete",
  async (_, thunkAPI) => {
    try {
      const token = localStorage.getItem("token");
      const userId = getUserId();
      if (!userId) throw new Error("User ID not found. Please login again.");

      const res = await fetch(`${API}/delete/${userId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      return true;
    }
    catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);
const profileSlice = createSlice({
  name: "profile",
  initialState: {
    user: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loadUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteAccount.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteAccount.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
      })
      .addCase(deleteAccount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export default profileSlice.reducer;
