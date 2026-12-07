import React, { useEffect, useState } from "react";
import { BusinessProfile, ProductItem } from "../types";

interface OfferGeneratorViewProps {
  profile: BusinessProfile;
  products: ProductItem[];
  preloadedSegment?: string | null;
  onShowToast: (msg: string) => void;
}

interface GeneratedOffer {
  title: string;
  badge: string;
  description: string;
  reason: string;
}

export const OfferGeneratorView: React.FC<OfferGeneratorViewProps> = ({
  profile,
  products,
  preloadedSegment,
  onShowToast,
}) => {
  const [productName, setProductName] = useState("Almond Croissant & Latte");
  const [price, setPrice] = useState("9.50");
  const [margin, setMargin] = useState("35");
  const [segment, setSegment] = useState("First-Time Customers");

  const [offer, setOffer] = useState<GeneratedOffer>({
    title: "Morning Combo Bundle (15% Margin-Safe)",
    badge: "Profit Protected",
    description:
      "Pair Almond Croissant & Latte ($9.50) at a capped 15% bundle discount ($8.08) for First-Time Customers between 7 AM and 10 AM.",
    reason:
      "With a 35% gross margin, capping the discount at 15% preserves a healthy 20% net contribution per order and avoids loss-making promos.",
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (preloadedSegment) {
      setSegment(preloadedSegment);
    }
  }, [preloadedSegment]);

  const handleSelectProduct = (id: string) => {
    const found = products.find((p) => p.id === id);
    if (!found) return;
    setProductName(found.name);
    setPrice(found.price.toFixed(2));
    setMargin(String(found.margin));
  };

  const handleGenerateOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/ai/offer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product: productName,
          price: Number(price) || 9.5,
          margin: Number(margin) || 35,
          segment,
          businessName: profile.businessName,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate offer.");
      }
      setOffer({
        title: data.title,
        badge: data.badge || "Profit Protected",
        description: data.description,
        reason: data.reason,
      });
      onShowToast("Margin-safe promotional offer generated.");
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to generate offer.";
      setErrorMsg(msg);
      onShowToast(msg);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="flex flex-col gap-gutter-lg pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            AI Promotional Offer Generator
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Margin-aware discount and bundle recommendations that protect your profitability.
          </p>
        </div>
        <select
          aria-label="Fill from catalog"
          defaultValue=""
          onChange={(e) => handleSelectProduct(e.target.value)}
          className="px-3 py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary self-start"
        >
          <option value="">Fill from product catalog...</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} (${p.price.toFixed(2)} · {p.margin}% margin)
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <form
          onSubmit={handleGenerateOffer}
          className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
        >
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Product Name
            </span>
            <input
              type="text"
              required
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>
          <div className="grid grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Unit Price ($)
              </span>
              <input
                type="number"
                step="0.25"
                min="1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Profit Margin (%)
              </span>
              <input
                type="number"
                min="5"
                max="95"
                value={margin}
                onChange={(e) => setMargin(e.target.value)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Target Customer Group
            </span>
            <select
              value={segment}
              onChange={(e) => setSegment(e.target.value)}
              className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            >
              <option>First-Time Customers</option>
              <option>Frequent Buyers</option>
              <option>Local Customers</option>
              <option>Price-Sensitive Customers</option>
              <option>New Customers</option>
              <option>Returning Customers</option>
              <option>Interested Customers</option>
              <option>Local Office Teams</option>
            </select>
          </label>
          <button
            type="submit"
            disabled={isGenerating}
            className="w-full inline-flex items-center justify-center gap-2 px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container disabled:opacity-60 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              local_offer
            </span>
            <span>
              {isGenerating ? "Calculating Offer..." : "Recommend Safe Offer"}
            </span>
          </button>
        </form>

        <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          {errorMsg && (
            <div className="p-3 rounded bg-light-error-container text-light-on-error-container text-body-sm">
              {errorMsg}
            </div>
          )}
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-headline text-title-lg text-light-on-surface">
              {offer.title}
            </h3>
            <span className="px-2.5 py-0.5 rounded-full bg-mint-tint text-light-primary font-label text-label-sm shrink-0">
              {offer.badge}
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {offer.description}
          </p>
          <p className="font-body text-body-sm text-light-on-surface bg-light-surface-container-low p-3 rounded border border-light-outline-variant/40">
            <strong>Why this works:</strong> {offer.reason}
          </p>
        </div>
      </div>
    </section>
  );
};
