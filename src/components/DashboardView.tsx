import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import {
  BusinessProfile,
  CampaignItem,
  CustomerSegment,
  RecommendationItem,
  ViewId,
} from "../types";

interface DashboardViewProps {
  profile: BusinessProfile;
  campaigns: CampaignItem[];
  totalCampaignCount: number;
  activeCampaignCount: number;
  recommendations: RecommendationItem[];
  segments: CustomerSegment[];
  onSwitchView: (view: ViewId) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  campaigns,
  totalCampaignCount,
  activeCampaignCount,
  recommendations,
  segments,
  onSwitchView,
}) => {
  const perfCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const segCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!perfCanvasRef.current) return;
    const chart = new Chart(perfCanvasRef.current, {
      type: "line",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
          {
            label: "Simulated Reach",
            data: [4200, 5100, 4800, 6200, 8900, 10400, 9320],
            borderColor: "#003527",
            backgroundColor: "rgba(0, 53, 39, 0.08)",
            fill: true,
            tension: 0.35,
          },
          {
            label: "Simulated Clicks",
            data: [210, 260, 245, 330, 510, 620, 540],
            borderColor: "#34D399",
            backgroundColor: "transparent",
            tension: 0.35,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "bottom" } },
      },
    });
    return () => chart.destroy();
  }, []);

  useEffect(() => {
    if (!segCanvasRef.current) return;
    const chart = new Chart(segCanvasRef.current, {
      type: "doughnut",
      data: {
        labels: ["Frequent", "Local", "Price-Sensitive", "New", "Returning"],
        datasets: [
          {
            data: segments.slice(0, 4).map((s) => s.share).concat(
              segments.slice(4).reduce((sum, s) => sum + s.share, 0)
            ),
            backgroundColor: [
              "#003527",
              "#34D399",
              "#4C6359",
              "#95D3BA",
              "#DBE5DE",
            ],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "bottom" } },
      },
    });
    return () => chart.destroy();
  }, [segments]);

  return (
    <section className="flex flex-col gap-gutter-lg">
      {/* Welcome Banner */}
      <div className="bg-light-primary text-light-on-primary rounded-lg p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-1.5 max-w-prose">
          <span className="font-label text-label-sm text-mint-accent uppercase tracking-wider">
            Personal AI Marketing Assistant
          </span>
          <h2 className="font-headline text-headline-md text-light-on-primary text-balance">
            Welcome back, {profile.businessName}
          </h2>
          <p className="font-body text-body-md text-light-on-primary-container text-pretty">
            Your weekend seasonal promotions are projected to reach 14% more local customers. Review AI suggestions or launch a new campaign below.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => onSwitchView("campaign-planner")}
            className="px-gutter-md py-2.5 rounded bg-mint-accent text-on-mint-accent font-label hover:opacity-90 transition-opacity duration-state-change cursor-pointer"
          >
            <span className="font-label text-label-lg">Plan Campaign</span>
          </button>
          <button
            type="button"
            onClick={() => onSwitchView("offers")}
            className="px-gutter-md py-2.5 rounded bg-light-primary-container text-light-on-primary border border-light-on-primary-container/30 font-label hover:opacity-90 transition-opacity duration-state-change cursor-pointer"
          >
            <span className="font-label text-label-lg">Create Offer</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between gap-2">
            <h3 className="font-label text-label-lg text-light-on-surface-variant whitespace-nowrap">
              Total Campaigns
            </h3>
            <span
              className="material-symbols-outlined text-[20px] text-light-primary shrink-0"
              aria-hidden="true"
            >
              campaign
            </span>
          </header>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {totalCampaignCount}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1 text-balance">
              Instagram, WhatsApp &amp; FB
            </p>
          </div>
        </article>

        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between gap-2">
            <h3 className="font-label text-label-lg text-light-on-surface-variant whitespace-nowrap">
              Active Campaigns
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-mint-tint text-light-primary font-label text-label-sm shrink-0">
              Live
            </span>
          </header>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              {activeCampaignCount}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
              Running this week
            </p>
          </div>
        </article>

        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between gap-2">
            <h3 className="font-label text-label-lg text-light-on-surface-variant whitespace-nowrap">
              Total Reach
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm shrink-0">
              Simulated
            </span>
          </header>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              48,920
            </p>
            <p className="font-body text-body-sm text-light-primary mt-1">
              +14.2% vs. prior 30 days
            </p>
          </div>
        </article>

        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-sm">
          <header className="flex items-center justify-between gap-2">
            <h3 className="font-label text-label-lg text-light-on-surface-variant whitespace-nowrap">
              Engagement
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm shrink-0">
              Simulated
            </span>
          </header>
          <div>
            <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
              4.8%
            </p>
            <p className="font-body text-body-sm text-light-primary mt-1">
              2,348 clicks &amp; replies
            </p>
          </div>
        </article>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-md">
        <div className="lg:col-span-2 bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-title text-title-md text-light-on-surface">
                Weekly Reach &amp; Engagement
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Simulated 7-day performance across active channels
              </p>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm shrink-0 whitespace-nowrap">
              Simulated
            </span>
          </div>
          <div className="h-[260px] relative">
            <canvas ref={perfCanvasRef} />
          </div>
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-title text-title-md text-light-on-surface">
                Customer Segments
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Sample audience distribution
              </p>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm shrink-0 whitespace-nowrap">
              Sample Data
            </span>
          </div>
          <div className="h-[260px] relative flex items-center justify-center">
            <canvas ref={segCanvasRef} />
          </div>
        </div>
      </div>

      {/* Recent Campaigns + Latest AI Recommendations */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-gutter-md">
        {/* Recent Campaigns Table */}
        <div className="xl:col-span-2 bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h3 className="font-title text-title-lg text-light-on-surface">
              Recent Campaigns
            </h3>
            <button
              type="button"
              onClick={() => onSwitchView("campaign-planner")}
              className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
            >
              View &amp; Plan All
            </button>
          </div>
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant/60 bg-light-surface-container-low">
                  <th
                    scope="col"
                    className="px-gutter-md py-3 font-label text-light-on-surface-variant"
                  >
                    <span className="font-label text-label-md">Campaign</span>
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 font-label text-light-on-surface-variant"
                  >
                    <span className="font-label text-label-md">Platform</span>
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 font-label text-light-on-surface-variant"
                  >
                    <span className="font-label text-label-md">Status</span>
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 font-label text-light-on-surface-variant text-right whitespace-nowrap"
                  >
                    <span className="font-label text-label-md">Est. Reach</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/40">
                {campaigns.map((camp) => (
                  <tr key={camp.id}>
                    <td className="px-gutter-md py-3 text-light-on-surface">
                      <span className="font-body text-body-md">{camp.name}</span>
                    </td>
                    <td className="px-gutter-md py-3 text-light-on-surface-variant">
                      <span className="font-body text-body-md">{camp.platform}</span>
                    </td>
                    <td className="px-gutter-md py-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                          camp.status === "Active"
                            ? "bg-mint-tint text-light-primary"
                            : "bg-light-surface-container-high text-light-on-surface-variant"
                        }`}
                      >
                        {camp.status}
                      </span>
                    </td>
                    <td className="px-gutter-md py-3 text-right tabular-nums text-light-on-surface">
                      <span className="font-body text-body-md">
                        {camp.estimatedReach}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Latest AI Recommendations */}
        <div className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h3 className="font-title text-title-lg text-light-on-surface">
              Latest AI Suggestions
            </h3>
            <button
              type="button"
              onClick={() => onSwitchView("recommendations")}
              className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
            >
              All ({recommendations.length})
            </button>
          </div>
          <div className="flex flex-col gap-gutter-sm">
            {recommendations.slice(0, 2).map((rec, idx) => (
              <button
                key={rec.id}
                type="button"
                onClick={() => onSwitchView("recommendations")}
                className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant/50 flex flex-col gap-1.5 text-left hover:border-light-primary/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-lg text-light-on-surface">
                    {idx === 0 ? "Weekend Reels at 4 PM" : rec.title}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full font-label text-label-sm shrink-0 ${
                      rec.priority === "High Priority"
                        ? "bg-mint-tint text-light-primary"
                        : "bg-light-surface-container-high text-light-on-surface"
                    }`}
                  >
                    {rec.priority.replace(" Priority", "")}
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
                  {rec.improvement}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
