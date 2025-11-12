import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

// expects you store role in user.user_metadata.role or app_metadata
export default function RoleGuard({
  allowed,
  children,
}: {
  allowed: string[]; // e.g. ["admin", "manager"]
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen grid place-items-center">
        <p className="text-muted-foreground">Loading…</p>
      </div>
    );
  }

  const role =
    user?.user_metadata?.role || user?.app_metadata?.role || "engineer";

  if (!allowed.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
