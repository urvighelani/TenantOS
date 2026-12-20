import { useTenant } from "./TenantContext.jsx";
import { useState, useEffect } from "react";

function Dashboard() {
  const { tenant } = useTenant();
  const [tenants, setTenants] = useState([]);

useEffect(() => {
  fetch("http://localhost:5000/api/tenants")
    .then((res) => res.json())
    .then((data) => {
      const fixedData = data.map((t, i) => ({
        id: i + 1,
        name: t.name,
        phone: "9876543210",
        room: t.flat,
        rent: t.rent,
      }));
      setTenants(fixedData);
    });
}, []);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [room, setRoom] = useState("");
  const [rent, setRent] = useState("");
  const [search, setSearch] = useState("");

  const addTenant = () => {
    if (!name || !room) return alert("Naam aur Room bharo!");
    const newTenant = {
      id: Date.now(),
      name,
      phone,
      room,
      rent,
    };
    setTenants([...tenants, newTenant]);
    setName(""); setPhone(""); setRoom(""); setRent("");
  };

  const deleteTenant = (id) => {
    setTenants(tenants.filter((t) => t.id !== id));
  };

  const filtered = tenants.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to TenantOS Dashboard</h1>

      <input
        placeholder="Search Tenant..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <br /><br />

      <h3>Add New Tenant</h3>
      <input placeholder="Naam" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
      <input placeholder="Room No" value={room} onChange={(e) => setRoom(e.target.value)} />
      <input placeholder="Rent" value={rent} onChange={(e) => setRent(e.target.value)} />
      <button onClick={addTenant}>Add Tenant</button>

      <h3>All Tenants - {filtered.length}</h3>
      {filtered.map((t) => (
        <div key={t.id} style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
          <b>{t.name}</b> - Room {t.room} - Rent ₹{t.rent} - {t.phone}
          <button onClick={() => deleteTenant(t.id)} style={{ marginLeft: "10px" }}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;