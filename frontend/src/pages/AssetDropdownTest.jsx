import React, { useEffect, useState } from 'react';
import api from '../api/axios';

function AssetDropdownTest() {
  const [categories, setCategories] = useState([]);
  const [assetTypes, setAssetTypes] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState('');

  // Fetch categories on page load
  useEffect(() => {
    api.get('/categories')
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));
  }, []);

  // Fetch asset types when category changes
  useEffect(() => {
    if (!selectedCategory) {
      setAssetTypes([]);
      return;
    }

    api.get(`/asset-types?categoryId=${selectedCategory}`)
      .then(res => setAssetTypes(res.data))
      .catch(err => console.error(err));
  }, [selectedCategory]);

  return (
    <div className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Asset Master Dropdown Test
      </h1>

      {/* Category Dropdown */}
      <div className="mb-4">
        <label className="block mb-2 font-medium">
          Asset Category
        </label>
        <select
          className="w-full border p-2 rounded"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">-- Select Category --</option>
          {categories.map(cat => (
            <option
              key={cat.asset_category_id}
              value={cat.asset_category_id}
            >
              {cat.category_name}
            </option>
          ))}
        </select>
      </div>

      {/* Asset Type Dropdown */}
      <div>
        <label className="block mb-2 font-medium">
          Asset Type
        </label>
        <select
          className="w-full border p-2 rounded"
          disabled={!selectedCategory}
        >
          <option value="">-- Select Asset Type --</option>
          {assetTypes.map(type => (
            <option
              key={type.asset_type_id}
              value={type.asset_type_id}
            >
              {type.type_name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default AssetDropdownTest;
