import { useEffect, useState } from "react";
import AdminCategoryCard from "../components/AdminCategoryCard";
import AddProductForm from "./AddProductForm";
import { supabase } from "../supabaseClient";
import "./adminhome.css";

export default function AdminHome() {
  const [offers, setOffers] = useState([]);
  const [retailProducts, setRetailProducts] = useState([]);
  const [wholesaleProducts, setWholesaleProducts] = useState([]);
  const [openForm, setOpenForm] = useState(null); // offers | retail | wholesale

  const fetchOffers = async () => {
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("category", "offers");
    setOffers(data || []);
  };

  const fetchRetail = async () => {
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("category", "retail");
    setRetailProducts(data || []);
  };

  const fetchWholesale = async () => {
    const { data } = await supabase
      .from("products")
      .select("*")
      .eq("category", "wholesale");
    setWholesaleProducts(data || []);
  };

  useEffect(() => {
    fetchOffers();
    fetchRetail();
    fetchWholesale();
  }, []);

  const refreshAll = () => {
    fetchOffers();
    fetchRetail();
    fetchWholesale();
  };

  return (
    <div className="admin-home-container">
      <header className="admin-home-header">
        <h1>Admin Dashboard</h1>
      </header>

      <main className="admin-home-main">
        <AdminCategoryCard
          title="Offers"
          items={offers}
          onAdd={() => setOpenForm("offers")}
          onRefresh={refreshAll}
        />

        <AdminCategoryCard
          title="Retail"
          items={retailProducts}
          onAdd={() => setOpenForm("retail")}
          onRefresh={refreshAll}
        />

        <AdminCategoryCard
          title="Wholesale"
          items={wholesaleProducts}
          onAdd={() => setOpenForm("wholesale")}
          onRefresh={refreshAll}
        />
      </main>

      {openForm && (
        <AddProductForm
          category={openForm}
          onClose={() => setOpenForm(null)}
          onAdded={() => {
            refreshAll();
            setOpenForm(null);
          }}
        />
      )}
    </div>
  );
}
