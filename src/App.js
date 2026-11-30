import logo from "./logo.svg";
import "./App.css";
import GetData from "./components/GetData";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GetData />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
