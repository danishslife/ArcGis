import { useAuth } from "../useContext/authContext";
import type { ReactElement } from "react";
import { Navigate } from "react-router-dom";
import SavedUniversities from "../pages/SavedUniversities";

function RequireAuth({ children }: { children: ReactElement }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function SavedUniversitiesLayout() {
  return (
    <RequireAuth>
      <SavedUniversities />
    </RequireAuth>
  );
}

export default SavedUniversitiesLayout;
