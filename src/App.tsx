import { useCallback, useEffect, useState } from "react";
import { AIContentStudioView } from "./components/AIContentStudioView";
import { AnalyticsView } from "./components/AnalyticsView";
import { AuthScreen } from "./components/AuthScreen";
import { BusinessProfileProductsView } from "./components/BusinessProfileProductsView";
import { CampaignPlannerView } from "./components/CampaignPlannerView";
import { DashboardView } from "./components/DashboardView";
import { OfferGeneratorView } from "./components/OfferGeneratorView";
import { RecommendationsView } from "./components/RecommendationsView";
import { SegmentationView } from "./components/SegmentationView";
import { SettingsPlansView } from "./components/SettingsPlansView";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import {
  BusinessProfile,
  CampaignItem,
  DEFAULT_CAMPAIGNS,
  DEFAULT_PRODUCTS,
  DEFAULT_PROFILE,
  DEFAULT_RECOMMENDATIONS,
  DEFAULT_SAVED_CONTENT,
  DEFAULT_SEGMENTS,
  PlanTier,
  ProductItem,
  RecommendationItem,
  SavedContentItem,
  ViewId,
} from "./types";

const STORAGE_KEY = "marketmate_ai_state_v1";

interface PersistedState {
  isAuthenticated: boolean;
  activeView: ViewId;
  profile: BusinessProfile;
  products: ProductItem[];
  campaigns: CampaignItem[];
  totalCampaignCount: number;
  activeCampaignCount: number;
  savedContent: SavedContentItem[];
  recommendations: RecommendationItem[];
  currentPlan: PlanTier;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        isAuthenticated: Boolean(parsed.isAuthenticated),
        activeView: parsed.activeView || "dashboard",
        profile: parsed.profile || DEFAULT_PROFILE,
        products: parsed.products || DEFAULT_PRODUCTS,
        campaigns: parsed.campaigns || DEFAULT_CAMPAIGNS,
        totalCampaignCount: parsed.totalCampaignCount ?? 6,
        activeCampaignCount: parsed.activeCampaignCount ?? 3,
        savedContent: parsed.savedContent || DEFAULT_SAVED_CONTENT,
        recommendations: parsed.recommendations || DEFAULT_RECOMMENDATIONS,
        currentPlan: parsed.currentPlan || "Starter Plan",
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    isAuthenticated: false,
    activeView: "dashboard",
    profile: DEFAULT_PROFILE,
    products: DEFAULT_PRODUCTS,
    campaigns: DEFAULT_CAMPAIGNS,
    totalCampaignCount: 6,
    activeCampaignCount: 3,
    savedContent: DEFAULT_SAVED_CONTENT,
    recommendations: DEFAULT_RECOMMENDATIONS,
    currentPlan: "Starter Plan",
  };
}

