function Signup() {
  return (
    <div style={{ textAlign: "center", marginTop: "60px", fontFamily: "Arial" }}>
      <h1>TenantOS - Sign Up </h1>
      <p style={{ color: "gray" }}>Create Your New Account</p>
      <div style={{ marginTop: "20px" }}>
        <input type="text" placeholder="Enter Full Name" style={{ padding: "12px", width: "300px", margin: "8px", borderRadius: "8px", fontSize: "16px" }} />
        <br />
        <input type="email" placeholder="Enter Email" style={{ padding: "12px", width: "300px", margin: "8px", borderRadius: "8px", fontSize: "16px" }} />
        <br />
        <input type="text" placeholder="Enter Phone Number" style={{ padding: "12px", width: "300px", margin: "8px", borderRadius: "8px", fontSize: "16px" }} />
        <br />
        <input type="password" placeholder="Enter Password" style={{ padding: "12px", width: "300px", margin: "8px", borderRadius: "8px", fontSize: "16px" }} />
        <br />
        <button style={{ padding: "12px 40px", fontSize: "18px", backgroundColor: "black", color: "white", borderRadius: "8px", marginTop: "15px" }}>
          Create Account
        </button>
        <p style={{ color: "gray", marginTop: "15px" }}>Already have an account? Login</p>
      </div>
    </div>
  )
}

export default Signup