import { Routes, Route } from "react-router-dom";
import Counter from "./Counter";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Counter />} />
      <Route path="/counter" element={<Counter />} />
    </Routes>
  );
}

export default App;