import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center text-center px-5">
    <p className="font-display text-6xl font-extrabold text-brand-600 mb-3">404</p>
    <p className="text-slate-500 dark:text-slate-400 mb-6">Page not found.</p>
    <Link to="/" className="btn-primary">
      Back to Home
    </Link>
  </div>
);

export default NotFound;
