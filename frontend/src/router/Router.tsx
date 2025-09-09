

import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Login from "../pages/Auth/Login/Login";
import Home from '../pages/Home/Home';
import Register from "../pages/Auth/Register/Register";
import MovieDetails from "../pages/Home/MovieDetails/MovieDetails";
import Profile from "../pages/Auth/Profile/profile";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="film/:id" element={<MovieDetails />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      <Route path="login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
};

export default AppRouter;
