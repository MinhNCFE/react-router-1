import {Route,Routes, Router } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from "./components/NavBar";
import Contact from "./components/Contact";
import About from "./components/About";

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/about" element={<About />}></Route>

      </Routes>
    </>
  );
}

export default App;
