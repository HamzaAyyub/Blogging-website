import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Signin from './screens/signin';
import Signup from './screens/signup';
import HomeScreen from "./screens/homeScreen";
import PublisherDashboard from "./screens/PublisherDashboard";
import ProfileScreen from './screens/profileScreen';
import BlogDetail from "./screens/blogDetail";
import AdminDashboard from './screens/adminDashboard';
import Wishlist from "./screens/wishlistScreen";
import './App.css';
function App() {
  return (
    <div className="grid-container">
      <main>
        <Routes>
           <Route path="/" element={<HomeScreen />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
           <Route path="/publisher/dashboard" element={<PublisherDashboard   />} />
           <Route path="/profile/:id" element={<ProfileScreen />} />
           <Route path="/blog/:id" element={<BlogDetail />} />
            <Route path="/admin/dashboard" element={<AdminDashboard/>} /> 
            <Route path="/wishlist/screen" element={<Wishlist/>} /> 
        </Routes>
      </main>
    </div>
  );
}
export default App;
