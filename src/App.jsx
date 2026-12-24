import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Clients from "./pages/Clients";
import ClientDetail from "./pages/ClientDetail";
import Finance from "./pages/Finance";
import Hiring from "./pages/Hiring";
import Sales from "./pages/Sales";
import DesignSystem from "./pages/DesignSystem";

const App = () => {
  // Change to "Editor" to test the Editor navigation permissions.
  const role = "Administrator";

  const adminOnly = (element) => {
    return role === "Administrator"
      ? element
      : <Navigate to="/" replace />;
  };

  return (
    <BrowserRouter>
      <AppLayout role={role}>
        <Routes>
          {/* Workspace */}
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/clients/:clientId" element={<ClientDetail />} />

          {/* Administrator-only modules */}
          <Route
            path="/finance"
            element={adminOnly(<Finance />)}
          />

          <Route
            path="/hiring"
            element={adminOnly(<Hiring />)}
          />

          <Route
            path="/sales"
            element={adminOnly(<Sales />)}
          />

          <Route
            path="/design-system"
            element={adminOnly(<DesignSystem />)}
          />

          {/* Invalid routes */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
};

export default App;
