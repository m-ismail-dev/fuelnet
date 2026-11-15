import { useUser } from "../context/userContext";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Circle } from "lucide-react";

function ProtectedRoute({ children }) {
  const navigate = useNavigate();
  const { isLoading, isAuthenticated } = useUser();

  useEffect(() => {
    if (!isAuthenticated && !isLoading) navigate("/login");
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading) return <div className="flex h-screen items-center justify-center"><Circle size={25} className="animate-spin text-emerald-500" /></div>;

  if (isAuthenticated) return children;

  return null;
}

export default ProtectedRoute;
