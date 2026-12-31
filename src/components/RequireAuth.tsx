import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "../lib/stores/hooks";
import type { Role } from "../lib/api/types";
export function RequireAuth({ role, loginPath = "/login" }: { role?: Role; loginPath?: string }) {
  const { user, loading } = useAppSelector((state) => state.auth);
  const location = useLocation();
  if (loading) return <p className="state-message">Loading…</p>;
  if (!user)
    return <Navigate to={loginPath} state={{ from: location.pathname }} replace />;
  if (role && !(user.roles?.includes(role) || user.role === role)) return <Navigate to="/" replace />;
  return <Outlet />;
}
