import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Register(){

  const navigate = useNavigate();

  const [username,setUsername] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const register = async ()=>{

    if(!username || !email || !password){
      alert("Please fill all fields");
      return;
    }

    try{

      await API.post("/register",{username,email,password});

      alert("Register success");

      navigate("/");

    }catch(err){

      alert("Register failed");

    }

  };

  return(

    <div style={wrapper}>

      <div style={card}>

        <h2 style={{color:"white"}}>Create Account</h2>

        <input
          style={input}
          placeholder="Username"
          onChange={(e)=>setUsername(e.target.value)}
        />

        <input
          style={input}
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          style={input}
          type="password"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button style={btn} onClick={register}>
          Register
        </button>

      </div>

    </div>

  );

}

const wrapper={
  height:"100vh",
  display:"flex",
  justifyContent:"center",
  alignItems:"center",
  background:"#020617"
};

const card={
  width:"380px",
  background:"#0f172a",
  padding:"40px",
  borderRadius:"10px"
};

const input={
  width:"100%",
  padding:"10px",
  marginTop:"12px",
  borderRadius:"6px",
  border:"1px solid #334155",
  background:"#020617",
  color:"white"
};

const btn={
  width:"100%",
  marginTop:"20px",
  padding:"10px",
  background:"#22c55e",
  color:"white",
  border:"none",
  borderRadius:"6px"
};

export default Register;