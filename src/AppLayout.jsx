// src/AppLayout.jsx
import { useLocation } from "react-router-dom";
import Header from "./components/Header";


export default function AppLayout({ children }) {
  const location = useLocation();

  const isCartPage = location.pathname === "/cart";
  const isProductPage = location.pathname.startsWith("/product/");
  const isAdminPage = location.pathname.startsWith("/admin");

  const hideUI = isCartPage || isProductPage || isAdminPage;

  return (
    <>
      {!hideUI && <Header />}
      <main>{children}</main>
    </>
  );
}
