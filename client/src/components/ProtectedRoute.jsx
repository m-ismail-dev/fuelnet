import { useUser } from "../context/userContext";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Circle } from "lucide-react";

function ProtectedRoute({ children }) {
  const navigate = useNavigate();
  // 1. LOAD AUTHENTICATED USER FROM CACH AND COMPARE IT WITH SUPABASE
  const { isLoading, isAuthenticated } = useUser();

  // 2. IF THERE IS NO USER REDIRECT TO LOGIN PAGE
  useEffect(
    function () {
      if (!isAuthenticated && !isLoading) navigate("/register");
    },
    [isAuthenticated, isLoading, navigate],
  );

  // 3. WHILE ISLOADING SHOW SPINNER
  if (isLoading) return <Circle size={25} />;

  // IF THERE IS USER LOAD THE PAGE
  if (isAuthenticated) return children;
}

export default ProtectedRoute;
