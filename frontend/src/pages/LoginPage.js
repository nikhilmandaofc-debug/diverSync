import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

export default function LoginPage() {

  const [showPassword,setShowPassword] = useState(false)
  const [username,setUsername] = useState("")
  const [password,setPassword] = useState("")
  const [error,setError] = useState("")

  const navigate = useNavigate()

  const handleLogin = async () => {

    setError("")

    const res = await fetch("http://localhost:8000/login",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        username:username,
        password:password
      })
    })

    const data = await res.json()

    if(data.success){
      navigate("/upload")
    }else{
      setError(data.message)
    }

  }

  return(

    <div className="login-container">

      <div className="login-brand">
        <p className="brand-subtitle">
          Sustainability Risk Intelligence Platform
        </p>
      </div>

      <div className="login-card">

        <h2>Welcome Back</h2>

        <p className="subtitle">
          Access your Supplier Sustainability Dashboard
        </p>

        <input
          className="input-field"
          placeholder="Username / Email"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
        />

        <div className="password-wrapper">

          <input
            type={showPassword ? "text" : "password"}
            className="input-field"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <span
            className="eye"
            onClick={()=>setShowPassword(!showPassword)}
          >
            👁
          </span>

        </div>

        {error && (
          <p style={{color:"red",fontSize:"14px"}}>
            {error}
          </p>
        )}

        <button
          type="button"
          className="login-button"
          onClick={handleLogin}
        >
          Log in
        </button>

        <a href="#" className="forgot">
          Forgot your password?
        </a>

      </div>

      <div className="login-footer">
        © 2026 Supplier ESG AI | Sustainability Risk Intelligence Platform
      </div>

    </div>

  )

}