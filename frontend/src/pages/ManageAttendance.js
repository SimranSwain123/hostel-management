import React, { useState, useEffect } from "react";
import "../styles/dashboard.css";

export default function ManageAttendance({ setPage }) {
  const [students, setStudents] = useState([]);
  const [attendanceMap, setAttendanceMap] = useState({});
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    if (students.length > 0) fetchAttendance();
  }, [date, students]);

  const fetchStudents = async () => {
    try {
      const res = await fetch("/api/attendance/students");
      const data = await res.json();
      if (data.success) setStudents(data.students);
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  const fetchAttendance = async () => {
    try {
      const res = await fetch(`/api/attendance/${date}`);
      const data = await res.json();
      if (data.success) {
        const map = {};
        data.records.forEach(r => {
          map[r.user?._id || r.user] = r.status;
        });
        setAttendanceMap(map);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const markAttendance = async (userId, name, status) => {
    setSaving(userId + status);
    try {
      const res = await fetch("/api/attendance/mark", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, user: userId, name, room: "-", status })
      });
      const data = await res.json();
      if (data.success) {
        setAttendanceMap(prev => ({ ...prev, [userId]: status }));
      }
    } catch (error) {
      console.error(error);
    }
    setSaving(null);
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  const presentCount = Object.values(attendanceMap).filter(s => s === "Present").length;
  const absentCount = Object.values(attendanceMap).filter(s => s === "Absent").length;
  const leaveCount = Object.values(attendanceMap).filter(s => s === "Leave").length;

  return (
    <div className="dashboard">
      <div className="dashboard-header d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-light rounded-circle" onClick={() => setPage("warden")}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="m-0">Manage Attendance</h2>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="dashboard-grid mb-4" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        <div className="dashboard-panel text-center py-3">
          <span className="fs-2 fw-bold text-success">{presentCount}</span>
          <p className="m-0 text-muted">Present</p>
        </div>
        <div className="dashboard-panel text-center py-3">
          <span className="fs-2 fw-bold text-danger">{absentCount}</span>
          <p className="m-0 text-muted">Absent</p>
        </div>
        <div className="dashboard-panel text-center py-3">
          <span className="fs-2 fw-bold text-warning">{leaveCount}</span>
          <p className="m-0 text-muted">On Leave</p>
        </div>
      </div>

      <div className="dashboard-panel">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <h3>Daily Attendance Roster</h3>
          <div className="d-flex gap-2 align-items-center flex-wrap">
            <input
              type="date"
              className="form-control"
              value={date}
              onChange={e => setDate(e.target.value)}
              style={{ width: "160px" }}
            />
            <input
              type="text"
              className="form-control"
              placeholder="Search student..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width: "200px" }}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Student Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Mark Attendance</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="text-center">Loading students...</td></tr>
              ) : filteredStudents.length === 0 ? (
                <tr><td colSpan="5" className="text-center text-muted">No students found.</td></tr>
              ) : (
                filteredStudents.map((student, index) => {
                  const status = attendanceMap[student._id];
                  let badgeColor = "secondary";
                  if (status === "Present") badgeColor = "success";
                  if (status === "Absent") badgeColor = "danger";
                  if (status === "Leave") badgeColor = "warning text-dark";

                  return (
                    <tr key={student._id}>
                      <td className="text-muted">{index + 1}</td>
                      <td className="fw-bold">{student.name}</td>
                      <td className="text-muted">{student.email}</td>
                      <td>
                        <span className={`badge bg-${badgeColor}`}>
                          {status || "Not Marked"}
                        </span>
                      </td>
                      <td>
                        <div className="btn-group">
                          <button
                            onClick={() => markAttendance(student._id, student.name, "Present")}
                            className={`btn btn-sm ${status === "Present" ? "btn-success" : "btn-outline-success"}`}
                            disabled={saving === student._id + "Present"}
                          >Present</button>
                          <button
                            onClick={() => markAttendance(student._id, student.name, "Absent")}
                            className={`btn btn-sm ${status === "Absent" ? "btn-danger" : "btn-outline-danger"}`}
                            disabled={saving === student._id + "Absent"}
                          >Absent</button>
                          <button
                            onClick={() => markAttendance(student._id, student.name, "Leave")}
                            className={`btn btn-sm ${status === "Leave" ? "btn-warning" : "btn-outline-warning"}`}
                            disabled={saving === student._id + "Leave"}
                          >Leave</button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
