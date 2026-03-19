import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";
import ChatBox from "../components/ChatBox";

function ReportDetails(){

  const { id } = useParams();

  const [report,setReport] = useState(null);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState("");

  useEffect(()=>{
    loadReport();
  },[id]);

  const loadReport = async ()=>{

    try{

      const token = localStorage.getItem("token");

      if(!token){
        setError("Please login first");
        setLoading(false);
        return;
      }

      const res = await API.get(`/report/${id}`,{
        headers:{
          Authorization:`Bearer ${token}`
        }
      });

      // ✅ API ส่ง object มาอยู่แล้ว
      setReport(res.data);

    }catch(err){

      console.log(err.response?.data);

      if(err.response?.status === 403){
        setError("Access denied");
      }else if(err.response?.status === 401){
        setError("Unauthorized");
      }else{
        setError("Failed to load report");
      }

    }finally{
      setLoading(false);
    }

  };

  // 🔄 loading state
  if(loading){
    return <div style={{padding:"20px"}}>Loading...</div>;
  }

  // ❌ error state
  if(error){
    return <div style={{padding:"20px", color:"red"}}>{error}</div>;
  }

  // 🧠 กัน null
  if(!report){
    return <div style={{padding:"20px"}}>No data</div>;
  }

  // 🎨 severity color (pro look)
  const severityColor = {
    Low: "#22c55e",
    Medium: "#f59e0b",
    High: "#ef4444",
    Critical: "#a855f7"
  };

  return(

    <div style={{padding:"20px"}}>

      <h2>Report Details</h2>

      <p>
        <b>Title:</b> {report.title}
      </p>

      <p>
        <b>Type:</b> {report.type}
      </p>

      <p>
        <b>Severity:</b>{" "}
        <span style={{color: severityColor[report.severity]}}>
          {report.severity}
        </span>
      </p>

      <p>
        <b>Status:</b> {report.status || "Open"}
      </p>

      <p><b>Description:</b></p>

      <div style={{
        border:"1px solid gray",
        padding:"10px",
        borderRadius:"6px",
        background:"#020617"
      }}>
        {report.description}
      </div>

      <br/>

      <p><b>Proof of Concept:</b></p>

      <div style={{
        border:"1px solid gray",
        padding:"10px",
        borderRadius:"6px",
        background:"#020617"
      }}>
        {report.poc}
      </div>

      <br/><br/>

      {/* 💬 Chat */}
      <ChatBox reportId={id}/>

    </div>

  );

}

export default ReportDetails;