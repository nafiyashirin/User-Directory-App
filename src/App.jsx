import React from "react";
import { Routes, Route } from "react-router-dom";
import User from "./Components/User";
import UserDetails from "./Components/UserDetails";

function App() {
  return (
    
      <Routes>
        <Route path="/" element={<User />} />
        <Route path="/user/:id" element={<UserDetails />} />
      </Routes>
   
  );
}

export default App;
