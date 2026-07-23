import { Routes, Route } from "react-router-dom";
import Counter from "./Counter";
import Navbar from "./Navbar";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Counter />} />
        <Route path="/counter" element={<Counter />} />
      </Routes>
    </>
  );
}

export default App;