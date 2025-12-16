// src/admin/AddProductForm.jsx
import { useState } from "react";
import { supabase } from "../supabaseClient";
import "./addproduct.css"; // use your CSS file

export default function AddProductForm({ category = "retail", onClose, onAdded, product }) {
  const isEdit = !!product;

  const [name, setName] = useState(product?.name || "");
  const [retailPrice, setRetailPrice] = useState(product?.retail_price || "");
  const [wholesalePrice, setWholesalePrice] = useState(product?.wholesale_price || "");
  const [description, setDescription] = useState(product?.description || "");
  const [image, setImage] = useState(null); 
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEdit) {
        const updateData = {
          name,
          description,
          retail_price: retailPrice ? Number(retailPrice) : null,
          wholesale_price: wholesalePrice ? Number(wholesalePrice) : null,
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
          retail_price: retailPrice ? Number(retailPrice) : null,
          wholesale_price: wholesalePrice ? Number(wholesalePrice) : null,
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
    <div className="modal-overlay">
      <div className="modal-container">
        <h3>{isEdit ? "Edit Product" : `Add ${category} Product`}</h3>

        {!isEdit && (
          <input
            className="modal-input"
            placeholder="Product name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        )}

        {!isEdit && (
          <input
            className="modal-input"
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            required
          />
        )}

        {/* Show price fields depending on category */}
        {category.toLowerCase() === "offers" && (
          <>
            <input
              className="modal-input"
              type="number"
              placeholder="Retail Price"
              value={retailPrice}
              onChange={(e) => setRetailPrice(e.target.value)}
              required
            />
            <input
              className="modal-input"
              type="number"
              placeholder="Wholesale Price"
              value={wholesalePrice}
              onChange={(e) => setWholesalePrice(e.target.value)}
              required
            />
          </>
        )}

        {category.toLowerCase() === "retail" && (
          <input
            className="modal-input"
            type="number"
            placeholder="Retail Price"
            value={retailPrice}
            onChange={(e) => setRetailPrice(e.target.value)}
            required
          />
        )}

        {category.toLowerCase() === "wholesale" && (
          <input
            className="modal-input"
            type="number"
            placeholder="Wholesale Price"
            value={wholesalePrice}
            onChange={(e) => setWholesalePrice(e.target.value)}
            required
          />
        )}

        <textarea
          className="modal-textarea"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="modal-button-row">
          <button className="modal-save-btn" onClick={handleSubmit} disabled={loading}>
            {loading ? (isEdit ? "Updating..." : "Uploading...") : "Save"}
          </button>
          <button className="modal-cancel-btn" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
