import { useEffect, useState } from "react";
import api from "../api";
import { useDebounce } from "../hooks/useDebounce";
import MenuCard from "../components/MenuCard";

export default function MenuManagement() {
  const [menu, setMenu] = useState([]);
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    api.get(`/menu?q=${debouncedSearch}`)
      .then(res => setMenu(res.data));
  }, [debouncedSearch]);

  const toggleAvailability = async (id) => {
    const prev = [...menu];
    setMenu(menu.map(m =>
      m._id === id ? { ...m, isAvailable: !m.isAvailable } : m
    ));

    try {
      await api.patch(`/menu/${id}/availability`);
    } catch {
      setMenu(prev);
      alert("Update failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Menu Management</h2>
      <input
        placeholder="Search menu..."
        onChange={e => setSearch(e.target.value)}
      />

      {menu.map(item => (
        <MenuCard
          key={item._id}
          item={item}
          onToggle={toggleAvailability}
        />
      ))}
    </div>
  );
}
