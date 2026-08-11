import { FaMusic, FaHistory } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/5 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 hover:text-purple-400 transition-colors">
          <FaMusic size={22} />
          <h1 className="font-bold text-xl">Mood AI</h1>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link to="/dashboard" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
            <FaHistory />
            <span className="font-medium">History</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;