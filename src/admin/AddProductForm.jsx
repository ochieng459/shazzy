// src/admin/AddProductForm.jsx
import { useState } from "react";
import { supabase } from "../supabaseClient";

export default function AddProductForm({ category = "retail", onClose, onAdded, product }) {
  const isEdit = !!product;

  // Separate states for retail and wholesale prices
  const [name, setName] = useState(product?.name || "");
  const [retailPrice, setRetailPrice] = useState(product?.retail_price || "");
  const [wholesalePrice, setWholesalePrice] = useState(product?.wholesale_price || "");
  const [description, setDescription] = useState(product?.description || "");
  const [image, setImage] = useState(null); // only for new products
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEdit) {
        // Update product depending on category
        const updateData = {
          description,
          ...(category.toLowerCase() === "retail" ? { retail_price: retailPrice } : {}),
          ...(category.toLowerCase() === "wholesale" ? { wholesale_price: wholesalePrice } : {}),
        };

        const { error } = await supabase
          .from("products")
          .update(updateData)
          .eq("id", product.id);

        if (error) throw error;
      } else {
        if (!image) throw new Error("Image required");

        const fileExt = image.name.split(".").pop();
        const fileName = `${Date.now()}-${name}.${fileExt}`;
        const filePath = `${category}/${fileName}`;

        // Upload image
        const { error: uploadError } = await supabase.storage
          .from("products")
          .upload(filePath, image);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage.from("products").getPublicUrl(filePath);
        const imageUrl = data.publicUrl;

        // Insert new product
        const insertData = {
  name,
  description,
  retail_price: category.toLowerCase() === "retail" ? retailPrice : 0,
  wholesale_price: category.toLowerCase() === "wholesale" ? wholesalePrice : 0,
  image_url: imageUrl,
  category: category.toLowerCase(),
};


        const { error: insertError } = await supabase.from("products").insert(insertData);
        if (insertError) throw insertError;
      }

      onAdded?.();
      onClose();
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to save product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3>{isEdit ? "Edit Product" : `Add ${category} Product`}</h3>

        {!isEdit && (
          <>
            <input
              placeholder="Product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              required
            />
          </>
        )}

        {category.toLowerCase() === "retail" ? (
          <input
            type="number"
            placeholder="Retail Price"
            value={retailPrice}
            onChange={(e) => setRetailPrice(e.target.value)}
            required
          />
        ) : (
          <input
            type="number"
            placeholder="Wholesale Price"
            value={wholesalePrice}
            onChange={(e) => setWholesalePrice(e.target.value)}
            required
          />
        )}

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div style={styles.buttonRow}>
          <button type="submit" onClick={handleSubmit} disabled={loading}>
            {loading ? (isEdit ? "Updating..." : "Uploading...") : "Save"}
          </button>

          <button type="button" onClick={onClose} style={styles.cancelBtn}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  modal: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "12px",
    width: "400px",
    maxWidth: "90%",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.3)",
    animation: "fadeIn 0.2s ease-in-out",
  },
  buttonRow: {
    display: "flex",
    gap: "10px",
    justifyContent: "flex-end",
  },
  cancelBtn: {
    backgroundColor: "#ccc",
    color: "#333",
  },
};
