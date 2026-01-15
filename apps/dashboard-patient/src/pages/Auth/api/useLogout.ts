import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useAuthSession } from "@repo/auth";
import { PATIENT_ID_STORAGE_KEY } from "@shared/config/storageKeys";

export const useLogout = () => {
  const navigate = useNavigate();
  const clearSession = useAuthSession((s) => s.clear);

  return () => {
    clearSession();
    localStorage.removeItem(PATIENT_ID_STORAGE_KEY);
    toast.success("Logged out successfully.");
    navigate("/auth/login");
  };
};
