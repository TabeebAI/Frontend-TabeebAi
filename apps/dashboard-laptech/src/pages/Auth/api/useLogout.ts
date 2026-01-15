import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useAuthSession } from "@repo/auth";

export const useLogout = () => {
  const navigate = useNavigate();
  const clearSession = useAuthSession((s) => s.clear);

  return () => {
    clearSession();
    toast.success("Logged out successfully.");
    navigate("/auth/login");
  };
};
