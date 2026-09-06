import { useCallback, useEffect, useState } from "react";
import api from "../services/api";

// Generic hook for list + create + update + delete against a REST resource.
const useResource = (endpoint) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get(endpoint);
      setItems(res.data.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const create = async (payload) => {
    const res = await api.post(endpoint, payload);
    setItems((prev) => [res.data.data, ...prev]);
    return res.data.data;
  };

  const update = async (id, payload) => {
    const res = await api.put(`${endpoint}/${id}`, payload);
    setItems((prev) => prev.map((i) => (i._id === id ? res.data.data : i)));
    return res.data.data;
  };

  const remove = async (id) => {
    await api.delete(`${endpoint}/${id}`);
    setItems((prev) => prev.filter((i) => i._id !== id));
  };

  return { items, loading, error, fetchAll, create, update, remove, setItems };
};

export default useResource;
