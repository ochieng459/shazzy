// src/components/AdminCategoryCard.jsx
import { useState } from "react";
import { supabase } from "../supabaseClient";
import AddProductForm from "../admin/AddProductForm";
import "./admincategery.css"; // make sure to integrate

export default function AdminCategoryCard({ title, items = [], onAdd, onRefresh }) {
  const [editProduct, setEditProduct] = useState(null);

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) {
      alert("Failed to delete product");
      console.error(error);
      return;
    }

    onRefresh();
  };

  return (
    <div className="admin-category-card">
      <div className="card-header">
        <h2>{title}</h2>
        <button className="add-btn" onClick={onAdd}>+ Add</button>
      </div>

      <div className="items-wrapper">
        {items.length === 0 && <p className="no-products">No products</p>}

        {items.map((item) => {
          const price =
            item.category?.toLowerCase() === "wholesale"
              ? item.wholesale_price
              : item.retail_price;

          return (
            <div key={item.id} className="product-item">
              <img src={item.image_url} alt={item.name} className="product-image" />
              <p className="product-name">{item.name}</p>
              <p className="product-price">KES {price || 0}</p>
              <div className="item-actions">
                <button className="edit-btn" onClick={() => setEditProduct(item)}>Edit</button>
                <button className="delete-btn" onClick={() => handleDelete(item.id)}>Delete</button>
              </div>
            </div>
          );
        })}
      </div>

      {editProduct && (
        <AddProductForm
          category={editProduct.category}
          product={editProduct}
          onClose={() => setEditProduct(null)}
          onAdded={() => {
            setEditProduct(null);
            onRefresh();
          }}
        />
      )}
    </div>
  );
}
