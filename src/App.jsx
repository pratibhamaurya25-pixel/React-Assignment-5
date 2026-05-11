import jobs from "./Components/data.js";

function App() {
  return (
    <div>
      <h1>Job Board</h1>
      {jobs.map((job) => (
        <div key={job.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h3>{job.company}</h3>
          <h3>{job.position}</h3>

          {job.new && <span style={{ color: "green" }}>NEW</span>}
          {job.featured && (
            <span style={{ color: "blue", marginLeft: "10px" }}>FEATURED</span>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;
