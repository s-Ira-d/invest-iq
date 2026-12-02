import Home from "./pages/Home/Home";
import { AuthProvider } from "./context/AuthContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <AuthProvider>
      <Home />
      <ToastContainer position="top-right" autoClose={3000} theme="light" />
    </AuthProvider>
  );
}

export default App;
