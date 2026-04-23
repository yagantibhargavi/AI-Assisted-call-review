import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [calls, setCalls] = useState([]);
  const [editedOutcomes, setEditedOutcomes] = useState({});

  const fetchCalls = async () => {
    const res = await axios.get("http://127.0.0.1:8000/calls");
    setCalls(res.data);
  };

  const markReviewed = async (call) => {
    const selected = editedOutcomes[call.id];

if (!selected) {
  alert("Please select an outcome first");
  return;
}

const newOutcome = {
  primary_outcome: selected,
  confidence: 1.0,
  reasoning: "Human reviewed and confirmed",
};

    await axios.put(`http://127.0.0.1:8000/calls/${call.id}/review`, {
      final_outcome: newOutcome,
      requires_review: false,
    });

    fetchCalls();
  };

  useEffect(() => {
    fetchCalls();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>AI Call Review Dashboard</h1>

      <h2>Pending Review</h2>
      {calls.filter((call) => call.requires_review).map((call) => (
        <div
          key={call.id}
          style={{
            border: "1px solid #ccc",
            marginBottom: "10px",
            padding: "10px",
          }}
        >
          <p><b>ID:</b> {call.id}</p>
          <p><b>Goal:</b> {call.goal}</p>
          <p><b>Transcript:</b> {call.transcript}</p>

          <div>
            <b>AI Outcome:</b>
            <p>Outcome: {call.system_outcome?.primary_outcome}</p>
            <p>Confidence: {call.system_outcome?.confidence}</p>
            <p>Reason: {call.system_outcome?.reasoning}</p>
          </div>

          <div>
            <b>Final Outcome:</b>
            {call.final_outcome ? (
              <>
                <p>Outcome: {call.final_outcome.primary_outcome}</p>
                <p>Confidence: {call.final_outcome.confidence}</p>
                <p>Reason: {call.final_outcome.reasoning}</p>
              </>
            ) : (
              <p>null</p>
            )}
          </div>

          <p><b>Needs Review:</b> Yes</p>

          <select
            value={editedOutcomes[call.id] || ""}
            onChange={(e) =>
              setEditedOutcomes({
                ...editedOutcomes,
                [call.id]: e.target.value,
              })
            }
          >
            <option value="">Select outcome</option>
            <option value="SUCCESS">SUCCESS</option>
            <option value="REFUSED">REFUSED</option>
          </select>

          <button onClick={() => markReviewed(call)}>
            Mark Reviewed
          </button>
        </div>
      ))}

      <h2>Reviewed Calls</h2>
      {calls.filter((call) => !call.requires_review).map((call) => (
        <div
          key={call.id}
          style={{
            border: "1px solid #ccc",
            marginBottom: "10px",
            padding: "10px",
          }}
        >
          <p><b>ID:</b> {call.id}</p>
          <p><b>Goal:</b> {call.goal}</p>
          <p><b>Transcript:</b> {call.transcript}</p>

          <div>
            <b>AI Outcome:</b>
            <p>Outcome: {call.system_outcome?.primary_outcome}</p>
            <p>Confidence: {call.system_outcome?.confidence}</p>
            <p>Reason: {call.system_outcome?.reasoning}</p>
          </div>

          <div>
            <b>Final Outcome:</b>
            {call.final_outcome ? (
              <>
                <p>Outcome: {call.final_outcome.primary_outcome}</p>
                <p>Confidence: {call.final_outcome.confidence}</p>
                <p>Reason: {call.final_outcome.reasoning}</p>
              </>
            ) : (
              <p>null</p>
            )}
          </div>

          <p><b>Needs Review:</b> No</p>
        </div>
      ))}
    </div>
  );
}

export default App;