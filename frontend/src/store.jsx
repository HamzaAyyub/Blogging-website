import { configureStore } from '@reduxjs/toolkit';
import authReducer from "./slices/authSlice";
import blogReducer from "./slices/blogSlice";
import latestReducer from "./slices/latestSlice";
import profileReducer from "./slices/profileSlice";
import blogDetailReducer from "./slices/blogDetailSlice";
import adminReducer from "./slices/adminSlice";
import wishlistReducer from "./slices/wishlistSlice";
import likeReducer from "./slices/likeSlice";
import commentReducer from "./slices/commentSlice";
const store = configureStore({
  reducer: {
    auth: authReducer,
    publisherPosts: blogReducer,
    latest: latestReducer,
    profile: profileReducer,
    blogDetail: blogDetailReducer,
    admin: adminReducer,
    wishlist: wishlistReducer,
    like: likeReducer,
    comments: commentReducer,
  },
});
export default store;
