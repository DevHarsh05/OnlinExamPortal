import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/logintype"
          element={<h1>Select Your Login Type Page</h1>}
        />
        <Route path="/login/student" element={<h1>Student Login Page</h1>} />
        <Route path="/login/teacher" element={<h1>Teacher Login Page</h1>} />
        <Route
          path="/register/student"
          element={<h1>Student Register Page</h1>}
        />
        <Route
          path="/register/teacher"
          element={<h1> Teacher Register Page</h1>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
