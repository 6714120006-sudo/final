import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";
import ChatBox from "../components/ChatBox";

function ReportDetails(){

  const { id } = useParams();

  const [report,setReport] = useState(null);

  useEffect(()=>{

    loadReport();

  },[id]);

  const loadReport = async ()=>{

    try{

      const res = await API.get(`/report/${id}`);
      
      setReport(res.data);

      const found = res.data.find((r)=>r.id === Number(id));

      setReport(found);

    }catch(err){

      console.log(err);

    }

  };

  if(!report){
    return <div>Loading...</div>;
  }

  return(

    <div style={{padding:"20px"}}>

      <h2>Report Details</h2>

      <p><b>Title:</b> {report.title}</p>
      <p><b>Type:</b> {report.type}</p>
      <p><b>Severity:</b> {report.severity}</p>
      <p><b>Status:</b> {report.status}</p>

      <p><b>Description:</b></p>

      <div style={{
        border:"1px solid gray",
        padding:"10px"
      }}>
        {report.description}
      </div>

      <br/>

      <p><b>Proof of Concept:</b></p>

      <div style={{
        border:"1px solid gray",
        padding:"10px"
      }}>
        {report.poc}
      </div>

      <br/><br/>

      <ChatBox reportId={id}/>

    </div>

  );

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
        <b>Severity:</b> {report.severity}
      </p>

      <p>
        <b>Status:</b> {report.status}
      </p>

      <p>
        <b>Description:</b>
      </p>

      <div style={{
        border:"1px solid gray",
        padding:"10px"
      }}>
        {report.description}
      </div>

      <br/>

      <p>
        <b>Proof of Concept:</b>
      </p>

      <div style={{
        border:"1px solid gray",
        padding:"10px"
      }}>
        {report.poc}
      </div>

      <br/><br/>

      <ChatBox reportId={id} />

    </div>

  );

}

export default ReportDetails;