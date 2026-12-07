import React, { useState } from "react";
import { BusinessProfile } from "../types";

interface AuthScreenProps {
  initialProfile: BusinessProfile;
  onRegister: (profile: BusinessProfile) => void;
  onLogin: (email: string) => void;
  onExploreDemo: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  initialProfile,
  onRegister,
  onLogin,
  onExploreDemo,
}) => {
  const [authTab, setAuthTab] = useState<"register" | "login">("register");
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [bizName, setBizName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("Café & Restaurant");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [regPassword, setRegPassword] = useState("");

  const [loginEmail, setLoginEmail] = useState(initialProfile.email);
  const [loginPassword, setLoginPassword] = useState("DemoPass123!");

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProfile: BusinessProfile = {
      businessName: bizName.trim() || initialProfile.businessName,
      ownerName: ownerName.trim() || initialProfile.ownerName,
      email: email.trim() || initialProfile.email,
      phone: phone.trim() || initialProfile.phone,
      category,
      location: location.trim() || initialProfile.location,
      description: description.trim() || initialProfile.description,
      logoDataUrl: null,
      targetLocations: location.trim()
        ? [location.trim()]
        : initialProfile.targetLocations,
    };
    setFeedback("Business profile registered! Opening your workspace...");
    onRegister(newProfile);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(`Signed in as ${initialProfile.businessName}.`);
    onLogin(loginEmail.trim());
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface text-light-on-surface font-body">
      {/* Left Brand & Value Proposition Panel */}
      <section className="lg:w-[44%] bg-light-primary text-light-on-primary p-gutter-lg lg:p-section flex flex-col justify-between gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xl">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded bg-mint-accent text-on-mint-accent flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                campaign
              </span>
            </span>
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-light-on-primary">
                MarketMate AI
              </span>
              <span className="font-label text-label-sm text-light-on-primary-container">
                Smart Marketing Assistant
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-md max-w-prose">
            <h1 className="font-headline text-headline-lg text-light-on-primary text-balance">
              Agency-grade marketing clarity for independent businesses.
            </h1>
            <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
              Built for cafés, local retailers, salons, and home-based makers who want smarter campaigns without agency retainers.
            </p>
          </div>

          <ul className="flex flex-col gap-gutter-md">
            <li className="flex items-start gap-3">
              <span
                className="material-symbols-outlined text-[20px] text-mint-accent mt-0.5 shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <div>
                <p className="font-label text-label-lg text-light-on-primary">
                  AI Content &amp; Campaign Planner
                </p>
                <p className="font-body text-body-sm text-light-on-primary-container">
                  Create captions, hashtags, and local campaign plans in minutes.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span
                className="material-symbols-outlined text-[20px] text-mint-accent mt-0.5 shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <div>
                <p className="font-label text-label-lg text-light-on-primary">
                  Margin-Safe Offer Engine
                </p>
                <p className="font-body text-body-sm text-light-on-primary-container">
                  Recommends discounts and bundles that protect your profit margin.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span
                className="material-symbols-outlined text-[20px] text-mint-accent mt-0.5 shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <div>
                <p className="font-label text-label-lg text-light-on-primary">
                  Clear Simulated &amp; Estimated Labels
                </p>
                <p className="font-body text-body-sm text-light-on-primary-container">
                  Transparent Demo Mode when live ad-network keys are not connected.
                </p>
              </div>
            </li>
          </ul>
        </div>

        <div className="pt-gutter-md border-t border-light-on-primary-container/20 flex items-center justify-between gap-2">
          <span className="font-body text-body-sm text-light-on-primary-container">
            Prototype Demo · {initialProfile.businessName}
          </span>
          <button
            type="button"
            onClick={onExploreDemo}
            className="font-label text-label-md text-mint-accent hover:underline whitespace-nowrap cursor-pointer"
          >
            Explore Demo Dashboard
          </button>
        </div>
      </section>

      {/* Right Auth Card Panel */}
      <main className="flex-1 p-gutter-md sm:p-gutter-xl flex items-center justify-center">
        <div className="w-full max-w-xl bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-lg p-gutter-lg sm:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
          {/* Mode Switcher Tabs */}
          <div className="grid grid-cols-2 p-1 rounded bg-light-surface-container-low border border-light-outline-variant/40">
            <button
              type="button"
              onClick={() => {
                setAuthTab("register");
                setFeedback(null);
              }}
              className={`py-2 rounded font-label transition-colors duration-state-change cursor-pointer ${
                authTab === "register"
                  ? "bg-light-primary text-light-on-primary"
                  : "text-light-on-surface-variant hover:text-light-on-surface"
              }`}
            >
              <span className="font-label text-label-lg">Register Business</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab("login");
                setFeedback(null);
              }}
              className={`py-2 rounded font-label transition-colors duration-state-change cursor-pointer ${
                authTab === "login"
                  ? "bg-light-primary text-light-on-primary"
                  : "text-light-on-surface-variant hover:text-light-on-surface"
              }`}
            >
              <span className="font-label text-label-lg">Sign In</span>
            </button>
          </div>

          {feedback && (
            <div className="p-gutter-md rounded bg-mint-tint text-light-primary flex items-center justify-between gap-2">
              <span className="font-body text-body-md">{feedback}</span>
              <button
                type="button"
                onClick={onExploreDemo}
                className="font-label text-label-md underline whitespace-nowrap cursor-pointer"
              >
                Open Dashboard
              </button>
            </div>
          )}

          {authTab === "register" ? (
            <form
              onSubmit={handleRegisterSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
            >
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Business Name
                </span>
                <input
                  type="text"
                  required
                  value={bizName}
                  onChange={(e) => setBizName(e.target.value)}
                  placeholder="GreenLeaf Coffee & Bakery"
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
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="Maya Lin"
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="maya@greenleafbakery.com"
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
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(512) 555-0194"
                  className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Business Category
                </span>
                <select
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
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
                  Business Location
                </span>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Austin, TX"
                  className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Business Description
                </span>
                <textarea
                  rows={2}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what you sell and who your local customers are..."
                  className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Password
                </span>
                <div className="relative flex items-center">
                  <input
                    type={showRegPassword ? "text" : "password"}
                    required
                    minLength={8}
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    className="w-full pr-10 px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPassword((v) => !v)}
                    aria-label="Toggle password visibility"
                    className="absolute right-2.5 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      {showRegPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </label>

              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
                >
                  <span className="font-label text-label-lg">Create Business Account</span>
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleLoginSubmit} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Email Address
                </span>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Password
                </span>
                <div className="relative flex items-center">
                  <input
                    type={showLoginPassword ? "text" : "password"}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full pr-10 px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword((v) => !v)}
                    aria-label="Toggle password visibility"
                    className="absolute right-2.5 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      {showLoginPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </label>

              <button
                type="submit"
                className="w-full py-2.5 rounded bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
              >
                <span className="font-label text-label-lg">Sign In to MarketMate AI</span>
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
};
