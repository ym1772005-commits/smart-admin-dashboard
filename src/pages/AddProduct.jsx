import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProduct({ addProduct }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
  });

  const [preview, setPreview] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (name === "image") {
      setPreview(value);
    }
  };

  const convertFileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleFile = async (file) => {
    if (!file) return;
    const base64 = await convertFileToBase64(file);
    setPreview(base64);
    setForm((prev) => ({ ...prev, image: base64 }));
  };

  const handleFileInput = async (e) => {
    const file = e.target.files[0];
    await handleFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setDragActive(false);

    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      await handleFile(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.price || !form.description.trim() || !form.image.trim()) {
      return;
    }

    const newProduct = {
      name: form.name,
      price: Number(form.price),
      description: form.description,
      image: form.image,
      status: "Available",
    };

    addProduct(newProduct);

    setForm({
      name: "",
      price: "",
      description: "",
      image: "",
    });
    setPreview("");

    navigate("/products");
  };

  return (
    <section className="page">
      <div className="products-hero">
        <div>
          <h1>Add New Product</h1>
          <p>Add a new fitness product using image URL or file upload.</p>
        </div>
      </div>

      <form className="product-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={form.image.startsWith("data:image") ? "" : form.image}
          onChange={handleChange}
        />

        <div
          className={dragActive ? "upload-box active-drop" : "upload-box"}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <p>Drag & Drop image here</p>
          <span>or</span>
          <label className="upload-btn">
            Choose Image
            <input type="file" accept="image/*" onChange={handleFileInput} hidden />
          </label>
        </div>

        {preview && (
          <div className="image-preview-box">
            <img src={preview} alt="preview" className="image-preview" />
          </div>
        )}

        <button type="submit">Add Product</button>
      </form>
    </section>
  );
}

export default AddProduct;