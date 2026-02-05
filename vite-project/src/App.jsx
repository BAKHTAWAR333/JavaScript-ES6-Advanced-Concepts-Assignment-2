import { useEffect } from "react";

import "./experiments/section1";
import "./experiments/section2";
import "./experiments/section3";
import "./experiments/finalProject";

function App() {
  useEffect(() => {
    console.log(" Assignment experiments started");
  }, []);

  return (
    <div>
      <h1>JS Advanced Concepts Assignment</h1>
      <p>Check the console for experiment logs</p>
    </div>
  );
}

export default App;
