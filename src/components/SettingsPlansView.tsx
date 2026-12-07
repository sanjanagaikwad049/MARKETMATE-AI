import React from "react";
import { PlanTier } from "../types";

interface SettingsPlansViewProps {
  currentPlan: PlanTier;
  onSelectPlan: (plan: PlanTier) => void;
  onShowToast: (msg: string) => void;
}

const PLANS: Array<{
  name: PlanTier;
  price: string;
  description: string;
}> = [
  {
    name: "Free Plan",
    price: "$0",
    description:
      "Basic business profile, limited AI captions, basic campaign ideas & analytics.",
  },
  {
    name: "Starter Plan",
    price: "$19",
    description:
      "More AI generations, full Campaign Planner, Offer Generator & advanced analytics.",
  },
  {
    name: "Professional Plan",
    price: "$49",
    description:
      "Higher AI limits, advanced customer segmentation, detailed analytics & priority insights.",
  },
];

export const SettingsPlansView: React.FC<SettingsPlansViewProps> = ({
  currentPlan,
  onSelectPlan,
  onShowToast,
}) => {
  return (
    <section className="flex flex-col gap-gutter-lg pb-12">
      <div>
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Subscription Plans &amp; Platform Overview
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Proposed prototype pricing tiers and fair capability comparison for small businesses.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
        {PLANS.map((plan) => {
          const isCurrent = currentPlan === plan.name;
          return (
            <div
              key={plan.name}
              onClick={() => {
                onSelectPlan(plan.name);
                onShowToast(`Switched active prototype tier to ${plan.name}.`);
              }}
              className={`bg-light-surface-container-lowest rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-3 cursor-pointer transition-colors ${
                isCurrent
                  ? "border-2 border-light-primary"
                  : "border border-light-outline-variant/60 hover:border-light-primary/60"
              }`}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h3
                    className={`font-title text-title-lg ${
                      isCurrent ? "text-light-primary" : "text-light-on-surface"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  {isCurrent && (
                    <span className="px-2 py-0.5 rounded-full bg-mint-tint text-light-primary font-label text-label-sm">
                      Current
                    </span>
                  )}
                </div>
                <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                  {plan.price}
                  <span className="text-body-sm text-light-on-surface-variant font-normal">
                    {" "}
                    / mo (Prototype)
                  </span>
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {plan.description}
                </p>
              </div>
              <button
                type="button"
                className={`mt-2 w-full py-2 rounded font-label text-label-md cursor-pointer ${
                  isCurrent
                    ? "bg-mint-tint text-light-primary"
                    : "border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low"
                }`}
              >
                {isCurrent ? "Active Plan" : `Select ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>

      <div className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm overflow-x-auto">
        <h3 className="font-title text-title-lg text-light-on-surface mb-3">
          Competitor Capability Comparison
        </h3>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-light-outline-variant/60 bg-light-surface-container-low">
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">
                Capability
              </th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-primary">
                MarketMate AI
              </th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">
                Canva
              </th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">
                Hootsuite
              </th>
              <th className="px-3 py-2.5 font-label text-label-md text-light-on-surface-variant">
                Mailchimp
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/40 text-body-sm">
            <tr>
              <td className="px-3 py-2.5 font-medium">AI Content Generation</td>
              <td className="px-3 py-2.5 text-light-primary">
                Built-in (Captions, Ads)
              </td>
              <td className="px-3 py-2.5">Magic Write + Visuals</td>
              <td className="px-3 py-2.5">OwlyWriter AI</td>
              <td className="px-3 py-2.5">Email AI Copy</td>
            </tr>
            <tr>
              <td className="px-3 py-2.5 font-medium">
                Margin-Safe Offer Engine
              </td>
              <td className="px-3 py-2.5 text-light-primary">
                Yes (Dedicated Module)
              </td>
              <td className="px-3 py-2.5">No</td>
              <td className="px-3 py-2.5">No</td>
              <td className="px-3 py-2.5">Basic Promo Codes</td>
            </tr>
            <tr>
              <td className="px-3 py-2.5 font-medium">
                Small-Business Ease of Use
              </td>
              <td className="px-3 py-2.5 text-light-primary">
                Guided All-in-One
              </td>
              <td className="px-3 py-2.5">Design-First</td>
              <td className="px-3 py-2.5">Agency-Oriented</td>
              <td className="px-3 py-2.5">Email-First</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
};
