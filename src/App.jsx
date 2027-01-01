import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./Components/ProtectedRoute";
import Landing from "./pages/Landing";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Home from "./pages/Home";
import AddProduct from "./pages/AddProduct";
import Alerts from "./pages/Alerts";
import Reports from "./pages/Reports";
import Services from "./pages/Services";
import About from "./pages/About";
import BlackHoleHeroSection from "./Components/blackhole-hero-section";

export default function App() {
  return (
    <BlackHoleHeroSection>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/vault" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/add-product" element={<ProtectedRoute><AddProduct /></ProtectedRoute>} />
          <Route path="/alerts" element={<ProtectedRoute><Alerts /></ProtectedRoute>} />
          <Route path="/services" element={<ProtectedRoute><Services /></ProtectedRoute>} />
          <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
          <Route path="/about" element={<About />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
   </BlackHoleHeroSection>
  );
}