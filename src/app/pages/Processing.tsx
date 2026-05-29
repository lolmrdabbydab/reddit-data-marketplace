import { useEffect } from "react";
import { useNavigate } from "react-router";
import Navigation from "../components/Navigation";

export default function Processing() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/results");
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#F7F5F3]">
      <Navigation />

      <div className="container mx-auto px-6 flex items-center justify-center" style={{ height: 'calc(100vh - 56px)' }}>
        <div className="text-center">
          {/* Spinner */}
          <div className="mb-6 flex justify-center">
            <div className="w-12 h-12 border-4 border-gray-200 border-t-[#FF4500] rounded-full animate-spin"></div>
          </div>

          <h2 className="mb-2">Processing Your Query</h2>
          <p className="text-gray-600 mb-6">This may take a few moments...</p>

          {/* Progress Bar */}
          <div className="w-full max-w-md mx-auto h-2 bg-gray-200 rounded-full overflow-hidden mb-8">
            <div className="h-full bg-[#FF4500] animate-progress" style={{ width: '60%' }}></div>
          </div>

          <div className="text-sm text-gray-500 space-y-1">
            <p>✓ Fetching posts from Reddit</p>
            <p>✓ Anonymizing PII data</p>
            <p className="text-[#FF4500]">→ Running AI filter...</p>
            <p className="text-gray-400">• Applying semantic labels</p>
            <p className="text-gray-400">• Generating visualizations</p>
          </div>
        </div>
      </div>
    </div>
  );
}
