import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-black flex items-center justify-center px-4 py-20">
      <div className="text-center max-w-lg mx-auto">
        <p className="text-sm font-mono text-gray-500 tracking-widest uppercase mb-3">
          Error 404
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
          Page not found
        </h1>
        <p className="text-gray-400 text-base sm:text-lg mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or may have been
          moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="border border-gray-700 text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:border-gray-500 hover:bg-gray-900 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="bg-white text-black px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-gray-200 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            Return Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
