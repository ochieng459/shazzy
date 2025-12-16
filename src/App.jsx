// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";

// Admin pages
import AdminLogin from "./admin/AdminLogin";
import AdminHome from "./admin/AdminHome";
import AddProductForm from "./admin/AddProductForm";

import AppLayout from "./AppLayout";

export default function App() {
  return (
    <Routes>
      {/* Redirect root to login */}
      <Route path="/" element={<Navigate to="/admin/login" replace />} />

      {/* Public / NOT wrapped in AppLayout */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* AUTH PAGES — wrapped in AppLayout */}
      <Route
        path="/admin/home"
        element={
          <AppLayout>
            <AdminHome />
          </AppLayout>
        }
      />

      <Route
        path="/admin/add-product"
        element={
          <AppLayout>
            <AddProductForm />
          </AppLayout>
        }
      />
    </Routes>
  );
}
