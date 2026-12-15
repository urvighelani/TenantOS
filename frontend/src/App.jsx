function App() {
  return (
    <div style={{ fontFamily: "Arial", padding: "30px" }}>
      <h1 style={{ textAlign: "center" }}>TenantOS - Dashboard </h1>
      <p style={{ textAlign: "center", color: "gray" }}>Welcome Back, Owner!</p>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "30px" }}>
        <div style={{ backgroundColor: "#f0f0f0", padding: "20px", borderRadius: "10px", width: "200px", textAlign: "center" }}>
          <h2>12</h2>
          <p>Total Tenants</p>
        </div>
        <div style={{ backgroundColor: "#f0f0f0", padding: "20px", borderRadius: "10px", width: "200px", textAlign: "center" }}>
          <h2>₹ 96,000</h2>
          <p>Total Rent Collected</p>
        </div>
        <div style={{ backgroundColor: "#f0f0f0", padding: "20px", borderRadius: "10px", width: "200px", textAlign: "center" }}>
          <h2>3</h2>
          <p>Empty Rooms</p>
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button onClick={() => alert("Add Tenant Form Khulega!")} style={{ padding: "12px 30px", fontSize: "16px", backgroundColor: "black", color: "white", borderRadius: "8px", margin: "10px" }}>
          + Add New Tenant
        </button>
        <button style={{ padding: "12px 30px", fontSize: "16px", backgroundColor: "white", borderRadius: "8px", margin: "10px" }}>
          View All Tenants
        </button>
      </div>
    </div>
  )
}

export default App