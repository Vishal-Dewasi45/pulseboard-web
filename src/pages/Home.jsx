import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Landing from "./Landing.jsx";

// "/" shows the landing page to visitors and sends logged-in users into the app
export default function Home() {
  const { user } = useAuth();
  return user ? <Navigate to="/app" replace /> : <Landing />;
}