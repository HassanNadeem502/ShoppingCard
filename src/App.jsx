import "./App.css";

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Card from "./pages/Card";
function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/card" element={<Card />} />
      </Routes>
    </div>
  );
}

export default App;
