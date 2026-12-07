import React, { useEffect, useState } from "react";
import { BusinessProfile, CampaignItem } from "../types";

interface CampaignPlannerViewProps {
  profile: BusinessProfile;
  preloadedAudience?: string | null;
  onSaveCampaign: (campaign: Omit<CampaignItem, "id">) => void;
  onShowToast: (msg: string) => void;
}

interface GeneratedPlan {
  campaignName: string;
  strategy: string;
  budgetSplit: string;
  estimatedReach: string;
  estimatedConversions: string;
}

export const CampaignPlannerView: React.FC<CampaignPlannerViewProps> = ({
  profile,
  preloadedAudience,
  onSaveCampaign,
  onShowToast,
}) => {
  const [product, setProduct] = useState("Artisan Sourdough & Espresso Box");
  const [objective, setObjective] = useState("Increase Sales");
  const [platform, setPlatform] = useState("Instagram");
  const [budget, setBudget] = useState("150");
  const [duration, setDuration] = useState("7 Days");
  const [audience, setAudience] = useState(
    "Families & office teams within 5 miles of South Austin"
  );

  const [plan, setPlan] = useState<GeneratedPlan>({
    campaignName: "South Austin Morning Box Push",
    strategy:
      "Run geo-targeted Instagram Reels & Stories within 5 miles of Austin featuring fresh morning bake visuals, paired with a pre-order link for local office teams.",
    budgetSplit: "65% Reels Ads · 35% Local Boost",
    estimatedReach: "6,500 – 9,200",
    estimatedConversions: "85 – 130 orders",
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (preloadedAudience) {
      setAudience(preloadedAudience);
    }
  }, [preloadedAudience]);

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/ai/campaign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product,
          objective,
          platform,
          budget: Number(budget) || 150,
          duration,
          audience,
          businessName: profile.businessName,
          businessLocation: profile.location,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate campaign plan.");
      }
      setPlan(data);
      onShowToast("AI Campaign Plan generated.");
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Failed to generate campaign plan.";
      setErrorMsg(msg);
      onShowToast(msg);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    onSaveCampaign({
      name: plan.campaignName,
      platform,
      status: "Active",
      estimatedReach: plan.estimatedReach,
    });
    onShowToast("Campaign saved to Dashboard.");
  };

  return (
    <section className="flex flex-col gap-gutter-lg pb-12">
      <div>
        <h2 className="font-headline text-headline-md text-light-on-surface">
          AI Marketing Campaign Planner
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Build a structured campaign plan with budget allocation and estimated performance indicators.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <form
          onSubmit={handleGeneratePlan}
          className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
        >
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Product or Service
            </span>
            <input
              type="text"
              required
              value={product}
              onChange={(e) => setProduct(e.target.value)}
              className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>
          <div className="grid grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Campaign Objective
              </span>
              <select
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option>Increase Sales</option>
                <option>Attract New Customers</option>
                <option>Increase Brand Awareness</option>
                <option>Promote Seasonal Offers</option>
                <option>Promote New Products</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Platform
              </span>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option>Instagram</option>
                <option>Facebook</option>
                <option>WhatsApp</option>
              </select>
            </label>
          </div>
          <div className="grid grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Budget ($)
              </span>
              <input
                type="number"
                min="20"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Duration
              </span>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option>7 Days</option>
                <option>14 Days</option>
                <option>30 Days</option>
              </select>
            </label>
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Target Audience &amp; Location
            </span>
            <input
              type="text"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>
          <button
            type="submit"
            disabled={isGenerating}
            className="w-full inline-flex items-center justify-center gap-2 px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container transition-colors duration-state-change disabled:opacity-60 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              auto_awesome
            </span>
            <span className="font-label text-label-lg">
              {isGenerating ? "Generating Plan..." : "Generate Campaign Plan"}
            </span>
          </button>
        </form>

        <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          {errorMsg && (
            <div className="p-3 rounded bg-light-error-container text-light-on-error-container text-body-sm">
              {errorMsg}
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-mint-tint text-light-primary font-label text-label-sm">
                AI Recommended Plan
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface mt-1">
                {plan.campaignName}
              </h3>
            </div>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-gutter-md py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                save
              </span>
              <span>Save Campaign</span>
            </button>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {plan.strategy}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
            <div className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant/40">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Suggested Budget Split
              </span>
              <p className="font-body text-body-md text-light-on-surface font-medium mt-1">
                {plan.budgetSplit}
              </p>
            </div>
            <div className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant/40">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Est. Reach (Not Guaranteed)
              </span>
              <p className="font-headline text-title-md text-light-primary tabular-nums mt-1">
                {plan.estimatedReach}
              </p>
            </div>
            <div className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant/40">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Est. Conversions
              </span>
              <p className="font-headline text-title-md text-light-primary tabular-nums mt-1">
                {plan.estimatedConversions}
              </p>
            </div>
          </div>
          <div className="p-3 rounded bg-mint-tint/60 border border-light-outline-variant/40 text-body-sm text-light-on-surface">
            <strong>Note:</strong> Predicted reach and conversions are estimates based on typical local retail benchmarks, not guaranteed outcomes.
          </div>
        </div>
      </div>
    </section>
  );
};
