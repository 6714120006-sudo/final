import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Dashboard() {

  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState("");

  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  useEffect(() => {

    const token = localStorage.getItem("token");

    // 🔐 กันคนไม่ได้ login
    if (!token) {
      navigate("/login");
      return;
    }

    loadReports();

  }, [filter]);

  const loadReports = async () => {

    try {

      let url;

      if (role === "admin") {
        url = "/all-reports";
      } else {
        url = "/my-reports";
      }

      // 🔥 filter จาก backend
      if (filter) {
        url += `?severity=${filter}`;
      }

      const res = await API.get(url);
      setReports(res.data);

    } catch (err) {
      console.log(err);
      alert("Failed to load reports");
    }

  };

  const deleteReport = async (id) => {

    if (!window.confirm("Delete this report?")) return;

    try {

      await API.delete("/report/" + id);
      alert("Report deleted");

      loadReports();

    } catch (err) {
      alert("Delete failed");
    }

  };

  const severityColor = (level) => {

    if (level === "Critical") return "#ef4444";
    if (level === "High") return "#f97316";
    if (level === "Medium") return "#eab308";

    return "#22c55e";

  };

  return (

    <div style={container}>

      <h1 style={{ fontSize: "32px", marginBottom: "30px" }}>
        Dashboard
      </h1>

      <h2 style={title}>
        {role === "admin" ? "All Vulnerability Reports" : "My Reports"}
      </h2>

      {role === "admin" && (

        <select
          style={filterBox}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">All Severity</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

      )}

      <table style={table}>

        <thead style={thead}>
          <tr>
            <th style={th}>Title</th>
            <th style={th}>Type</th>
            <th style={th}>Severity</th>
            <th style={th}>Status</th>
            <th style={th}>Action</th>
          </tr>
        </thead>

        <tbody>

          {reports.map((r) => (

            <tr key={r.id} style={row}>

              <td style={td}>{r.title}</td>
              <td style={td}>{r.type}</td>

              <td style={{ ...td, color: severityColor(r.severity) }}>
                {r.severity}
              </td>

              <td style={td}>{r.status}</td>

              <td style={td}>

                <button
                  style={viewBtn}
                  onClick={() => navigate("/report/" + r.id)}
                >
                  View
                </button>

                {/* 🔐 admin เท่านั้น */}
                {role === "admin" && (
                  <button
                    style={deleteBtn}
                    onClick={() => deleteReport(r.id)}
                  >
                    Delete
                  </button>
                )}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

/* ---------- STYLE ---------- */

const container = {
  maxWidth: "1300px",
  margin: "40px auto",
  padding: "30px"
};

const title = {
  marginBottom: "20px",
  fontSize: "26px"
};

const filterBox = {
  marginBottom: "20px",
  padding: "8px",
  borderRadius: "6px"
};

const table = {
  width: "100%",
  background: "#0f172a",
  borderRadius: "10px",
  overflow: "hidden"
};

const thead = {
  background: "#1f2937"
};

const th = {
  padding: "14px",
  textAlign: "left",
  color: "#e5e7eb",
  borderBottom: "1px solid #374151"
};

const td = {
  padding: "14px",
  color: "#d1d5db"
};

const row = {
  borderBottom: "1px solid #374151",
  transition: "0.2s"
};

const viewBtn = {
  background: "#2563eb",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  color: "white",
  cursor: "pointer",
  marginRight: "10px"
};

const deleteBtn = {
  background: "#dc2626",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  color: "white",
  cursor: "pointer"
};

export default Dashboard;