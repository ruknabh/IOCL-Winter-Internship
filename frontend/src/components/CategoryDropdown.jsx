import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function CategoryDropdown() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get('/categories')
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <select className="border p-2 rounded">
      <option>Select Category</option>
      {categories.map(cat => (
        <option
          key={cat.asset_category_id}
          value={cat.asset_category_id}
        >
          {cat.category_name}
        </option>
      ))}
    </select>
  );
}
