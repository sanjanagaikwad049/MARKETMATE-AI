import React from "react";
import { PlanTier, ViewId } from "../types";

interface SidebarProps {
  activeView: ViewId;
  onSelectView: (view: ViewId) => void;
  recommendationCount: number;
  currentPlan: PlanTier;
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
}

const NAV_ITEMS: Array<{
  id: ViewId;
  label: string;
  icon: string;
  hasBadge?: boolean;
}> = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard" },
  { id: "profile", label: "Business Profile", icon: "storefront" },
  { id: "products", label: "Products & Services", icon: "inventory_2" },
  { id: "content-studio", label: "AI Content Studio", icon: "auto_awesome" },
  { id: "campaign-planner", label: "Campaign Planner", icon: "event_note" },
  { id: "segmentation", label: "Customer Segmentation", icon: "group" },
  { id: "offers", label: "Offer Generator", icon: "local_offer" },
  { id: "analytics", label: "Marketing Analytics", icon: "monitoring" },
  {
    id: "recommendations",
    label: "AI Recommendations",
    icon: "lightbulb",
    hasBadge: true,
  },
  { id: "settings", label: "Settings & Plans", icon: "settings" },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  onSelectView,
  recommendationCount,
  currentPlan,
  isOpen,
  onClose,
  onLogout,
}) => {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-light-scrim/40 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-[260px] shrink-0 min-h-screen bg-light-primary text-light-on-primary flex flex-col justify-between p-gutter-md transform transition-transform duration-surface-enter ease-surface-enter ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col gap-gutter-lg">
          {/* Brand Mark */}
          <div className="flex items-center justify-between px-2 pt-1">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded bg-mint-accent text-on-mint-accent flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  campaign
                </span>
              </span>
              <div className="flex flex-col">
                <span className="font-headline text-title-md text-light-on-primary">
                  MarketMate AI
                </span>
                <span className="font-label text-label-sm text-light-on-primary-container">
                  Small Business Suite
                </span>
              </div>
            </div>
            <button
              type="button"
              className="lg:hidden p-1.5 rounded text-light-on-primary-container hover:bg-light-primary-container cursor-pointer"
              aria-label="Close navigation"
              onClick={onClose}
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          {/* Primary Navigation */}
          <nav aria-label="Main navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectView(item.id);
                    onClose();
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded text-left transition-colors duration-state-change cursor-pointer ${
                    isActive
                      ? "bg-light-primary-container text-light-on-primary"
                      : "text-light-on-primary-container hover:bg-light-primary-container/60 hover:text-light-on-primary"
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className="material-symbols-outlined text-[20px] shrink-0"
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <span className="font-label text-label-lg truncate">
                      {item.label}
                    </span>
                  </span>
                  {item.hasBadge && (
                    <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-mint-accent text-on-mint-accent font-label tabular-nums shrink-0">
                      <span className="font-label text-label-sm">
                        {recommendationCount}
                      </span>
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer / Logout */}
        <div className="pt-gutter-md border-t border-light-on-primary-container/20 flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={() => {
              onSelectView("settings");
              onClose();
            }}
            className="px-3 py-2 rounded bg-light-primary-container/80 hover:bg-light-primary-container flex items-center justify-between gap-2 text-left transition-colors cursor-pointer"
          >
            <div className="flex flex-col">
              <span className="font-label text-label-md text-light-on-primary">
                {currentPlan}
              </span>
              <span className="font-body text-body-sm text-light-on-primary-container">
                Gemini AI Connected
              </span>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-mint-accent shrink-0" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded text-left text-light-on-primary-container hover:bg-light-primary-container hover:text-light-on-primary transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              logout
            </span>
            <span className="font-label text-label-lg">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};
