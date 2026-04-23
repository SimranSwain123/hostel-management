import React, { useState, useEffect } from "react";
import "../styles/dashboard.css";
import "../styles/form.css";

export default function SecretaryElection({ setPage }) {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [votedFor, setVotedFor] = useState(null);

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const res = await fetch("/api/election");
      const data = await res.json();
      if (data.success) {
        setCandidates(data.candidates);
      }
    } catch (error) {
      console.error("Failed to fetch candidates", error);
    }
    setLoading(false);
  };

  const handleVote = async (id) => {
    try {
      const res = await fetch(`/api/election/vote/${id}`, {
        method: "POST"
      });
      const data = await res.json();
      if (data.success) {
        setVotedFor(id);
        fetchCandidates(); // Refresh vote count
      }
    } catch (error) {
      console.error("Failed to vote", error);
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header d-flex justify-content-between align-items-center mb-5">
        <div className="d-flex align-items-center gap-3">
          <button className="btn btn-light rounded-circle" onClick={() => setPage("student")}>
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <h2 className="m-0">Hostel Elections</h2>
        </div>
        <span className="badge bg-danger pulse-animation p-2 px-3 fs-6">Live Voting is Open</span>
      </div>

      <div className="dashboard-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
        {loading ? (
          <p className="text-muted">Loading Candidates...</p>
        ) : candidates.length === 0 ? (
          <p className="text-muted">No candidates found for the election.</p>
        ) : (
          candidates.map((candidate, index) => (
            <div className="dashboard-panel text-center hover-glow" key={candidate._id || index} style={{ animationDelay: `${index * 0.15}s` }}>
              <div 
                style={{ width: "80px", height: "80px", borderRadius: "50%", background: "#f0f4f8", margin: "0 auto 15px", display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <i className="fa-solid fa-user text-muted fs-2"></i>
              </div>
              <h3 className="mb-1">{candidate.candidateName}</h3>
              <p className="text-muted fw-bold mb-1">{candidate.role}</p>
              <p className="text-muted small mb-3">{candidate.year}</p>
              <h4 className="text-success mb-3">{candidate.votes} Votes</h4>
              <button 
                className="form-submit w-100 mt-2" 
                onClick={() => handleVote(candidate._id)}
                disabled={votedFor !== null}
                style={votedFor === candidate._id ? { background: "#198754" } : {}}
              >
                {votedFor === candidate._id ? "Voted!" : `Vote for ${candidate.candidateName.split(' ')[0]}`}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
