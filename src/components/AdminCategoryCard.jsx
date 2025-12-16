// src/components/AdminCategoryCard.jsx
import { useState } from "react";
import { supabase } from "../supabaseClient";
import AddProductForm from "../admin/AddProductForm";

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
    <div style={styles.card}>
      <div style={styles.header}>
        <h2>{title}</h2>
        <button style={styles.addBtn} onClick={onAdd}>+ Add</button>
      </div>

      <div style={styles.itemsWrapper}>
        {items.length === 0 && <p>No products</p>}

        {items.map((item) => {
          // Determine which price to show
          const price =
            item.category?.toLowerCase() === "wholesale"
              ? item.wholesale_price
              : item.retail_price;

          return (
            <div key={item.id} style={styles.item}>
              <img
                src={item.image_url}
                alt={item.name}
                style={styles.image}
              />

              <p style={styles.name}>{item.name}</p>
              <p>KES {price || 0}</p>

              <div style={styles.actions}>
                <button
                  style={styles.editBtn}
                  onClick={() => setEditProduct(item)}
                >
                  Edit
                </button>

                <button
                  style={styles.deleteBtn}
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Form */}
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

const styles = {
  card: {
    padding: "20px",
    marginBottom: "30px",
    borderRadius: "10px",
    background: "#3f1769ff",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
  },
  addBtn: {
    background: "#6d28d9",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "5px",
    cursor: "pointer",
  },
  itemsWrapper: {
    display: "flex",
    gap: "10px",
    overflowX: "auto",
  },
  item: {
    minWidth: "180px",
    padding: "10px",
    background: "#169aceff",
    borderRadius: "8px",
    border: "1px solid #ddd",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "120px",
    objectFit: "cover",
    borderRadius: "6px",
  },
  name: {
    fontWeight: "bold",
    margin: "8px 0 4px",
  },
  actions: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    marginTop: "8px",
  },
  editBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "5px",
    borderRadius: "4px",
    cursor: "pointer",
  },
  deleteBtn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "5px",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
