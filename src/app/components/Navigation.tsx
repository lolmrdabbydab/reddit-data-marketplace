import { Link } from "react-router";
import { Database } from "lucide-react";

export default function Navigation() {
  return (
    <nav className="sticky top-0 z-50 w-full h-14 bg-white border-b border-gray-200 px-6 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-[#FF4500] rounded-md flex items-center justify-center">
          <Database className="text-white w-4 h-4" />
        </div>
        <span className="font-semibold">DataVault</span>
      </div>

      <div className="flex items-center gap-8">
        <Link to="/" className="hover:text-[#FF4500] transition-colors">Home</Link>
        <Link to="/query-builder" className="hover:text-[#FF4500] transition-colors">Browse Data</Link>
      </div>

      <Link
        to="/query-builder"
        className="px-4 py-2 bg-[#FF4500] text-white rounded-lg hover:bg-[#FF5722] transition-colors"
      >
        Get Started
      </Link>
    </nav>
  );
}
