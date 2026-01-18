"use client";
import { addProduct } from "@/actions/server/products";
import React, { useState } from "react";

import Swal from "sweetalert2";

const AddProduct = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    console.log(formData);

    try {
      const result = await addProduct(formData);
      if (result.success) {
        Swal.fire("Success!", "Product added successfully", "success");
        e.target.reset(); // ফর্ম ক্লিয়ার করা
      }
    } catch (error) {
      Swal.fire("Error!", "Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8 bg-white shadow-lg rounded-xl my-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Add New Product</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Product ID & Name */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">
              Product ID (Num)
            </label>
            <input
              name="id"
              type="number"
              required
              className="w-full border p-2 rounded"
              placeholder="102"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Product Name</label>
            <input
              name="name"
              type="text"
              required
              className="w-full border p-2 rounded"
              placeholder="White Lily Basket"
            />
          </div>
        </div>

        {/* Category & Price */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Category</label>
            <input
              name="category"
              type="text"
              required
              className="w-full border p-2 rounded"
              placeholder="Lily"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Price (BDT)</label>
            <input
              name="price"
              type="number"
              required
              className="w-full border p-2 rounded"
              placeholder="1850"
            />
          </div>
        </div>

        {/* Stock & Image URL */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Stock Quantity</label>
            <input
              name="stock_quantity"
              type="number"
              required
              className="w-full border p-2 rounded"
              placeholder="15"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Image URL</label>
            <input
              name="image"
              type="url"
              required
              className="w-full border p-2 rounded"
              placeholder="https://i.ibb.co/..."
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium">Description</label>
          <textarea
            name="description"
            rows="3"
            required
            className="w-full border p-2 rounded"
            placeholder="Product details..."
          ></textarea>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium">
            Tags (comma separated)
          </label>
          <input
            name="tags"
            type="text"
            className="w-full border p-2 rounded"
            placeholder="gift, flower, lily"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg text-white font-bold ${loading ? "bg-gray-400" : "bg-green-600 hover:bg-green-700"}`}
        >
          {loading ? "Adding..." : "ADD PRODUCT"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
