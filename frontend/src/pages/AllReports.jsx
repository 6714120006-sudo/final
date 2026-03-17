import { useEffect, useState } from "react";
import API from "../api";

function AllReports() {

  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/all-reports", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setReports(res.data);

    } catch (err) {
      alert("Access denied");
    }
  };

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h2>All Reports</h2>

      {reports.map((r) => (
        <div key={r.id}>
          <h4>{r.title}</h4>
          <p>{r.description}</p>
        </div>
      ))}
    </div>
  );
}

export default AllReports;