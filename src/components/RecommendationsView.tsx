import React, { useState } from "react";
import { BusinessProfile, RecommendationItem } from "../types";

interface RecommendationsViewProps {
  profile: BusinessProfile;
  campaignsCount: number;
  recommendations: RecommendationItem[];
  onSetRecommendations: (items: RecommendationItem[]) => void;
  onApplyRecommendation: (rec: RecommendationItem) => void;
  onShowToast: (msg: string) => void;
}

export const RecommendationsView: React.FC<RecommendationsViewProps> = ({
  profile,
  campaignsCount,
  recommendations,
  onSetRecommendations,
  onApplyRecommendation,
  onShowToast,
}) => {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefreshInsights = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch("/api/ai/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName: profile.businessName,
          businessCategory: profile.category,
          businessLocation: profile.location,
          campaignsCount,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to refresh AI recommendations.");
      }
      if (Array.isArray(data.recommendations) && data.recommendations.length > 0) {
        const next: RecommendationItem[] = data.recommendations.map(
          (
            item: {
              priority: RecommendationItem["priority"];
              title: string;
              improvement: string;
              benefit: string;
              actionLabel: string;
            },
            idx: number
          ) => ({
            id: `rec-${Date.now()}-${idx}`,
            priority: item.priority,
            title: item.title,
            improvement: item.improvement,
            benefit: item.benefit,
            actionLabel: item.actionLabel || "Apply Improvement",
          })
        );
        onSetRecommendations(next);
        onShowToast("Refreshed AI diagnostic insights.");
      }
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Failed to refresh AI recommendations.";
      onShowToast(msg);
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <section className="flex flex-col gap-gutter-lg pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            AI Campaign Improvement Recommendations
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Plain-language diagnostics and next steps derived from your campaign metrics.
          </p>
        </div>
        <button
          type="button"
          disabled={isRefreshing}
          onClick={handleRefreshInsights}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low disabled:opacity-60 self-start cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
            refresh
          </span>
          <span>{isRefreshing ? "Refreshing..." : "Refresh AI Insights"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
        {recommendations.map((rec) => {
          const isHigh = rec.priority === "High Priority";
          const isMed = rec.priority === "Medium Priority";
          return (
            <article
              key={rec.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-2">
                <span
                  className={`self-start px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                    isHigh
                      ? "bg-mint-tint text-light-primary"
                      : isMed
                        ? "bg-light-surface-container-high text-light-on-surface"
                        : "bg-light-surface-container text-light-on-surface-variant"
                  }`}
                >
                  {rec.priority}
                </span>
                <h3 className="font-title text-title-md text-light-on-surface">
                  {rec.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  <strong>Improvement:</strong> {rec.improvement}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  <strong>Benefit:</strong> {rec.benefit}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onApplyRecommendation(rec)}
                className={`w-full py-2 rounded font-label text-label-md transition-colors cursor-pointer ${
                  isHigh
                    ? "bg-light-primary text-light-on-primary hover:bg-light-primary-container"
                    : "border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low"
                }`}
              >
                {rec.applied ? "Applied ✓" : rec.actionLabel}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
};
