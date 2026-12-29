import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";
import { afficherToast } from "../ui/uiSlice";

export default function AdminRoute({ children }) {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const location = useLocation();
  const toastEnvoye = useRef(false);

  useEffect(() => {
    if (user && user.role !== "admin" && !toastEnvoye.current) {
      toastEnvoye.current = true;
      dispatch(afficherToast({ type: "erreur", message: "Accès réservé" }));
    }
  }, [user, dispatch]);

  if (!user) {
    return <Navigate to="/connexion" state={{ from: location }} replace />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}
