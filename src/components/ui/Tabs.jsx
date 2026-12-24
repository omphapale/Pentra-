
import { useState } from "react";

const Tabs = ({
  tabs = [],
  defaultTab,
  activeTab,
  onChange,
  className = "",
}) => {
  const [internalTab, setInternalTab] = useState(
    defaultTab || tabs[0]?.value || ""
  );

  // Supports both controlled and uncontrolled usage.
  const selectedTab = activeTab ?? internalTab;

  const handleTabChange = (value) => {
    if (activeTab === undefined) {
      setInternalTab(value);
    }

    onChange?.(value);
  };

  return (
    <div className={`w-full ${className}`}>
      <div
        className="flex items-center gap-6 overflow-x-auto border-b border-gray-200"
        role="tablist"
        aria-label="Content sections"
      >
        {tabs.map((tab) => {
          const isActive = selectedTab === tab.value;

          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab.value)}
              className={`
                relative shrink-0 pb-3 text-sm font-medium
                transition-colors duration-200
                ${
                  isActive
                    ? "text-indigo-600"
                    : "text-gray-500 hover:text-gray-800"
                }
              `}
            >
              {tab.label}

              {tab.count !== undefined && (
                <span
                  className={`
                    ml-2 rounded-full px-2 py-0.5 text-xs
                    ${
                      isActive
                        ? "bg-indigo-50 text-indigo-600"
                        : "bg-gray-100 text-gray-500"
                    }
                  `}
                >
                  {tab.count}
                </span>
              )}

              {isActive && (
                <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-indigo-600" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Tabs;
