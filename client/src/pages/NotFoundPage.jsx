import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import LottieAnimation from "@/components/LottieAnimation";
import notFoundAnimation from "@/assets/animations/not-found.json";

/**
 * Fallback 404 page displayed for unmatched routes.
 */
export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 min-h-[68vh] flex flex-col items-center justify-center text-center">
      <LottieAnimation
        animationData={notFoundAnimation}
        loop={true}
        className="w-56 h-56 mb-1"
        ariaLabel="404 page not found illustration"
      />

      <span className="bg-yellow-100 text-amber-800 text-xs font-semibold px-3 py-1 rounded-full mb-3 tracking-wide uppercase">
        404 Error
      </span>

      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        Page Not Found
      </h1>

      <p className="text-gray-500 max-w-md mb-6 text-sm sm:text-base">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been moved or the link might be incorrect.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 font-medium px-5 py-2.5 rounded shadow-sm transition cursor-pointer"
        >
          <ArrowLeft size={16} /> Go Back
        </button>

        <Link
          to="/"
          className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold px-6 py-2.5 rounded shadow-sm transition"
        >
          <Home size={16} /> Back to Home
        </Link>
      </div>
    </div>
  );
}
