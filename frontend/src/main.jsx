import Login from "./pages/Login";
import React from "react";
import ReactDOM from "react-dom/client";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import "./index.css";

import App from "./App";
import Admin from "./pages/Admin";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <BrowserRouter>

      <Routes>
        <Route
  path="/login"
  element={<Login />}
/>

        <Route
          path="/"
          element={<App />}
        />

       <Route
  path="/admin"
  element={
    localStorage.getItem("isAdmin") === "true"
      ? <Admin />
      : <Login />
  }
/>

      </Routes>

    </BrowserRouter>

  </React.StrictMode>
);