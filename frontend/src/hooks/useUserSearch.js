import { useEffect, useState } from "react";
import axiosInstance from "../api/axios";

/**
 * Hook to fetch users (full list + search)
 */
const useUserSearch = (searchTerm = "") => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const params = {};
        if (searchTerm && searchTerm.trim().length > 0) {
          params.search = searchTerm.trim();
        }

        const response = await axiosInstance.get("/users", {
          params,
          signal: controller.signal,
        });

        setUsers(response.data?.data || []);
      } catch (err) {
        if (err.name !== "CanceledError") {
          setError("Failed to fetch users");
        }
      } finally {
        setLoading(false);
      }
    };

    const debounceId = setTimeout(fetchUsers, 300);

    return () => {
      clearTimeout(debounceId);
      controller.abort();
    };
  }, [searchTerm]);

  return {
    users,
    loading,
    error,
  };
};

export default useUserSearch;
