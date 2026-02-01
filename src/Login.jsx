import React, { useState } from 'react'

function Login({ onLogin }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const handleLogin = () => {
    if (user === "admin" && pass === "123")
      onLogin();
    else {
      alert("Invalid username or password");
    }
  }
  const styles = {
    box: {
      width: "300px",
      margin: "80px auto",
      padding: '20px',
      border: "1px solid gray",
      display: "flex",
      flexDirection: "column",
      gap: "10px",
    }
  }
  return (
    <div style={styles.box}>
      <h2>Login</h2>
      <input placeholder='UserName' value={user} onChange={(e)=>setUser(e.target.value)}></input>
      <input placeholder='Password'  value={pass} onChange={(e)=>setPass(e.target.value)}></input>
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}

export default Login