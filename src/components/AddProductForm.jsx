import { useState } from "react";

const initialForm = {
  image: "",
  name: "",
  category: "",
  description: "",
  specification: "",
  rating: "",
  price: "",
  stock: "",
};

export default function AddProductForm({ onAddProduct, onCancel, categories }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};

    Object.entries(form).forEach(([key, value]) => {
      if (!String(value).trim()) {
        newErrors[key] = "This field is required.";
      }
    });

    if (form.price && (isNaN(form.price) || Number(form.price) <= 0)) {
      newErrors.price = "Enter a valid price greater than 0.";
    }

    if (form.stock && (isNaN(form.stock) || Number(form.stock) < 0)) {
      newErrors.stock = "Enter a valid quantity (0 or more).";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onAddProduct({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    });

    setForm(initialForm);
  };

  return (
    <div className="form-page">
      <h2>Add New Product</h2>

      <form className="product-form" onSubmit={handleSubmit} noValidate>
        <label>
          Feature Image (URL)
          <input type="text" name="image" value={form.image} onChange={handleChange} placeholder="https://..." />
          {errors.image && <span className="field-error">{errors.image}</span>}
        </label>

        <label>
          Product Name
          <input type="text" name="name" value={form.name} onChange={handleChange} />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </label>

        <label>
          Product Category
          <select name="category" value={form.category} onChange={handleChange}>
            <option value="">Select category</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && <span className="field-error">{errors.category}</span>}
        </label>

        <label>
          Description
          <textarea name="description" value={form.description} onChange={handleChange} rows={3} />
          {errors.description && <span className="field-error">{errors.description}</span>}
        </label>

        <label>
          Product Specification
          <textarea name="specification" value={form.specification} onChange={handleChange} rows={2} />
          {errors.specification && <span className="field-error">{errors.specification}</span>}
        </label>

        <label>
          Rating
          <input type="text" name="rating" value={form.rating} onChange={handleChange} placeholder="e.g. 4.5 ★" />
          {errors.rating && <span className="field-error">{errors.rating}</span>}
        </label>

        <label>
          Price (₱)
          <input type="number" name="price" value={form.price} onChange={handleChange} min="0" step="0.01" />
          {errors.price && <span className="field-error">{errors.price}</span>}
        </label>

        <label>
          Quantity (Stock)
          <input type="number" name="stock" value={form.stock} onChange={handleChange} min="0" step="1" />
          {errors.stock && <span className="field-error">{errors.stock}</span>}
        </label>

        <div className="form-actions">
          <button type="button" className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="add-btn">
            Add Product
          </button>
        </div>
      </form>
    </div>
  );
}
