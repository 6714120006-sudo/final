import { Link, useNavigate } from "react-router-dom";

function Navbar(){

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return(

    <nav style={nav}>

      <div style={navContainer}>

        <h2 style={logo}>Bug Bounty</h2>

        <div style={menu}>

          <Link style={link} to="/dashboard">Reports</Link>
          <Link style={link} to="/submit">Submit Report</Link>
          <Link style={link} to="/chat">Chat</Link>

          <button style={logoutBtn} onClick={logout}>
            Logout
          </button>

        </div>

      </div>

    </nav>

  );

}

const nav = {
  width:"100%",
  background:"#020617",
  borderBottom:"1px solid #1e293b",
  position:"sticky",
  top:0,
  zIndex:10
};

const navContainer = {
  maxWidth:"1200px",
  margin:"auto",
  padding:"18px 20px",
  display:"flex",
  justifyContent:"space-between",
  alignItems:"center"
};

const logo = {
  color:"#38bdf8",
  margin:0
};

const menu = {
  display:"flex",
  gap:"25px",
  alignItems:"center"
};

const link = {
  color:"#e5e7eb",
  textDecoration:"none",
  fontWeight:"500"
};

const logoutBtn = {
  background:"#ef4444",
  border:"none",
  padding:"8px 16px",
  borderRadius:"6px",
  color:"white",
  cursor:"pointer"
};

export default Navbar;