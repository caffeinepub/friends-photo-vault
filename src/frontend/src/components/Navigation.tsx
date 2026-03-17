import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { Camera, ImageIcon, LogOut, Shield } from "lucide-react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface NavigationProps {
  isApproved: boolean;
  isAdmin: boolean;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navigation({
  isApproved,
  isAdmin,
  currentPage,
  onNavigate,
}: NavigationProps) {
  const { clear, identity } = useInternetIdentity();
  const queryClient = useQueryClient();

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-[1200px] px-6 flex h-16 items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigate(isApproved ? "gallery" : "landing")}
          className="flex items-center gap-2 text-xl font-bold text-foreground"
          data-ocid="nav.link"
        >
          <Camera className="h-5 w-5 text-primary" />
          <span>Friends Photo Vault</span>
        </button>

        <nav className="flex items-center gap-1">
          {isApproved && (
            <button
              type="button"
              onClick={() => onNavigate("gallery")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === "gallery"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
              data-ocid="nav.gallery.link"
            >
              <span className="flex items-center gap-1.5">
                <ImageIcon className="h-4 w-4" />
                Gallery
              </span>
            </button>
          )}
          {isAdmin && (
            <button
              type="button"
              onClick={() => onNavigate("admin")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === "admin"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
              data-ocid="nav.admin.link"
            >
              <span className="flex items-center gap-1.5">
                <Shield className="h-4 w-4" />
                Admin
              </span>
            </button>
          )}
          {identity && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="ml-2 text-muted-foreground"
              data-ocid="nav.logout.button"
            >
              <LogOut className="h-4 w-4 mr-1.5" />
              Logout
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}
