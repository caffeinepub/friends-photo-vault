import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock, ImageIcon, Upload } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Photo } from "../backend";
import Footer from "../components/Footer";
import UploadModal from "../components/UploadModal";
import { useGetAllPhotos } from "../hooks/useQueries";

const SKELETON_KEYS = ["a", "b", "c", "d", "e", "f", "g", "h"];

function PhotoCard({ photo, index }: { photo: Photo; index: number }) {
  const url = photo.blob.getDirectURL();
  const uploadDate = new Date(
    Number(photo.uploadTime / 1_000_000n),
  ).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      className="bg-card rounded-2xl border border-border shadow-card overflow-hidden group"
      data-ocid={`gallery.item.${index + 1}`}
    >
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={url}
          alt={photo.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      <div className="p-3">
        <p className="font-semibold text-sm text-foreground truncate">
          {photo.title || "Untitled"}
        </p>
        <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          {uploadDate}
        </div>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const [uploadOpen, setUploadOpen] = useState(false);
  const { data: photos, isLoading } = useGetAllPhotos();

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 mx-auto max-w-[1200px] px-6 py-10 w-full">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Photo Gallery
            </h1>
            <p className="text-muted-foreground mt-1">
              Photos shared by you and your friends
            </p>
          </div>
          <Button
            onClick={() => setUploadOpen(true)}
            className="rounded-xl gap-2"
            data-ocid="gallery.upload.open_modal_button"
          >
            <Upload className="h-4 w-4" />
            Upload Photo
          </Button>
        </div>

        {isLoading ? (
          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
            data-ocid="gallery.loading_state"
          >
            {SKELETON_KEYS.map((k) => (
              <div key={k} className="rounded-2xl overflow-hidden">
                <Skeleton className="aspect-square w-full" />
                <div className="p-3 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : !photos || photos.length === 0 ? (
          <div
            className="text-center py-24 rounded-2xl border-2 border-dashed border-border bg-muted/20"
            data-ocid="gallery.empty_state"
          >
            <ImageIcon className="h-14 w-14 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-foreground mb-1">
              No photos yet
            </h3>
            <p className="text-sm text-muted-foreground mb-5">
              Be the first to share a photo with your friends!
            </p>
            <Button
              onClick={() => setUploadOpen(true)}
              className="rounded-xl"
              data-ocid="gallery.empty.upload_button"
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload First Photo
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {photos.map((photo, i) => (
              <PhotoCard key={photo.storageId} photo={photo} index={i} />
            ))}
          </div>
        )}
      </main>
      <Footer />
      <UploadModal open={uploadOpen} onOpenChange={setUploadOpen} />
    </div>
  );
}
