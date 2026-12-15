function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px", fontFamily: "Arial" }}>
      <h1 style={{ fontSize: "50px" }}>Welcome to TenantOS </h1>
      <p style={{ fontSize: "20px", color: "gray" }}>
        Manage Your Tenants Easily!
      </p>
      <button style={{ padding: "12px 25px", fontSize: "18px", backgroundColor: "black", color: "white", borderRadius: "8px", margin: "10px" }}>
        Login
      </button>
      <button style={{ padding: "12px 25px", fontSize: "18px", backgroundColor: "white", borderRadius: "8px", margin: "10px" }}>
        Sign Up
      </button>
    </div>
  )
}

export default Home