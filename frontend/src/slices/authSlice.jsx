import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const { data } = await axios.post("http://localhost:3000/api/v1/login", {
        email,
        password,
      });
      if (!data.success) 
      throw new Error(data.message || "Login failed");
      localStorage.setItem("token", data.token);
      localStorage.setItem(
        "user",
        JSON.stringify({ name: data.user.name, role: data.user.role, id: data.user._id,  profilePic: data.user.profilePic })
      );
      return { token: data.token, user: { name: data.user.name, role: data.user.role, id: data.user._id } };
    } 
    catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);
export const signupUser = createAsyncThunk(
  "auth/signupUser",
  async ({ name, email, password, contact, role, profilePic }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("contact", contact);
      formData.append("role", role);
      if (profilePic) formData.append("profilePic", profilePic);
      const { data } = await axios.post(
        "http://localhost:3000/api/v1/register",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      if (!data.success) throw new Error(data.message || "Signup failed");
      localStorage.setItem("token", data.token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: data.user.name,
          role: data.user.role,
          id: data.user._id,
          profilePic: data.user.profilePic,
        })
      );
      return {
        token: data.token,
        user: {
          name: data.user.name,
          role: data.user.role,
          id: data.user._id,
          profilePic: data.user.profilePic,
        },
      };
    } 
    catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);
const storedUser = localStorage.getItem("user")
  ? JSON.parse(localStorage.getItem("user"))
  : null;
const storedToken = localStorage.getItem("token") || null;
const initialState = {
  userInfo: storedUser,
  token: storedToken,
  loading: false,
  error: null,
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    signout: (state) => {
      state.userInfo = null;
      state.token = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.userInfo = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
        
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(signupUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false;
        state.userInfo = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export const { signout } = authSlice.actions;
export default authSlice.reducer;
