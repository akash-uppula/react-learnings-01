import { useState } from "react";

import Header from "./components/Header";
import StudentCard from "./components/StudentCard";

const App = () => {
  const [showDetails, setShowDetails] = useState(true);

  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  return (
    <div className="container">
      <Header title="Student Dashboard" />

      <button onClick={toggleDetails}>
        {showDetails ? "Hide Details" : "Show Details"}
      </button>

      {showDetails ? (
        <StudentCard name="Akash" course="React" age={22} />
      ) : (
        <p>Details Hidden</p>
      )}
    </div>
  );
};

export default App;
