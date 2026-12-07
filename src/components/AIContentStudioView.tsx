import React, { useEffect, useRef, useState } from "react";
import { BusinessProfile, ProductItem, SavedContentItem } from "../types";

interface AIContentStudioViewProps {
  profile: BusinessProfile;
  products: ProductItem[];
  savedItems: SavedContentItem[];
  preloadedOutput?: string | null;
  preloadedAudience?: string | null;
  resetSignal: number;
  onSaveContent: (item: Omit<SavedContentItem, "id">) => void;
  onDeleteSaved: (id: string) => void;
  onShowToast: (msg: string) => void;
}

export const AIContentStudioView: React.FC<AIContentStudioViewProps> = ({
  profile,
  products,
  savedItems,
  preloadedOutput,
  preloadedAudience,
  resetSignal,
  onSaveContent,
  onDeleteSaved,
  onShowToast,
}) => {
  const productInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedPresetId, setSelectedPresetId] = useState("");
  const [productName, setProductName] = useState("Cold Brew Caramel Latte");
  const [productDesc, setProductDesc] = useState(
    "Slow-steeped 18-hour organic espresso topped with house-made salted caramel cold foam."
  );
  const [price, setPrice] = useState("$5.50");
  const [platform, setPlatform] = useState("Instagram");
  const [contentType, setContentType] = useState("Social Media Caption");
  const [objective, setObjective] = useState("Increase Sales");
  const [tone, setTone] = useState("Warm & Inviting");
  const [language, setLanguage] = useState("English");
  const [audience, setAudience] = useState(
    "South Austin remote workers & students"
  );
  const [outputText, setOutputText] = useState(
    `Beat the afternoon slump with our Cold Brew Caramel Latte ($5.50) — slow-steeped 18-hour organic espresso topped with house-made salted caramel cold foam.\n\nCrafted for South Austin remote workers & students needing a smooth afternoon lift. Stop by GreenLeaf Coffee & Bakery today!\n\n#AustinCoffee #ColdBrewSeason #GreenLeafBakery #SouthAustin #CaramelLatte`
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [variationSeed, setVariationSeed] = useState(0);

  useEffect(() => {
    if (preloadedOutput) {
      setOutputText(preloadedOutput);
    }
  }, [preloadedOutput]);

  useEffect(() => {
    if (preloadedAudience) {
      setAudience(preloadedAudience);
    }
  }, [preloadedAudience]);

  useEffect(() => {
    if (resetSignal > 0) {
      setSelectedPresetId("");
      setProductName("");
      setProductDesc("");
      setPrice("");
      setOutputText("");
      setErrorMsg(null);
      productInputRef.current?.focus();
      onShowToast("Ready for a new AI post.");
    }
  }, [resetSignal, onShowToast]);

  const handlePresetChange = (id: string) => {
    setSelectedPresetId(id);
    const found = products.find((p) => p.id === id);
    if (!found) return;
    setProductName(found.name);
    setPrice(`$${found.price.toFixed(2)}`);
    setProductDesc(found.description);
    onShowToast(`Loaded "${found.name}" from catalog.`);
  };

  const runGeneration = async (seed: number) => {
    setIsGenerating(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/ai/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName: productName.trim() || "Signature Item",
          productDescription: productDesc.trim(),
          price: price.trim() || "$5.50",
          platform,
          contentType,
          objective,
          tone,
          language,
          targetAudience: audience.trim() || "local neighbors",
          businessName: profile.businessName,
          businessLocation: profile.location,
          businessCategory: profile.category,
          variationSeed: seed,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate content.");
      }
      setOutputText(data.content);
      onShowToast(
        seed === 0
          ? "Generated AI content with Gemini."
          : "Regenerated fresh variation."
      );
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to generate AI content.";
      setErrorMsg(msg);
      onShowToast(msg);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setVariationSeed(0);
    void runGeneration(0);
  };

  const handleRegenerate = () => {
    const nextSeed = variationSeed + 1;
    setVariationSeed(nextSeed);
    void runGeneration(nextSeed);
  };

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(outputText).catch(() => {});
    }
    onShowToast("Copied content to clipboard.");
  };

  const handleSave = () => {
    const clean = outputText.trim();
    if (!clean) return;
    const preview =
      clean.replace(/\n+/g, " ").slice(0, 75) +
      (clean.length > 75 ? "..." : "");
    onSaveContent({
      platform,
      title: productName.trim() || "Untitled Post",
      preview,
      fullText: clean,
    });
    onShowToast("Saved to Content Library.");
  };

  return (
    <section className="flex flex-col gap-gutter-lg pb-12">
      {/* Intro Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Create Ready-to-Post Marketing Copy
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Tailor captions, ads, hashtags, and seasonal messages to your products and local audience.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-mint-tint text-light-primary font-label text-label-sm self-start whitespace-nowrap">
          Gemini AI Studio Active
        </span>
      </div>

      {/* Studio Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left Column: Prompt Builder Form */}
        <form
          onSubmit={handleGenerate}
          className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-title text-title-md text-light-on-surface">
              Content Brief
            </h3>
            <select
              value={selectedPresetId}
              onChange={(e) => handlePresetChange(e.target.value)}
              aria-label="Quick-fill from catalog"
              className="px-2.5 py-1 rounded bg-light-surface-container-low border border-light-outline-variant text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary max-w-[210px]"
            >
              <option value="">Quick-fill from catalog...</option>
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (${p.price.toFixed(2)})
                </option>
              ))}
            </select>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Product or Service Name
            </span>
            <input
              ref={productInputRef}
              type="text"
              required
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Product Description
            </span>
            <textarea
              rows={2}
              value={productDesc}
              onChange={(e) => setProductDesc(e.target.value)}
              className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>

          <div className="grid grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Product Price
              </span>
              <input
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Social Media Platform
              </span>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option>Instagram</option>
                <option>Facebook</option>
                <option>WhatsApp</option>
                <option>Google Business</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Content Format
              </span>
              <select
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option>Social Media Caption</option>
                <option>Promotional Advertisement</option>
                <option>Product Description</option>
                <option>Marketing Headline</option>
                <option>Hashtag Suggestions</option>
                <option>Festival &amp; Seasonal Promo</option>
                <option>Short Promotional Message</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Marketing Objective
              </span>
              <select
                value={objective}
                onChange={(e) => setObjective(e.target.value)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option>Increase Sales</option>
                <option>Attract New Customers</option>
                <option>Increase Engagement</option>
                <option>Promote Seasonal Offer</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Preferred Tone
              </span>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option>Warm &amp; Inviting</option>
                <option>Urgent &amp; Promotional</option>
                <option>Playful &amp; Casual</option>
                <option>Professional</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Content Language
              </span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option>English</option>
                <option>Spanish</option>
                <option>Hindi</option>
                <option>French</option>
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Target Audience
            </span>
            <input
              type="text"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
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
              {isGenerating ? "Generating..." : "Generate Content"}
            </span>
          </button>
        </form>

        {/* Right Column: Editable Output + Saved Library */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          {/* Editable Output Card */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h3 className="font-title text-title-md text-light-on-surface">
                  Editable AI Output
                </h3>
                <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                  {outputText.length} chars
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={isGenerating}
                  onClick={handleRegenerate}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant text-light-on-surface font-label hover:bg-light-surface-container-low transition-colors duration-state-change disabled:opacity-60 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    refresh
                  </span>
                  <span className="font-label text-label-md">Regenerate</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant text-light-on-surface font-label hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    content_copy
                  </span>
                  <span className="font-label text-label-md">Copy to Clipboard</span>
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    bookmark_add
                  </span>
                  <span className="font-label text-label-md">Save Content</span>
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded bg-light-error-container text-light-on-error-container text-body-sm">
                {errorMsg}
              </div>
            )}

            <textarea
              rows={8}
              value={outputText}
              onChange={(e) => setOutputText(e.target.value)}
              className="w-full p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </div>

          {/* Saved Content Library */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h3 className="font-title text-title-md text-light-on-surface">
                Saved Content Library
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm tabular-nums">
                {savedItems.length} Saved
              </span>
            </div>
            <div className="flex flex-col gap-gutter-sm">
              {savedItems.length === 0 ? (
                <p className="font-body text-body-sm text-light-on-surface-variant py-4 text-center">
                  No saved posts yet. Generate or edit copy above and click Save Content.
                </p>
              ) : (
                savedItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-full font-label text-label-sm ${
                            item.platform === "Instagram"
                              ? "bg-mint-tint text-light-primary"
                              : "bg-light-surface-container-high text-light-on-surface"
                          }`}
                        >
                          {item.platform}
                        </span>
                        <span className="font-body text-body-md text-light-on-surface font-medium truncate">
                          {item.title}
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant truncate mt-1">
                        {item.preview}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setOutputText(item.fullText);
                          onShowToast(`Loaded "${item.title}" into editor.`);
                        }}
                        className="px-2.5 py-1 rounded border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-lowest cursor-pointer"
                      >
                        Load
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteSaved(item.id);
                          onShowToast("Removed from Content Library.");
                        }}
                        aria-label="Delete saved item"
                        className="p-1 rounded text-light-on-surface-variant hover:text-light-error cursor-pointer"
                      >
                        <span
                          className="material-symbols-outlined text-[18px]"
                          aria-hidden="true"
                        >
                          delete
                        </span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
