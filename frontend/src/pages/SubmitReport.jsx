import { useState } from "react";
import API from "../api";

function SubmitReport(){

  const [title,setTitle] = useState("");
  const [type,setType] = useState("");
  const [description,setDescription] = useState("");
  const [poc,setPoc] = useState("");
  const [severity,setSeverity] = useState("Low");

  const submit = async ()=>{ 

    // ✅ VALIDATION (กัน 400)
    if(!title || !type || !description || !poc){
      alert("Please fill all fields");
      return;
    }

    try{

      const token = localStorage.getItem("token");

      if(!token){
        alert("Please login first");
        return;
      }

      // ✅ DEBUG ดูค่าที่ส่ง
      console.log({
        title,
        type,
        description,
        poc,
        severity
      });

      await API.post("/submit-report",
        {
          title,
          type,
          description,
          poc,
          severity
        },
        {
          headers:{
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Report submitted successfully");

      // reset form
      setTitle("");
      setType("");
      setDescription("");
      setPoc("");
      setSeverity("Low");

    }catch(err){

      console.log(err.response?.data); // 🔥 ดู error จริง
      alert("Submit failed");

    }

  };

  return(

    <div style={wrapper}>

      <div style={card}>

        <h2 style={titleStyle}>Submit Vulnerability</h2>

        <input
          placeholder="Vulnerability Title"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
          style={input}
        />

        <br/><br/>

        <label style={label}>OWASP Category</label>

        <select
          value={type}
          onChange={(e)=>setType(e.target.value)}
          style={input}
        >
          <option value="A01">A01 Broken Access Control</option>
          <option value="A02">A02 Cryptographic Failures</option>
          <option value="A03">A03 Injection</option>
          <option value="A04">A04 Insecure Design</option>
          <option value="A05">A05 Security Misconfiguration</option>
          <option value="A06">A06 Vulnerable Components</option>
          <option value="A07">A07 Identification & Authentication Failures</option>
          <option value="A08">A08 Software & Data Integrity Failures</option>
          <option value="A09">A09 Security Logging & Monitoring Failures</option>
          <option value="A10">A10 Server-Side Request Forgery</option>
        </select>

        <br/><br/>

        <label style={label}>Description</label>

        <textarea
          placeholder="Explain the vulnerability"
          value={description}
          onChange={(e)=>setDescription(e.target.value)}
          style={textarea}
        />

        <br/><br/>

        <label style={label}>Proof of Concept</label>

        <textarea
          placeholder="Steps to reproduce"
          value={poc}
          onChange={(e)=>setPoc(e.target.value)}
          style={textarea}
        />

        <br/><br/>

        <label style={label}>Severity</label>

        <select
          value={severity}
          onChange={(e)=>setSeverity(e.target.value)}
          style={input}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>

        <br/><br/>

        <button style={button} onClick={submit}>
          Submit Report
        </button>

      </div>

    </div>

  );

}

/* ---------- STYLE ---------- */

const wrapper={
  display:"flex",
  justifyContent:"center",
  padding:"50px"
};

const card={
  width:"700px",
  background:"#0f172a",
  padding:"40px",
  borderRadius:"10px",
  boxShadow:"0 0 20px rgba(0,0,0,0.5)"
};

const titleStyle={
  marginBottom:"25px"
};

const label={
  color:"#cbd5f5",
  fontSize:"14px"
};

const input={
  width:"100%",
  padding:"10px",
  background:"#020617",
  border:"1px solid #334155",
  borderRadius:"6px",
  color:"white"
};

const textarea={
  width:"100%",
  height:"120px",
  padding:"10px",
  background:"#020617",
  border:"1px solid #334155",
  borderRadius:"6px",
  color:"white"
};

const button={
  width:"100%",
  padding:"12px",
  background:"#22c55e",
  color:"white",
  fontSize:"16px"
};

export default SubmitReport;