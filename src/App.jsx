import { Modelo } from "./pages/Modelo";
import { Navbar } from "./components/Navbar";
import { Sql } from "./pages/Sql";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <>
      <div className="menu">
        <BrowserRouter>
          <Navbar />
          {/* <Students students={students} /> */}
          <Routes>
            <Route path="/Modelo" element={<Modelo />} />
            <Route path="/Sql" element={<Sql />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}
export default App;
