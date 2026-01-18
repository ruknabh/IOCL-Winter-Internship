import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { PackagePlus } from "lucide-react";

import AddAssetForm from "@/components/assets/AddAssetForm";

function AddAsset() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [types, setTypes] = useState([]);

  const [form, setForm] = useState({
    asset_category_id: "",
    asset_type_id: "",
    serial_number: "",
    make: "",
    model: "",
    description: "",
    procurement_date: "",
    warranty_expiry_date: "",
  });

  /* 🔹 Load categories */
  useEffect(() => {
    const loadCategories = async () => {
      const res = await api.get("/categories");
      setCategories(res.data.data);
    };
    loadCategories();
  }, []);

  /* 🔹 Load types on category change */
  useEffect(() => {
    if (!form.asset_category_id) {
      setTypes([]);
      return;
    }

    const loadTypes = async () => {
      const res = await api.get(
        `/asset-types?categoryId=${form.asset_category_id}`
      );
      setTypes(res.data.data);
    };

    loadTypes();
  }, [form.asset_category_id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* 🔹 Submit */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/assets", form);
      const tag = res.data?.data?.asset_tag_no;

      alert(`Asset created successfully.\nAsset Tag: ${tag}`);
      navigate("/assets");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create asset");
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      {/* 🔷 PAGE HEADER */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <PackagePlus className="w-7 h-7 text-[#F16D34]" />
          <h1 className="text-2xl font-semibold text-[#161E54]">
            Add New Asset
          </h1>
        </div>
        <p className="text-sm text-gray-600">
          Register a new asset into the IOCL Asset Management System.
        </p>
      </div>

      <AddAssetForm
        categories={categories}
        types={types}
        form={form}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCancel={() => navigate("/assets")}
      />
    </div>
  );
}

export default AddAsset;
