import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-indigo-600 text-white p-4 shadow-md sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">SkillSwap</h1>
        <div className="space-x-4">
          <Link className="hover:text-yellow-300" to="/login">Login</Link>
          <Link className="hover:text-yellow-300" to="/register">Register</Link>
          <Link className="hover:text-yellow-300" to="/skills">Skills</Link>
          <Link className="hover:text-yellow-300" to="/feedback">Feedback</Link>
          <Link className="hover:text-yellow-300" to="/dashboard">Dashboard</Link>
          <Link className="hover:text-yellow-300" to="/test-match">🧪 Test</Link>
        </div>
      </div>
    </nav>
  );
}
