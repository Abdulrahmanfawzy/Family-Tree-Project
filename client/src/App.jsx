import React from "react";
import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import Signup from "./components/auth/Signup/Signup";
import Login from "./components/auth/Login/Login";
import ForgetPassword from "./components/auth/ForgetPassword/ForgetPassword";
import ResetPassword from "./components/auth/ResetPassword/ResetPassword";
import Layout from "./layout/Layout";
import { ToastContainer } from "react-toastify";
import ConfirmEmail from "./components/auth/confirmEmail/confirmEmail";
import Profile from "./pages/Profile/Profile";
import Account from "./pages/Profile/Account";
import ChangePassword from "./pages/Profile/ChangePassword";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="signup" element={<Signup />} />
          <Route path="login" element={<Login />} />
          <Route path="forgetpassword" element={<ForgetPassword />} />
          <Route path="confirmEmail/:token" element={<ConfirmEmail />} />
          <Route path="resetPass/:token" element={<ResetPassword />} />
          <Route path="profile" element={<Profile />}>
            <Route path="account" element={<Account />} />
            <Route path="changePassword" element={<ChangePassword />} />
          </Route>
        </Route>
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  );
}
