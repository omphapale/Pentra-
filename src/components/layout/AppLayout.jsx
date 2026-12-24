
import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

const AppLayout = ({
  children,
  role = "Administrator",
  onSearch,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation overlay"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <Sidebar
        role={role}
        isOpen={sidebarOpen}
        onClose={closeSidebar}
      />

      {/* Main application area */}
      <div className="min-h-screen lg:pl-64">
        {/* Header */}
        <Header
          role={role}
          onMenuClick={() => setSidebarOpen(true)}
          onSearch={onSearch}
        />

        {/* Page content */}
        <main className="min-h-[calc(100vh-5rem)] p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-[1600px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
