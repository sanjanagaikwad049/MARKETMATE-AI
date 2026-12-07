import React, { useEffect, useRef, useState } from "react";
import { BusinessProfile, ProductItem } from "../types";

interface BusinessProfileProductsViewProps {
  profile: BusinessProfile;
  products: ProductItem[];
  focusSection: "profile" | "products";
  onSaveProfile: (updated: BusinessProfile) => void;
  onAddProduct: (product: Omit<ProductItem, "id">) => void;
  onDeleteProduct: (id: string) => void;
  onShowToast: (msg: string) => void;
}

export const BusinessProfileProductsView: React.FC<
  BusinessProfileProductsViewProps
> = ({
  profile,
  products,
  focusSection,
  onSaveProfile,
  onAddProduct,
  onDeleteProduct,
  onShowToast,
}) => {
  const profileRef = useRef<HTMLElement | null>(null);
  const productsRef = useRef<HTMLElement | null>(null);

  const [formState, setFormState] = useState<BusinessProfile>(profile);
  const [newLocation, setNewLocation] = useState("");

  const [prodName, setProdName] = useState("");
  const [prodPrice, setProdPrice] = useState("");
  const [prodMargin, setProdMargin] = useState("40");
  const [prodCat, setProdCat] = useState("Beverages");
  const [prodDesc, setProdDesc] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setFormState(profile);
  }, [profile]);

  useEffect(() => {
    if (focusSection === "products" && productsRef.current) {
      productsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (focusSection === "profile" && profileRef.current) {
      profileRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [focusSection]);

  const completionFields = [
    formState.businessName,
    formState.ownerName,
    formState.email,
    formState.phone,
    formState.category,
    formState.location,
    formState.description,
  ];
  const filledCount = completionFields.filter((f) => f.trim().length > 0).length;
  const completionPct = Math.round((filledCount / completionFields.length) * 100);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = typeof ev.target?.result === "string" ? ev.target.result : null;
      if (dataUrl) {
        const next = { ...formState, logoDataUrl: dataUrl };
        setFormState(next);
        onSaveProfile(next);
        onShowToast("Business logo updated.");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddLocation = () => {
    const val = newLocation.trim();
    if (!val) return;
    if (formState.targetLocations.includes(val)) {
      setNewLocation("");
      return;
    }
    const next = {
      ...formState,
      targetLocations: [...formState.targetLocations, val],
    };
    setFormState(next);
    onSaveProfile(next);
    setNewLocation("");
    onShowToast(`Added target location: ${val}`);
  };

  const handleRemoveLocation = (loc: string) => {
    const next = {
      ...formState,
      targetLocations: formState.targetLocations.filter((l) => l !== loc),
    };
    setFormState(next);
    onSaveProfile(next);
  };

  const handleSaveProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formState);
    onShowToast("Business profile saved.");
  };

  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim() || !prodPrice) return;
    onAddProduct({
      name: prodName.trim(),
      price: Number(prodPrice),
      margin: Number(prodMargin) || 40,
      category: prodCat,
      description: prodDesc.trim(),
    });
    onShowToast(`Added "${prodName.trim()}" to catalog.`);
    setProdName("");
    setProdPrice("");
    setProdDesc("");
  };

  const filteredProducts = products.filter((p) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex flex-col gap-gutter-xl pb-12">
      {/* SECTION 1: BUSINESS PROFILE */}
      <section ref={profileRef} id="profile-section" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Business Profile
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Keep your storefront details, brand logo, and target locations current so AI recommendations stay tailored.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-mint-tint text-light-primary font-label text-label-sm self-start whitespace-nowrap tabular-nums">
            Profile {completionPct}% Complete
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Left: Brand Identity & Logo Upload */}
          <div className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <div className="w-16 h-16 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0 overflow-hidden">
                {formState.logoDataUrl ? (
                  <img
                    src={formState.logoDataUrl}
                    alt={`${formState.businessName} logo`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
                    local_cafe
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <h3 className="font-title text-title-md text-light-on-surface truncate">
                  {formState.businessName}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {formState.category}
                </p>
              </div>
            </div>

            <label className="w-full cursor-pointer inline-flex items-center justify-center gap-2 px-gutter-md py-2 rounded border border-light-outline-variant text-light-on-surface font-label hover:bg-light-surface-container-low transition-colors duration-state-change">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                upload
              </span>
              <span className="font-label text-label-md">Upload Business Logo</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleLogoUpload}
              />
            </label>

            <div className="pt-gutter-sm border-t border-light-outline-variant/40 flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface">
                  Target Locations
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  {formState.targetLocations.length} active
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {formState.targetLocations.map((loc) => (
                  <span
                    key={loc}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-mint-tint text-light-primary font-label text-label-sm"
                  >
                    {loc}
                    <button
                      type="button"
                      onClick={() => handleRemoveLocation(loc)}
                      aria-label={`Remove ${loc}`}
                      className="hover:text-light-error cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2 mt-1">
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddLocation();
                    }
                  }}
                  placeholder="Add neighborhood or city..."
                  className="flex-1 px-3 py-1.5 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
                <button
                  type="button"
                  onClick={handleAddLocation}
                  className="px-3 py-1.5 rounded bg-light-surface-container-high text-light-on-surface font-label hover:bg-light-surface-variant transition-colors duration-state-change cursor-pointer"
                >
                  <span className="font-label text-label-sm">Add</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Editable Business Information Form */}
          <form
            onSubmit={handleSaveProfileSubmit}
            className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm grid grid-cols-1 md:grid-cols-2 gap-gutter-md"
          >
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Business Name
              </span>
              <input
                type="text"
                required
                value={formState.businessName}
                onChange={(e) =>
                  setFormState({ ...formState, businessName: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Owner Name
              </span>
              <input
                type="text"
                required
                value={formState.ownerName}
                onChange={(e) =>
                  setFormState({ ...formState, ownerName: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Email Address
              </span>
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Phone Number
              </span>
              <input
                type="tel"
                required
                value={formState.phone}
                onChange={(e) =>
                  setFormState({ ...formState, phone: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Business Category
              </span>
              <select
                value={formState.category}
                onChange={(e) =>
                  setFormState({ ...formState, category: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option>Café &amp; Restaurant</option>
                <option>Local Retail Shop</option>
                <option>Grocery Store</option>
                <option>Clothing &amp; Fashion</option>
                <option>Beauty &amp; Salon</option>
                <option>Home-Based Business</option>
                <option>Local Product Seller</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Primary Location
              </span>
              <input
                type="text"
                required
                value={formState.location}
                onChange={(e) =>
                  setFormState({ ...formState, location: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="md:col-span-2 flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Business Description
              </span>
              <textarea
                rows={3}
                value={formState.description}
                onChange={(e) =>
                  setFormState({ ...formState, description: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <div className="md:col-span-2 flex items-center justify-end gap-gutter-sm pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <span className="font-label text-label-lg">
                  Save Business Profile
                </span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* SECTION 2: PRODUCTS & SERVICES */}
      <section ref={productsRef} id="products-section" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Products &amp; Services Catalog
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Add items with prices and margins so AI Content Studio and Offer Generator can build accurate promotions.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm self-start whitespace-nowrap tabular-nums">
            {products.length} Items Listed
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Add Product Form */}
          <form
            onSubmit={handleAddProductSubmit}
            className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
          >
            <h3 className="font-title text-title-md text-light-on-surface">
              Add Product or Service
            </h3>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Product Name
              </span>
              <input
                type="text"
                required
                value={prodName}
                onChange={(e) => setProdName(e.target.value)}
                placeholder="e.g., Cinnamon Cardamom Bun"
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>
            <div className="grid grid-cols-2 gap-gutter-sm">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Price ($)
                </span>
                <input
                  type="number"
                  step="0.25"
                  min="0.5"
                  required
                  value={prodPrice}
                  onChange={(e) => setProdPrice(e.target.value)}
                  placeholder="4.75"
                  className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Margin (%)
                </span>
                <input
                  type="number"
                  min="5"
                  max="95"
                  value={prodMargin}
                  onChange={(e) => setProdMargin(e.target.value)}
                  className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>
            </div>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Category
              </span>
              <select
                value={prodCat}
                onChange={(e) => setProdCat(e.target.value)}
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option>Beverages</option>
                <option>Pastries &amp; Bakery</option>
                <option>Combo Boxes</option>
                <option>Catering Service</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Description
              </span>
              <textarea
                rows={2}
                required
                value={prodDesc}
                onChange={(e) => setProdDesc(e.target.value)}
                placeholder="Short description for AI captions..."
                className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </label>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-gutter-md py-2.5 rounded bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                add
              </span>
              <span className="font-label text-label-lg">Add to Catalog</span>
            </button>
          </form>

          {/* Catalog Table */}
          <div className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="font-title text-title-md text-light-on-surface">
                Active Catalog
              </h3>
              <div className="relative w-full sm:w-64">
                <span
                  className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 top-2.5 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-9 pr-3 py-1.5 rounded bg-light-surface-container-low border border-light-outline-variant text-body-sm text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant/60 bg-light-surface-container-low">
                    <th
                      scope="col"
                      className="px-gutter-md py-3 font-label text-light-on-surface-variant"
                    >
                      <span className="font-label text-label-md">
                        Product / Service
                      </span>
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-3 font-label text-light-on-surface-variant"
                    >
                      <span className="font-label text-label-md">Category</span>
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-3 font-label text-light-on-surface-variant text-right"
                    >
                      <span className="font-label text-label-md">Price</span>
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-3 font-label text-light-on-surface-variant text-right"
                    >
                      <span className="font-label text-label-md">Margin</span>
                    </th>
                    <th
                      scope="col"
                      className="px-gutter-md py-3 font-label text-light-on-surface-variant text-right"
                    >
                      <span className="font-label text-label-md">Action</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant/40">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-gutter-md py-6 text-center font-body text-body-md text-light-on-surface-variant"
                      >
                        No matching products found in your catalog.
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((item) => (
                      <tr key={item.id}>
                        <td className="px-gutter-md py-3">
                          <div className="flex flex-col">
                            <span className="font-body text-body-md text-light-on-surface font-medium">
                              {item.name}
                            </span>
                            <span className="font-body text-body-sm text-light-on-surface-variant">
                              {item.description}
                            </span>
                          </div>
                        </td>
                        <td className="px-gutter-md py-3">
                          <span className="font-body text-body-md text-light-on-surface-variant">
                            {item.category}
                          </span>
                        </td>
                        <td className="px-gutter-md py-3 text-right tabular-nums">
                          <span className="font-mono text-mono-md text-light-on-surface">
                            ${item.price.toFixed(2)}
                          </span>
                        </td>
                        <td className="px-gutter-md py-3 text-right tabular-nums">
                          <span className="font-body text-body-md text-light-primary">
                            {item.margin}%
                          </span>
                        </td>
                        <td className="px-gutter-md py-3 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteProduct(item.id);
                              onShowToast("Removed item from catalog.");
                            }}
                            aria-label={`Remove ${item.name}`}
                            className="p-1.5 rounded text-light-on-surface-variant hover:text-light-error hover:bg-light-error-container/40 cursor-pointer"
                          >
                            <span
                              className="material-symbols-outlined text-[18px]"
                              aria-hidden="true"
                            >
                              delete
                            </span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
