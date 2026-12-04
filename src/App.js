import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Transactions from "./pages/Transactions/Transactions";
import Report from "./pages/Report/Report";
import { AuthProvider } from "./context/AuthContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/report" element={<Report />} />
        </Routes>

        <ToastContainer position="top-right" autoClose={3000} theme="light" />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
