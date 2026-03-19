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

  // 🔥 DELETE FUNCTION
  const deleteReport = async (id) => {

    if (!window.confirm("Are you sure you want to delete?")) return;

    try {

      const token = localStorage.getItem("token");

      await API.delete(`/report/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      alert("Deleted");

      fetchReports(); // refresh

    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h2>All Reports</h2>

      <table style={{
        width: "100%",
        borderCollapse: "collapse"
      }}>
        <thead>
          <tr style={{ background: "#1e293b" }}>
            <th>Title</th>
            <th>Type</th>
            <th>Severity</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {reports.map((r) => (
            <tr key={r.id} style={{ textAlign: "center" }}>
              <td>{r.title}</td>
              <td>{r.type}</td>
              <td style={{
                color:
                  r.severity === "Critical" ? "red" :
                  r.severity === "High" ? "orange" :
                  r.severity === "Medium" ? "yellow" : "white"
              }}>
                {r.severity}
              </td>

              <td>
                {/* 🔵 VIEW */}
                <button
                  style={{
                    marginRight: "10px",
                    background: "#3b82f6",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: "5px"
                  }}
                  onClick={() => window.location.href = `/report/${r.id}`}
                >
                  View
                </button>

                {/* 🔴 DELETE */}
                <button
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: "5px"
                  }}
                  onClick={() => deleteReport(r.id)}
                >
                  Delete
                </button>

              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default AllReports;