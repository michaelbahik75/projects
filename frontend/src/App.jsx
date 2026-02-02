import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home.jsx";
function App() {
  return (
    <>
      <div className="bg-black">
        <Navbar />
        <Home />
      </div>
    </>
  );
}

export default App;
