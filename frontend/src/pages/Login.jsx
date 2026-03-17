import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { jwtDecode } from "jwt-decode";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {

      const res = await API.post("/login", {
        email,
        password
      });

      const token = res.data.token;

      localStorage.setItem("token", token);

      const decoded = jwtDecode(token);

      localStorage.setItem("role", decoded.role);
      localStorage.setItem("email", decoded.email);
      localStorage.setItem("userId", decoded.id);

      alert("Login success");

      navigate("/dashboard");

    } catch (err) {

      console.log(err.response?.data || err);
      alert("Login failed");

    }

  };

  return (

    <div style={wrapper}>

      <div style={card}>

        <h2 style={{ color: "white" }}>Login</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={input}
        />

        <button style={btn} onClick={login}>
          Login
        </button>
        <p style={{ marginTop: "10px", textAlign: "center" }}>
          <a href="/register" style={{
             textDecoration: "underline",
              color: "#4da6ff",
              fontSize: "14px"
        }}>
            Register
          </a>
        </p>
        
      </div>

    </div>

  );

}

const wrapper = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#020617"
};

const card = {
  width: "350px",
  background: "#0f172a",
  padding: "40px",
  borderRadius: "10px",
  boxShadow: "0 0 10px rgba(0,0,0,0.5)"
};

const input = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "6px",
  border: "1px solid #334155",
  background: "#020617",
  color: "white"
};

const btn = {
  width: "100%",
  marginTop: "20px",
  padding: "10px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

export default Login;