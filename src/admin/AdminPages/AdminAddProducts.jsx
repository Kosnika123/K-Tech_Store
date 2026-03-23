import React, { useState, useRef } from "react";
import { supabase } from "../../lib/supabase";

function AdminAddProduct() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null); // For image preview
  const [loading, setLoading] = useState(false);
  
  const fileInputRef = useRef(null);

  // Handle Image Selection and Preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file)); // Create a local URL for the preview
    }
  };

  async function handleSubmit(e) {
    e.preventDefault();
    if (!image) return alert("Please select an image");

    setLoading(true);

    try {
      // 1. Upload image
      const fileName = `${Date.now()}-${image.name}`;
      const { error: imageError } = await supabase.storage
        .from("product-images")
        .upload(fileName, image);

      if (imageError) throw imageError;

      // 2. Get URL
      const { data: urlData } = supabase.storage
        .from("product-images")
        .getPublicUrl(fileName);

      const imageUrl = urlData.publicUrl;

      // 3. Save to DB
      const { error } = await supabase.from("products").insert([
        {
          productTitle: title,
          productDescription: description,
          productPrice: parseFloat(price),
          productImage: imageUrl,
        },
      ]);

      if (error) throw error;

      alert("🎉 Product Added Successfully!");
      
      // Reset Form
      setTitle("");
      setDescription("");
      setPrice("");
      setImage(null);
      setPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";

    } catch (error) {
      console.error(error);
      alert(error.message || "Error saving product");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.overlay}>
      <div style={styles.card}>
        <h2 style={styles.title}>Add New Product</h2>
        <p style={styles.subtitle}>Fill in the details below to list a new item.</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Product Title</label>
            <input
              style={styles.input}
              type="text"
              placeholder="e.g. Premium Wireless Headphones"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Description</label>
            <textarea
              style={{ ...styles.input, ...styles.textarea }}
              placeholder="Describe the product features..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Price ($)</label>
            <input
              style={styles.input}
              type="number"
              step="0.01"
              placeholder="0.00"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Product Image</label>
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageChange}
              style={styles.fileInput}
              required
            />
            {preview && (
              <div style={styles.previewContainer}>
                <img src={preview} alt="Preview" style={styles.previewImg} />
              </div>
            )}
          </div>

          <button 
            type="submit" 
            style={loading ? styles.buttonDisabled : styles.button}
            disabled={loading}
          >
            {loading ? "Processing..." : "Publish Product"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    backgroundColor: "#f4f7f6",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    fontFamily: "'Inter', sans-serif",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
    width: "100%",
    maxWidth: "500px",
  },
  title: {
    margin: "0 0 10px 0",
    fontSize: "24px",
    color: "#1a1a1a",
    textAlign: "center",
  },
  subtitle: {
    margin: "0 0 30px 0",
    fontSize: "14px",
    color: "#666",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#444",
  },
  input: {
    padding: "12px 16px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "16px",
    outline: "none",
    transition: "border-color 0.2s",
  },
  textarea: {
    minHeight: "100px",
    resize: "vertical",
  },
  fileInput: {
    fontSize: "14px",
  },
  previewContainer: {
    marginTop: "10px",
    borderRadius: "8px",
    overflow: "hidden",
    border: "1px solid #eee",
    width: "100px",
    height: "100px",
  },
  previewImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  button: {
    marginTop: "10px",
    padding: "14px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.2s",
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
    padding: "14px",
    borderRadius: "8px",
    border: "none",
    color: "white",
    fontSize: "16px",
    cursor: "not-allowed",
  }
};

export default AdminAddProduct;