import React from "react";
import Statistics from "./Statistics";
import data from "./data.json";

function App() {
  return (
    <div>
      <Statistics title="Upload stats" stats={data} />
      <Statistics stats={data} /> 
    </div>
  );
}

export default App;
