import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../src/components/Navbar";

import Dashboard from "../src/pages/Dasboard";
import Tasks from "../src/pages/Tasks";
import Stats from "../src/pages/Stats";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/stats" element={<Stats />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;