export default function App() {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [studioResetSignal, setStudioResetSignal] = useState(0);
  const [studioPreloadText, setStudioPreloadText] = useState<string | null>(null);
  const [studioPreloadAudience, setStudioPreloadAudience] = useState<string | null>(null);
  const [plannerPreloadAudience, setPlannerPreloadAudience] = useState<string | null>(null);
  const [offerPreloadSegment, setOfferPreloadSegment] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = setTimeout(() => setToastMsg(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMsg]);

  const handleRegister = (newProfile: BusinessProfile) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      activeView: "dashboard",
      profile: newProfile,
    }));
    showToast(`Registered ${newProfile.businessName}. Welcome to MarketMate AI!`);
  };

  const handleLogin = (email: string) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      activeView: "dashboard",
      profile: {
        ...prev.profile,
        email: email || prev.profile.email,
      },
    }));
    showToast(`Signed in as ${state.profile.businessName}.`);
  };

  const handleExploreDemo = () => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      activeView: "dashboard",
    }));
    showToast(`Loaded Demo Workspace for ${state.profile.businessName}.`);
  };

  const handleLogout = () => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
      activeView: "dashboard",
    }));
    setSidebarOpen(false);
  };

  const handleSelectView = (view: ViewId) => {
    setState((prev) => ({ ...prev, activeView: view }));
  };

  const handleNewAiPost = () => {
    if (state.activeView === "content-studio") {
      setStudioResetSignal((c) => c + 1);
    } else {
      setState((prev) => ({ ...prev, activeView: "content-studio" }));
    }
  };

  const handleSaveProfile = (updated: BusinessProfile) => {
    setState((prev) => ({ ...prev, profile: updated }));
  };

  const handleAddProduct = (prod: Omit<ProductItem, "id">) => {
    const newItem: ProductItem = {
      ...prod,
      id: `prod-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      products: [newItem, ...prev.products],
    }));
  };

  const handleDeleteProduct = (id: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
  };

  const handleSaveCampaign = (camp: Omit<CampaignItem, "id">) => {
    const newItem: CampaignItem = {
      ...camp,
      id: `camp-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      campaigns: [newItem, ...prev.campaigns],
      totalCampaignCount: prev.totalCampaignCount + 1,
      activeCampaignCount: prev.activeCampaignCount + 1,
    }));
  };

  const handleSaveContent = (item: Omit<SavedContentItem, "id">) => {
    const newItem: SavedContentItem = {
      ...item,
      id: `saved-${Date.now()}`,
    };
    setState((prev) => ({
      ...prev,
      savedContent: [newItem, ...prev.savedContent],
    }));
  };

  const handleDeleteSaved = (id: string) => {
    setState((prev) => ({
      ...prev,
      savedContent: prev.savedContent.filter((s) => s.id !== id),
    }));
  };

  const handleApplyRecommendation = (rec: RecommendationItem) => {
    setState((prev) => ({
      ...prev,
      recommendations: prev.recommendations.map((r) =>
        r.id === rec.id ? { ...r, applied: true } : r
      ),
    }));

    if (rec.actionLabel.toLowerCase().includes("template")) {
      setStudioPreloadText(
        `Good morning from ${state.profile.businessName}! Reply BOX to reserve your Weekend Brunch Box ($28.00) for quick local pickup before 5 PM!`
      );
      handleSelectView("content-studio");
      showToast("WhatsApp CTA template loaded into AI Content Studio.");
    } else if (rec.actionLabel.toLowerCase().includes("radius")) {
      setPlannerPreloadAudience(
        `Families & weekend shoppers within 5 miles of ${state.profile.location}`
      );
      handleSelectView("campaign-planner");
      showToast("Radius update loaded into Campaign Planner.");
    } else {
      showToast(`Applied: ${rec.title}`);
    }
  };

  if (!state.isAuthenticated) {
    return (
      <AuthScreen
        initialProfile={state.profile}
        onRegister={handleRegister}
        onLogin={handleLogin}
        onExploreDemo={handleExploreDemo}
      />
    );
  }

  const pendingRecCount = state.recommendations.filter((r) => !r.applied).length;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface text-light-on-surface font-body antialiased">
      <Sidebar
        activeView={state.activeView}
        onSelectView={handleSelectView}
        recommendationCount={pendingRecCount}
        currentPlan={state.currentPlan}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          activeView={state.activeView}
          profile={state.profile}
          onOpenSidebar={() => setSidebarOpen(true)}
          onNewAiPost={handleNewAiPost}
        />

        {toastMsg && (
          <div
            role="status"
            className="fixed bottom-6 right-6 z-50 bg-light-inverse-surface text-light-inverse-on-surface px-gutter-md py-3 rounded-md shadow-lg flex items-center gap-gutter-sm"
          >
            <span
              className="material-symbols-outlined text-[18px] text-mint-accent"
              aria-hidden="true"
            >
              check_circle
            </span>
            <span className="font-body text-body-md">{toastMsg}</span>
          </div>
        )}

        <main className="flex-1 p-gutter-md lg:p-gutter-lg max-w-[1360px] w-full mx-auto">
          {state.activeView === "dashboard" && (
            <DashboardView
              profile={state.profile}
              campaigns={state.campaigns}
              totalCampaignCount={state.totalCampaignCount}
              activeCampaignCount={state.activeCampaignCount}
              recommendations={state.recommendations}
              segments={DEFAULT_SEGMENTS}
              onSwitchView={handleSelectView}
            />
          )}

          {(state.activeView === "profile" || state.activeView === "products") && (
            <BusinessProfileProductsView
              profile={state.profile}
              products={state.products}
              focusSection={
                state.activeView === "products" ? "products" : "profile"
              }
              onSaveProfile={handleSaveProfile}
              onAddProduct={handleAddProduct}
              onDeleteProduct={handleDeleteProduct}
              onShowToast={showToast}
            />
          )}

          {state.activeView === "content-studio" && (
            <AIContentStudioView
              profile={state.profile}
              products={state.products}
              savedItems={state.savedContent}
              preloadedOutput={studioPreloadText}
              preloadedAudience={studioPreloadAudience}
              resetSignal={studioResetSignal}
              onSaveContent={handleSaveContent}
              onDeleteSaved={handleDeleteSaved}
              onShowToast={showToast}
            />
          )}

          {state.activeView === "campaign-planner" && (
            <CampaignPlannerView
              profile={state.profile}
              preloadedAudience={plannerPreloadAudience}
              onSaveCampaign={handleSaveCampaign}
              onShowToast={showToast}
            />
          )}

          {state.activeView === "segmentation" && (
            <SegmentationView
              segments={DEFAULT_SEGMENTS}
              onCreatePostForSegment={(segName) => {
                setStudioPreloadAudience(`${segName} in ${state.profile.location}`);
                handleSelectView("content-studio");
              }}
              onCreateOfferForSegment={(segName) => {
                setOfferPreloadSegment(segName);
                handleSelectView("offers");
              }}
            />
          )}

          {state.activeView === "offers" && (
            <OfferGeneratorView
              profile={state.profile}
              products={state.products}
              preloadedSegment={offerPreloadSegment}
              onShowToast={showToast}
            />
          )}

          {state.activeView === "analytics" && <AnalyticsView />}

          {state.activeView === "recommendations" && (
            <RecommendationsView
              profile={state.profile}
              campaignsCount={state.totalCampaignCount}
              recommendations={state.recommendations}
              onSetRecommendations={(items) =>
                setState((prev) => ({ ...prev, recommendations: items }))
              }
              onApplyRecommendation={handleApplyRecommendation}
              onShowToast={showToast}
            />
          )}

          {state.activeView === "settings" && (
            <SettingsPlansView
              currentPlan={state.currentPlan}
              onSelectPlan={(plan) =>
                setState((prev) => ({ ...prev, currentPlan: plan }))
              }
              onShowToast={showToast}
            />
          )}
        </main>
      </div>
    </div>
  );
}
