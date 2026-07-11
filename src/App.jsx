import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import TopBar from "./components/layout/Topbar";
import HomePage from "./pages/HomePage";
import { Route, Routes } from "react-router-dom";
import Destinations from "./pages/Destinations";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Footer from "./components/layout/Footer";

const App = () => {
  return (
    <Box>
      <TopBar />
      <Routes>
        <Route path="/Home" element={<HomePage />}></Route>
        <Route path="/Destinations" element={<Destinations />}></Route>
        <Route path="/About" element={<About />}></Route>
        <Route path="/Contact" element={<Contact />}></Route>
      </Routes>
      <Footer />

      <Routes>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
      </Routes>
    </Box>
  );
};

export default App;
