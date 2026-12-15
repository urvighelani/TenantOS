function Login() {
  return (
    <div style={{ textAlign: "center", marginTop: "80px", fontFamily: "Arial" }}>
      <h1>TenantOS - Login</h1>
      <div style={{ marginTop: "30px" }}>
        <input 
          type="email" 
          placeholder="Enter Email"
          style={{ padding: "12px", width: "300px", margin: "10px", borderRadius: "8px", fontSize: "16px" }}
        />
        <br />
        <input 
          type="password" 
          placeholder="Enter Password"
          style={{ padding: "12px", width: "300px", margin: "10px", borderRadius: "8px", fontSize: "16px" }}
        />
        <br />
        <button style={{ padding: "12px 40px", fontSize: "18px", backgroundColor: "black", color: "white", borderRadius: "8px", marginTop: "15px" }}>
          Login
        </button>
        <p style={{ color: "gray", marginTop: "15px" }}>Don't have an account? Sign Up</p>
      </div>
    </div>
  )
}

export default Login