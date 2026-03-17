import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import Navigation from "./components/Navigation";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import {
  useGetCallerUserProfile,
  useIsCallerAdmin,
  useIsCallerApproved,
} from "./hooks/useQueries";
import AdminDashboard from "./pages/AdminDashboard";
import Gallery from "./pages/Gallery";
import LandingPage from "./pages/LandingPage";
import PendingApproval from "./pages/PendingApproval";
import ProfileSetup from "./pages/ProfileSetup";

type Page =
  | "landing"
  | "profile-setup"
  | "pending"
  | "rejected"
  | "gallery"
  | "admin";

const UNAUTHENTICATED_PAGES: Page[] = [
  "landing",
  "profile-setup",
  "pending",
  "rejected",
];

export default function App() {
  const { identity, login, loginStatus, isInitializing } =
    useInternetIdentity();
  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  const {
    data: userProfile,
    isLoading: profileLoading,
    isFetched: profileFetched,
  } = useGetCallerUserProfile();
  const { data: isApproved, isLoading: approvedLoading } =
    useIsCallerApproved();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();

  const [currentPage, setCurrentPage] = useState<Page>("landing");

  useEffect(() => {
    if (!isAuthenticated) {
      setCurrentPage("landing");
      return;
    }
    if (profileLoading || approvedLoading || adminLoading || !profileFetched)
      return;

    if (!userProfile) {
      setCurrentPage("profile-setup");
      return;
    }

    if (isAdmin || isApproved) {
      setCurrentPage((prev) =>
        UNAUTHENTICATED_PAGES.includes(prev) ? "gallery" : prev,
      );
      return;
    }

    setCurrentPage((prev) => (prev !== "rejected" ? "pending" : prev));
  }, [
    isAuthenticated,
    userProfile,
    isApproved,
    isAdmin,
    profileLoading,
    approvedLoading,
    adminLoading,
    profileFetched,
  ]);

  const isLoading =
    isInitializing ||
    (isAuthenticated &&
      (profileLoading || approvedLoading || adminLoading) &&
      !profileFetched);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 rounded-full bg-primary/20 animate-pulse" />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-3 w-24" />
        </div>
      </div>
    );
  }

  const showNav =
    isAuthenticated && !UNAUTHENTICATED_PAGES.includes(currentPage);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {showNav && (
        <Navigation
          isApproved={!!isApproved || !!isAdmin}
          isAdmin={!!isAdmin}
          currentPage={currentPage}
          onNavigate={(p) => setCurrentPage(p as Page)}
        />
      )}

      {!isAuthenticated && (
        <LandingPage onLogin={login} isLoggingIn={isLoggingIn} />
      )}

      {isAuthenticated && currentPage === "profile-setup" && (
        <ProfileSetup onComplete={() => setCurrentPage("pending")} />
      )}

      {isAuthenticated && currentPage === "pending" && (
        <PendingApproval isRejected={false} />
      )}

      {isAuthenticated && currentPage === "rejected" && (
        <PendingApproval isRejected={true} />
      )}

      {isAuthenticated && currentPage === "gallery" && <Gallery />}

      {isAuthenticated && currentPage === "admin" && <AdminDashboard />}

      <Toaster richColors position="top-right" />
    </div>
  );
}
