import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Close mobile menu whenever route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header className="glass-card border-x-0 border-t-0 rounded-none relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-3">
        <Link to={user ? "/vault" : "/"} className="flex items-center">
          <img src="/logo.png" alt="Bill Vault logo" className="h-8 w-20 object-contain" />
          <span className="font-bold text-white text-lg">Bill Vault</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-white/80 cursor-pointer text-md">
          <Link to="/vault" className="hover:text-white transition-colors">My Vault</Link>
          <Link to="/add-product" className="hover:text-white transition-colors">Add Product</Link>
          <Link to="/alerts" className="hover:text-white transition-colors">Alerts</Link>
          <Link to="/services" className="hover:text-white transition-colors">Services</Link>
          <Link to="/reports" className="hover:text-white transition-colors">Reports</Link>
          <Link to="/about" className="hover:text-white transition-colors">About</Link>
          <span className="text-gray-400 hidden sm:inline">{user?.name}</span>
          {user ? (
            <button
              onClick={() => { logout(); navigate("/"); }}
              className="text-red-500 hover:text-red-400 cursor-pointer transition-colors"
            >
              Logout
            </button>
          ) : (
            <Link to="/login" className="hover:text-white transition-colors">Login</Link>
          )}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="md:hidden text-white/80 hover:text-white p-1 rounded-lg focus:outline-none transition-colors cursor-pointer"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-white/10 px-4 py-3 flex flex-col gap-2.5 bg-black/75 backdrop-blur-xl text-white/85 text-base">
          <Link to="/vault" className="py-1.5 px-2 rounded-lg hover:bg-white/10 hover:text-white transition-colors">
            My Vault
          </Link>
          <Link to="/add-product" className="py-1.5 px-2 rounded-lg hover:bg-white/10 hover:text-white transition-colors">
            Add Product
          </Link>
          <Link to="/alerts" className="py-1.5 px-2 rounded-lg hover:bg-white/10 hover:text-white transition-colors">
            Alerts
          </Link>
          <Link to="/services" className="py-1.5 px-2 rounded-lg hover:bg-white/10 hover:text-white transition-colors">
            Services
          </Link>
          <Link to="/reports" className="py-1.5 px-2 rounded-lg hover:bg-white/10 hover:text-white transition-colors">
            Reports
          </Link>
          <Link to="/about" className="py-1.5 px-2 rounded-lg hover:bg-white/10 hover:text-white transition-colors">
            About
          </Link>

          <div className="pt-2 mt-1 border-t border-white/10 flex items-center justify-between px-2">
            {user?.name && <span className="text-sm text-gray-400">{user.name}</span>}
            {user ? (
              <button
                onClick={() => {
                  setIsOpen(false);
                  logout();
                  navigate("/");
                }}
                className="text-red-500 hover:text-red-400 cursor-pointer font-medium text-sm transition-colors"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="hover:text-white font-medium text-sm transition-colors"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}