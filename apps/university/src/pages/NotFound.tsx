import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] bg-bgPrimary text-textPrimary flex flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="text-gray-400">The page you asked for does not exist or has moved.</p>
      <div className="flex gap-6">
        <Link to="/" className="text-primary hover:underline">Home</Link>
        <Link to="/articles" className="text-primary hover:underline">Articles</Link>
        <Link to="/contact" className="text-primary hover:underline">Contact us</Link>
      </div>
    </div>
  );
}
