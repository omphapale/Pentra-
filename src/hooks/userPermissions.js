
import { useMemo } from "react";

const rolePermissions = {
  Administrator: [
    "Home",
    "Projects",
    "Clients",
    "Finance",
    "Hiring",
    "Sales",
    "Design System",
  ],

  Editor: [
    "Home",
    "Projects",
    "Clients",
  ],
};

const usePermissions = (role = "Editor") => {
  const permissions = useMemo(() => {
    return rolePermissions[role] || rolePermissions.Editor;
  }, [role]);

  const hasAccess = (moduleName) => {
    return permissions.includes(moduleName);
  };

  const canAccessRoute = (pathname) => {
    const routePermissions = {
      "/": "Home",
      "/projects": "Projects",
      "/clients": "Clients",
      "/finance": "Finance",
      "/hiring": "Hiring",
      "/sales": "Sales",
      "/design-system": "Design System",
    };

    const moduleName = routePermissions[pathname];

    // Unknown routes are handled by React Router.
    if (!moduleName) return true;

    return hasAccess(moduleName);
  };

  return {
    role,
    permissions,
    hasAccess,
    canAccessRoute,
    isAdmin: role === "Administrator",
    isEditor: role === "Editor",
  };
};

export default usePermissions;
