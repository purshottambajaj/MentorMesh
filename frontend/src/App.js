import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";

import { AuthContext } from "./context/AuthContext";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import Admin from "./pages/AdminDashboard";

import "./styles/main.css";


function App() {

  const { user } = useContext(AuthContext);


  return (

    <BrowserRouter>

      <Navbar />


      <Routes>


        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />


        <Route
          path="/student"
          element={
            user?.role === "student"
              ? <StudentDashboard />
              : <Navigate to="/login" replace />
          }
        />


        <Route
          path="/teacher"
          element={
            user?.role === "teacher"
              ? <TeacherDashboard />
              : <Navigate to="/login" replace />
          }
        />


        <Route
          path="/admin"
          element={
            user?.role === "admin"
              ? <Admin />
              : <Navigate to="/login" replace />
          }
        />


        <Route path="*" element={<Navigate to="/" />} />


      </Routes>

    </BrowserRouter>
  );
}

export default App;
