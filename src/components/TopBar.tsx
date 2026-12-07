import React from "react";
import { BusinessProfile, ViewId } from "../types";

interface TopBarProps {
  activeView: ViewId;
  profile: BusinessProfile;
  onOpenSidebar: () => void;
  onNewAiPost: () => void;
}

const VIEW_TITLES: Record<ViewId, string> = {
  dashboard: "Dashboard Overview",
  profile: "Business Profile & Products",
  products: "Business Profile & Products",
  "content-studio": "AI Content Generation Studio",
  "campaign-planner": "AI Marketing Campaign Planner",
  segmentation: "Customer Segmentation",
  offers: "AI Promotional Offer Generator",
  analytics: "Marketing Performance Analytics",
  recommendations: "AI Campaign Recommendations",
  settings: "Settings & Subscription Plans",
};

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  profile,
  onOpenSidebar,
  onNewAiPost,
}) => {
  return (
    <header className="sticky top-0 z-20 bg-light-surface-container-lowest border-b border-light-outline-variant/60 px-gutter-md lg:px-gutter-lg py-3.5 flex items-center justify-between gap-gutter-md">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low shrink-0 cursor-pointer"
          aria-label="Open navigation"
          onClick={onOpenSidebar}
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            menu
          </span>
        </button>
        <div className="min-w-0">
          <h1 className="font-headline text-title-lg text-light-on-surface truncate">
            {VIEW_TITLES[activeView]}
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant truncate">
            {profile.businessName} · {profile.location}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-gutter-sm shrink-0">
        <span
          role="status"
          className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-mint-tint text-light-primary font-label whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
            science
          </span>
          <span className="font-label text-label-sm">
            Demo Mode · Simulated Metrics
          </span>
        </span>
        <button
          type="button"
          onClick={onNewAiPost}
          className="inline-flex items-center justify-center gap-gutter-sm px-3 sm:px-gutter-md py-2 rounded bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
            auto_awesome
          </span>
          <span className="font-label text-label-md whitespace-nowrap">New AI Post</span>
        </button>
      </div>
    </header>
  );
};
