import { useNavigate } from "react-router";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-center items-center bg-white px-4 min-h-screen text-slate-800 text-center">
      <h1 className="font-bold text-indigo-600 text-8xl tracking-tight">404</h1>

      <h2 className="mt-4 font-semibold text-slate-900 text-2xl">
        Page not found
      </h2>

      <p className="mt-2 max-w-md text-slate-600">
        Sorry, the page you are looking for doesn’t exist or has been moved.
      </p>

      <div className="flex gap-4 mt-6">
        <button
          onClick={() => navigate(-1)}
          className="bg-white hover:bg-slate-100 px-5 py-2 border border-slate-300 rounded-xl font-medium text-slate-700 transition"
        >
          Go back
        </button>

        <button
          onClick={() => navigate("/")}
          className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2 rounded-xl font-medium text-white transition"
        >
          Go home
        </button>
      </div>
    </div>
  );
}
