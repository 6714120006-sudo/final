import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SubmitReport from "./pages/SubmitReport";
import ReportDetails from "./pages/ReportDetails";
import Chat from "./pages/Chat";
import Navbar from "./components/Navbar";
import AllReports from "./pages/AllReports";

function AppContent() {
  const location = useLocation();

  return (
    <>
      {/* ซ่อน Navbar เฉพาะหน้า Login */}
      {location.pathname !== "/" && <Navbar />}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/submit" element={<SubmitReport />} />
        <Route path="/report/:id" element={<ReportDetails />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/all-reports" element={<AllReports />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;